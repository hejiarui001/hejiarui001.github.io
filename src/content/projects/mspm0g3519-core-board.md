---
title: "MspM0G3519 核心板（LQFP-64）"
summary: "基于 TI MSPM0G3519SPMR 的双层最小系统核心板：双排 2×16P 标准 2.54mm 排针全引出 IO，板载主高频与 32.768kHz 低速晶振、复位按键与状态指示灯。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["MSPM0", "TI", "核心板", "LQFP-64", "2层板"]
featured: false
status: "Active"
license: "CERN-OHL-S v2"
metrics: "2 层板 · 31 器件 · 双排 2×16P 全引出"
cover: "/images/projects/mspm0g3519-core-board-pcb.png"
order: 14
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `MspM0G3519核心板` |
| PCB 层数 / 器件数 | `2` 层 / `31` 个 PCB 器件 |
| 原理图页数 / PCB 数量 | `2` 页原理图 / `2` 块 PCB |
| 核心芯片 | `MSPM0G3519SPMR`（`LQFP-64`） |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![MspM0G3519 核心板 PCB 预览](/images/projects/mspm0g3519-core-board-pcb.png)

## 关键器件 BOM 汇总

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `U1` | `MSPM0G3519SPMR` | `LQFP-64` | 1 |
| `X1` | `X322540MPB4SI`（40MHz 主晶振） | `OSC-SMD-3225` | 1 |
| `X2` | `X321532768KGD2SI`（32.768kHz RTC） | `OSC-SMD-3215` | 1 |
| `U10, U11` | `KH-2.54FH-2X16P-H8.5` 排母/排针 | `HDR-TH-2×16P` | 2 |
| `PWR1` | `NCD0402R1` 电源指示灯 | `LED-0402`（红） | 1 |
| `USER` | `XL-1005UGC` 用户指示灯 | `LED-0402`（绿） | 1 |

## 布局亮点

- 晶振 `X1` / `X2` 及匹配电容紧凑布置于芯片时钟脚旁，走线最短化；
- 四角标准安装孔 + 两侧 `2×16P` 等距排针，方便直接插接到竞赛底板或面包板测试。

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
