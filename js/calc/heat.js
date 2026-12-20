'use strict';
(function () {
  if (typeof PBACalc === 'undefined') return;
  const v = (f, label, stem, ans, disp, unit, steps) => ({
    formula: f, vLabel: label, q: stem, answer: ans, answer_display: disp, unit, tol: 0.02, steps
  });

  /* 1A — 2 formulas × 4 variations */
  PBACalc.register('1A', '1A-calc-1', [
    v('T(\\text{K})=T(^\\circ\\text{C})+273', '變式 1/4 · 正向換算', 'Liquid nitrogen boils at \\(-196\\ ^\\circ\\text{C}\\). Find its temperature in kelvin.', 77, '77 K', 'K', ['\\(T(\\text{K}) = -196 + 273 = 77\\ \\text{K}\\)']),
    v('T(\\text{K})=T(^\\circ\\text{C})+273', '變式 2/4 · 反向換算', 'A laboratory oven runs at \\(450\\ \\text{K}\\). Find its temperature in \\(^\\circ\\text{C}\\).', 177, '177 °C', '°C', ['\\(T(^\\circ\\text{C}) = 450 - 273 = 177\\ ^\\circ\\text{C}\\)']),
    v('T(\\text{K})=T(^\\circ\\text{C})+273', '變式 3/4 · 負溫換算', 'Dry ice sublimates at \\(195\\ \\text{K}\\). Find its temperature in \\(^\\circ\\text{C}\\).', -78, '-78 °C', '°C', ['\\(T(^\\circ\\text{C}) = 195 - 273 = -78\\ ^\\circ\\text{C}\\)']),
    v('T(\\text{K})=T(^\\circ\\text{C})+273', '變式 4/4 · 溫差比較', 'Water warms from \\(20\\ ^\\circ\\text{C}\\) to \\(80\\ ^\\circ\\text{C}\\). Find the temperature rise in kelvin.', 60, '60 K', 'K', ['\\(\\Delta T(\\text{K}) = \\Delta T(^\\circ\\text{C}) = 80 - 20 = 60\\ \\text{K}\\)']),
  ]);

  PBACalc.register('1A', '1A-calc-2', [
    v('\\frac{x-x_L}{x_U-x_L}=\\frac{T-T_L}{T_U-T_L}', '變式 1/4 · 求溫度 T', 'An alcohol column is 4.0 cm at \\(0\\ ^\\circ\\text{C}\\) and 24.0 cm at \\(100\\ ^\\circ\\text{C}\\). In iced tea it reads 7.0 cm. Find \\(T\\).', 15, '15.0 °C', '°C', ['\\(T = 100\\times\\frac{7.0-4.0}{24.0-4.0} = 15.0\\ ^\\circ\\text{C}\\)']),
    v('\\frac{x-x_L}{x_U-x_L}=\\frac{T-T_L}{T_U-T_L}', '變式 2/4 · 求讀數 x', 'A mercury thread is 2.5 cm at \\(0\\ ^\\circ\\text{C}\\) and 22.5 cm at \\(100\\ ^\\circ\\text{C}\\). Find its length at \\(60\\ ^\\circ\\text{C}\\).', 14.5, '14.5 cm', 'cm', ['\\(x = 2.5 + 20\\times\\frac{60}{100} = 14.5\\ \\text{cm}\\)']),
    v('\\frac{x-x_L}{x_U-x_L}=\\frac{T-T_L}{T_U-T_L}', '變式 3/4 · 求上限 x_U', 'A thermometer reads 3.0 cm at \\(0\\ ^\\circ\\text{C}\\) and 12.0 cm at \\(75\\ ^\\circ\\text{C}\\). Find its reading at \\(100\\ ^\\circ\\text{C}\\).', 15, '15.0 cm', 'cm', ['\\(x_U = 3.0 + (12.0-3.0)\\times\\frac{100}{75} = 15.0\\ \\text{cm}\\)']),
    v('\\frac{x-x_L}{x_U-x_L}=\\frac{T-T_L}{T_U-T_L}', '變式 4/4 · 比例靈敏度', 'A gas thermometer spans 30 kPa from \\(0\\ ^\\circ\\text{C}\\) to \\(100\\ ^\\circ\\text{C}\\) (80 to 110 kPa). Find its reading at \\(40\\ ^\\circ\\text{C}\\).', 92, '92.0 kPa', 'kPa', ['\\(p = 80 + 30\\times 0.40 = 92.0\\ \\text{kPa}\\)']),
  ]);

  /* 1E — 1 formula × 4 variations */
  PBACalc.register('1E', '1E-calc-1', [
    v('Q=ml', '變式 1/4 · 求潛熱 Q', 'How much heat melts 0.25 kg of ice at \\(0\\ ^\\circ\\text{C}\\)? (\\(l_f = 3.34\\times 10^5\\ \\text{J kg}^{-1}\\))', 83500, '83.5 kJ', 'J', ['\\(Q = 0.25\\times 3.34\\times 10^5 = 83\\,500\\ \\text{J}\\)']),
    v('Q=ml', '變式 2/4 · 求質量 m', 'A heater supplies 90.4 kJ to boil water at \\(100\\ ^\\circ\\text{C}\\). Find the mass boiled away. (\\(l_v = 2.26\\times 10^6\\ \\text{J kg}^{-1}\\))', 0.04, '0.040 kg', 'kg', ['\\(m = \\frac{90\\,400}{2.26\\times 10^6} = 0.040\\ \\text{kg}\\)']),
    v('Q=ml', '變式 3/4 · 求比潛熱 l', 'Melting 0.15 kg of solid wax absorbs 30 kJ at its melting point. Find its specific latent heat \\(l_f\\).', 200000, '2.00 × 10⁵ J kg⁻¹', 'J kg⁻¹', ['\\(l_f = \\frac{30\\,000}{0.15} = 2.00\\times 10^5\\ \\text{J kg}^{-1}\\)']),
    v('Q=ml', '變式 4/4 · 比例變化', 'If the mass of steam condensing doubles, what factor multiplies the energy released?', 2, '2', '', ['\\(Q = ml \\propto m \\Rightarrow \\text{factor } = 2\\)']),
  ]);

  /* 1B — 4 formulas × 4 variations */
  PBACalc.register('1B', '1B-calc-1', [
    v('P=\\frac{E}{t}', '變式 1/4 · 求功率 P', 'An electric hob delivers 90 kJ of heat in 60 s. Find its heating power.', 1500, '1.50 kW', 'W', ['\\(P = \\frac{90\\,000}{60} = 1500\\ \\text{W}\\)']),
    v('P=\\frac{E}{t}', '變式 2/4 · 求能量 E', 'A 500 W heater runs for 120 s. Find the heat energy supplied.', 60000, '60.0 kJ', 'J', ['\\(E = Pt = 500\\times 120 = 60\\,000\\ \\text{J}\\)']),
    v('P=\\frac{E}{t}', '變式 3/4 · 求時間 t', 'How long does a 2.0 kW kettle take to deliver 100 kJ?', 50, '50.0 s', 's', ['\\(t = \\frac{100\\,000}{2000} = 50.0\\ \\text{s}\\)']),
    v('P=\\frac{E}{t}', '變式 4/4 · 比例變化', 'If heater power doubles to transfer the same energy, by what factor is heating time multiplied?', 0.5, '0.50 (1/2)', '', ['\\(t = \\frac{E}{P} \\propto \\frac{1}{P} \\Rightarrow 0.50\\)']),
  ]);

  PBACalc.register('1B', '1B-calc-2', [
    v('Q=C\\Delta T', '變式 1/4 · 求熱量 Q', 'A frying pan has heat capacity \\(650\\ \\text{J}\\ ^\\circ\\text{C}^{-1}\\). Find the heat to warm it from \\(25\\ ^\\circ\\text{C}\\) to \\(125\\ ^\\circ\\text{C}\\).', 65000, '65.0 kJ', 'J', ['\\(Q = 650\\times 100 = 65\\,000\\ \\text{J}\\)']),
    v('Q=C\\Delta T', '變式 2/4 · 求熱容量 C', 'A metal pot absorbs 18 kJ when rising by \\(25\\ ^\\circ\\text{C}\\). Find its heat capacity \\(C\\).', 720, '720 J °C⁻¹', 'J °C⁻¹', ['\\(C = \\frac{18\\,000}{25} = 720\\ \\text{J}\\ ^\\circ\\text{C}^{-1}\\)']),
    v('Q=C\\Delta T', '變式 3/4 · 求溫升 ΔT', 'A block with \\(C=500\\ \\text{J}\\ ^\\circ\\text{C}^{-1}\\) absorbs 15 kJ. Find its temperature rise.', 30, '30.0 °C', '°C', ['\\(\\Delta T = \\frac{15\\,000}{500} = 30.0\\ ^\\circ\\text{C}\\)']),
    v('Q=C\\Delta T', '變式 4/4 · 比例變化', 'Two pans share the same \\(Q\\). If Pan B has twice the heat capacity of Pan A, what factor multiplies Pan B’s \\(\\Delta T\\)?', 0.5, '0.50 (1/2)', '', ['\\(\\Delta T = \\frac{Q}{C} \\propto \\frac{1}{C} \\Rightarrow 0.50\\)']),
  ]);

  PBACalc.register('1B', '1B-calc-3', [
    v('Q=mc\\Delta T', '變式 1/4 · 求熱量 Q', 'Heat 0.40 kg of water from \\(20\\ ^\\circ\\text{C}\\) to \\(45\\ ^\\circ\\text{C}\\). Find \\(Q\\). (\\(c=4200\\ \\text{J kg}^{-1}\\ ^\\circ\\text{C}^{-1}\\))', 42000, '42.0 kJ', 'J', ['\\(Q = 0.40\\times 4200\\times 25 = 42\\,000\\ \\text{J}\\)']),
    v('Q=mc\\Delta T', '變式 2/4 · 求質量 m', 'A water sample absorbs 84 kJ to warm by \\(40\\ ^\\circ\\text{C}\\). Find its mass. (\\(c=4200\\))', 0.5, '0.50 kg', 'kg', ['\\(m = \\frac{84\\,000}{4200\\times 40} = 0.50\\ \\text{kg}\\)']),
    v('Q=mc\\Delta T', '變式 3/4 · 求比熱容 c', 'A 1.5 kg copper block cools from \\(90\\ ^\\circ\\text{C}\\) to \\(30\\ ^\\circ\\text{C}\\), releasing 35.1 kJ. Find \\(c\\).', 390, '390 J kg⁻¹ °C⁻¹', 'J kg⁻¹ °C⁻¹', ['\\(c = \\frac{35\\,100}{1.5\\times 60} = 390\\ \\text{J kg}^{-1}\\ ^\\circ\\text{C}^{-1}\\)']),
    v('Q=mc\\Delta T', '變式 4/4 · 比例變化', 'If mass doubles and \\(\\Delta T\\) triples for the same liquid, by what factor does \\(Q\\) increase?', 6, '6', '', ['\\(Q \\propto m\\Delta T \\Rightarrow 2\\times 3 = 6\\)']),
  ]);

  PBACalc.register('1B', '1B-calc-4', [
    v('m_1c_1\\Delta T_1=m_2c_2\\Delta T_2', '變式 1/4 · 同液混合求 T', 'Mix 0.20 kg of water at \\(80\\ ^\\circ\\text{C}\\) with 0.30 kg of water at \\(20\\ ^\\circ\\text{C}\\). Find the final temperature.', 44, '44.0 °C', '°C', ['\\(0.2(80-T)=0.3(T-20) \\Rightarrow T = 44.0\\ ^\\circ\\text{C}\\)']),
    v('m_1c_1\\Delta T_1=m_2c_2\\Delta T_2', '變式 2/4 · 求未知質量 m', 'Hot water at \\(70\\ ^\\circ\\text{C}\\) is mixed with 0.40 kg of water at \\(20\\ ^\\circ\\text{C}\\), reaching \\(40\\ ^\\circ\\text{C}\\). Find the hot water mass.', 0.2667, '0.267 kg', 'kg', ['\\(m(30) = 0.40(20) \\Rightarrow m \\approx 0.267\\ \\text{kg}\\)']),
    v('m_1c_1\\Delta T_1=m_2c_2\\Delta T_2', '變式 3/4 · 求未知比熱容 c', 'A 0.50 kg metal block at \\(100\\ ^\\circ\\text{C}\\) enters 0.20 kg of water at \\(20\\ ^\\circ\\text{C}\\) (\\(c_w=4200\\)), settling at \\(28\\ ^\\circ\\text{C}\\). Find \\(c\\).', 186.7, '187 J kg⁻¹ °C⁻¹', 'J kg⁻¹ °C⁻¹', ['\\(0.50\\,c(72) = 0.20(4200)(8) \\Rightarrow c \\approx 187\\)']),
    v('m_1c_1\\Delta T_1=m_2c_2\\Delta T_2', '變式 4/4 · 比例平衡', 'Equal masses of water at \\(20\\ ^\\circ\\text{C}\\) and \\(80\\ ^\\circ\\text{C}\\) mix with no heat loss. Find the final temperature.', 50, '50.0 °C', '°C', ['\\(T = \\frac{20+80}{2} = 50.0\\ ^\\circ\\text{C}\\)']),
  ]);

  /* 1C — 2 formulas × 4 variations */
  PBACalc.register('1C', '1C-calc-1', [
    v('\\frac{p_1V_1}{T_1}=\\frac{p_2V_2}{T_2}', '變式 1/4 · 求壓強 p₂', 'Gas occupies \\(4.0\\ \\text{m}^3\\) at 100 kPa and 300 K. Compressed to \\(2.0\\ \\text{m}^3\\) at 450 K, find \\(p_2\\).', 300, '300 kPa', 'kPa', ['\\(p_2 = 100\\times\\frac{4.0}{2.0}\\times\\frac{450}{300} = 300\\ \\text{kPa}\\)']),
    v('\\frac{p_1V_1}{T_1}=\\frac{p_2V_2}{T_2}', '變式 2/4 · 求體積 V₂', 'A bubble of \\(1.5\\ \\text{cm}^3\\) rises at constant temperature from 300 kPa to 100 kPa. Find \\(V_2\\).', 4.5, '4.50 cm³', 'cm³', ['\\(V_2 = \\frac{300\\times 1.5}{100} = 4.50\\ \\text{cm}^3\\)']),
    v('\\frac{p_1V_1}{T_1}=\\frac{p_2V_2}{T_2}', '變式 3/4 · 求溫度 T₂', 'At fixed volume, gas rises from 200 kPa at 300 K to 250 kPa. Find \\(T_2\\) in kelvin.', 375, '375 K', 'K', ['\\(T_2 = 300\\times\\frac{250}{200} = 375\\ \\text{K}\\)']),
    v('\\frac{p_1V_1}{T_1}=\\frac{p_2V_2}{T_2}', '變式 4/4 · 比例變化', 'If kelvin temperature doubles and volume doubles, by what factor is gas pressure multiplied?', 1, '1', '', ['\\(p \\propto \\frac{T}{V} \\Rightarrow \\frac{2}{2} = 1\\)']),
  ]);

  PBACalc.register('1C', '1C-calc-2', [
    v('pV=nRT', '變式 1/4 · 求壓強 p', 'Find the pressure of 2.0 mol of ideal gas in \\(0.050\\ \\text{m}^3\\) at 300 K. (\\(R=8.31\\))', 99720, '99.7 kPa', 'Pa', ['\\(p = \\frac{2.0\\times 8.31\\times 300}{0.050} = 99\\,720\\ \\text{Pa}\\)']),
    v('pV=nRT', '變式 2/4 · 求體積 V', 'What volume does 1.0 mol of ideal gas occupy at 100 kPa and 273 K? (\\(R=8.31\\))', 0.02269, '0.0227 m³', 'm³', ['\\(V = \\frac{8.31\\times 273}{100\\,000} \\approx 0.0227\\ \\text{m}^3\\)']),
    v('pV=nRT', '變式 3/4 · 求摩爾數 n', 'How many moles of ideal gas fill \\(0.025\\ \\text{m}^3\\) at 200 kPa and 300 K? (\\(R=8.31\\))', 2.006, '2.01 mol', 'mol', ['\\(n = \\frac{200\\,000\\times 0.025}{8.31\\times 300} \\approx 2.01\\ \\text{mol}\\)']),
    v('pV=nRT', '變式 4/4 · 比例變化', 'In a rigid tank at constant temperature, if mole number \\(n\\) triples, what factor multiplies \\(p\\)?', 3, '3', '', ['\\(p = \\frac{nRT}{V} \\propto n \\Rightarrow 3\\)']),
  ]);

  /* 1D — 3 formulas × 4 variations */
  PBACalc.register('1D', '1D-calc-1', [
    v('p=\\frac{1}{3}\\rho\\overline{c^2}', '變式 1/4 · 求壓強 p', 'A gas of density \\(1.2\\ \\text{kg m}^{-3}\\) has \\(\\overline{c^2}=2.5\\times 10^5\\ \\text{m}^2\\text{ s}^{-2}\\). Find \\(p\\).', 100000, '100 kPa', 'Pa', ['\\(p = \\frac{1}{3}(1.2)(2.5\\times 10^5) = 1.00\\times 10^5\\ \\text{Pa}\\)']),
    v('p=\\frac{1}{3}\\rho\\overline{c^2}', '變式 2/4 · 求密度 ρ', 'A gas at 100 kPa has \\(\\overline{c^2}=2.0\\times 10^5\\ \\text{m}^2\\text{ s}^{-2}\\). Find its density \\(\\rho\\).', 1.5, '1.50 kg m⁻³', 'kg m⁻³', ['\\(\\rho = \\frac{3p}{\\overline{c^2}} = \\frac{300\\,000}{200\\,000} = 1.50\\ \\text{kg m}^{-3}\\)']),
    v('p=\\frac{1}{3}\\rho\\overline{c^2}', '變式 3/4 · 求均方速 c̄²', 'A gas at 120 kPa has density \\(1.8\\ \\text{kg m}^{-3}\\). Find \\(\\overline{c^2}\\).', 200000, '2.00 × 10⁵ m² s⁻²', 'm² s⁻²', ['\\(\\overline{c^2} = \\frac{3\\times 120\\,000}{1.8} = 2.00\\times 10^5\\)']),
    v('p=\\frac{1}{3}\\rho\\overline{c^2}', '變式 4/4 · 比例變化', 'At fixed density, if r.m.s. speed doubles, by what factor does gas pressure increase?', 4, '4', '', ['\\(p \\propto \\overline{c^2} = c_{\\text{rms}}^2 \\Rightarrow 2^2 = 4\\)']),
  ]);

  PBACalc.register('1D', '1D-calc-2', [
    v('E_K=\\frac{3}{2}kT', '變式 1/4 · 求分子動能 E_K', 'Find average molecular kinetic energy at 300 K. (\\(k=1.38\\times 10^{-23}\\ \\text{J K}^{-1}\\))', 6.21e-21, '6.21 × 10⁻²¹ J', 'J', ['\\(E_K = 1.5\\times 1.38\\times 10^{-23}\\times 300 = 6.21\\times 10^{-21}\\ \\text{J}\\)']),
    v('E_K=\\frac{3}{2}kT', '變式 2/4 · 求溫度 T', 'At what kelvin temperature is average molecular \\(E_K = 8.28\\times 10^{-21}\\ \\text{J}\\)?', 400, '400 K', 'K', ['\\(T = \\frac{2\\times 8.28\\times 10^{-21}}{3\\times 1.38\\times 10^{-23}} = 400\\ \\text{K}\\)']),
    v('E_K=\\frac{3}{2}kT', '變式 3/4 · 總內能 U', 'Find the internal energy of 2.0 mol of monatomic ideal gas at 300 K. (\\(R=8.31\\))', 7479, '7.48 kJ', 'J', ['\\(U = \\frac{3}{2}(2.0)(8.31)(300) = 7479\\ \\text{J}\\)']),
    v('E_K=\\frac{3}{2}kT', '變式 4/4 · 比例變化', 'A gas warms from 200 K to 500 K. By what factor does average molecular kinetic energy increase?', 2.5, '2.50', '', ['\\(E_K \\propto T \\Rightarrow \\frac{500}{200} = 2.50\\)']),
  ]);

  PBACalc.register('1D', '1D-calc-3', [
    v('c_{\\text{rms}}=\\sqrt{\\frac{3RT}{M}}', '變式 1/4 · 求 c_rms', 'Find \\(c_{\\text{rms}}\\) of oxygen (\\(M=0.032\\ \\text{kg mol}^{-1}\\)) at 300 K. (\\(R=8.31\\))', 483.4, '483 m s⁻¹', 'm s⁻¹', ['\\(c_{\\text{rms}} = \\sqrt{\\frac{3\\times 8.31\\times 300}{0.032}} \\approx 483\\ \\text{m s}^{-1}\\)']),
    v('c_{\\text{rms}}=\\sqrt{\\frac{3RT}{M}}', '變式 2/4 · 求溫度 T', 'At what kelvin temperature is \\(c_{\\text{rms}}=500\\ \\text{m s}^{-1}\\) for a gas with \\(M=0.030\\ \\text{kg mol}^{-1}\\)? (\\(R=8.31\\))', 300.8, '301 K', 'K', ['\\(T = \\frac{M c^2}{3R} = \\frac{0.030\\times 250\\,000}{3\\times 8.31} \\approx 301\\ \\text{K}\\)']),
    v('c_{\\text{rms}}=\\sqrt{\\frac{3RT}{M}}', '變式 3/4 · 輕氣體比較', 'Find \\(c_{\\text{rms}}\\) of helium (\\(M=0.0040\\ \\text{kg mol}^{-1}\\)) at 300 K. (\\(R=8.31\\))', 1367, '1.37 × 10³ m s⁻¹', 'm s⁻¹', ['\\(c_{\\text{rms}} = \\sqrt{\\frac{3\\times 8.31\\times 300}{0.0040}} \\approx 1367\\ \\text{m s}^{-1}\\)']),
    v('c_{\\text{rms}}=\\sqrt{\\frac{3RT}{M}}', '變式 4/4 · 比例變化', 'If kelvin temperature quadruples at fixed \\(M\\), by what factor does \\(c_{\\text{rms}}\\) increase?', 2, '2', '', ['\\(c_{\\text{rms}} \\propto \\sqrt{T} \\Rightarrow \\sqrt{4} = 2\\)']),
  ]);
})();