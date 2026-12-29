---
title: "气泵控制板（STM32F103 + CAN 多路控制）"
summary: "面向气动机构驱动的 4 层控制主板：采用 STM32F103C8T6 与 SN65HVD232DR CAN 收发器，集成多路功率驱动通道、状态 LED 与 30P 高密度板间连接器。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["STM32F103", "CAN", "气动控制", "4层板"]
featured: true
status: "Maintained"
license: "CERN-OHL-S v2"
metrics: "4 层板 · 157 器件 · 11 页原理图 / 5 块 PCB"
cover: "/images/projects/air-pump-controller-pcb.png"
order: 3
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `气泵控制板` |
| PCB 层数 / 器件数（主预览板） | `4` 层 / `157` 个 PCB 器件 |
| 工程规模 | `11` 页原理图 / `5` 块 PCB 子板 |
| 核心芯片 | `STM32F103C8T6` + `SN65HVD232DR`（3.3V CAN） |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![气泵控制板 PCB 预览](/images/projects/air-pump-controller-pcb.png)

## 设计要点

- 面向多路气泵/电磁阀协同动作，主控与功率通道分区布局，并配备多路独立动作状态指示 LED；
- 板载 `SN65HVD232DR` `3.3V` CAN 收发器直接接入机器人主控总线，支持远程指令开关与状态回传；
- 电源入口配置 `BLM18PG300SN1D` 磁珠滤波，减小感性负载通断对控制域的传导干扰；
- 该工程包含多个子板版本（共 11 页原理图 / 5 块 PCB），上图与下表展示首块主控板预览与首页核心 BOM。

## 首页关键器件 BOM 汇总

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `U1` | `STM32F103C8T6` | `LQFP-48` | 1 |
| `U4` | `SN65HVD232DR` CAN 收发器 | `SOIC-8` | 1 |
| `U6` | `X0812WVS-30AS-9TV01` 30P 连接器 | `CONN-SMD-30P` | 1 |
| `L2, L3` | `BLM18PG300SN1D` 磁珠 | `0603` | 2 |
| `X1` | `X50328MSB2GI` 8MHz 晶振 | `SMD-5032` | 1 |
| `CN2, CN3` | `WAFER-GH1.25-2PWB` | `CONN-TH-2P` | 2 |
| `CN5` | `WAFER-XH2.54-4PWZ` | `CONN-TH-4P` | 1 |
| `LED1` | `XL-1608SURC-06` | `LED-0603` | 1 |

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
