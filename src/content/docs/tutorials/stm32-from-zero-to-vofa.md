---
title: "从零开始：STM32 点灯、DMA 串口到 VOFA+ 实时波形"
description: "零基础手把手教程：从买板接线、STM32CubeMX 图形化配置、编写非阻塞点灯与 DMA 串口代码、pyOCD 命令行烧录，一直到在 VOFA+ 看到双路正弦波。"
section: "从零实战教程"
order: 1
---

如果你刚拿到一块 STM32 开发板（以最常见的 `STM32F103C8T6` 蓝丸板或 `STM32F407` 核心板为例），照着这篇教程从头做一遍，大约 30 分钟就能打通 **「接线 → 建工程 → 写代码 → 烧录 → 上位机实时画波形」** 的完整闭环。

```mermaid
flowchart LR
  S0["Step 0: 接线与装工具"] --> S1["Step 1: CubeMX 图形化配置"]
  S1 --> S2["Step 2: 写入点灯 + DMA 发送代码"]
  S2 --> S3["Step 3: 编译与 pyOCD 烧录"]
  S3 --> S4["Step 4: VOFA+ 看到双路正弦波"]
```

---

## Step 0：准备硬件、接线与软件

### 0.1 硬件清单（成本约 25~50 元）

- STM32 核心板 1 块（示例：`STM32F103C8T6`，板载 LED 在 `PC13`）
- 调试下载器 1 个（推荐 `CMSIS-DAP`，免装复杂驱动；`ST-Link V2` 也可）
- `USB-TTL` 串口模块 1 个（如 `CH340G` / `CP2102`）
- 杜邦线（母对母）7~8 根

### 0.2 逐针接线对照表

| 调试器 / 串口模块引脚 | 连接到 STM32 引脚 | 说明 |
| :--- | :--- | :--- |
| `CMSIS-DAP` `3V3` | `3V3` | 若开发板已插 USB 供电，这根线**可以不接**，避免双电源打架 |
| `CMSIS-DAP` `GND` | `GND` | **必接**（共地基准） |
| `CMSIS-DAP` `SWDIO` | `SWDIO` (`PA13`) | SWD 双向数据线 |
| `CMSIS-DAP` `SWCLK` | `SWCLK` (`PA14`) | SWD 时钟线 |
| `USB-TTL` `GND` | `GND` | **必接**（不共地会收到满屏乱码） |
| `USB-TTL` `TXD` | `PA10` (`USART1_RX`) | **交叉连接**：发送对接收 |
| `USB-TTL` `RXD` | `PA9` (`USART1_TX`) | **交叉连接**：接收对发送 |

> [!WARNING]
> **新手第一大忌**：检查 `USB-TTL` 模块上的跳线帽，确保电平选择在 **`3.3V`** 而不是 `5V`。另外切记 `TX` 接 `RX`、`RX` 接 `TX`，接反不会烧板子，但永远收不到数据。

### 0.3 需要安装的软件

1. **STM32CubeMX**：图形化生成初始化代码（官网免费下载）。
2. **编译环境**：`arm-none-eabi-gcc` + `make`（或 Keil MDK / STM32CubeIDE）。
3. **烧录工具 pyOCD**：在终端执行 `pip install pyocd`，然后安装芯片支持包：
   ```bash
   pyocd pack update
   pyocd pack install stm32f103c8
   ```
4. **VOFA+**：免费跨平台波形上位机（支持 Windows / Linux）。

---

## Step 1：用 STM32CubeMX 生成工程

打开 STM32CubeMX，点击 **ACCESS TO MCU SELECTOR**，搜索并双击 `STM32F103C8Tx`，按下面 5 步依次点选：

1. **开启 SWD 调试口（最关键，防止烧一次就锁死！）**
   - 左侧栏展开 `System Core` → `SYS`
   - 将 `Debug` 下拉框改为 **`Serial Wire`**（右侧 `PA13`、`PA14` 会变绿显示 `SYS_JTMS-SWDIO` 和 `SYS_JTCK-SWCLK`）
