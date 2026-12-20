'use strict';
(function () {
  if (typeof PBACalc === 'undefined') return;
  const v = (f, label, stem, ans, disp, unit, steps) => ({
    formula: f, vLabel: label, q: stem, answer: ans, answer_display: disp, unit, tol: 0.02, steps
  });

  /* 4A Coulomb — 3 formulas × 4 variations */
  PBACalc.register('4A', '4A-calc-1', [
    v('F_E=\\frac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2}', '變式 1/4 · 求靜電力 F_E', 'Charges of \\(2.0\\ \\mu\\text{C}\\) and \\(3.0\\ \\mu\\text{C}\\) are 0.30 m apart (\\(k=9.0\\times 10^9\\)). Find \\(F_E\\).', 0.6, '0.60 N', 'N', ['\\(F_E = \\frac{9\\times 10^9\\times 2\\times 10^{-6}\\times 3\\times 10^{-6}}{0.09} = 0.60\\ \\text{N}\\)']),
    v('F_E=\\frac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2}', '變式 2/4 · 距離減半', 'Two charges repel with 12 N at distance \\(r\\). Find the force at \\(r/2\\).', 48, '48.0 N', 'N', ['\\(F \\propto \\frac{1}{r^2} \\Rightarrow 12\\times 4 = 48.0\\ \\text{N}\\)']),
    v('F_E=\\frac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2}', '變式 3/4 · 距離三倍', 'If separation triples between two point charges, what fraction of the original force remains?', 0.1111, '1/9 (0.111)', '', ['\\(F \\propto \\frac{1}{r^2} \\Rightarrow \\frac{1}{9} \\approx 0.111\\)']),
    v('F_E=\\frac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2}', '變式 4/4 · 電荷與距離比例', 'If \\(Q_1\\) doubles, \\(Q_2\\) triples, and \\(r\\) doubles, what factor multiplies \\(F_E\\)?', 1.5, '1.50', '', ['\\(\\frac{2\\times 3}{2^2} = 1.50\\)']),
  ]);
  PBACalc.register('4A', '4A-calc-2', [
    v('E=\\frac{Q}{4\\pi\\varepsilon_0 r^2}', '變式 1/4 · 求電場 E', 'Find \\(E\\) at 0.50 m from a \\(5.0\\ \\text{nC}\\) point charge (\\(k=9.0\\times 10^9\\)).', 180, '180 N C⁻¹', 'N C⁻¹', ['\\(E = \\frac{9\\times 10^9\\times 5\\times 10^{-9}}{0.25} = 180\\ \\text{N C}^{-1}\\)']),
    v('E=\\frac{Q}{4\\pi\\varepsilon_0 r^2}', '變式 2/4 · 求場力 F=qE', 'A charge \\(4.0\\ \\mu\\text{C}\\) feels 0.020 N in a field. Find \\(E\\).', 5000, '5.00 × 10³ N C⁻¹', 'N C⁻¹', ['\\(E = \\frac{0.020}{4.0\\times 10^{-6}} = 5000\\ \\text{N C}^{-1}\\)']),
    v('E=\\frac{Q}{4\\pi\\varepsilon_0 r^2}', '變式 3/4 · 距離增至 3 m', 'At 1.0 m from a point charge, \\(E=900\\ \\text{N C}^{-1}\\). Find \\(E\\) at 3.0 m.', 100, '100 N C⁻¹', 'N C⁻¹', ['\\(E = \\frac{900}{3^2} = 100\\ \\text{N C}^{-1}\\)']),
    v('E=\\frac{Q}{4\\pi\\varepsilon_0 r^2}', '變式 4/4 · 油滴受力', 'An oil drop (\\(3.2\\times 10^{-19}\\ \\text{C}\\)) sits in \\(5.0\\times 10^5\\ \\text{N C}^{-1}\\). Find \\(F\\).', 1.6e-13, '1.60 × 10⁻¹³ N', 'N', ['\\(F = 3.2\\times 10^{-19}\\times 5\\times 10^5 = 1.60\\times 10^{-13}\\ \\text{N}\\)']),
  ]);
  PBACalc.register('4A', '4A-calc-3', [
    v('E=\\frac{V}{d}', '變式 1/4 · 求勻強電場 E', 'Parallel plates 2.0 cm apart have 400 V across them. Find \\(E\\).', 20000, '2.00 × 10⁴ V m⁻¹', 'V m⁻¹', ['\\(E = \\frac{400}{0.020} = 2.00\\times 10^4\\ \\text{V m}^{-1}\\)']),
    v('E=\\frac{V}{d}', '變式 2/4 · 求電壓 V', 'A field of \\(6000\\ \\text{V m}^{-1}\\) fills plates 5.0 mm apart. Find \\(V\\).', 30, '30.0 V', 'V', ['\\(V = 6000\\times 0.0050 = 30.0\\ \\text{V}\\)']),
    v('E=\\frac{V}{d}', '變式 3/4 · 求板距 d', 'At 500 V, plates produce \\(2.5\\times 10^4\\ \\text{V m}^{-1}\\). Find plate spacing \\(d\\).', 0.02, '2.00 cm (0.020 m)', 'm', ['\\(d = \\frac{500}{25\\,000} = 0.020\\ \\text{m}\\)']),
    v('E=\\frac{V}{d}', '變式 4/4 · 比例變化', 'If voltage doubles and plate spacing halves, what factor multiplies \\(E\\)?', 4, '4', '', ['\\(E \\propto \\frac{V}{d} \\Rightarrow \\frac{2}{0.5} = 4\\)']),
  ]);

  /* 4E Volta — 3 formulas × 4 variations */
  PBACalc.register('4E', '4E-calc-1', [
    v('I=\\frac{Q}{t}', '變式 1/4 · 求電流 I', 'A charge of 15 C flows through an LED in 50 s. Find \\(I\\).', 0.3, '0.30 A', 'A', ['\\(I = \\frac{15}{50} = 0.30\\ \\text{A}\\)']),
    v('I=\\frac{Q}{t}', '變式 2/4 · 求電荷 Q', 'A torch bulb carries 0.40 A for 30 s. Find \\(Q\\).', 12, '12.0 C', 'C', ['\\(Q = 0.40\\times 30 = 12.0\\ \\text{C}\\)']),
    v('I=\\frac{Q}{t}', '變式 3/4 · 求時間 t', 'How long does a 2.0 A charger take to deliver 180 C?', 90, '90.0 s', 's', ['\\(t = \\frac{180}{2.0} = 90.0\\ \\text{s}\\)']),
    v('I=\\frac{Q}{t}', '變式 4/4 · 比例變化', 'If current triples over the same time interval, what factor multiplies charge passed?', 3, '3', '', ['\\(Q = It \\propto I \\Rightarrow 3\\)']),
  ]);
  PBACalc.register('4E', '4E-calc-2', [
    v('V=\\frac{E}{Q}', '變式 1/4 · 求電動勢 V', 'A battery transfers 36 J to 4.0 C of charge. Find its e.m.f.', 9, '9.00 V', 'V', ['\\(V = \\frac{36}{4.0} = 9.00\\ \\text{V}\\)']),
    v('V=\\frac{E}{Q}', '變式 2/4 · 求能量 E', 'A 1.5 V AA cell pushes 20 C through a clock. Find energy supplied.', 30, '30.0 J', 'J', ['\\(E = 20\\times 1.5 = 30.0\\ \\text{J}\\)']),
    v('V=\\frac{E}{Q}', '變式 3/4 · 求電荷 Q', 'A 6.0 V source supplies 48 J of electrical energy. Find \\(Q\\).', 8, '8.00 C', 'C', ['\\(Q = \\frac{48}{6.0} = 8.00\\ \\text{C}\\)']),
    v('V=\\frac{E}{Q}', '變式 4/4 · 比例變化', 'A 12 V battery delivers how many times the energy per coulomb compared to a 1.5 V cell?', 8, '8', '', ['\\(\\frac{12}{1.5} = 8\\)']),
  ]);
  PBACalc.register('4E', '4E-calc-3', [
    v('V=IR', '變式 1/4 · 求電壓 V', 'A \\(12\\ \\Omega\\) heater runs at 1.5 A. Find \\(V\\).', 18, '18.0 V', 'V', ['\\(V = 1.5\\times 12 = 18.0\\ \\text{V}\\)']),
    v('V=IR', '變式 2/4 · 求電流 I', 'A \\(20\\ \\Omega\\) resistor connects across a 6.0 V battery. Find \\(I\\).', 0.3, '0.30 A', 'A', ['\\(I = \\frac{6.0}{20} = 0.30\\ \\text{A}\\)']),
    v('V=IR', '變式 3/4 · 求電阻 R', 'A lamp draws 0.25 A from a 3.0 V cell. Find \\(R\\).', 12, '12.0 Ω', 'Ω', ['\\(R = \\frac{3.0}{0.25} = 12.0\\ \\text{Ω}\\)']),
    v('V=IR', '變式 4/4 · 比例變化', 'At constant voltage, if resistance doubles, what factor multiplies current?', 0.5, '0.50 (1/2)', '', ['\\(I = \\frac{V}{R} \\propto \\frac{1}{R} \\Rightarrow 0.50\\)']),
  ]);

  /* 4B Ohm — 5 formulas × 4 variations */
  PBACalc.register('4B', '4B-calc-1', [
    v('R=\\frac{\\rho l}{A}', '變式 1/4 · 求電阻 R', 'Copper wire: \\(\\rho=1.7\\times 10^{-8}\\ \\Omega\\text{ m}\\), \\(l=10\\ \\text{m}\\), \\(A=1.0\\times 10^{-6}\\ \\text{m}^2\\). Find \\(R\\).', 0.17, '0.170 Ω', 'Ω', ['\\(R = \\frac{1.7\\times 10^{-8}\\times 10}{10^{-6}} = 0.170\\ \\Omega\\)']),
    v('R=\\frac{\\rho l}{A}', '變式 2/4 · 長度加倍', 'A wire has resistance \\(6.0\\ \\Omega\\). Find the resistance of a wire twice as long with the same area.', 12, '12.0 Ω', 'Ω', ['\\(R \\propto l \\Rightarrow 6.0\\times 2 = 12.0\\ \\Omega\\)']),
    v('R=\\frac{\\rho l}{A}', '變式 3/4 · 截面積加倍', 'A cable has resistance \\(8.0\\ \\Omega\\). If its cross-sectional area doubles, find the new \\(R\\).', 4, '4.00 Ω', 'Ω', ['\\(R \\propto \\frac{1}{A} \\Rightarrow \\frac{8.0}{2} = 4.00\\ \\Omega\\)']),
    v('R=\\frac{\\rho l}{A}', '變式 4/4 · 半徑比例', 'If a uniform wire’s radius doubles at fixed length, what factor multiplies its resistance?', 0.25, '0.25 (1/4)', '', ['\\(A \\propto r^2 \\Rightarrow R \\propto \\frac{1}{r^2} = 0.25\\)']),
  ]);
  PBACalc.register('4B', '4B-calc-2', [
    v('R_{eq}=R_1+R_2', '變式 1/4 · 串聯總電阻', 'Resistors of \\(4\\ \\Omega\\), \\(6\\ \\Omega\\), and \\(10\\ \\Omega\\) are in series. Find \\(R_{eq}\\).', 20, '20.0 Ω', 'Ω', ['\\(R_{eq} = 4+6+10 = 20.0\\ \\Omega\\)']),
    v('R_{eq}=R_1+R_2', '變式 2/4 · 求未知電阻 R₂', 'Two series resistors give \\(15\\ \\Omega\\). If \\(R_1=9.0\\ \\Omega\\), find \\(R_2\\).', 6, '6.00 Ω', 'Ω', ['\\(R_2 = 15-9.0 = 6.00\\ \\Omega\\)']),
    v('R_{eq}=R_1+R_2', '變式 3/4 · 串聯分壓', 'A \\(4\\ \\Omega\\) and \\(6\\ \\Omega\\) resistor in series share 10 V. Find the voltage across \\(6\\ \\Omega\\).', 6, '6.00 V', 'V', ['\\(V = 10\\times\\frac{6}{4+6} = 6.00\\ \\text{V}\\)']),
    v('R_{eq}=R_1+R_2', '變式 4/4 · 等阻比例', 'Four identical \\(5.0\\ \\Omega\\) resistors connect in series. Find total resistance.', 20, '20.0 Ω', 'Ω', ['\\(R = 4\\times 5.0 = 20.0\\ \\Omega\\)']),
  ]);
  PBACalc.register('4B', '4B-calc-3', [
    v('\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}', '變式 1/4 · 並聯總電阻', 'Find \\(R_{eq}\\) of \\(6.0\\ \\Omega\\) and \\(12\\ \\Omega\\) in parallel.', 4, '4.00 Ω', 'Ω', ['\\(R_{eq} = \\frac{6\\times 12}{6+12} = 4.00\\ \\Omega\\)']),
    v('\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}', '變式 2/4 · 求並聯支路 R₂', 'A \\(10\\ \\Omega\\) resistor in parallel with \\(R_2\\) gives \\(5.0\\ \\Omega\\). Find \\(R_2\\).', 10, '10.0 Ω', 'Ω', ['\\(\\frac{1}{R_2} = \\frac{1}{5}-\\frac{1}{10} \\Rightarrow R_2=10.0\\ \\Omega\\)']),
    v('\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}', '變式 3/4 · 雙等阻並聯', 'Two \\(16\\ \\Omega\\) speakers connect in parallel. Find combined resistance.', 8, '8.00 Ω', 'Ω', ['\\(R = \\frac{16}{2} = 8.00\\ \\Omega\\)']),
    v('\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}', '變式 4/4 · 並聯總比例', 'Connecting \\(n=3\\) identical \\(12\\ \\Omega\\) resistors in parallel gives what \\(R_{eq}\\)?', 4, '4.00 Ω', 'Ω', ['\\(R = \\frac{12}{3} = 4.00\\ \\Omega\\)']),
  ]);
  PBACalc.register('4B', '4B-calc-4', [
    v('\\varepsilon=V+Ir', '變式 1/4 · 求端電壓 V', 'A cell (\\(\\varepsilon=1.5\\ \\text{V}\\), \\(r=0.50\\ \\Omega\\)) supplies 0.60 A. Find \\(V\\).', 1.2, '1.20 V', 'V', ['\\(V = 1.5 - 0.60\\times 0.50 = 1.20\\ \\text{V}\\)']),
    v('\\varepsilon=V+Ir', '變式 2/4 · 求內阻 r', 'A 6.0 V battery drops to 5.4 V when delivering 1.5 A. Find \\(r\\).', 0.4, '0.40 Ω', 'Ω', ['\\(r = \\frac{6.0-5.4}{1.5} = 0.40\\ \\Omega\\)']),
    v('\\varepsilon=V+Ir', '變式 3/4 · 短路電流', 'A 9.0 V battery has internal resistance \\(1.5\\ \\Omega\\). Find its max short-circuit current.', 6, '6.00 A', 'A', ['\\(I = \\frac{9.0}{1.5} = 6.00\\ \\text{A}\\)']),
    v('\\varepsilon=V+Ir', '變式 4/4 · 含外阻電流', 'A 12 V battery (\\(r=1.0\\ \\Omega\\)) drives a \\(5.0\\ \\Omega\\) load. Find circuit current.', 2, '2.00 A', 'A', ['\\(I = \\frac{12}{5.0+1.0} = 2.00\\ \\text{A}\\)']),
  ]);
  PBACalc.register('4B', '4B-calc-5', [
    v('P=VI=I^2R=\\frac{V^2}{R}', '變式 1/4 · 求功率 P=VI', 'A 220 V hairdryer draws 5.0 A. Find its power.', 1100, '1.10 kW', 'W', ['\\(P = 220\\times 5.0 = 1100\\ \\text{W}\\)']),
    v('P=VI=I^2R=\\frac{V^2}{R}', '變式 2/4 · 求熱功率 I²R', 'A \\(10\\ \\Omega\\) resistor carries 3.0 A. Find power dissipated.', 90, '90.0 W', 'W', ['\\(P = 3.0^2\\times 10 = 90.0\\ \\text{W}\\)']),
    v('P=VI=I^2R=\\frac{V^2}{R}', '變式 3/4 · 求電阻 V²/P', 'A 220 V kettle is rated at 1100 W. Find its resistance.', 44, '44.0 Ω', 'Ω', ['\\(R = \\frac{220^2}{1100} = 44.0\\ \\Omega\\)']),
    v('P=VI=I^2R=\\frac{V^2}{R}', '變式 4/4 · 比例變化', 'If current through a fixed resistor triples, by what factor does power dissipated increase?', 9, '9', '', ['\\(P = I^2R \\propto I^2 \\Rightarrow 3^2 = 9\\)']),
  ]);

  /* 4C Ampère — 5 formulas × 4 variations */
  PBACalc.register('4C', '4C-calc-1', [
    v('B=\\frac{\\mu_0 I}{2\\pi r}', '變式 1/4 · 求磁場 B', 'Find \\(B\\) at 0.050 m from a straight wire carrying 10 A (\\(\\mu_0=4\\pi\\times 10^{-7}\\)).', 4e-5, '40.0 μT', 'T', ['\\(B = \\frac{2\\times 10^{-7}\\times 10}{0.050} = 4.00\\times 10^{-5}\\ \\text{T}\\)']),
    v('B=\\frac{\\mu_0 I}{2\\pi r}', '變式 2/4 · 求電流 I', 'At 0.020 m from a wire, \\(B=5.0\\times 10^{-5}\\ \\text{T}\\). Find \\(I\\).', 5, '5.00 A', 'A', ['\\(I = \\frac{5\\times 10^{-5}\\times 0.020}{2\\times 10^{-7}} = 5.00\\ \\text{A}\\)']),
    v('B=\\frac{\\mu_0 I}{2\\pi r}', '變式 3/4 · 距離增倍', 'At 0.10 m from a cable, \\(B=12\\ \\mu\\text{T}\\). Find \\(B\\) at 0.30 m.', 4e-6, '4.00 μT', 'T', ['\\(B = \\frac{12\\times 10^{-6}}{3} = 4.00\\ \\mu\\text{T}\\)']),
    v('B=\\frac{\\mu_0 I}{2\\pi r}', '變式 4/4 · 比例變化', 'If current doubles and distance halves from a straight wire, what factor multiplies \\(B\\)?', 4, '4', '', ['\\(B \\propto \\frac{I}{r} \\Rightarrow \\frac{2}{0.5} = 4\\)']),
  ]);
  PBACalc.register('4C', '4C-calc-2', [
    v('B=\\frac{\\mu_0 NI}{l}', '變式 1/4 · 求螺線管磁場 B', 'A 0.20 m solenoid has 500 turns carrying 2.0 A (\\(\\mu_0=4\\pi\\times 10^{-7}\\)). Find \\(B\\).', 6.283e-3, '6.28 mT', 'T', ['\\(B = \\frac{4\\pi\\times 10^{-7}\\times 500\\times 2.0}{0.20} \\approx 6.28\\ \\text{mT}\\)']),
    v('B=\\frac{\\mu_0 NI}{l}', '變式 2/4 · 求電流 I', 'A solenoid with 1000 turns per metre needs \\(B=2.513\\ \\text{mT}\\). Find \\(I\\).', 2, '2.00 A', 'A', ['\\(I = \\frac{2.513\\times 10^{-3}}{4\\pi\\times 10^{-7}\\times 1000} \\approx 2.00\\ \\text{A}\\)']),
    v('B=\\frac{\\mu_0 NI}{l}', '變式 3/4 · 匝數加倍', 'A solenoid gives 4.0 mT. Keeping length and current fixed, double \\(N\\). Find new \\(B\\).', 0.008, '8.00 mT', 'T', ['\\(B \\propto N \\Rightarrow 8.00\\ \\text{mT}\\)']),
    v('B=\\frac{\\mu_0 NI}{l}', '變式 4/4 · 比例變化', 'If both \\(N\\) and \\(l\\) double at fixed current, what factor multiplies \\(B\\)?', 1, '1', '', ['\\(n = \\frac{N}{l}\\) unchanged \\(\\Rightarrow 1\\)']),
  ]);
  PBACalc.register('4C', '4C-calc-3', [
    v('F_B=BIl\\sin\\theta', '變式 1/4 · 垂直磁力', 'A 0.40 m wire carrying 5.0 A sits perpendicular to 0.25 T. Find \\(F_B\\).', 0.5, '0.50 N', 'N', ['\\(F_B = 0.25\\times 5.0\\times 0.40 = 0.50\\ \\text{N}\\)']),
    v('F_B=BIl\\sin\\theta', '變式 2/4 · 斜角磁力', 'A 0.50 m wire carrying 4.0 A makes \\(30^\\circ\\) with a 0.60 T field. Find \\(F_B\\).', 0.6, '0.60 N', 'N', ['\\(F_B = 0.60\\times 4.0\\times 0.50\\sin 30^\\circ = 0.60\\ \\text{N}\\)']),
    v('F_B=BIl\\sin\\theta', '變式 3/4 · 求磁場 B', 'A 0.20 m wire carrying 4.0 A feels 0.16 N perpendicular to \\(B\\). Find \\(B\\).', 0.2, '0.20 T', 'T', ['\\(B = \\frac{0.16}{4.0\\times 0.20} = 0.20\\ \\text{T}\\)']),
    v('F_B=BIl\\sin\\theta', '變式 4/4 · 平行放置', 'A wire carries 10 A parallel (\\(\\theta=0^\\circ\\)) to a 0.50 T field. Find \\(F_B\\).', 0, '0 N', 'N', ['\\(\\sin 0^\\circ = 0 \\Rightarrow F_B = 0\\ \\text{N}\\)']),
  ]);
  PBACalc.register('4C', '4C-calc-4', [
    v('F_B=\\frac{\\mu_0 I_1I_2 l}{2\\pi r}', '變式 1/4 · 求平行導線力', 'Two 1.0 m parallel wires 0.10 m apart each carry 5.0 A. Find \\(F_B\\).', 5e-5, '50.0 μN', 'N', ['\\(F = \\frac{2\\times 10^{-7}\\times 25\\times 1.0}{0.10} = 5.00\\times 10^{-5}\\ \\text{N}\\)']),
    v('F_B=\\frac{\\mu_0 I_1I_2 l}{2\\pi r}', '變式 2/4 · 電流雙倍', 'Two parallel wires attract with 10 μN. If both currents double, find new force.', 4e-5, '40.0 μN', 'N', ['\\(F \\propto I_1 I_2 \\Rightarrow 10\\times 4 = 40.0\\ \\mu\\text{N}\\)']),
    v('F_B=\\frac{\\mu_0 I_1I_2 l}{2\\pi r}', '變式 3/4 · 距離減半', 'Two parallel wires repel with 20 μN at distance \\(r\\). Find force at \\(r/2\\).', 4e-5, '40.0 μN', 'N', ['\\(F \\propto \\frac{1}{r} \\Rightarrow 20\\times 2 = 40.0\\ \\mu\\text{N}\\)']),
    v('F_B=\\frac{\\mu_0 I_1I_2 l}{2\\pi r}', '變式 4/4 · 比例變化', 'If \\(I_1\\) triples and \\(r\\) triples, what factor multiplies the force per unit length?', 1, '1', '', ['\\(\\frac{3}{3} = 1\\)']),
  ]);
  PBACalc.register('4C', '4C-calc-5', [
    v('F_B=BQv\\sin\\theta', '變式 1/4 · 質子受磁力', 'A proton (\\(1.6\\times 10^{-19}\\ \\text{C}\\)) moves perpendicularly at \\(2.0\\times 10^6\\ \\text{m s}^{-1}\\) in 0.50 T. Find \\(F_B\\).', 1.6e-13, '1.60 × 10⁻¹³ N', 'N', ['\\(F = 0.50\\times 1.6\\times 10^{-19}\\times 2\\times 10^6 = 1.60\\times 10^{-13}\\ \\text{N}\\)']),
    v('F_B=BQv\\sin\\theta', '變式 2/4 · 微電荷受磁力', 'A \\(2.0\\ \\mu\\text{C}\\) charge moves perpendicularly at \\(500\\ \\text{m s}^{-1}\\) in 0.80 T. Find \\(F_B\\).', 0.0008, '0.80 mN', 'N', ['\\(F = 0.80\\times 2\\times 10^{-6}\\times 500 = 8.0\\times 10^{-4}\\ \\text{N}\\)']),
    v('F_B=BQv\\sin\\theta', '變式 3/4 · 靜止電荷', 'A \\(5.0\\ \\mu\\text{C}\\) charge sits at rest in a 2.0 T magnetic field. Find \\(F_B\\).', 0, '0 N', 'N', ['\\(v = 0 \\Rightarrow F_B = 0\\ \\text{N}\\)']),
    v('F_B=BQv\\sin\\theta', '變式 4/4 · 軌道半徑比例', 'For a charged particle in uniform \\(B\\) (\\(r=mv/QB\\)), if speed doubles, what factor multiplies \\(r\\)?', 2, '2', '', ['\\(r \\propto v \\Rightarrow 2\\)']),
  ]);

  /* 4D Faraday — 3 formulas × 4 variations */
  PBACalc.register('4D', '4D-calc-1', [
    v('\\Phi=BA\\cos\\theta', '變式 1/4 · 垂直磁通量', 'A 0.40 T field passes perpendicularly through a \\(0.050\\ \\text{m}^2\\) coil. Find \\(\\Phi\\).', 0.02, '0.020 Wb', 'Wb', ['\\(\\Phi = 0.40\\times 0.050 = 0.020\\ \\text{Wb}\\)']),
    v('\\Phi=BA\\cos\\theta', '變式 2/4 · 斜向磁通量', 'A 0.50 T field enters a \\(0.040\\ \\text{m}^2\\) loop at \\(60^\\circ\\) to the normal. Find \\(\\Phi\\).', 0.01, '0.010 Wb', 'Wb', ['\\(\\Phi = 0.50\\times 0.040\\cos 60^\\circ = 0.010\\ \\text{Wb}\\)']),
    v('\\Phi=BA\\cos\\theta', '變式 3/4 · 平行線圈面', 'A 0.80 T field lies parallel to a loop surface (\\(\\theta=90^\\circ\\) to normal). Find \\(\\Phi\\).', 0, '0 Wb', 'Wb', ['\\(\\cos 90^\\circ = 0 \\Rightarrow \\Phi = 0\\)']),
    v('\\Phi=BA\\cos\\theta', '變式 4/4 · 比例變化', 'If coil area doubles and magnetic field halves perpendicularly, what factor multiplies \\(\\Phi\\)?', 1, '1', '', ['\\(2\\times 0.5 = 1\\)']),
  ]);
  PBACalc.register('4D', '4D-calc-2', [
    v('\\varepsilon=N\\frac{\\Delta\\Phi}{\\Delta t}', '變式 1/4 · 求感應電動勢', 'A 100-turn coil sees flux change 0.015 Wb in 0.30 s. Find \\(\\varepsilon\\).', 5, '5.00 V', 'V', ['\\(\\varepsilon = 100\\times\\frac{0.015}{0.30} = 5.00\\ \\text{V}\\)']),
    v('\\varepsilon=N\\frac{\\Delta\\Phi}{\\Delta t}', '變式 2/4 · 磁通量歸零', 'A 200-turn coil drops from 0.040 Wb to 0 in 0.80 s. Find average \\(\\varepsilon\\).', 10, '10.0 V', 'V', ['\\(\\varepsilon = 200\\times\\frac{0.040}{0.80} = 10.0\\ \\text{V}\\)']),
    v('\\varepsilon=N\\frac{\\Delta\\Phi}{\\Delta t}', '變式 3/4 · 求所需時間', 'A 50-turn coil with \\(\\Delta\\Phi=0.0040\\ \\text{Wb}\\) produces 2.0 V. Find \\(\\Delta t\\).', 0.1, '0.10 s', 's', ['\\(\\Delta t = \\frac{50\\times 0.0040}{2.0} = 0.10\\ \\text{s}\\)']),
    v('\\varepsilon=N\\frac{\\Delta\\Phi}{\\Delta t}', '變式 4/4 · 比例變化', 'If turns \\(N\\) double and flux change happens in half the time, what factor multiplies \\(\\varepsilon\\)?', 4, '4', '', ['\\(\\varepsilon \\propto \\frac{N}{\\Delta t} \\Rightarrow \\frac{2}{0.5} = 4\\)']),
  ]);
  PBACalc.register('4D', '4D-calc-3', [
    v('\\varepsilon=Blv', '變式 1/4 · 求動生電動勢', 'A 0.50 m rod moves at \\(4.0\\ \\text{m s}^{-1}\\) across 0.30 T. Find \\(\\varepsilon\\).', 0.6, '0.60 V', 'V', ['\\(\\varepsilon = 0.30\\times 0.50\\times 4.0 = 0.60\\ \\text{V}\\)']),
    v('\\varepsilon=Blv', '變式 2/4 · 機翼切割地磁', 'A 30 m wing flies at \\(200\\ \\text{m s}^{-1}\\) across vertical \\(5.0\\times 10^{-5}\\ \\text{T}\\). Find \\(\\varepsilon\\).', 0.3, '0.30 V', 'V', ['\\(\\varepsilon = 5\\times 10^{-5}\\times 30\\times 200 = 0.30\\ \\text{V}\\)']),
    v('\\varepsilon=Blv', '變式 3/4 · 求速率 v', 'A 0.25 m rod cutting 0.80 T develops 1.0 V. Find \\(v\\).', 5, '5.00 m s⁻¹', 'm s⁻¹', ['\\(v = \\frac{1.0}{0.80\\times 0.25} = 5.00\\ \\text{m s}^{-1}\\)']),
    v('\\varepsilon=Blv', '變式 4/4 · 比例變化', 'If rod speed triples in the same field, what factor multiplies induced e.m.f.?', 3, '3', '', ['\\(\\varepsilon \\propto v \\Rightarrow 3\\)']),
  ]);

  /* 4F Tesla — 3 formulas × 4 variations */
  PBACalc.register('4F', '4F-calc-1', [
    v('\\frac{V_s}{V_p}=\\frac{N_s}{N_p}', '變式 1/4 · 升壓求 V_s', 'An ideal transformer has \\(N_p=200\\), \\(N_s=1000\\), \\(V_p=24\\ \\text{V}\\). Find \\(V_s\\).', 120, '120 V', 'V', ['\\(V_s = 24\\times\\frac{1000}{200} = 120\\ \\text{V}\\)']),
    v('\\frac{V_s}{V_p}=\\frac{N_s}{N_p}', '變式 2/4 · 降壓求 N_p', 'A charger steps 220 V down to 5.0 V with \\(N_s=20\\). Find \\(N_p\\).', 880, '880', '', ['\\(N_p = 20\\times\\frac{220}{5.0} = 880\\)']),
    v('\\frac{V_s}{V_p}=\\frac{N_s}{N_p}', '變式 3/4 · 理想電流比', 'A transformer steps 220 V (0.50 A) down to 11 V. Find secondary current \\(I_s\\).', 10, '10.0 A', 'A', ['\\(I_s = \\frac{220\\times 0.50}{11} = 10.0\\ \\text{A}\\)']),
    v('\\frac{V_s}{V_p}=\\frac{N_s}{N_p}', '變式 4/4 · 比例變化', 'If secondary turns double relative to primary, what factor multiplies \\(I_s\\) for the same power?', 0.5, '0.50 (1/2)', '', ['\\(V_s \\times 2 \\Rightarrow I_s \\times 0.50\\)']),
  ]);
  PBACalc.register('4F', '4F-calc-2', [
    v('V_{\\text{rms}}=\\frac{V_0}{\\sqrt{2}}', '變式 1/4 · 求有效值 V_rms', 'Hong Kong mains has peak voltage 311 V. Find \\(V_{\\text{rms}}\\).', 219.9, '220 V', 'V', ['\\(V_{\\text{rms}} = \\frac{311}{\\sqrt{2}} \\approx 220\\ \\text{V}\\)']),
    v('V_{\\text{rms}}=\\frac{V_0}{\\sqrt{2}}', '變式 2/4 · 求峰值 V_0', 'An a.c. adapter outputs 12 V r.m.s. Find peak voltage \\(V_0\\).', 16.97, '17.0 V', 'V', ['\\(V_0 = 12\\sqrt{2} \\approx 17.0\\ \\text{V}\\)']),
    v('V_{\\text{rms}}=\\frac{V_0}{\\sqrt{2}}', '變式 3/4 · 求電流有效值', 'An a.c. heater has peak current 4.0 A. Find r.m.s. current.', 2.828, '2.83 A', 'A', ['\\(I_{\\text{rms}} = \\frac{4.0}{\\sqrt{2}} \\approx 2.83\\ \\text{A}\\)']),
    v('V_{\\text{rms}}=\\frac{V_0}{\\sqrt{2}}', '變式 4/4 · 比例變化', 'If peak voltage doubles, what factor multiplies average power on a fixed resistor?', 4, '4', '', ['\\(P \\propto V_{\\text{rms}}^2 \\propto V_0^2 \\Rightarrow 4\\)']),
  ]);
  PBACalc.register('4F', '4F-calc-3', [
    v('P_{\\text{loss}}=I^2R', '變式 1/4 · 求電纜損耗', 'A \\(4.0\\ \\Omega\\) power line carries 50 A. Find \\(P_{\\text{loss}}\\).', 10000, '10.0 kW', 'W', ['\\(P_{\\text{loss}} = 50^2\\times 4.0 = 10\\,000\\ \\text{W}\\)']),
    v('P_{\\text{loss}}=I^2R', '變式 2/4 · 求輸電電流 I', 'A substation transmits 100 kW at 10 kV. Find line current \\(I\\).', 10, '10.0 A', 'A', ['\\(I = \\frac{100\\,000}{10\\,000} = 10.0\\ \\text{A}\\)']),
    v('P_{\\text{loss}}=I^2R', '變式 3/4 · 求允許電阻 R', 'At 20 A, line loss must stay at 800 W. Find max cable resistance \\(R\\).', 2, '2.00 Ω', 'Ω', ['\\(R = \\frac{800}{400} = 2.00\\ \\Omega\\)']),
    v('P_{\\text{loss}}=I^2R', '變式 4/4 · 高壓減損比例', 'Doubling transmission voltage for the same power multiplies cable loss by what factor?', 0.25, '0.25 (1/4)', '', ['\\(I \\to I/2 \\Rightarrow P_{\\text{loss}} \\to 0.25\\)']),
  ]);
})();