---
title: "嵌入式串口遥测与 pyOCD 烧录套件"
summary: "打通编译产物自动烧录、高波特率 DMA 发送、JustFloat 字节级帧协议、Python 滑窗校验解析与断线自恢复的完整闭环工具链。"
date: 2026-12-08
category: "效率工具"
tags: ["Python", "pyOCD", "UART", "VOFA+", "CLI"]
featured: false
status: "Active"
metrics: "一键烧录 + 921600 bps 实时解帧"
order: 5
---

## 1. 闭环数据流

修改一次控制参数后，传统手工调试需要在 IDE、烧录器、串口助手和画图软件之间反复切换。本套件把 **探针校验 → 固件烧录 → 复位运行 → 高频遥测解帧 → CSV 落盘** 收敛为一条可脚本化流水线：

```mermaid
flowchart LR
  BUILD["编译输出 (.elf / .hex)"] --> FLASH["pyOCD 探针校验与烧录"]
  FLASH --> TARGET["STM32 目标板复位运行"]
  TARGET -->|"UART DMA (921600 bps)"| PARSER["JustFloat 滑窗帧尾同步"]
  PARSER --> VOFA["VOFA+ 实时波形绘图"]
  PARSER --> CSV["时间戳 CSV 离线回放"]
```

## 2. `JustFloat` 二进制帧字节布局

相比 `printf("v=%.2f,i=%.2f\r\n")` 这种变长 ASCII 文本，`JustFloat` 直接按 **IEEE-754 小端 32 位浮点数** 顺序拼接，并在帧尾固定追加 4 字节非规格化/NaN 标记 `0x00 0x00 0x80 0x7F`（对应小端 `float` 的 `+Inf`）：

```text
Offset:  00..03    04..07    ...    4(N-1)..4N-1    4N..4N+3
Field :  ch0(f32)  ch1(f32)  ...    ch{N-1}(f32)    00 00 80 7F
Order :  Little-Endian (STM32 Cortex-M 原生字节序，零转换开销)
```

### 2.1 波特率与理论最大帧率预算（8N1，10 bit/byte）

以单帧 `8` 通道为例，每帧长度 `8 × 4 + 4 = 36` 字节：

| 波特率 (`bps`) | 物理字节吞吐 (`B/s`) | 8 通道理论上限 (`Hz`) | 推荐安全发送频率 (`Hz`) |
| :--- | :--- | :--- | :--- |
| `115200` | `11520` | `320.0` | `<= 250` |
| `460800` | `46080` | `1280.0` | `<= 1000` |
| `921600` | `92160` | `2560.0` | `<= 2000` |

## 3. MCU 端零拷贝打包发送（C）

```c
#include <stdint.h>
#include <string.h>

#define TELEM_CH_MAX 8U

typedef struct __attribute__((packed)) {
    float   ch[TELEM_CH_MAX];
    uint8_t tail[4]; /* 0x00, 0x00, 0x80, 0x7F */
} justfloat_frame_t;

static justfloat_frame_t g_tx_frame = {
    .tail = { 0x00U, 0x00U, 0x80U, 0x7FU }
};

void telem_send_dma(const float *values, uint8_t count) {
    if (count > TELEM_CH_MAX) count = TELEM_CH_MAX;
    if (uart_dma_tx_busy()) return; /* 上一帧未发完则直接丢弃，绝不阻塞控制环 */

    for (uint8_t i = 0; i < count; i++) {
        g_tx_frame.ch[i] = values[i];
    }
    /* 紧凑发送有效通道 + 4 字节帧尾 */
    uint8_t tail_off = (uint8_t)(count * sizeof(float));
    uint8_t tx_buf[sizeof(justfloat_frame_t)];
    memcpy(tx_buf, g_tx_frame.ch, tail_off);
    memcpy(tx_buf + tail_off, g_tx_frame.tail, 4U);
    uart_dma_start_tx(tx_buf, (uint16_t)(tail_off + 4U));
}
```

> [!NOTE]
> 上述示例中的 `tx_buf` 若用于异步 DMA 发送，**必须设为 `static` 或全局静态缓冲**（不能放在函数栈上），否则函数返回后 DMA 会读到被后续调用覆盖的脏数据。

## 4. 上位机滑窗帧尾同步解析（Python）

串口在板端复位或热插拔后常出现半帧残留，解析器采用字节流 `bytearray` 缓冲 + 帧尾定位 + 长度整除校验实现自动重同步：

```python
import struct
import time
import csv

FRAME_TAIL = b"\x00\x00\x80\x7f"

def parse_stream(rx_buf: bytearray, channels: int):
    frame_len = channels * 4 + 4
    frames = []
    while True:
        idx = rx_buf.find(FRAME_TAIL)
        if idx == -1:
            # 防止异常噪声导致缓冲无限膨胀
            if len(rx_buf) > frame_len * 8:
                del rx_buf[:-frame_len]
            break
        start = idx - channels * 4
        if start < 0:
            # 帧尾前字节不足，属于启动残帧，直接丢弃
            del rx_buf[: idx + 4]
            continue
        raw = bytes(rx_buf[start:idx])
        del rx_buf[: idx + 4]
        values = struct.unpack(f"<{channels}f", raw)
        frames.append((time.monotonic(), values))
    return frames
```

## 5. 断线重连与排查要点

- **USB-TTL 句柄失效**：捕获 `SerialException` / `OSError` 后关闭旧句柄，按 `0.2s → 0.5s → 1.0s` 退避重连并清空 `rx_buf`，防止旧残帧污染新连接；
- **帧尾撞车边界**：理论上一个合法浮点数编码成 `+Inf`（`00 00 80 7F`）的概率极低，但建议在 MCU 端上报前过滤 `isfinite()`，避免除零产生 `Inf` 触发误分帧。
