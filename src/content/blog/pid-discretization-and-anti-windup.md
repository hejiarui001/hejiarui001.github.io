---
title: "嵌入式 PID 离散化、不完全微分与积分抗饱和实战"
description: "从连续域到离散域，完整给出位置式/增量式对比、截止频率到 α 系数推导、DWT 周期测算、完整 C 实现与 VOFA+ 阶跃波形故障诊断矩阵。"
pubDate: 2026-12-20
tags: ["控制算法", "PID", "STM32", "嵌入式"]
draft: false
---

在电机速度环、云台角度环与开关电源稳压等嵌入式闭环控制中，直接照抄理想 PID 公式通常会在上电实测时遭遇三类问题：**设定值阶跃打满输出（微分冲击）、高频编码器/IMU 噪声被成倍放大、以及执行器长期饱和后的剧烈超调（Integral Windup）**。

## 1. 闭环信号流

```mermaid
flowchart LR
  REF["目标值 r(k)"] --> SUM["误差 e = r - y"]
  SUM --> P["比例 P"]
  SUM --> I["抗饱和积分 I"]
  FB["反馈测量 y(k)"] --> D["先行不完全微分 D"]
  P --> OUT["输出叠加与限幅 u(k)"]
  I --> OUT
  D --> OUT
  OUT --> PLANT["被控对象 / 执行器"]
  PLANT --> FB
```

## 2. 位置式 vs 增量式如何选型

| 维度 | 位置式 PID | 增量式 PID |
| :--- | :--- | :--- |
| 输出物理意义 | 直接输出执行量 $u[k]$ | 输出本次增量 $\Delta u[k] = u[k] - u[k-1]$ |
| 执行器适用性 | 舵机、无刷力矩/电压环、占空比直驱 | 步进电机脉冲增量、需要手动/自动无扰切换 |
| 积分抗饱和实现 | 显式条件积分（Clamping）或反算跟踪 | 天然具备一定抗饱和特性，但仍需对累加后的 $u[k]$ 限幅 |
| 单拍故障风险 | 单次输出跳变后下一拍可恢复 | 传感器异常毛刺被累加器记住，需额外保护 |

## 3. 从物理截止频率反推不完全微分系数 $\alpha$

设控制周期为 $T_s$，误差 $e[k] = r[k] - y[k]$。把微分作用移到**测量值** $y[k]$ 上可消除目标值跳变带来的微分冲击；再串入一阶低通滤波器（截止频率 $f_c$），离散递推式为：

$$
D[k] = \alpha \cdot D[k-1] - (1 - \alpha) \cdot K_d \cdot \frac{y[k] - y[k-1]}{T_s}
$$

其中滤波系数由物理时间常数 $\tau = \frac{1}{2\pi f_c}$ 与采样周期 $T_s$ 决定（不再拍脑袋填魔数）：

$$
\alpha = \frac{\tau}{\tau + T_s} = \frac{1}{1 + 2\pi f_c T_s}
$$

**算例**：若速度环运行在 `1 kHz`（$T_s = 0.001\text{ s}$），希望保留 `25 Hz` 以内的有效阻尼信号并衰减高频编码器量化噪声，则：

$$
\alpha = \frac{1}{1 + 2\pi \times 25 \times 0.001} \approx 0.864
$$

## 4. 用 Cortex-M `DWT->CYCCNT` 测量真实 $\Delta t$

在有中断抢占或调度抖动的系统里，硬编码固定 `dt = 0.001f` 会引入积分与微分缩放误差。可直接读取内核周期计数器获取微秒级真实周期：

```c
#include <stdint.h>

static uint32_t g_last_cyc = 0U;

void dwt_init(void) {
    CoreDebug->DEMCR |= CoreDebug_DEMCR_TRCENA_Msk;
    DWT->CYCCNT = 0U;
    DWT->CTRL |= DWT_CTRL_CYCCNTENA_Msk;
    g_last_cyc = DWT->CYCCNT;
}

float dwt_get_dt_sec(uint32_t sysclk_hz) {
    uint32_t now = DWT->CYCCNT;
    uint32_t diff = now - g_last_cyc; /* 无符号减法自动处理 32 位回绕 */
    g_last_cyc = now;
    return (float)diff / (float)sysclk_hz;
}
```

