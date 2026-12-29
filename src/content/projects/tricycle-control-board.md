---
title: "三轮车控制底板（STM32RCT6 模块化母板）"
summary: "面向智能车/三轮底盘的双层集成母板：适配 STM32RCT6 核心板、双路电机驱动接口、舵机接口、LM2596S 稳压与 AMS1117 3.3V、OLED 显示及蜂鸣器按键交互。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["STM32", "智能车", "控制底板", "OLED", "2层板"]
featured: false
status: "Maintained"
license: "CERN-OHL-S v2"
metrics: "2 层板 · 33 器件 · 双排 2×26P 插接"
cover: "/images/projects/tricycle-control-board-pcb.png"
order: 15
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `三轮车` |
| PCB 层数 / 器件数 | `2` 层 / `33` 个 PCB 器件 |
| 原理图页数 / PCB 数量 | `2` 页原理图 / `2` 块 PCB |
| 供电架构 | `LM2596S` 降压模块 + `AMS1117-3.3` |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![三轮车控制底板 PCB 预览](/images/projects/tricycle-control-board-pcb.png)

## 关键器件 BOM 汇总

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `U21` | `STM32RCT6` 核心板插槽 | `STM32RCT6` | 1 |
| `LM2596S1` | DC-DC 降压稳压模块 | 模块插座 | 1 |
| `U1` | `AMS1117-3.3` | `SOT-223` | 1 |
| `P201, P202` | `2×26P` 拓展排针 | `HDR-TH-52P` | 2 |
| `U17~U20` | `XY-XHB2.54-6A21` 6P 接口 | `HDR-TH-6P` | 4 |
| `U9, U10` | 舵机三线接口 | `Servo` | 2 |
| `U3, U7` | `2×5P` 拓展口 | `HDR-TH-10P` | 2 |
| `SW2~SW5` | `KH-6X6X5H-STM` 轻触按键 | `SW-SMD-4P` | 4 |
| `SW1` | `TK-6800-1` 电源开关 | `SW-TH` | 1 |
| `BEEP` | 蜂鸣器 | 直插 | 1 |

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