2. **配置外部晶振与时钟树**
   - `System Core` → `RCC` → `High Speed Clock (HSE)` 选择 **`Crystal/Ceramic Resonator`**
   - 切到顶部 **Clock Configuration** 标签页：
     - 输入框 `Input frequency` 填 `8`（8 MHz 晶振）
     - `PLL Source Mux` 选 `HSE`
     - `PLLMul` 选 `x9`
     - `System Clock Mux` 选 `PLLCLK`
     - 确认右侧 `HCLK (MHz)` 显示为 **`72`**
3. **配置板载 LED 引脚**
   - 在芯片引脚图上左键单击 `PC13` → 选择 **`GPIO_Output`**
   - `System Core` → `GPIO` → 选中 `PC13`，将 `GPIO output level` 设为 `High`（多数蓝丸板低电平点亮 LED），`User Label` 填 `LED`
4. **配置 `USART1` 串口与 DMA**
   - 左侧栏展开 `Connectivity` → `USART1` → `Mode` 选择 **`Asynchronous`**
   - 下方 `Parameter Settings`：`Baud Rate` 设为 **`115200`**（跑通后再试 `921600`）
   - 切到 `DMA Settings` 标签页 → 点击 `Add` → 添加 **`USART1_TX`**，方向 `Memory To Peripheral`，模式 `Normal`
   - 切到 `NVIC Settings` 标签页 → 勾选 **`USART1 global interrupt`**（确保 `HAL_UART_Transmit_DMA` 发送完成后能自动复位忙标志）
5. **生成代码**
   - 切到顶部 **Project Manager** 标签页
   - `Project Name` 填 `stm32_vofa_demo`（**路径和项目名严禁包含中文和空格**）
   - `Toolchain / IDE` 选你正在使用的工具链（如 `Makefile` / `CMake` / `MDK-ARM`）
   - 左侧 `Code Generator` 勾选 **`Generate peripheral initialization as a pair of '.c/.h' files per peripheral`**
   - 点击右上角 **GENERATE CODE**

> [!CAUTION]
> 如果你在 Step 1 忘记把 `SYS -> Debug` 设为 `Serial Wire`，新程序一烧进去就会关闭调试口，第二次烧录会报 `No ACK`。遇到这种情况只需按住板子 `RESET` 键再点烧录（或执行 `pyocd erase --chip --connect under-reset`）即可救回。

---

## Step 2：写入非阻塞点灯与 VOFA+ 波形代码

打开生成的 `Core/Src/main.c`，找到注释 `/* USER CODE BEGIN Includes */` 到 `/* USER CODE END Includes */` 之间，加入 `<math.h>`：

```c
/* USER CODE BEGIN Includes */
#include <math.h>
/* USER CODE END Includes */
```

在 `/* USER CODE BEGIN PV */` 之间定义 `JustFloat` 发送结构体（注意：`static` 放在全局，避免 DMA 异步读到失效栈内存）：

```c
/* USER CODE BEGIN PV */
typedef struct __attribute__((packed)) {
    float   ch[2];      /* 通道 0: sin, 通道 1: cos */
    uint8_t tail[4];    /* JustFloat 固定帧尾: 00 00 80 7F */
} vofa_frame_t;

static vofa_frame_t g_vofa = {
    .tail = { 0x00U, 0x00U, 0x80U, 0x7FU }
};
/* USER CODE END PV */
```

再找到主循环 `/* USER CODE BEGIN 3 */`，写入以下**零阻塞**逻辑（每 `10 ms` 发一帧波形，每 `500 ms` 翻转一次 LED）：

