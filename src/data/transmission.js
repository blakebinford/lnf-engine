// 5L40-E transmission in cutaway: case (sawn open on the top passenger side), torque converter, clutch packs, sprags,
// the compound planetary set, output shaft, parking pawl. Axial order follows the factory cross-section (research/
// transmission.md, image 836028683); radii and the way drums nest are drawn to show what joins what, not measured.
// Positions are in mm from the bellhousing face; every part sits at [0, 0, z0] on the crankshaft axis.
const E = (stage, dir, dist) => ({ stage, dir, dist });
const CUT = { x: 0, y: 0 };                                   // spinning parts are clipped by the same quadrant as the case
export const TRANS_LEN = 612;                                 // bell face to the end of the drive flange (scaled from the cross-section; estimated)
const PZ = { front: 439, rear: 472 };                         // planetary planes: reaction ring + front pinions, rear sun + rear ring
const RING_R = 80, Z_RING = 72, Z_SUN_R = 21, Z_SUN_F = 24, Z_LONG = 24, Z_SHORT = 14;
const M_ = (2 * RING_R) / Z_RING;                             // gear module, mm
const pr = (z) => (M_ * z) / 2;                               // pitch radius from tooth count
const A_LONG = RING_R - pr(Z_LONG);                           // long pinion orbit
const A_RS = pr(Z_SUN_R) + pr(Z_SHORT);                       // rear short pinion orbit
const A_FS = RING_R - pr(Z_SHORT);                            // front short pinion orbit
const angTo = (a, b, d) => Math.acos((a * a + b * b - d * d) / (2 * a * b));   // angle between two orbits for meshing pinions
const PH_RS = angTo(A_RS, A_LONG, pr(Z_SHORT) + pr(Z_LONG));
const PH_FS = -angTo(A_FS, A_LONG, pr(Z_SHORT) + pr(Z_LONG));
const pinionSet = (a, ph, z) => [0, 1, 2].map((i) => ({ pos: [a * Math.cos(ph + (i * 2 * Math.PI) / 3), a * Math.sin(ph + (i * 2 * Math.PI) / 3), z] }));

// Case outline (r, z), outer surface front to rear, then the inner surface back to the front.
const CASE_PTS = [
  [166, 0], [166, 10], [162, 12], [162, 112], [128, 158], [126, 494], [72, 508], [58, 590], [52, 594],
  [46, 594], [52, 586], [66, 502], [118, 488], [120, 160], [156, 110], [156, 12], [150, 8], [150, 0], [166, 0],
];

