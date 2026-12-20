'use strict';
(function () {
  if (typeof PBAConcept === 'undefined') return;
  const c = (q, options, answer) => ({ q, options, answer });

  /* 1A — Anders Celsius (3 checkpoints, 11 qs) */
  PBAConcept.register('1A', '1A-cp-1', [
    c('Two bodies in thermal contact are in thermal equilibrium when they have the same:',
      ['internal energy', 'heat capacity', 'temperature', 'mass'], 2),
    c('Temperature is a measure of the:',
      ['total energy stored in a body', 'average random KE of molecules', 'average PE between molecules', 'rate of heat flow'], 1),
    c('Which thermometric property is suitable for building a linear Celsius thermometer?',
      ['One that varies randomly with temperature', 'One that changes uniformly with temperature', 'One that stays constant above 50 °C', 'One that depends only on mass'], 1),
  ]);
  PBAConcept.register('1A', '1A-cp-2', [
    c('Why do metals feel colder than wood at the same room temperature?',
      ['Metals have a lower temperature', 'Metals conduct heat away from your hand faster', 'Wood emits more infrared radiation', 'Metals have a smaller mass'], 1),
    c('Convection currents cannot occur in:',
      ['air', 'water', 'oil', 'a vacuum'], 3),
    c('Which surface is both the best emitter and best absorber of infrared radiation?',
      ['Shiny silver', 'Polished white', 'Dull black', 'Frosted glass'], 2),
    c('In a room heater placed near the floor, warm air rises mainly because it:',
      ['becomes less dense when heated', 'absorbs more radiation', 'has higher specific heat capacity', 'loses mass as it warms'], 0),
    c('Heat from the Sun reaches Earth across space by:',
      ['conduction', 'convection', 'radiation', 'evaporation'], 2),
  ]);
  PBAConcept.register('1A', '1A-cp-3', [
    c('The silvered walls inside a vacuum flask mainly reduce heat transfer by:',
      ['conduction', 'convection', 'radiation', 'evaporation'], 2),
    c('During a sunny afternoon, a sea breeze blows from sea to land because:',
      ['sea water heats up faster than land', 'land heats up faster, causing air above it to rise', 'radiation stops over the sea', 'cool air above land sinks'], 1),
    c('The greenhouse effect warms Earth because atmospheric gases mainly absorb:',
      ['incoming visible light', 'incoming gamma rays', 'outgoing infrared radiation', 'ultraviolet light from clouds'], 2),
  ]);

  /* 1E — Joseph Black (2 checkpoints, 8 qs) */
  PBAConcept.register('1E', '1E-cp-1', [
    c('During melting at constant temperature, the supplied energy increases the molecules’:',
      ['average kinetic energy', 'potential energy', 'mass', 'nuclear energy'], 1),
    c('On a cooling curve, a horizontal plateau indicates:',
      ['no heat is lost to the surroundings', 'the thermometer is broken', 'a change of state is taking place', 'specific heat capacity is zero'], 2),
    c('Why does a burn from 100 °C steam hurt more than 100 °C boiling water of equal mass?',
      ['Steam has a higher temperature', 'Steam releases extra latent heat when condensing', 'Steam conducts heat slower', 'Water absorbs heat from the skin'], 1),
    c('To keep ice from melting too fast in a latent heat experiment, you should:',
      ['use crushed ice and dry it with tissue first', 'heat the ice strongly before starting', 'add extra water into the funnel', 'use uninsulated metal beakers'], 0),
    c('When water freezes into ice at 0 °C, the temperature stays constant because:',
      ['molecules lose KE only', 'energy released comes from decreasing molecular PE', 'no energy leaves the water', 'external pressure drops to zero'], 1),
  ]);
  PBAConcept.register('1E', '1E-cp-2', [
    c('Which statement correctly distinguishes evaporation from boiling?',
      ['Evaporation occurs only at 100 °C', 'Boiling takes place only at the liquid surface', 'Evaporation occurs at any temperature below the boiling point', 'Boiling produces no bubbles inside the liquid'], 2),
    c('Sweating cools the human body because:',
      ['sweat increases skin temperature', 'the fastest molecules escape, lowering average KE of remaining liquid', 'water freezes on the skin', 'air conducts heat into the body'], 1),
    c('Which change increases the rate of evaporation of water in a dish?',
      ['Decreasing wind speed', 'Covering the dish', 'Increasing humidity', 'Increasing surface area'], 3),
  ]);

  /* 1B — James Prescott Joule (2 checkpoints, 8 qs) */
  PBAConcept.register('1B', '1B-cp-1', [
    c('The internal energy of an object is the sum of its molecules’:',
      ['kinetic energy and gravitational PE', 'random kinetic energy and intermolecular PE', 'heat flow and work done', 'temperature and mass'], 1),
    c('Which correctly defines “heat” in physics?',
      ['Energy stored inside a hot body', 'Energy transferred due to a temperature difference', 'Same as temperature', 'Energy required to break a bond'], 1),
    c('Two cups hold water at 60 °C, but Cup A has twice the mass of Cup B. Compare them:',
      ['Same internal energy, different temperature', 'Same temperature, Cup A has greater internal energy', 'Cup A has twice the temperature', 'Same internal energy and temperature'], 1),
    c('Rubbing your hands together warms them up because:',
      ['heat is created from nothing', 'mechanical work is converted into internal energy', 'temperature increases without energy transfer', 'friction reduces molecular KE'], 1),
    c('When a gas is compressed quickly in an insulated cylinder, its temperature rises because:',
      ['work is done on the gas, increasing internal energy', 'heat flows in from outside', 'mass of gas increases', 'molecular PE becomes infinite'], 0),
  ]);
  PBAConcept.register('1B', '1B-cp-2', [
    c('Why is water widely used as a coolant in car engines?',
      ['It has a low boiling point', 'It has a high specific heat capacity', 'It is a good electrical conductor', 'It evaporates slowly at all temperatures'], 1),
    c('Which distinguishes heat capacity (\\(C\\)) from specific heat capacity (\\(c\\))?',
      ['\\(C\\) is for 1 kg; \\(c\\) is for the whole body', '\\(C\\) is for the whole body; \\(c\\) is per unit mass', 'Both have identical units', '\\(c\\) depends on the object’s mass'], 1),
    c('In measuring \\(c\\) of a metal block, heat loss to the surroundings causes the measured \\(c\\) to be:',
      ['smaller than the true value', 'larger than the true value', 'always zero', 'unaffected'], 1),
  ]);

  /* 1C — Robert Boyle (2 checkpoints, 8 qs) */
  PBAConcept.register('1C', '1C-cp-1', [
    c('Under Boyle’s law (fixed mass, constant \\(T\\)), doubling gas pressure makes volume:',
      ['double', 'halve', 'stay constant', 'quadruple'], 1),
    c('A straight line on a \\(p\\)–\\(T\\) graph (fixed mass, constant \\(V\\)) extrapolates to zero pressure at:',
      ['\\(0\\ ^\\circ\\text{C}\\)', '\\(-100\\ ^\\circ\\text{C}\\)', '\\(-273\\ ^\\circ\\text{C}\\)', '\\(273\\ ^\\circ\\text{C}\\)'], 2),
    c('Which graph is a straight line through the origin for a fixed mass of ideal gas at constant \\(T\\)?',
      ['\\(p\\) vs \\(V\\)', '\\(p\\) vs \\(1/V\\)', '\\(p\\) vs \\(T(^\\circ\\text{C})\\)', '\\(V\\) vs \\(1/T\\)'], 1),
    c('For Charles’s law (fixed mass, constant \\(p\\)), volume is directly proportional to:',
      ['Celsius temperature \\(T(^\\circ\\text{C})\\)', 'Kelvin temperature \\(T(\\text{K})\\)', 'pressure squared', 'molecular mass'], 1),
    c('The universal gas constant \\(R\\) applies in \\(pV = nRT\\) only when \\(T\\) is in:',
      ['°C', '°F', 'K', 'any scale'], 2),
  ]);
  PBAConcept.register('1C', '1C-cp-2', [
    c('In a Boyle’s law experiment, why must you wait after each compression before reading pressure?',
      ['For the gas to return to room temperature', 'For the mercury to solidify', 'To let air leak out', 'To increase friction'], 0),
    c('A real gas behaves most like an ideal gas at:',
      ['high pressure and low temperature', 'low pressure and high temperature', 'very high density', 'just below its boiling point'], 1),
    c('When a fixed mass of gas is heated inside a rigid sealed tank, its:',
      ['volume and pressure both rise', 'pressure stays constant', 'pressure rises while volume stays constant', 'density drops sharply'], 2),
  ]);

  /* 1D — Ludwig Boltzmann (2 checkpoints, 6 qs) */
  PBAConcept.register('1D', '1D-cp-1', [
    c('The random jerky motion of smoke particles in air (Brownian motion) is caused by:',
      ['convection currents only', 'uneven collisions with fast, invisible air molecules', 'gravity pulling particles sideways', 'electrostatic attraction to the lamp'], 1),
    c('Which is NOT an assumption of the ideal gas kinetic theory?',
      ['Molecules move randomly', 'Collisions are perfectly elastic', 'Strong attractive forces act between molecules', 'Molecular volume is negligible compared to container volume'], 2),
    c('Average kinetic energy of ideal gas molecules depends only on the gas’s:',
      ['volume', 'pressure', 'absolute temperature', 'container shape'], 2),
  ]);
  PBAConcept.register('1D', '1D-cp-2', [
    c('Compressing a gas at constant temperature increases pressure because molecules:',
      ['move faster', 'collide with the walls more frequently', 'gain mass', 'stick to the walls'], 1),
    c('Heating a gas in a rigid container increases pressure because molecules:',
      ['hit walls harder and more often', 'become larger', 'repel each other electrostatically', 'lose kinetic energy'], 0),
    c('To keep pressure constant when heating a fixed mass of gas, the volume must:',
      ['decrease so hits happen more often', 'increase so wall collision frequency drops', 'stay constant', 'drop to zero'], 1),
  ]);
})();
