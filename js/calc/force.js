'use strict';
(function () {
  if (typeof PBACalc === 'undefined') return;
  const v = (f, label, stem, ans, disp, unit, steps) => ({
    formula: f, vLabel: label, q: stem, answer: ans, answer_display: disp, unit, tol: 0.02, steps
  });

  /* 2A Galileo — 3 formulas × 4 variations */
  PBACalc.register('2A', '2A-calc-1', [
    v('v=u+at', '變式 1/4 · 求末速 v', 'An MTR train starts from rest with \\(a=1.2\\ \\text{m s}^{-2}\\) for 15 s. Find \\(v\\).', 18, '18.0 m s⁻¹', 'm s⁻¹', ['\\(v = 0 + 1.2\\times 15 = 18.0\\ \\text{m s}^{-1}\\)']),
    v('v=u+at', '變式 2/4 · 求加速度 a', 'A scooter slows from \\(14\\ \\text{m s}^{-1}\\) to \\(6\\ \\text{m s}^{-1}\\) in 4.0 s. Find the deceleration magnitude.', 2, '2.00 m s⁻²', 'm s⁻²', ['\\(|a| = \\frac{14-6}{4.0} = 2.00\\ \\text{m s}^{-2}\\)']),
    v('v=u+at', '變式 3/4 · 求時間 t', 'A stone falls from rest (\\(g=9.81\\ \\text{m s}^{-2}\\)) and reaches \\(29.43\\ \\text{m s}^{-1}\\). Find \\(t\\).', 3, '3.00 s', 's', ['\\(t = \\frac{29.43}{9.81} = 3.00\\ \\text{s}\\)']),
    v('v=u+at', '變式 4/4 · 比例變化', 'Starting from rest at fixed \\(a\\), if acceleration time triples, what factor multiplies \\(v\\)?', 3, '3', '', ['\\(v = at \\propto t \\Rightarrow 3\\)']),
  ]);
  PBACalc.register('2A', '2A-calc-2', [
    v('s=ut+\\frac{1}{2}at^2', '變式 1/4 · 求位移 s', 'A marble rolls from rest with \\(a=2.0\\ \\text{m s}^{-2}\\) for 4.0 s. Find \\(s\\).', 16, '16.0 m', 'm', ['\\(s = \\frac{1}{2}(2.0)(4.0^2) = 16.0\\ \\text{m}\\)']),
    v('s=ut+\\frac{1}{2}at^2', '變式 2/4 · 求時間 t', 'A coin drops from rest by 19.62 m (\\(g=9.81\\)). Find the fall time.', 2, '2.00 s', 's', ['\\(t = \\sqrt{\\frac{2\\times 19.62}{9.81}} = 2.00\\ \\text{s}\\)']),
    v('s=ut+\\frac{1}{2}at^2', '變式 3/4 · 求加速度 a', 'A cart starts from rest and covers 45 m in 3.0 s. Find \\(a\\).', 10, '10.0 m s⁻²', 'm s⁻²', ['\\(a = \\frac{2s}{t^2} = \\frac{90}{9.0} = 10.0\\ \\text{m s}^{-2}\\)']),
    v('s=ut+\\frac{1}{2}at^2', '變式 4/4 · 比例變化', 'From rest at fixed \\(a\\), if travel time doubles, by what factor does displacement increase?', 4, '4', '', ['\\(s = \\frac{1}{2}at^2 \\propto t^2 \\Rightarrow 4\\)']),
  ]);
  PBACalc.register('2A', '2A-calc-3', [
    v('v^2=u^2+2as', '變式 1/4 · 求煞車距離 s', 'A cyclist at \\(10\\ \\text{m s}^{-1}\\) brakes at \\(-2.5\\ \\text{m s}^{-2}\\) to rest. Find \\(s\\).', 20, '20.0 m', 'm', ['\\(s = \\frac{10^2}{2\\times 2.5} = 20.0\\ \\text{m}\\)']),
    v('v^2=u^2+2as', '變式 2/4 · 求最大高度 s', 'A ball thrown upward at \\(20\\ \\text{m s}^{-1}\\) reaches peak height (\\(g=10\\)). Find \\(h\\).', 20, '20.0 m', 'm', ['\\(h = \\frac{400}{20} = 20.0\\ \\text{m}\\)']),
    v('v^2=u^2+2as', '變式 3/4 · 求末速 v', 'A sled starts from rest with \\(a=3.0\\ \\text{m s}^{-2}\\) over 24 m. Find \\(v\\).', 12, '12.0 m s⁻¹', 'm s⁻¹', ['\\(v = \\sqrt{2\\times 3.0\\times 24} = 12.0\\ \\text{m s}^{-1}\\)']),
    v('v^2=u^2+2as', '變式 4/4 · 比例變化', 'If initial speed doubles at the same braking deceleration, what factor multiplies stopping distance?', 4, '4', '', ['\\(s = \\frac{u^2}{2a} \\propto u^2 \\Rightarrow 4\\)']),
  ]);

  /* 2B Newton 1st — 2 formulas × 4 variations */
  PBACalc.register('2B', '2B-calc-1', [
    v('F_{\\text{net}}=ma', '變式 1/4 · 求淨力 F', 'A 1200 kg car accelerates at \\(2.5\\ \\text{m s}^{-2}\\). Find the net force.', 3000, '3.00 kN', 'N', ['\\(F_{\\text{net}} = 1200\\times 2.5 = 3000\\ \\text{N}\\)']),
    v('F_{\\text{net}}=ma', '變式 2/4 · 求質量 m', 'A net force of 14 N gives a trolley \\(a=3.5\\ \\text{m s}^{-2}\\). Find \\(m\\).', 4, '4.00 kg', 'kg', ['\\(m = \\frac{14}{3.5} = 4.00\\ \\text{kg}\\)']),
    v('F_{\\text{net}}=ma', '變式 3/4 · 求加速度 a', 'A 2.0 kg box is pushed with 12 N against 4.0 N friction. Find \\(a\\).', 4, '4.00 m s⁻²', 'm s⁻²', ['\\(a = \\frac{12-4}{2.0} = 4.00\\ \\text{m s}^{-2}\\)']),
    v('F_{\\text{net}}=ma', '變式 4/4 · 比例變化', 'If mass doubles and acceleration halves, what factor multiplies \\(F_{\\text{net}}\\)?', 1, '1', '', ['\\(F = ma \\Rightarrow 2\\times 0.5 = 1\\)']),
  ]);
  PBACalc.register('2B', '2B-calc-2', [
    v('W=mg', '變式 1/4 · 求重量 W', 'Find the weight of a 65 kg student on Earth (\\(g=9.81\\ \\text{m s}^{-2}\\)).', 637.65, '638 N', 'N', ['\\(W = 65\\times 9.81 = 638\\ \\text{N}\\)']),
    v('W=mg', '變式 2/4 · 求質量 m', 'A rock weighs 490.5 N on Earth (\\(g=9.81\\)). Find its mass.', 50, '50.0 kg', 'kg', ['\\(m = \\frac{490.5}{9.81} = 50.0\\ \\text{kg}\\)']),
    v('W=mg', '變式 3/4 · 求重力場強度 g', 'A 10 kg toolbox weighs 16 N on the Moon. Find lunar \\(g\\).', 1.6, '1.60 N kg⁻¹', 'N kg⁻¹', ['\\(g = \\frac{16}{10} = 1.60\\ \\text{N kg}^{-1}\\)']),
    v('W=mg', '變式 4/4 · 比例變化', 'Moving an object from Earth to a planet with \\(g\' = 0.4g\\) multiplies its weight by what factor?', 0.4, '0.40', '', ['\\(W = mg \\propto g \\Rightarrow 0.40\\)']),
  ]);

  /* 2E Archimedes — 2 formulas × 4 variations */
  PBACalc.register('2E', '2E-calc-1', [
    v('\\tau=Fd\\sin\\theta', '變式 1/4 · 求力矩 τ', 'A mechanic applies 40 N perpendicularly on a 0.25 m spanner. Find \\(\\tau\\).', 10, '10.0 N m', 'N m', ['\\(\\tau = 40\\times 0.25 = 10.0\\ \\text{N m}\\)']),
    v('\\tau=Fd\\sin\\theta', '變式 2/4 · 斜向力矩', 'A 50 N force pulls a 0.60 m lever at \\(30^\\circ\\) to the lever. Find \\(\\tau\\).', 15, '15.0 N m', 'N m', ['\\(\\tau = 50\\times 0.60\\sin 30^\\circ = 15.0\\ \\text{N m}\\)']),
    v('\\tau=Fd\\sin\\theta', '變式 3/4 · 求最小施力 F', 'To get 18 N m using a 0.30 m wrench, find the minimum perpendicular force.', 60, '60.0 N', 'N', ['\\(F = \\frac{18}{0.30} = 60.0\\ \\text{N}\\)']),
    v('\\tau=Fd\\sin\\theta', '變式 4/4 · 比例變化', 'If both force and lever arm double perpendicularly, by what factor does moment increase?', 4, '4', '', ['\\(\\tau = Fd \\Rightarrow 2\\times 2 = 4\\)']),
  ]);
  PBACalc.register('2E', '2E-calc-2', [
    v('\\Sigma\\tau_{\\text{cw}}=\\Sigma\\tau_{\\text{ccw}}', '變式 1/4 · 求平衡距離 d', 'A 300 N child sits 2.0 m from a seesaw pivot. How far must a 400 N child sit to balance?', 1.5, '1.50 m', 'm', ['\\(d = \\frac{300\\times 2.0}{400} = 1.50\\ \\text{m}\\)']),
    v('\\Sigma\\tau_{\\text{cw}}=\\Sigma\\tau_{\\text{ccw}}', '變式 2/4 · 求平衡力 F', 'A 10 N weight hangs 0.30 m left of a pivot. What force at 0.20 m right balances it?', 15, '15.0 N', 'N', ['\\(F = \\frac{10\\times 0.30}{0.20} = 15.0\\ \\text{N}\\)']),
    v('\\Sigma\\tau_{\\text{cw}}=\\Sigma\\tau_{\\text{ccw}}', '變式 3/4 · 支點反作用力', 'A 4.0 m light beam pivots 1.0 m from its left end, holding 60 N on the left. What force at the right end balances it?', 20, '20.0 N', 'N', ['\\(F(3.0) = 60(1.0) \\Rightarrow F = 20.0\\ \\text{N}\\)']),
    v('\\Sigma\\tau_{\\text{cw}}=\\Sigma\\tau_{\\text{ccw}}', '變式 4/4 · 均勻槓桿比例', 'A uniform plank weighs 200 N and rests symmetrically on two end supports. Find the force on each support.', 100, '100 N', 'N', ['\\(R = \\frac{200}{2} = 100\\ \\text{N}\\)']),
  ]);

  /* 2F Watt — 5 formulas × 4 variations */
  PBACalc.register('2F', '2F-calc-1', [
    v('W=Fs\\cos\\theta', '變式 1/4 · 求作功 W', 'A shopper pulls a suitcase 10 m with 60 N at \\(60^\\circ\\) above horizontal. Find \\(W\\).', 300, '300 J', 'J', ['\\(W = 60\\times 10\\cos 60^\\circ = 300\\ \\text{J}\\)']),
    v('W=Fs\\cos\\theta', '變式 2/4 · 求位移 s', 'A horizontal force of 450 N does 5400 J of work. Find the distance moved.', 12, '12.0 m', 'm', ['\\(s = \\frac{5400}{450} = 12.0\\ \\text{m}\\)']),
    v('W=Fs\\cos\\theta', '變式 3/4 · 求力 F', 'A crate slides 8.0 m horizontally receiving 240 J of work from a horizontal pull. Find \\(F\\).', 30, '30.0 N', 'N', ['\\(F = \\frac{240}{8.0} = 30.0\\ \\text{N}\\)']),
    v('W=Fs\\cos\\theta', '變式 4/4 · 垂直力作功', 'A waiter walks 15 m horizontally holding a 20 N tray steady. Find work done by the upward force.', 0, '0 J', 'J', ['\\(W = 20\\times 15\\cos 90^\\circ = 0\\ \\text{J}\\)']),
  ]);
  PBACalc.register('2F', '2F-calc-2', [
    v('PE=mgh', '變式 1/4 · 求勢能 PE', 'A 50 kg hiker climbs a 120 m hill (\\(g=10\\)). Find gain in PE.', 60000, '60.0 kJ', 'J', ['\\(PE = 50\\times 10\\times 120 = 60\\,000\\ \\text{J}\\)']),
    v('PE=mgh', '變式 2/4 · 求高度 h', 'A 4.0 kg parcel gains 200 J of PE (\\(g=10\\)). Find the height raised.', 5, '5.00 m', 'm', ['\\(h = \\frac{200}{4.0\\times 10} = 5.00\\ \\text{m}\\)']),
    v('PE=mgh', '變式 3/4 · 求質量 m', 'Lifting a crate up 15 m adds 6.0 kJ of PE (\\(g=10\\)). Find its mass.', 40, '40.0 kg', 'kg', ['\\(m = \\frac{6000}{10\\times 15} = 40.0\\ \\text{kg}\\)']),
    v('PE=mgh', '變式 4/4 · 比例變化', 'Raising the same mass to three times the height multiplies PE gain by what factor?', 3, '3', '', ['\\(PE \\propto h \\Rightarrow 3\\)']),
  ]);
  PBACalc.register('2F', '2F-calc-3', [
    v('KE=\\frac{1}{2}mv^2', '變式 1/4 · 求動能 KE', 'A 1500 kg van cruises at \\(20\\ \\text{m s}^{-1}\\). Find its KE.', 300000, '300 kJ', 'J', ['\\(KE = \\frac{1}{2}(1500)(400) = 3.00\\times 10^5\\ \\text{J}\\)']),
    v('KE=\\frac{1}{2}mv^2', '變式 2/4 · 求速率 v', 'A 0.20 kg shuttlecock has KE = 10 J. Find its speed.', 10, '10.0 m s⁻¹', 'm s⁻¹', ['\\(v = \\sqrt{\\frac{2\\times 10}{0.20}} = 10.0\\ \\text{m s}^{-1}\\)']),
    v('KE=\\frac{1}{2}mv^2', '變式 3/4 · 求質量 m', 'An object at \\(4.0\\ \\text{m s}^{-1}\\) has KE = 24 J. Find its mass.', 3, '3.00 kg', 'kg', ['\\(m = \\frac{48}{16} = 3.00\\ \\text{kg}\\)']),
    v('KE=\\frac{1}{2}mv^2', '變式 4/4 · 比例變化', 'If a car’s speed doubles, by what factor does its kinetic energy increase?', 4, '4', '', ['\\(KE \\propto v^2 \\Rightarrow 2^2 = 4\\)']),
  ]);

  PBACalc.register('2F', '2F-calc-4', [
    v('mgh=\\frac{1}{2}mv^2', '變式 1/4 · 求底部速率 v', 'A roller coaster drops from rest down 20 m (\\(g=10\\), no friction). Find bottom speed.', 20, '20.0 m s⁻¹', 'm s⁻¹', ['\\(v = \\sqrt{2gh} = \\sqrt{400} = 20.0\\ \\text{m s}^{-1}\\)']),
    v('mgh=\\frac{1}{2}mv^2', '變式 2/4 · 求最大高度 h', 'A pendulum bob passes the bottom at \\(4.0\\ \\text{m s}^{-1}\\) (\\(g=10\\)). Find its peak height.', 0.8, '0.80 m', 'm', ['\\(h = \\frac{v^2}{2g} = \\frac{16}{20} = 0.80\\ \\text{m}\\)']),
    v('mgh=\\frac{1}{2}mv^2', '變式 3/4 · 途中速率', 'A 2.0 kg ball falls from 15 m to 10 m height (\\(g=10\\)). Find its speed at 10 m.', 10, '10.0 m s⁻¹', 'm s⁻¹', ['\\(v = \\sqrt{2\\times 10\\times 5.0} = 10.0\\ \\text{m s}^{-1}\\)']),
    v('mgh=\\frac{1}{2}mv^2', '變式 4/4 · 比例變化', 'If drop height quadruples (no friction), by what factor does impact speed increase?', 2, '2', '', ['\\(v \\propto \\sqrt{h} \\Rightarrow \\sqrt{4} = 2\\)']),
  ]);
  PBACalc.register('2F', '2F-calc-5', [
    v('P=\\frac{W}{t}=Fv', '變式 1/4 · 求功率 P', 'A crane lifts 400 kg up 15 m in 20 s (\\(g=10\\)). Find useful power.', 3000, '3.00 kW', 'W', ['\\(P = \\frac{400\\times 10\\times 15}{20} = 3000\\ \\text{W}\\)']),
    v('P=\\frac{W}{t}=Fv', '變式 2/4 · 由 P=Fv 求功率', 'A cyclist maintains \\(8.0\\ \\text{m s}^{-1}\\) against 25 N drag. Find useful power.', 200, '200 W', 'W', ['\\(P = 25\\times 8.0 = 200\\ \\text{W}\\)']),
    v('P=\\frac{W}{t}=Fv', '變式 3/4 · 求阻力 F', 'A boat outputs 12 kW cruising at \\(6.0\\ \\text{m s}^{-1}\\). Find water resistance.', 2000, '2.00 kN', 'N', ['\\(F = \\frac{12\\,000}{6.0} = 2000\\ \\text{N}\\)']),
    v('P=\\frac{W}{t}=Fv', '變式 4/4 · 比例變化', 'For a fixed work done, if completion time halves, what factor multiplies power?', 2, '2', '', ['\\(P = \\frac{W}{t} \\propto \\frac{1}{t} \\Rightarrow 2\\)']),
  ]);

  /* 2G Huygens (Mechanics) — 3 formulas × 4 variations */
  PBACalc.register('2G', '2G-calc-1', [
    v('p=mv', '變式 1/4 · 求動量 p', 'A 0.15 kg baseball travels at \\(40\\ \\text{m s}^{-1}\\). Find its momentum.', 6, '6.00 kg m s⁻¹', 'kg m s⁻¹', ['\\(p = 0.15\\times 40 = 6.00\\ \\text{kg m s}^{-1}\\)']),
    v('p=mv', '變式 2/4 · 求速率 v', 'A 1000 kg car has momentum \\(1.5\\times 10^4\\ \\text{kg m s}^{-1}\\). Find its speed.', 15, '15.0 m s⁻¹', 'm s⁻¹', ['\\(v = \\frac{15\\,000}{1000} = 15.0\\ \\text{m s}^{-1}\\)']),
    v('p=mv', '變式 3/4 · 求質量 m', 'A glider at \\(5.0\\ \\text{m s}^{-1}\\) has momentum \\(12\\ \\text{kg m s}^{-1}\\). Find its mass.', 2.4, '2.40 kg', 'kg', ['\\(m = \\frac{12}{5.0} = 2.40\\ \\text{kg}\\)']),
    v('p=mv', '變式 4/4 · 比例變化', 'If mass halves and velocity triples, what factor multiplies momentum?', 1.5, '1.50', '', ['\\(p = mv \\Rightarrow 0.5\\times 3 = 1.50\\)']),
  ]);
  PBACalc.register('2G', '2G-calc-2', [
    v('m_1u_1+m_2u_2=m_1v_1+m_2v_2', '變式 1/4 · 完全非彈性碰撞', 'A 3.0 kg trolley at \\(4.0\\ \\text{m s}^{-1}\\) locks onto a stationary 1.0 kg trolley. Find their common speed.', 3, '3.00 m s⁻¹', 'm s⁻¹', ['\\(v = \\frac{3.0\\times 4.0}{3.0+1.0} = 3.00\\ \\text{m s}^{-1}\\)']),
    v('m_1u_1+m_2u_2=m_1v_1+m_2v_2', '變式 2/4 · 反衝速率', 'A 2.0 kg launcher fires a 0.050 kg shell at \\(80\\ \\text{m s}^{-1}\\). Find launcher recoil speed.', 2, '2.00 m s⁻¹', 'm s⁻¹', ['\\(v = \\frac{0.050\\times 80}{2.0} = 2.00\\ \\text{m s}^{-1}\\)']),
    v('m_1u_1+m_2u_2=m_1v_1+m_2v_2', '變式 3/4 · 撞後停止', 'A 2.0 kg puck at \\(6.0\\ \\text{m s}^{-1}\\) hits a stationary 2.0 kg puck and stops. Find the second puck speed.', 6, '6.00 m s⁻¹', 'm s⁻¹', ['\\(2(6) = 2v_2 \\Rightarrow v_2 = 6.00\\ \\text{m s}^{-1}\\)']),
    v('m_1u_1+m_2u_2=m_1v_1+m_2v_2', '變式 4/4 · 對頭抵消', 'A 1.0 kg cart moves right at \\(5.0\\ \\text{m s}^{-1}\\) and a 2.5 kg cart moves left at \\(2.0\\ \\text{m s}^{-1}\\). Find total momentum.', 0, '0 kg m s⁻¹', 'kg m s⁻¹', ['\\(1(5) - 2.5(2) = 0\\)']),
  ]);
  PBACalc.register('2G', '2G-calc-3', [
    v('F_{\\text{net}}=\\frac{mv-mu}{t}', '變式 1/4 · 求衝力 F', 'A 2.0 kg ball hits a wall at \\(5.0\\ \\text{m s}^{-1}\\) and stops in 0.10 s. Find average force.', 100, '100 N', 'N', ['\\(|F| = \\frac{2.0\\times 5.0}{0.10} = 100\\ \\text{N}\\)']),
    v('F_{\\text{net}}=\\frac{mv-mu}{t}', '變式 2/4 · 反彈衝力', 'A 0.50 kg ball at \\(-10\\ \\text{m s}^{-1}\\) is kicked to \\(+14\\ \\text{m s}^{-1}\\) in 0.040 s. Find \\(F\\).', 300, '300 N', 'N', ['\\(F = \\frac{0.50(14-(-10))}{0.040} = 300\\ \\text{N}\\)']),
    v('F_{\\text{net}}=\\frac{mv-mu}{t}', '變式 3/4 · 求撞擊時間 t', 'A 150 N racket force delivers an impulse of 3.0 N s to a ball. Find contact time \\(t\\).', 0.02, '0.020 s', 's', ['\\(t = \\frac{3.0}{150} = 0.020\\ \\text{s}\\)']),
    v('F_{\\text{net}}=\\frac{mv-mu}{t}', '變式 4/4 · 緩衝比例', 'If an airbag triples the stopping time for the same momentum change, what factor multiplies impact force?', 0.3333, '1/3 (0.333)', '', ['\\(F \\propto \\frac{1}{t} \\Rightarrow \\frac{1}{3} \\approx 0.333\\)']),
  ]);

  /* 2C Descartes — 2 formulas × 4 variations */
  PBACalc.register('2C', '2C-calc-1', [
    v('s_x=u_xt,\\ s_y=\\frac{1}{2}gt^2', '變式 1/4 · 求落地時間 t', 'A marble rolls horizontally off a 5.0 m table (\\(g=10\\)). Find time to hit the floor.', 1, '1.00 s', 's', ['\\(t = \\sqrt{\\frac{2\\times 5.0}{10}} = 1.00\\ \\text{s}\\)']),
    v('s_x=u_xt,\\ s_y=\\frac{1}{2}gt^2', '變式 2/4 · 求水平射程 s_x', 'A rescue parcel drops horizontally from a drone at \\(12\\ \\text{m s}^{-1}\\) and lands after 2.5 s. Find \\(s_x\\).', 30, '30.0 m', 'm', ['\\(s_x = 12\\times 2.5 = 30.0\\ \\text{m}\\)']),
    v('s_x=u_xt,\\ s_y=\\frac{1}{2}gt^2', '變式 3/4 · 綜合射程', 'Water shoots horizontally at \\(6.0\\ \\text{m s}^{-1}\\) from a hose 20 m high (\\(g=10\\)). Find landing distance.', 12, '12.0 m', 'm', ['\\(t = \\sqrt{4} = 2.0\\ \\text{s},\\ s_x = 6.0\\times 2.0 = 12.0\\ \\text{m}\\)']),
    v('s_x=u_xt,\\ s_y=\\frac{1}{2}gt^2', '變式 4/4 · 比例變化', 'If launch height quadruples at the same horizontal speed, by what factor does horizontal range increase?', 2, '2', '', ['\\(t \\propto \\sqrt{h},\\ s_x \\propto t \\Rightarrow \\sqrt{4} = 2\\)']),
  ]);
  PBACalc.register('2C', '2C-calc-2', [
    v('u_x=u\\cos\\theta,\\ u_y=u\\sin\\theta', '變式 1/4 · 求水平分速 u_x', 'An arrow launches at \\(40\\ \\text{m s}^{-1}\\) at \\(60^\\circ\\) above horizontal. Find \\(u_x\\).', 20, '20.0 m s⁻¹', 'm s⁻¹', ['\\(u_x = 40\\cos 60^\\circ = 20.0\\ \\text{m s}^{-1}\\)']),
    v('u_x=u\\cos\\theta,\\ u_y=u\\sin\\theta', '變式 2/4 · 求垂直初速 u_y', 'A football is kicked at \\(20\\ \\text{m s}^{-1}\\) at \\(30^\\circ\\) above horizontal. Find \\(u_y\\).', 10, '10.0 m s⁻¹', 'm s⁻¹', ['\\(u_y = 20\\sin 30^\\circ = 10.0\\ \\text{m s}^{-1}\\)']),
    v('u_x=u\\cos\\theta,\\ u_y=u\\sin\\theta', '變式 3/4 · 求最大高度 H', 'Using \\(u=20\\ \\text{m s}^{-1}\\) at \\(30^\\circ\\) (\\(g=10\\)), find its maximum height.', 5, '5.00 m', 'm', ['\\(H = \\frac{(10)^2}{2\\times 10} = 5.00\\ \\text{m}\\)']),
    v('u_x=u\\cos\\theta,\\ u_y=u\\sin\\theta', '變式 4/4 · 求水平射程', 'Using \\(u=20\\ \\text{m s}^{-1}\\) at \\(30^\\circ\\) (\\(g=10\\)), find level-ground range (\\(T=2.0\\ \\text{s}\\)).', 34.64, '34.6 m', 'm', ['\\(s_x = (20\\cos 30^\\circ)(2.0) \\approx 34.6\\ \\text{m}\\)']),
  ]);

  /* 2D Newton 2nd — 5 formulas × 4 variations */
  PBACalc.register('2D', '2D-calc-1', [
    v('\\omega=\\frac{2\\pi}{T},\\ v=r\\omega', '變式 1/4 · 求角速度 ω', 'A carousel completes one turn every 4.0 s. Find \\(\\omega\\).', 1.571, '1.57 rad s⁻¹', 'rad s⁻¹', ['\\(\\omega = \\frac{2\\pi}{4.0} \\approx 1.57\\ \\text{rad s}^{-1}\\)']),
    v('\\omega=\\frac{2\\pi}{T},\\ v=r\\omega', '變式 2/4 · 求線速率 v', 'A wheel of radius 0.50 m spins at \\(8.0\\ \\text{rad s}^{-1}\\). Find rim speed \\(v\\).', 4, '4.00 m s⁻¹', 'm s⁻¹', ['\\(v = 0.50\\times 8.0 = 4.00\\ \\text{m s}^{-1}\\)']),
    v('\\omega=\\frac{2\\pi}{T},\\ v=r\\omega', '變式 3/4 · 求半徑 r', 'A point on a turntable moves at \\(3.0\\ \\text{m s}^{-1}\\) with \\(\\omega=6.0\\ \\text{rad s}^{-1}\\). Find \\(r\\).', 0.5, '0.50 m', 'm', ['\\(r = \\frac{3.0}{6.0} = 0.50\\ \\text{m}\\)']),
    v('\\omega=\\frac{2\\pi}{T},\\ v=r\\omega', '變式 4/4 · 比例變化', 'If angular speed triples at the same radius, what factor multiplies linear speed?', 3, '3', '', ['\\(v = r\\omega \\propto \\omega \\Rightarrow 3\\)']),
  ]);
  PBACalc.register('2D', '2D-calc-2', [
    v('a_c=\\frac{v^2}{r}', '變式 1/4 · 求向心加速度 a_c', 'A car takes a 40 m radius curve at \\(20\\ \\text{m s}^{-1}\\). Find \\(a_c\\).', 10, '10.0 m s⁻²', 'm s⁻²', ['\\(a_c = \\frac{400}{40} = 10.0\\ \\text{m s}^{-2}\\)']),
    v('a_c=\\frac{v^2}{r}', '變式 2/4 · 求速率 v', 'An object circles at \\(r=2.0\\ \\text{m}\\) with \\(a_c=18\\ \\text{m s}^{-2}\\). Find \\(v\\).', 6, '6.00 m s⁻¹', 'm s⁻¹', ['\\(v = \\sqrt{18\\times 2.0} = 6.00\\ \\text{m s}^{-1}\\)']),
    v('a_c=\\frac{v^2}{r}', '變式 3/4 · 求半徑 r', 'A bike at \\(10\\ \\text{m s}^{-1}\\) has \\(a_c=4.0\\ \\text{m s}^{-2}\\). Find the turning radius.', 25, '25.0 m', 'm', ['\\(r = \\frac{100}{4.0} = 25.0\\ \\text{m}\\)']),
    v('a_c=\\frac{v^2}{r}', '變式 4/4 · 比例變化', 'If speed doubles around the same curve, by what factor does \\(a_c\\) increase?', 4, '4', '', ['\\(a_c = \\frac{v^2}{r} \\propto v^2 \\Rightarrow 4\\)']),
  ]);

  PBACalc.register('2D', '2D-calc-3', [
    v('F_c=\\frac{mv^2}{r}', '變式 1/4 · 求向心力 F_c', 'A 0.20 kg bung whirls in a 0.50 m circle at \\(5.0\\ \\text{m s}^{-1}\\). Find \\(F_c\\).', 10, '10.0 N', 'N', ['\\(F_c = \\frac{0.20\\times 25}{0.50} = 10.0\\ \\text{N}\\)']),
    v('F_c=\\frac{mv^2}{r}', '變式 2/4 · 用角速度求 F_c', 'A 2.0 kg toy moves in a 1.0 m circle at \\(3.0\\ \\text{rad s}^{-1}\\). Find \\(F_c\\).', 18, '18.0 N', 'N', ['\\(F_c = mr\\omega^2 = 2.0\\times 1.0\\times 9.0 = 18.0\\ \\text{N}\\)']),
    v('F_c=\\frac{mv^2}{r}', '變式 3/4 · 求最大速率 v', 'A 0.50 kg mass on a 1.0 m string breaks above 32 N tension. Find max horizontal speed.', 8, '8.00 m s⁻¹', 'm s⁻¹', ['\\(v = \\sqrt{\\frac{32\\times 1.0}{0.50}} = 8.00\\ \\text{m s}^{-1}\\)']),
    v('F_c=\\frac{mv^2}{r}', '變式 4/4 · 比例變化', 'If speed doubles and radius doubles for the same mass, by what factor does \\(F_c\\) increase?', 2, '2', '', ['\\(F_c \\propto \\frac{v^2}{r} \\Rightarrow \\frac{4}{2} = 2\\)']),
  ]);
  PBACalc.register('2D', '2D-calc-4', [
    v('F_G=\\frac{Gm_1m_2}{r^2}', '變式 1/4 · 求引力 F_G', 'Two 100 kg spheres have centres 2.0 m apart (\\(G=6.67\\times 10^{-11}\\)). Find \\(F_G\\).', 1.6675e-7, '1.67 × 10⁻⁷ N', 'N', ['\\(F_G = \\frac{6.67\\times 10^{-11}\\times 10^4}{4.0} = 1.67\\times 10^{-7}\\ \\text{N}\\)']),
    v('F_G=\\frac{Gm_1m_2}{r^2}', '變式 2/4 · 距離減半', 'Two masses attract with 20 N at distance \\(r\\). Find the force at \\(r/2\\).', 80, '80.0 N', 'N', ['\\(F \\propto \\frac{1}{r^2} \\Rightarrow 20\\times 4 = 80.0\\ \\text{N}\\)']),
    v('F_G=\\frac{Gm_1m_2}{r^2}', '變式 3/4 · 距離增倍', 'Two satellites attract with 90 N at distance \\(r\\). Find the force at \\(3r\\).', 10, '10.0 N', 'N', ['\\(F = \\frac{90}{3^2} = 10.0\\ \\text{N}\\)']),
    v('F_G=\\frac{Gm_1m_2}{r^2}', '變式 4/4 · 比例變化', 'If both masses double and distance doubles, what factor multiplies gravitational force?', 1, '1', '', ['\\(\\frac{2\\times 2}{2^2} = 1\\)']),
  ]);
  PBACalc.register('2D', '2D-calc-5', [
    v('g=\\frac{GM}{r^2}', '變式 1/4 · 高空引力場 g', 'At \\(r=2R_E\\) from Earth’s centre (surface \\(g=9.8\\ \\text{N kg}^{-1}\\)), find \\(g\\).', 2.45, '2.45 N kg⁻¹', 'N kg⁻¹', ['\\(g\' = \\frac{9.8}{2^2} = 2.45\\ \\text{N kg}^{-1}\\)']),
    v('g=\\frac{GM}{r^2}', '變式 2/4 · 軌道速率', 'Find satellite orbital speed where \\(g=9.0\\ \\text{m s}^{-2}\\) and \\(r=6.4\\times 10^6\\ \\text{m}\\).', 7589, '7.59 × 10³ m s⁻¹', 'm s⁻¹', ['\\(v = \\sqrt{gr} = \\sqrt{9.0\\times 6.4\\times 10^6} \\approx 7589\\ \\text{m s}^{-1}\\)']),
    v('g=\\frac{GM}{r^2}', '變式 3/4 · 星球表面比例', 'A planet has twice Earth’s mass and twice Earth’s radius. What factor multiplies surface \\(g\\)?', 0.5, '0.50', '', ['\\(g \\propto \\frac{M}{R^2} \\Rightarrow \\frac{2}{4} = 0.50\\)']),
    v('g=\\frac{GM}{r^2}', '變式 4/4 · 距離比例', 'At what multiple of \\(R_E\\) does Earth’s gravitational field drop to 1/9 of its surface value?', 3, '3', '', ['\\(\\frac{1}{n^2} = \\frac{1}{9} \\Rightarrow n = 3\\)']),
  ]);
})();