export function transmissionParts(z0, { radiatorPort } = {}) {
  const at = [0, 0, z0];
  const plates = (id, name, a, b, element, z, rIn, rOut, n, extra) => ({
    id, name, system: 'drivetrain',
    shape: { type: 'clutchPlates', rIn, rOut, n, t: n >= 5 ? 1.8 : 2.2, gap: n >= 5 ? 1 : 1.2, at: [0, 0, z] },
    spinShape: { type: 'clutchPlates', rIn, rOut, n, t: n >= 5 ? 1.8 : 2.2, gap: n >= 5 ? 1 : 1.2, phase: 1, at: [0, 0, z] },
    pos: at, cutQuadrant: CUT,
    explode: [E(5, [0, 0, 1], 300 + z * 0.8)],
    anim: { type: 'clutch', a, b, element },
    ...extra,
  });
  const sprag = (id, name, outer, inner, element, z, rIn, rOut, extra) => ({
    id, name, system: 'drivetrain',
    shape: { type: 'sprag', part: 'outer', rIn, rOut, w: 10, at: [0, 0, z] },
    spinShape: { type: 'sprag', part: 'inner', rIn, rOut, w: 10, at: [0, 0, z] },
    pos: at, cutQuadrant: CUT,
    explode: [E(5, [0, 0, 1], 300 + z * 0.8)],
    anim: { type: 'clutch', a: outer, b: inner, element },
    ...extra,
  });
  const member = (id, name, m, items, extra) => ({
    id, name, system: 'drivetrain', shape: { type: 'group', items }, pos: at, cutQuadrant: CUT,
    explode: [E(5, [0, 0, 1], 300 + (extra?.ez ?? 200))],
    anim: { type: 'drive', member: m },
    ...extra,
  });
  const drum = (r, z0_, z1, rIn, web, t = 3) => ({ type: 'drum', r, z0: z0_, z1, rIn, web, t });
  const parts = [
    {
      id: 'trans_case', name: '5L40-E transmission case (cutaway)', system: 'drivetrain', xray: true, doubleSide: true,
      shape: { type: 'group', items: [
        { type: 'cutLathe', pts: CASE_PTS, seg: 64, cut: [90, 180] },
        ...[...Array(10)].map((_, i) => i * 0.628 + 0.3).filter((a) => !(Math.cos(a) > 0 && Math.sin(a) > 0)).map((a) => ({ type: 'cyl', r: 6, h: 10, seg: 6, axis: 'z', at: [160 * Math.cos(a), 160 * Math.sin(a), 4], tone: 'metal' })),   // bell bolts (none in the cut-away quadrant)
        // pump body at the back of the bell, the overdrive clutch housing and the center support (all held by the case)
        { type: 'cutLathe', cut: [90, 180], seg: 48, capTone: 'cut', tone: 'mainDark', pts: [[22, 124], [150, 124], [150, 132], [120, 150], [30, 150], [22, 140], [22, 124]] },
        { type: 'cutLathe', cut: [90, 180], seg: 48, capTone: 'cut', tone: 'mainDark', pts: [[108, 296], [119, 296], [119, 350], [108, 350], [108, 296]] },
        { type: 'cutLathe', cut: [90, 180], seg: 48, capTone: 'cut', tone: 'mainDark', pts: [[108, 352], [119, 352], [119, 414], [74, 418], [74, 412], [108, 408], [108, 352]] },
        // oil pan with the valve body inside, drain plug
        { type: 'rbox', w: 232, h: 42, d: 330, r: 8, at: [0, -150, 322], tone: 'mainDark' },
        { type: 'box', w: 196, h: 26, d: 280, at: [0, -136, 322], tone: 'metal' },
        { type: 'cyl', r: 8, h: 8, seg: 6, at: [0, -174, 420], tone: 'metal' },
        // input and output speed sensors (in from below, inside the pan)
        { type: 'cyl', r: 8, h: 26, at: [0, -124, 172], tone: 'black' },
        { type: 'cyl', r: 8, h: 26, at: [40, -118, 472], tone: 'black' },
        // round harness pass-through connector (left, low, rear), cooler line fittings (left, front half), level plug, shift shaft and lever (right)
        { type: 'cyl', r: 15, h: 24, axis: 'x', at: [-128, -62, 452], tone: 'black' },
        { type: 'cyl', r: 7, h: 22, axis: 'x', at: [-128, -100, 212], tone: 'metal' },
        { type: 'cyl', r: 7, h: 22, axis: 'x', at: [-128, -100, 240], tone: 'metal' },
        { type: 'cyl', r: 9, h: 8, seg: 6, axis: 'x', at: [128, -40, 380], tone: 'metal' },
        { type: 'cyl', r: 8, h: 30, axis: 'x', at: [134, -96, 300], tone: 'steel' },
        { type: 'box', w: 8, h: 60, d: 16, at: [148, -70, 300], tone: 'steel' },
        // rear mount pad and rubber mount under the extension
        { type: 'box', w: 90, h: 16, d: 60, at: [0, -66, 552], tone: 'mainDark' },
        { type: 'cyl', r: 30, h: 30, at: [0, -88, 552], tone: 'rubber' },
      ] },
      pos: at,
      explode: [E(5, [1, 0.6, 0], 420)],
      feeds: { from: ['flexplate'], to: ['propshaft'] },
      desc: 'The aluminum case of the 5L40-E five-speed automatic, bolted to the back of the engine. The front is the bellhousing around the torque converter, the middle holds the clutch packs and the planetary gear set, and the tail (extension housing) carries the output shaft. The oil pan underneath covers the valve body, the solenoids and both speed sensors. There is no dipstick: the fluid level is checked at a plug on the side of the case. Drawn sawn open on the top passenger side so the inside shows.',
      symptoms: ['Fluid leaks at the pan, cooler fittings or extension seal', 'Burnt-smelling fluid', 'Slipping or harsh shifts when the fluid is low'],
      codes: ['P0700'],
      pn: '5L40-E, RPO M82 (serviced as an assembly)',
      source: 'SM (5L40-E, RPO M82; cross-section image 836028683; external components); overall length scaled from that image with the 245 mm turbine as reference; side positions of fittings inferred from drawings', confidence: 'sourced',
    },
    {
      id: 'torque_converter', name: 'Torque converter (cover and impeller)', system: 'drivetrain', cutQuadrant: CUT,
      shape: { type: 'group', items: [
        { type: 'lathe', axis: 'z', seg: 48, pts: [[22, 14], [126, 14], [132, 20], [132, 80], [129, 80], [129, 23], [124, 17], [22, 17], [22, 14]], tone: 'steel' },
        { type: 'converterHalf', R: 84, r: 38.5, vanes: 30, at: [0, 0, 80] },
        { type: 'cyl', r: 24, h: 14, axis: 'z', at: [0, 0, 8], tone: 'steel' },                     // pilot hub
        { type: 'cyl', r: 30, h: 34, axis: 'z', at: [0, 0, 134], tone: 'steel' },                   // pump drive hub
        { type: 'lathe', axis: 'z', seg: 40, pts: [[96, 22], [124, 22], [124, 25], [96, 25], [96, 22]], tone: 'copper' },   // lockup clutch lining
        ...[0, 1, 2, 3, 4, 5].map((i) => ({ type: 'box', w: 16, h: 14, d: 8, at: [112 * Math.cos(i * 1.047), 112 * Math.sin(i * 1.047), 9], tone: 'metal' })),
      ] },
      pos: at,
      explode: [E(5, [0, 0, -1], 120)],
      anim: { type: 'crank' },
      feeds: { from: ['flexplate'], to: ['converter_turbine'] },
      desc: 'Bolted to the flexplate, so it always turns at engine speed. Its rear half is the impeller: a ring of vanes that flings transmission fluid outward and into the turbine. The fluid coupling lets the engine idle while the car is stopped in gear. A lockup clutch inside the cover can lock the converter so nothing slips at cruise. The turbine inside it is about 245 mm across.',
      symptoms: ['Shudder at light throttle around 40-50 mph (lockup clutch)', 'Engine flares on takeoff', 'Overheated fluid'],
      codes: ['P0741', 'P0742'],
      pn: 'See GM catalog (about 26 lb per the SM)',
      source: 'SM (ECCC lockup converter, turbine diameter 245 mm); internal shapes estimated', confidence: 'sourced',
    },
    member('converter_turbine', 'Torque converter turbine', 'turbine', [
      { type: 'converterHalf', side: 'turbine', R: 84, r: 38.5, vanes: 28, at: [0, 0, 80] },
      { type: 'cyl', r: 28, h: 20, axis: 'z', at: [0, 0, 50], tone: 'steel' },
    ], {
      explode: [E(5, [0, 0, -1], 60)],
      feeds: { from: ['torque_converter'], to: ['input_shaft'] },
      desc: 'Faces the impeller inside the converter and is splined to the transmission input shaft. Fluid thrown by the impeller hits its curved vanes and turns it. With the lockup clutch applied it turns exactly with the engine; otherwise it slips a little behind. The model shows it locked.',
      symptoms: ['No drive in any gear if its splines strip'],
      codes: ['P0716', 'P0717'],
      pn: 'Part of the torque converter',
      source: 'SM (turbine diameter 245 mm); vane shapes estimated', confidence: 'sourced',
    }),
    {
      id: 'converter_stator', name: 'Torque converter stator', system: 'drivetrain',
      shape: { type: 'stator', rIn: 14, rHub: 26, rOut: 46, n: 16, at: [0, 0, 80] },
      pos: at,
      explode: [E(5, [0, 0, -1], 90)],
      anim: { type: 'drive', member: 'stator' },
      feeds: { from: ['converter_turbine'], to: ['torque_converter'] },
      desc: 'A small vaned wheel between the turbine and the impeller, on a one-way clutch. While the car pulls away it is held still and turns the returning fluid so it helps push the impeller: this multiplies engine torque. Once turbine speed catches up, it freewheels. The model holds it in 1st and Reverse and lets it turn in the higher gears.',
      symptoms: ['Weak takeoff if its one-way clutch slips', 'Overheating if it seizes'],
      codes: [],
      pn: 'Part of the torque converter',
      source: 'SM (converter components); behavior simplified', confidence: 'estimated',
    },
    member('input_shaft', 'Input shaft and clutch housings', 'turbine', [
      { type: 'cyl', r: 12, h: 170, axis: 'z', at: [0, 0, 122], tone: 'steel' },
      drum(110, 165, 250, 12, 'front'),                                                              // reverse clutch input housing 401
      ...[...Array(24)].map((_, i) => ({ type: 'box', w: 6, h: 4, d: 8, at: [112 * Math.cos(i * 0.2618), 112 * Math.sin(i * 0.2618), 171], rot: [0, 0, i * 15], tone: 'metal' })),  // speed sensor teeth
      drum(70, 200, 282, 12, 'front'),                                                               // input / forward and coast clutch housing 433
    ], {
      ez: 40,
      feeds: { from: ['converter_turbine'], to: ['forward_clutch', 'coast_clutch', 'direct_clutch', 'reverse_clutch'] },
      desc: 'The input shaft, splined to the turbine, carries two drums: the outer one (reverse clutch input housing) holds the direct and reverse clutch steel plates, and the inner one holds the forward and coast clutch steels. Everything here turns at turbine speed. The input speed sensor reads the teeth stamped on the outer drum.',
      symptoms: ['Input speed sensor codes if the tone teeth are damaged'],
      codes: ['P0716', 'P0717'],
      pn: 'Serviced in the transmission',
      source: 'SM (input shaft 433, reverse clutch input housing 401 read by the ISS)', confidence: 'sourced',
    }),
    plates('reverse_clutch', 'Reverse clutch', 'turbine', 'frontSun', 'reverse clutch', 187, 86, 106, 2, {
      feeds: { from: ['input_shaft'], to: ['front_sun'] },
      desc: 'Applied only in Reverse. It locks the input drum to the front sun gear, so the front sun drives the long pinions while the carrier is held. That turns the output backward, 3.03 times slower than the engine.',
      symptoms: ['No reverse or slips in reverse'], codes: [], pn: 'Serviced in the transmission',
      source: 'SM (reverse clutch in the direct and reverse clutch assembly, 2+2 plates in the exploded view); its path to the front sun deduced from part names and the reverse ratio', confidence: 'sourced',
    }),
    plates('direct_clutch', 'Direct clutch', 'turbine', 'carrier', 'direct clutch', 222, 86, 106, 4, {
      feeds: { from: ['input_shaft'], to: ['planet_carrier'] },
      desc: 'Applied in 4th and 5th. It locks the input drum to the planet carrier. In 4th the forward clutch also drives the rear sun, so two parts of the gear set turn together and the whole set locks up: 1:1.',
      symptoms: ['No 4th or 5th gear', 'Harsh 3-4 shift'], codes: [], pn: 'Serviced in the transmission',
      source: 'SM (direct clutch, 4+4 plates in the exploded view; drives the input and reaction carrier through hub 466)', confidence: 'sourced',
    }),
    plates('coast_clutch', 'Coast clutch', 'turbine', 'rearSun', 'coast clutch', 214, 44, 66, 3, {
      feeds: { from: ['input_shaft'], to: ['rear_sun'] },
      desc: 'Applied in 1st through 4th. It ties the input to the rear sun gear directly, bypassing the forward sprag, so the engine can also hold the car back when you lift off the throttle (engine braking).',
      symptoms: ['No engine braking'], codes: [], pn: 'Serviced in the transmission',
      source: 'SM (coast clutch, 3+3 plates); direct connection to the input sun shaft deduced', confidence: 'sourced',
    }),
    plates('forward_clutch', 'Forward clutch', 'turbine', 'fwdRace', 'forward clutch', 256, 44, 66, 4, {
      feeds: { from: ['input_shaft'], to: ['forward_sprag'] },
      desc: 'Applied in every forward gear. It drives the rear sun gear through the forward sprag. In 5th the rear sun is forced to spin faster than the input, so the sprag freewheels even though this clutch stays applied.',
      symptoms: ['No drive in D', 'Delayed engagement into drive'], codes: [], pn: 'Serviced in the transmission',
      source: 'SM (forward clutch 4+4 plates, forward sprag 461 on the input sun gear shaft)', confidence: 'sourced',
    }),
    sprag('forward_sprag', 'Forward clutch sprag', 'fwdRace', 'rearSun', 'forward sprag', 287, 26, 40, {
      feeds: { from: ['forward_clutch'], to: ['rear_sun'] },
      desc: 'A one-way clutch: a ring of tilted steel blocks (sprags) between two races. Turned one way the sprags jam and drive; turned the other way they tip over and slip. It passes the forward clutch drive to the rear sun gear and lets the sun overrun in 5th.',
      symptoms: ['No drive in D but reverse works'], codes: [], pn: 'Serviced in the transmission', source: 'SM (forward sprag 461)', confidence: 'sourced',
    }),
    plates('overdrive_clutch', 'Overdrive clutch', 'case', 'frontSun', 'overdrive clutch', 310, 86, 106, 3, {
      feeds: { from: ['trans_case'], to: ['front_sun'] },
      desc: 'Applied in 5th (and in manual 3rd for engine braking). It holds the front sun gear still while the direct clutch drives the carrier, which makes the rear ring gear and output turn faster than the engine: overdrive, 0.75:1.',
      symptoms: ['No 5th gear'], codes: ['P0761', 'P0762'], pn: 'Serviced in the transmission',
      source: 'SM (overdrive clutch in the overdrive clutch housing, held in the case)', confidence: 'sourced',
    }),
    sprag('intermediate_sprag', 'Intermediate sprag', 'interRace', 'frontSun', 'intermediate sprag', 324, 46, 60, {
      feeds: { from: ['intermediate_clutch'], to: ['front_sun'] },
      desc: 'With the intermediate clutch applied, this one-way clutch stops the front sun gear from turning backward. That gives 3rd gear. In 4th and 5th the sun turns forward or is held by the overdrive clutch, so the sprag just freewheels.',
      symptoms: ['No 3rd gear'], codes: [], pn: 'Serviced in the transmission', source: 'SM (intermediate sprag 473, outer race 474, hub 470)', confidence: 'sourced',
    }),
    plates('intermediate_clutch', 'Intermediate clutch', 'case', 'interRace', 'intermediate clutch', 336, 86, 106, 3, {
      feeds: { from: ['trans_case'], to: ['intermediate_sprag'] },
      desc: 'Applied from 3rd gear up. It holds the outer race of the intermediate sprag to the case, so the sprag can hold the front sun gear.',
      symptoms: ['No 3rd gear', 'Slipping 2-3 shift'], codes: [], pn: 'Serviced in the transmission', source: 'SM (intermediate clutch 3+3 in the overdrive clutch housing)', confidence: 'sourced',
    }),
    sprag('low_sprag', 'Low sprag', 'case', 'carrier', 'low sprag', 347, 70, 84, {
      feeds: { from: ['trans_case'], to: ['planet_carrier'] },
      desc: 'Stops the planet carrier from turning backward. In 1st the rear sun drives and the carrier is held, which gives the deepest reduction, 3.42:1. When the transmission shifts to 2nd the carrier starts turning forward and the sprag simply freewheels, which makes the 1-2 shift smooth.',
      symptoms: ['No 1st gear (starts in 2nd)', 'Slips or shudders in 1st'], codes: ['P0751'], pn: 'Serviced in the transmission', source: 'SM (low clutch sprag 503)', confidence: 'sourced',
    }),
    plates('low_reverse_clutch', 'Low and reverse clutch', 'case', 'carrier', 'low and reverse clutch', 366, 86, 106, 5, {
      feeds: { from: ['trans_case'], to: ['planet_carrier'] },
      desc: 'Holds the planet carrier both ways. Applied in Reverse, in manual 1st for engine braking, and from a standstill until the first 1-2 shift.',
      symptoms: ['No reverse', 'No engine braking in manual 1st'], codes: [], pn: 'Serviced in the transmission', source: 'SM (low and reverse clutch 5+5 in the center support)', confidence: 'sourced',
    }),
    plates('second_clutch', '2nd clutch', 'case', 'secondRace', '2nd clutch', 396, 86, 106, 5, {
      feeds: { from: ['trans_case'], to: ['second_sprag'] },
      desc: 'Applied from 2nd gear up. It holds the outer race of the 2nd sprag, so the sprag can hold the reaction ring gear. That gives 2nd gear, 2.21:1. In 3rd and above the reaction ring turns forward and the sprag freewheels.',
      symptoms: ['No 2nd gear', 'Slipping 1-2 shift'], codes: ['P0752'], pn: 'Serviced in the transmission', source: 'SM (2nd clutch 5+5 in the center support)', confidence: 'sourced',
    }),
    plates('second_coast_clutch', '2nd coast clutch', 'case', 'reactionRing', '2nd coast clutch', 390, 62, 80, 3, {
      feeds: { from: ['trans_case'], to: ['reaction_ring'] },
      desc: 'Holds the reaction ring gear both ways in manual 2nd, so the engine brakes the car in 2nd. In D it stays released.',
      symptoms: ['No engine braking in manual 2nd'], codes: [], pn: 'Serviced in the transmission', source: 'SM (2nd coast clutch 3+3 in the center support); which member it holds deduced', confidence: 'sourced',
    }),
    sprag('second_sprag', '2nd sprag', 'secondRace', 'reactionRing', '2nd sprag', 410, 54, 68, {
      feeds: { from: ['second_clutch'], to: ['reaction_ring'] },
      desc: 'A one-way clutch between the 2nd clutch and the reaction ring gear. With the 2nd clutch applied it stops the reaction ring from turning backward.',
      symptoms: ['No 2nd gear'], codes: [], pn: 'Serviced in the transmission', source: 'SM (2nd clutch sprag 547, races 545 and 549)', confidence: 'sourced',
    }),
    member('rear_sun', 'Rear input sun gear and shaft', 'rearSun', [
      { type: 'cyl', r: 10, h: 256, axis: 'z', at: [0, 0, 358], tone: 'steel' },
      drum(42, 202, 282, 10, 'rear'),
      { type: 'gear', r: pr(Z_SUN_R), teeth: Z_SUN_R, w: 24, bore: 6, at: [0, 0, PZ.rear] },
    ], {
      ez: 420,
      feeds: { from: ['forward_sprag', 'coast_clutch'], to: ['rear_pinions'] },
      desc: `The input sun gear shaft runs down the middle of the transmission to the rear sun gear (${Z_SUN_R} teeth in the model). In 1st through 4th the forward and coast clutches drive it at input speed. It meshes with the rear short pinions.`,
      symptoms: [], codes: [], pn: 'Serviced in the transmission', source: 'SM (input sun gear shaft 457, forward sprag on its front); tooth count chosen to fit the ratios', confidence: 'sourced',
    }),
    member('front_sun', 'Front input sun gear and reverse hub', 'frontSun', [
      { type: 'lathe', axis: 'z', seg: 24, pts: [[15, 168], [22, 168], [22, 450], [15, 450], [15, 168]], tone: 'steel' },
      drum(84, 170, 204, 22, 'front'),                                                               // reverse clutch hub
      drum(84, 300, 320, 22, 'front'),                                                               // overdrive clutch hub
      { type: 'gear', r: pr(Z_SUN_F), teeth: Z_SUN_F, w: 22, bore: 16, at: [0, 0, PZ.front] },
    ], {
      ez: 380,
      feeds: { from: ['reverse_clutch', 'overdrive_clutch', 'intermediate_sprag'], to: ['long_pinions'] },
      desc: `A hollow shaft around the rear sun shaft, carrying the front sun gear (${Z_SUN_F} teeth in the model), which meshes with the long pinions. The reverse clutch drives it in Reverse; the intermediate sprag holds it in 3rd and the overdrive clutch holds it in 5th. In 1st and 2nd it spins backward on its own.`,
      symptoms: [], codes: [], pn: 'Serviced in the transmission', source: 'SM (overdrive and reverse clutch hub 470); concentric shaft order unverified; tooth count chosen to fit the ratios', confidence: 'estimated',
    }),
    member('planet_carrier', 'Input and reaction carrier', 'carrier', [
      drum(84, 204, 244, 30, 'rear'),                                                                // direct clutch hub 466
      { type: 'lathe', axis: 'z', seg: 24, pts: [[24, 244], [30, 244], [30, 420], [24, 420], [24, 244]], tone: 'steel' },
      drum(70, 340, 422, 30, 'rear'),                                                                // low sprag and low/reverse hub
      { type: 'carrier', orbit: A_LONG, n: 3, pinR: 5, w: 74, rOut: 74, at: [0, 0, 455] },
      ...pinionSet(A_RS, PH_RS, PZ.rear).map((q) => ({ type: 'cyl', r: 4, h: 30, axis: 'z', at: q.pos, tone: 'metal' })),
      ...pinionSet(A_FS, PH_FS, PZ.front).map((q) => ({ type: 'cyl', r: 4, h: 28, axis: 'z', at: q.pos, tone: 'metal' })),
    ], {
      ez: 470,
      feeds: { from: ['direct_clutch', 'low_sprag', 'low_reverse_clutch'], to: ['long_pinions', 'rear_pinions', 'front_pinions'] },
      desc: 'One carrier holds all nine pinions on steel pins: three long pinions, three rear short pinions and three front short pinions. It is held still in 1st (low sprag) and Reverse (low and reverse clutch), driven by the direct clutch in 4th and 5th, and turns freely in 2nd and 3rd.',
      symptoms: ['Whine in one gear only from worn pinion bearings'], codes: [], pn: 'Serviced in the transmission', source: 'SM (input and reaction carrier 553; low sprag 503 and low and reverse clutch act on it)', confidence: 'sourced',
    }),
    {
      id: 'long_pinions', name: 'Long pinions (3)', system: 'drivetrain',
      shape: { type: 'gear', r: pr(Z_LONG), teeth: Z_LONG, w: 56, bore: 5 },
      instances: pinionSet(A_LONG, 0, 456),
      pos: at,
      explode: [E(5, [0, 0, 1], 720)],
      anim: { type: 'pinions', carrier: 'carrier', mesh: { gear: 'output', carrier: 'carrier', zGear: Z_RING, zPinion: Z_LONG, internal: true } },
      feeds: { from: ['front_sun', 'rear_pinions', 'front_pinions'], to: ['trans_output'] },
      desc: 'Three long pinion gears that run the full width of the gear set. They mesh with the front sun gear, with both sets of short pinions, and with the rear ring gear that drives the output. They turn on their own pins while the carrier carries them around.',
      symptoms: ['Gear whine'], codes: [], pn: 'Serviced in the transmission', source: 'SM and GM tech guide (Ravigneaux-type set); tooth count chosen to fit the ratios', confidence: 'estimated',
    },
    {
      id: 'rear_pinions', name: 'Rear short pinions (3)', system: 'drivetrain',
      shape: { type: 'gear', r: pr(Z_SHORT), teeth: Z_SHORT, w: 24, bore: 4 },
      instances: pinionSet(A_RS, PH_RS, PZ.rear),
      pos: at,
      explode: [E(5, [0, 0, 1], 760)],
      anim: { type: 'pinions', carrier: 'carrier', mesh: { gear: 'rearSun', carrier: 'carrier', zGear: Z_SUN_R, zPinion: Z_SHORT, internal: false } },
      feeds: { from: ['rear_sun'], to: ['long_pinions'] },
      desc: 'Three short pinions between the rear sun gear and the long pinions. Because the drive goes sun, short pinion, long pinion, ring, the ring turns the same way as the sun when the carrier is held: forward in 1st.',
      symptoms: [], codes: [], pn: 'Serviced in the transmission', source: 'SM and GM tech guide; tooth count chosen', confidence: 'estimated',
    },
    {
      id: 'front_pinions', name: 'Front short pinions (3)', system: 'drivetrain',
      shape: { type: 'gear', r: pr(Z_SHORT), teeth: Z_SHORT, w: 22, bore: 4 },
      instances: pinionSet(A_FS, PH_FS, PZ.front),
      pos: at,
      explode: [E(5, [0, 0, 1], 700)],
      anim: { type: 'pinions', carrier: 'carrier', mesh: { gear: 'reactionRing', carrier: 'carrier', zGear: Z_RING, zPinion: Z_SHORT, internal: true } },
      feeds: { from: ['long_pinions'], to: ['reaction_ring'] },
      desc: 'Three short pinions between the long pinions and the reaction ring gear. Holding the reaction ring through these gives 2nd gear.',
      symptoms: [], codes: [], pn: 'Serviced in the transmission', source: 'SM and GM tech guide; tooth count chosen', confidence: 'estimated',
    },
    member('reaction_ring', 'Reaction internal gear', 'reactionRing', [
      { type: 'ringGear', r: RING_R, teeth: Z_RING, w: 22, outer: 88, at: [0, 0, PZ.front] },
      drum(88, 378, 428, 56, 'rear'),
      { type: 'lathe', axis: 'z', seg: 32, pts: [[50, 378], [56, 378], [56, 428], [50, 428], [50, 378]], tone: 'steel' },
    ], {
      ez: 430,
      feeds: { from: ['front_pinions'], to: ['second_sprag', 'second_coast_clutch'] },
      desc: 'A ring gear with teeth on the inside, meshing with the front short pinions. The 2nd sprag (with the 2nd clutch applied) holds it in 2nd gear. In other gears it turns freely.',
      symptoms: [], codes: [], pn: 'Serviced in the transmission', source: 'SM (reaction internal gear 550); tooth count chosen (same as the rear ring, which the 2nd gear ratio implies)', confidence: 'sourced',
    }),
    member('output_ring', 'Rear internal gear and output shaft', 'output', [
      { type: 'ringGear', r: RING_R, teeth: Z_RING, w: 24, outer: 90, at: [0, 0, PZ.rear] },
      { type: 'gear', r: 92, teeth: 28, w: 12, bore: 80, at: [0, 0, PZ.rear + 4] },                // parking gear teeth (read by the output speed sensor)
      drum(90, 484, 494, 20, 'rear'),
      { type: 'cyl', r: 20, h: 118, axis: 'z', at: [0, 0, 553], tone: 'steel' },
      { type: 'cyl', r: 50, h: 12, axis: 'z', at: [0, 0, 606], tone: 'metal' },                   // drive flange
      ...[...Array(6)].map((_, i) => ({ type: 'cyl', r: 6, h: 16, seg: 6, axis: 'z', at: [40 * Math.cos(i * 1.047), 40 * Math.sin(i * 1.047), 606], tone: 'steel' })),
    ], {
      ez: 520,
      id2: 'trans_output',
      feeds: { from: ['long_pinions'], to: ['propshaft'] },
      desc: 'The rear ring gear meshes with the long pinions and is joined to the output shaft, which comes out of the tail of the case to the drive flange the propeller shaft bolts to. Teeth on its rim are what the parking pawl locks and what the output speed sensor reads.',
      symptoms: ['Clunk into drive from worn output splines', 'Output speed sensor codes'], codes: ['P0722', 'P0723'], pn: 'Serviced in the transmission',
      source: 'SM (rear internal gear 560 on output shaft 562; parking pawl 612 engages it; OSS reads it; drive flange)', confidence: 'sourced',
    }),
    {
      id: 'park_pawl', name: 'Parking pawl', system: 'drivetrain',
      shape: { type: 'group', items: [
        { type: 'cyl', r: 6, h: 20, axis: 'z', tone: 'metal' },
        { type: 'box', w: 52, h: 12, d: 12, at: [-26, 0, 0], tone: 'steel' },
        { type: 'box', w: 10, h: 12, d: 12, at: [-46, 9, 0], tone: 'steel' },
      ] },
      pos: [30, -104, z0 + PZ.rear + 4],
      explode: [E(5, [0, -1, 1], 300)],
      anim: { type: 'pawl', open: 9 },
      feeds: { from: ['trans_case'], to: ['trans_output'] },
      desc: 'In Park this steel pawl drops into the teeth on the rear ring gear and locks the output shaft, so the car cannot roll. In every other range it is held clear. Always set the parking brake too: the pawl can be damaged if the car is rolling when you shift into Park.',
      symptoms: ['Car rolls in Park', 'Grinding when shifting into Park while moving'], codes: [], pn: 'Serviced in the transmission', source: 'SM (parking pawl 612, park pawl shaft 610)', confidence: 'sourced',
    },
  ];
  // The output ring part doubles as the 'trans_output' the propeller shaft links to.
  const out = parts.find((p) => p.id === 'output_ring');
  out.id = 'trans_output'; delete out.id2;
  // Cooler lines from the case fittings forward along the left side to the cooler in the radiator.
  if (radiatorPort) parts.push({
    id: 'trans_cooler_lines', name: 'Transmission cooler lines', system: 'drivetrain',
    shape: { type: 'group', items: [0, 16].map((dz) => ({ type: 'pipe', r: 5, bend: 50, tone: 'metal', pts: [[-138, -100, z0 + 212 + dz * 1.75], [-160, -118 - dz, z0 + 160 + dz], [-168, -142 - dz, 450], [-240, -118 - dz, 150], [-330, -80 - dz, -250], [radiatorPort[0] - 10, radiatorPort[1] + dz, radiatorPort[2] + 40], [radiatorPort[0] - 10, radiatorPort[1] + dz, radiatorPort[2] - 12]] })) },
    pos: [0, 0, 0],
    explode: [E(5, [-1, 0, 0], 160)],
    feeds: { from: ['trans_case'], to: ['radiator'] },
    desc: 'Two steel lines carry hot transmission fluid forward along the left side of the engine to a cooler built into the radiator tank, and back. They clip to the case near the pan rail and snap into quick-connect fittings at the radiator.',
    symptoms: ['Fluid leak at the radiator fittings', 'Coolant in the transmission fluid (pink milkshake) if the radiator cooler leaks'],
    codes: [], pn: 'See GM catalog',
    source: 'SM (pipes with a retainer on the case, along the left engine support, quick-connects at the cooler in the radiator); route estimated', confidence: 'sourced',
  });
  return parts;
}
export const TRANS_FLANGE_OFFSET = TRANS_LEN;
