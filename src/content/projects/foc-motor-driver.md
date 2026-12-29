---
title: "FOC 无刷电机驱动板（STM32G431 + MP6539）"
summary: "圆形紧凑型 4 层 FOC 矢量控制驱动板：主控采用 STM32G431CBT6，搭配 MP6539GF-Z 三相栅极驱动、MA600GQE 磁编码器与 TJA1051T/3 CAN 收发器，面向高动态响应关节/云台电机。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["FOC", "STM32G431", "MP6539", "CAN", "4层板"]
featured: true
status: "Active"
license: "CERN-OHL-S v2"
metrics: "4 层圆形板 · 118 器件 · 含磁编码与 CAN"
cover: "/images/projects/foc-motor-driver-pcb.png"
order: 2
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `FOC` |
| PCB 层数 / 器件数 | `4` 层（圆形轮廓）/ `118` 个 PCB 器件 |
| 原理图页数 / PCB 数量 | `1` 页原理图 / `1` 块 PCB |
| 核心芯片 | `STM32G431CBT6` + `MP6539GF-Z` + `MA600GQE` + `TJA1051T/3` |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![FOC 无刷电机驱动板 PCB 预览](/images/projects/foc-motor-driver-pcb.png)

## 硬件架构亮点

- **算力与定时器**：`STM32G431CBT6`（Cortex-M4F，自带高级定时器与数学加速），满足高速电流环/速度环/位置环 FOC 运算。
- **三相驱动功率级**：`MP6539GF-Z` 三相 MOSFET 栅极驱动芯片配合 6 颗 `PDFN-8 (5.8×5.0)` 功率管，板边引出 `U / V / W` 大电流三相焊盘，前端配备 `SMBJ36CA` 双向 TVS 吸收反电动势尖峰。
- **采样与反馈**：集成 `RS724XQ` 运放进行相电流放大采样；板载 `MA600GQE-0000-Z`（`WQFN-16`）磁编码器，支持同轴贴装闭环检测。
- **总线互联**：板载 `TJA1051T/3/1J` CAN 收发器与 `SK6013BS5-33` 稳压电路，适合多关节总线级联。

## 关键器件 BOM 汇总

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `U1` | `STM32G431CBT6` | `LQFP-48` | 1 |
| `U2` | `MP6539GF-Z` 三相栅极驱动 | `ETSSOP-28-EP` | 1 |
| `U6` | `MA600GQE-0000-Z` 磁编码器 | `WQFN-16` | 1 |
| `U10` | `TJA1051T/3/1J` CAN 收发器 | `SOIC-8` | 1 |
| `U12` | `RS724XQ` 四运放（相电流采样） | `TSSOP-14` | 1 |
| `U7, U9` | `SK6013BS5-33` | `SOT-23-5` | 2 |
| `D2` | `SMBJ36CA` 双向 TVS | `SMB` | 1 |
| `D5, D6` | `B16WS` 肖特基 | `SOD-323` | 2 |
| `Q7` | `S8050(0.5A)` | `SOT-23-3` | 1 |
| `X1` | `TAXM8M4RDBCCT2T` 晶振 | `CRYSTAL-3225` | 1 |
| `CN1` | `WAFER-100W-6A` 6P 接口 | `CONN-SMD` | 1 |
| `CN2` | `X1251WRS-02HF-LPSW` 2P 接口 | `CONN-SMD` | 1 |

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
