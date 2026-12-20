'use strict';
(function () {
  if (typeof PBAConcept === 'undefined') return;
  const c = (q, options, answer) => ({ q, options, answer });

  /* 3A — Willebrord Snellius (5 checkpoints, 17 qs) */
  PBAConcept.register('3A', '3A-cp-1', [
    c('In reflection from a plane mirror, the angle of incidence is measured between the incident ray and the:',
      ['mirror surface', 'reflected ray', 'normal', 'horizon'], 2),
    c('The image formed by a plane mirror is always:',
      ['real, inverted and magnified', 'virtual, erect and same size', 'real, erect and diminished', 'virtual, inverted and same size'], 1),
    c('If you step 1 m closer to a plane mirror, the distance between you and your image decreases by:',
      ['0.5 m', '1 m', '2 m', '4 m'], 2),
  ]);
  PBAConcept.register('3A', '3A-cp-2', [
    c('When light travels from air into glass obliquely, it bends:',
      ['away from the normal and speeds up', 'towards the normal and slows down', 'straight through unchanged', 'away from the normal and slows down'], 1),
    c('When light enters water from air, which property remains constant?',
      ['Speed', 'Wavelength', 'Frequency', 'Direction'], 2),
    c('A glass prism splits white light into a spectrum mainly because:',
      ['violet light slows down and bends more than red light', 'red light has higher frequency', 'all colours have the same refractive index', 'light reflects differently off air'], 0),
  ]);
  PBAConcept.register('3A', '3A-cp-3', [
    c('Total internal reflection (TIR) can only occur when light travels from:',
      ['air to glass', 'optically denser to less dense medium at \\(\\theta_i > c\\)', 'less dense to denser medium at \\(\\theta_i < c\\)', 'any medium at 0°'], 1),
    c('Optical fibres carry light pulses long distances with minimal loss using:',
      ['diffraction', 'polarization', 'total internal reflection', 'dispersion'], 2),
    c('A material with a higher refractive index has a:',
      ['larger critical angle', 'smaller critical angle', 'critical angle of 90°', 'zero critical angle'], 1),
  ]);
  PBAConcept.register('3A', '3A-cp-4', [
    c('Which statement correctly contrasts a real image and a virtual image?',
      ['A real image cannot be captured on a screen', 'A virtual image is formed by actual intersection of rays', 'A real image can be projected onto a screen', 'Virtual images are always inverted'], 2),
    c('To use a convex lens as a magnifying glass, the object must be placed:',
      ['beyond \\(2F\\)', 'at \\(2F\\)', 'between \\(F\\) and \\(2F\\)', 'inside the focal length (\\(u < f\\))'], 3),
    c('An object placed at \\(2F\\) in front of a convex lens forms an image that is:',
      ['real, inverted and same size', 'real, inverted and magnified', 'virtual, erect and magnified', 'at infinity'], 0),
    c('If the lower half of a convex lens is covered with black paper, the real image on the screen:',
      ['loses its bottom half', 'loses its top half', 'remains complete but becomes dimmer', 'disappears completely'], 2),
    c('A convex lens forms a real image of a distant tree at:',
      ['the optical centre', 'its focal plane', '\\(2F\\)', 'infinity'], 1),
  ]);
  PBAConcept.register('3A', '3A-cp-5', [
    c('A concave (diverging) lens always produces an image that is:',
      ['real, inverted and diminished', 'virtual, erect and diminished', 'virtual, erect and magnified', 'real, erect and same size'], 1),
    c('Which lens is used in spectacles to correct short-sightedness (myopia)?',
      ['Convex lens', 'Concave lens', 'Plane glass', 'Cylindrical mirror'], 1),
    c('In a film projector, the slide is placed just beyond \\(F\\) of a convex lens to form a:',
      ['virtual, erect, magnified image', 'real, inverted, magnified image', 'real, inverted, diminished image', 'virtual, diminished image'], 1),
  ]);

  /* 3B — Christiaan Huygens (Waves) (4 checkpoints, 16 qs) */
  PBAConcept.register('3B', '3B-cp-1', [
    c('In a transverse wave, particles of the medium vibrate:',
      ['parallel to wave travel', 'perpendicular to wave travel', 'in circles only', 'along with the energy indefinitely'], 1),
    c('Which wave is longitudinal?',
      ['Light wave', 'Water ripple', 'Sound wave in air', 'Radio wave'], 2),
    c('As a wave travels across a pond, what is transported by the wave?',
      ['Water molecules from bank to bank', 'Energy without net transfer of matter', 'Air pressure only', 'Mass continuously'], 1),
  ]);
  PBAConcept.register('3B', '3B-cp-2', [
    c('From a displacement–distance (\\(s\\)–\\(d\\)) graph of a wave, you can read directly:',
      ['period and amplitude', 'wavelength and amplitude', 'frequency and speed', 'wave energy only'], 1),
    c('From a displacement–time (\\(s\\)–\\(t\\)) graph of one particle, you can read directly:',
      ['wavelength', 'period and amplitude', 'wave speed', 'distance to source'], 1),
    c('Two particles separated by one full wavelength along a progressive wave are:',
      ['in antiphase (180° out of phase)', 'in phase (0° phase difference)', '90° out of phase', 'at zero amplitude always'], 1),
    c('For a wave travelling right, a particle just to the right of a crest is moving:',
      ['downwards', 'upwards', 'to the right', 'remaining stationary'], 1),
    c('In a longitudinal wave, a compression is a region of:',
      ['minimum pressure and lowest density', 'maximum pressure and highest density', 'zero displacement always', 'no energy'], 1),
  ]);
  PBAConcept.register('3B', '3B-cp-3', [
    c('When water waves enter shallower water, their speed and wavelength:',
      ['both increase', 'both decrease while frequency stays constant', 'frequency decreases while speed stays constant', 'remain completely unchanged'], 1),
    c('Significant diffraction of a wave through a gap occurs when the gap width is:',
      ['much larger than the wavelength', 'comparable to or smaller than the wavelength', 'zero', 'independent of wavelength'], 1),
    c('After a wave reflects from a straight barrier, its wavelength and speed:',
      ['double', 'halve', 'remain unchanged', 'drop to zero'], 2),
  ]);
  PBAConcept.register('3B', '3B-cp-4', [
    c('By the principle of superposition, when two pulses overlap, the resultant displacement equals the:',
      ['product of displacements', 'vector sum of individual displacements', 'larger displacement only', 'average speed'], 1),
    c('Destructive interference occurs where two coherent waves in phase arrive with a path difference of:',
      ['\\(0\\)', '\\(\\lambda\\)', '\\(\\frac{1}{2}\\lambda\\)', '\\(2\\lambda\\)'], 2),
    c('Two sources are coherent if they have the same frequency and:',
      ['equal amplitude only', 'a constant phase difference', 'travel in opposite directions', 'different wavelengths'], 1),
    c('In a stationary wave, points that always stay at zero displacement are called:',
      ['antinodes', 'nodes', 'crests', 'compressions'], 1),
    c('The distance between two adjacent nodes in a stationary wave is:',
      ['\\(\\lambda/4\\)', '\\(\\lambda/2\\)', '\\(\\lambda\\)', '\\(2\\lambda\\)'], 1),
  ]);

  /* 3C — Thomas Young (2 checkpoints, 8 qs) */
  PBAConcept.register('3C', '3C-cp-1', [
    c('Why does Young’s double-slit experiment pass light through a single slit before the double slit?',
      ['To absorb ultraviolet light', 'To produce coherent light at the two slits', 'To double the light frequency', 'To polarize the light vertically'], 1),
    c('In Young’s double-slit setup, replacing red light with blue light makes the fringes:',
      ['wider apart', 'closer together', 'disappear completely', 'same spacing'], 1),
    c('Increasing the distance \\(D\\) from the double slit to the screen makes the fringe separation:',
      ['smaller', 'larger', 'unchanged', 'zero'], 1),
    c('Decreasing the slit separation \\(a\\) causes the interference fringes to become:',
      ['narrower', 'wider apart', 'completely dark', 'redder'], 1),
    c('When white light illuminates a double slit, the central fringe is:',
      ['black', 'white', 'pure blue', 'pure red'], 1),
  ]);
  PBAConcept.register('3C', '3C-cp-2', [
    c('Compared to a double slit, a diffraction grating produces bright maxima that are:',
      ['dimmer and blurrier', 'much sharper and brighter', 'equally faint', 'missing the central fringe'], 1),
    c('When white light passes through a diffraction grating, in the 1st-order spectrum which colour bends MOST?',
      ['Violet', 'Blue', 'Green', 'Red'], 3),
    c('Using a grating with more lines per millimetre causes the diffraction angles of maxima to:',
      ['decrease', 'increase', 'stay identical', 'become zero'], 1),
  ]);

  /* 3D — Lord Rayleigh (3 checkpoints, 9 qs) */
  PBAConcept.register('3D', '3D-cp-1', [
    c('Why can sound waves NOT travel through outer space?',
      ['Space is too cold', 'Sound needs a material medium to propagate', 'Gravity blocks sound', 'Sound has no frequency in space'], 1),
    c('Sound generally travels fastest in:',
      ['gases (like air)', 'liquids (like water)', 'solids (like steel)', 'a vacuum'], 2),
    c('What is the approximate audible frequency range for a healthy human ear?',
      ['2 Hz – 200 Hz', '20 Hz – 20 kHz', '200 Hz – 200 kHz', '2 kHz – 2 MHz'], 1),
  ]);
  PBAConcept.register('3D', '3D-cp-2', [
    c('An echo is produced by the ______ of sound waves off a hard surface.',
      ['refraction', 'diffraction', 'reflection', 'interference'], 2),
    c('Ultrasound (above 20 kHz) is useful for foetal scanning because it:',
      ['is ionizing radiation', 'reflects safely off soft-tissue boundaries with good resolution', 'travels faster than light', 'heats bones rapidly'], 1),
    c('Why is a concert hall lined with soft curtains and carpets?',
      ['To increase echoes', 'To absorb sound and reduce reverberation', 'To raise the pitch of music', 'To speed up sound waves'], 1),
  ]);
  PBAConcept.register('3D', '3D-cp-3', [
    c('The pitch of a musical note is determined by the sound wave’s:',
      ['amplitude', 'frequency', 'speed', 'intensity'], 1),
    c('Increasing the amplitude of a sound wave while keeping frequency fixed makes the sound:',
      ['higher pitched', 'louder', 'lower pitched', 'travel faster'], 1),
    c('A violin and a flute playing the same note at the same volume sound different because they differ in:',
      ['pitch', 'loudness', 'quality (waveform / harmonics)', 'speed'], 2),
  ]);

  /* 3E — Heinrich Hertz (2 checkpoints, 6 qs) */
  PBAConcept.register('3E', '3E-cp-1', [
    c('In a vacuum, all electromagnetic waves share the exact same:',
      ['wavelength', 'frequency', 'speed (\\(3\\times 10^8\\ \\text{m s}^{-1}\\))', 'photon energy'], 2),
    c('Which EM spectrum order goes from LOWEST frequency to HIGHEST frequency?',
      ['Gamma, X-ray, UV, Visible, IR, Microwave, Radio', 'Radio, Microwave, IR, Visible, UV, X-ray, Gamma', 'Visible, IR, Radio, UV, Gamma', 'Microwave, Radio, IR, Visible, UV, X-ray, Gamma'], 1),
    c('Unlike sound waves, all electromagnetic waves are:',
      ['longitudinal waves', 'transverse waves that can travel through vacuum', 'mechanical waves', 'unable to diffract'], 1),
  ]);
  PBAConcept.register('3E', '3E-cp-2', [
    c('Which EM wave is used in TV remote controls and thermal imaging cameras?',
      ['Ultraviolet', 'Infrared', 'X-ray', 'Gamma ray'], 1),
    c('Which EM wave can penetrate soft tissue to image bones, while being absorbed by denser bone?',
      ['Microwave', 'Infrared', 'X-ray', 'Radio wave'], 2),
    c('Excessive exposure to which EM wave is a primary cause of skin cancer and sunburn?',
      ['Radio wave', 'Microwave', 'Infrared', 'Ultraviolet'], 3),
  ]);
})();
