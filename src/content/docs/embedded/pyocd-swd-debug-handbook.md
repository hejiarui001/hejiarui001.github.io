---
title: "pyOCD 烧录与 SWD 硬件调试速查手册"
description: "覆盖 pyocd.yaml 配置、Pack 管理、SWD 降频恢复、完整 Cortex-M HardFault 现场转储代码、CFSR 位域解码表与连接故障排障矩阵。"
section: "嵌入式开发"
order: 3
---

`pyOCD` 支持在 Windows / Linux 终端统一驱动 `CMSIS-DAP` 与 `ST-Link` 探针，适合配合 Makefile / CMake 与自动化测试脚本完成一键烧录和故障取证。

## 1. 工程级 `pyocd.yaml` 与常用命令

在固件根目录放置 `pyocd.yaml`，避免每次手敲目标型号与频率参数：

```yaml
target_override: stm32f407vg
frequency: 4000000          # 4 MHz；杜邦线较长或信号反射时降为 1000000 或 100000
pack:
  - ./packs/Keil.STM32F4xx_DFP.pack
```

常用命令行速查：

```bash
# 1. 列出已连接探针及序列号 (多板联调时配合 -u <UID> 指定目标)
pyocd list

# 2. 更新并安装芯片 CMSIS-Pack 支持
pyocd pack update
pyocd pack install stm32f407vg

# 3. 烧录并复位运行（附带校验）
pyocd flash -t stm32f407vg --verify build/firmware.elf

# 4. 低功耗/引脚复用锁死时，复位下整片擦除恢复
pyocd erase --chip -t stm32f407vg --connect under-reset -f 100000

# 5. 启动本地 GDB Server (默认端口 3333)
pyocd gdbserver -t stm32f407vg --port 3333

# 6. 直接读取 Fault 状态寄存器与堆栈指针（无需开 IDE）
pyocd cmd -c "read32 0xE000ED28 5"
```

> [!NOTE]
> `read32 0xE000ED28 5` 会连续输出 `CFSR`、`HFSR`、`DFSR`、`MMFAR` 与 `BFAR` 五个 32 位内核故障寄存器，非常适合板子死机时快速留存第一现场。

## 2. `HardFault_Handler` 堆栈现场提取代码

在裸机或 FreeRTOS 工程中，通过检查 `EXC_RETURN`（`LR`）的 bit 2 自动区分当前异常压栈使用的是 `MSP`（中断/主栈）还是 `PSP`（任务栈）：

```c
#include <stdint.h>

typedef struct {
    uint32_t r0, r1, r2, r3, r12, lr, pc, psr;
} exc_frame_t;

volatile exc_frame_t g_hf_frame;
volatile uint32_t    g_hf_cfsr;
volatile uint32_t    g_hf_hfsr;
volatile uint32_t    g_hf_bfar;
volatile uint32_t    g_hf_mmfar;

void hardfault_c_handler(uint32_t *sp) {
    g_hf_frame.r0  = sp[0];
    g_hf_frame.r1  = sp[1];
    g_hf_frame.r2  = sp[2];
    g_hf_frame.r3  = sp[3];
    g_hf_frame.r12 = sp[4];
    g_hf_frame.lr  = sp[5];
    g_hf_frame.pc  = sp[6]; /* 触发故障的精确指令地址 */
    g_hf_frame.psr = sp[7];

    g_hf_cfsr  = SCB->CFSR;
    g_hf_hfsr  = SCB->HFSR;
    g_hf_bfar  = SCB->BFAR;
    g_hf_mmfar = SCB->MMFAR;

    __BKPT(0); /* 调试器连接时停在此处；量产可改为落盘后复位 */
    while (1) {}
}

__attribute__((naked)) void HardFault_Handler(void) {
    __asm volatile(
        "tst lr, #4              \n"
        "ite eq                  \n"
        "mrseq r0, msp           \n"
        "mrsne r0, psp           \n"
        "b hardfault_c_handler   \n"
    );
}
```

拿到 `g_hf_frame.pc`（例如 `0x08004A2C`）后，直接反查精确源文件行号与内联调用栈：

```bash
arm-none-eabi-addr2line -e build/firmware.elf -a -f -i 0x08004A2C
```

## 3. `CFSR`（`0xE000ED28`）位域快速解码表

| 子寄存器 | 位域 | 标志名 | 常见触发原因 |
| :--- | :--- | :--- | :--- |
| `MMFSR` | `[7:0]` | `DACCVIOL` (bit 1) | 数据访问违例（空指针/越界访问受 MPU 保护区域） |
| `MMFSR` | `[7:0]` | `MMARVALID` (bit 7) | 置位时 `SCB->MMFAR` 保存精确违例地址 |
| `BFSR` | `[15:8]` | `PRECISERR` (bit 9) | 精确数据总线错误（访问未使能时钟的外设寄存器或非法 SRAM 地址） |
| `BFSR` | `[15:8]` | `IMPRECISERR` (bit 10) | 非精确写缓冲总线错误（可在调试时设 `SCnSCB->ACTLR |= 2` 强制变精确） |
| `BFSR` | `[15:8]` | `BFARVALID` (bit 15) | 置位时 `SCB->BFAR` 保存触发错误的目标地址 |
| `UFSR` | `[31:16]` | `UNDEFINSTR` (bit 16) | 非法指令（函数指针未初始化/栈溢出踩坏返回地址） |
| `UFSR` | `[31:16]` | `INVSTATE` (bit 17) | Thumb 状态位丢失（常见于强转偶数函数地址或向量表错误） |
| `UFSR` | `[31:16]` | `UNALIGNED` (bit 24) | 未对齐访问（在开启 `UNALIGN_TRP` 或 `LDM/STM` 强转结构体时） |
| `UFSR` | `[31:16]` | `DIVBYZERO` (bit 25) | 整数除零（开启 `SCB_CCR_DIV_0_TRP_Msk` 后触发） |

## 4. SWD 连接故障排障矩阵

| 报错现象 | 常见根因 | 处理办法 |
| :--- | :--- | :--- |
| `No ACK received` / `DP write failed` | 线缆接触不良、未共地、目标未供电或波特率过高 | 万用表测 `VTref` 是否为 `3.3V`；改用 `-f 100000` 降频重试 |
| 烧录一次后再也连不上 | 新固件复用了 `SWDIO/SWCLK` 或启动即进入 `Stop/Standby` | 按住 `NRST` 执行 `--connect under-reset` 整片擦除，或临时拉高 `BOOT0` |
| `Flash algorithm failed` / `RDP locked` | 芯片启用了读保护（Option Bytes RDP Level 1） | 使用厂商工具或脚本将 RDP 降回 Level 0（会自动触发整片擦除） |
| Windows 报 `Access denied` / 找不到 USB 设备 | 探针被其他 IDE 占用或 WinUSB 驱动缺失 | 关闭 Keil / OpenOCD / STM32CubeProgrammer；核验设备管理器驱动 |

> [!WARNING]
> 热插拔 `CMSIS-DAP` / `ST-Link` 前务必确认 **GND 先共地、电平匹配（3.3V vs 1.8V）**，并避免同时用电脑 USB 与外部 `24V` 稳压源向 `3.3V` 引脚反灌电流。
