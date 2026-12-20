---
title: "STM32 串口 DMA + 空闲中断环形缓冲实战笔记"
description: "在高波特率连续帧接收场景下，利用 DMA 循环模式与 IDLE 中断实现零丢帧、无阻塞数据流解析，并给出缓冲区容量估算公式。"
pubDate: 2026-11-25
tags: ["STM32", "DMA", "嵌入式", "C"]
draft: false
---

在高波特率串口通信（如 `921600 bps` 激光雷达、IMU 或 VOFA+ 调试通道）中，逐字节 `RXNE` 中断会急剧拉高 CPU 占空比。最可靠的工程解法是 **DMA 循环接收 + IDLE 空闲中断 + 无锁环形缓冲（Ring Buffer）**。

## 缓冲区最小容量估算

设波特率为 $B$（bps），每字节按 `8N1` 共 $10$ bit 计，主循环最坏处理周期为 $T_{\text{loop}}$，安全系数取 $k \ge 3$，则 DMA 缓冲区长度 $N_{\text{buf}}$ 应满足：

$$
N_{\text{buf}} \ge k \cdot \frac{B}{10} \cdot T_{\text{loop}}
$$

例如在 $B = 921600$ bps、$T_{\text{loop}} = 2\text{ ms}$ 时，单周期理论峰值字节数约 $184$ B，取 2 的幂次 $N_{\text{buf}} = 1024$ B 即可留出充足裕量，同时用位掩码替代取模运算。

## 核心推进逻辑（精简示例）

```c
#define RB_SIZE  1024U
#define RB_MASK  (RB_SIZE - 1U)

typedef struct {
    uint8_t  dma_buf[RB_SIZE];
    uint16_t read_pos;
} uart_rx_rb_t;

static inline uint16_t rb_available(const uart_rx_rb_t *rb, uint16_t write_pos) {
    return (uint16_t)((write_pos - rb->read_pos) & RB_MASK);
}

void uart_dma_poll(uart_rx_rb_t *rb, uint16_t ndtr_val) {
    uint16_t write_pos = (uint16_t)((RB_SIZE - ndtr_val) & RB_MASK);
    while (rb->read_pos != write_pos) {
        uint8_t ch = rb->dma_buf[rb->read_pos];
        rb->read_pos = (uint16_t)((rb->read_pos + 1U) & RB_MASK);
        protocol_feed_byte(ch);
    }
}
```

## 常见踩坑点

1. **开启 DMA 半满/全满中断但忘记清标志**：若仅依赖主循环轮询 + IDLE 中断，务必避免在 `IRQHandler` 中做耗时解析；
2. **Cache 一致性（Cortex-M7）**：在带 D-Cache 的型号（如 STM32H7）上，读取 DMA 缓冲前需执行 `SCB_InvalidateDCache_by_Addr()` 或将其放入非缓存 SRAM 区域；
3. **溢出恢复**：同时订阅 `ORE`（Overrun）错误中断并复位 DMA 指针，避免强干扰后串口静默卡死。
