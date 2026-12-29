---
title: "CAN 总线与舵轮电源转接板"
summary: "面向多路舵轮与升降机构的 4 层集中配电与 CAN 总线分配板：集成 XT30PW(2+2) 动力+信号一体接口、XT30PW 电源口、GH1.25 与 DB125 端子。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["CAN", "转接板", "XT30", "舵轮", "4层板"]
featured: false
status: "Maintained"
license: "CERN-OHL-S v2"
metrics: "4 层板 · 9 页原理图 / 8 块 PCB 系列"
cover: "/images/projects/can-bus-adapter-pcb.png"
order: 16
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `CAN转接板` |
| PCB 层数 / 器件数（主预览板） | `4` 层 / `39` 个 PCB 器件 |
| 工程规模 | `9` 页原理图 / `8` 块 PCB 子板 |
| 核心丝印分区 | `舵轮`、`升降`、`舵轮电源`、`妙板`、`CAN1 / CAN2` |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![CAN 总线与舵轮电源转接板 PCB 预览](/images/projects/can-bus-adapter-pcb.png)

## 首页关键接口 BOM

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `U3` | `XT30PW(2+2)-M.G.B` 动力+信号一体头 | `CONN-TH-4P` | 1 |
| `CN1` | `XT30PW-M30.G.Y` 电源接口 | `CONN-TH` | 1 |
| `U1` | `DB125-2.54-5P-GN-S` 绿端子 | `CONN-TH-5P` | 1 |
| `U9` | `BX-GH1.25-2PWT` CAN 信号头 | `CONN-SMD-2P` | 1 |

## 工程特点

- 采用大面积 `CAN1` / `CAN2` 与独立电源分组丝印标注，整机线束插接防呆清晰；
- 内部包含多版转接板设计（共 9 页原理图 / 8 块 PCB），上图展示主集中转接板 4 层布局。

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
