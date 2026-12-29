---
title: "主赛遥控器（STM32F407 + ESP32-S3 双核主板）"
summary: "面向 Robocon 机器人竞赛的 V1.0 双核异构遥控器主板：STM32F407VET6 负责摇杆 ADC/按键/UI/电源监控，ESP32-S3-WROOM-1U 负责低延迟无线通信，集成 2S 18650 升压充电与数模隔离供电。"
date: 2026-12-29
category: "嵌入式与硬件"
tags: ["STM32F407", "ESP32-S3", "Robocon", "4层板", "MP2672A"]
featured: true
status: "Active"
license: "CERN-OHL-S v2"
metrics: "4 层板 · 159 器件 · 4 页原理图 / 2 块 PCB"
cover: "/images/projects/competition-remote-controller-pcb.png"
order: 1
---

## 工程规格概览

| 项 | 参数（提取自嘉立创 EDA 专业版） |
| :--- | :--- |
| 工程名称 | `主赛遥控器`（V1.0） |
| PCB 层数 / 器件数 | `4` 层 / `159` 个 PCB 器件 |
| 原理图页数 / PCB 数量 | `4` 页原理图 / `2` 块 PCB |
| 主控架构 | `STM32F407VET6`（168MHz Cortex-M4）+ `ESP32-S3-WROOM-1U-N8R8` |
| 开源硬件协议 | **CERN-OHL-S v2**（强互惠开源硬件许可） |

## PCB 预览

![主赛遥控器 PCB 布局预览](/images/projects/competition-remote-controller-pcb.png)

## 核心硬件特性

- **双核高性能架构**：`STM32F407VET6` 负责高精度摇杆 ADC 采样、16 键扫描、4 路拨动开关、SPI 屏幕 UI 刷新与 I2C 电池监控；`ESP32-S3-WROOM-1U-N8R8`（8MB Flash / 8MB PSRAM，外置高增益天线）负责低延迟无线收发（Wi-Fi / ESP-NOW / BLE），双核通过独立硬件串口与心跳 IO 互联。
- **2S 锂电池管理系统**：双节 `18650` 串联供电（`7.4V ~ 8.4V`）；集成 `HY2120-CB` + 双 MOS（`DO3012AA`）实现过充/过放/过流保护；采用 `MP2672A` 同步升压充电芯片（Type-C 5V 输入升压至 2S，含路径管理与 I2C 监控）。
- **数模隔离供电**：`MP2315` 将电池降压至 `+5V`；数字域 `3V3D` 由 `LD1117-3.3` 供电；模拟域 `3V3A` 由低噪声 LDO `SPX3819M5-L-3-3` 独立供给 `VDDA/VREF+` 与双摇杆电位器，配合 `R41`（`0Ω`）实现 `AGND/PGND` 单点接地。
- **人机交互**：双轴模拟摇杆（4 路 ADC，均带 `1kΩ + 100nF` RC 低通滤波）、16 颗独立轻触按键（无冲）、4 颗单刀双掷拨动开关、SPI 液晶屏（PWM 背光调光）与双 Type-C 接口（`5.1kΩ` CC 下拉兼容 C-to-C 线）。

## 关键器件 BOM 汇总

| 位号 | 型号 / 规格 | 封装 | 数量 |
| :--- | :--- | :--- | :--- |
| `U2` | `STM32F407VET6` | `LQFP-100` | 1（主控） |
| `U5` | `ESP32-S3-WROOM-1U-N8R8` | `WIRELM-SMD` | 1 |
| `U1, U3` | `YK16S-L7.2-B10Ka` 双轴摇杆 | `JOYTICK-TH` | 2 |
| `U8` | `LD1117-3.3` | `SOT-223` | 1 |
| `U9` | `SPX3819M5-L-3-3` | `SOT-23-5` | 1 |
| `Q1, Q2` | `DO3012AA` | `SOT-23-3` | 2 |
| `BT3, BT4` | `BH-18650-4` 电池座 | `BAT-SMD` | 2 |
| `KEY1~KEY16` | `K2-1817UQ-C4SW-01` 轻触开关 | `KEY-SMD` | 16 |
| `SW1~SW4` | `1MS1T2B4M7QES` 拨动开关 | `SW-TH` | 4 |
| `USB1, USB2` | `MC-403L68-Z10` Type-C | `USB-TYPE-C-SMD` | 2 |
| `CN2, CN3` | `GH125-S04DCA-00` 4P 接口 | `CONN-SMD` | 2 |

## 核心引脚分配

| 功能模块 | 信号名 | STM32 引脚 | ESP32-S3 / 备注 |
| :--- | :--- | :--- | :--- |
| 双核串口通信 | `MCU_TX_TO_ESP_RX` | `PC6` (`USART6_TX`) | `IO17` |
| 双核串口通信 | `MCU_RX_FROM_ESP_TX` | `PC7` (`USART6_RX`) | `IO18` |
| 充电芯片 I2C | `MP2672_SCL` / `SDA` | `PB8` / `PB9` | `I2C1`（`4.7kΩ` 上拉） |
| 左摇杆 ADC | `JOY_LX_ADC` / `JOY_LY_ADC` | `PC0` / `PC1` | 经 RC 滤波 |
| 右摇杆 ADC | `JOY_RX_ADC` / `JOY_RY_ADC` | `PA5` / `PA4` | 经 RC 滤波 |
| SPI 屏幕总线 | `LCD_SCLK` / `LCD_MOSI` | `PB13` / `PB15` | `SPI2` |
| SPI 屏幕控制 | `RST` / `DC` / `CS` / `BL_PWM` | `PD8` / `PD9` / `PD10` / `PD12` | 支持 PWM 背光 |

## 上电与装配提醒

> [!WARNING]
> 1. 首次装入 18650 电池后，`HY2120` 保护芯片可能处于锁死状态，需插入 Type-C 充电 `1~2 s` 激活输出；
> 2. `ESP32-S3-WROOM-1U` 无板载天线，测试无线功能前**务必扣上 2.4GHz IPEX 外置天线**；
> 3. 焊接时切勿漏焊 `R41`（`0Ω` 单点地连接电阻）；16 颗按键按下接地，GPIO 需配置为内部上拉输入。

> [!NOTE]
> **开源硬件许可声明**：本工程依据 **CERN Open Hardware Licence Version 2 - Strongly Reciprocal (CERN-OHL-S v2)** 公开。允许学习、复刻、修改与商业使用，但任何基于本设计的衍生硬件及修改版本均须以相同协议开源并保留原作者署名。
