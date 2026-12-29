---
title: "24V-12V 10A 同步降压电源模块（MPS MP9928）"
summary: "基于 MPS MP9928GF-P 控制器与双颗 WSD90P06DN56 功率 MOSFET 的大电流 24V→12V 10A 同步 Buck 方案（当前嘉立创工程处于原理图阶段）。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["MPS", "MP9928", "Buck", "电源", "24V-12V"]
featured: false
status: "Active"
license: "CERN-OHL-S v2"
metrics: "原理图已建 · 24V→12V / 10A · MP9928GF-P"
order: 19
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `24V-12V 10A MPS` |
| 当前进度 | 原理图已建立（`1` 页 / `7` 个核心器件），PCB 画布待布局 |
| 核心方案 | `MP9928GF-P` 同步降压控制器 + 外置双管 `WSD90P06DN56` |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## 原理图关键器件 BOM

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `U1` | `MP9928GF-P` 同步 Buck 控制器 | `HTSSOP-20-EP` | 1 |
| `Q1, Q2` | `WSD90P06DN56` 功率 MOSFET | `PDFN-8 (5.8×4.9)` | 2 |
| `L1` | `SLO1770C6R8MTT`（`6.8 µH` 大电流功率电感） | `IND-SMD (17.5×17.0)` | 1 |

> [!TIP]
> 后续完成 PCB 布局与满载测试后，将同步补充实测效率曲线、热成像温升与 PCB 预览图。

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
