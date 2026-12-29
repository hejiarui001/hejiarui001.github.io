---
title: "大电流分电板（4 层 XT60 / XT30 PDB）"
summary: "面向高功率机器人底盘的 4 层大电流分电板：采用 4 路 XT60PW-M 主汇流与 4 路 XT30PW-M 分支输出，并配合密集散热/载流过孔阵列降低内阻与温升。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["PDB", "分电板", "XT60", "XT30", "4层板"]
featured: false
status: "Maintained"
license: "CERN-OHL-S v2"
metrics: "4 层板 · 4×XT60 + 4×XT30 · 密集过孔阵列"
cover: "/images/projects/high-current-pdb-pcb.png"
order: 13
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `大电流板子` |
| PCB 层数 / 器件数 | `4` 层 / `28` 个 PCB 器件 |
| 原理图页数 / PCB 数量 | `2` 页原理图 / `2` 块 PCB |
| 接插件配置 | `4× XT60PW-M` + `4× XT30PW-M` |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![大电流分电板 PCB 预览](/images/projects/high-current-pdb-pcb.png)

## 关键器件 BOM 汇总

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `CN1, CN2, CN3, CN5` | `XT60PW-M` 卧贴大电流接口 | `CONN-TH_XT60PW-M` | 4 |
| `CN4, CN10, CN11, CN12` | `XT30PW-M30.G.Y` 分支接口 | `CONN-TH_XT30PW-M` | 4 |
| `U11 ~ U26` | 汇流/过孔阵列模块 (`6×4`) | 定制焊盘阵列 | 16 |

## 设计细节

- 采用 **4 层整面铜皮叠加 + 密集过孔阵列** 在各 `24V` / `GND` 层间并联分流，降低单层走线压降与局部热点；
- 四个角落保留 `M3/M4` 安装孔并留足安全爬电边距，便于底盘叠装固定。

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
