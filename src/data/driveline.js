// Driveline behind the 5L40-E: propeller shaft, rear differential (Getrag, 7 5/8 in ring gear, clutch-pack limited
// slip), half-shafts and rear hubs. Sources in research/driveline.md; positions follow the wheelbase and rear track.
import { FINAL_DRIVE } from './drivetrain.js';

const E = (stage, dir, dist) => ({ stage, dir, dist });
export const FRONT_AXLE = { y: 70, z: -140 };                 // front wheel centers (SCAN wheel wells; estimated)
export const WHEELBASE = 2415;                                 // Saturn 2008 spec; GM 2006 GXP sheet 2415 mm
export const REAR_TRACK = 1561;                                // GM 2006 GXP sheet (Saturn 2008: 61.4 in)
export const TIRE_R = 339;                                     // P245/45R18
export const RA = { y: FRONT_AXLE.y, z: FRONT_AXLE.z + WHEELBASE };   // rear axle line
export const RING = { teeth: 41, pinion: 11, r: 88 };           // 41:11 = 3.73 (tooth counts chosen to match the ratio; ring 7 5/8 in = 193.7 mm)
const PIN_Y = RA.y - 30;                                       // hypoid offset below the ring gear center (estimated)
const PIN_HEAD_Z = RA.z - RING.r - 40;                         // pinion head ahead of the ring gear centerline (SM: pinion forward of the centerline)
export const PINION_FLANGE_Z = PIN_HEAD_Z - 112;
const HUB_X = REAR_TRACK / 2 - 62;                             // hub bearing center, inboard of the wheel mounting face
const SIDE_X = 118;                                            // where each half-shaft's splined stub enters the side gear
const axleK = -1 / FINAL_DRIVE;                                // wheels turn backward about +X when the car rolls forward
const rotX = [0, 90, 0];                                       // local +Z along world +X (axle direction)

