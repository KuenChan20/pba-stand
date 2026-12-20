'use strict';
(function () {
  if (typeof PBACalc === 'undefined') return;
  const v = (f, label, stem, ans, disp, unit, steps) => ({
    formula: f, vLabel: label, q: stem, answer: ans, answer_display: disp, unit, tol: 0.02, steps
  });

  /* 3A Snell — 5 formulas × 4 variations */
  PBACalc.register('3A', '3A-calc-1', [
    v('n=\\frac{c}{v}', '變式 1/4 · 求光速 v', 'Find the speed of light in diamond (\\(n=2.4\\)). (\\(c=3.0\\times 10^8\\ \\text{m s}^{-1}\\))', 1.25e8, '1.25 × 10⁸ m s⁻¹', 'm s⁻¹', ['\\(v = \\frac{3.0\\times 10^8}{2.4} = 1.25\\times 10^8\\ \\text{m s}^{-1}\\)']),
    v('n=\\frac{c}{v}', '變式 2/4 · 求折射率 n', 'Light slows to \\(2.0\\times 10^8\\ \\text{m s}^{-1}\\) in acrylic. Find \\(n\\).', 1.5, '1.50', '', ['\\(n = \\frac{3.0\\times 10^8}{2.0\\times 10^8} = 1.50\\)']),
    v('n=\\frac{c}{v}', '變式 3/4 · 水中光速', 'Find the speed of light in water (\\(n=1.33\\)).', 2.256e8, '2.26 × 10⁸ m s⁻¹', 'm s⁻¹', ['\\(v = \\frac{3.0\\times 10^8}{1.33} \\approx 2.26\\times 10^8\\ \\text{m s}^{-1}\\)']),
    v('n=\\frac{c}{v}', '變式 4/4 · 比例變化', 'If medium \\(n\\) increases from 1.2 to 1.8, what factor multiplies light speed?', 0.6667, '2/3 (0.667)', '', ['\\(v \\propto \\frac{1}{n} \\Rightarrow \\frac{1.2}{1.8} = 0.667\\)']),
  ]);
  PBACalc.register('3A', '3A-calc-2', [
    v('n_1\\sin\\theta_1=n_2\\sin\\theta_2', '變式 1/4 · 求折射角 θ₂', 'Light passes from air (\\(n=1.0\\)) into glass (\\(n=1.5\\)) at \\(30^\\circ\\). Find \\(\\theta_2\\).', 19.47, '19.5°', '°', ['\\(\\sin\\theta_2 = \\frac{\\sin 30^\\circ}{1.5} \\Rightarrow \\theta_2 \\approx 19.5^\\circ\\)']),
    v('n_1\\sin\\theta_1=n_2\\sin\\theta_2', '變式 2/4 · 求入射角 θ₁', 'Light exits water (\\(n=1.33\\)) into air at refracted angle \\(45^\\circ\\). Find \\(\\theta_1\\).', 32.12, '32.1°', '°', ['\\(\\sin\\theta_1 = \\frac{\\sin 45^\\circ}{1.33} \\Rightarrow \\theta_1 \\approx 32.1^\\circ\\)']),
    v('n_1\\sin\\theta_1=n_2\\sin\\theta_2', '變式 3/4 · 求折射率 n₂', 'Light in air at \\(48.6^\\circ\\) refracts to \\(30^\\circ\\) in a liquid. Find \\(n_2\\).', 1.5, '1.50', '', ['\\(n_2 = \\frac{\\sin 48.6^\\circ}{\\sin 30^\\circ} \\approx 1.50\\)']),
    v('n_1\\sin\\theta_1=n_2\\sin\\theta_2', '變式 4/4 · 垂直入射', 'Light enters glass (\\(n=1.5\\)) along the normal (\\(\\theta_1=0^\\circ\\)). Find \\(\\theta_2\\).', 0, '0°', '°', ['\\(\\sin\\theta_2 = 0 \\Rightarrow \\theta_2 = 0^\\circ\\)']),
  ]);
  PBACalc.register('3A', '3A-calc-3', [
    v('n_1\\sin C=n_2', '變式 1/4 · 水對空氣臨界角', 'Find the critical angle for water (\\(n=1.33\\)) in air.', 48.75, '48.8°', '°', ['\\(C = \\sin^{-1}(1/1.33) \\approx 48.8^\\circ\\)']),
    v('n_1\\sin C=n_2', '變式 2/4 · 玻璃對空氣臨界角', 'An optical fibre core has \\(n=1.50\\) in air. Find \\(C\\).', 41.81, '41.8°', '°', ['\\(C = \\sin^{-1}(1/1.50) \\approx 41.8^\\circ\\)']),
    v('n_1\\sin C=n_2', '變式 3/4 · 由臨界角求 n', 'A prism has critical angle \\(30^\\circ\\) in air. Find its refractive index.', 2, '2.00', '', ['\\(n = \\frac{1}{\\sin 30^\\circ} = 2.00\\)']),
    v('n_1\\sin C=n_2', '變式 4/4 · 雙介質界面', 'Light travels from glass (\\(n=1.60\\)) toward water (\\(n=1.20\\)). Find \\(C\\).', 48.59, '48.6°', '°', ['\\(C = \\sin^{-1}(\\frac{1.20}{1.60}) \\approx 48.6^\\circ\\)']),
  ]);
  PBACalc.register('3A', '3A-calc-4', [
    v('\\frac{1}{u}+\\frac{1}{v}=\\frac{1}{f}', '變式 1/4 · 求像距 v', 'An object is 30 cm from a convex lens (\\(f=10\\ \\text{cm}\\)). Find \\(v\\).', 15, '15.0 cm', 'cm', ['\\(\\frac{1}{v} = \\frac{1}{10}-\\frac{1}{30} \\Rightarrow v = 15.0\\ \\text{cm}\\)']),
    v('\\frac{1}{u}+\\frac{1}{v}=\\frac{1}{f}', '變式 2/4 · 求物距 u', 'A real image forms 20 cm from a convex lens (\\(f=10\\ \\text{cm}\\)). Find \\(u\\).', 20, '20.0 cm', 'cm', ['\\(\\frac{1}{u} = \\frac{1}{10}-\\frac{1}{20} \\Rightarrow u = 20.0\\ \\text{cm}\\)']),
    v('\\frac{1}{u}+\\frac{1}{v}=\\frac{1}{f}', '變式 3/4 · 求焦距 f', 'With \\(u=15\\ \\text{cm}\\) and real image \\(v=30\\ \\text{cm}\\), find \\(f\\).', 10, '10.0 cm', 'cm', ['\\(\\frac{1}{f} = \\frac{1}{15}+\\frac{1}{30} \\Rightarrow f = 10.0\\ \\text{cm}\\)']),
    v('\\frac{1}{u}+\\frac{1}{v}=\\frac{1}{f}', '變式 4/4 · 凹透鏡焦距', 'An object is 20 cm from a concave lens (\\(f=-20\\ \\text{cm}\\)). Find virtual image distance \\(|v|\\).', 10, '10.0 cm', 'cm', ['\\(\\frac{1}{v} = -\\frac{1}{20}-\\frac{1}{20} \\Rightarrow v=-10\\ \\text{cm}\\)']),
  ]);
  PBACalc.register('3A', '3A-calc-5', [
    v('m=\\frac{v}{u}', '變式 1/4 · 求放大率 m', 'A projector forms an image 2.0 m away when the slide is 0.10 m from the lens. Find \\(m\\).', 20, '20', '', ['\\(m = \\frac{2.0}{0.10} = 20\\)']),
    v('m=\\frac{v}{u}', '變式 2/4 · 求像距 v', 'An object is 12 cm from a lens with magnification 2.5. Find \\(v\\).', 30, '30.0 cm', 'cm', ['\\(v = 2.5\\times 12 = 30.0\\ \\text{cm}\\)']),
    v('m=\\frac{v}{u}', '變式 3/4 · 求像高 h_i', 'A 4.0 cm tall object is magnified by \\(m=1.5\\). Find image height.', 6, '6.00 cm', 'cm', ['\\(h_i = 1.5\\times 4.0 = 6.00\\ \\text{cm}\\)']),
    v('m=\\frac{v}{u}', '變式 4/4 · 比例變化', 'If \\(u=2f\\) for a convex lens (\\(v=2f\\)), what is the linear magnification \\(m\\)?', 1, '1', '', ['\\(m = \\frac{2f}{2f} = 1\\)']),
  ]);

  /* 3B Huygens (Wave) — 3 formulas × 4 variations */
  PBACalc.register('3B', '3B-calc-1', [
    v('f=\\frac{1}{T}', '變式 1/4 · 求頻率 f', 'A buoy bobs once every 2.5 s. Find wave frequency.', 0.4, '0.40 Hz', 'Hz', ['\\(f = \\frac{1}{2.5} = 0.40\\ \\text{Hz}\\)']),
    v('f=\\frac{1}{T}', '變式 2/4 · 求週期 T', 'A slinky vibrates at 5.0 Hz. Find period \\(T\\).', 0.2, '0.20 s', 's', ['\\(T = \\frac{1}{5.0} = 0.20\\ \\text{s}\\)']),
    v('f=\\frac{1}{T}', '變式 3/4 · 多週期計算', 'A vibrator produces 20 crests in 4.0 s. Find its frequency.', 5, '5.00 Hz', 'Hz', ['\\(f = \\frac{20}{4.0} = 5.00\\ \\text{Hz}\\)']),
    v('f=\\frac{1}{T}', '變式 4/4 · 比例變化', 'If wave period doubles, what factor multiplies frequency?', 0.5, '0.50 (1/2)', '', ['\\(f \\propto \\frac{1}{T} \\Rightarrow 0.50\\)']),
  ]);
  PBACalc.register('3B', '3B-calc-2', [
    v('v=f\\lambda', '變式 1/4 · 求波速 v', 'A water wave has \\(f=4.0\\ \\text{Hz}\\) and \\(\\lambda=0.50\\ \\text{m}\\). Find \\(v\\).', 2, '2.00 m s⁻¹', 'm s⁻¹', ['\\(v = 4.0\\times 0.50 = 2.00\\ \\text{m s}^{-1}\\)']),
    v('v=f\\lambda', '變式 2/4 · 求波長 λ', 'A ripple travels at \\(0.30\\ \\text{m s}^{-1}\\) at 6.0 Hz. Find \\(\\lambda\\).', 0.05, '0.050 m', 'm', ['\\(\\lambda = \\frac{0.30}{6.0} = 0.050\\ \\text{m}\\)']),
    v('v=f\\lambda', '變式 3/4 · 求頻率 f', 'Four crests span 6.0 m (3 wavelengths) at speed \\(4.0\\ \\text{m s}^{-1}\\). Find \\(f\\).', 2, '2.00 Hz', 'Hz', ['\\(\\lambda=2.0\\ \\text{m},\\ f = \\frac{4.0}{2.0} = 2.00\\ \\text{Hz}\\)']),
    v('v=f\\lambda', '變式 4/4 · 比例變化', 'In the same medium (constant \\(v\\)), if frequency triples, what factor multiplies \\(\\lambda\\)?', 0.3333, '1/3 (0.333)', '', ['\\(\\lambda \\propto \\frac{1}{f} \\Rightarrow 0.333\\)']),
  ]);
  PBACalc.register('3B', '3B-calc-3', [
    v('\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}', '變式 1/4 · 求淺水波長 λ₂', 'A wave slows from \\(0.40\\ \\text{m s}^{-1}\\) (\\(\\lambda=0.080\\ \\text{m}\\)) to \\(0.25\\ \\text{m s}^{-1}\\). Find \\(\\lambda_2\\).', 0.05, '0.050 m', 'm', ['\\(\\lambda_2 = 0.080\\times\\frac{0.25}{0.40} = 0.050\\ \\text{m}\\)']),
    v('\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}', '變式 2/4 · 求淺水波速 v₂', 'Waves shorten from 6.0 cm to 4.0 cm in shallow water. If deep speed is \\(0.30\\ \\text{m s}^{-1}\\), find \\(v_2\\).', 0.2, '0.20 m s⁻¹', 'm s⁻¹', ['\\(v_2 = 0.30\\times\\frac{4.0}{6.0} = 0.20\\ \\text{m s}^{-1}\\)']),
    v('\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}', '變式 3/4 · 頻率不變', 'A 5.0 Hz wave enters shallow water where \\(v\\) halves. Find its new frequency.', 5, '5.00 Hz', 'Hz', ['Frequency stays unchanged across boundary: \\(5.00\\ \\text{Hz}\\)']),
    v('\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}', '變式 4/4 · 比例變化', 'If wave speed drops by 40% entering shallow water, what factor multiplies wavelength?', 0.6, '0.60', '', ['\\(\\frac{\\lambda_2}{\\lambda_1} = \\frac{v_2}{v_1} = 0.60\\)']),
  ]);

  /* 3C Young — 2 formulas × 4 variations */
  PBACalc.register('3C', '3C-calc-1', [
    v('\\Delta y=\\frac{\\lambda D}{a}', '變式 1/4 · 求條紋間距 Δy', 'In a double-slit setup, \\(\\lambda=600\\ \\text{nm}\\), \\(D=2.0\\ \\text{m}\\), \\(a=0.40\\ \\text{mm}\\). Find \\(\\Delta y\\).', 0.003, '3.00 mm', 'm', ['\\(\\Delta y = \\frac{6\\times 10^{-7}\\times 2.0}{4\\times 10^{-4}} = 3.00\\times 10^{-3}\\ \\text{m}\\)']),
    v('\\Delta y=\\frac{\\lambda D}{a}', '變式 2/4 · 求波長 λ', 'Red light gives \\(\\Delta y=2.5\\ \\text{mm}\\) at \\(D=1.0\\ \\text{m}\\), \\(a=0.25\\ \\text{mm}\\). Find \\(\\lambda\\).', 6.25e-7, '625 nm', 'm', ['\\(\\lambda = \\frac{2.5\\times 10^{-3}\\times 2.5\\times 10^{-4}}{1.0} = 6.25\\times 10^{-7}\\ \\text{m}\\)']),
    v('\\Delta y=\\frac{\\lambda D}{a}', '變式 3/4 · 求狹縫距 a', 'With \\(\\lambda=500\\ \\text{nm}\\), \\(D=1.5\\ \\text{m}\\), \\(\\Delta y=1.5\\ \\text{mm}\\), find slit spacing \\(a\\).', 0.0005, '0.50 mm', 'm', ['\\(a = \\frac{5\\times 10^{-7}\\times 1.5}{1.5\\times 10^{-3}} = 5.00\\times 10^{-4}\\ \\text{m}\\)']),
    v('\\Delta y=\\frac{\\lambda D}{a}', '變式 4/4 · 比例變化', 'If screen distance \\(D\\) doubles and slit separation \\(a\\) halves, what factor multiplies \\(\\Delta y\\)?', 4, '4', '', ['\\(\\Delta y \\propto \\frac{D}{a} \\Rightarrow \\frac{2}{0.5} = 4\\)']),
  ]);
  PBACalc.register('3C', '3C-calc-2', [
    v('d\\sin\\theta=n\\lambda', '變式 1/4 · 求一級繞射角 θ', 'Grating spacing \\(d=2.0\\ \\mu\\text{m}\\), light \\(\\lambda=500\\ \\text{nm}\\). Find 1st-order angle \\(\\theta\\).', 14.48, '14.5°', '°', ['\\(\\sin\\theta = \\frac{500\\times 10^{-9}}{2.0\\times 10^{-6}} = 0.25 \\Rightarrow 14.5^\\circ\\)']),
    v('d\\sin\\theta=n\\lambda', '變式 2/4 · 求二級繞射角', 'Light \\(\\lambda=600\\ \\text{nm}\\) strikes a grating with \\(d=2.4\\ \\mu\\text{m}\\). Find 2nd-order angle \\(\\theta\\).', 30, '30.0°', '°', ['\\(\\sin\\theta = \\frac{1200\\times 10^{-9}}{2.4\\times 10^{-6}} = 0.50 \\Rightarrow 30.0^\\circ\\)']),
    v('d\\sin\\theta=n\\lambda', '變式 3/4 · 光柵刻線間距 d', 'A grating has 500 lines per mm. Find \\(d\\) in metres.', 2e-6, '2.00 μm', 'm', ['\\(d = \\frac{10^{-3}}{500} = 2.00\\times 10^{-6}\\ \\text{m}\\)']),
    v('d\\sin\\theta=n\\lambda', '變式 4/4 · 最高級數 n_max', 'With \\(\\lambda=500\\ \\text{nm}\\) and \\(d=1.5\\ \\mu\\text{m}\\), find highest integer order visible.', 3, '3', '', ['\\(n_{\\max} = \\lfloor d/\\lambda \\rfloor = 3\\)']),
  ]);

  /* 3D Rayleigh — 2 formulas × 4 variations */
  PBACalc.register('3D', '3D-calc-1', [
    v('d=\\frac{vt}{2}', '變式 1/4 · 求懸崖距離 d', 'A hiker hears an echo 1.6 s after clapping (\\(v=340\\ \\text{m s}^{-1}\\)). Find \\(d\\).', 272, '272 m', 'm', ['\\(d = \\frac{340\\times 1.6}{2} = 272\\ \\text{m}\\)']),
    v('d=\\frac{vt}{2}', '變式 2/4 · 求水深 d', 'A sonar ping returns from the seabed in 0.80 s (\\(v=1500\\ \\text{m s}^{-1}\\)). Find depth.', 600, '600 m', 'm', ['\\(d = \\frac{1500\\times 0.80}{2} = 600\\ \\text{m}\\)']),
    v('d=\\frac{vt}{2}', '變式 3/4 · 求聲速 v', 'An echo from a canyon wall 425 m away returns in 2.5 s. Find \\(v\\).', 340, '340 m s⁻¹', 'm s⁻¹', ['\\(v = \\frac{2\\times 425}{2.5} = 340\\ \\text{m s}^{-1}\\)']),
    v('d=\\frac{vt}{2}', '變式 4/4 · 求回聲時間 t', 'A bat detects an insect 3.4 m away (\\(v=340\\ \\text{m s}^{-1}\\)). Find echo return time.', 0.02, '0.020 s', 's', ['\\(t = \\frac{2\\times 3.4}{340} = 0.020\\ \\text{s}\\)']),
  ]);
  PBACalc.register('3D', '3D-calc-2', [
    v('v=f\\lambda', '變式 1/4 · 求波長 λ', 'A 512 Hz tuning fork sounds in air (\\(v=340\\ \\text{m s}^{-1}\\)). Find \\(\\lambda\\).', 0.664, '0.664 m', 'm', ['\\(\\lambda = \\frac{340}{512} \\approx 0.664\\ \\text{m}\\)']),
    v('v=f\\lambda', '變式 2/4 · 超聲波波長', 'Ultrasound in tissue has \\(f=2.0\\ \\text{MHz}\\) and \\(v=1540\\ \\text{m s}^{-1}\\). Find \\(\\lambda\\).', 0.00077, '0.770 mm', 'm', ['\\(\\lambda = \\frac{1540}{2.0\\times 10^6} = 7.70\\times 10^{-4}\\ \\text{m}\\)']),
    v('v=f\\lambda', '變式 3/4 · 求聲速 v', 'Middle C has \\(f=256\\ \\text{Hz}\\) and \\(\\lambda=1.33\\ \\text{m}\\). Estimate \\(v\\).', 340.48, '340 m s⁻¹', 'm s⁻¹', ['\\(v = 256\\times 1.33 \\approx 340\\ \\text{m s}^{-1}\\)']),
    v('v=f\\lambda', '變式 4/4 · 音高比例', 'A note one octave higher has double the frequency in the same air. What factor multiplies \\(\\lambda\\)?', 0.5, '0.50 (1/2)', '', ['\\(\\lambda \\propto \\frac{1}{f} \\Rightarrow 0.50\\)']),
  ]);

  /* 3E Hertz — 1 formula × 4 variations */
  PBACalc.register('3E', '3E-calc-1', [
    v('c=f\\lambda', '變式 1/4 · 無線電波長', 'An FM station broadcasts at 100 MHz. Find its wavelength (\\(c=3.0\\times 10^8\\)).', 3, '3.00 m', 'm', ['\\(\\lambda = \\frac{3.0\\times 10^8}{1.0\\times 10^8} = 3.00\\ \\text{m}\\)']),
    v('c=f\\lambda', '變式 2/4 · 可見光頻率', 'Green light in vacuum has \\(\\lambda=500\\ \\text{nm}\\). Find frequency \\(f\\).', 6e14, '6.00 × 10¹⁴ Hz', 'Hz', ['\\(f = \\frac{3.0\\times 10^8}{5.0\\times 10^{-7}} = 6.00\\times 10^{14}\\ \\text{Hz}\\)']),
    v('c=f\\lambda', '變式 3/4 · Wi-Fi 波長', 'Wi-Fi operates at 5.0 GHz in air. Find its wavelength.', 0.06, '0.060 m', 'm', ['\\(\\lambda = \\frac{3.0\\times 10^8}{5.0\\times 10^9} = 0.060\\ \\text{m}\\)']),
    v('c=f\\lambda', '變式 4/4 · 比例變化', 'If an EM wave’s frequency quadruples in vacuum, what factor multiplies its wavelength?', 0.25, '0.25 (1/4)', '', ['\\(\\lambda \\propto \\frac{1}{f} \\Rightarrow 0.25\\)']),
  ]);
})();