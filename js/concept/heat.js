'use strict';
(function () {
  if (typeof PBAConcept === 'undefined') return;

  /* 1A */
  PBAConcept.register("1A", "1A-c1", [
    { qid: "heat-celsius-c1-01", q: "Two water samples are at the same temperature, but one has a larger mass. What is true about their particles?", options: ["Particles in both have equal average kinetic energy","The larger sample's particles move faster on average","The smaller sample has more total internal energy","Both samples contain the same total internal energy"], answer: 0 },
    { qid: "heat-celsius-c1-02", q: "The lower fixed point of the Celsius scale is defined as the temperature of", options: ["ice taken directly from a domestic freezer","pure melting ice at any atmospheric pressure","pure melting ice at standard atmospheric pressure","any pure solid beginning to melt at atmospheric pressure"], answer: 2 },
    { qid: "heat-celsius-c1-03", q: "The upper fixed point of the Celsius scale is defined as the temperature of", options: ["water boiling in a sealed pressure cooker","steam above pure boiling water at standard pressure","steam above pure boiling water at any atmospheric pressure","pure water heated until it starts to evaporate"], answer: 1 },
    { qid: "heat-celsius-c1-04", q: "A liquid-in-glass thermometer is described as very sensitive. This means that", options: ["its readings are always completely accurate","it can measure a much wider temperature range","it responds very quickly when the temperature changes suddenly","a small temperature change gives a large column movement"], answer: 3 },
    { qid: "heat-celsius-c1-05", q: "Which property makes a liquid suitable for use in a liquid-in-glass thermometer?", options: ["It boils at a very low temperature","It expands regularly as the temperature rises","It is a good conductor of thermal energy","It has a very large specific heat capacity value"], answer: 1 },
  ]);
  PBAConcept.register("1A", "1A-c2", [
    { qid: "heat-celsius-c2-01", q: "The handle of a metal spoon standing in hot soup becomes warm. Energy travels along the spoon mainly because", options: ["particles vibrate and free electrons transfer energy","hot metal flows slowly towards the handle","radiation passes through the inside of the metal","convection currents circulate inside the solid spoon"], answer: 0 },
    { qid: "heat-celsius-c2-02", q: "A metal block and a wooden block are at the same room temperature, but the metal feels colder. This is because the metal", options: ["is actually at a lower temperature than wood","contains much less internal energy than wood","radiates thermal energy towards the hand more strongly","conducts energy away from the hand more quickly"], answer: 3 },
    { qid: "heat-celsius-c2-03", q: "A woollen blanket keeps a person warm mainly because the trapped air in the wool", options: ["generates heat energy inside the blanket","absorbs all the radiation from the body","is a poor conductor of thermal energy","moves rapidly and carries energy away"], answer: 2 },
    { qid: "heat-celsius-c2-04", q: "Copper is used for the base of a cooking pan because copper", options: ["has a large specific heat capacity","stores energy without changing temperature","expands very little when heated strongly","conducts thermal energy quickly and evenly"], answer: 3 },
  ]);
  PBAConcept.register("1A", "1A-c3", [
    { qid: "heat-celsius-c3-01", q: "Water in a beaker is heated from below. The warmer water rises mainly because it", options: ["is pushed upwards by the heating flame","becomes less dense than the cooler water","expands until it turns into steam","has particles that become lighter when heated"], answer: 1 },
    { qid: "heat-celsius-c3-02", q: "The freezer compartment is placed near the top of a refrigerator so that", options: ["cold air sinks and circulates through the cabinet","warm air stays trapped near the bottom instead","radiation from the freezer reaches the food","the compressor can conduct energy upwards"], answer: 0 },
    { qid: "heat-celsius-c3-03", q: "During the day, a sea breeze blows from the sea towards the land because", options: ["the sea surface heats up faster than land","cold air above the land sinks rapidly","land air rises; cooler sea air moves in","air above the sea rises and draws in land air"], answer: 2 },
    { qid: "heat-celsius-c3-04", q: "Which energy transfer cannot be explained by convection?", options: ["Warm air rising above a room heater","Ocean currents carrying warm water northwards","Energy from the Sun reaching the Earth","Cool air sinking inside a refrigerator"], answer: 2 },
  ]);
  PBAConcept.register("1A", "1A-c4", [
    { qid: "heat-celsius-c4-01", q: "Energy from the Sun reaches the Earth through empty space by", options: ["conduction through particles spread throughout space","convection currents in the vacuum","hot gases flowing from the Sun","electromagnetic waves called thermal radiation"], answer: 3 },
    { qid: "heat-celsius-c4-02", q: "Two identical cans of hot water, one dull black and one shiny silver, are left to cool. The dull black can cools faster because it", options: ["is a better emitter of thermal radiation","conducts energy through its wall more quickly","has a larger surface area exposed to air","loses more energy by conduction through air"], answer: 0 },
    { qid: "heat-celsius-c4-03", q: "A shiny silver surface is a poor absorber of thermal radiation because it", options: ["conducts the radiation away very quickly","reflects most radiation falling on it","emits radiation faster than black surfaces","absorbs radiation but emits it all immediately"], answer: 1 },
    { qid: "heat-celsius-c4-04", q: "The silvered walls of a vacuum flask help to keep a drink hot by", options: ["reducing energy loss by thermal radiation","stopping conduction through the vacuum","preventing convection currents in the liquid","reducing evaporation from the surface of the drink"], answer: 0 },
  ]);

  /* 1B */
  PBAConcept.register("1B", "1B-c1", [
    { qid: "heat-joule-c1-01", q: "A block is replaced by a same-material block with twice the mass. What happens to heat capacity and specific heat capacity?", options: ["Both quantities become twice as large","Heat capacity unchanged; specific heat capacity doubles","Heat capacity doubles; specific heat capacity unchanged","Both quantities stay exactly the same"], answer: 2 },
    { qid: "heat-joule-c1-02", q: "A substance has a large specific heat capacity. This means that", options: ["it always stores more energy than other substances","much energy is needed to raise 1 kg by 1 °C","its temperature rises quickly when energy is supplied","it conducts thermal energy very quickly"], answer: 1 },
    { qid: "heat-joule-c1-03", q: "Two objects of equal mass receive the same energy. One has a smaller temperature rise. That object has", options: ["a smaller specific heat capacity","a smaller heat capacity","a larger volume than the other object","a larger specific heat capacity"], answer: 3 },
    { qid: "heat-joule-c1-04", q: "Specific heat capacity is energy per unit mass per degree. Which unit is used for specific heat capacity?", options: ["J °C⁻¹","J kg⁻¹ °C⁻¹","J kg⁻¹","W kg⁻¹ °C⁻¹"], answer: 1 },
  ]);
  PBAConcept.register("1B", "1B-c2", [
    { qid: "heat-joule-c2-01", q: "In an electrical heating experiment, energy losses to the surroundings make the calculated specific heat capacity", options: ["larger than the true value","smaller than the true value","exactly equal to the true value","unchanged, because losses affect both measurements"], answer: 0 },
    { qid: "heat-joule-c2-02", q: "During an experiment to measure specific heat capacity, the liquid is stirred continuously in order to", options: ["increase energy supplied by the heater each second","prevent energy losses to the surroundings","reduce the specific heat capacity of the liquid","keep temperature uniform throughout the liquid"], answer: 3 },
    { qid: "heat-joule-c2-03", q: "A metal block is heated electrically to find its specific heat capacity. Insulating the block helps to", options: ["increase energy supplied by the heater","make the thermometer read more quickly","reduce energy loss to the surroundings","prevent the block expanding when heated"], answer: 2 },
    { qid: "heat-joule-c2-04", q: "Oil is put into the holes of a metal block around the heater and thermometer in order to", options: ["increase the heat capacity of the block","increase the sensitivity of the thermometer scale","reduce energy loss from the block surface","improve thermal contact with the whole block"], answer: 3 },
  ]);

  /* 1C */
  PBAConcept.register("1C", "1C-c1", [
    { qid: "heat-boyle-c1-01", q: "Boyle's law applies to a fixed mass of gas when its", options: ["pressure of the gas is kept fully constant","temperature of the gas stays constant","volume of the gas stays constant","density of the gas stays constant"], answer: 1 },
    { qid: "heat-boyle-c1-02", q: "A graph of volume against Celsius temperature for a gas at constant pressure extrapolates to zero volume at about", options: ["−273 °C","0 °C","−100 °C","273 °C"], answer: 0 },
    { qid: "heat-boyle-c1-03", q: "A fixed mass of gas in a rigid sealed container is heated. Its pressure increases because the pressure is proportional to", options: ["the Celsius temperature","the average separation between the gas molecules","the number of molecules increasing","the absolute temperature in kelvin"], answer: 3 },
    { qid: "heat-boyle-c1-04", q: "A gas at constant pressure is heated from 27 °C to 54 °C. Its volume will", options: ["double, because the Celsius temperature doubles","stay exactly the same","increase by a factor of exactly 327/300","decrease by a factor of 300/327"], answer: 2 },
    { qid: "heat-boyle-c1-05", q: "Which graph correctly shows Boyle's law for a fixed mass of gas at constant temperature?", options: ["p against V is a straight line through the origin","V against T in kelvin passes through the origin","p against T in kelvin passes through the origin","p against V is a curve falling as V increases"], answer: 3 },
  ]);

  /* 1D */
  PBAConcept.register("1D", "1D-c1", [
    { qid: "heat-boltzmann-c1-01", q: "The pressure exerted by a gas on its container walls is caused by", options: ["molecules attracting the walls towards them","molecules colliding with the walls and exerting forces","weight of the gas pressing downwards only","molecules repelling each other strongly"], answer: 1 },
    { qid: "heat-boltzmann-c1-02", q: "A fixed mass of gas in a sealed rigid container is heated. The pressure rises because the molecules", options: ["move faster, colliding harder and more often","become larger and take up more space","increase in number inside the container","spread further apart from each other when heated"], answer: 0 },
    { qid: "heat-boltzmann-c1-03", q: "In the ideal gas model, it is assumed that gas molecules", options: ["attract each other strongly at all distances","lose kinetic energy in every collision","have negligible volume and negligible intermolecular forces","all move with exactly the same speed"], answer: 2 },
    { qid: "heat-boltzmann-c1-04", q: "Hydrogen and oxygen gases are at the same temperature. Their molecules have", options: ["the same average molecular speed","the same root-mean-square momentum","the same average kinetic energy","the same molecular mass"], answer: 2 },
    { qid: "heat-boltzmann-c1-05", q: "A gas is compressed slowly at constant temperature and its pressure rises. The average kinetic energy of its molecules", options: ["increases because the volume decreases","decreases because collisions become frequent","increases as molecules are squeezed closer together","stays the same at constant temperature throughout"], answer: 3 },
  ]);

  /* 1E */
  PBAConcept.register("1E", "1E-c1", [
    { qid: "heat-black-c1-01", q: "Ice is melting at 0 °C while energy is supplied steadily. The supplied energy mainly", options: ["increases the average kinetic energy of particles","breaks particle bonds, raising potential energy","raises the temperature of the ice","decreases the average kinetic energy of particles"], answer: 1 },
    { qid: "heat-black-c1-02", q: "Water is boiling steadily. If the heater power is increased, the water will", options: ["boil more rapidly at the same temperature","reach a temperature above its boiling point","fall below its boiling point as it boils faster","need less latent heat for each kilogram vaporised"], answer: 0 },
    { qid: "heat-black-c1-03", q: "When steam condenses on a cold surface, energy is released because the particles", options: ["move faster after joining the liquid and warming it","gain kinetic energy from the cold surface they hit","lose potential energy as intermolecular forces draw them closer","spread further apart from each other in the liquid"], answer: 2 },
    { qid: "heat-black-c1-04", q: "On a cooling curve, a horizontal section during freezing shows that", options: ["no energy is being released by the substance","particles gain average kinetic energy as freezing proceeds","energy is released while temperature stays constant","particles have stopped moving during freezing"], answer: 2 },
  ]);
  PBAConcept.register("1E", "1E-c2", [
    { qid: "heat-black-c2-01", q: "Which statement about evaporation is correct?", options: ["It occurs only at boiling point","It occurs throughout the whole liquid volume","Bubbles must form inside the liquid","It occurs only at a liquid surface"], answer: 3 },
    { qid: "heat-black-c2-02", q: "A liquid cools down as it evaporates because", options: ["fastest particles escape, lowering average kinetic energy","slowest particles escape, leaving faster particles behind","energy is used only to warm the container walls","the remaining particles move closer together"], answer: 0 },
    { qid: "heat-black-c2-03", q: "Which change increases the rate of evaporation of water in a dish?", options: ["Covering the dish with a lid","Increasing surface area of the water","Making the surrounding air more humid","Lowering the temperature of the water"], answer: 1 },
    { qid: "heat-black-c2-04", q: "Boiling differs from evaporation because during boiling", options: ["bubbles form throughout the liquid at fixed temperature","particles escape only from the surface of the liquid","the temperature rises steadily all the time","no energy input is needed at all"], answer: 0 },
  ]);
  PBAConcept.register("1E", "1E-c3", [
    { qid: "heat-black-c3-01", q: "A heating curve for a solid has a horizontal section. This section represents the solid", options: ["absorbing energy while temperature rises slowly","cooling down to room temperature","changing state at constant temperature","losing energy while temperature falls slowly"], answer: 2 },
    { qid: "heat-black-c3-02", q: "In measuring the specific latent heat of fusion of ice electrically, energy losses make the calculated value", options: ["smaller than the true value","larger than the true value","exactly equal if the heater power is known","unchanged, because losses do not affect latent heat"], answer: 1 },
    { qid: "heat-black-c3-03", q: "In the ice-melting experiment, a control funnel of ice without a heater is used to", options: ["increase melting in the heated funnel","measure energy lost by the heater directly","collect water from the heated funnel","measure ice melted by the surroundings"], answer: 3 },
  ]);

})();
