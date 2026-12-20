'use strict';
(function () {
  if (typeof PBAConcept === 'undefined') return;
  const c = (q, options, answer) => ({ q, options, answer });

  /* 2A — Galileo Galilei (3 checkpoints, 11 qs) */
  PBAConcept.register('2A', '2A-cp-1', [
    c('Which quantity is a vector?',
      ['Distance', 'Speed', 'Displacement', 'Mass'], 2),
    c('A runner finishes one full lap on a 400 m track. Her displacement is:',
      ['400 m', '200 m', '0 m', '800 m'], 2),
    c('An object slows down while moving to the right. Its acceleration points:',
      ['to the right', 'to the left', 'vertically upwards', 'nowhere (zero)'], 1),
  ]);
  PBAConcept.register('2A', '2A-cp-2', [
    c('The slope of a displacement–time (\\(s\\)–\\(t\\)) graph gives the:',
      ['acceleration', 'velocity', 'distance travelled', 'net force'], 1),
    c('The area under a velocity–time (\\(v\\)–\\(t\\)) graph represents:',
      ['acceleration', 'change in velocity', 'displacement', 'speed'], 2),
    c('A horizontal line above the time axis on a \\(v\\)–\\(t\\) graph shows:',
      ['an object at rest', 'uniform velocity', 'uniform acceleration', 'free fall'], 1),
    c('When a \\(v\\)–\\(t\\) graph crosses the time axis from positive to negative, the object:',
      ['has zero acceleration', 'stops forever', 'reverses direction', 'moves at constant speed'], 2),
    c('The area under an acceleration–time (\\(a\\)–\\(t\\)) graph gives the:',
      ['total distance', 'change in velocity', 'final displacement', 'impulse'], 1),
  ]);
  PBAConcept.register('2A', '2A-cp-3', [
    c('In a vacuum, a feather and a hammer dropped together from rest will:',
      ['hit the ground at the same time', 'the hammer lands first', 'the feather floats', 'fall at constant speed'], 0),
    c('At the highest point of a ball thrown straight up (no air resistance), its velocity and acceleration are:',
      ['\\(v = 0, a = 0\\)', '\\(v = 0, a = g\\) downwards', '\\(v = g, a = 0\\)', '\\(v = 0, a = g\\) upwards'], 1),
    c('A skydiver reaches terminal velocity when:',
      ['gravity drops to zero', 'air resistance equals weight', 'acceleration equals \\(g\\)', 'the parachute fully stops her'], 1),
  ]);

  /* 2B — Isaac Newton (4 checkpoints, 14 qs) */
  PBAConcept.register('2B', '2B-cp-1', [
    c('If the net force on a moving object is zero, it will:',
      ['slow down and stop', 'move at constant velocity', 'accelerate slowly', 'move in a circle'], 1),
    c('Passengers lurch forward when a bus brakes suddenly because of:',
      ['a forward force pushing them', 'inertia keeping them moving forward', 'gravity pulling forward', 'air resistance inside the bus'], 1),
    c('Inertia depends only on an object’s:',
      ['speed', 'weight', 'mass', 'volume'], 2),
  ]);
  PBAConcept.register('2B', '2B-cp-2', [
    c('According to Newton’s 2nd law, acceleration is always in the same direction as the:',
      ['velocity', 'net force', 'displacement', 'friction'], 1),
    c('Two forces of 8 N right and 3 N left act on a box. The net force is:',
      ['11 N right', '5 N left', '5 N right', '24 N right'], 2),
    c('If the same net force acts on a lighter trolley, its acceleration will be:',
      ['smaller', 'larger', 'unchanged', 'zero'], 1),
    c('A ball rests on a table. The normal reaction equals its weight because:',
      ['they are an action–reaction pair', 'net force on the ball is zero', 'the table pushes down', 'inertia cancels gravity'], 1),
    c('An object with constant speed around a circle has a non-zero net force because its:',
      ['mass changes', 'direction of velocity keeps changing', 'speed increases', 'inertia disappears'], 1),
  ]);
  PBAConcept.register('2B', '2B-cp-3', [
    c('A person stands on a scale in a lift accelerating upwards. The scale reading is:',
      ['less than true weight', 'equal to true weight', 'greater than true weight', 'zero'], 2),
    c('Which statement about static friction on a resting box is correct?',
      ['It always equals the maximum limiting friction', 'It matches the applied push until slipping begins', 'It acts in the same direction as the push', 'It depends strongly on contact area'], 1),
    c('A block slides down a smooth frictionless slope. The normal reaction from the slope is:',
      ['equal to \\(mg\\)', 'less than \\(mg\\)', 'greater than \\(mg\\)', 'zero'], 1),
  ]);
  PBAConcept.register('2B', '2B-cp-4', [
    c('Action and reaction forces in Newton’s 3rd law always:',
      ['act on the same object', 'act on two different objects', 'cancel each other out', 'have different magnitudes'], 1),
    c('A book lies on Earth’s surface. What is the reaction force to the book’s weight?',
      ['Normal force from the table on the book', 'Friction on the book', 'Gravitational pull of the book on Earth', 'Air pressure pushing up'], 2),
    c('A small car hits a heavy truck head-on. Compare the collision forces on each:',
      ['Car feels a larger force', 'Truck feels a larger force', 'Both feel forces of equal magnitude', 'Forces are zero after impact'], 2),
  ]);

  /* 2E — Archimedes (2 checkpoints, 6 qs) */
  PBAConcept.register('2E', '2E-cp-1', [
    c('The moment of a force increases when you push:',
      ['closer to the pivot', 'parallel to the lever arm', 'perpendicularly farther from the pivot', 'with a shorter spanner'], 2),
    c('If a force’s line of action passes right through the pivot, its moment about that pivot is:',
      ['maximum', 'zero', 'negative infinity', 'equal to the force'], 1),
    c('Using a longer crowbar helps lift a heavy rock because it:',
      ['creates energy', 'gives a larger moment for the same effort force', 'reduces the rock’s weight', 'removes friction'], 1),
  ]);
  PBAConcept.register('2E', '2E-cp-2', [
    c('A rigid body is in complete equilibrium when both:',
      ['velocity = 0 and mass = 0', 'net force = 0 and net moment = 0', 'action = reaction and speed = constant', 'PE = KE and weight = 0'], 1),
    c('A traffic cone is made with a wide heavy base mainly to:',
      ['raise its centre of gravity', 'lower its centre of gravity and increase stability', 'reduce its mass', 'increase air drag'], 1),
    c('An object topples over when the vertical line from its centre of gravity:',
      ['passes through the pivot', 'falls outside its base area', 'points straight up', 'crosses the centre of mass'], 1),
  ]);

  /* 2F — James Watt (3 checkpoints, 11 qs) */
  PBAConcept.register('2F', '2F-cp-1', [
    c('You hold a heavy suitcase completely still at waist height. The work done on the suitcase is:',
      ['positive', 'negative', 'zero', 'equal to its weight'], 2),
    c('When a force acts perpendicular to an object’s motion (like gravity on a horizontal floor), work done by it is:',
      ['maximum', 'zero', 'negative', 'always increasing'], 1),
    c('Two students climb the same stairs; Student A finishes in half the time. Compare their work and power:',
      ['Same work, A has twice the power', 'A does twice the work, same power', 'Same work and same power', 'A does half the work'], 0),
  ]);
  PBAConcept.register('2F', '2F-cp-2', [
    c('A pendulum swings freely in a vacuum. At the lowest point, its:',
      ['PE is maximum', 'KE is maximum', 'total energy is zero', 'KE equals PE always'], 1),
    c('If the speed of a car triples, its kinetic energy becomes:',
      ['3 times larger', '6 times larger', '9 times larger', 'unchanged'], 2),
    c('A ball rolls down a rough ramp. Its total mechanical energy (KE + PE):',
      ['increases', 'stays strictly constant', 'decreases as some becomes internal energy', 'drops to zero immediately'], 2),
    c('When a stretched spring launches a trolley on a smooth track, energy converts from:',
      ['KE to gravitational PE', 'elastic PE to KE', 'chemical energy to heat', 'nuclear energy to KE'], 1),
    c('Two identical balls are rolled down two different frictionless paths from the same height. Their speeds at the bottom are:',
      ['faster for the steeper path', 'faster for the longer path', 'equal', 'dependent on mass'], 2),
  ]);
  PBAConcept.register('2F', '2F-cp-3', [
    c('By the work–energy theorem, the work done by the net force on an object equals its change in:',
      ['gravitational PE', 'kinetic energy', 'temperature', 'momentum'], 1),
    c('A motor has an efficiency of 40%. What happens to the other 60% of input energy?',
      ['It is destroyed', 'It is dissipated mainly as heat and sound', 'It is stored as potential energy', 'It returns to the battery'], 1),
    c('Why can no real machine have an efficiency greater than 100%?',
      ['Because friction is always zero', 'Energy cannot be created out of nothing', 'Output power is always bigger', 'Mass decreases with use'], 1),
  ]);

  /* 2G — Christiaan Huygens (Mechanics) (3 checkpoints, 11 qs) */
  PBAConcept.register('2G', '2G-cp-1', [
    c('The area under a force–time (\\(F\\)–\\(t\\)) graph represents:',
      ['work done', 'power', 'impulse (change in momentum)', 'acceleration'], 2),
    c('Airbags and crumple zones protect passengers mainly by:',
      ['reducing the change in momentum', 'increasing the time of impact to lower average force', 'making the car stop instantaneously', 'absorbing all mass'], 1),
    c('A tennis ball bounces back off a wall at the same speed. Compared to sticking to the wall, the impulse is:',
      ['zero', 'half as large', 'the same', 'twice as large'], 3),
  ]);
  PBAConcept.register('2G', '2G-cp-2', [
    c('Total linear momentum of a system is conserved when:',
      ['kinetic energy is conserved', 'no external net force acts on the system', 'the objects stick together', 'friction is very large'], 1),
    c('Momentum is a vector quantity, which means during a head-on collision you must:',
      ['always add speeds ignoring direction', 'assign positive and negative signs to opposite directions', 'ignore the lighter object', 'use kinetic energy only'], 1),
    c('A cannon recoils backwards when firing a shell because:',
      ['gravity pushes it back', 'total momentum stays zero (equal and opposite momenta)', 'air resistance stops the shell', 'the shell pulls the cannon back'], 1),
    c('A rocket accelerates in empty space by:',
      ['pushing against air behind it', 'ejecting exhaust gas backwards, conserving momentum', 'repelling Earth’s magnetic field', 'increasing its total mass'], 1),
    c('A ball falls onto Earth. If you define the system as “ball + Earth”, its total momentum is:',
      ['zero always', 'conserved (ignoring external celestial pulls)', 'increasing downwards', 'lost to air drag'], 1),
  ]);
  PBAConcept.register('2G', '2G-cp-3', [
    c('In a perfectly elastic collision, which quantities are conserved?',
      ['Momentum only', 'Kinetic energy only', 'Both momentum and total kinetic energy', 'Neither'], 2),
    c('In an inelastic collision where two trolleys stick together, total KE after collision is:',
      ['equal to before', 'greater than before', 'less than before', 'always zero'], 2),
    c('A clay ball hits a stationary trolley and sticks to it. Some KE is converted mainly into:',
      ['gravitational PE', 'internal energy (heat) and sound', 'nuclear energy', 'light only'], 1),
  ]);

  /* 2C — René Descartes (2 checkpoints, 6 qs) */
  PBAConcept.register('2C', '2C-cp-1', [
    c('Ignoring air resistance, a bullet fired horizontally and one dropped from the same height:',
      ['hit the ground at the same time', 'dropped one lands first', 'fired one lands first', 'depends on bullet mass'], 0),
    c('In the “monkey and hunter” demo, the hunter should aim directly at the monkey because:',
      ['the dart travels in a straight line', 'both fall vertically with the same acceleration \\(g\\)', 'air pushes the dart upward', 'gravity cancels horizontal motion'], 1),
    c('Ignoring air resistance, the horizontal velocity component of a projectile:',
      ['increases steadily', 'decreases to zero at the top', 'remains constant throughout flight', 'reverses after the peak'], 2),
  ]);
  PBAConcept.register('2C', '2C-cp-2', [
    c('At the highest point of a projectile launched at an angle (no air drag), its speed is:',
      ['zero', 'equal to its horizontal velocity component', 'maximum', 'equal to its launch speed'], 1),
    c('At what launch angle (no air resistance) does a projectile reach maximum horizontal range on level ground?',
      ['30°', '45°', '60°', '90°'], 1),
    c('When air resistance is present, compared to a vacuum trajectory, a projectile has:',
      ['longer range and symmetric path', 'shorter range and steeper descent', 'higher peak height', 'constant horizontal speed'], 1),
  ]);

  /* 2D — Isaac Newton (Gravitation) (4 checkpoints, 12 qs) */
  PBAConcept.register('2D', '2D-cp-1', [
    c('For uniform circular motion, both centripetal force and acceleration point:',
      ['tangentially forward', 'radially outwards', 'towards the centre of the circle', 'vertically upwards'], 2),
    c('If the string breaks on a ball whirled horizontally in a circle, the ball flies off:',
      ['straight outwards along the radius', 'straight along the tangent', 'spiralling inwards', 'vertically up'], 1),
    c('Is “centripetal force” a separate new type of fundamental force?',
      ['Yes, created by rotation', 'No, it is the net force pointing toward the centre', 'Yes, equal to centrifugal force', 'Only in outer space'], 1),
  ]);
  PBAConcept.register('2D', '2D-cp-2', [
    c('Banking a highway curve helps cars turn safely because:',
      ['friction disappears', 'a component of normal reaction provides centripetal force', 'weight decreases on slopes', 'gravity pulls horizontally'], 1),
    c('At the top of a vertical loop-the-loop, a coaster stays on track if its minimum speed lets:',
      ['weight alone supply the required centripetal force', 'normal reaction equal zero and weight point up', 'friction cancel gravity', 'acceleration equal zero'], 0),
    c('In a conical pendulum swinging steadily, the horizontal component of tension provides the:',
      ['weight balance', 'centripetal force', 'frictional drag', 'gravitational pull'], 1),
  ]);
  PBAConcept.register('2D', '2D-cp-3', [
    c('If the distance between two masses doubles, their gravitational attraction becomes:',
      ['half as large', 'one-quarter as large', 'twice as large', 'four times as large'], 1),
    c('Gravitational field strength \\(g\\) at a point depends on:',
      ['the test mass placed there', 'the planet’s mass and distance from its centre', 'the planet’s temperature', 'air pressure'], 1),
    c('Why does Earth stay in orbit instead of falling straight into the Sun?',
      ['There is no gravity in space', 'Its sideways orbital velocity keeps it continuously falling around the Sun', 'Solar light pushes Earth back', 'Magnetic repulsion balances gravity'], 1),
  ]);
  PBAConcept.register('2D', '2D-cp-4', [
    c('Astronauts feel “weightless” inside an orbiting space station because:',
      ['gravity is zero at that altitude', 'both they and the station are in free fall together', 'air pressure cancels gravity', 'their mass becomes zero'], 1),
    c('A geostationary satellite must orbit above the:',
      ['North Pole', 'South Pole', 'equator, with a period of 24 hours', 'tropics, with a period of 12 hours'], 2),
    c('Compared to a low-Earth orbit satellite, a higher-orbit satellite moves:',
      ['faster with shorter period', 'slower with longer period', 'at the exact same speed', 'without centripetal force'], 1),
  ]);
})();
