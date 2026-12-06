// GM 5L40-E (RPO M82) gear train, from research/transmission.md.
// One compound (Ravigneaux-type) planetary set: a rear input sun and a front input sun, one input and reaction
// carrier with rear short, long and front short pinions, a reaction internal gear (front) and the rear internal gear
// (to the output shaft). Willis relations use the lever constants that reproduce the factory ratios:
// k1 = 3.42 (rear ring / rear sun), k2 = 3.03 (rear ring / front sun), k3 = 1.00 (rear ring / reaction ring).
// 3rd and 5th were not used to fit them and come out at 1.60 and 0.75, matching the factory figures.
export const TRANS = {
  input: 'turbine',
  output: 'output',
  members: ['turbine', 'rearSun', 'frontSun', 'carrier', 'reactionRing', 'output'],
  willis: [
    { a: 'rearSun', b: 'output', c: 'carrier', k: 3.42 },        // rear sun -> rear short pinion -> long pinion -> rear ring
    { a: 'frontSun', b: 'output', c: 'carrier', k: -3.03 },      // front sun -> long pinion -> rear ring
    { a: 'reactionRing', b: 'output', c: 'carrier', k: -1.0 },   // reaction ring <- front short pinion <- long pinion -> rear ring
  ],
  // What actually ties members together in each range (sprags that overrun are left out).
  locks: {
    P: [], N: [],
    R: [['turbine', 'frontSun'], ['carrier']],
    1: [['turbine', 'rearSun'], ['carrier']],
    2: [['turbine', 'rearSun'], ['reactionRing']],
    3: [['turbine', 'rearSun'], ['frontSun']],
    4: [['turbine', 'rearSun'], ['turbine', 'carrier']],
    5: [['turbine', 'carrier'], ['frontSun']],
  },
  // Factory Range Reference: clutches applied, and sprags holding (D1 shown as launched from a stop).
  chart: {
    P: [], N: [],
    R: ['reverse clutch', 'low and reverse clutch'],
    1: ['forward clutch', 'coast clutch', 'low and reverse clutch'],
    2: ['forward clutch', 'coast clutch', '2nd clutch'],
    3: ['forward clutch', 'coast clutch', 'intermediate clutch', '2nd clutch'],
    4: ['direct clutch', 'forward clutch', 'coast clutch', 'intermediate clutch', '2nd clutch'],
    5: ['direct clutch', 'forward clutch', 'overdrive clutch', 'intermediate clutch', '2nd clutch'],
  },
  holding: {
    P: [], N: [], R: [],
    1: ['forward sprag', 'low sprag'],
    2: ['forward sprag', '2nd sprag'],
    3: ['forward sprag', 'intermediate sprag'],
    4: ['forward sprag'],
    5: [],
  },
  // Factory Transmission General Specifications, 5L40 column (RPO M82).
  ratios: { 1: 3.42, 2: 2.21, 3: 1.6, 4: 1.0, 5: 0.75, R: 3.03 },
};
