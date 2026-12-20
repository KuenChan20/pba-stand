'use strict';
(function () {
  if (typeof PBACalc === 'undefined') return;
  const q = (f, stem, ans, disp, unit, steps) => ({ formula: f, q: stem, answer: ans, answer_display: disp, unit, tol: 0.02, steps });
  const v = (f, label, stem, ans, disp, unit, steps) => ({
    formula: f, vLabel: label, q: stem, answer: ans, answer_display: disp, unit, tol: 0.02, steps
  });

  /* 5B Becquerel — 3 formulas × 4 variations */
  PBACalc.register('5B', '5B-calc-1', [
    v('A=kN', '變式 1/4 · 求放射活度 A', 'A source holds \\(2.0\\times 10^{12}\\) nuclei with \\(k=5.0\\times 10^{-6}\\ \\text{s}^{-1}\\). Find \\(A\\).', 1e7, '1.00 × 10⁷ Bq', 'Bq', ['\\(A = 5\\times 10^{-6}\\times 2\\times 10^{12} = 1.00\\times 10^7\\ \\text{Bq}\\)']),
    v('A=kN', '變式 2/4 · 求核子數 N', 'A tracer has \\(A=400\\ \\text{Bq}\\) and \\(k=2.0\\times 10^{-4}\\ \\text{s}^{-1}\\). Find \\(N\\).', 2e6, '2.00 × 10⁶', '', ['\\(N = \\frac{400}{2\\times 10^{-4}} = 2.00\\times 10^6\\)']),
    v('A=kN', '變式 3/4 · 求衰變常數 k', 'A sample of \\(5.0\\times 10^{10}\\) nuclei has activity 5000 Bq. Find \\(k\\).', 1e-7, '1.00 × 10⁻⁷ s⁻¹', 's⁻¹', ['\\(k = \\frac{5000}{5\\times 10^{10}} = 1.00\\times 10^{-7}\\ \\text{s}^{-1}\\)']),
    v('A=kN', '變式 4/4 · 比例變化', 'If the number of undecayed nuclei halves, what factor multiplies activity?', 0.5, '0.50 (1/2)', '', ['\\(A = kN \\propto N \\Rightarrow 0.50\\)']),
  ]);
  PBACalc.register('5B', '5B-calc-2', [
    v('N=N_0e^{-kt}', '變式 1/4 · 指數衰變求 A', 'A sample starts at 1000 Bq with \\(k=0.10\\ \\text{s}^{-1}\\). Find activity after 10 s.', 367.9, '368 Bq', 'Bq', ['\\(A = 1000e^{-1} \\approx 368\\ \\text{Bq}\\)']),
    v('N=N_0e^{-kt}', '變式 2/4 · 經 3 個半衰期', 'A sample starts at 800 Bq with \\(t_{1/2}=2.0\\ \\text{h}\\). Find activity after 6.0 h.', 100, '100 Bq', 'Bq', ['\\(A = 800(\\frac{1}{2})^3 = 100\\ \\text{Bq}\\)']),
    v('N=N_0e^{-kt}', '變式 3/4 · 求衰變分數', 'After 4 half-lives, what fraction of undecayed nuclei remains?', 0.0625, '0.0625 (1/16)', '', ['\\((\\frac{1}{2})^4 = 0.0625\\)']),
    v('N=N_0e^{-kt}', '變式 4/4 · 由衰變求半衰期', 'A sample drops from 6400 Bq to 800 Bq in 15 min. Find \\(t_{1/2}\\) in min.', 5, '5.00 min', 'min', ['\\(3t_{1/2}=15\\ \\text{min} \\Rightarrow t_{1/2}=5.00\\ \\text{min}\\)']),
  ]);
  PBACalc.register('5B', '5B-calc-3', [
    v('t_{1/2}=\\frac{\\ln 2}{k}', '變式 1/4 · 求半衰期 t₁/₂', 'An isotope has decay constant \\(k=0.010\\ \\text{s}^{-1}\\). Find \\(t_{1/2}\\).', 69.31, '69.3 s', 's', ['\\(t_{1/2} = \\frac{\\ln 2}{0.010} \\approx 69.3\\ \\text{s}\\)']),
    v('t_{1/2}=\\frac{\\ln 2}{k}', '變式 2/4 · 求衰變常數 k', 'An isotope has \\(t_{1/2}=100\\ \\text{s}\\). Find \\(k\\).', 0.006931, '6.93 × 10⁻³ s⁻¹', 's⁻¹', ['\\(k = \\frac{\\ln 2}{100} \\approx 6.93\\times 10^{-3}\\ \\text{s}^{-1}\\)']),
    v('t_{1/2}=\\frac{\\ln 2}{k}', '變式 3/4 · 已知 t₁/₂ 求活度', 'A sample of \\(1.0\\times 10^{10}\\) nuclei has \\(t_{1/2}=693\\ \\text{s}\\). Find \\(A\\).', 1e7, '1.00 × 10⁷ Bq', 'Bq', ['\\(k \\approx 0.001\\ \\text{s}^{-1} \\Rightarrow A = 1.00\\times 10^7\\ \\text{Bq}\\)']),
    v('t_{1/2}=\\frac{\\ln 2}{k}', '變式 4/4 · 比例變化', 'If decay constant doubles, what factor multiplies half-life?', 0.5, '0.50 (1/2)', '', ['\\(t_{1/2} \\propto \\frac{1}{k} \\Rightarrow 0.50\\)']),
  ]);

  /* 5C Einstein (Nuclear) — 1 formula × 4 variations */
  PBACalc.register('5C', '5C-calc-1', [
    v('\\Delta E=\\Delta mc^2', '變式 1/4 · 求能量 (J)', 'A reaction has mass defect \\(1.0\\times 10^{-29}\\ \\text{kg}\\). Find \\(\\Delta E\\) (\\(c=3.0\\times 10^8\\)).', 9e-13, '9.00 × 10⁻¹³ J', 'J', ['\\(\\Delta E = 10^{-29}\\times 9\\times 10^{16} = 9.00\\times 10^{-13}\\ \\text{J}\\)']),
    v('\\Delta E=\\Delta mc^2', '變式 2/4 · 求能量 (MeV)', 'A fission event loses 0.20 u of mass. Find energy released in MeV (\\(1\\ \\text{u}=931\\ \\text{MeV}\\)).', 186.2, '186 MeV', 'MeV', ['\\(\\Delta E = 0.20\\times 931 = 186\\ \\text{MeV}\\)']),
    v('\\Delta E=\\Delta mc^2', '變式 3/4 · 求質量虧損 (u)', 'A fusion reaction releases 17.6 MeV. Find mass defect in u.', 0.0189, '0.0189 u', 'u', ['\\(\\Delta m = \\frac{17.6}{931} \\approx 0.0189\\ \\text{u}\\)']),
    v('\\Delta E=\\Delta mc^2', '變式 4/4 · 比例變化', 'If mass defect triples in a nuclear reaction, what factor multiplies energy released?', 3, '3', '', ['\\(\\Delta E \\propto \\Delta m \\Rightarrow 3\\)']),
  ]);

  /* E2A Einstein (Photoelectric) — 3 formulas × 4 variations */
  PBACalc.register('E2A', 'E2A-calc-1', [
    v('E=hf=\\frac{hc}{\\lambda}', '變式 1/4 · 求光子能量 (J)', 'Find photon energy at \\(f=5.0\\times 10^{14}\\ \\text{Hz}\\) (\\(h=6.63\\times 10^{-34}\\)).', 3.315e-19, '3.32 × 10⁻¹⁹ J', 'J', ['\\(E = 6.63\\times 10^{-34}\\times 5.0\\times 10^{14} = 3.32\\times 10^{-19}\\ \\text{J}\\)']),
    v('E=hf=\\frac{hc}{\\lambda}', '變式 2/4 · 求光子能量 (eV)', 'Find energy (in eV) of a 600 nm photon (\\(hc\\approx 1240\\ \\text{eV nm}\\)).', 2.067, '2.07 eV', 'eV', ['\\(E = \\frac{1240}{600} \\approx 2.07\\ \\text{eV}\\)']),
    v('E=hf=\\frac{hc}{\\lambda}', '變式 3/4 · UV 光子能量', 'Find energy (in eV) of a 310 nm UV photon (\\(hc\\approx 1240\\ \\text{eV nm}\\)).', 4, '4.00 eV', 'eV', ['\\(E = \\frac{1240}{310} = 4.00\\ \\text{eV}\\)']),
    v('E=hf=\\frac{hc}{\\lambda}', '變式 4/4 · 比例變化', 'If photon wavelength halves, what factor multiplies photon energy?', 2, '2', '', ['\\(E \\propto \\frac{1}{\\lambda} \\Rightarrow 2\\)']),
  ]);
  PBACalc.register('E2A', 'E2A-calc-2', [
    v('KE_{\\max}=hf-\\phi', '變式 1/4 · 求最大動能 (eV)', '4.5 eV photons strike a metal (\\(\\phi=2.3\\ \\text{eV}\\)). Find \\(KE_{\\max}\\).', 2.2, '2.20 eV', 'eV', ['\\(KE_{\\max} = 4.5 - 2.3 = 2.20\\ \\text{eV}\\)']),
    v('KE_{\\max}=hf-\\phi', '變式 2/4 · 求閾頻 f₀', 'A metal has work function \\(3.315\\times 10^{-19}\\ \\text{J}\\). Find \\(f_0\\).', 5e14, '5.00 × 10¹⁴ Hz', 'Hz', ['\\(f_0 = \\frac{3.315\\times 10^{-19}}{6.63\\times 10^{-34}} = 5.00\\times 10^{14}\\ \\text{Hz}\\)']),
    v('KE_{\\max}=hf-\\phi', '變式 3/4 · 求功函數 φ', '5.0 eV light ejects electrons with \\(KE_{\\max}=2.1\\ \\text{eV}\\). Find \\(\\phi\\).', 2.9, '2.90 eV', 'eV', ['\\(\\phi = 5.0 - 2.1 = 2.90\\ \\text{eV}\\)']),
    v('KE_{\\max}=hf-\\phi', '變式 4/4 · 截止條件', '3.1 eV light hits sodium (\\(\\phi=2.3\\ \\text{eV}\\)). Find stopping potential \\(V_s\\).', 0.8, '0.80 V', 'V', ['\\(V_s = 3.1 - 2.3 = 0.80\\ \\text{V}\\)']),
  ]);
  PBACalc.register('E2A', 'E2A-calc-3', [
    v('KE_{\\max}=eV_s', '變式 1/4 · 求遏止電壓 V_s', 'Photoelectrons have \\(KE_{\\max}=1.8\\ \\text{eV}\\). Find \\(V_s\\).', 1.8, '1.80 V', 'V', ['\\(V_s = \\frac{1.8\\ \\text{eV}}{e} = 1.80\\ \\text{V}\\)']),
    v('KE_{\\max}=eV_s', '變式 2/4 · 求動能 (J)', 'A stopping potential of 2.5 V stops photoelectrons. Find \\(KE_{\\max}\\) in joules.', 4e-19, '4.00 × 10⁻¹⁹ J', 'J', ['\\(KE_{\\max} = 2.5\\times 1.6\\times 10^{-19} = 4.00\\times 10^{-19}\\ \\text{J}\\)']),
    v('KE_{\\max}=eV_s', '變式 3/4 · 求遏止電壓 (由 J)', 'Fastest electrons carry \\(3.2\\times 10^{-19}\\ \\text{J}\\). Find \\(V_s\\).', 2, '2.00 V', 'V', ['\\(V_s = \\frac{3.2\\times 10^{-19}}{1.6\\times 10^{-19}} = 2.00\\ \\text{V}\\)']),
    v('KE_{\\max}=eV_s', '變式 4/4 · 比例變化', 'If light intensity doubles at fixed frequency, what factor multiplies \\(V_s\\)?', 1, '1', '', ['\\(V_s\\) depends on frequency, not intensity: factor = 1']),
  ]);

  /* E2B Bohr — 2 formulas × 4 variations */
  PBACalc.register('E2B', 'E2B-calc-1', [
    v('r_n=n^2r_1', '變式 1/4 · 求軌道半徑 r₃', 'Ground-state radius is \\(5.3\\times 10^{-11}\\ \\text{m}\\). Find \\(r_3\\).', 4.77e-10, '4.77 × 10⁻¹⁰ m', 'm', ['\\(r_3 = 9\\times 5.3\\times 10^{-11} = 4.77\\times 10^{-10}\\ \\text{m}\\)']),
    v('r_n=n^2r_1', '變式 2/4 · 求量子數 n', 'An orbit has radius \\(16r_1\\). Find \\(n\\).', 4, '4', '', ['\\(n^2 = 16 \\Rightarrow n = 4\\)']),
    v('r_n=n^2r_1', '變式 3/4 · 軌道比較', 'By what factor is \\(r_4\\) larger than \\(r_2\\)?', 4, '4', '', ['\\(\\frac{4^2}{2^2} = 4\\)']),
    v('r_n=n^2r_1', '變式 4/4 · 求軌道半徑 r₂', 'With \\(r_1=5.3\\times 10^{-11}\\ \\text{m}\\), find \\(r_2\\).', 2.12e-10, '2.12 × 10⁻¹⁰ m', 'm', ['\\(r_2 = 4\\times 5.3\\times 10^{-11} = 2.12\\times 10^{-10}\\ \\text{m}\\)']),
  ]);
  PBACalc.register('E2B', 'E2B-calc-2', [
    v('E_n=-\\frac{13.6}{n^2}\\ \\text{eV}', '變式 1/4 · 求 n=2 能級', 'Find the energy of the \\(n=2\\) level in hydrogen.', -3.4, '-3.40 eV', 'eV', ['\\(E_2 = -\\frac{13.6}{4} = -3.40\\ \\text{eV}\\)']),
    v('E_n=-\\frac{13.6}{n^2}\\ \\text{eV}', '變式 2/4 · 躍遷光子能量', 'An electron drops from \\(n=3\\) (-1.51 eV) to \\(n=2\\) (-3.40 eV). Find photon energy.', 1.89, '1.89 eV', 'eV', ['\\(\\Delta E = -1.51 - (-3.40) = 1.89\\ \\text{eV}\\)']),
    v('E_n=-\\frac{13.6}{n^2}\\ \\text{eV}', '變式 3/4 · 電離能', 'How much energy ionizes hydrogen from \\(n=2\\)?', 3.4, '3.40 eV', 'eV', ['\\(E = 0 - (-3.40) = 3.40\\ \\text{eV}\\)']),
    v('E_n=-\\frac{13.6}{n^2}\\ \\text{eV}', '變式 4/4 · 躍遷波長', 'A 10.2 eV photon is emitted by hydrogen (\\(hc\\approx 1240\\ \\text{eV nm}\\)). Find \\(\\lambda\\).', 121.6, '122 nm', 'nm', ['\\(\\lambda = \\frac{1240}{10.2} \\approx 122\\ \\text{nm}\\)']),
  ]);

  /* E2C de Broglie — 2 formulas × 4 variations */
  PBACalc.register('E2C', 'E2C-calc-1', [
    v('\\lambda=\\frac{h}{mv}', '變式 1/4 · 電子波長', 'Electron (\\(m=9.11\\times 10^{-31}\\ \\text{kg}\\)) moves at \\(2.0\\times 10^6\\ \\text{m s}^{-1}\\). Find \\(\\lambda\\).', 3.639e-10, '3.64 × 10⁻¹⁰ m', 'm', ['\\(\\lambda = \\frac{6.63\\times 10^{-34}}{9.11\\times 10^{-31}\\times 2\\times 10^6} \\approx 3.64\\times 10^{-10}\\ \\text{m}\\)']),
    v('\\lambda=\\frac{h}{mv}', '變式 2/4 · 由動量求波長', 'A particle has momentum \\(6.63\\times 10^{-24}\\ \\text{kg m s}^{-1}\\). Find \\(\\lambda\\).', 1e-10, '1.00 × 10⁻¹⁰ m', 'm', ['\\(\\lambda = \\frac{6.63\\times 10^{-34}}{6.63\\times 10^{-24}} = 1.00\\times 10^{-10}\\ \\text{m}\\)']),
    v('\\lambda=\\frac{h}{mv}', '變式 3/4 · 宏觀球波長', 'A 0.15 kg ball moves at \\(20\\ \\text{m s}^{-1}\\). Find \\(\\lambda\\).', 2.21e-34, '2.21 × 10⁻³⁴ m', 'm', ['\\(\\lambda = \\frac{6.63\\times 10^{-34}}{0.15\\times 20} = 2.21\\times 10^{-34}\\ \\text{m}\\)']),
    v('\\lambda=\\frac{h}{mv}', '變式 4/4 · 比例變化', 'If a neutron’s speed doubles, what factor multiplies its de Broglie wavelength?', 0.5, '0.50 (1/2)', '', ['\\(\\lambda \\propto \\frac{1}{v} \\Rightarrow 0.50\\)']),
  ]);
  PBACalc.register('E2C', 'E2C-calc-2', [
    v('\\theta_{\\min}=\\frac{1.22\\lambda}{d}', '變式 1/4 · 瞳孔解像角', 'Find \\(\\theta_{\\min}\\) of a 5.0 mm pupil for 550 nm green light.', 0.0001342, '1.34 × 10⁻⁴ rad', 'rad', ['\\(\\theta_{\\min} = \\frac{1.22\\times 5.5\\times 10^{-7}}{5.0\\times 10^{-3}} = 1.34\\times 10^{-4}\\ \\text{rad}\\)']),
    v('\\theta_{\\min}=\\frac{1.22\\lambda}{d}', '變式 2/4 · 望遠鏡解像角', 'A 1.22 m aperture observes 500 nm light. Find \\(\\theta_{\\min}\\).', 5e-7, '5.00 × 10⁻⁷ rad', 'rad', ['\\(\\theta_{\\min} = \\frac{1.22\\times 5\\times 10^{-7}}{1.22} = 5.00\\times 10^{-7}\\ \\text{rad}\\)']),
    v('\\theta_{\\min}=\\frac{1.22\\lambda}{d}', '變式 3/4 · 車燈最小距離', 'Find min separation of headlights at 1000 m resolvable by a 4.0 mm pupil (500 nm).', 0.1525, '0.153 m', 'm', ['\\(s = 1000\\times\\frac{1.22\\times 5\\times 10^{-7}}{4\\times 10^{-3}} \\approx 0.153\\ \\text{m}\\)']),
    v('\\theta_{\\min}=\\frac{1.22\\lambda}{d}', '變式 4/4 · 比例變化', 'If aperture diameter doubles at fixed \\(\\lambda\\), what factor multiplies \\(\\theta_{\\min}\\)?', 0.5, '0.50 (1/2)', '', ['\\(\\theta_{\\min} \\propto \\frac{1}{d} \\Rightarrow 0.50\\)']),
  ]);

  /* E3A Lambert — 2 formulas × 4 variations */
  PBACalc.register('E3A', 'E3A-calc-1', [
    v('E=\\frac{\\Phi}{A}', '變式 1/4 · 求照度 E', 'A lamp directs 1200 lm uniformly onto a \\(4.0\\ \\text{m}^2\\) desk. Find \\(E\\).', 300, '300 lx', 'lx', ['\\(E = \\frac{1200}{4.0} = 300\\ \\text{lx}\\)']),
    v('E=\\frac{\\Phi}{A}', '變式 2/4 · 求光通量 Φ', 'To achieve 500 lx over a \\(2.5\\ \\text{m}^2\\) workbench, find \\(\\Phi\\).', 1250, '1250 lm', 'lm', ['\\(\\Phi = 500\\times 2.5 = 1250\\ \\text{lm}\\)']),
    v('E=\\frac{\\Phi}{A}', '變式 3/4 · 點光源照度', 'A point bulb emits 1256 lm equally in all directions. Find \\(E\\) at 2.0 m.', 25, '25.0 lx', 'lx', ['\\(E = \\frac{1256}{4\\pi\\times 4.0} \\approx 25.0\\ \\text{lx}\\)']),
    v('E=\\frac{\\Phi}{A}', '變式 4/4 · 平方反比比例', 'If a lamp is raised to twice its height above a desk, what factor multiplies \\(E\\)?', 0.25, '0.25 (1/4)', '', ['\\(E \\propto \\frac{1}{d^2} \\Rightarrow 0.25\\)']),
  ]);
  PBACalc.register('E3A', 'E3A-calc-2', [
    v('\\text{efficacy}=\\frac{\\Phi}{P}', '變式 1/4 · 求 LED 發光效能', 'A 15 W LED emits 1350 lm. Find luminous efficacy.', 90, '90.0 lm W⁻¹', 'lm W⁻¹', ['\\(\\text{efficacy} = \\frac{1350}{15} = 90.0\\ \\text{lm W}^{-1}\\)']),
    v('\\text{efficacy}=\\frac{\\Phi}{P}', '變式 2/4 · 求光通量 Φ', 'A 60 W bulb has efficacy \\(12\\ \\text{lm W}^{-1}\\). Find \\(\\Phi\\).', 720, '720 lm', 'lm', ['\\(\\Phi = 60\\times 12 = 720\\ \\text{lm}\\)']),
    v('\\text{efficacy}=\\frac{\\Phi}{P}', '變式 3/4 · 求輸入功率 P', 'A tube emits 2800 lm at \\(70\\ \\text{lm W}^{-1}\\). Find input power.', 40, '40.0 W', 'W', ['\\(P = \\frac{2800}{70} = 40.0\\ \\text{W}\\)']),
    v('\\text{efficacy}=\\frac{\\Phi}{P}', '變式 4/4 · 效能比較', 'A 90 lm/W LED compared to a 15 lm/W bulb produces how many times the flux per watt?', 6, '6', '', ['\\(\\frac{90}{15} = 6\\)']),
  ]);

  /* E3B Fourier — 3 formulas × 4 variations */
  PBACalc.register('E3B', 'E3B-calc-1', [
    v('\\frac{Q}{t}=\\frac{\\kappa A\\Delta T}{d}', '變式 1/4 · 玻璃熱傳導率', 'Glass (\\(\\kappa=0.80\\), \\(d=0.0040\\ \\text{m}\\), \\(A=2.0\\ \\text{m}^2\\)) has \\(\\Delta T=10\\ ^\\circ\\text{C}\\). Find \\(Q/t\\).', 4000, '4.00 kW', 'W', ['\\(\\frac{Q}{t} = \\frac{0.80\\times 2.0\\times 10}{0.0040} = 4000\\ \\text{W}\\)']),
    v('\\frac{Q}{t}=\\frac{\\kappa A\\Delta T}{d}', '變式 2/4 · 用 U 值求熱流', 'An insulated panel (\\(U=0.50\\), \\(A=6.0\\ \\text{m}^2\\), \\(\\Delta T=15\\ \\text{K}\\)). Find \\(Q/t\\).', 45, '45.0 W', 'W', ['\\(\\frac{Q}{t} = 0.50\\times 6.0\\times 15 = 45.0\\ \\text{W}\\)']),
    v('\\frac{Q}{t}=\\frac{\\kappa A\\Delta T}{d}', '變式 3/4 · 厚度加倍', 'A window conducts 800 W. Doubling glass thickness gives what heat flow rate?', 400, '400 W', 'W', ['\\(\\frac{Q}{t} \\propto \\frac{1}{d} \\Rightarrow 400\\ \\text{W}\\)']),
    v('\\frac{Q}{t}=\\frac{\\kappa A\\Delta T}{d}', '變式 4/4 · 比例變化', 'If window area doubles and \\(\\Delta T\\) doubles, what factor multiplies heat loss rate?', 4, '4', '', ['\\(2\\times 2 = 4\\)']),
  ]);
  PBACalc.register('E3B', 'E3B-calc-2', [
    v('U=\\frac{\\kappa}{d}', '變式 1/4 · 混凝土牆 U 值', 'Concrete has \\(\\kappa=1.5\\ \\text{W m}^{-1}\\text{ K}^{-1}\\) and thickness 0.25 m. Find \\(U\\).', 6, '6.00 W m⁻² K⁻¹', 'W m⁻² K⁻¹', ['\\(U = \\frac{1.5}{0.25} = 6.00\\ \\text{W m}^{-2}\\text{ K}^{-1}\\)']),
    v('U=\\frac{\\kappa}{d}', '變式 2/4 · 隔熱泡棉 U 值', 'Foam (\\(\\kappa=0.040\\)) is 0.050 m thick. Find \\(U\\).', 0.8, '0.80 W m⁻² K⁻¹', 'W m⁻² K⁻¹', ['\\(U = \\frac{0.040}{0.050} = 0.80\\ \\text{W m}^{-2}\\text{ K}^{-1}\\)']),
    v('U=\\frac{\\kappa}{d}', '變式 3/4 · 由熱流求 U', 'Heat enters at 240 W through an \\(8.0\\ \\text{m}^2\\) door (\\(\\Delta T=20\\ \\text{K}\\)). Find \\(U\\).', 1.5, '1.50 W m⁻² K⁻¹', 'W m⁻² K⁻¹', ['\\(U = \\frac{240}{8.0\\times 20} = 1.50\\ \\text{W m}^{-2}\\text{ K}^{-1}\\)']),
    v('U=\\frac{\\kappa}{d}', '變式 4/4 · 比例變化', 'If insulation thickness triples, what factor multiplies its U-value?', 0.3333, '1/3 (0.333)', '', ['\\(U \\propto \\frac{1}{d} \\Rightarrow 0.333\\)']),
  ]);
  PBACalc.register('E3B', 'E3B-calc-3', [
    v('\\text{COP}=\\frac{Q_c}{W}', '變式 1/4 · 求製冷係數 COP', 'An AC removes 3600 W of heat while drawing 1200 W. Find COP.', 3, '3.00', '', ['\\(\\text{COP} = \\frac{3600}{1200} = 3.00\\)']),
    v('\\text{COP}=\\frac{Q_c}{W}', '變式 2/4 · 求製冷率', 'A fridge (COP = 2.5) draws 160 W. Find its cooling rate.', 400, '400 W', 'W', ['\\(Q_c/t = 2.5\\times 160 = 400\\ \\text{W}\\)']),
    v('\\text{COP}=\\frac{Q_c}{W}', '變式 3/4 · 求製冷量', 'An AC extracts 540 kJ in 180 s. Find cooling capacity.', 3000, '3.00 kW', 'W', ['\\(\\frac{Q}{t} = \\frac{540\\,000}{180} = 3000\\ \\text{W}\\)']),
    v('\\text{COP}=\\frac{Q_c}{W}', '變式 4/4 · 求輸入電功率', 'An AC with COP = 4.0 delivers 2400 W cooling. Find electrical input power.', 600, '600 W', 'W', ['\\(P_{\\text{in}} = \\frac{2400}{4.0} = 600\\ \\text{W}\\)']),
  ]);

  /* E3C Betz — 3 formulas × 4 variations */
  PBACalc.register('E3C', 'E3C-calc-1', [
    v('P=\\frac{1}{2}\\eta\\rho Av^3', '變式 1/4 · 求風力功率', 'Turbine (\\(\\eta=0.40\\), \\(A=50\\ \\text{m}^2\\)) in \\(10\\ \\text{m s}^{-1}\\) wind (\\(\\rho=1.2\\)). Find \\(P\\).', 12000, '12.0 kW', 'W', ['\\(P = 0.5\\times 0.40\\times 1.2\\times 50\\times 1000 = 12\\,000\\ \\text{W}\\)']),
    v('P=\\frac{1}{2}\\eta\\rho Av^3', '變式 2/4 · 理論風功率', 'Find theoretical power in air (\\(\\rho=1.2\\)) through \\(100\\ \\text{m}^2\\) at \\(5.0\\ \\text{m s}^{-1}\\).', 7500, '7.50 kW', 'W', ['\\(P = 0.5\\times 1.2\\times 100\\times 125 = 7500\\ \\text{W}\\)']),
    v('P=\\frac{1}{2}\\eta\\rho Av^3', '變式 3/4 · 風速加倍比例', 'If wind speed doubles, by what factor does available wind power increase?', 8, '8', '', ['\\(P \\propto v^3 \\Rightarrow 2^3 = 8\\)']),
    v('P=\\frac{1}{2}\\eta\\rho Av^3', '變式 4/4 · 葉片半徑比例', 'If turbine blade radius doubles at fixed wind speed, by what factor does power increase?', 4, '4', '', ['\\(A \\propto r^2 \\Rightarrow 2^2 = 4\\)']),
  ]);
  PBACalc.register('E3C', 'E3C-calc-2', [
    v('P=\\eta\\frac{mgh}{t}', '變式 1/4 · 水力發電功率', 'Hydro station (\\(\\eta=0.80\\)) drops \\(200\\ \\text{kg s}^{-1}\\) from 50 m (\\(g=10\\)). Find \\(P\\).', 80000, '80.0 kW', 'W', ['\\(P = 0.80\\times 200\\times 10\\times 50 = 80\\,000\\ \\text{W}\\)']),
    v('P=\\eta\\frac{mgh}{t}', '變式 2/4 · 不同效率比較', 'Water falls at \\(50\\ \\text{kg s}^{-1}\\) down 40 m with 75% efficiency (\\(g=10\\)). Find \\(P\\).', 15000, '15.0 kW', 'W', ['\\(P = 0.75\\times 50\\times 10\\times 40 = 15\\,000\\ \\text{W}\\)']),
    v('P=\\eta\\frac{mgh}{t}', '變式 3/4 · 求水流量 m/t', 'At \\(h=25\\ \\text{m}\\) and \\(\\eta=0.80\\) (\\(g=10\\)), what flow rate gives 10 kW?', 50, '50.0 kg s⁻¹', 'kg s⁻¹', ['\\(\\frac{m}{t} = \\frac{10\\,000}{0.80\\times 10\\times 25} = 50.0\\)']),
    v('P=\\eta\\frac{mgh}{t}', '變式 4/4 · 比例變化', 'If both water flow rate and fall height double, what factor multiplies output power?', 4, '4', '', ['\\(2\\times 2 = 4\\)']),
  ]);
  PBACalc.register('E3C', 'E3C-calc-3', [
    v('P=\\eta IA', '變式 1/4 · 太陽能功率', 'A solar panel (\\(\\eta=0.20\\), \\(A=5.0\\ \\text{m}^2\\)) gets \\(1000\\ \\text{W m}^{-2}\\). Find \\(P\\).', 1000, '1.00 kW', 'W', ['\\(P = 0.20\\times 1000\\times 5.0 = 1000\\ \\text{W}\\)']),
    v('P=\\eta IA', '變式 2/4 · 求所需面積 A', 'To get 600 W from \\(800\\ \\text{W m}^{-2}\\) at 15% efficiency, find panel area.', 5, '5.00 m²', 'm²', ['\\(A = \\frac{600}{0.15\\times 800} = 5.00\\ \\text{m}^2\\)']),
    v('P=\\eta IA', '變式 3/4 · 求效率 η', 'A \\(10\\ \\text{m}^2\\) array in \\(1000\\ \\text{W m}^{-2}\\) sun outputs 1800 W. Find efficiency (decimal).', 0.18, '0.18 (18%)', '', ['\\(\\eta = \\frac{1800}{10\\,000} = 0.18\\)']),
    v('P=\\eta IA', '變式 4/4 · 比例變化', 'If sunlight intensity drops by half, what factor multiplies solar output?', 0.5, '0.50 (1/2)', '', ['\\(P \\propto I \\Rightarrow 0.50\\)']),
  ]);
})();