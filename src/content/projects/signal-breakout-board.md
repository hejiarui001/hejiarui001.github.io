---
title: "动力与信号转接小板（4×3 邮票孔拼板）"
summary: "面向整机布线的紧凑 4 层 XT30PW(2+2) 转 GH1.25 信号分接小板，采用 4×3 阵列拼板与邮票孔设计，方便一次性打样批量装配。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["转接板", "XT30", "拼板", "邮票孔", "4层板"]
featured: false
status: "Maintained"
license: "CERN-OHL-S v2"
metrics: "4 层板 · 4×3 邮票孔拼板 · 72 元素"
cover: "/images/projects/signal-breakout-board-pcb.png"
order: 18
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `转接小板` |
| PCB 层数 / 元素数 | `4` 层 / `72` 个 PCB 器件/安装单元（拼板后） |
| 拼板规格 | `4 × 3` 共 `12` 片单元小板（邮票孔连接） |
| 接口类型 | `XT30PW(2+2)` / `XT30PW` / `GH1.25-2P` |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![动力与信号转接小板拼板预览](/images/projects/signal-breakout-board-pcb.png)

## 单元板核心 BOM

| 位号 | 型号 / 规格 | 封装 | 单片数量 |
| :--- | :--- | :--- | :--- |
| `U2` | `XT30PW(2+2)-M.G.B` | `CONN-TH-4P` | 1 |
| `CN2` | `XT30PW-M30.G.Y` | `CONN-TH` | 1 |
| `CN1` | `GH1.25-2PWT` | `CONN-SMD-2P` | 1 |
| `U1, U3` | `4.5×1.5` 结构定位焊盘 | 定制 | 2 |

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
