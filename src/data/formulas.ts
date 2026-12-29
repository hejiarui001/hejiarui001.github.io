export type FormulaCategory =
  | '电源与模拟'
  | '嵌入式与定时器'
  | '控制与 FOC'
  | '信号处理与 DSP';

export interface FormulaItem {
  id: string;
  title: string;
  category: FormulaCategory;
  latex: string;
  note: string;
}

export const FORMULA_CATEGORIES: FormulaCategory[] = [
  '电源与模拟',
  '嵌入式与定时器',
  '控制与 FOC',
  '信号处理与 DSP',
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'buck-inductor',
    title: '同步 Buck 电感选型',
    category: '电源与模拟',
    latex: String.raw`L = \frac{V_{\text{out}}(V_{\text{in}} - V_{\text{out}})}{V_{\text{in}} \cdot f_{\text{sw}} \cdot \Delta I_L}`,
    note: '通常取纹波电流 ΔIL 为满载电流的 20%–40%；D = Vout / Vin。',
  },
  {
    id: 'rc-cutoff',
    title: '一阶 RC 截止频率与时间常数',
    category: '电源与模拟',
    latex: String.raw`f_c = \frac{1}{2\pi R C}, \quad \tau = R C`,
    note: '信号频率等于 fc 时幅值衰减 −3 dB（0.707 倍），相位滞后 45°。',
  },
  {
    id: 'divider-adc',
    title: '电阻分压与 12-bit ADC 码值',
    category: '电源与模拟',
    latex: String.raw`V_{\text{out}} = V_{\text{in}} \frac{R_2}{R_1 + R_2}, \quad D = \frac{V_{\text{out}}}{V_{\text{ref}}} \cdot 4095`,
    note: 'ADC 采样端建议并 100 pF–10 nF 电容，确保源阻抗满足采样时间。',
  },
  {
    id: 'mosfet-loss',
    title: 'MOSFET 导通与开关损耗',
    category: '电源与模拟',
    latex: String.raw`P_{\text{cond}} = I_{\text{rms}}^2 R_{\text{ds(on)}}, \quad P_{\text{sw}} \approx \frac{1}{2} V_{\text{ds}} I_d (t_r + t_f) f_{\text{sw}}`,
    note: '高温下 Rds(on) 显著增大，需按结温 Tj 系数修正。',
  },
  {
    id: 'stm32-pwm',
    title: 'STM32 定时器 PWM 频率',
    category: '嵌入式与定时器',
    latex: String.raw`f_{\text{PWM}} = \frac{f_{\text{TIM}}}{(\text{PSC} + 1)(\text{ARR} + 1)}`,
    note: 'APB 分频不为 1 时，STM32 定时器时钟为 APB 频率的 2 倍。',
  },
  {
    id: 'usart-baud',
    title: 'USART 波特率分频系数',
    category: '嵌入式与定时器',
    latex: String.raw`\text{USARTDIV} = \frac{f_{\text{CK}}}{16 \cdot \text{Baud}}`,
    note: '过采样 16 倍模式（OVER8 = 0）；Baud 误差建议控制在 ±2% 以内。',
  },
  {
    id: 'can-bitrate',
    title: 'CAN 总线位速率配置',
    category: '嵌入式与定时器',
    latex: String.raw`\text{Bitrate} = \frac{f_{\text{PCLK}}}{\text{PSC} \cdot (1 + \text{TS1} + \text{TS2})}`,
    note: '经典采样点 (1 + TS1) / (1 + TS1 + TS2) 推荐落在 75%–87.5%。',
  },
  {
    id: 'pcb-trace-drop',
    title: '铜箔走线电阻与压降估算',
    category: '嵌入式与定时器',
    latex: String.raw`R = \rho \frac{L}{w \cdot t}, \quad \Delta V = I \cdot R`,
    note: '1 oz 铜厚 t ≈ 35 μm，常温铜电阻率 ρ ≈ 1.72×10⁻⁸ Ω·m。',
  },
  {
    id: 'pid-discrete',
    title: '离散位置式 PID 控制律',
    category: '控制与 FOC',
    latex: String.raw`u[k] = K_p e[k] + K_i T_s \sum_{i=0}^{k} e[i] + K_d \frac{e[k] - e[k-1]}{T_s}`,
    note: '工程上需对积分项做抗饱和限幅（Clamping 或 Back-Calculation）。',
  },
  {
    id: 'incomplete-diff',
    title: '不完全微分滤波系数 α',
    category: '控制与 FOC',
    latex: String.raw`\alpha = \frac{1}{1 + 2\pi f_c T_s}, \quad d[k] = \alpha d[k-1] + (1-\alpha)\frac{e[k]-e[k-1]}{T_s}`,
    note: '由物理截止频率 fc 反推 α，可有效压制编码器量化高频毛刺。',
  },
  {
    id: 'foc-clarke',
    title: 'FOC 等幅值 Clarke 变换',
    category: '控制与 FOC',
    latex: String.raw`\begin{bmatrix} i_\alpha \\ i_\beta \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ \frac{1}{\sqrt{3}} & \frac{2}{\sqrt{3}} \end{bmatrix} \begin{bmatrix} i_a \\ i_b \end{bmatrix}`,
    note: '假设三相电流平衡 ia + ib + ic = 0，将三相静止量映射到 αβ 平面。',
  },
  {
    id: 'foc-park',
    title: 'FOC Park 旋转坐标变换',
    category: '控制与 FOC',
    latex: String.raw`\begin{bmatrix} i_d \\ i_q \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix} \begin{bmatrix} i_\alpha \\ i_\beta \end{bmatrix}`,
    note: 'θ 为转子电角度；表贴式 PMSM 通常控制 id = 0 实现最大转矩电流比。',
  },
  {
    id: 'nyquist',
    title: '奈奎斯特采样定理',
    category: '信号处理与 DSP',
    latex: String.raw`f_s > 2 f_{\max}`,
    note: '实测工程中建议取 fs ≥ 5–10 fmax，并在 ADC 前加抗混叠低通滤波器。',
  },
  {
    id: 'dft-formula',
    title: '离散傅里叶变换 (DFT)',
    category: '信号处理与 DSP',
    latex: String.raw`X[k] = \sum_{n=0}^{N-1} x[n]\,e^{-j\frac{2\pi}{N}kn}`,
    note: '频率分辨率 Δf = fs / N；FFT 将复杂度由 O(N²) 降至 O(N log N)。',
  },
  {
    id: 'euler-identity',
    title: '欧拉公式（复频域基石）',
    category: '信号处理与 DSP',
    latex: String.raw`e^{j\omega t} = \cos(\omega t) + j\sin(\omega t)`,
    note: '连接时域三角振荡与复平面旋转矢量，是相量法与频谱分析的核心。',
  },
  {
    id: 'ema-db',
    title: '一阶 EMA 平滑滤波与分贝换算',
    category: '信号处理与 DSP',
    latex: String.raw`y[k] = \alpha x[k] + (1-\alpha)y[k-1], \quad G_{\text{dB}} = 20\log_{10}\!\left(\frac{V_2}{V_1}\right)`,
    note: '电压/幅值比用 20·log10，功率比用 10·log10；−3 dB 对应功率减半。',
  },
];
