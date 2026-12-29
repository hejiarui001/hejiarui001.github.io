---
title: "PCB 圆形导电滑环（4 层多同心环）"
summary: "面向旋转机构供电与信号传输的 4 层 PCB 平面导电滑环：4 组同心镀金/沉金铜环配合密集过孔与 6 孔对称安装法兰，结构紧凑低成本。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["导电滑环", "Slip Ring", "PCB", "结构件", "4层板"]
featured: false
status: "Maintained"
license: "CERN-OHL-S v2"
metrics: "4 层圆形环盘 · 2 套 PCB 设计"
cover: "/images/projects/pcb-slip-ring-pcb.png"
order: 17
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `导电滑环` |
| PCB 层数 / 器件数 | `4` 层 / `10` 个焊盘/过孔元素 |
| 原理图页数 / PCB 数量 | `2` 页原理图 / `2` 块 PCB |
| 机械结构 | 中空通孔 + 6 颗圆周均布安装孔 + 4 路同心铜环 |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![PCB 圆形导电滑环预览](/images/projects/pcb-slip-ring-pcb.png)

## 结构与工艺说明

- 4 组同心环形接触轨通过密集过孔引导至背面引出焊盘，避免电刷旋转侧与引线焊点发生干涉；
- 建议打样时选择 **沉金（ENIG）工艺** 与适当加厚铜厚（`2 oz`），提升电刷滑动耐磨性与接触电阻稳定性。

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