## 5. 完整静态内存 C 实现（含死区、限幅与遇限削弱积分）

```c
#include <math.h>

typedef struct {
    float kp, ki, kd;
    float d_alpha;          /* 由截止频率 fc 计算: 1 / (1 + 2*pi*fc*dt) */
    float deadband;         /* 误差死区，抑制静差微抖 */
    float out_min, out_max;
    float i_min, i_max;
    float integral;
    float prev_meas;
    float prev_d;
} pid_ctrl_t;

void pid_reset(pid_ctrl_t *pid, float current_meas) {
    pid->integral = 0.0f;
    pid->prev_meas = current_meas;
    pid->prev_d = 0.0f;
}

float pid_update(pid_ctrl_t *pid, float ref, float meas, float dt) {
    if (dt < 1e-6f || dt > 0.1f) {
        dt = 0.001f; /* 防止异常断点暂停后 dt 爆表导致积分失控 */
    }

    float err = ref - meas;
    if (fabsf(err) < pid->deadband) {
        err = 0.0f;
    }

    float p_out = pid->kp * err;

    /* 微分先行 + 一阶低通不完全微分 */
    float d_raw = -pid->kd * (meas - pid->prev_meas) / dt;
    float d_out = pid->d_alpha * pid->prev_d + (1.0f - pid->d_alpha) * d_raw;
    pid->prev_meas = meas;
    pid->prev_d = d_out;

    /* 遇限削弱积分 (Conditional Integration / Clamping) */
    float next_i = pid->integral + pid->ki * err * dt;
    if (next_i > pid->i_max) next_i = pid->i_max;
    if (next_i < pid->i_min) next_i = pid->i_min;

    float u_unsat = p_out + next_i + d_out;
    float u_sat = u_unsat;
    if (u_sat > pid->out_max) u_sat = pid->out_max;
    if (u_sat < pid->out_min) u_sat = pid->out_min;

    /* 未饱和，或当前误差方向有助于退出饱和时才允许积分更新 */
    if ((u_unsat == u_sat) ||
        ((u_unsat > pid->out_max) && (err < 0.0f)) ||
        ((u_unsat < pid->out_min) && (err > 0.0f))) {
        pid->integral = next_i;
    }

    return u_sat;
}
```

## 6. VOFA+ 阶跃波形故障诊断矩阵

| 实测阶跃波形特征 | 高概率根因 | 优先调整动作 |
| :--- | :--- | :--- |
| 上升很快，随后呈现等幅/发散高频振荡 | $K_p$ 过大或采样相位滞后过大 | 下调 $K_p$，检查滤波群延迟与控制频率 |
| 稳态时输出 `u_sat` 剧烈毛刺，电机发啸叫 | $K_d$ 放大了传感器量化噪声 | 降低 $f_c$（增大 $\alpha$）或适当调小 $K_d$ |
| 达到目标后仍大幅冲过头，且回落缓慢 | 积分饱和（Windup）或 $K_i$ 过大 | 确认 Clamping 已生效，收窄 `i_max`、降低 $K_i$ |
| 长时间存在固定稳态静差且不收敛 | $K_i = 0$、死区过大或静摩擦力大 | 小幅递增 $K_i$，必要时叠加静摩擦前馈 |
| 曲线前半段平顶斜坡，调整 $K_p$ 几乎无变化 | 输出长期贴边 `out_max`（执行器饱和） | 检查供电电压跌落、电流限幅或目标斜坡过陡 |

> [!TIP]
> 在做电机角度/速度双环联调时，**务必先在断电/架空轮子状态单独验证编码器方向与极性**：正输出必须产生正反馈增量，否则闭环会立刻变成正反馈飞车。