export function drivelineParts(transFlangeZ) {
  const L = Math.hypot(PINION_FLANGE_Z - 22 - transFlangeZ, PIN_Y);
  const pitch = -(Math.atan2(PIN_Y, PINION_FLANGE_Z - 22 - transFlangeZ) * 180) / Math.PI;
  const bolts = (n, R, z, r = 5, h = 8) => [...Array(n)].map((_, i) => ({ type: 'cyl', r, h, seg: 6, axis: 'z', at: [R * Math.cos((i / n) * 2 * Math.PI), R * Math.sin((i / n) * 2 * Math.PI), z], tone: 'metal' }));
  const halfShaft = (sgn) => ({ type: 'group', items: [
    // inner cross-groove joint (plunges) with its splined stub into the side gear
    { type: 'cyl', r: 14, h: 60, axis: 'z', at: [0, 0, sgn * (SIDE_X + 10)], tone: 'steel' },
    { type: 'lathe', axis: 'z', seg: 28, pts: [[0, 0], [44, 0], [46, 6], [46, 52], [40, 60], [16, 64], [0, 64]].map(([r, z]) => [r, sgn * (SIDE_X + 40 + z)]).filter(() => true), tone: 'metal' },
    { type: 'boot', r0: 40, r1: 14, z0: sgn * (SIDE_X + 100), z1: sgn * (SIDE_X + 100 + 88.6), folds: 4 },
    // solid bar
    { type: 'cyl', r: 12.5, h: HUB_X - SIDE_X - 330, axis: 'z', at: [0, 0, sgn * (SIDE_X + 190 + (HUB_X - SIDE_X - 330) / 2)], tone: 'steel' },
    // outer fixed ball-and-cage joint, boot, threaded stub through the hub
    { type: 'boot', r0: 14, r1: 42, z0: sgn * (HUB_X - 150), z1: sgn * (HUB_X - 70), folds: 5 },
    { type: 'lathe', axis: 'z', seg: 28, pts: [[0, -6], [40, -6], [48, 10], [46, 34], [30, 46], [0, 46]].map(([r, z]) => [r, sgn * (HUB_X - 70 + z + 6)]), tone: 'metal' },
    { type: 'cyl', r: 15, h: 110, axis: 'z', at: [0, 0, sgn * (HUB_X + 25)], tone: 'steel' },
    { type: 'cyl', r: 17, h: 14, seg: 6, axis: 'z', at: [0, 0, sgn * (HUB_X + 76)], tone: 'metal' },   // spindle nut
  ] });
  const hub = (sgn) => ({
    shape: { type: 'group', items: [
      { type: 'cyl', r: 52, h: 50, axis: 'z', at: [0, 0, sgn * (HUB_X - 4)], tone: 'steel' },            // bearing housing (still)
      ...[0, 1, 2].map((i) => ({ type: 'cyl', r: 7, h: 12, seg: 6, axis: 'z', at: [58 * Math.cos(i * 2.094 + 0.5), 58 * Math.sin(i * 2.094 + 0.5), sgn * (HUB_X - 30)], tone: 'metal' })),
      { type: 'box', w: 140, h: 22, d: 30, at: [0, 0, sgn * (HUB_X - 40)], rot: [0, 0, 30], tone: 'dark' },  // backing plate tab
    ] },
    spinShape: { type: 'group', items: [
      { type: 'cyl', r: 70, h: 12, axis: 'z', at: [0, 0, sgn * (HUB_X + 28)], tone: 'metal' },            // wheel flange
      { type: 'cyl', r: 34, h: 26, axis: 'z', at: [0, 0, sgn * (HUB_X + 40)], tone: 'metal' },
      ...[0, 1, 2, 3, 4].map((i) => ({ type: 'cyl', r: 6, h: 40, axis: 'z', at: [52 * Math.cos(i * 1.2566), 52 * Math.sin(i * 1.2566), sgn * (HUB_X + 48)], tone: 'steel' })),
    ] },
  });
  return [
    {
      id: 'propshaft', name: 'Propeller shaft (driveshaft)', system: 'drivetrain',
      shape: { type: 'group', items: [
        { type: 'cyl', r: 50, h: 12, axis: 'z', at: [0, 0, 6], tone: 'metal' },                          // CV joint flange to the transmission drive flange
        ...bolts(6, 40, 14),
        { type: 'lathe', axis: 'z', seg: 28, pts: [[0, 12], [50, 12], [50, 60], [36, 76], [0, 76]], tone: 'steel' },  // front CV joint
        { type: 'boot', r0: 34, r1: 38, z0: 74, z1: 104, folds: 2 },
        { type: 'cyl', r: 38, h: L - 150, axis: 'z', at: [0, 0, 104 + (L - 150) / 2], tone: 'metal' },    // tube
        { type: 'lathe', axis: 'z', seg: 24, pts: [[0, L - 48], [38, L - 48], [24, L - 30], [24, L - 18], [0, L - 18]], tone: 'steel' },
        ...[0, 1, 2].map((i) => ({ type: 'box', w: 30, h: 70, d: 10, at: [40 * Math.cos(i * 2.094), 40 * Math.sin(i * 2.094), L - 14], rot: [0, 0, i * 120 - 90], tone: 'steel' })),  // spider flange
      ] },
      pos: [0, 0, transFlangeZ], rot: [pitch, 0, 0],
      explode: [E(5, [0, -1, 0.4], 260)],
      anim: { type: 'drive', member: 'output' },
      feeds: { from: ['trans_output'], to: ['flex_coupling'] },
      desc: 'A one-piece steel tube that carries the turning force from the back of the transmission to the rear differential. There is no slip yoke: a constant-velocity joint at the front, bolted to the transmission drive flange with 6 bolts, lets the shaft change angle and length as the rear differential moves on its mounts. It turns at transmission output speed: in 5th gear that is faster than the engine.',
      symptoms: ['Vibration that rises with road speed', 'Clunk when shifting into drive or reverse', 'Grease thrown from a torn CV boot'],
      codes: [],
      pn: '25999283 (automatic; CHARM P&L)',
      source: 'SM (one piece, CV joint at the front, rubber coupling at the rear; no slip yoke or center bearing); length and diameter estimated', confidence: 'sourced',
    },
    {
      id: 'flex_coupling', name: 'Rubber flex coupling (propshaft to differential)', system: 'drivetrain',
      shape: { type: 'group', items: [
        { type: 'cyl', r: 62, h: 22, seg: 6, axis: 'z', tone: 'rubber' },
        ...bolts(6, 46, 13, 7, 8).map((b, i) => ({ ...b, at: [b.at[0], b.at[1], i % 2 ? 13 : -13] })),
        { type: 'cyl', r: 12, h: 26, axis: 'z', tone: 'steel' },                                           // centering bushing
      ] },
      pos: [0, PIN_Y, PINION_FLANGE_Z - 15],
      explode: [E(5, [0, -1, 0.6], 280)],
      anim: { type: 'drive', member: 'output' },
      feeds: { from: ['propshaft'], to: ['diff_pinion'] },
      desc: 'A thick rubber disc with six bolt holes. Three bolts go to the propeller shaft and three to the differential pinion flange, alternating. The rubber soaks up driveline shock and noise. A pilot stud on the pinion flange fits a greased bushing in its center to keep the shaft centered.',
      symptoms: ['Clunk on takeoff', 'Vibration from cracked or swollen rubber'],
      codes: [],
      pn: 'Part of propeller shaft 25999283',
      source: 'SM (rubber coupling, 3 + 3 bolts at 85 N.m, pilot shaft and centering bushing)', confidence: 'sourced',
    },
    {
      id: 'diff_pinion', name: 'Differential pinion gear and flange', system: 'drivetrain',
      shape: { type: 'group', items: [
        { type: 'bevelPinion', r: 27, len: 36, teeth: RING.pinion, at: [0, 0, 0] },
        { type: 'cyl', r: 17, h: 100, axis: 'z', at: [0, 0, -50], tone: 'steel' },
        ...[0, 1, 2].map((i) => ({ type: 'box', w: 26, h: 56, d: 10, at: [36 * Math.cos(i * 2.094 + 1.047), 36 * Math.sin(i * 2.094 + 1.047), -104], rot: [0, 0, i * 120 - 30], tone: 'steel' })),
        { type: 'cyl', r: 24, h: 18, axis: 'z', at: [0, 0, -102], tone: 'steel' },
        { type: 'cyl', r: 9, h: 24, axis: 'z', at: [0, 0, -118], tone: 'metal' },                         // pilot stud
      ] },
      pos: [0, PIN_Y, PIN_HEAD_Z],
      explode: [E(5, [0, 0.2, -1], 200)],
      anim: { type: 'drive', member: 'output' },
      feeds: { from: ['flex_coupling'], to: ['ring_gear'] },
      desc: `The small bevel gear that turns the power 90 degrees. It is a hypoid gear: its axis sits below the ring gear center, which lets the gears slide as they mesh and run quietly. ${RING.pinion} pinion teeth drive ${RING.teeth} ring gear teeth, a ${FINAL_DRIVE.toFixed(2)}:1 final drive, so the axles turn ${FINAL_DRIVE.toFixed(2)} times slower than the propeller shaft. It rides on tapered roller bearings in a bolt-in pinion housing.`,
      symptoms: ['Whine that changes on and off the throttle', 'Oil leak at the pinion seal'],
      codes: [],
      pn: 'Serviced in the differential carrier (CHARM P&L)',
      source: `SM (hypoid, tapered roller bearings, pinion forward of the ring gear centerline); 3.73 final drive from GM 2006 GXP release; tooth counts ${RING.pinion}:${RING.teeth} chosen to match it`, confidence: 'sourced',
    },
    {
      id: 'diff_housing', name: 'Rear differential housing (cutaway)', system: 'drivetrain', xray: true, doubleSide: true,
      shape: { type: 'group', items: [
        // main case around the axle line (local Z = world X), cut open on the top front
        { type: 'cutLathe', cut: [90, 180], seg: 48, pts: [[124, -96], [130, -86], [132, 60], [124, 96], [60, 104], [60, 112], [52, 112], [52, 96], [118, 90], [124, 60], [122, -80], [116, -88], [52, -88], [52, -100], [60, -100], [60, -96], [124, -96]] },
        ...[...Array(9)].map((_, i) => i * 0.698).filter((a) => !(Math.cos(a) > 0 && Math.sin(a) > 0)).map((a) => ({ type: 'cyl', r: 5, h: 10, seg: 6, axis: 'z', at: [122 * Math.cos(a), 122 * Math.sin(a), -100], tone: 'metal' })),  // left side cover bolts (none in the cut-away)
        { type: 'cyl', r: 30, h: 14, axis: 'z', at: [0, 0, -112], tone: 'rubber' },                     // axle seals
        { type: 'cyl', r: 30, h: 14, axis: 'z', at: [0, 0, 112], tone: 'rubber' },
        // rear mounting arms with bushings (left on the side cover, right on the case)
        // local X points forward here, so the rear arms reach toward -X; bushing axes run fore and aft
        { type: 'box', w: 90, h: 34, d: 36, at: [-150, 30, -80] }, { type: 'cyl', r: 24, h: 46, axis: 'x', at: [-196, 36, -80], tone: 'rubber' },
        { type: 'box', w: 90, h: 34, d: 36, at: [-150, 30, 80] }, { type: 'cyl', r: 24, h: 46, axis: 'x', at: [-196, 36, 80], tone: 'rubber' },
      ] },
      pos: [0, RA.y, RA.z], rot: rotX,
      explode: [E(5, [0, -1, 0], 160)],
      feeds: { from: ['diff_pinion'], to: ['halfshaft_left', 'halfshaft_right'] },
      desc: 'A cast aluminum Getrag housing with a bolt-on side cover on the left and a bolt-in pinion housing at the front. On automatic cars it hangs from three rubber-bushed mounts (a bracket at the front, bushings left and right at the rear); there is no support beam to the transmission. It holds about 1.2 L of 75W-90 synthetic gear oil plus limited-slip additive. Drawn with the top front cut away so the gears show.',
      symptoms: ['Whine or howl at a steady speed', 'Clunk from worn mount bushings', 'Chatter in tight turns if the limited-slip additive is missing'],
      codes: [],
      pn: 'Carrier with LSD 25968531 / 25968533 (CHARM P&L)',
      source: 'SM (Getrag, cast aluminum, left side cover with 9 bolts, three mounts on automatic cars, fluid); mount arm shapes estimated', confidence: 'sourced',
    },
    {
      id: 'pinion_housing', name: 'Pinion housing (cutaway)', system: 'drivetrain', xray: true, doubleSide: true,
      shape: { type: 'group', items: [
        { type: 'cutLathe', cut: [90, 180], seg: 36, pts: [[56, -10], [60, -10], [60, 60], [44, 110], [36, 118], [32, 118], [32, 108], [40, 100], [54, 56], [54, -4], [56, -10]] },
        { type: 'cyl', r: 74, h: 10, axis: 'z', at: [0, 0, -14], seg: 8 },
        ...bolts(8, 66, -22),
        // front mount bracket with its bushing (right side; side estimated)
        { type: 'box', w: 54, h: 30, d: 50, at: [58, 38, 50] }, { type: 'cyl', r: 18, h: 44, axis: 'z', at: [86, 50, 60], tone: 'rubber' },
      ] },
      pos: [0, PIN_Y, PIN_HEAD_Z - 4], rot: [0, 180, 0],
      explode: [E(5, [0, 0.2, -1], 140)],
      feeds: { from: [], to: ['diff_pinion'] },
      desc: 'The bolt-in cartridge that holds the pinion gear on two tapered roller bearings. Shims under it set how deep the pinion sits in the ring gear. The front mount bracket with its rubber bushing bolts to the differential here and to a frame bracket.',
      symptoms: ['Oil leak at the pinion seal', 'Whine from worn bearings'],
      codes: [],
      pn: 'Serviced in the differential carrier',
      source: 'SM exploded view 889766150 (pinion housing, bearings, shims, front bracket with bushing)', confidence: 'sourced',
    },
    {
      id: 'ring_gear', name: 'Ring gear', system: 'drivetrain',
      shape: { type: 'bevelRing', r: RING.r, rIn: 52, w: 30, teeth: RING.teeth },
      pos: [-28, RA.y, RA.z], rot: rotX,
      explode: [E(5, [-1, 0.4, 0], 160)],
      anim: { type: 'drive', member: 'output', k: axleK },
      feeds: { from: ['diff_pinion'], to: ['diff_carrier'] },
      desc: `The large bevel gear, 7 5/8 in (194 mm) across, bolted to the differential carrier. It turns the drive 90 degrees toward the wheels and reduces speed by ${FINAL_DRIVE.toFixed(2)} to 1. It sits on the left of the pinion so the wheels roll forward when the engine turns the way it does.`,
      symptoms: ['Whine on acceleration or coast', 'Chipped teeth after a hard launch'],
      codes: [],
      pn: 'Serviced in the differential carrier',
      source: 'SM (7 5/8 in ring gear, hypoid); side of the pinion inferred from rotation direction; tooth count chosen to match 3.73', confidence: 'sourced',
    },
    {
      id: 'diff_carrier', name: 'Differential carrier, spider and side gears', system: 'drivetrain',
      shape: { type: 'group', items: [
        { type: 'lathe', axis: 'z', seg: 32, pts: [[30, -70], [62, -70], [70, -40], [70, 40], [62, 70], [30, 70]], tone: 'steel' },
        { type: 'cyl', r: 54, h: 10, axis: 'z', at: [0, 0, -30], tone: 'steel' },
        { type: 'cyl', r: 8, h: 92, axis: 'y', tone: 'metal' },                                         // cross shaft
        { type: 'gear', r: 16, teeth: 10, w: 14, bore: 8, at: [0, 30, 0], rot: [90, 0, 0] },            // spider gears
        { type: 'gear', r: 16, teeth: 10, w: 14, bore: 8, at: [0, -30, 0], rot: [90, 0, 0] },
        { type: 'gear', r: 24, teeth: 16, w: 14, bore: 13, at: [0, 0, -28] },                           // side gears
        { type: 'gear', r: 24, teeth: 16, w: 14, bore: 13, at: [0, 0, 28] },
        // limited slip: a clutch pack behind each side gear
        { type: 'clutchPlates', rIn: 26, rOut: 48, n: 3, t: 2, at: [0, 0, -50] },
        { type: 'clutchPlates', rIn: 26, rOut: 48, n: 3, t: 2, phase: 1, at: [0, 0, -50] },
        { type: 'clutchPlates', rIn: 26, rOut: 48, n: 3, t: 2, at: [0, 0, 50] },
        { type: 'clutchPlates', rIn: 26, rOut: 48, n: 3, t: 2, phase: 1, at: [0, 0, 50] },
      ] },
      pos: [0, RA.y, RA.z], rot: rotX,
      explode: [E(5, [0, 1, 0.2], 200)],
      anim: { type: 'drive', member: 'output', k: axleK },
      feeds: { from: ['ring_gear'], to: ['halfshaft_left', 'halfshaft_right'] },
      desc: 'The case the ring gear bolts to. Inside, two small spider gears on a cross shaft drive two side gears, one splined to each half-shaft. Going straight, everything turns as one piece. In a turn the spider gears spin on their shaft so the outside wheel can go faster than the inside one. On the Red Line a clutch pack behind each side gear (limited slip) resists that difference, so a spinning wheel cannot take all the power.',
      symptoms: ['Chatter or binding in tight turns (worn clutches or wrong fluid)', 'One wheel spins on ice with a worn limited slip'],
      codes: [],
      pn: 'Carrier with LSD 25968531 (1st design) / 25968533 (2nd design)',
      source: 'SM (carrier assembly, side gears, snap-ring retained shafts); limited slip standard on the Red Line (Saturn 2008 spec), two clutch packs (SM); internal sizes estimated', confidence: 'sourced',
    },
    ...[['left', -1], ['right', 1]].map(([side, sgn]) => ({
      id: `halfshaft_${side}`, name: `Rear half-shaft, ${side}`, system: 'drivetrain', doubleSide: true,
      shape: halfShaft(sgn),
      pos: [0, RA.y, RA.z], rot: rotX,
      explode: [E(5, [sgn, 0, 0], 260)],
      anim: { type: 'drive', member: 'output', k: axleK },
      feeds: { from: ['diff_carrier'], to: [`rear_hub_${side}`] },
      desc: `Carries the drive from the differential to the ${side} rear wheel. The inner joint is a cross-groove ball joint that can slide in and out as the suspension moves; its splined stub snaps into the differential side gear. The outer joint is a fixed ball-and-cage constant-velocity joint whose threaded stub is pressed through the hub and held by a nut (215 N.m, always a new nut). Both joints are sealed in plastic boots.`,
      symptoms: ['Clicking in turns from a worn outer joint', 'Clunk on takeoff', 'Grease on the inside of the wheel from a torn boot'],
      codes: [],
      pn: side === 'left' ? '15919080' : '15919079',
      source: 'SM (cross-groove inner, fixed CV outer, snap ring into side gear, helical spline into hub, boot length 88.6 mm); lengths estimated from the rear track', confidence: 'sourced',
    })),
    ...[['left', -1], ['right', 1]].map(([side, sgn]) => ({
      id: `rear_hub_${side}`, name: `Rear wheel bearing and hub, ${side}`, system: 'drivetrain',
      ...hub(sgn),
      pos: [0, RA.y, RA.z], rot: rotX,
      explode: [E(5, [sgn, 0, 0], 340)],
      anim: { type: 'drive', member: 'output', k: axleK },
      feeds: { from: [`halfshaft_${side}`], to: [] },
      desc: 'A sealed bearing and hub unit bolted to the knuckle with 3 bolts (115 N.m). The half-shaft stub passes through its center and the wheel bolts to its flange. The same part is used front and rear.',
      symptoms: ['Hum or growl that changes when the car leans in a turn', 'ABS light if the wheel speed sensor fails'],
      codes: [],
      pn: '10345966 (front and rear; CHARM P&L)',
      source: 'SM (bolt-on hub, 3 bolts, spindle nut); stud count from a drawing', confidence: 'sourced',
    })),
    {
      id: 'rear_tires', name: 'Rear wheels and tires (ghost)', system: 'context', ghost: true, opacity: 0.08,
      shape: { type: 'group', items: [-1, 1].map((sgn) => ({ type: 'cyl', r: TIRE_R, h: 245, axis: 'z', at: [0, 0, sgn * REAR_TRACK / 2] })) },
      pos: [0, RA.y, RA.z], rot: rotX,
      explode: [],
      anim: { type: 'drive', member: 'output', k: axleK },
      feeds: { from: [], to: [] },
      desc: 'Rear wheels and P245/45R18 tires for scale.', symptoms: [], codes: [], pn: '', source: 'Wheelbase and rear track from Saturn and GM specs; tire size from GM spec', confidence: 'estimated',
    },
  ];
}
