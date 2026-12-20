'use strict';
(function () {
  if (typeof PBAConcept === 'undefined') return;
  const c = (q, options, answer) => ({ q, options, answer });

  /* 5A — Marie Curie (2 checkpoints, 10 qs) */
  PBAConcept.register('5A', '5A-cp-1', [
    c('Which type of nuclear radiation has the STRONGEST ionizing power in air?',
      ['Alpha (\\(\\alpha\\))', 'Beta (\\(\\beta\\))', 'Gamma (\\(\\gamma\\))', 'All are equal'], 0),
    c('Which material is just enough to stop beta (\\(\\beta\\)) particles?',
      ['A thin sheet of paper', 'A few millimetres of aluminium', '10 cm of lead only', 'Nothing can stop them'], 1),
    c('Which nuclear radiation passes straight through electric and magnetic fields undeflected?',
      ['Alpha particles', 'Beta particles', 'Gamma rays', 'Protons'], 2),
    c('In a uniform magnetic field, alpha and beta particles deflect:',
      ['in the same direction equally', 'in opposite directions, with beta curving much more tightly', 'straight along the field lines', 'alpha curves more tightly than beta'], 1),
    c('What is a beta-minus (\\(\\beta^-\\)) particle?',
      ['A helium nucleus', 'A high-speed electron emitted from the nucleus', 'An electromagnetic wave', 'A slow neutron'], 1),
  ]);
  PBAConcept.register('5A', '5A-cp-2', [
    c('Why does a Geiger–Müller (GM) tube still record occasional counts with no source nearby?',
      ['Tube is broken', 'Background radiation from rocks, cosmic rays and radon', 'Room light enters the tube', 'Mains electricity sparks inside'], 1),
    c('In a diffusion cloud chamber, thick, straight, short tracks are produced by:',
      ['alpha particles', 'beta particles', 'gamma rays', 'photons'], 0),
    c('Which safety practice minimizes radiation exposure when handling a radioactive source?',
      ['Holding it bare-handed close to the chest', 'Using long forceps and keeping exposure time short', 'Storing it in a paper envelope', 'Pointing it toward classmates'], 1),
    c('Why must a strongly radioactive source be stored inside a thick lead-lined box?',
      ['To keep it warm', 'To absorb penetrating gamma rays and reduce escaping radiation', 'To stop decay from happening', 'To make it lighter'], 1),
    c('Which radiation poses the GREATEST internal hazard if inhaled or swallowed?',
      ['Alpha', 'Beta', 'Gamma', 'Visible light'], 0),
  ]);

  /* 5B — Henri Becquerel (2 checkpoints, 6 qs) */
  PBAConcept.register('5B', '5B-cp-1', [
    c('Radioactive decay is described as random and spontaneous because it:',
      ['speeds up when heated strongly', 'cannot be predicted for a single nucleus or changed by external conditions', 'stops in strong magnetic fields', 'depends on chemical bonding'], 1),
    c('When a nucleus emits an alpha particle, its mass number \\(A\\) and atomic number \\(Z\\) change by:',
      ['\\(A-2,\\ Z-4\\)', '\\(A-4,\\ Z-2\\)', '\\(A,\\ Z+1\\)', '\\(A,\\ Z\\)'], 1),
    c('When a nucleus undergoes beta-minus decay, its atomic number \\(Z\\):',
      ['decreases by 2', 'decreases by 1', 'increases by 1 while \\(A\\) stays unchanged', 'stays completely unchanged'], 2),
  ]);
  PBAConcept.register('5B', '5B-cp-2', [
    c('The half-life of a radioactive isotope is the time taken for:',
      ['all nuclei to decay', 'half of the undecayed nuclei to decay', 'half the mass of the rock to vanish', 'the source to cool to half temperature'], 1),
    c('Why is a gamma emitter with a SHORT half-life (a few hours) chosen as a medical tracer?',
      ['It stays inside the body for decades', 'It escapes the body for detection and decays quickly to limit harm', 'It is blocked completely by skin', 'It has huge ionizing damage'], 1),
    c('Carbon-14 dating is mainly used to estimate the age of:',
      ['ancient metal swords', 'once-living organic remains (wood, bone)', 'volcanic glass from last week', 'modern plastics'], 1),
  ]);

  /* 5C — Albert Einstein (Nuclear Energy) (2 checkpoints, 6 qs) */
  PBAConcept.register('5C', '5C-cp-1', [
    c('In a nuclear fission reactor, a moderator (such as water or graphite) is used to:',
      ['absorb all neutrons and shut down the reactor', 'slow down fast neutrons so they can induce further fission', 'cool the outer walls', 'split uranium by heat'], 1),
    c('Control rods (made of boron or cadmium) regulate the chain reaction by:',
      ['emitting extra neutrons', 'absorbing excess neutrons', 'reflecting gamma rays', 'heating the steam turbine'], 1),
    c('Nuclear fission splits a heavy nucleus (like U-235) into lighter nuclei and releases:',
      ['only chemical energy', 'neutrons and huge binding energy from mass defect', 'electrons only', 'helium fuel'], 1),
  ]);
  PBAConcept.register('5C', '5C-cp-2', [
    c('Nuclear fusion requires extremely high temperature and pressure mainly to:',
      ['freeze the hydrogen fuel', 'overcome electrostatic repulsion between positively charged nuclei', 'break apart uranium atoms', 'stop gamma radiation'], 1),
    c('The energy released in nuclear fission and fusion comes from:',
      ['creation of new protons', 'a small decrease in total mass converted via \\(\\Delta E = \\Delta m c^2\\)', 'combustion of oxygen', 'frictional heating'], 1),
    c('Compared to fission, a key advantage of nuclear fusion is that it:',
      ['runs easily at room temperature', 'produces far less long-lived radioactive waste and uses abundant light fuel', 'needs uranium-235 ore', 'releases less energy per kg'], 1),
  ]);

  /* E2A — Albert Einstein (Photoelectric Effect) (2 checkpoints, 8 qs) */
  PBAConcept.register('E2A', 'E2A-cp-1', [
    c('In the photoelectric effect, photoelectrons are emitted ONLY if the incident light frequency is:',
      ['below the threshold frequency', 'at or above the threshold frequency \\(f_0\\)', 'extremely bright regardless of colour', 'infrared'], 1),
    c('Which observation of the photoelectric effect CANNOT be explained by classical wave theory?',
      ['Light carries energy', 'Instantaneous emission even at very dim intensity when \\(f > f_0\\)', 'Metals conduct electricity', 'Light reflects off metal'], 1),
    c('According to Einstein’s photon model, the energy of one photon equals:',
      ['\\(hc\\)', '\\(hf\\)', '\\(h/f\\)', '\\(mv^2\\)'], 1),
    c('Increasing the intensity of light (keeping frequency \\(f > f_0\\) fixed) increases the:',
      ['maximum KE of emitted electrons', 'work function of the metal', 'rate of electron emission (photocurrent)', 'threshold frequency'], 2),
    c('The work function \\(\\phi\\) of a metal is the:',
      ['minimum energy needed to eject an electron from the metal surface', 'maximum energy of a photon', 'kinetic energy of a resting electron', 'stopping voltage times mass'], 0),
  ]);
  PBAConcept.register('E2A', 'E2A-cp-2', [
    c('The stopping potential \\(V_s\\) depends on the incident light’s:',
      ['intensity only', 'frequency and the metal’s work function', 'beam width', 'exposure time'], 1),
    c('On a graph of maximum KE (\\(K_{\\max}\\)) against frequency \\(f\\), the slope of the straight line equals:',
      ['the work function \\(\\phi\\)', 'Planck’s constant \\(h\\)', 'the threshold frequency \\(f_0\\)', 'the speed of light \\(c\\)'], 1),
    c('Making the incident light brighter (same frequency) changes the stopping potential \\(V_s\\) by:',
      ['doubling it', 'halving it', 'leaving it unchanged', 'making it zero'], 2),
  ]);

  /* E2B — Niels Bohr (2 checkpoints, 8 qs) */
  PBAConcept.register('E2B', 'E2B-cp-1', [
    c('In Rutherford’s gold foil experiment, most alpha particles passed straight through because:',
      ['alpha particles are neutral', 'atoms are mostly empty space', 'gold foil is magnetic', 'electrons stop alpha particles'], 1),
    c('A tiny fraction of alpha particles deflected through large angles (> 90°), showing that the atom has a:',
      ['uniform positive pudding', 'tiny, dense, positively charged nucleus', 'hollow core', 'large negative nucleus'], 1),
    c('What keeps the nucleus from flying apart despite proton–proton repulsion?',
      ['Gravitational attraction', 'Strong nuclear force at very short range', 'Electrostatic attraction from electrons', 'Magnetic force'], 1),
  ]);
  PBAConcept.register('E2B', 'E2B-cp-2', [
    c('According to Bohr’s atomic model, electrons in stable orbits:',
      ['radiate energy continuously and spiral in', 'have discrete quantized energy levels without radiating', 'sit inside the nucleus', 'can hold any continuous energy'], 1),
    c('An emission line spectrum is produced when excited electrons:',
      ['jump UP to higher energy levels', 'drop DOWN to lower energy levels, emitting specific photons', 'leave the atom completely', 'collide elastically'], 1),
    c('Why do atomic spectra show sharp lines instead of a continuous rainbow?',
      ['Glass prisms filter colours out', 'Energy transitions occur only between discrete energy levels', 'Atoms only absorb red light', 'Temperature is constant'], 1),
    c('The ionization energy of a hydrogen atom in its ground state (\\(-13.6\\ \\text{eV}\\)) is:',
      ['\\(-13.6\\ \\text{eV}\\)', '\\(10.2\\ \\text{eV}\\)', '\\(13.6\\ \\text{eV}\\)', '\\(0\\ \\text{eV}\\)'], 2),
    c('An absorption spectrum appears as:',
      ['bright coloured lines on a dark background', 'dark lines on a continuous bright spectrum', 'pure white light', 'one red line only'], 1),
  ]);

  /* E2C — Louis de Broglie (2 checkpoints, 6 qs) */
  PBAConcept.register('E2C', 'E2C-cp-1', [
    c('Electron diffraction through a thin graphite sheet provides direct evidence that electrons exhibit:',
      ['pure particle behaviour only', 'wave-like properties (matter waves)', 'magnetic monopole behaviour', 'zero momentum'], 1),
    c('A transmission electron microscope (TEM) achieves far higher resolution than a light microscope because high-speed electrons have:',
      ['longer wavelength than visible light', 'much shorter de Broglie wavelength, reducing diffraction blur', 'brighter colour', 'zero charge'], 1),
    c('According to \\(\\lambda = h/p\\), increasing a particle’s momentum makes its de Broglie wavelength:',
      ['longer', 'shorter', 'unchanged', 'infinite'], 1),
  ]);
  PBAConcept.register('E2C', 'E2C-cp-2', [
    c('One nanometre (1 nm) is equal to:',
      ['\\(10^{-3}\\ \\text{m}\\)', '\\(10^{-6}\\ \\text{m}\\)', '\\(10^{-9}\\ \\text{m}\\)', '\\(10^{-12}\\ \\text{m}\\)'], 2),
    c('A key reason nanoparticles behave differently from bulk materials is their extremely large:',
      ['mass per atom', 'surface-area-to-volume ratio', 'gravitational pull', 'melting point always'], 1),
    c('Which property of a metal wire becomes notably different when scaled down to nanometres?',
      ['Its atomic number', 'Its colour/optical and chemical reactivity properties', 'Its gravitational constant', 'Its electron charge'], 1),
  ]);

  /* E3A — Johann Heinrich Lambert (2 checkpoints, 8 qs) */
  PBAConcept.register('E3A', 'E3A-cp-1', [
    c('Luminous efficacy of a lamp is measured in:',
      ['watts (W)', 'lumens per watt (lm W⁻¹)', 'lux (lx)', 'joules (J)'], 1),
    c('If the distance from a small point lamp to a desk doubles, the illuminance on the desk becomes:',
      ['half as large', 'one-quarter as large', 'twice as large', 'unchanged'], 1),
    c('Which lamp typically has the HIGHEST luminous efficacy and lowest heat waste?',
      ['Filament incandescent bulb', 'Halogen bulb', 'LED lamp', 'Oil lantern'], 2),
    c('Illuminance is maximized when light rays strike a surface:',
      ['parallel to the surface (90° from normal)', 'perpendicular to the surface (0° from normal)', 'at 45° from normal', 'from behind the surface'], 1),
    c('The lumen (lm) measures a lamp’s:',
      ['electrical power input', 'total visible light output (luminous flux)', 'surface temperature', 'wire resistance'], 1),
  ]);
  PBAConcept.register('E3A', 'E3A-cp-2', [
    c('An induction cooker heats a steel pan directly by generating ______ in the pan base.',
      ['microwave resonance', 'eddy currents from a changing magnetic field', 'infrared flames', 'conduction from a hot glass top'], 1),
    c('Why will a glass pot NOT heat up on an induction cooker?',
      ['Glass reflects heat', 'Glass is an electrical insulator, so no eddy currents form', 'Glass melts instantly', 'Glass is magnetic'], 1),
    c('The coefficient of performance (COP) of a heat pump or air conditioner can exceed 1 because it:',
      ['creates energy from nothing', 'transfers existing thermal energy using electrical work', 'violates energy conservation', 'has zero friction'], 1),
  ]);

  /* E3B — Jean-Baptiste Joseph Fourier (2 checkpoints, 6 qs) */
  PBAConcept.register('E3B', 'E3B-cp-1', [
    c('A building wall with a LOWER thermal transmittance (\\(U\\)-value) provides:',
      ['faster heat transfer', 'better thermal insulation', 'higher electricity bill', 'more radiation gain'], 1),
    c('Overall Thermal Transfer Value (OTTV) of a building envelope measures the average rate of:',
      ['airflow through corridors', 'heat gain into a building per unit envelope area', 'rainwater absorption', 'daylight reflection'], 1),
    c('Double-glazed windows reduce heat gain/loss mainly by trapping a layer of:',
      ['solid metal', 'still air (or argon) between panes to reduce conduction', 'liquid water', 'black paint'], 1),
  ]);
  PBAConcept.register('E3B', 'E3B-cp-2', [
    c('Compared to a petrol engine car, an electric vehicle (EV) converts a much higher fraction of energy to motion because:',
      ['electric motors waste far less heat than internal combustion engines', 'batteries weigh zero', 'EVs have no air drag', 'electricity has zero cost'], 0),
    c('Regenerative braking in an EV or hybrid car works by:',
      ['running the electric motor as a generator to recharge the battery', 'heating up brake pads with friction', 'locking the wheels suddenly', 'injecting extra fuel'], 0),
    c('In a hybrid car, the petrol engine works most efficiently by:',
      ['idling at red lights constantly', 'operating near its optimal speed while the motor assists during starts', 'replacing the battery entirely', 'running backwards downhill'], 1),
  ]);

  /* E3C — Albert Betz (2 checkpoints, 6 qs) */
  PBAConcept.register('E3C', 'E3C-cp-1', [
    c('Why is a real wind turbine unable to extract 100% of the kinetic energy from the wind?',
      ['Air must still leave behind the blades; otherwise airflow stops', 'Wind carries no energy', 'Friction creates extra wind', 'Blades are too light'], 0),
    c('A major practical limitation of solar panels and wind turbines is that they:',
      ['emit large amounts of CO₂ while running', 'are intermittent and depend on weather/daylight', 'use uranium fuel', 'have infinite efficiency'], 1),
    c('In a hydroelectric dam, the primary energy transformation is:',
      ['chemical → thermal → electrical', 'gravitational PE → KE → electrical', 'nuclear → light → electrical', 'elastic PE → sound'], 1),
  ]);
  PBAConcept.register('E3C', 'E3C-cp-2', [
    c('Which statement accurately compares nuclear power with coal-fired power?',
      ['Nuclear releases far more CO₂ during operation', 'Nuclear produces very low CO₂ in operation but generates long-lived radioactive waste', 'Coal produces no greenhouse gases', 'Nuclear requires burning oxygen'], 1),
    c('The main environmental problem with burning fossil fuels for electricity is:',
      ['radioactive fallout', 'greenhouse gas (CO₂) emissions driving climate change', 'depletion of nitrogen in air', 'excessive noise only'], 1),
    c('Which strategy improves sustainability of a city’s energy supply?',
      ['Relying solely on coal plants', 'Combining renewable energy, energy efficiency and storage', 'Using incandescent lamps everywhere', 'Removing building insulation'], 1),
  ]);
})();
