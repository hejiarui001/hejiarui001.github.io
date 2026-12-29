---
title: "STM32 PIA 四层分层固件架构"
summary: "面向 Cortex-M 的可移植嵌入式软件骨架：隔离硬件寄存器、外设驱动、协议帧与业务控制循环，配合 DMA 环形缓冲与 VOFA+ 遥测闭环。"
date: 2026-11-12
category: "嵌入式与硬件"
tags: ["STM32", "C", "DMA", "RTOS", "VOFA+"]
featured: false
status: "Active"
metrics: "CPU 负载 < 12% · 零动态分配"
order: 6
---

## 项目背景

传统比赛或课程固件常常把 HAL 调用、中断标志、滤波计算和控制算法混写在 `main.c` 中，更换主控型号或调试新传感器时重构成本极高。

本项目将工程严格拆分为四层，使上层控制算法可以在不同 Cortex-M 芯片甚至 PC 仿真端直接复用：

1. **BSP / Hardware 层**：仅封装时钟、引脚映射与 HAL/LL 寄存器访问；
2. **Driver / Midware 层**：实现无阻塞 DMA 环形缓冲、软件定时器与外设状态机；
3. **Protocol 层**：统一二进制遥测帧与指令校验（CRC16 / JustFloat），支持上位机实时调参；
4. **Application 层**：纯周期任务调度与闭环控制，不直接依赖芯片头文件。

```mermaid
flowchart LR
  BSP["BSP / Hardware 层 (HAL/LL)"] --> DRV["Driver / Midware 层 (DMA 环形缓冲)"]
  DRV --> PROTO["Protocol 层 (CRC16 / JustFloat)"]
  PROTO --> APP["Application 层 (闭环控制)"]
  PROTO -.-> VOFA["VOFA+ 上位机遥测"]
  VOFA -.-> PROTO
```

## 核心工程指标

| 指标 | 设计目标 | 实测表现 |
| :--- | :--- | :--- |
| 堆内存动态分配 | 禁止 `malloc` | 0 字节 |
| 串口连续接收丢包率 | 921600 bps 无丢帧 | 0%（DMA 双缓冲 + 空闲中断） |
| 主循环抖动 | `< 50 µs` | `~18 µs`（DWT 周期计数器采样） |

## 调试与烧录闭环

配合自动化脚本调用 `pyocd` 烧录 `.elf` / `.hex` 后，直接挂载串口遥测通道即可在 VOFA+ 中实时观察控制量与误差曲线，大幅缩短闭环整定周期。
