'use strict';
(function () {
  if (typeof PBAConcept === 'undefined') return;
  const c = (q, options, answer) => ({ q, options, answer });

  /* 4A — Charles-Augustin de Coulomb (3 checkpoints, 9 qs) */
  PBAConcept.register('4A', '4A-cp-1', [
    c('When a plastic rod is rubbed with a wool cloth and becomes negatively charged, it has:',
      ['gained protons', 'lost protons', 'gained electrons', 'lost neutrons'], 2),
    c('To charge an insulated metal sphere positively by induction using a negatively charged rod, you:',
      ['earth it briefly while the rod is near, then remove earth before the rod', 'remove the rod first, then earth it', 'touch the sphere directly with the rod', 'wrap it in plastic'], 0),
    c('Why does a charged balloon attract tiny neutral pieces of paper?',
      ['Paper is magnetic', 'The balloon induces opposite charges on the nearer side of the paper', 'Air pressure pushes them together', 'Gravity acts sideways'], 1),
  ]);
  PBAConcept.register('4A', '4A-cp-2', [
    c('Electric field lines are drawn pointing in the direction of force on a:',
      ['negative test charge', 'positive test charge', 'neutral atom', 'compass needle'], 1),
    c('Where electric field lines are drawn closer together, the electric field is:',
      ['weaker', 'stronger', 'zero', 'reversed'], 1),
    c('Inside a hollow conducting metal shell in electrostatic equilibrium, the electric field is:',
      ['uniform and strong', 'pointing radially inward', 'zero (electrostatic shielding)', 'infinite'], 2),
  ]);
  PBAConcept.register('4A', '4A-cp-3', [
    c('Between two large parallel plates with opposite charges, the electric field is:',
      ['strongest in the middle only', 'zero everywhere', 'uniform (constant magnitude and direction)', 'circular'], 2),
    c('An electron enters a uniform electric field pointing upwards. The electric force on the electron points:',
      ['upwards', 'downwards', 'horizontally right', 'zero'], 1),
    c('If the separation between two point charges doubles, the Coulomb force between them becomes:',
      ['half as large', 'one-quarter as large', 'twice as large', 'four times as large'], 1),
  ]);

  /* 4E — Alessandro Volta (3 checkpoints, 11 qs) */
  PBAConcept.register('4E', '4E-cp-1', [
    c('In a metal wire carrying electric current, conventional current flows in the direction of:',
      ['electron drift', 'opposite to electron flow', 'proton flow', 'neutron drift'], 1),
    c('The electromotive force (e.m.f.) of a cell is defined as the:',
      ['force pushing charges inside the wire', 'electrical energy supplied per unit charge passing through the cell', 'current per unit resistance', 'rate of energy dissipation'], 1),
    c('How must an ammeter and a voltmeter be connected to measure current through and p.d. across a bulb?',
      ['Ammeter parallel, voltmeter series', 'Ammeter series, voltmeter parallel', 'Both in series', 'Both in parallel'], 1),
  ]);
  PBAConcept.register('4E', '4E-cp-2', [
    c('In a series circuit with unequal resistors, which quantity is the SAME for all resistors?',
      ['Potential difference', 'Current', 'Power dissipated', 'Resistance'], 1),
    c('In a parallel circuit, adding another resistor branch causes the total equivalent resistance to:',
      ['increase', 'decrease', 'stay unchanged', 'become infinite'], 1),
    c('Household lamps are wired in parallel mainly so that:',
      ['they share the same small voltage', 'each lamp gets full mains voltage and works independently', 'total current is minimized', 'no fuse is needed'], 1),
    c('In a series circuit, the largest resistor receives the:',
      ['smallest share of voltage', 'largest share of voltage', 'same voltage as smaller resistors', 'smallest current'], 1),
    c('In a parallel circuit, which branch draws the LARGEST current?',
      ['Highest-resistance branch', 'Lowest-resistance branch', 'Longest wire branch', 'All draw equal current'], 1),
  ]);
  PBAConcept.register('4E', '4E-cp-3', [
    c('What happens when a bulb is short-circuited by a thick copper wire connected across it?',
      ['The bulb shines much brighter', 'Nearly all current bypasses the bulb, so it goes out', 'Total circuit resistance rises', 'Current drops to zero'], 1),
    c('An ideal voltmeter has very high resistance so that it:',
      ['draws maximum current', 'draws negligible current and does not disturb the circuit', 'shorts the battery', 'acts as a fuse'], 1),
    c('If one bulb breaks in a series string of decorative lights, the other bulbs:',
      ['shine brighter', 'stay the same', 'all go out (open circuit)', 'double in voltage'], 2),
  ]);

  /* 4B — Georg Ohm (4 checkpoints, 14 qs) */
  PBAConcept.register('4B', '4B-cp-1', [
    c('Ohm’s law holds strictly for a conductor only when its ______ remains constant.',
      ['current', 'voltage', 'temperature', 'length'], 2),
    c('On an \\(I\\)–\\(V\\) graph for a fixed ohmic resistor, the graph is a:',
      ['curve bending upward', 'curve bending downward', 'straight line through the origin', 'horizontal line'], 2),
    c('As current increases in a filament lamp, its resistance increases because:',
      ['the filament gets cooler', 'the filament heats up, increasing lattice vibrations', 'electrons disappear', 'voltage drops to zero'], 1),
    c('A semiconductor diode conducts significant current only when it is:',
      ['reverse-biased', 'forward-biased', 'unconnected', 'heated strongly'], 1),
    c('On a \\(V\\)–\\(I\\) graph, a steeper slope indicates:',
      ['smaller resistance', 'larger resistance', 'zero power', 'higher e.m.f.'], 1),
  ]);
  PBAConcept.register('4B', '4B-cp-2', [
    c('If a uniform metal wire is doubled in length (same material and area), its resistance:',
      ['halves', 'doubles', 'quadruples', 'stays constant'], 1),
    c('Replacing a thin wire with a thicker wire of the same length and material makes resistance:',
      ['larger', 'smaller', 'unchanged', 'infinite'], 1),
    c('Copper is chosen for household wiring instead of nichrome mainly because copper has:',
      ['higher resistivity', 'much lower resistivity', 'higher melting resistance', 'more magnetic pull'], 1),
  ]);
  PBAConcept.register('4B', '4B-cp-3', [
    c('A real battery with internal resistance \\(r\\) shows a terminal voltage lower than its e.m.f. when:',
      ['no current flows', 'a current is drawn from it', 'a voltmeter is removed', 'its temperature is 0 °C'], 1),
    c('In a light-dependent resistor (LDR) potential divider, when light shines brighter on the LDR, its resistance:',
      ['increases', 'decreases', 'stays fixed', 'becomes infinite'], 1),
    c('As temperature rises, the resistance of an NTC thermistor:',
      ['increases', 'decreases', 'stays constant', 'doubles'], 1),
  ]);
  PBAConcept.register('4B', '4B-cp-4', [
    c('In a 3-pin mains plug, the fuse and power switch must always be connected to the:',
      ['neutral wire', 'earth wire', 'live wire', 'outer casing'], 2),
    c('The purpose of the earth wire attached to a metal kettle casing is to:',
      ['carry normal operating current', 'provide a safe low-resistance path to blow the fuse if live wire touches the casing', 'increase mains voltage', 'reduce electricity cost'], 1),
    c('In a ring main circuit, why are sockets connected in a closed loop?',
      ['Current can flow along two paths, reducing wire thickness and overheating risk', 'To increase voltage to 440 V', 'So switches stop working', 'To remove the need for fuses'], 0),
  ]);

  /* 4C — André-Marie Ampère (3 checkpoints, 13 qs) */
  PBAConcept.register('4C', '4C-cp-1', [
    c('The magnetic field lines around a long straight current-carrying wire form:',
      ['straight radial lines', 'concentric circles centred on the wire', 'parallel uniform lines', 'parabolas'], 1),
    c('Which rule finds the direction of the magnetic field around a straight wire?',
      ['Fleming’s left-hand rule', 'Right-hand grip rule', 'Fleming’s right-hand rule', 'Snell’s law'], 1),
    c('The magnetic field inside a long current-carrying solenoid is:',
      ['zero', 'strong and nearly uniform', 'circular around the axis', 'strongest only outside'], 1),
    c('Which change does NOT strengthen an electromagnet (solenoid with core)?',
      ['Inserting a soft iron core', 'Increasing the current', 'Adding more turns per unit length', 'Using a plastic core'], 3),
    c('Two parallel wires carrying currents in the SAME direction will:',
      ['repel each other', 'attract each other', 'exert zero force', 'spin endlessly'], 1),
  ]);
  PBAConcept.register('4C', '4C-cp-2', [
    c('The direction of the magnetic force on a current-carrying wire is given by:',
      ['Right-hand grip rule', 'Fleming’s left-hand rule', 'Ohm’s law', 'Coulomb’s law'], 1),
    c('A straight wire carrying current strictly PARALLEL to magnetic field lines experiences:',
      ['maximum force', 'zero magnetic force', 'a sideways torque', 'upward levitation'], 1),
    c('A charged particle moving perpendicular to a uniform magnetic field follows a:',
      ['straight line', 'parabolic path', 'circular path', 'zig-zag path'], 2),
    c('A magnetic field cannot change a moving charged particle’s:',
      ['direction', 'velocity', 'speed (or kinetic energy)', 'momentum direction'], 2),
    c('If the current direction in a wire inside a magnetic field is reversed, the force:',
      ['stays the same', 'becomes zero', 'reverses direction', 'doubles'], 2),
  ]);
  PBAConcept.register('4C', '4C-cp-3', [
    c('What is the function of the split-ring commutator in a simple DC motor?',
      ['To boost the battery voltage', 'To reverse the coil current every half-turn so it keeps spinning one way', 'To reduce friction to zero', 'To generate AC'], 1),
    c('The turning force on a DC motor coil is greatest when the coil plane is:',
      ['perpendicular to the magnetic field', 'parallel to the magnetic field', 'outside the magnets', 'disconnected'], 1),
    c('Which change will make a DC motor spin faster?',
      ['Using weaker magnets', 'Reducing coil turns', 'Increasing the current through the coil', 'Adding a plastic core'], 2),
  ]);

  /* 4D — Michael Faraday (3 checkpoints, 11 qs) */
  PBAConcept.register('4D', '4D-cp-1', [
    c('An e.m.f. is induced in a coil whenever there is a change in the ______ through it.',
      ['resistance', 'magnetic flux linkage', 'charge density', 'temperature'], 1),
    c('A strong magnet held completely stationary inside a coil induces:',
      ['a steady large current', 'a pulsing AC current', 'zero current', 'a magnetic repulsion'], 2),
    c('By Faraday’s law, moving a magnet into a coil faster makes the induced e.m.f.:',
      ['smaller', 'larger', 'unchanged', 'zero'], 1),
  ]);
  PBAConcept.register('4D', '4D-cp-2', [
    c('Lenz’s law states that the direction of an induced current always:',
      ['boosts the magnet’s motion', 'opposes the change in magnetic flux that produced it', 'points north', 'follows Ohm’s law only'], 1),
    c('When the North pole of a magnet is pushed into a coil, the facing end of the coil becomes a:',
      ['South pole to attract it', 'North pole to repel it', 'neutral point', 'positive charge'], 1),
    c('Lenz’s law is a direct consequence of the law of conservation of:',
      ['charge', 'mass', 'energy', 'angular momentum'], 2),
    c('When a conducting ring falls past a strong magnet, it falls more slowly because:',
      ['gravity weakens', 'induced currents create an opposing upward magnetic force', 'air cools down', 'the ring becomes non-metallic'], 1),
    c('Which rule is commonly used to find the direction of induced current in a straight moving wire?',
      ['Right-hand grip rule', 'Fleming’s right-hand rule', 'Fleming’s left-hand rule', 'Boyle’s law'], 1),
  ]);
  PBAConcept.register('4D', '4D-cp-3', [
    c('A simple AC generator uses ______ to connect the rotating coil to the external circuit.',
      ['a split-ring commutator', 'two continuous slip rings', 'a diode bridge', 'a fuse'], 1),
    c('In an AC generator, induced e.m.f. is MAXIMUM when the coil plane is:',
      ['perpendicular to magnetic field lines', 'parallel to magnetic field lines (cutting flux fastest)', 'stationary', 'outside the field'], 1),
    c('Why are transformer iron cores laminated into thin insulated sheets?',
      ['To make them heavier', 'To reduce eddy currents and heat loss', 'To double the voltage', 'To act as a capacitor'], 1),
  ]);

  /* 4F — Nikola Tesla (3 checkpoints, 9 qs) */
  PBAConcept.register('4F', '4F-cp-1', [
    c('The r.m.s. value of an AC current is equivalent to the DC current that produces the same:',
      ['peak magnetic field', 'average heating power in a resistor', 'maximum voltage', 'frequency'], 1),
    c('For a sinusoidal AC supply, the peak voltage is related to r.m.s. voltage by:',
      ['\\(V_0 = V_{\\text{rms}} / \\sqrt{2}\\)', '\\(V_0 = \\sqrt{2}\\,V_{\\text{rms}}\\)', '\\(V_0 = 2V_{\\text{rms}}\\)', '\\(V_0 = V_{\\text{rms}}\\)'], 1),
    c('What is the standard mains AC frequency in Hong Kong?',
      ['25 Hz', '50 Hz', '60 Hz', '100 Hz'], 1),
  ]);
  PBAConcept.register('4F', '4F-cp-2', [
    c('Why does a transformer NOT work with a steady DC input?',
      ['DC melts the iron core', 'Steady DC creates no changing magnetic flux in the core', 'DC has too high frequency', 'DC reverses direction too fast'], 1),
    c('A step-up transformer has:',
      ['more turns on the secondary coil than on the primary', 'fewer turns on the secondary coil', 'equal turns on both coils', 'no iron core'], 0),
    c('Which is NOT a main cause of power loss in a real transformer?',
      ['Resistance (copper loss) in the coils', 'Eddy currents in the core', 'Magnetic flux leakage', 'Electrostatic shielding'], 3),
  ]);
  PBAConcept.register('4F', '4F-cp-3', [
    c('Electrical power is transmitted across long distances at very HIGH voltage mainly to:',
      ['increase the current in cables', 'reduce current and thus lower \\(I^2 R\\) heating loss', 'make cables glow brightly', 'increase cable resistance'], 1),
    c('In long-distance transmission, doubling the transmission voltage (same power) reduces cable power loss to:',
      ['one-half', 'one-quarter', 'one-eighth', 'unchanged'], 1),
    c('Why must a step-down transformer be used before electricity enters homes?',
      ['To raise voltage to 400 kV', 'To lower voltage to a safe level (220 V) for appliances', 'To convert AC to DC', 'To boost power above input'], 1),
  ]);
})();