```c
/* USER CODE BEGIN 3 */
static uint32_t last_led_ms  = 0U;
static uint32_t last_wave_ms = 0U;
static float    phase        = 0.0f;

uint32_t now = HAL_GetTick();

/* 每 500ms 翻转 LED（不使用 HAL_Delay 阻塞 CPU） */
if (now - last_led_ms >= 500U) {
    last_led_ms = now;
    HAL_GPIO_TogglePin(LED_GPIO_Port, LED_Pin);
}

/* 每 10ms（100Hz）通过 DMA 发送双路正弦/余弦波 */
if (now - last_wave_ms >= 10U) {
    last_wave_ms = now;
    if (huart1.gState == HAL_UART_STATE_READY) {
        g_vofa.ch[0] = sinf(phase);
        g_vofa.ch[1] = cosf(phase);
        phase += 0.1f;
        if (phase > 6.2831853f) phase -= 6.2831853f;
        HAL_UART_Transmit_DMA(&huart1, (uint8_t *)&g_vofa, sizeof(g_vofa));
    }
}
/* USER CODE END 3 */
```

> [!TIP]
> 一定要把代码写在 `/* USER CODE BEGIN ... */` 和 `/* USER CODE END ... */` **注释里面**。这样以后重新用 CubeMX 改引脚再点 Generate Code 时，你写的代码不会被覆盖删除。

---

## Step 3：编译并一键烧录

在工程根目录打开终端（如果使用 Makefile 工程）：

```bash
# 1. 编译（Linux/Windows 若未装 -lm 需在 Makefile 的 LDLIBS 加 -lm）
make -j4

# 2. 先确认电脑识别到了调试器
pyocd list

# 3. 烧录固件并自动复位运行
pyocd flash -t stm32f103c8 --verify build/stm32_vofa_demo.elf
```

预期终端输出类似：

```text
[====================] 100%
Programmed 8192 bytes (8 pages) at 24.51 kB/s
```

此时观察开发板：板载 LED 应该已经开始以 **1 秒周期（亮 0.5s、灭 0.5s）** 均匀闪烁。

---

## Step 4：在 VOFA+ 中看到双路正弦波

1. 打开 VOFA+，在左上角或右侧连接栏设置：
   - **协议引擎**：选择 **`JustFloat`**
   - **接口**：`Serial`
   - **端口**：选择你的 `USB-TTL` 对应的 `COMx`（Linux 为 `/dev/ttyUSB0`）
   - **波特率**：**`115200`**（必须与 CubeMX 一致）
2. 点击左侧 **控件图标**，把 **`波形图 (Wave)`** 拖到中间空白画布上并拉大。
3. 在波形图上右键 → **Y 轴**，将 `I0` 和 `I1`（两路通道）全部勾选添加。
4. 点击右上角 **圆点连接按钮**（变为绿色/蓝色亮起），点击波形图右下角 **`Auto`** 自适应缩放。

你应该会立刻看到两条相差 $90^\circ$ 的平滑正弦波和余弦波向右滚动。

---

## Step 5：新手最常踩的 4 个坑

| 现象 | 最常见原因 | 解决方法 |
| :--- | :--- | :--- |
| LED 不闪、`pyocd` 报错找不到设备 | 没插好 `SWDIO/SWCLK` 或 `SYS->Debug` 没选 `Serial Wire` | 核对 Step 0 接线，执行 `pyocd erase --chip --connect under-reset` |
| VOFA+ 收到数据计数狂涨，但波形是直线/乱跳 | 协议没选 `JustFloat`，或波特率不一致 | 检查是否误选成 `FireWater` / `RawData`，两边波特率统一 `115200` |
| VOFA+ 一直只发出一帧就再也不动 | 忘记勾选 `USART1 global interrupt` | 回 CubeMX 勾选 `NVIC -> USART1 global interrupt`，导致 DMA 回调无法释放 `gState` |
| 编译报错 `undefined reference to sinf` | GCC 链接器缺少数学库 `-lm` | 在 Makefile 的 `LDFLAGS` 或 `LIBS` 中添加 `-lm` |

走通这一篇后，把 `g_vofa.ch[0/1]` 换成你的编码器速度和目标速度，就正式拥有了可视化闭环调参环境！接着可以阅读 [嵌入式 PID 离散化实战](/blog/pid-discretization-and-anti-windup/)。
