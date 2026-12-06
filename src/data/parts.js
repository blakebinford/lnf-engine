// ALL PART DATA for the LNF model, in one file, separate from rendering.
//
// Fields:
//   id, name, system            identity and system (see systems.js)
//   shape                       geometry description (built by src/render/shapes.js)
//   pos, rot                    placement in mm and degrees (model coordinates, SOURCES.md section 2)
//   instances                   for repeated parts: [{pos, rot}] (rendered with instancing)
//   explode                     [{stage 1-4, dir [x,y,z], dist mm}] (stage 1 covers/accessories, 2 head off,
//                               3 cams out, 4 pistons up and crank down)
//   feeds                       { from: [ids], to: [ids] } what feeds this part and what it feeds
//   desc, symptoms, codes       teaching text, failure symptoms, related DTCs (GM P-code list for this car)
//   pn                          typical replacement part number and where it came from
//   source, confidence          position source (SOURCES.md keys) and "sourced" or "estimated"
//   xray                        becomes see-through in x-ray mode
//   ghost                       transparent context, not selectable
//   anim                        role in running mode
//
// Coordinates: +X passenger side, +Y up, +Z rearward; origin = crank centerline at block front face.

import { ENGINE, CYL_Z, PIN_PHASE, pistonPinY } from './engine.js';
import { anchorsOf } from '../render/shapes.js';
import { drivelineParts, FRONT_AXLE, TIRE_R } from './driveline.js';
import { FINAL_DRIVE } from './drivetrain.js';

const cz = (n) => CYL_Z[n - 1];
const E = (stage, dir, dist) => ({ stage, dir, dist });
const HEAD_LIFT = E(2, [0, 1, 0], 320);   // everything that rides on the head
const CAMS_OUT = E(3, [0, 1, 0], 160);
const DECK = ENGINE.deckHeight;            // 221 (estimated)
const HEAD_TOP = DECK + ENGINE.headHeight; // 350 (estimated)

// Bore holes for the block deck and head gasket outlines (outline Y = -Z, see shapes.extrude axis 'y').
const boreCircles = (r) => CYL_Z.map((z) => [0, -z, r]);

// ---- Valvetrain geometry (estimated layout, see engine.js) ----
const T = ENGINE.valveTilt * Math.PI / 180;
const CAM_X = ENGINE.camX, CAM_Y = ENGINE.camY;
const VALVE_FACE_Y = DECK + 5;
const VALVE_LEN = { intake: 101, exhaust: 100 };
const FOLLOWER_SPAN = 34;
// Valve tip, axis direction and instance data for one side.
function valveSet(side) {
  const s = side === 'intake' ? -1 : 1;           // intake on -X (driver), exhaust on +X
  const L = VALVE_LEN[side];
  const dir = [s * Math.sin(T), Math.cos(T), 0];   // from valve head toward tip
  const out = [];
  for (const n of [1, 2, 3, 4]) for (const k of [-1, 1]) {
    const head = [s * 18, VALVE_FACE_Y, cz(n) + 17 * k];
    const tip = [head[0] + L * dir[0], head[1] + L * dir[1], head[2]];
    out.push({ cyl: n, head, tip, dir });
  }
  return out;
}
const VALVES = { intake: valveSet('intake'), exhaust: valveSet('exhaust') };
const tiltRot = (side) => [0, 0, side === 'intake' ? ENGINE.valveTilt : -ENGINE.valveTilt];
const along = (v, d) => [v.tip[0] - v.dir[0] * d, v.tip[1] - v.dir[1] * d, v.tip[2]];

// Cam lobe nose angles so each lobe points down (at its follower) at peak lift.
function lobeAngle(cyl, center) {
  const aMax = (((ENGINE.tdcCompression[cyl] + center) % 720) + 720) % 720;
  return 180 - aMax / 2;
}
function camShape(side) {
  const center = side === 'intake' ? ENGINE.valve.intakeCenter : ENGINE.valve.exhaustCenter;
  const lobes = [];
  for (const n of [1, 2, 3, 4]) for (const k of [-1, 1]) lobes.push({ z: cz(n) + 17 * k, angle: lobeAngle(n, center) });
  return {
    type: 'camshaft', z0: -22, length: 470, journals: [27, 123, 219, 315, 411], lobes,
    hpfpLobe: side === 'intake' ? { z: 399, angle: 0 } : undefined,
    reluctorZ: 444,
  };
}
// Timing drive layout in the chain plane (XY), estimated from SM exploded view 506397798.
const TC_Z = -12;
const BAL_WEIGHT = [...Array(13)].map((_, i) => [22 * Math.cos((i / 12) * Math.PI), 22 * Math.sin((i / 12) * Math.PI)]); // half-disc counterweight, flat side on the shaft axis   // timing chain plane
const BC_Z = -32;   // balance shaft chain plane
const SPROCKET = { crank: [0, 0, 24], intake: [-CAM_X, CAM_Y, 48], exhaust: [CAM_X, CAM_Y, 48] };
const BAL = { intake: [-100, 75, 30], exhaust: [100, 75, 30], pump: [98, 8, 22], crank: [0, 0, 26] };

// ---- Fuel, air and exhaust layout (positions from SM location views and SCAN; shapes estimated) ----
const PORT_Y = 300;                       // port flange height on the head side faces (estimated)
const TURBO = { x: 265, y: 262, comp: 225, chra: 266, turb: 310 }; // turbo axis along Z; height, side and fore-aft from the LiDAR scan (compressor outlet flange and heat shield), SM: right side below head level
const RAIL = { x: -132, y: 266 };         // fuel rail below the intake runners (SM)
const PLENUM = { x: -222, y: 318 };       // intake manifold plenum (estimated; SCAN top height)
const TB_Z = -62;                         // throttle body at the front end of the manifold (SM)
const AIRBOX = { x: -10, y: 372, z: -262 }; // ahead of the engine (SM); footprint and lid height from SCAN
const CAC = { y: -45, z: -640 };          // low at the very front (SM)
const intakeRunner = (n) => [[-104, PORT_Y, cz(n)], [-150, 336, cz(n)], [-188, 352, cz(n)], [PLENUM.x + 10, PLENUM.y + 20, cz(n)]];
const exhaustRunner = (n) => {
  const tgt = n === 1 || n === 4 ? TURBO.turb - 12 : TURBO.turb + 12; // dual-plane: 1+4 and 2+3 scrolls
  return [[104, PORT_Y - 6, cz(n)], [146, 294, cz(n)], [176, 294, (cz(n) + tgt) / 2], [192, TURBO.y + 30, tgt]];
};

// ---- Cooling, lubrication, accessories, electrical layout (SM locations; shapes and exact paths estimated) ----
const WP = { x: BAL.pump[0], y: BAL.pump[1] };   // water pump on the balance shaft chain (SM)
const TSTAT = { x: 132, y: 112, z: 430 };          // thermostat housing, right rear of block (SM)
const RAD = { y: 95, z: -590 };                    // radiator, front (SM); tilt estimated
const SURGE = { x: -750, y: 425, z: 305 };         // coolant surge tank, driver-side rear corner on the fender apron (SM, OM; position and height from SCAN)
const BELT_Z = -92, PS_Z = -74;                    // belt planes (estimated)
const PUL = { crank: [0, 0, 80], gen: [-190, 178, 30], ac: [-186, -62, 56], tens: [-82, 122, 34], ps: [172, -58, 60], psTens: [104, 66, 26] };
const ECM_POS = [-800, 290, 525];                  // left rear corner of the bay, outboard behind the wheelhouse (SM, FORUM); estimated
const FUSE_POS = [552, 453, 412];                  // right rear corner, high on the apron (SM, OM, OWNER); position, height and 25.6 deg twist from SCAN
const BATT_POS = [548, 150, 500];                  // under the fuse block, outboard of the right rail (SM, OWNER)
// Engine harness trunks (SM routing views 675762739 and 675792396; exact paths estimated).
// Fuse block harness exit and the junction just below it where the cowl, fender and firewall runs split (SCAN, OWNER photos).
const HJ = [471, 360, 373];
const X100_AT = { pos: [405, 386, 425], rot: [0, 124.5, 0] };     // below the fuse block, in the run toward the cowl (SM)
export const HARNESS = {
  cowl: [[-640, 430, 515], [-600, 345, 505], [-430, 360, 505], [-250, 420, 505], [-62, 476, 470], [150, 424, 492], [330, 400, 470], [364, 386, 452], [446, 386, 397], HJ],
  // Foil-wrapped section along the exhaust side of the cam cover (SCAN, OWNER photos).
  top: [[-62, 476, 470], [-10, 470, 470], [60, 445, 450], [88, 425, 400], [88, 425, 300], [88, 428, 200], [86, 432, 100], [80, 440, 20], [108, 336, -30], [112, 262, -30]],
  left: [[-430, 360, 505], [-300, 300, 445], [-252, 228, 360], [-246, 198, 250], [-246, 198, 130], [-254, 210, 0], [-276, 232, -120], [-360, 160, -420], [-430, 82, -752]],
  // Corrugated harness from the fuse block along the passenger inner fender, around the spring tower, to the front (SCAN, OWNER photos).
  pass: [HJ, [405, 368, 310], [400, 372, 280], [437, 392, 227], [477, 390, 153], [495, 335, 66], [470, 312, 0], [452, 250, -200], [440, 150, -450], [432, 90, -660], [430, 82, -712]],
  // Smaller runs that carry the branches out to groups of connectors (paths estimated; SCAN shows wiring over the outboard top of the intake manifold).
  leftTop: [[-250, 420, 505], [-285, 414, 420], [-302, 408, 300], [-304, 404, 180], [-300, 398, 60], [-310, 380, -40], [-325, 355, -105]],
  leftLow: [[-246, 198, 250], [-236, 110, 300], [-222, 52, 350], [-212, 40, 420]],
  injJumper: [[-170, 132, 174], [-170, 150, 212], [-166, 230, 222], [-164, 286, 215]],      // from X162 up between runners 2 and 3
  injRail: [[-150, 282, -75], [-164, 286, -20], [-164, 286, 215], [-164, 286, 400]],         // along the fuel rail under the runners
  rearR: [[88, 425, 400], [110, 385, 440], [150, 300, 455], [176, 242, 462]],
  firewallR: [HJ, [505, 300, 450], [470, 150, 560], [430, -40, 620], [410, -95, 655]],
  fan: [[452, 250, -200], [300, 230, -380], [130, 205, -425], [70, 185, -430]],
};
const HARNESS_R = { injJumper: 5.5, injRail: 5.5, leftLow: 7, rearR: 7, fan: 6, firewallR: 7, leftTop: 8 };

// ---- Connection points ----------------------------------------------------------------------------------------
// Every hose, pipe and line ends at a port: p = center of the mouth (world mm), d = unit direction pointing out of the
// component along its spigot, r = outside radius of the spigot or neck. route() leaves and enters each port along its
// axis and slides `ins` mm over the spigot, so joints close instead of stopping short or poking in at an angle.
const unit = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const step = (p, d, k) => p.map((v, i) => v + d[i] * k);
const toLocal = (pts, o) => pts.map((q) => q.map((v, i) => v - o[i]));
function rotate(v, rot = [0, 0, 0]) { // Euler XYZ as three.js applies it: Rx * Ry * Rz * v
  const [a, b, c] = rot.map((x) => (x * Math.PI) / 180);
  let [x, y, z] = v;
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  return [x, y, z];
}
// Rotation that turns a part's local -Z axis to point along d.
const aimNegZ = (d) => [(Math.atan2(d[1], -d[2]) * 180) / Math.PI, (Math.asin(-d[0]) * 180) / Math.PI, 0];
const port = (pos, rot, p, d, r) => ({ p: step(pos, rotate(p, rot), 1), d: unit(rotate(d, rot)), r });
function route(a, mids, b, { lead = 45, leadB = lead, ins = 16, insB = ins } = {}) {
  const pts = [];
  if (a) pts.push(step(a.p, a.d, -ins), a.p, step(a.p, a.d, lead));
  pts.push(...mids);
  if (b) pts.push(step(b.p, b.d, leadB), b.p, step(b.p, b.d, -insB));
  return pts;
}
// Hose clamp over the part of a hose that sits on a spigot; hex fitting nut at a metal line's port.
const clampAt = (pt, r, ins = 16) => ({ type: 'ring', R: r + 1.8, r: 1.8, dir: pt.d, at: step(pt.p, pt.d, -ins / 2), tone: 'metal' });
const fittingAt = (pt, r) => ({ type: 'disc', r: r + 3.5, h: 10, seg: 6, dir: pt.d, at: step(pt.p, pt.d, 4), tone: 'metal' });
// Joint between two runs of the same line: the outer run slides `k` mm over the inner one at point j, travelling along t.
const sleeve = (j, t, k = 18) => [step(j, t, -k), j, step(j, t, 30)];

const MAF = { pos: [100, 402, -90], rot: [0, 55, 0] };
const TB_DIR = unit([-0.9, -0.05, -0.43]); // throttle inlet faces outboard and a little forward (owner photo: the hose runs rearward from the pipe, then turns inboard under the harness; SCAN)
const TB = { pos: [-285, 279, 22], rot: aimNegZ(TB_DIR) };
const TB_FLANGE = step(TB.pos, TB_DIR, -26);
const CAT = { at: [236, -10, 500], tilt: -28 };   // converter body center and lean (top end forward)
const CAT_AXIS = rotate([0, 1, 0], [CAT.tilt, 0, 0]);
const PORT = {
  mafOut: port(MAF.pos, MAF.rot, [0, 0, 38], [0, 0, 1], 38),
  ductPcv: { p: [215, 443, 0], d: [0, 1, 0], r: 7 },
  compIn: { p: [TURBO.x, TURBO.y, TURBO.comp - 57], d: [0, 0, -1], r: 40 },
  compOut: { p: [TURBO.x - 62, TURBO.y + 88, TURBO.comp - 2], d: [0, 1, 0], r: 32 },
  icIn: { p: [360, CAC.y, CAC.z], d: [1, 0, 0], r: 30 },
  icOut: { p: [-360, CAC.y, CAC.z], d: [-1, 0, 0], r: 35 },
  tbIn: { p: step(TB.pos, TB_DIR, 28), d: TB_DIR, r: 39.5 },
  radIn: port([0, RAD.y, RAD.z], [-22, 0, 0], [280, 130, 50], [0, 0, 1], 18),
  radOut: port([0, RAD.y, RAD.z], [-22, 0, 0], [280, -120, 50], [0, 0, 1], 18),
  headOut: { p: [118, 352, 10], d: unit([0.75, -0.1, -0.65]), r: 18 },
  headOil: { p: [107, 318, 30], d: [1, 0, 0], r: 5 },
  headCoolant: { p: [107, 345, 62], d: [1, 0, 0], r: 5 },
  blockOilReturn: { p: [132, 80, 262], d: [1, 0, 0], r: 9 },
  tstatIn: { p: [TSTAT.x + 28, TSTAT.y - 20, TSTAT.z - 62], d: [0, 0, -1], r: 17 },
  tstatHeaterA: { p: [TSTAT.x + 10, TSTAT.y + 26, TSTAT.z + 51], d: [0, 0, 1], r: 9 },
  tstatHeaterB: { p: [TSTAT.x - 10, TSTAT.y + 26, TSTAT.z + 51], d: [0, 0, 1], r: 9 },
  tstatSurge: { p: [TSTAT.x - 18, TSTAT.y + 54, TSTAT.z + 16], d: [0, 1, 0], r: 6 },
  tstatTurbo: { p: [TSTAT.x + 37, TSTAT.y + 18, TSTAT.z - 16], d: [1, 0, 0], r: 5 },
  heaterA: { p: [200, 300, 575], d: [0, 0, -1], r: 9 },
  heaterB: { p: [160, 320, 575], d: [0, 0, -1], r: 9 },
  surgeOut: { p: [SURGE.x + 60, SURGE.y - 80, SURGE.z + 70], d: [0, -1, 0], r: 7 },
  chraOilIn: { p: [TURBO.x, TURBO.y + 45, TURBO.turb - 46], d: [0, 1, 0], r: 6 },
  chraOilOut: { p: [TURBO.x, TURBO.y - 44, TURBO.turb - 46], d: [0, -1, 0], r: 10 },
  chraCoolIn: { p: [TURBO.x - 28.8, TURBO.y + 30.4, TURBO.turb - 46], d: unit([-0.6, 0.8, 0]), r: 4.5 },
  chraCoolOut: { p: [TURBO.x - 44, TURBO.y - 10, TURBO.turb - 46], d: [-1, 0, 0], r: 4.5 },
  turbOut: { p: [TURBO.x, TURBO.y, TURBO.turb + 44], d: [0, 0, 1], r: 34 },
  catIn: { p: step(CAT.at, CAT_AXIS, 128), d: CAT_AXIS, r: 36 },
  catOut: { p: step(CAT.at, CAT_AXIS, -128), d: CAT_AXIS.map((v) => -v), r: 36 },
  psResOut: { p: [357, 355, 125], d: [0, -1, 0], r: 7 },
  psPumpIn: { p: [PUL.ps[0] + 18, PUL.ps[1] + 82, 30], d: [0, 1, 0], r: 8 },
  camPcv: { p: [-139, HEAD_TOP + 31 + 22, 40], d: [-1, 0, 0], r: 6 },
  fuelModule: { p: [-100, 182, 1450], d: [0, 1, 0], r: 5 },
};
// Ends of the charge pipe runs (where rubber sleeves overlap the aluminum).
const CP = {
  j1: [236, 452, 56], t1: unit([14, 0, -24]),                  // turbo elbow into the ENG hose
  j2: [278, 438, -150], t2: unit([-0.03, -0.45, -0.89]),       // ENG hose onto the front pipe
  al: [-362, 318, -70],                                         // end of the driver-side aluminum pipe
};
CP.ta = unit([CP.al[0] + 348, CP.al[1] - 352, CP.al[2] + 110]);
const CAT_OUT_END = step(PORT.catOut.p, PORT.catOut.d, 50);
const G106_POS = [440, 110, 440];

const COIL_CODES = { 1: ['P2300', 'P2301'], 2: ['P2303', 'P2304'], 3: ['P2306', 'P2307'], 4: ['P2309', 'P2310'] };
const INJ_CODES = { 1: ['P0261', 'P0262'], 2: ['P0264', 'P0265'], 3: ['P0267', 'P0268'], 4: ['P0270', 'P0271'] };
const ECM_INPUTS = ['ckp_sensor', 'cmp_sensor_intake', 'cmp_sensor_exhaust', 'maf_sensor', 'map_sensor', 'boost_sensor', 'ect_sensor', 'frp_sensor', 'knock_sensors', 'ho2s1', 'ho2s2', 'accelerator_pedal', 'oil_pressure_sensor'];

export const PARTS = [
  // ---------------------------------------------------------------- Engine structure
  {
    id: 'block', name: 'Cylinder block', system: 'structure', xray: true,
    shape: { type: 'group', items: [
      { type: 'extrude', axis: 'y', depth: DECK - 60, outline: [[-104, 0], [104, 0], [104, -440], [-104, -440]], circles: boreCircles(43), at: [0, (DECK + 60) / 2, 0] },
      { type: 'box', w: 272, h: 60, d: 440, at: [0, 30, 220] },
      { type: 'cyl', r: 31, h: 430, axis: 'z', at: [-100, 75, 215] },
      { type: 'cyl', r: 31, h: 430, axis: 'z', at: [100, 75, 215] },
      ...[60, 156, 252, 348, 420].flatMap((z) => [{ type: 'box', w: 8, h: 140, d: 14, at: [-107, 140, z], tone: 'mainDark' }, { type: 'box', w: 8, h: 140, d: 14, at: [107, 140, z], tone: 'mainDark' }]),
      ...[120, 300].map((z) => ({ type: 'cyl', r: 17, h: 4, axis: 'x', at: [-109, 165, z], tone: 'metal' })),
      { type: 'box', w: 40, h: 50, d: 70, at: [-128, 110, 200], tone: 'mainDark' },
      { type: 'box', w: 40, h: 50, d: 70, at: [128, 110, 200], tone: 'mainDark' },
      { type: 'rbox', w: 60, h: 80, d: 90, r: 10, at: [-136, 80, 330], tone: 'mainDark' },
    ] },
    pos: [0, 0, 0],
    explode: [],
    feeds: { from: ['water_pump', 'oil_filter'], to: ['cylinder_head', 'crankshaft'] },
    desc: 'The aluminum block holds the four cylinders. Pressed-in iron liners form the bores the pistons slide in. Water jackets around the bores carry coolant, and oil galleries carry oil to the crankshaft and up to the head. It is the Gen II Ecotec block shared with the 2.4L, with extra strength for the turbo.',
    symptoms: ['External coolant or oil leaks at the block seams', 'Overheating damage can distort the deck and cause head gasket failure'],
    codes: [],
    pn: 'Serviced as a short block assembly',
    source: 'SM engine description; dimensions from GMR deck height and forum bore spacing', confidence: 'sourced',
  },
  {
    id: 'bedplate', name: 'Bedplate (lower crankcase)', system: 'structure', xray: true,
    shape: { type: 'box', w: 272, h: 55, d: 440 },
    pos: [0, -27.5, 220],
    explode: [E(4, [0, -1, 0], 330)],
    feeds: { from: ['block'], to: ['crankshaft'] },
    desc: 'A one-piece aluminum lower crankcase with the five main bearing caps cast into it. It bolts to the bottom of the block and clamps the crankshaft in place. The thrust bearing is on the second main from the front.',
    symptoms: ['Low oil pressure if main bearings wear', 'Knocking from the bottom end'],
    codes: [],
    pn: 'Part of the engine block assembly',
    source: 'SM (bedplate, 5 mains, thrust on #2)', confidence: 'sourced',
  },
  {
    id: 'oil_pan', name: 'Oil pan', system: 'structure', xray: true,
    shape: { type: 'oilPan', w: 262, h: 145, d: 430 },
    pos: [0, -127.5, 220],
    explode: [E(1, [0, -1, 0], 260)],
    feeds: { from: ['bedplate'], to: ['oil_pickup'] },
    desc: 'The pan at the bottom of the engine holds the oil. Oil drains back here from the head and the turbo, and the pump pulls it up through the pickup screen. The drain plug is underneath.',
    symptoms: ['Oil drips under the car', 'Low oil level'],
    codes: [],
    pn: 'See GM catalog (not listed in CHARM P&L)',
    source: 'SM (bottom of engine); shape estimated', confidence: 'sourced',
  },
  {
    id: 'head_gasket', name: 'Cylinder head gasket', system: 'structure',
    shape: { type: 'extrude', axis: 'y', depth: 2, outline: [[-104, 6], [104, 6], [104, -446], [-104, -446]], circles: boreCircles(44.5) },
    pos: [0, DECK + 1, 0],
    explode: [E(2, [0, 1, 0], 150)],
    feeds: { from: ['block'], to: ['cylinder_head'] },
    desc: 'A multi-layer steel gasket that seals the head to the block. It keeps combustion pressure in the cylinders and keeps coolant and oil in their own passages.',
    symptoms: ['Coolant loss with no visible leak', 'White exhaust smoke', 'Overheating', 'Bubbles in the coolant surge tank', 'Misfire on a cold start'],
    codes: ['P0300', 'P0128'],
    pn: '12589346 (CHARM P&L)',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'cylinder_head', name: 'Cylinder head', system: 'structure', xray: true,
    shape: { type: 'group', items: [
      { type: 'box', w: 214, h: ENGINE.headHeight - 8, d: 452, at: [0, -4, 0] },
      { type: 'box', w: 196, h: 10, d: 452, at: [0, ENGINE.headHeight / 2 - 5, 0] },
      { type: 'box', w: 6, h: 54, d: 430, at: [-109, 300 - (DECK + ENGINE.headHeight / 2 + 2), 2], tone: 'mainDark' },
      { type: 'box', w: 6, h: 54, d: 430, at: [109, 294 - (DECK + ENGINE.headHeight / 2 + 2), 2], tone: 'mainDark' },
      ...CYL_Z.map((z) => ({ type: 'cyl', r: 13, h: 10, axis: 'x', at: [-112, 266 - (DECK + ENGINE.headHeight / 2 + 2), z - 218], tone: 'mainDark' })),
      ...[-200, -100, 0, 100, 200].flatMap((dz) => [{ type: 'cyl', r: 6, h: 10, axis: 'x', at: [-113, 330 - (DECK + ENGINE.headHeight / 2 + 2), dz], tone: 'metal' }, { type: 'cyl', r: 6, h: 10, axis: 'x', at: [113, 324 - (DECK + ENGINE.headHeight / 2 + 2), dz], tone: 'metal' }]),
      // coolant outlet neck for the upper radiator hose, oil and coolant fittings for the turbo lines
      { type: 'disc', r: 18, h: 40, dir: PORT.headOut.d, at: toLocal([step(PORT.headOut.p, PORT.headOut.d, -20)], [0, DECK + ENGINE.headHeight / 2 + 2, 218])[0] },
      { type: 'ring', R: 19, r: 1.6, dir: PORT.headOut.d, at: toLocal([step(PORT.headOut.p, PORT.headOut.d, -6)], [0, DECK + ENGINE.headHeight / 2 + 2, 218])[0] },
    ] },
    pos: [0, DECK + ENGINE.headHeight / 2 + 2, 218],
    explode: [HEAD_LIFT],
    feeds: { from: ['head_gasket', 'block', 'intake_manifold'], to: ['exhaust_manifold', 'cam_cover'] },
    desc: 'The aluminum head sits on top of the block. It holds the 16 valves, both camshafts, the spark plugs, and the direct injectors, which sit below the intake ports. Intake ports are on the driver side and exhaust ports on the passenger side. The LNF head is unique to this engine because of the injector bosses.',
    symptoms: ['Coolant or oil leaks at the head', 'Low compression', 'Overheating can warp it'],
    codes: [],
    pn: 'Serviced as an assembly (see GM catalog)',
    source: 'SM; height from SAAB (estimated)', confidence: 'sourced',
  },
  {
    id: 'cam_cover', name: 'Camshaft cover', system: 'structure', xray: true,
    shape: { type: 'camCover' },
    pos: [0, HEAD_TOP + 31, 215],
    explode: [E(1, [0, 1, 0], 230), HEAD_LIFT],
    feeds: { from: ['cylinder_head'], to: ['pcv_system', 'ignition_coils'] },
    desc: 'The cover over the camshafts. It has a steel baffle inside that separates oil from crankcase gases, and the calibrated PCV orifice is built into it. The four ignition coils mount through it, and the oil fill cap is at its rear end.',
    symptoms: ['Oil leaks at the cover gasket', 'Oil in the intake from a failed PCV baffle'],
    codes: [],
    pn: 'Gasket 12609291 (CHARM P&L)',
    source: 'SM (PCV orifice integral; mounting locations for ignition)', confidence: 'sourced',
  },
  {
    id: 'front_cover', name: 'Front (timing) cover', system: 'structure', xray: true,
    shape: { type: 'group', items: [
      { type: 'extrude', depth: 40, outline: [[-140, -62], [140, -62], [152, 60], [132, 230], [124, 430], [-124, 430], [-132, 230], [-152, 60]], circles: [[0, 0, 20]] },
      ...[[-130, -50], [130, -50], [-145, 60], [145, 60], [-126, 230], [126, 230], [-118, 410], [118, 410], [-60, 425], [60, 425], [0, 160], [0, 300]].map(([x, y]) => ({ type: 'cyl', r: 6, h: 8, axis: 'z', seg: 6, at: [x, y, -23], tone: 'metal' })),
      { type: 'cyl', r: 36, h: 4, axis: 'z', at: [WP.x, WP.y, -22], tone: 'mainDark' },
      ...[0, 1, 2, 3].map((i) => ({ type: 'cyl', r: 4.5, h: 6, axis: 'z', seg: 6, at: [WP.x + 28 * Math.cos(i * Math.PI / 2 + 0.6), WP.y + 28 * Math.sin(i * Math.PI / 2 + 0.6), -25], tone: 'metal' })),
      { type: 'torus', R: 24, r: 3, axis: 'z', at: [0, 0, -21], tone: 'rubber' },
    ] },
    pos: [0, 0, -22],
    explode: [E(1, [0, 0, -1], 260)],
    feeds: { from: ['oil_pump'], to: ['timing_chain'] },
    desc: 'The cover over the timing and balance shaft chains at the front of the engine. The gerotor oil pump and its pressure relief valve are built into it, and it has an access plate for the chain-driven water pump. GM sells the front cover with the oil pump as one part.',
    symptoms: ['Oil leak at the front of the engine', 'Low oil pressure if the pump wears'],
    codes: ['P0520'],
    pn: '12606580 (front cover, includes oil pump; CHARM P&L)',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'top_cover', name: 'Engine top cover and insulator', system: 'structure', defaultHidden: true,
    shape: { type: 'rbox', w: 230, h: 20, d: 400, r: 8 },
    pos: [0, HEAD_TOP + 100, 205],
    explode: [E(1, [0, 1, 0], 400)],
    feeds: { from: [], to: [] },
    desc: 'A plastic cover with a foam insulator over the top of the engine, held on studs. The oil fill cap passes through it. It is hidden by default because it is not fitted in our LiDAR scan.',
    symptoms: [], codes: [], pn: 'See GM catalog',
    source: 'SM; absent in SCAN', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Rotating assembly
  {
    id: 'crankshaft', name: 'Crankshaft', system: 'rotating',
    shape: { type: 'crankshaft' },
    pos: [0, 0, 0],
    explode: [E(4, [0, -1, 0], 200)],
    anim: { type: 'crank' },
    feeds: { from: ['pistons', 'connecting_rods'], to: ['flexplate', 'balancer', 'timing_chain', 'oil_pump'] },
    desc: 'Forged steel crankshaft with five main journals. The rods push on its offset crankpins and turn it. Pins 1 and 4 point the same way and pins 2 and 3 point opposite. The front drives the timing chain, the balance shaft chain, the oil pump and the belt pulley. The rear drives the flexplate and transmission. A 58X reluctor wheel tells the crank sensor its position.',
    symptoms: ['Deep knocking that rises with rpm', 'Low oil pressure'],
    codes: ['P0335', 'P0336', 'P0016', 'P0017'],
    pn: 'See GM catalog',
    source: 'SM (5 mains, 58X wheel); throw from 86 mm stroke', confidence: 'sourced',
  },
  ...[1, 2, 3, 4].map((n) => ({
    id: `piston_${n}`, name: `Piston ${n} with rings`, system: 'rotating', shapeKey: 'piston',
    group: 'pistons',
    shape: { type: 'piston' },
    pos: [0, pistonPinY(0, PIN_PHASE[n]), cz(n)],
    explode: [E(4, [0, 1, 0], 520)],
    anim: { type: 'piston', cyl: n },
    feeds: { from: ['injectors', 'spark_plugs', 'intake_valves'], to: [`conrod_${n}`] },
    desc: `Cast aluminum piston for cylinder ${n}. The dished crown helps steer the injector spray toward the spark plug. Three rings seal it: two compression rings and an oil control ring. An oil jet under it sprays oil on its underside to cool it. Cylinder 1 is at the front, and the firing order is 1-3-4-2.`,
    symptoms: ['Low compression in one cylinder', 'Oil burning and blue smoke', 'Misfire in that cylinder'],
    codes: [`P030${n}`, 'P0300'],
    pn: 'See GM catalog',
    source: 'SM (cast pistons, oil squirters); compression height from Wiseco replica (estimated)', confidence: 'sourced',
  })),
  ...[1, 2, 3, 4].map((n) => ({
    id: `conrod_${n}`, name: `Connecting rod ${n}`, system: 'rotating', shapeKey: 'conrod',
    group: 'connecting_rods',
    shape: { type: 'conrod' },
    pos: [0, pistonPinY(0, PIN_PHASE[n]), cz(n)],
    explode: [E(4, [0, 1, 0], 520)],
    anim: { type: 'rod', cyl: n },
    feeds: { from: [`piston_${n}`], to: ['crankshaft'] },
    desc: `Forged steel rod linking piston ${n} to its crankpin. It turns the piston's up-and-down motion into rotation. Oil reaches its big-end bearing through drillings in the crank.`,
    symptoms: ['Rod knock (sharp knock under load)', 'Low oil pressure'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM; length 145.5 mm from SAAB B207 (estimated)', confidence: 'sourced',
  })),
  {
    id: 'flexplate', name: 'Flexplate', system: 'rotating',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 140, h: 4, axis: 'z', seg: 48 },
      { type: 'sprocket', r: 148, h: 8, teeth: 110, tooth: 4, axis: 'z', tone: 'steel' },
      { type: 'cyl', r: 46, h: 10, axis: 'z', at: [0, 0, -4], tone: 'steel' },
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ type: 'cyl', r: 14, h: 6, axis: 'z', at: [95 * Math.cos(i * Math.PI / 3), 95 * Math.sin(i * Math.PI / 3), 0], tone: 'mainDark' })),
    ] },
    pos: [0, 0, 462],
    explode: [E(1, [0, 0, 1], 240)],
    anim: { type: 'spin', axis: 'z', ratio: 1 },
    feeds: { from: ['crankshaft'], to: ['bellhousing'] },
    desc: 'A thin steel plate bolted to the rear of the crankshaft. It carries the ring gear the starter engages, and it connects the crankshaft to the 5L40-E torque converter.',
    symptoms: ['Clunk or rattle at idle from a cracked flexplate', 'Starter grinding from worn ring gear teeth'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM exploded view (44 - flywheel, automatic)', confidence: 'sourced',
  },
  {
    id: 'balancer', name: 'Harmonic balancer and crank pulley', system: 'rotating',
    shape: { type: 'balancer' },
    pos: [0, 0, -80],
    explode: [E(1, [0, 0, -1], 320)],
    anim: { type: 'spin', axis: 'z', ratio: 1 },
    feeds: { from: ['crankshaft'], to: ['serpentine_belt', 'ps_belt'] },
    desc: 'Bolted to the front of the crankshaft. Its rubber-mounted ring damps crankshaft twisting vibration. It has two belt grooves: one drives the serpentine belt (generator and A/C) and one drives the separate power steering belt.',
    symptoms: ['Wobbling pulley', 'Belt squeal or belt walking off', 'Vibration'],
    codes: [],
    pn: '12585233 (CHARM P&L)',
    source: 'SM (crank pulley drives serpentine and separate PS belt)', confidence: 'sourced',
  },
  {
    id: 'rear_main_seal', name: 'Rear main seal', system: 'rotating',
    shape: { type: 'torus', R: 47, r: 4, axis: 'z', seg: 40, seg2: 6 },
    pos: [0, 0, 444],
    explode: [E(1, [0, 0, 1], 120)],
    feeds: { from: ['crankshaft'], to: [] },
    desc: 'A one-piece lip seal pressed into the rear of the block around the crankshaft flange. It keeps oil inside where the crank exits the block.',
    symptoms: ['Oil dripping from between the engine and transmission'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'balance_shaft_intake', name: 'Balance shaft, intake side', system: 'rotating',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 10, h: 440, axis: 'z', tone: 'metal' },
      { type: 'extrude', outline: BAL_WEIGHT, depth: 70, at: [0, 0, -150] },
      { type: 'extrude', outline: BAL_WEIGHT, depth: 70, at: [0, 0, 150] },
      ...[-185, -60, 60, 185].map((z) => ({ type: 'cyl', r: 14, h: 18, axis: 'z', at: [0, 0, z], tone: 'metal' })),
      { type: 'sprocket', r: 30, h: 10, teeth: 22, axis: 'z', at: [0, 0, -242] },
    ] },
    pos: [-100, 75, 210],
    explode: [E(4, [-1, 0, 0], 220)],
    anim: { type: 'spin', axis: 'z', ratio: -ENGINE.balanceShaftRatio },
    feeds: { from: ['balance_chain'], to: [] },
    desc: 'One of two balance shafts mounted in the block on either side of the crankcase. They turn in opposite directions at twice crank speed. Their offset weights cancel the shaking that a four-cylinder engine makes twice per revolution, so the engine runs smoother.',
    symptoms: ['Vibration', 'Rattle from the balance shaft chain at the front'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (2 block-mounted shafts, single chain); 2x speed estimated', confidence: 'sourced',
  },
  {
    id: 'balance_shaft_exhaust', name: 'Balance shaft, exhaust side', system: 'rotating',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 10, h: 440, axis: 'z', tone: 'metal' },
      { type: 'extrude', outline: BAL_WEIGHT, depth: 70, at: [0, 0, -150] },
      { type: 'extrude', outline: BAL_WEIGHT, depth: 70, at: [0, 0, 150] },
      ...[-185, -60, 60, 185].map((z) => ({ type: 'cyl', r: 14, h: 18, axis: 'z', at: [0, 0, z], tone: 'metal' })),
      { type: 'sprocket', r: 30, h: 10, teeth: 22, axis: 'z', at: [0, 0, -242] },
    ] },
    pos: [100, 75, 210],
    explode: [E(4, [1, 0, 0], 220)],
    anim: { type: 'spin', axis: 'z', ratio: ENGINE.balanceShaftRatio },
    feeds: { from: ['balance_chain'], to: [] },
    desc: 'The second balance shaft, on the exhaust side of the crankcase. It spins opposite to the intake-side shaft at twice crank speed.',
    symptoms: ['Vibration', 'Rattle from the balance shaft chain at the front'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Valvetrain and timing
  {
    id: 'camshaft_intake', name: 'Intake camshaft', system: 'valvetrain',
    shape: camShape('intake'),
    pos: [-CAM_X, CAM_Y, 0],
    explode: [HEAD_LIFT, CAMS_OUT],
    anim: { type: 'cam', side: 'intake' },
    feeds: { from: ['cam_phaser_intake'], to: ['intake_valves', 'hpfp', 'cmp_sensor_intake'] },
    desc: 'Cast iron camshaft on the driver (intake) side. It turns at half crank speed, and each egg-shaped lobe pushes a roller follower to open an intake valve. A three-lobe cam at the rear drives the high-pressure fuel pump, and a four-tooth wheel at the rear end is read by the intake cam sensor. The phaser on its front end can advance or retard it while the engine runs.',
    symptoms: ['Ticking from worn lobes or followers', 'Cam correlation codes if the timing jumps'],
    codes: ['P0016', 'P0011', 'P0341'],
    pn: 'See GM catalog',
    source: 'SM (DOHC, cast iron cams, 4-tooth wheels, HPFP 3-lobe cam); lobe timing GMCAM', confidence: 'sourced',
  },
  {
    id: 'camshaft_exhaust', name: 'Exhaust camshaft', system: 'valvetrain',
    shape: camShape('exhaust'),
    pos: [CAM_X, CAM_Y, 0],
    explode: [HEAD_LIFT, CAMS_OUT],
    anim: { type: 'cam', side: 'exhaust' },
    feeds: { from: ['cam_phaser_exhaust'], to: ['exhaust_valves', 'cmp_sensor_exhaust'] },
    desc: 'The camshaft on the passenger (exhaust) side. It opens the exhaust valves at half crank speed. Its four-tooth target wheel at the rear is read by the exhaust cam sensor, and its own phaser at the front adjusts its timing.',
    symptoms: ['Ticking from worn lobes', 'Cam correlation codes'],
    codes: ['P0017', 'P0014', 'P0366'],
    pn: 'See GM catalog',
    source: 'SM; lobe timing GMCAM', confidence: 'sourced',
  },
  {
    id: 'cam_phaser_intake', name: 'Intake cam phaser', system: 'valvetrain',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 40, h: 22, axis: 'z', seg: 32 },
      { type: 'sprocket', r: SPROCKET.intake[2], h: 8, teeth: 36, axis: 'z', at: [0, 0, 2] },
    ] },
    pos: [-CAM_X, CAM_Y, TC_Z],
    explode: [HEAD_LIFT, E(3, [0, 0, -1], 120)],
    anim: { type: 'cam', side: 'intake' },
    feeds: { from: ['timing_chain', 'cam_solenoid_intake'], to: ['camshaft_intake'] },
    desc: 'The intake camshaft actuator. The timing chain turns its outer sprocket, and oil pressure, metered by the intake cam phaser solenoid, rotates the inner part relative to the sprocket. That shifts intake valve timing while driving. At hot idle it sits at 0 degrees.',
    symptoms: ['Rattle on start-up', 'Rough idle', 'Low power', 'Cam timing codes'],
    codes: ['P0011', 'P0016', 'P2088', 'P2089'],
    pn: '12578515 (CHARM P&L)',
    source: 'SM (hydraulic actuators on both cams, solenoids at front)', confidence: 'sourced',
  },
  {
    id: 'cam_phaser_exhaust', name: 'Exhaust cam phaser', system: 'valvetrain',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 40, h: 22, axis: 'z', seg: 32 },
      { type: 'sprocket', r: SPROCKET.exhaust[2], h: 8, teeth: 36, axis: 'z', at: [0, 0, 2] },
    ] },
    pos: [CAM_X, CAM_Y, TC_Z],
    explode: [HEAD_LIFT, E(3, [0, 0, -1], 120)],
    anim: { type: 'cam', side: 'exhaust' },
    feeds: { from: ['timing_chain', 'cam_solenoid_exhaust'], to: ['camshaft_exhaust'] },
    desc: 'The exhaust camshaft actuator. It works like the intake phaser, under control of the exhaust cam phaser solenoid.',
    symptoms: ['Rattle on start-up', 'Rough idle', 'Cam timing codes'],
    codes: ['P0014', 'P0017', 'P2090', 'P2091'],
    pn: '12621505 (CHARM P&L)',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'cam_solenoid_intake', name: 'Intake cam phaser solenoid', system: 'valvetrain',
    shape: { type: 'solenoid', len: 40, spool: true, wireDir: 'y' },
    pos: [-34, CAM_Y + 52, -4],
    explode: [E(1, [0, 1, -0.3], 180), HEAD_LIFT],
    feeds: { from: ['ecm', 'oil_pump'], to: ['cam_phaser_intake'] },
    desc: 'Also called the camshaft position actuator solenoid valve. It sits at the front top of the head, on the driver side of the pair. The engine computer pulses it to send oil to one side or the other of the intake phaser.',
    symptoms: ['Cam timing codes', 'Rough idle or stalling if stuck open', 'Low power'],
    codes: ['P0010', 'P0011', 'P2088', 'P2089'],
    pn: '12679099 (GM catalog; CHARM P&L has labor only)',
    source: 'SM exploded view 506333123 item 1; locations', confidence: 'sourced',
  },
  {
    id: 'cam_solenoid_exhaust', name: 'Exhaust cam phaser solenoid', system: 'valvetrain',
    shape: { type: 'solenoid', len: 40, spool: true, wireDir: 'y' },
    pos: [34, CAM_Y + 52, -4],
    explode: [E(1, [0, 1, -0.3], 180), HEAD_LIFT],
    feeds: { from: ['ecm', 'oil_pump'], to: ['cam_phaser_exhaust'] },
    desc: 'The solenoid valve that controls oil to the exhaust cam phaser. It sits beside the intake solenoid at the front top of the head.',
    symptoms: ['Cam timing codes', 'Rough idle if stuck'],
    codes: ['P0013', 'P0014', 'P2090', 'P2091'],
    pn: '12679100 (GM catalog)',
    source: 'SM exploded view 506333123 item 4', confidence: 'sourced',
  },
  {
    id: 'intake_valves', name: 'Intake valves (8)', system: 'valvetrain',
    shape: { type: 'valve', stem: ENGINE.valveStem, head: ENGINE.valveHead.intake, len: VALVE_LEN.intake },
    instances: VALVES.intake.map((v) => ({ pos: v.tip, rot: tiltRot('intake'), cyl: v.cyl })),
    pos: [0, 0, 0],
    explode: [HEAD_LIFT],
    anim: { type: 'valves', side: 'intake' },
    feeds: { from: ['intake_ports', 'camshaft_intake'], to: ['cylinders'] },
    desc: 'Two intake valves per cylinder let the air charge into the cylinder. The cam pushes them open and the springs close them. Intake valves have rotators under their springs and must not be ground during a valve job (GM says replace them).',
    symptoms: ['Low compression', 'Misfire', 'Carbon buildup on the valve backs is common on direct-injection engines, because fuel never washes them'],
    codes: ['P0300'],
    pn: 'See GM catalog',
    source: 'SM (2 intake + 2 exhaust per cylinder, rotators on intake); sizes SAAB (estimated)', confidence: 'sourced',
  },
  {
    id: 'exhaust_valves', name: 'Exhaust valves (8)', system: 'valvetrain',
    shape: { type: 'valve', stem: ENGINE.valveStem, head: ENGINE.valveHead.exhaust, len: VALVE_LEN.exhaust },
    instances: VALVES.exhaust.map((v) => ({ pos: v.tip, rot: tiltRot('exhaust'), cyl: v.cyl })),
    pos: [0, 0, 0],
    explode: [HEAD_LIFT],
    anim: { type: 'valves', side: 'exhaust' },
    feeds: { from: ['cylinders', 'camshaft_exhaust'], to: ['exhaust_ports'] },
    desc: 'Two exhaust valves per cylinder let burned gas out to the exhaust manifold. On this engine they are sodium-filled to carry heat away from the valve head.',
    symptoms: ['Low compression', 'Misfire', 'Burned valve from running lean or hot'],
    codes: ['P0300'],
    pn: 'See GM catalog',
    source: 'SM; sodium-filled per GMPK', confidence: 'sourced',
  },
  {
    id: 'valve_springs', name: 'Valve springs (16)', system: 'valvetrain',
    shape: { type: 'spring', R: 11, r: 1.8, h: 32, turns: 6 },
    instances: [...VALVES.intake.map((v) => ({ pos: along(v, 28), rot: tiltRot('intake'), cyl: v.cyl, side: 'intake' })),
      ...VALVES.exhaust.map((v) => ({ pos: along(v, 28), rot: tiltRot('exhaust'), cyl: v.cyl, side: 'exhaust' }))],
    pos: [0, 0, 0],
    explode: [HEAD_LIFT],
    anim: { type: 'springs' },
    feeds: { from: ['camshaft_intake', 'camshaft_exhaust'], to: ['intake_valves', 'exhaust_valves'] },
    desc: 'Each valve has a coil spring that pulls it shut after the cam lobe passes. They are the same spring across Ecotec engines: about 245-271 N closed and 525-575 N fully open.',
    symptoms: ['Misfire at high rpm from a weak or broken spring'],
    codes: ['P0300'],
    pn: 'See GM catalog',
    source: 'SM spring loads img 510458651', confidence: 'sourced',
  },
  {
    id: 'roller_followers', name: 'Roller finger followers (16)', system: 'valvetrain',
    shape: { type: 'follower', span: FOLLOWER_SPAN },
    instances: [...VALVES.intake.map((v) => ({ pos: [v.tip[0], v.tip[1] + 3, v.tip[2]], rot: [0, 180, 0], cyl: v.cyl, side: 'intake' })),
      ...VALVES.exhaust.map((v) => ({ pos: [v.tip[0], v.tip[1] + 3, v.tip[2]], rot: [0, 0, 0], cyl: v.cyl, side: 'exhaust' }))],
    pos: [0, 0, 0],
    explode: [HEAD_LIFT, E(3, [0, 1, 0], 60)],
    anim: { type: 'followers' },
    feeds: { from: ['camshaft_intake', 'camshaft_exhaust', 'lash_adjusters'], to: ['intake_valves', 'exhaust_valves'] },
    desc: 'Small levers between each cam lobe and valve. One end pivots on a hydraulic lash adjuster, the other end presses the valve tip, and a roller in the middle rides on the cam lobe. The roller cuts friction.',
    symptoms: ['Ticking noise', 'A follower can fall out of place if a lash adjuster collapses'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (roller finger followers with hydraulic lash adjusters)', confidence: 'sourced',
  },
  {
    id: 'lash_adjusters', name: 'Hydraulic lash adjusters (16)', system: 'valvetrain',
    shape: { type: 'cyl', r: 6, h: 26, seg: 12 },
    instances: [...VALVES.intake.map((v) => ({ pos: [v.tip[0] - FOLLOWER_SPAN, v.tip[1] - 10, v.tip[2]], cyl: v.cyl })),
      ...VALVES.exhaust.map((v) => ({ pos: [v.tip[0] + FOLLOWER_SPAN, v.tip[1] - 10, v.tip[2]], cyl: v.cyl }))],
    pos: [0, 0, 0],
    explode: [HEAD_LIFT],
    feeds: { from: ['oil_gallery'], to: ['roller_followers'] },
    desc: 'Oil-filled plungers that the followers pivot on. Engine oil pressure pumps them up so there is always zero clearance in the valvetrain, so the valves never need adjusting.',
    symptoms: ['Tick at start-up that fades as oil pressure builds', 'Constant tick if one is worn or dirty oil blocks it'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'timing_chain', name: 'Timing chain', system: 'valvetrain',
    shape: { type: 'loop', circles: [SPROCKET.intake, SPROCKET.exhaust, SPROCKET.crank], thick: 3.5, width: 14 },
    pos: [0, 0, TC_Z],
    explode: [E(2, [0, 0, -1], 200)],
    anim: { type: 'none' },
    feeds: { from: ['crankshaft'], to: ['cam_phaser_intake', 'cam_phaser_exhaust'] },
    desc: 'A single-row roller chain that drives both camshafts from the crankshaft at half speed. Three colored links line up with marks on the crank and both phasers for timing. An oil nozzle sprays it.',
    symptoms: ['Rattle at start-up', 'Cam/crank correlation codes from a stretched chain', 'Engine will not run if it jumps teeth'],
    codes: ['P0016', 'P0017'],
    pn: '12600850 chain package (CHARM P&L); kit 12680750 (GM catalog)',
    source: 'SM (single-row roller chain, 3 colored links); layout estimated from exploded view', confidence: 'sourced',
  },
  {
    id: 'timing_guides', name: 'Timing chain guides', system: 'valvetrain',
    shape: { type: 'group', items: [
      { type: 'box', w: 12, h: 300, d: 16, at: [-82, 178, 0], rot: [0, 0, 13] },   // fixed guide (tight side)
      { type: 'box', w: 12, h: 280, d: 16, at: [84, 190, 0], rot: [0, 0, -13] },   // adjustable guide (slack side)
      { type: 'box', w: 70, h: 10, d: 16, at: [0, CAM_Y + 58, 0] },               // upper guide between cams
    ] },
    pos: [0, 0, TC_Z],
    explode: [E(2, [0, 0, -1], 240)],
    feeds: { from: ['timing_chain'], to: [] },
    desc: 'Plastic-faced guides that steer the timing chain: a fixed guide on the tight side, an adjustable guide pushed by the tensioner on the slack side, and an upper guide between the two cam sprockets.',
    symptoms: ['Rattle from broken guide pieces', 'Plastic bits in the oil pan'],
    codes: ['P0016'],
    pn: '12588387 (CHARM P&L, one guide)',
    source: 'SM exploded view 506397798; exact shapes estimated', confidence: 'estimated',
  },
  {
    id: 'timing_tensioner', name: 'Timing chain tensioner', system: 'valvetrain',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 11, h: 56, axis: 'x' },
      { type: 'cyl', r: 15, h: 12, axis: 'x', at: [24, 0, 0] },
    ] },
    pos: [118, 250, TC_Z],
    explode: [E(1, [1, 0, -0.3], 160)],
    feeds: { from: ['oil_pump'], to: ['timing_guides'] },
    desc: 'A ratchet-type tensioner that threads into the head. Oil pressure and a spring push the adjustable guide against the chain to take up slack.',
    symptoms: ['Rattle for a few seconds after start-up'],
    codes: ['P0016'],
    pn: '12608580 (CHARM P&L)',
    source: 'SM (tensioner threads into the head, ratchet type); side estimated', confidence: 'estimated',
  },
  {
    id: 'balance_chain', name: 'Balance shaft chain, guides and tensioner', system: 'valvetrain',
    shape: { type: 'group', items: [
      { type: 'loop', ccw: true, circles: [BAL.intake, BAL.crank, BAL.pump, BAL.exhaust], thick: 3, width: 12 },
      { type: 'box', w: 150, h: 10, d: 14, at: [0, 120, 0] },
      { type: 'box', w: 12, h: 60, d: 14, at: [-84, 30, 0], rot: [0, 0, 40] },
      { type: 'cyl', r: 10, h: 40, axis: 'x', at: [-80, -30, 0] },
    ] },
    pos: [0, 0, BC_Z],
    explode: [E(2, [0, 0, -1], 260)],
    feeds: { from: ['crankshaft'], to: ['balance_shaft_intake', 'balance_shaft_exhaust', 'water_pump'] },
    desc: 'A second chain behind the front cover. The crankshaft drives both balance shafts and the water pump with it. A hydraulic tensioner fed by engine oil keeps it tight.',
    symptoms: ['Rattle at the front of the engine', 'Overheating if the water pump drive fails'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (single chain drives balance shafts and water pump; hydraulic tensioner); layout estimated', confidence: 'sourced',
  },
  {
    id: 'crank_sprockets', name: 'Crankshaft sprockets', system: 'valvetrain',
    shape: { type: 'group', items: [
      { type: 'sprocket', r: SPROCKET.crank[2], h: 10, teeth: 18, axis: 'z', at: [0, 0, TC_Z] },
      { type: 'sprocket', r: BAL.crank[2], h: 10, teeth: 20, axis: 'z', at: [0, 0, BC_Z] },
    ] },
    pos: [0, 0, 0],
    explode: [E(4, [0, -1, 0], 200)],
    anim: { type: 'spin', axis: 'z', ratio: 1 },
    feeds: { from: ['crankshaft'], to: ['timing_chain', 'balance_chain'] },
    desc: 'Two sprockets on the crank snout: one for the timing chain and one for the balance shaft chain.',
    symptoms: [], codes: [], pn: 'See GM catalog',
    source: 'SM exploded view 506397798 (8, 35)', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Ignition
  ...[1, 2, 3, 4].map((n) => ({
    id: `coil_${n}`, name: `Ignition coil ${n}`, system: 'ignition', shapeKey: 'coil', group: 'ignition_coils',
    shape: { type: 'coil' },
    pos: [0, 286 + 100, cz(n)], rot: [0, 140, 0],
    explode: [E(1, [0, 1, 0], 320), HEAD_LIFT],
    anim: { type: 'coil', cyl: n },
    feeds: { from: ['ecm', 'fuse_block'], to: [`spark_plug_${n}`] },
    desc: `Coil-on-plug ignition coil for cylinder ${n}. It has its own driver built in. When the engine computer pulses its control wire, the coil fires a high-voltage spark through a short spring-loaded boot into the spark plug. Coil 1 is at the front.`,
    symptoms: [`Misfire on cylinder ${n}`, 'Flashing check engine light under load', 'Rough idle'],
    codes: [...COIL_CODES[n], `P030${n}`, 'P0300', 'P167D'],
    pn: '12578224 (CHARM P&L)',
    source: 'SM (individual coil/modules on the cam cover); SCAN (4 coil connectors in a row)', confidence: 'sourced',
  })),
  ...[1, 2, 3, 4].map((n) => ({
    id: `spark_plug_${n}`, name: `Spark plug ${n}`, system: 'ignition', shapeKey: 'sparkplug', group: 'spark_plugs',
    shape: { type: 'sparkplug' },
    pos: [0, 272, cz(n)],
    explode: [HEAD_LIFT, E(3, [0, 1, 0], 260)],
    feeds: { from: [`coil_${n}`], to: [`piston_${n}`] },
    desc: `Iridium spark plug in the center of cylinder ${n}'s combustion chamber. It ignites the air-fuel mix just before the piston reaches the top of the compression stroke. GM lists the replacement as pre-gapped.`,
    symptoms: ['Misfire', 'Hard starting', 'Poor fuel economy'],
    codes: [`P030${n}`],
    pn: '12681658 (GM catalog; SM spec page lists 12590701)',
    source: 'SM', confidence: 'sourced',
  })),

  {
    id: 'cylinders', name: 'Combustion chambers (4)', system: 'structure',
    shape: { type: 'group', items: CYL_Z.map((z) => ({ type: 'lathe', seg: 24, pts: [[0, 12], [20, 10], [36, 5], [43, 0], [43, -1], [0, -1]], at: [0, 0, z] })) },
    pos: [0, DECK + 1, 0],
    explode: [HEAD_LIFT],
    feeds: { from: ['intake_valves', 'injectors', 'spark_plugs'], to: ['exhaust_valves', 'pistons'] },
    desc: 'The space above each piston, under the head, where the air-fuel mix burns. Direct injection sprays fuel straight into it during the intake stroke, and the spark plug sits in the middle of its roof. Compression ratio is 9.2:1.',
    symptoms: ['Carbon buildup', 'Low compression from a leaking valve or gasket'],
    codes: ['P0300'],
    pn: 'Part of the cylinder head',
    source: 'SM (DI into the chamber, CR 9.2:1); shape estimated', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Fuel
  {
    id: 'fuel_tank', name: 'Fuel tank (ghost)', system: 'context', ghost: true,
    shape: { type: 'group', items: [
      { type: 'rbox', w: 300, h: 260, d: 380, r: 30, at: [-230, 0, 0] },
      { type: 'rbox', w: 300, h: 260, d: 380, r: 30, at: [230, 0, 0] },
      { type: 'rbox', w: 180, h: 90, d: 380, r: 20, at: [0, 85, 0] },
    ] },
    pos: [0, 40, 1450],
    explode: [],
    feeds: { from: [], to: ['fuel_pump_module'] },
    desc: 'The fuel tank sits behind the seats and straddles the propeller shaft tunnel. Shown only so the fuel line has somewhere to come from; its shape is estimated.',
    symptoms: [], codes: [], pn: '', source: 'SM (canister at the tank behind the seats)', confidence: 'estimated',
  },
  {
    id: 'fuel_pump_module', name: 'In-tank fuel pump module (ghost)', system: 'fuel', ghost: true, selectable: true,
    shape: { type: 'group', items: [{ type: 'cyl', r: 60, h: 220 }, { type: 'cyl', r: 75, h: 12, at: [0, 116, 0] }] },
    pos: [-120, 60, 1450],
    explode: [],
    feeds: { from: ['fuel_tank'], to: ['fuel_feed_line'] },
    desc: 'The electric pump and level sender inside the tank. It is the low-pressure stage: it pushes fuel forward at about 57-67 psi (395-464 kPa) to the high-pressure pump on the engine. Its regulator is in the module, so there is no return line.',
    symptoms: ['Long crank or no start', 'Loss of power under load', 'Whine from the tank', 'Fuel gauge errors'],
    codes: ['P0087', 'P0089', 'P0627', 'P0628', 'P0629', 'P0461', 'P0462', 'P0463'],
    pn: '19168380 (CHARM P&L)',
    source: 'SM (in-tank turbine pump, regulator in module, 395-464 kPa)', confidence: 'sourced',
  },
  {
    id: 'fuel_feed_line', name: 'Fuel feed line (low pressure)', system: 'fuel',
    shape: { type: 'pipe', r: 5, bend: 60, pts: [step(PORT.fuelModule.p, [0, 1, 0], -4), PORT.fuelModule.p, [-100, 205, 1450], [-112, 196, 1392], [-140, -40, 1000], [-300, -60, 620], [-300, -20, 540], [-260, 300, 520], [-215, 400, 470], [-200, 365, 420], [-195, 353, 406]] },
    pos: [0, 0, 0],
    explode: [E(1, [-1, 0, 0.3], 160)],
    feeds: { from: ['fuel_pump_module'], to: ['hpfp'] },
    desc: 'Steel line from the tank to the engine. The last section, the fuel feed intermediate pipe, comes in at the left rear under the cowl panel and feeds the high-pressure pump. It carries a pulse dampener and the fuel pressure service valve.',
    symptoms: ['Fuel smell or leak', 'Low fuel pressure'],
    codes: ['P0087'],
    pn: 'See GM catalog',
    source: 'SM (feed pipe at left rear to HPFP, dampener and service valve); chassis path estimated', confidence: 'sourced',
  },
  {
    id: 'hpfp', name: 'High-pressure fuel pump', system: 'fuel',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 30, h: 56, at: [0, 30, 0], tone: 'metal' },
      { type: 'lathe', seg: 28, pts: [[0, 92], [16, 90], [28, 82], [33, 70], [33, 56], [0, 56]], tone: 'metal' },
      { type: 'box', w: 30, h: 1, d: 16, at: [0, 92.4, 0], tone: 'white' },
      { type: 'cyl', r: 34, h: 4, at: [0, 58, 0], tone: 'main' },
      { type: 'rbox', w: 96, h: 10, d: 40, r: 4, at: [0, 4, 0], tone: 'metal' },
      { type: 'cyl', r: 6, h: 10, seg: 6, at: [-40, 12, 0], tone: 'steel' },
      { type: 'cyl', r: 6, h: 10, seg: 6, at: [40, 12, 0], tone: 'steel' },
      { type: 'cyl', r: 7, h: 30, axis: 'x', at: [-40, 40, 0], tone: 'brass' },
      { type: 'cyl', r: 9, h: 10, axis: 'x', seg: 6, at: [-52, 40, 0], tone: 'metal' },
      { type: 'cyl', r: 6, h: 24, axis: 'z', at: [0, 30, -38], tone: 'brass' },
    ] },
    pos: [-128.8, 382.7, 384.8], rot: [-35.9, 0, 61.0],
    explode: [E(1, [-1, 0.5, -0.2], 260), HEAD_LIFT],
    feeds: { from: ['fuel_feed_line', 'hpfp_lifter'], to: ['hp_fuel_line'] },
    desc: 'A one-piston pump at the rear of the head on the driver side, driven by a three-lobe cam on the intake camshaft through a roller lifter. It raises fuel from about 60 psi to 500-800 psi at idle (3.5-5.5 MPa) and more under load. A solenoid on the pump, the fuel pressure regulator, lets the engine computer decide how much of each stroke goes to the rail. Its electrical connector is on top, and the engine harness is clipped to its cover, right beside the intake cam sensor connector.',
    symptoms: ['Long crank, stall, or no start', 'Loss of power and reduced-power mode', 'Ticking is normal; a loud knock is not', 'Oil leak at the pump area (GM bulletin 09-06-01-014, camshaft rear cap)'],
    codes: ['P0087', 'P0088', 'P0089', 'P0090', 'P0091', 'P0092'],
    pn: '12658478 (GM catalog)',
    source: 'SM (rear of head, intake side near injector 4, 3-lobe cam, roller lifter); SCAN and OWNER photos (pump head leans out beside the head under the cam cover rail); tilt and drive-lobe position estimated', confidence: 'sourced',
  },
  {
    id: 'hpfp_lifter', name: 'HPFP roller lifter (cam follower)', system: 'fuel',
    shape: { type: 'group', items: [{ type: 'cyl', r: 11, h: 44 }, { type: 'sphere', r: 8, at: [0, -21, 0] }] },
    pos: [-106.9, 372.9, 391.9], rot: [-35.9, 0, 61.0],
    explode: [HEAD_LIFT, E(3, [0, 1, 0], 230)],
    anim: { type: 'hpfpLifter' },
    feeds: { from: ['camshaft_intake'], to: ['hpfp'] },
    desc: 'A roller lifter in a bore in the head that rides on the three-lobe cam and pushes the pump plunger: three strokes per camshaft turn, so 1.5 strokes per crank turn. GM gives a 52 mm check from the pump flange to the cam base circle when installing.',
    symptoms: ['Pump noise, low rail pressure if worn'],
    codes: ['P0087'],
    pn: 'See GM catalog',
    source: 'SM (roller lifter, 52 mm flange check)', confidence: 'sourced',
  },
  {
    id: 'hp_fuel_line', name: 'High-pressure fuel line', system: 'fuel',
    shape: { type: 'pipe', r: 4, bend: 25, pts: [[-155, 365, 336], [-175, 390, 330], [-165, 400, 380], [-150, 340, 420], [RAIL.x, RAIL.y + 8, 412]] },
    pos: [0, 0, 0],
    explode: [E(1, [-1, 0.4, 0], 180), HEAD_LIFT],
    feeds: { from: ['hpfp'], to: ['fuel_rail'] },
    desc: 'A short steel pipe, the fuel feed intermediate pipe in GM terms, that carries high-pressure fuel from the pump down to the rear of the fuel rail. It must come off to reach the intake cam sensor.',
    symptoms: ['Fuel smell, leak at the fittings'],
    codes: ['P0087'],
    pn: 'See GM catalog',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'fuel_rail', name: 'Fuel rail', system: 'fuel',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 11, h: 400, axis: 'z' },
      ...CYL_Z.map((z) => ({ type: 'cyl', r: 13, h: 26, axis: 'x', at: [8, -6, z - 220] })),
      { type: 'cyl', r: 13, h: 10, axis: 'z', at: [0, 0, 200], tone: 'metal' },
      ...[60, 220, 380].map((z) => ({ type: 'box', w: 12, h: 30, d: 20, at: [-12, 18, z - 220], tone: 'mainDark' })),
      ...[60, 220, 380].map((z) => ({ type: 'cyl', r: 6, h: 8, axis: 'x', seg: 6, at: [-20, 26, z - 220], tone: 'metal' })),
    ] },
    pos: [RAIL.x, RAIL.y, 220],
    explode: [E(1, [-1, 0, 0], 150), HEAD_LIFT],
    feeds: { from: ['hp_fuel_line'], to: ['injectors', 'frp_sensor'] },
    desc: 'The high-pressure fuel rail on the driver side of the head, below the intake runners. It holds fuel at injection pressure for all four injectors and carries the fuel rail pressure sensor at its front end.',
    symptoms: ['Fuel smell', 'Low rail pressure codes'],
    codes: ['P0087', 'P0088'],
    pn: '12614848 (CHARM P&L; superseded 12615400)',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'frp_sensor', name: 'Fuel rail pressure sensor', system: 'fuel',
    shape: { type: 'threadSensor', wires: 3, rot: [-90, 0, 0] },
    pos: [RAIL.x, RAIL.y, 8],
    explode: [E(1, [-1, 0, -1], 140), HEAD_LIFT],
    feeds: { from: ['fuel_rail'], to: ['ecm'] },
    desc: 'Reads fuel pressure in the rail, 0 to about 20 MPa, so the engine computer can control the pump. It is on 5-volt reference 1, not reference 2, and its wires pass through the injector jumper connector X162.',
    symptoms: ['Reduced power', 'Hard start', 'Stalling'],
    codes: ['P0191', 'P0192', 'P0193', 'P0641'],
    pn: '12621292 (GM catalog)',
    source: 'SM (front end of rail, left front)', confidence: 'sourced',
  },
  ...[1, 2, 3, 4].map((n) => ({
    id: `injector_${n}`, name: `Fuel injector ${n}`, system: 'fuel', shapeKey: 'injector', group: 'injectors',
    shape: { type: 'injector' },
    pos: [-78, 248, cz(n)], rot: [0, 0, 19],
    explode: [HEAD_LIFT, E(3, [-1, 0.2, 0], 160)],
    anim: { type: 'injector', cyl: n },
    feeds: { from: ['fuel_rail', 'ecm'], to: ['cylinders'] },
    desc: `Direct injector for cylinder ${n}, mounted in the head below the intake port so it sprays straight into the combustion chamber during the intake stroke. It has six holes and is driven by a high-voltage circuit from the engine computer (separate supply and control wires).`,
    symptoms: [`Misfire on cylinder ${n}`, 'Rough idle', 'Fuel smell', 'Clicking or ticking is normal'],
    codes: [`P020${n}`, ...INJ_CODES[n], `P030${n}`, 'P062B'],
    pn: '12614736 (CHARM P&L); seal kit 12607242',
    source: 'SM (beneath the intake ports, six holes, separate HV supply and control)', confidence: 'sourced',
  })),
  {
    id: 'evap_purge', name: 'EVAP purge solenoid', system: 'fuel',
    shape: { type: 'solenoid', len: 36, r: 15, nipples: 2, wireDir: 'y' },
    pos: [-210, PLENUM.y + 72, 392],
    explode: [E(1, [-1, 1, 0], 160)],
    feeds: { from: ['evap_canister'], to: ['intake_manifold'] },
    desc: 'A normally closed valve bolted to the top rear of the intake manifold. The engine computer pulses it open to draw fuel vapor from the charcoal canister into the engine, where it is burned.',
    symptoms: ['Rough idle after refueling', 'Hard start right after filling up', 'EVAP leak codes'],
    codes: ['P0443', 'P0458', 'P0459', 'P0496', 'P0455', 'P0442'],
    pn: '12592015 (GM catalog; superseded 12735400). CHARM P&L lists 12592016, which is the MAP sensor number',
    source: 'SM (top rear of intake manifold, left)', confidence: 'sourced',
  },
  {
    id: 'evap_canister', name: 'EVAP canister (ghost)', system: 'context', ghost: true,
    shape: { type: 'rbox', w: 260, h: 120, d: 160, r: 10 },
    pos: [250, 60, 1280],
    explode: [],
    feeds: { from: ['fuel_tank'], to: ['evap_purge'] },
    desc: 'Charcoal canister that stores fuel vapor from the tank. On the Sky it is at the fuel tank behind the seats, not under the hood.',
    symptoms: [], codes: [], pn: '', source: 'SM', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Air and boost
  {
    id: 'airbox', name: 'Air cleaner box', system: 'air', xray: true,
    shape: { type: 'airbox', w: 370, h: 140, d: 270, outlet: [100, 28, 150] },
    pos: [AIRBOX.x, AIRBOX.y, AIRBOX.z],
    explode: [E(1, [0, 0.6, -1], 260)],
    feeds: { from: [], to: ['air_filter'] },
    desc: 'The plastic housing that holds the air filter. On the Sky it sits ahead of the engine, above the radiator. Outside air comes in at the front, passes the filter, and leaves past the mass air flow sensor at the right rear corner.',
    symptoms: ['Whistling or rattling if a clip is loose', 'Unfiltered air leaks if the lid is not sealed'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM ("Above the Radiator" view); SCAN position', confidence: 'sourced',
  },
  {
    id: 'air_filter', name: 'Air filter element', system: 'air',
    shape: { type: 'group', items: Array.from({ length: 14 }, (_, i) => ({ type: 'box', w: 330, h: 30, d: 6, at: [0, 0, -100 + i * 15.4], rot: [i % 2 ? 12 : -12, 0, 0] })) },
    pos: [AIRBOX.x, AIRBOX.y, AIRBOX.z],
    explode: [E(1, [0, 1, -0.6], 380)],
    feeds: { from: ['airbox'], to: ['maf_sensor'] },
    desc: 'A pleated paper filter that catches dust before air reaches the turbo. Replace it on schedule; a clogged filter makes the turbo work harder.',
    symptoms: ['Low power', 'Worse fuel economy'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'maf_sensor', name: 'MAF / IAT sensor', system: 'air',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 38, h: 76, axis: 'z', tone: 'black' },
      { type: 'torus', R: 38, r: 3, axis: 'z', at: [0, 0, -30], tone: 'main' },
      { type: 'torus', R: 38, r: 3, axis: 'z', at: [0, 0, 30], tone: 'main' },
      { type: 'rbox', w: 34, h: 18, d: 46, r: 4, at: [0, 44, 0], tone: 'main' },
      { type: 'plug', w: 20, h: 14, d: 18, wires: 5, wireDir: 'y', wireLen: 26, at: [0, 62, -10] },
    ] },
    pos: MAF.pos, rot: MAF.rot,
    explode: [E(1, [1, 0.4, -1], 200)],
    feeds: { from: ['air_filter'], to: ['intake_duct'] },
    desc: 'The mass air flow sensor measures how much air the engine is taking in, and has the intake air temperature sensor built in. It sits in the air cleaner outlet at the right rear corner of the box. The engine computer uses it to calculate fuel and to check the turbo.',
    symptoms: ['Hesitation', 'Stalling', 'Rich or lean running', 'Poor fuel economy'],
    codes: ['P0101', 'P0102', 'P0103', 'P0112', 'P0113'],
    pn: '12576410 (CHARM P&L; superseded 15865791)',
    source: 'SM (air cleaner outlet, right side); SCAN and OWNER photos (right rear corner of the box)', confidence: 'sourced',
  },
  {
    id: 'intake_duct', name: 'Intake duct (air cleaner to turbo)', system: 'air',
    shape: { type: 'group', items: [
      { type: 'tube', r: 42, ribs: { u0: 0.6, u1: 0.74, n: 6 }, pts: route(PORT.mafOut, [[215, 392, 0], [252, 352, 40], [266, 300, 72]], PORT.compIn, { leadB: 60 }) },
      clampAt(PORT.mafOut, 42), clampAt(PORT.compIn, 42),
      { type: 'disc', r: 7, h: 24, dir: [0, 1, 0], at: [215, 431, 0], tone: 'mainDark' },   // PCV fresh-air nipple
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, 0.6, -0.4], 220)],
    feeds: { from: ['maf_sensor'], to: ['turbo_compressor'] },
    desc: 'A large ribbed rubber duct from the air cleaner, back along the passenger side, then down to the turbo compressor inlet. The PCV fresh-air and crankcase vent hose connects to it. Any leak after the MAF lets in air the computer never measured.',
    symptoms: ['Whistle or hiss', 'Lean codes from a split duct', 'Rough idle'],
    codes: ['P2187', 'P2177', 'P0101'],
    pn: 'See GM catalog',
    source: 'SM (outlet duct to the turbo inlet); path from SCAN and OWNER photos (drops under the ENG charge hose through a ribbed section into the compressor)', confidence: 'sourced',
  },
  {
    id: 'turbo_compressor', name: 'Turbocharger, compressor side', system: 'air',
    shape: { type: 'compressorHousing' },
    spinShape: { type: 'compressorWheel' },
    xray: true, doubleSide: true,
    pos: [TURBO.x, TURBO.y, TURBO.comp],
    explode: [E(1, [1, 0, 0], 260)],
    anim: { type: 'spin', axis: 'z', ratio: -30 },
    feeds: { from: ['intake_duct'], to: ['cac_inlet_pipe'] },
    desc: 'The cold side of the BorgWarner twin-scroll turbo. Exhaust spins the turbine, which spins this compressor wheel on the same shaft, so it packs extra air into the engine, up to about 20 psi of boost. The turbo is sold as one unit; it is drawn as two parts here only so you can follow air and exhaust through it. Turn on X-ray to see the compressor wheel, the shaft and its bearings, and the turbine wheel; press Run to watch them spin.',
    symptoms: ['Low boost and low power', 'Whistle or siren noise', 'Blue smoke if the shaft seals leak oil', 'Oil in the charge pipes'],
    codes: ['P0299', 'P0234', 'P0236', 'P0237', 'P0238'],
    pn: '12629924 (CHARM P&L, no price); current GM 28289992',
    source: 'SM (mounted on the exhaust manifold, right side, below head level); SCAN and OWNER photos (outlet elbow rising off the top, heat shield height)', confidence: 'sourced',
  },
  {
    id: 'turbo_bypass_valve', name: 'Turbo bypass (recirculation) valve', system: 'air',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 22, h: 14, axis: 'x', tone: 'metal' },
      { type: 'cyl', r: 23, h: 3, axis: 'x', at: [0, 0, 0], tone: 'steel' },
      { type: 'cyl', r: 18, h: 10, axis: 'x', at: [10, 0, 0], tone: 'main' },
      { type: 'cyl', r: 3.5, h: 20, axis: 'y', at: [14, 18, 0], tone: 'dark' },
    ] },
    pos: [TURBO.x + 20, TURBO.y + 80, TURBO.comp - 4],
    explode: [E(1, [1, 0.5, 0], 320)],
    feeds: { from: ['bypass_solenoid'], to: ['turbo_compressor'] },
    desc: 'A diaphragm valve built into the compressor housing. When you lift off the throttle, the bypass solenoid opens it so boost recirculates back to the compressor inlet. That keeps the turbo spinning and stops compressor surge.',
    symptoms: ['Fluttering on throttle lift', 'Slow boost build if it leaks'],
    codes: ['P0299', 'P0033', 'P0034', 'P0035'],
    pn: '19168558 bypass valve kit (GM catalog)',
    source: 'SM (integrated in the turbo, controlled by a remotely mounted solenoid)', confidence: 'sourced',
  },
  {
    id: 'bypass_solenoid', name: 'Turbo bypass valve solenoid', system: 'air',
    shape: { type: 'solenoid', len: 36, nipples: 2, wireDir: 'y' },
    pos: [-172, PLENUM.y + 78, 10],
    explode: [E(1, [-1, 1, -0.5], 180)],
    feeds: { from: ['ecm', 'intake_manifold'], to: ['turbo_bypass_valve'] },
    desc: 'An electric valve on top of the engine at the driver-side front, near the throttle body. It switches vacuum to the bypass valve on the turbo. GM part lists call it the boost solenoid or charge air bypass valve solenoid.',
    symptoms: ['Low boost', 'Fluttering or surge on throttle lift-off'],
    codes: ['P0033', 'P0034', 'P0035'],
    pn: '12633411 (CHARM P&L "boost solenoid"; current 12633355)',
    source: 'SM procedure (top of engine, left front)', confidence: 'sourced',
  },
  {
    id: 'cac_inlet_pipe', name: 'Charge pipe, turbo to intercooler', system: 'air',
    shape: { type: 'group', items: [
      // Cast aluminum elbow bolted to the compressor outlet, rising and turning forward
      { type: 'disc', r: 32, h: 8, dir: [0, 1, 0], at: step(PORT.compOut.p, [0, 1, 0], 4), tone: 'metal' },
      ...[0, 1, 2, 3].map((i) => ({ type: 'disc', r: 4, h: 5, seg: 6, dir: [0, 1, 0], at: [PORT.compOut.p[0] + 24 * Math.cos(i * Math.PI / 2 + 0.6), PORT.compOut.p[1] + 10, PORT.compOut.p[2] + 24 * Math.sin(i * Math.PI / 2 + 0.6)], tone: 'steel' })),
      { type: 'tube', r: 28, tone: 'metal', pts: [step(PORT.compOut.p, [0, 1, 0], 2), step(PORT.compOut.p, [0, 1, 0], 35), [201, 420, 205], [195, 442, 150], [222, 452, 80], CP.j1] },
      // Rubber hose marked ENG, over the turbo at cam cover height
      { type: 'tube', r: 31.5, tone: 'rubber', pts: [...sleeve(CP.j1, CP.t1), [276, 452, -30], [284, 452, -80], step(CP.j2, CP.t2, -40), CP.j2, step(CP.j2, CP.t2, 18)] },
      { type: 'ring', R: 33.5, dir: CP.t1, at: step(CP.j1, CP.t1, -9), tone: 'metal' },
      { type: 'ring', R: 33.5, dir: CP.t2, at: step(CP.j2, CP.t2, 9), tone: 'metal' },
      { type: 'box', w: 16, h: 3, d: 30, at: [251, 485, 30], rot: [0, -30, 0], tone: 'white' },
      // Aluminum pipe down the right front, outboard of the radiator, into a rubber coupler on the intercooler inlet
      { type: 'pipe', r: 28, bend: 70, tone: 'metal', pts: [CP.j2, step(CP.j2, CP.t2, 40), [272, 385, -250], [268, 330, -300], [265, 285, -370], [350, 140, -480], [440, 60, -610], [440, CAC.y, CAC.z], [388, CAC.y, CAC.z]] },
      { type: 'tube', r: 31.5, tone: 'rubber', pts: [step(PORT.icIn.p, PORT.icIn.d, -16), step(PORT.icIn.p, PORT.icIn.d, 44)] },
      clampAt(PORT.icIn, 31.5), { type: 'ring', R: 33.3, r: 1.8, dir: [1, 0, 0], at: [396, CAC.y, CAC.z], tone: 'metal' },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, 0, -0.3], 240)],
    feeds: { from: ['turbo_compressor'], to: ['intercooler'] },
    desc: 'Carries hot, compressed air from the turbo forward and down the passenger side of the engine bay to the right end of the intercooler. GM uses special high-torque clamps on these joints.',
    symptoms: ['Boost leak: low power, whistle', 'Oil film inside is normal in small amounts'],
    codes: ['P0299'],
    pn: 'See GM catalog',
    source: 'SM (CAC inlet pipe to the right front); path from SCAN and OWNER photos (rubber hose marked ENG over the turbo)', confidence: 'sourced',
  },
  {
    id: 'intercooler', name: 'Intercooler (charge air cooler)', system: 'air',
    shape: { type: 'group', items: [
      { type: 'core', w: 560, h: 170, d: 60, tankW: 50, tank: 'metal', fin: 'mainLight' },
      // inlet and outlet spigots on the end tanks, pointing outboard, each with a retaining bead
      { type: 'disc', r: PORT.icIn.r, h: 30, dir: [1, 0, 0], at: [345, 0, 0], tone: 'metal' },
      { type: 'ring', R: PORT.icIn.r + 1, r: 1.6, dir: [1, 0, 0], at: [352, 0, 0], tone: 'metal' },
      { type: 'disc', r: PORT.icOut.r, h: 30, dir: [1, 0, 0], at: [-345, 0, 0], tone: 'metal' },
      { type: 'ring', R: PORT.icOut.r + 1, r: 1.6, dir: [1, 0, 0], at: [-352, 0, 0], tone: 'metal' },
    ] },
    pos: [0, CAC.y, CAC.z],
    explode: [E(1, [0, 0, -1], 300)],
    feeds: { from: ['cac_inlet_pipe'], to: ['cac_outlet_pipe'] },
    desc: 'An air-to-air radiator low in the nose, in front of the radiator. Outside air cools the compressed charge by up to 100 C (180 F), which makes it denser and less likely to knock. Air goes in at the right end and out at the left end.',
    symptoms: ['Low power from a leak or clogged fins', 'Oily residue from a leak'],
    codes: ['P0299', 'P0236'],
    pn: '25820725 (CHARM P&L)',
    source: 'SM (air-to-air CAC in front of the fan shroud; inlet right, outlet left)', confidence: 'sourced',
  },
  {
    id: 'cac_outlet_pipe', name: 'Charge pipe, intercooler to throttle body', system: 'air',
    shape: { type: 'group', items: [
      { type: 'tube', r: 39.5, tone: 'rubber', pts: [step(PORT.icOut.p, PORT.icOut.d, -16), step(PORT.icOut.p, PORT.icOut.d, 44)] },
      clampAt(PORT.icOut, 39.5), { type: 'ring', R: 41.3, r: 1.8, dir: [1, 0, 0], at: [-396, CAC.y, CAC.z], tone: 'metal' },
      { type: 'pipe', r: 37, bend: 80, tone: 'metal', pts: [[-388, CAC.y, CAC.z], [-440, CAC.y, CAC.z], [-440, 70, -610], [-400, 180, -560], [-318, 300, -440], [-312, 362, -370], [-325, 396, -300], [-334, 406, -200], [-348, 352, -110], CP.al] },
      // Rubber hose: carries on rearward and down, curls under and rises into the throttle body from below
      { type: 'tube', r: 40.5, tone: 'rubber', pts: route({ p: CP.al, d: CP.ta, r: 37 }, [[-378, 284, -22]], PORT.tbIn, { lead: 30, leadB: 40 }) },
      { type: 'ring', R: 42.3, dir: CP.ta, at: step(CP.al, CP.ta, -8), tone: 'metal' },
      clampAt(PORT.tbIn, 40.5),
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [-1, 0, -0.3], 240)],
    feeds: { from: ['intercooler'], to: ['throttle_body', 'boost_sensor'] },
    desc: 'The cold side charge pipe. It runs from the left end of the intercooler up the driver side of the engine bay to a rubber elbow on the throttle body. The boost pressure and temperature sensor is mounted in it.',
    symptoms: ['Boost leak: low power, whistle'],
    codes: ['P0299'],
    pn: 'See GM catalog',
    source: 'SM (CAC outlet pipe up the left front to a rubber hose on the throttle body); aluminum pipe path from SCAN and OWNER photos; rubber hose path under the harness to the throttle body estimated', confidence: 'sourced',
  },
  {
    id: 'boost_sensor', name: 'Boost pressure / IAT 2 sensor', system: 'air',
    shape: { type: 'mapSensor', wires: 4 },
    pos: [-344, 412, -136], rot: [30, 0, 0],
    explode: [E(1, [-1, 0.5, -0.5], 160)],
    feeds: { from: ['cac_outlet_pipe'], to: ['ecm'] },
    desc: 'Called the intake air pressure and temperature sensor in GM wiring. It reads boost pressure (a 3-bar sensor) and charge air temperature after the intercooler, before the throttle. It shares 5-volt reference 1 with the MAP sensor.',
    symptoms: ['Low power or reduced-power mode', 'Boost codes'],
    codes: ['P0236', 'P0237', 'P0238', 'P0097', 'P0098', 'P0641'],
    pn: '12592017 (CHARM P&L)',
    source: 'SM (on the CAC outlet pipe, left front); SCAN and OWNER photos (on top of the aluminum pipe, just before the rubber hose)', confidence: 'sourced',
  },
  {
    id: 'throttle_body', name: 'Throttle body (electronic)', system: 'air',
    shape: { type: 'throttleBody' },
    pos: TB.pos, rot: TB.rot,
    explode: [E(1, [0, 0, -1], 200)],
    feeds: { from: ['cac_outlet_pipe', 'accelerator_pedal', 'ecm'], to: ['intake_manifold'] },
    desc: 'An electric motor opens the throttle plate when the computer says so; there is no cable to the pedal. Two position sensors inside report the plate angle. It bolts to the front of the intake manifold on the driver side, facing forward.',
    symptoms: ['Reduced engine power message', 'High or surging idle', 'Stalling'],
    codes: ['P0121', 'P0122', 'P0123', 'P0221', 'P0222', 'P0223', 'P0638', 'P2100', 'P2101', 'P2119', 'P2176', 'P1551'],
    pn: '12616669 (CHARM P&L; superseded 12631187)',
    source: 'SM (front end of the intake manifold, left); sits on the outboard side of the plenum front with the inlet facing outboard, from OWNER photos and SCAN (angle estimated)', confidence: 'sourced',
  },
  {
    id: 'intake_manifold', name: 'Intake manifold', system: 'air',
    shape: { type: 'group', items: [
      { type: 'rbox', w: 74, h: 116, d: 430, r: 24, at: [PLENUM.x, PLENUM.y, 175] },
      // cast neck from the front of the plenum to the throttle body flange
      { type: 'tube', r: 40, pts: [[PLENUM.x, PLENUM.y - 14, 36], [PLENUM.x - 20, PLENUM.y - 30, 34], TB_FLANGE] },
      { type: 'disc', r: 50, h: 8, dir: TB_DIR, at: step(TB_FLANGE, TB_DIR, 4) },
      ...[1, 2, 3, 4].map((n) => ({ type: 'tube', r: 21, pts: intakeRunner(n) })),
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [-1, 0.3, 0], 260)],
    feeds: { from: ['throttle_body', 'pcv_system', 'evap_purge'], to: ['intake_ports'] },
    desc: 'Cast aluminum manifold on the driver side. The plenum runs front to back alongside the head, and four runners carry air to the intake ports. The MAP sensor, EVAP purge solenoid and the PCV one-way valve are on it.',
    symptoms: ['Vacuum or boost leaks: rough idle, lean codes, whistle'],
    codes: ['P2187', 'P2177', 'P0106'],
    pn: 'See GM catalog',
    source: 'SM, GMPK (cast aluminum); shape estimated; top height from SCAN', confidence: 'sourced',
  },
  {
    id: 'map_sensor', name: 'MAP sensor', system: 'air',
    shape: { type: 'mapSensor', wires: 3 },
    pos: [PLENUM.x, PLENUM.y + 66, cz(3)],
    explode: [E(1, [-0.5, 1, 0], 200)],
    feeds: { from: ['intake_manifold'], to: ['ecm'] },
    desc: 'Measures absolute pressure inside the intake manifold, after the throttle. It shows vacuum at idle and boost under load (up to about 240 kPa). It shares 5-volt reference 1 with the boost sensor.',
    symptoms: ['Hesitation', 'Rich or lean running', 'Boost codes'],
    codes: ['P0106', 'P0107', 'P0108', 'P0641'],
    pn: '12592016 (CHARM P&L)',
    source: 'SM (top of intake manifold near port 3)', confidence: 'sourced',
  },
  {
    id: 'intake_ports', name: 'Intake ports (4)', system: 'air',
    shape: { type: 'group', items: CYL_Z.map((z) => ({ type: 'tube', r: 15, pts: [[-104, PORT_Y, z], [-70, 282, z], [-40, 258, z], [-22, 238, z]] })) },
    pos: [0, 0, 0],
    explode: [HEAD_LIFT],
    feeds: { from: ['intake_manifold'], to: ['intake_valves'] },
    desc: 'Passages cast into the head that lead air from the manifold to the two intake valves of each cylinder. On this engine the injector sits underneath each port.',
    symptoms: ['Carbon deposits on the valves and port walls (direct injection)'],
    codes: [],
    pn: 'Part of the cylinder head',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'pcv_system', name: 'PCV system', system: 'lubrication',
    shape: { type: 'group', items: [
      { type: 'tube', r: 9, pts: route(PORT.ductPcv, [[170, 470, -30], [80, 460, -68], [-40, 462, -70], [-110, 448, -30]], PORT.camPcv, { lead: 22, ins: 10 }) },
      clampAt(PORT.ductPcv, 9, 10), clampAt(PORT.camPcv, 9, 10),
      { type: 'tube', r: 6, pts: [[-80, HEAD_TOP + 50, 330], [-150, HEAD_TOP + 30, 330], [PLENUM.x + 10, PLENUM.y + 58, 330]] },
      { type: 'cyl', r: 9, h: 22, axis: 'y', at: [PLENUM.x + 10, PLENUM.y + 62, 330] },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [0, 1, 0], 200)],
    feeds: { from: ['cam_cover'], to: ['intake_manifold', 'intake_duct'] },
    desc: 'Positive crankcase ventilation. Off boost, blow-by gas from the crankcase goes through a calibrated orifice in the cam cover and a one-way valve into the intake manifold. On boost the one-way valve closes and the gas goes out a vent hose to the turbo inlet duct instead.',
    symptoms: ['Oil in the intake or charge pipes', 'Whistle or rough idle from a cracked hose', 'Oil leaks from crankcase pressure'],
    codes: ['P2187'],
    pn: '12589440 PCV valve (GM catalog)',
    source: 'SM (orifice in cam cover, one-way valve in manifold, vent to turbo inlet); fresh-air hose path from SCAN and OWNER photos', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Exhaust
  {
    id: 'exhaust_ports', name: 'Exhaust ports (4)', system: 'exhaust',
    shape: { type: 'group', items: CYL_Z.map((z) => ({ type: 'tube', r: 14, pts: [[22, 238, z], [40, 256, z], [72, 280, z], [104, PORT_Y - 6, z]] })) },
    pos: [0, 0, 0],
    explode: [HEAD_LIFT],
    feeds: { from: ['exhaust_valves'], to: ['exhaust_manifold'] },
    desc: 'Passages in the head on the passenger side that carry burned gas from the exhaust valves to the manifold.',
    symptoms: ['Exhaust leak tick at the manifold gasket'],
    codes: [],
    pn: 'Part of the cylinder head',
    source: 'SM', confidence: 'sourced',
  },
  {
    id: 'exhaust_manifold', name: 'Exhaust manifold (dual-plane)', system: 'exhaust',
    shape: { type: 'group', items: [
      ...[1, 2, 3, 4].map((n) => ({ type: 'tube', r: 17, pts: exhaustRunner(n) })),
      { type: 'box', w: 14, h: 70, d: 440, at: [104, PORT_Y - 6, 220] },
      { type: 'cyl', r: 38, h: 10, axis: 'x', at: [TURBO.x - 76, TURBO.y + 30, TURBO.turb] },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, 0.2, 0], 230)],
    feeds: { from: ['exhaust_ports'], to: ['turbo_turbine'] },
    desc: 'A separate cast stainless-steel manifold on the passenger side. It is dual-plane: cylinders 1 and 4 feed one turbine scroll and cylinders 2 and 3 feed the other, so exhaust pulses do not interfere and the turbo spools faster. The turbo is nutted to studs on it.',
    symptoms: ['Ticking that fades as it warms (leak or cracked manifold)', 'Exhaust smell'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (dual plane, turbo on manifold studs); GMPK (stainless)', confidence: 'sourced',
  },
  {
    id: 'turbo_turbine', name: 'Turbocharger, turbine side', system: 'exhaust',
    shape: { type: 'turbineHousing' },
    spinShape: { type: 'turbineWheel' },
    xray: true, doubleSide: true,
    pos: [TURBO.x, TURBO.y, TURBO.turb],
    explode: [E(1, [1, 0, 0], 260)],
    anim: { type: 'spin', axis: 'z', ratio: -30 },
    feeds: { from: ['exhaust_manifold'], to: ['catalytic_converter'], also: ['turbo_compressor'] },
    desc: 'The hot side of the turbo. Exhaust gas from the twin-scroll manifold spins the turbine wheel, which drives the compressor wheel on the same shaft. It is a twin-scroll housing: cylinders 1 and 4 feed one scroll and 2 and 3 feed the other. The center housing between the wheels holds the shaft on oil-fed bearings and has coolant passages. The wastegate is a flap in the turbine outlet; when the actuator rod pushes its arm, the flap opens and some exhaust skips the turbine wheel, which limits boost.',
    symptoms: ['Low boost', 'Rattle from the wastegate', 'Smoke if the shaft seals leak'],
    codes: ['P0299', 'P0234', 'P0243', 'P0245', 'P0246'],
    pn: 'Part of turbocharger 12629924 / 28289992',
    source: 'SM; SCAN (heat shield over this area)', confidence: 'sourced',
  },
  {
    id: 'wastegate_actuator', name: 'Wastegate actuator', system: 'exhaust',
    shape: { type: 'group', items: [
      { type: 'lathe', axis: 'z', seg: 28, pts: [[0, -16], [26, -16], [31, -10], [31, -2], [33, 0], [31, 2], [31, 10], [26, 16], [0, 16]], tone: 'metal' },
      { type: 'cyl', r: 6, h: 16, axis: 'y', at: [0, 36, -4], tone: 'dark' },
      { type: 'cyl', r: 3, h: 60, axis: 'z', at: [0, 0, 46], tone: 'steel' },
      { type: 'cyl', r: 5, h: 8, axis: 'z', at: [0, 0, 74], tone: 'steel' },
      { type: 'box', w: 38, h: 6, d: 44, at: [-10, -32, -14], tone: 'steel' },
    ] },
    pos: [TURBO.x + 76, TURBO.y + 58, TURBO.comp + 30],
    explode: [E(1, [1, 0.3, 0], 330)],
    feeds: { from: ['wastegate_solenoid'], to: ['turbo_turbine'] },
    desc: 'A spring-loaded diaphragm canister on a bracket on the turbo. Boost pressure, trimmed by the wastegate solenoid, pushes its rod to open the wastegate flap in the turbine housing. GM says the rod length is factory-set and not adjustable.',
    symptoms: ['Overboost or underboost', 'Rattle from a loose rod'],
    codes: ['P0234', 'P0299', 'P0243'],
    pn: 'Actuator kit 12657023 (GM catalog)',
    source: 'SM (wastegate controlled by pressure differential via PWM solenoid); mounting face estimated', confidence: 'estimated',
  },
  {
    id: 'wastegate_solenoid', name: 'Wastegate (boost control) solenoid', system: 'exhaust',
    shape: { type: 'solenoid', len: 34, nipples: 3, wireDir: 'y' },
    pos: [TURBO.x + 66, TURBO.y - 46, TURBO.comp - 76],
    explode: [E(1, [1, 0, -1], 220)],
    feeds: { from: ['ecm'], to: ['wastegate_actuator'] },
    desc: 'A pulse-width-modulated valve that bleeds pressure from the wastegate actuator line. More duty cycle means more boost: about 100% at low rpm full throttle, 65-80% higher up. If it is off, boost tops out near 140 kPa manifold pressure.',
    symptoms: ['Low boost or overboost', 'Cracked nipple can set boost and MAF codes (GM PIP4520)'],
    codes: ['P0243', 'P0245', 'P0246', 'P0234', 'P0299'],
    pn: 'Sold with actuator kit 12657023 (GM catalog)',
    source: 'SM (right side, forward of the turbo at turbo height)', confidence: 'sourced',
  },
  {
    id: 'catalytic_converter', name: 'Catalytic converter', system: 'exhaust',
    shape: { type: 'group', items: [
      { type: 'tube', r: 34, pts: [step(PORT.turbOut.p, PORT.turbOut.d, -6), step(PORT.turbOut.p, PORT.turbOut.d, 12), [TURBO.x, TURBO.y - 6, TURBO.turb + 78], [252, 205, 418], step(PORT.catIn.p, PORT.catIn.d, 30), PORT.catIn.p, step(PORT.catIn.p, PORT.catIn.d, -10)] },
      { type: 'cyl', r: 62, h: 200, axis: 'y', at: CAT.at, rot: [CAT.tilt, 0, 0] },
      { type: 'lathe', seg: 28, at: CAT.at, rot: [CAT.tilt, 0, 0], pts: [[0, 99], [62, 99], [60, 106], [36, 128], [0, 128]] },
      { type: 'lathe', seg: 28, at: CAT.at, rot: [CAT.tilt, 0, 0], pts: [[0, -128], [36, -128], [60, -106], [62, -99], [0, -99]] },
      ...[-45, 45].map((dy) => ({ type: 'cyl', r: 65, h: 5, axis: 'y', at: step(CAT.at, CAT_AXIS, dy), rot: [CAT.tilt, 0, 0], tone: 'metal' })),
      { type: 'pipe', r: 32, pts: [step(PORT.catOut.p, PORT.catOut.d, -10), CAT_OUT_END] },
      { type: 'disc', r: 46, h: 8, dir: PORT.turbOut.d, at: step(PORT.turbOut.p, PORT.turbOut.d, 4), tone: 'steel' },
      { type: 'disc', r: 44, h: 8, dir: PORT.catOut.d, at: step(CAT_OUT_END, PORT.catOut.d, -4), tone: 'steel' },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, -0.6, 0.4], 260)],
    feeds: { from: ['turbo_turbine'], to: ['downpipe'] },
    desc: 'A three-way converter bolted straight to the turbine outlet, running down and back along the passenger side. It burns leftover fuel and carbon monoxide and breaks down nitrogen oxides. The upstream oxygen sensor is at its inlet and the downstream one at its outlet.',
    symptoms: ['Rattle from a broken substrate', 'Rotten-egg smell', 'Low power if clogged'],
    codes: ['P0420'],
    pn: '12609268 (GM catalog; CHARM P&L lists 20787686, which is the muffler)',
    source: 'SM (bolted to turbo outlet studs, right side)', confidence: 'sourced',
  },
  {
    id: 'downpipe', name: 'Exhaust pipe', system: 'exhaust',
    shape: { type: 'group', items: [
      { type: 'pipe', r: 30, bend: 120, pts: [step(CAT_OUT_END, PORT.catOut.d, -6), step(CAT_OUT_END, PORT.catOut.d, 45), [200, -215, 690], [120, -210, 900], [80, -205, 1150]] },
      { type: 'disc', r: 44, h: 8, dir: PORT.catOut.d, at: step(CAT_OUT_END, PORT.catOut.d, 4), tone: 'steel' },
      { type: 'disc', r: 42, h: 8, dir: [-0.16, 0, 0.99], at: [79, -205, 1154], tone: 'steel' },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [0, -1, 0.5], 200)],
    feeds: { from: ['catalytic_converter'], to: [] },
    desc: 'Carries exhaust from the converter under the car toward the muffler at the back. The model stops at the flange where the rest of the exhaust system bolts on.',
    symptoms: ['Loud exhaust from a leak', 'Rattling heat shields'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM; path under the car estimated', confidence: 'estimated',
  },
  {
    id: 'ho2s1', name: 'Upstream O2 sensor (HO2S 1)', system: 'exhaust',
    shape: { type: 'o2sensor', wires: 6, cable: 70 },
    pos: [TURBO.x + 40, TURBO.y - 20, TURBO.turb + 58],
    rot: [0, 0, -90],
    explode: [E(1, [1, 0.3, 0.3], 200)],
    feeds: { from: ['turbo_turbine'], to: ['ecm'] },
    desc: 'Heated oxygen sensor 1, in the turbine outlet where the converter starts. It measures oxygen in the exhaust so the engine computer can keep the air-fuel ratio right. On the LNF it is a 6-wire sensor with a pumping circuit and a heater.',
    symptoms: ['Poor fuel economy', 'Rough running', 'Failed emissions'],
    codes: ['P0030', 'P0031', 'P0032', 'P0131', 'P0132', 'P0133', 'P0135', 'P2243', 'P2251', 'P2237'],
    pn: '12589380 (CHARM P&L)',
    source: 'SM (turbine outlet / converter inlet, right rear of turbo)', confidence: 'sourced',
  },
  {
    id: 'ho2s2', name: 'Downstream O2 sensor (HO2S 2)', system: 'exhaust',
    shape: { type: 'o2sensor', wires: 4, cable: 110 },
    pos: [step(PORT.catOut.p, PORT.catOut.d, 26)[0] + 38, step(PORT.catOut.p, PORT.catOut.d, 26)[1], step(PORT.catOut.p, PORT.catOut.d, 26)[2]],
    rot: [0, 0, -70],
    explode: [E(1, [1, -0.3, 0.3], 200)],
    feeds: { from: ['catalytic_converter'], to: ['ecm'] },
    desc: 'Heated oxygen sensor 2, after the converter. The engine computer compares it with sensor 1 to check that the converter is working.',
    symptoms: ['Converter efficiency code', 'Check engine light'],
    codes: ['P0036', 'P0037', 'P0038', 'P0137', 'P0138', 'P0140', 'P0141', 'P0420'],
    pn: '12616506 (CHARM P&L; also 12590594, different lead length)',
    source: 'SM (below converter outlet, under the right rear of the engine)', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Cooling
  {
    id: 'water_pump', name: 'Water pump', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 40, h: 30, axis: 'z', at: [0, 0, -8] },
      { type: 'cyl', r: 12, h: 14, axis: 'z', at: [0, 0, -26], tone: 'metal' },
    ] },
    spinShape: { type: 'sprocket', r: BAL.pump[2], h: 8, teeth: 16, axis: 'z', at: [0, 0, BC_Z] },
    pos: [WP.x, WP.y, 0],
    explode: [E(1, [1, -0.3, -1], 220)],
    anim: { type: 'spin', axis: 'z', ratio: 1.2 },
    feeds: { from: ['water_transfer_pipe', 'balance_chain'], to: ['block'] },
    desc: 'A centrifugal pump behind the front cover. It is driven by the balance shaft chain, not the belt. It pushes coolant into the block water jackets, then up through the head. You reach it through an access plate in the front cover, using a tool that holds the chain.',
    symptoms: ['Overheating', 'Coolant leak at the front of the engine', 'Grinding or whine from a bad bearing'],
    codes: ['P0128', 'P0117', 'P0118'],
    pn: '12624936 (CHARM P&L; superseded 12630084); gasket 24446365',
    source: 'SM (chain-driven by balance shaft chain, access plate in front cover)', confidence: 'sourced',
  },
  {
    id: 'thermostat_housing', name: 'Thermostat and housing', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'rbox', w: 56, h: 76, d: 64, r: 8 },
      { type: 'cyl', r: 17, h: 36, axis: 'z', at: [28, -20, -44] },
      { type: 'torus', R: 17, r: 2, axis: 'z', at: [28, -20, -56], tone: 'mainDark' },
      { type: 'cyl', r: 9, h: 34, axis: 'z', at: [10, 26, 34] },
      { type: 'cyl', r: 9, h: 34, axis: 'z', at: [-10, 26, 34] },
      ...[[-22, 30], [22, 30], [-22, -30], [22, -30]].map(([x, z]) => ({ type: 'cyl', r: 5, h: 6, seg: 6, at: [x, 40, z], tone: 'metal' })),
      { type: 'disc', r: 6, h: 18, dir: [0, 1, 0], at: [-18, 45, 16] },
      { type: 'disc', r: 5, h: 12, dir: [1, 0, 0], at: [31, 18, -16] },
    ] },
    pos: [TSTAT.x, TSTAT.y, TSTAT.z],
    explode: [E(1, [1, 0, 1], 220)],
    feeds: { from: ['radiator_hose_lower', 'turbo_coolant_return', 'oil_cooler'], to: ['water_transfer_pipe', 'heater_hoses'] },
    desc: 'On this engine the thermostat sits on the inlet side, in the coolant returning from the radiator, in a housing at the passenger-side rear of the block. Cold, it stays shut and coolant only circulates inside the engine. Warm, it opens and lets radiator-cooled coolant into the pump feed. The ECT sensor and the heater hose pipes are on this housing.',
    symptoms: ['Slow warm-up and low heat (stuck open)', 'Overheating (stuck shut)', 'Coolant leak at the housing'],
    codes: ['P0128'],
    pn: 'Thermostat 12622410; housing 12605853 (CHARM P&L)',
    source: 'SM (inlet-side thermostat, right rear of block)', confidence: 'sourced',
  },
  {
    id: 'ect_sensor', name: 'Engine coolant temperature sensor', system: 'cooling',
    shape: { type: 'threadSensor', brass: true, wires: 2 },
    pos: [TSTAT.x + 4, TSTAT.y + 44, TSTAT.z - 14],
    explode: [E(1, [1, 1, 0.5], 200)],
    feeds: { from: ['thermostat_housing'], to: ['ecm'] },
    desc: 'A thermistor in the thermostat housing at the passenger-side rear. The engine computer uses it for fuel, timing, the cooling fan and the gauge. At hot idle it reads about 96-103 C.',
    symptoms: ['Hard start', 'Fan running all the time or never', 'Wrong temperature gauge', 'Poor fuel economy'],
    codes: ['P0116', 'P0117', 'P0118', 'P0119', 'P0128'],
    pn: '12611420 (GM catalog; CHARM P&L lists 12608814, the 2.4L part)',
    source: 'SM (thermostat housing, right rear)', confidence: 'sourced',
  },
  {
    id: 'water_transfer_pipe', name: 'Water feed tube (thermostat to pump)', system: 'cooling',
    shape: { type: 'pipe', r: 14, bend: 50, pts: [[TSTAT.x, TSTAT.y - 30, TSTAT.z - 20], [TSTAT.x, TSTAT.y - 40, TSTAT.z - 10], [160, 40, 420], [160, 20, 330], [160, 20, 40], [164, 10, -8], [136, 8, -8]] },
    pos: [0, 0, 0],
    explode: [E(1, [1, -0.3, 0], 200)],
    feeds: { from: ['thermostat_housing'], to: ['water_pump'] },
    desc: 'A tube along the passenger side of the block that carries coolant from the thermostat housing forward to the water pump inlet.',
    symptoms: ['Coolant leak along the side of the block'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (outlet pipe from the housing to the pump); path estimated', confidence: 'estimated',
  },
  {
    id: 'radiator', name: 'Radiator', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'core', w: 560, h: 300, d: 26, tankW: 40, tank: 'black', fin: 'mainLight' },
      { type: 'cyl', r: 18, h: 40, axis: 'z', at: [280, 130, 30], tone: 'black' },
      { type: 'cyl', r: 18, h: 40, axis: 'z', at: [280, -120, 30], tone: 'black' },
    ] },
    pos: [0, RAD.y, RAD.z], rot: [-22, 0, 0],
    explode: [E(1, [0, 0, -1], 360)],
    feeds: { from: ['radiator_hose_upper'], to: ['radiator_hose_lower'] },
    desc: 'Air through the front of the car cools the coolant here. Hot coolant comes in at the top inlet and leaves cooled at the outlet. The automatic transmission fluid cooler is inside the left end tank.',
    symptoms: ['Overheating', 'Coolant leaks', 'Pink fluid mixing if the internal transmission cooler leaks'],
    codes: ['P0128'],
    pn: '19130431 automatic (CHARM P&L); 19130432 manual',
    source: 'SM; tilt and exact size estimated', confidence: 'sourced',
  },
  {
    id: 'cooling_fan', name: 'Engine cooling fan', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'torus', R: 178, r: 6, axis: 'z', seg: 48, tone: 'black' },
      { type: 'cyl', r: 186, h: 30, axis: 'z', open: true, seg: 48, tone: 'black' },
      ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ type: 'box', w: 40, h: 150, d: 3, at: [95 * Math.sin(i * 2 * Math.PI / 7), 95 * Math.cos(i * 2 * Math.PI / 7), 0], rot: [0, 18, -i * 360 / 7] })),
      { type: 'cyl', r: 46, h: 20, axis: 'z' },
      { type: 'cyl', r: 48, h: 70, axis: 'z', at: [0, 0, 40], tone: 'dark' },
      ...[0, 1, 2, 3].map((i) => ({ type: 'box', w: 12, h: 180, d: 8, at: [0, 0, 30], rot: [0, 0, 45 + i * 90], tone: 'black' })),
      { type: 'plug', w: 22, h: 14, d: 20, wires: 3, wireDir: 'z', at: [24, 24, 82] },
    ] },
    pos: [0, RAD.y + 10, RAD.z + 60], rot: [-22, 0, 0],
    explode: [E(1, [0, 0, -1], 300)],
    feeds: { from: ['ecm'], to: ['radiator'] },
    desc: 'A single two-speed electric fan behind the radiator. On the LNF there is no fan relay: it has its own 60 A fuse and the engine computer controls its speed directly. Low speed comes on near 106 C, high near 110 C.',
    symptoms: ['Overheating in traffic', 'Fan running all the time'],
    codes: ['P0691', 'P0692'],
    pn: 'See GM catalog',
    source: 'SM (single 2-speed fan, ECM speed control, Fuse 1 60 A)', confidence: 'sourced',
  },
  {
    id: 'radiator_hose_upper', name: 'Upper radiator hose (inlet)', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'tube', r: 20.5, pts: route(PORT.headOut, [[180, 300, -100], [206, 272, -200], [214, 262, -300], [222, 256, -420], [250, 256, -505]], PORT.radIn) },
      clampAt(PORT.headOut, 20.5), clampAt(PORT.radIn, 20.5),
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [0.5, 1, -1], 240)],
    feeds: { from: ['cylinder_head'], to: ['radiator'] },
    desc: 'Carries hot coolant from the engine outlet on the head forward to the radiator inlet on top. The engine-end fitting position is approximate: GM drawings show it on the head beside the cam cover.',
    symptoms: ['Coolant leak', 'Collapsed or swollen hose'],
    codes: [],
    pn: '19129905 (CHARM P&L; superseded 19130593)',
    source: 'SM (head outlet to radiator inlet); engine-end outlet neck position estimated', confidence: 'estimated',
  },
  {
    id: 'radiator_hose_lower', name: 'Lower radiator hose (outlet)', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'tube', r: 20.5, pts: route(PORT.radOut, [[330, -40, -300], [266, -20, 40], [212, 10, 250], [188, 64, 300]], PORT.tstatIn, { leadB: 30 }) },
      clampAt(PORT.radOut, 20.5), clampAt(PORT.tstatIn, 20.5),
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, -0.5, 0], 240)],
    feeds: { from: ['radiator'], to: ['thermostat_housing', 'oil_cooler', 'surge_tank'] },
    desc: 'Carries cooled coolant from the radiator outlet back along the passenger side to the thermostat housing. Branches feed the engine oil cooler and connect the surge tank.',
    symptoms: ['Coolant leak', 'Overheating if it collapses'],
    codes: [],
    pn: '19129921 (CHARM P&L)',
    source: 'SM (radiator outlet to the thermostat housing, branch to surge tank); path estimated', confidence: 'sourced',
  },
  {
    id: 'heater_hoses', name: 'Heater hoses', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'tube', r: 11, pts: route(PORT.tstatHeaterA, [[175, 220, 535]], PORT.heaterA, { lead: 30 }) },
      { type: 'tube', r: 11, pts: route(PORT.tstatHeaterB, [[140, 230, 535]], PORT.heaterB, { lead: 30 }) },
      clampAt(PORT.tstatHeaterA, 11), clampAt(PORT.tstatHeaterB, 11),
      { type: 'ring', R: 15, r: 3.5, dir: [0, 0, 1], at: [200, 300, 580], tone: 'rubber' },   // firewall grommets
      { type: 'ring', R: 15, r: 3.5, dir: [0, 0, 1], at: [160, 320, 580], tone: 'rubber' },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [0, 0.5, 1], 180)],
    feeds: { from: ['thermostat_housing'], to: ['heater_core'] },
    desc: 'Two hoses from pipes on the thermostat housing up and back to the heater core through the firewall on the passenger side. The cabin heater is a small radiator in this loop.',
    symptoms: ['No heat', 'Coolant smell inside the car', 'Leaks at the firewall'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (heater pipes on the housing at the right rear, to the dash panel)', confidence: 'sourced',
  },
  {
    id: 'heater_core', name: 'Heater core (ghost)', system: 'context', ghost: true,
    shape: { type: 'group', items: [
      { type: 'box', w: 200, h: 160, d: 50 },
      { type: 'disc', r: 9, h: 60, dir: [0, 0, 1], at: [20, -30, -55] },
      { type: 'disc', r: 9, h: 60, dir: [0, 0, 1], at: [-20, -10, -55] },
    ] },
    pos: [180, 330, 660],
    explode: [],
    feeds: { from: ['heater_hoses'], to: ['heater_hoses'] },
    desc: 'The heater core behind the dash.', symptoms: [], codes: [], pn: '', source: 'SM', confidence: 'estimated',
  },
  {
    id: 'surge_tank', name: 'Coolant surge tank', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'rbox', w: 170, h: 120, d: 195, r: 26 },
      { type: 'cyl', r: 24, h: 10, at: [-28, 62, -60], tone: 'mainDark' },
      { type: 'cyl', r: 27, h: 18, at: [-28, 76, -60], seg: 24, tone: 'black' },
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ type: 'box', w: 4, h: 16, d: 8, at: [-28 + 27 * Math.cos(i * Math.PI / 4), 76, -60 + 27 * Math.sin(i * Math.PI / 4)], rot: [0, -i * 45, 0], tone: 'black' })),
      { type: 'box', w: 120, h: 3, d: 3, at: [0, 20, 86], tone: 'mainDark' },
      { type: 'box', w: 120, h: 3, d: 3, at: [0, -20, 86], tone: 'mainDark' },
      { type: 'disc', r: 7, h: 22, dir: [0, -1, 0], at: [60, -69, 70], tone: 'mainDark' },
      { type: 'tube', r: 9.5, tone: 'rubber', pts: toLocal(route(PORT.surgeOut, [[-640, 250, 430], [-540, 195, 520], [-200, 185, 548], [60, 195, 530], [104, 222, 490]], PORT.tstatSurge, { lead: 40, ins: 12 }), [SURGE.x, SURGE.y, SURGE.z]) },
      { ...clampAt(PORT.surgeOut, 9.5, 12), at: toLocal([clampAt(PORT.surgeOut, 9.5, 12).at], [SURGE.x, SURGE.y, SURGE.z])[0] },
      { ...clampAt(PORT.tstatSurge, 9.5, 12), at: toLocal([clampAt(PORT.tstatSurge, 9.5, 12).at], [SURGE.x, SURGE.y, SURGE.z])[0] },
    ] },
    pos: [SURGE.x, SURGE.y, SURGE.z],
    opacity: 0.8,
    explode: [E(1, [-1, 0.5, 0], 220)],
    feeds: { from: ['turbo_coolant_feed', 'radiator_hose_lower'], to: ['radiator_hose_lower'] },
    desc: 'The plastic coolant reservoir at the driver-side rear corner of the engine bay. It carries the pressure cap and the coolant level switch, and it is mounted higher than every other coolant passage so air bubbles collect here.',
    symptoms: ['Coolant level drops', 'Bubbles in the tank (possible head gasket)', 'Cracks and leaks'],
    codes: [],
    pn: '10368831; cap 15075118 (CHARM P&L)',
    source: 'SM, OM, SCAN', confidence: 'sourced',
  },
  {
    id: 'turbo_coolant_feed', name: 'Turbo coolant feed line', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'pipe', r: 5, bend: 30, pts: route(PORT.headCoolant, [[124, 392, 96], [118, 396, 190], [150, 388, 305], [212, 346, 308]], PORT.chraCoolIn, { lead: 18, leadB: 30, ins: 6 }) },
      fittingAt(PORT.headCoolant, 5), fittingAt(PORT.chraCoolIn, 4.5),
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, 1, 0], 200)],
    feeds: { from: ['cylinder_head'], to: ['turbo_turbine', 'surge_tank'] },
    desc: 'A small steel line from a fitting on the head, clipped along the cam cover, to the turbo center housing. Coolant keeps the turbo bearings from cooking, especially after a hard drive. A hose from the surge tank also joins at the head fitting.',
    symptoms: ['Coolant leak at the turbo', 'Turbo bearing damage if blocked'],
    codes: [],
    pn: '12626611 (GM catalog)',
    source: 'SM (head fitting, clipped along the cam cover, to the center housing); SCAN', confidence: 'sourced',
  },
  {
    id: 'turbo_coolant_return', name: 'Turbo coolant return line', system: 'cooling',
    shape: { type: 'group', items: [
      { type: 'pipe', r: 5, bend: 30, pts: route(PORT.chraCoolOut, [[185, 225, 320], [205, 170, 380]], PORT.tstatTurbo, { lead: 30, ins: 6 }) },
      fittingAt(PORT.chraCoolOut, 4.5), fittingAt(PORT.tstatTurbo, 5),
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, -0.5, 0.5], 200)],
    feeds: { from: ['turbo_turbine'], to: ['thermostat_housing'] },
    desc: 'Carries coolant from the turbo center housing back to the thermostat housing, below and behind the turbo.',
    symptoms: ['Coolant leak behind the turbo'],
    codes: [],
    pn: '12618973 (GM catalog)',
    source: 'SM (banjo at turbo to banjo on the thermostat housing)', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Lubrication
  {
    id: 'oil_pump', name: 'Oil pump', system: 'lubrication',
    shape: { type: 'lathe', axis: 'z', seg: 32, pts: [[22, -7], [58, -7], [58, 7], [22, 7]] },
    pos: [0, 0, -50],
    explode: [E(1, [0, 0, -1], 300)],
    anim: { type: 'spin', axis: 'z', ratio: 1 },
    feeds: { from: ['oil_pickup'], to: ['oil_filter'] },
    desc: 'A gerotor pump built into the front cover and turned directly by the crankshaft. It pulls oil from the pan through the pickup and pushes it through the filter into the engine. A pressure relief valve in the cover limits pressure. GM sells it only as part of the front cover.',
    symptoms: ['Low oil pressure light', 'Ticking lifters', 'Engine damage if it fails'],
    codes: [],
    pn: 'Part of front cover 12606580 (CHARM P&L)',
    source: 'SM (gerotor in the front cover, crank driven)', confidence: 'sourced',
  },
  {
    id: 'oil_pickup', name: 'Oil pickup and screen', system: 'lubrication',
    shape: { type: 'group', items: [
      { type: 'pipe', r: 10, pts: [[0, -40, -40], [0, -110, -20], [0, -150, 60], [0, -165, 120]] },
      { type: 'cyl', r: 40, h: 12, at: [0, -172, 130] },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [0, -1, 0], 230)],
    feeds: { from: ['oil_pan'], to: ['oil_pump'] },
    desc: 'A tube with a screen near the bottom of the pan. The pump draws oil through it.',
    symptoms: ['Low oil pressure if the screen clogs with sludge or debris'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (fixed inlet screen); shape estimated', confidence: 'sourced',
  },
  {
    id: 'oil_filter', name: 'Oil filter (cartridge)', system: 'lubrication',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 40, h: 120, tone: 'mainDark' },
      { type: 'cyl', r: 36, h: 14, at: [0, 66, 0], tone: 'black' },
      { type: 'cyl', r: 18, h: 12, seg: 6, at: [0, 78, 0], tone: 'black' },
      ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => ({ type: 'box', w: 6, h: 12, d: 4, at: [37 * Math.cos(i * Math.PI / 6), 66, 37 * Math.sin(i * Math.PI / 6)], rot: [0, -i * 30, 0], tone: 'black' })),
    ] },
    pos: [-150, 100, 320],
    explode: [E(1, [-1, 0.6, 0], 230)],
    feeds: { from: ['oil_pump'], to: ['oil_gallery', 'oil_cooler'] },
    desc: 'A paper cartridge filter in a housing cast into the block on the driver side, toward the rear. On the Sky you change it from the top with a 32 mm (1-1/4 in) socket on the cap. A bypass valve in the cap keeps oil flowing if the filter clogs.',
    symptoms: ['Oil leak at the cap O-ring', 'Low oil pressure if clogged'],
    codes: [],
    pn: '12605566 (CHARM P&L); ACDelco PF457G',
    source: 'SM (cartridge in a block-cast housing); FORUM (top access, driver side rear)', confidence: 'sourced',
  },
  {
    id: 'oil_cooler', name: 'Engine oil cooler', system: 'lubrication',
    shape: { type: 'rbox', w: 34, h: 80, d: 100, r: 6 },
    pos: [-138, 30, 412],
    explode: [E(1, [-1, 0, 0.5], 200)],
    feeds: { from: ['oil_filter', 'radiator_hose_lower'], to: ['oil_gallery', 'thermostat_housing'] },
    desc: 'A small coolant-to-oil heat exchanger bolted to the driver-side rear of the block. Coolant from the radiator outlet flows through it and takes heat out of the oil.',
    symptoms: ['Oil in the coolant or coolant in the oil if it leaks internally'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (left rear of the engine, coolant from radiator outlet)', confidence: 'sourced',
  },
  {
    id: 'oil_gallery', name: 'Main oil gallery and head feed', system: 'lubrication', xray: false,
    shape: { type: 'group', items: [
      { type: 'pipe', r: 5, pts: [[-70, 64, 10], [-70, 64, 430]] },
      { type: 'pipe', r: 4, pts: [[-70, 64, 20], [-80, 200, 20], [-80, 320, 20]] },
      { type: 'pipe', r: 4, pts: [[-80, 320, 20], [-CAM_X, 330, 30], [-CAM_X, 330, 430], [-CAM_X, CAM_Y - 12, 430]] },
      { type: 'pipe', r: 4, pts: [[-80, 320, 20], [CAM_X, 330, 30], [CAM_X, 330, 430], [CAM_X, CAM_Y - 12, 430]] },
      ...CYL_Z.map((z) => ({ type: 'pipe', r: 3, pts: [[-70, 64, z - 48], [0, 0, z - 48]] })),
    ] },
    pos: [0, 0, 0],
    explode: [],
    feeds: { from: ['oil_filter'], to: ['crankshaft', 'camshaft_intake', 'camshaft_exhaust', 'lash_adjusters', 'cam_solenoid_intake', 'cam_solenoid_exhaust', 'piston_oil_jets', 'turbo_oil_feed', 'balance_shaft_intake'] },
    desc: 'Drilled passages that carry filtered oil: the main gallery along the block feeds the five main bearings (and through the crank, the rod bearings), the balance shafts, the timing chain oil nozzle and tensioners. A restrictor lets oil up into the head, where cam galleries feed the cam bearings, lash adjusters and phaser solenoids. Drawn approximately.',
    symptoms: ['Low oil pressure', 'Noisy valvetrain if starved'],
    codes: [],
    pn: 'Part of block and head',
    source: 'SM (oil flow description img 414049848); passage paths estimated', confidence: 'estimated',
  },
  {
    id: 'piston_oil_jets', name: 'Piston oil jets (4)', system: 'lubrication',
    shape: { type: 'group', items: [{ type: 'cyl', r: 4, h: 30, rot: [0, 0, 20] }, { type: 'box', w: 16, h: 6, d: 16, at: [6, -14, 0] }] },
    instances: CYL_Z.map((z) => ({ pos: [36, 46, z] })),
    pos: [0, 0, 0],
    explode: [E(4, [0, -1, 0], 120)],
    feeds: { from: ['oil_gallery'], to: ['pistons'] },
    desc: 'One squirter per cylinder, bolted into the block from below. Each sprays oil up onto the underside of its piston to cool it, which matters a lot in a turbo engine.',
    symptoms: ['Piston damage if one is missing or blocked'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (bolted squirters, 15 N.m)', confidence: 'sourced',
  },
  {
    id: 'turbo_oil_feed', name: 'Turbo oil feed line', system: 'lubrication',
    shape: { type: 'group', items: [
      { type: 'pipe', r: 5, bend: 30, tone: 'metal', pts: route(PORT.headOil, [[126, 318, 90], [124, 316, 200], [150, 322, 272], [200, 330, 268], [245, 345, 270]], PORT.chraOilIn, { lead: 20, leadB: 30, ins: 6 }) },
      fittingAt(PORT.headOil, 5), fittingAt(PORT.chraOilIn, 5),
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, 0.5, 0], 200)],
    feeds: { from: ['oil_gallery'], to: ['turbo_turbine'] },
    desc: 'A steel line from the block oil gallery on the passenger side up to the top of the turbo center housing. The turbo shaft floats on this oil at very high speed.',
    symptoms: ['Turbo failure and smoke if starved', 'Oil leak at the banjo'],
    codes: [],
    pn: '12622404 (CHARM P&L)',
    source: 'SM (oil supply to the center housing); braided line path along the head from SCAN and OWNER photos', confidence: 'sourced',
  },
  {
    id: 'turbo_oil_return', name: 'Turbo oil return (drain)', system: 'lubrication',
    shape: { type: 'group', items: [
      { type: 'pipe', r: 9, bend: 30, pts: route(PORT.chraOilOut, [[235, 112, 262]], PORT.blockOilReturn, { lead: 40, ins: 8 }) },
      fittingAt(PORT.chraOilOut, 9), { type: 'disc', r: 15, h: 6, dir: [1, 0, 0], at: step(PORT.blockOilReturn.p, [1, 0, 0], 3), tone: 'metal' },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [1, -0.6, 0], 200)],
    feeds: { from: ['turbo_turbine'], to: ['oil_pan'] },
    desc: 'A large drain hose from the bottom of the turbo center housing back into the block, so oil can fall back to the pan.',
    symptoms: ['Blue smoke and oily turbo if it is kinked or blocked', 'Oil leak'],
    codes: [],
    pn: '12612815 (GM catalog; CHARM P&L also lists 12618973)',
    source: 'SM (turbo oil return hose to the engine block)', confidence: 'sourced',
  },
  {
    id: 'dipstick', name: 'Oil dipstick and tube', system: 'lubrication',
    shape: { type: 'group', items: [
      { type: 'pipe', r: 5, pts: [[-140, -30, 120], [-250, 150, 150], [-320, 380, 164], [-336, 432, 166]], tone: 'metal' },
      { type: 'torus', R: 16, r: 4, axis: 'z', at: [-336, 452, 166], tone: 'yellow' },
      { type: 'cyl', r: 7, h: 12, at: [-336, 434, 166], tone: 'yellow' },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [-1, 0.8, 0], 160)],
    feeds: { from: ['oil_pan'], to: [] },
    desc: 'The oil level indicator. Its tube rises on the driver side up beside the throttle body; the battery cable and harness clip to its bracket. There is no electronic oil level sensor on this car. Note: the owner\'s manual drawing shows the handle in the rear half, so check the actual car.',
    symptoms: [],
    codes: [],
    pn: 'Dipstick 12604225; tube 12609741 (GM catalog)',
    source: 'SCAN and OWNER photos (handle beside the intake manifold plenum, middle of the engine); SM procedures mention the throttle body hose nearby', confidence: 'sourced',
  },
  {
    id: 'oil_fill_cap', name: 'Oil fill cap', system: 'lubrication',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 25, h: 14, seg: 24, tone: 'black' },
      ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ({ type: 'box', w: 5, h: 12, d: 5, at: [25 * Math.cos(i * Math.PI / 5), 0, 25 * Math.sin(i * Math.PI / 5)], rot: [0, -i * 36, 0], tone: 'black' })),
      { type: 'box', w: 30, h: 8, d: 8, at: [0, 10, 0], tone: 'dark' },
      { type: 'cyl', r: 10, h: 1, at: [0, 7.6, 0], tone: 'yellow' },
    ] },
    pos: [-100, HEAD_TOP + 31 + 72, 425],
    explode: [E(1, [0, 1, 0], 300)],
    feeds: { from: [], to: ['cam_cover'] },
    desc: 'Where you add oil, at the rear end of the cam cover. Use 5W-30 synthetic meeting GM4718M; the turbo needs it. Capacity with filter is about 4.7-4.8 L (5 qt).',
    symptoms: ['Oil leak if the seal is missing'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM, OM (rear of cam cover); side position from SCAN and OWNER photos (on the intake-side rail)', confidence: 'sourced',
  },
  {
    id: 'oil_pressure_sensor', name: 'Oil pressure sensor', system: 'lubrication',
    shape: { type: 'threadSensor', wires: 1 },
    pos: [-150, 20, 368],
    rot: [0, 0, 90],
    explode: [E(1, [-1, 0, 0], 180)],
    feeds: { from: ['oil_gallery'], to: ['ecm'] },
    desc: 'Reads engine oil pressure for the engine computer and the gauge. It is low on the driver side at the rear of the block, just above the starter. GM wiring calls it the oil pressure switch, but the scan tool shows a pressure in kPa (about 137-193 kPa at hot idle).',
    symptoms: ['Oil pressure warning', 'Gauge reads wrong', 'Oil leak at the sensor'],
    codes: ['P0520'],
    pn: '24577642 (CHARM P&L; superseded 12635992, then 19436255)',
    source: 'SM (lower left rear above the starter)', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Accessories
  {
    id: 'generator', name: 'Generator (alternator)', system: 'accessories',
    shape: { type: 'alternator', r: 64, pulley: false },
    spinShape: { type: 'pulley', r: PUL.gen[2], w: 24, at: [0, 0, BELT_Z] },
    pos: [PUL.gen[0], PUL.gen[1], 0],
    explode: [E(1, [-1, 0.4, -0.4], 260)],
    anim: { type: 'spin', axis: 'z', ratio: PUL.crank[2] / PUL.gen[2] },
    feeds: { from: ['serpentine_belt', 'ecm'], to: ['battery'] },
    desc: 'A Valeo 140 A generator at the upper driver-side front, turned by the serpentine belt. It charges the battery and powers the car while running. The engine computer turns it on and reads its field duty cycle.',
    symptoms: ['Battery light', 'Dim or flickering lights', 'Dead battery', 'Whine from the bearing'],
    codes: ['P0621', 'P0622', 'P0626', 'P2500', 'P2501', 'P0562', 'P0563'],
    pn: '25948387 automatic (CHARM P&L); 25948388 manual',
    source: 'SM (upper left front, TG15 Valeo, 140 A)', confidence: 'sourced',
  },
  {
    id: 'ac_compressor', name: 'A/C compressor', system: 'accessories',
    shape: { type: 'acCompressor', pulley: false },
    spinShape: { type: 'group', items: [
      { type: 'pulley', r: PUL.ac[2], w: 26, at: [0, 0, BELT_Z] },
      { type: 'cyl', r: 46, h: 4, axis: 'z', at: [0, 0, BELT_Z - 15], tone: 'metal' },
    ] },
    pos: [PUL.ac[0], PUL.ac[1], 0],
    explode: [E(1, [-1, -0.4, -0.4], 260)],
    anim: { type: 'spin', axis: 'z', ratio: PUL.crank[2] / PUL.ac[2] },
    feeds: { from: ['serpentine_belt'], to: [] },
    desc: 'Pumps refrigerant for the air conditioning. It sits low on the driver-side front, below the generator, on the same belt. An electric clutch engages it only when A/C is on.',
    symptoms: ['No cold air', 'Noise when A/C is on', 'Belt squeal'],
    codes: [],
    pn: '19130591 (CHARM P&L)',
    source: 'SM (lower left front, below the generator)', confidence: 'sourced',
  },
  {
    id: 'ps_pump', name: 'Power steering pump', system: 'accessories',
    shape: { type: 'psPump', pulley: false },
    spinShape: { type: 'pulley', r: PUL.ps[2], w: 18, ribs: 4, at: [0, 0, PS_Z] },
    pos: [PUL.ps[0], PUL.ps[1], 0],
    explode: [E(1, [1, -0.4, -0.4], 260)],
    anim: { type: 'spin', axis: 'z', ratio: PUL.crank[2] / PUL.ps[2] },
    feeds: { from: ['ps_belt', 'ps_reservoir'], to: ['ps_reservoir'] },
    desc: 'Hydraulic pump for the power steering, low on the passenger-side front. It has its own short belt from the crank pulley.',
    symptoms: ['Whine when turning', 'Heavy steering', 'Fluid leaks'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (separate PS belt to pump low on the exhaust side)', confidence: 'sourced',
  },
  {
    id: 'ps_reservoir', name: 'Power steering fluid reservoir', system: 'accessories', color: '#24272b',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 34, h: 88, at: [0, 44, 0] },
      { type: 'lathe', seg: 28, pts: [[0, 88], [34, 88], [30, 96], [24, 100], [0, 100]] },
      { type: 'cyl', r: 40, h: 16, at: [0, 106, 0], seg: 28, tone: 'black' },
      ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => ({ type: 'box', w: 4, h: 14, d: 6, at: [40 * Math.cos(i * Math.PI / 6), 106, 40 * Math.sin(i * Math.PI / 6)], rot: [0, -i * 30, 0], tone: 'black' })),
      { type: 'torus', R: 15, r: 1.6, axis: 'y', at: [0, 114.5, 0], tone: 'white' },
      { type: 'box', w: 28, h: 1, d: 2.4, at: [0, 114.5, 0], tone: 'white' },
      { type: 'torus', R: 35.5, r: 2.5, axis: 'y', at: [0, 40, 0], tone: 'dark' },
      { type: 'box', w: 8, h: 104, d: 46, at: [42, -24, 0], tone: 'dark' },
      { type: 'box', w: 50, h: 6, d: 46, at: [62, -72, 0], tone: 'dark' },
      ...[-12, 12].map((dz) => ({ type: 'cyl', r: 5, h: 6, seg: 6, at: [72, -66, dz], tone: 'metal' })),
      { type: 'disc', r: 7, h: 16, dir: [0, -1, 0], at: [14, -12, 0], tone: 'black' },
      { type: 'box', w: 60, h: 18, d: 4, at: [0, 30, 36], tone: 'white' },
      { type: 'tube', r: 10, tone: 'rubber', pts: toLocal(route(PORT.psResOut, [[368, 270, 118], [340, 160, 90], [260, 85, 45]], PORT.psPumpIn, { lead: 40 }), [343, 375, 125]) },
      { ...clampAt(PORT.psResOut, 10), at: toLocal([clampAt(PORT.psResOut, 10).at], [343, 375, 125])[0] },
      { ...clampAt(PORT.psPumpIn, 10), at: toLocal([clampAt(PORT.psPumpIn, 10).at], [343, 375, 125])[0] },
    ] },
    pos: [343, 375, 125],
    explode: [E(1, [1, 0.6, -0.2], 220)],
    feeds: { from: ['ps_pump'], to: ['ps_pump'] },
    desc: 'Holds the fluid for the hydraulic power steering. It sits on a bracket beside the turbo on the passenger side, and its cap has a steering-wheel symbol. A hose feeds fluid down to the pump at the front of the engine. Check the level with the engine off; a whine when turning often means it is low.',
    symptoms: ['Whine when turning (low fluid)', 'Heavy steering', 'Fluid on the turbo heat shield or the ground'],
    codes: [],
    pn: 'See GM catalog',
    source: 'OWNER photos (cap with steering-wheel symbol, label PS Fluid); position and height from SCAN', confidence: 'sourced',
  },
  {
    id: 'serpentine_belt', name: 'Serpentine belt', system: 'accessories',
    shape: { type: 'loop', circles: [PUL.gen, PUL.tens, PUL.crank, PUL.ac], thick: 2.5, width: 20 },
    pos: [0, 0, BELT_Z],
    explode: [E(1, [0, 0, -1], 380)],
    feeds: { from: ['balancer'], to: ['generator', 'ac_compressor', 'belt_tensioner'] },
    desc: 'The main belt: crank pulley, generator, A/C compressor and the automatic tensioner. There is no idler pulley on this engine.',
    symptoms: ['Squeal at start-up or with A/C on', 'Cracks', 'Battery light if it breaks'],
    codes: [],
    pn: '24466975 (CHARM P&L)',
    source: 'SM (belt routing img 330960383)', confidence: 'sourced',
  },
  {
    id: 'belt_tensioner', name: 'Belt tensioner', system: 'accessories',
    shape: { type: 'group', items: [
      { type: 'cyl', r: 10, h: 30, axis: 'z', at: [0, 0, BELT_Z], tone: 'steel' },
      { type: 'box', w: 80, h: 22, d: 16, at: [30, -20, BELT_Z + 22], rot: [0, 0, -25] },
      { type: 'cyl', r: 30, h: 30, axis: 'z', at: [62, -34, BELT_Z + 36] },
    ] },
    spinShape: { type: 'group', items: [
      { type: 'lathe', axis: 'z', seg: 28, pts: [[8, BELT_Z - 12], [PUL.tens[2], BELT_Z - 12], [PUL.tens[2] + 2, BELT_Z - 10], [PUL.tens[2] + 2, BELT_Z + 10], [PUL.tens[2], BELT_Z + 12], [8, BELT_Z + 12]], tone: 'metal' },
      ...[0, 1, 2, 3, 4].map((i) => ({ type: 'box', w: 3, h: PUL.tens[2] - 14, d: 4, at: [(PUL.tens[2] / 2 + 3) * Math.cos(i * 1.2566), (PUL.tens[2] / 2 + 3) * Math.sin(i * 1.2566), BELT_Z - 13], rot: [0, 0, i * 72 - 90], tone: 'steel' })),
    ] },
    pos: [PUL.tens[0], PUL.tens[1], 0],
    explode: [E(1, [0, 0.4, -1], 300)],
    anim: { type: 'spin', axis: 'z', ratio: PUL.crank[2] / PUL.tens[2] },
    feeds: { from: ['serpentine_belt'], to: [] },
    desc: 'A spring-loaded arm and pulley on the front cover that keeps the serpentine belt tight.',
    symptoms: ['Belt squeal', 'Bouncing arm', 'Bearing noise'],
    codes: [],
    pn: '24430296 (CHARM P&L)',
    source: 'SM (automatic tensioner on the front cover)', confidence: 'sourced',
  },
  {
    id: 'ps_belt', name: 'Power steering belt and tensioner', system: 'accessories',
    shape: { type: 'group', items: [
      { type: 'loop', circles: [PUL.crank, PUL.psTens, PUL.ps], thick: 2.5, width: 14, at: [0, 0, PS_Z] },
      { type: 'cyl', r: PUL.psTens[2], h: 18, axis: 'z', at: [PUL.psTens[0], PUL.psTens[1], PS_Z] },
    ] },
    pos: [0, 0, 0],
    explode: [E(1, [0, 0, -1], 340)],
    feeds: { from: ['balancer'], to: ['ps_pump'] },
    desc: 'A short separate belt from the rear groove of the crank pulley to the power steering pump, with its own spring-loaded tensioner pulley.',
    symptoms: ['Squeal when turning the wheel', 'Heavy steering if it slips'],
    codes: [],
    pn: '12619259 (CHARM P&L)',
    source: 'SM (separate PS belt and tensioner pulley)', confidence: 'sourced',
  },
  {
    id: 'starter', name: 'Starter motor', system: 'accessories',
    shape: { type: 'starter' },
    pos: [-150, -62, 368],
    explode: [E(1, [-1, -0.5, 0], 260)],
    feeds: { from: ['battery', 'fuse_block'], to: ['flexplate'] },
    desc: 'Cranks the engine. It bolts to the transmission flange low on the driver side at the rear. Its pinion gear engages the flexplate ring gear. The positive battery cable runs all the way around the front of the engine to its solenoid.',
    symptoms: ['Click but no crank', 'Grinding', 'Slow cranking'],
    codes: [],
    pn: '89060407 (CHARM P&L; superseded 12609317)',
    source: 'SM (left side, rear, low, on the transmission flange)', confidence: 'sourced',
  },

  // ---------------------------------------------------------------- Electrical
  {
    id: 'ecm', name: 'Engine control module (ECM)', system: 'electrical',
    shape: { type: 'ecm' },
    pos: ECM_POS,
    explode: [],
    feeds: { from: ['fuse_block', ...ECM_INPUTS], to: ['injectors', 'ignition_coils', 'throttle_body', 'hpfp', 'cam_solenoid_intake', 'cam_solenoid_exhaust', 'wastegate_solenoid', 'bypass_solenoid', 'evap_purge', 'cooling_fan'] },
    desc: 'The engine computer. It reads every engine sensor and drives the injectors, coils, throttle, fuel pump regulator, cam phasers and turbo solenoids. It supplies three separate 5-volt reference circuits to sensors. It sits at the driver-side rear corner of the engine bay, outboard behind the wheel well, on a bracket shared with the transmission module. Connector X1 is 96-way and X2 is 58-way.',
    symptoms: ['No start', 'Many unrelated codes', 'No communication with a scan tool'],
    codes: ['P0601', 'P0602', 'P0603', 'P0604', 'P0606', 'P0641', 'P0642', 'P0643', 'P0651', 'P0652', 'P0653', 'P0697', 'P0698', 'P0699'],
    pn: '12623326 (CHARM P&L; needs programming)',
    source: 'SM (left rear corner, ECM/TCM bracket), FORUM', confidence: 'sourced',
  },
  {
    id: 'tcm', name: 'Transmission control module', system: 'electrical',
    shape: { type: 'group', items: [
      { type: 'rbox', w: 34, h: 120, d: 150, r: 6, tone: 'metal' },
      { type: 'plug', w: 26, h: 18, d: 60, wires: 6, wireDir: 'y', wireLen: 30, at: [26, 40, 0], rot: [0, 0, 0] },
    ] },
    pos: [ECM_POS[0], ECM_POS[1] - 160, ECM_POS[2]],
    explode: [],
    feeds: { from: ['ecm'], to: ['bellhousing'] },
    desc: 'Controls the 5L40-E automatic. It shares the ECM bracket and passes high-speed serial data between the engine computer and the rest of the car, including the ABS module.',
    symptoms: ['Harsh or no shifts', 'Communication codes'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (on the ECM bracket)', confidence: 'sourced',
  },
  {
    id: 'fuse_block', name: 'Underhood fuse block', system: 'electrical',
    shape: { type: 'fuseBlock' },
    pos: FUSE_POS, rot: [0, -25.6, 0],
    explode: [],
    feeds: { from: ['battery'], to: ['ecm', 'ignition_coils', 'injectors', 'cooling_fan', 'starter'] },
    desc: 'The underhood electrical center at the passenger-side rear corner, with the battery underneath it. It holds the fuses and relays for the engine: for example Fuse 1 (60 A) cooling fan, 41 TURBO (10 A) for the wastegate, bypass and phaser solenoids, 45 (15 A) for the ignition coils, 42 ECM (20 A), 13 FUEL PUMP, and the powertrain and crank relays. The remote positive jump-start terminal is on it.',
    symptoms: ['Blown fuse: the circuit it feeds stops working', 'Corroded terminals (GM bulletin 07-08-45-003A)'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (right rear corner), OM, OWNER; position, height and angle from SCAN', confidence: 'sourced',
  },
  {
    id: 'battery', name: 'Battery', system: 'electrical',
    shape: { type: 'battery' },
    pos: BATT_POS,
    explode: [],
    feeds: { from: ['generator'], to: ['fuse_block', 'starter'] },
    desc: 'On the Sky the battery is under the hood at the passenger-side rear, under the fuse block, outboard of the frame rail. It comes out through the right front wheel-well liner. Jump-starting uses the remote terminals so you never touch the battery itself.',
    symptoms: ['Slow crank', 'Clicking', 'Low voltage codes'],
    codes: ['P0562', 'P0563'],
    pn: 'See GM catalog',
    source: 'SM (battery replacement procedure), OM, OWNER', confidence: 'sourced',
  },
  {
    id: 'battery_cables', name: 'Battery cables', system: 'electrical',
    shape: { type: 'group', items: [
      { type: 'tube', r: 7, tone: 'red', pts: [[BATT_POS[0] - 50, BATT_POS[1] + 100, BATT_POS[2] - 82], [BATT_POS[0] - 50, BATT_POS[1] + 130, BATT_POS[2] - 82], [490, 300, 412], [484, 372, 404], [FUSE_POS[0] - 70, FUSE_POS[1] - 48, FUSE_POS[2] - 10]] },
      { type: 'disc', r: 11, h: 8, seg: 6, dir: [0, 1, 0], at: [FUSE_POS[0] - 70, FUSE_POS[1] - 44, FUSE_POS[2] - 10], tone: 'metal' },
      { type: 'tube', r: 8, tone: 'red', pts: [[BATT_POS[0] - 50, BATT_POS[1] + 100, BATT_POS[2] - 82], [BATT_POS[0] - 50, BATT_POS[1] + 118, BATT_POS[2] - 82], [478, 262, 412], [448, 230, 420], [432, 150, 432], [360, -60, 470], [120, -170, 480], [-120, -150, 460], [-200, -80, 410], [-178, -30, 372]] },
      { type: 'tube', r: 7, tone: 'black', pts: [[BATT_POS[0] + 50, BATT_POS[1] + 100, BATT_POS[2] - 82], [BATT_POS[0] + 50, BATT_POS[1] + 126, BATT_POS[2] - 84], [560, 270, 370], [500, 220, 368], [G106_POS[0] + 66, G106_POS[1] + 40, G106_POS[2] + 18], [G106_POS[0] + 56, G106_POS[1] + 18, G106_POS[2] + 16]] },
    ] },
    pos: [0, 0, 0],
    explode: [],
    feeds: { from: ['battery'], to: ['starter', 'fuse_block'] },
    desc: 'The positive cable feeds the fuse block stud and runs forward along the right frame rail, across the front of the engine (tied to the engine harness) and back along the driver side to the starter solenoid. The negative cable grounds to the right frame rail and to an engine lift bracket at the front of the engine.',
    symptoms: ['No crank or intermittent no-crank from a loose or corroded end', 'Hot cable end'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (battery cable procedure, images 958355065 and 405927643); path under the rear of the engine estimated (not visible in the scan)', confidence: 'sourced',
  },
  {
    id: 'engine_harness', name: 'Engine wiring harness', system: 'electrical', color: '#3a3f46', texture: 'loom', texRepeat: [140, 1],
    shape: { type: 'group', items: Object.entries(HARNESS).map(([k, pts]) => ({ type: 'tube', r: HARNESS_R[k] ?? 9, pts, tension: 0.3 })) },
    pos: [0, 0, 0],
    explode: [E(1, [0, 1, 0], 120)],
    feeds: { from: ['ecm', 'fuse_block'], to: ECM_INPUTS },
    desc: 'The engine harness runs along the cowl behind the engine, from the ECM at the driver-side rear corner to the X100 connector under the fuse block at the passenger-side rear. One branch goes up over the top of the engine along the coil rail (coils, cam sensors, HPFP, O2 sensor, front grounds). Another runs forward along the driver side past the intake manifold (injector jumper X162, knock sensors, MAP, generator, boost sensor, throttle body). Paths are approximate. Use Wiring mode to see each circuit.',
    symptoms: ['Intermittent codes that change when the harness is moved', 'Chafed insulation where it is clipped to hot or moving parts'],
    codes: ['P0652', 'P0343', 'P0368'],
    pn: 'See GM catalog',
    source: 'SM harness routing views (LNF) 675762739, 675792396; paths estimated', confidence: 'estimated',
  },
  {
    id: 'ckp_sensor', name: 'Crankshaft position sensor', system: 'electrical',
    shape: { type: 'sensorCyl' },
    pos: [-148, 4, 404],
    rot: [0, -90, 0],
    explode: [E(1, [-1, 0, 0], 220)],
    feeds: { from: ['crankshaft'], to: ['ecm'] },
    desc: 'Reads the 58-tooth reluctor wheel on the crankshaft (60 teeth with two missing) so the computer knows crank position and speed. It is on the driver side of the block at the rear, just above the pan rail, behind the starter. It is on 5-volt reference 3.',
    symptoms: ['Crank but no start', 'Stalling when hot', 'Tach drops out'],
    codes: ['P0335', 'P0336', 'P0016', 'P0017', 'P0697'],
    pn: '12588992 (CHARM P&L; superseded 12674703)',
    source: 'SM (left rear of block above the oil pan rail, behind the starter)', confidence: 'sourced',
  },
  {
    id: 'cmp_sensor_intake', name: 'Intake cam position sensor', system: 'electrical',
    shape: { type: 'sensorCyl' },
    pos: [-CAM_X, CAM_Y, 458],
    explode: [HEAD_LIFT, E(1, [0, 0, 1], 160)],
    feeds: { from: ['camshaft_intake'], to: ['ecm'] },
    desc: 'Reads the four-tooth target wheel on the rear of the intake camshaft. It sits in the rear face of the head on the driver side, right next to the high-pressure fuel pump, and you have to remove the pump feed pipe to reach it. It is powered by 5-volt reference 2 (circuit 705), shared with the exhaust cam sensor and pedal sensor 1.',
    symptoms: ['Long crank', 'Stalling', 'Cam timing codes', 'P0343 with P0652 if the 5-volt reference is shorted'],
    codes: ['P0341', 'P0342', 'P0343', 'P0016', 'P0652'],
    pn: '12577245 (CHARM P&L; current 12674704)',
    source: 'SM (rear face of head, left, next to HPFP; img 289338903)', confidence: 'sourced',
  },
  {
    id: 'cmp_sensor_exhaust', name: 'Exhaust cam position sensor', system: 'electrical',
    shape: { type: 'sensorCyl' },
    pos: [CAM_X, CAM_Y, 458],
    explode: [HEAD_LIFT, E(1, [0, 0, 1], 160)],
    feeds: { from: ['camshaft_exhaust'], to: ['ecm'] },
    desc: 'Reads the target wheel on the rear of the exhaust camshaft, from the rear face of the head on the passenger side. Also on 5-volt reference 2.',
    symptoms: ['Long crank', 'Cam timing codes', 'P0368 with P0652 if the 5-volt reference is shorted'],
    codes: ['P0366', 'P0367', 'P0368', 'P0017', 'P0652'],
    pn: '12577245 (CHARM P&L; current 12674704)',
    source: 'SM (rear of head, right; img 274202767)', confidence: 'sourced',
  },
  ...[1, 2].map((n) => ({
    id: `knock_sensor_${n}`, name: `Knock sensor ${n} (${n === 1 ? 'front' : 'rear'})`, system: 'electrical', shapeKey: 'knock',
    group: 'knock_sensors',
    shape: { type: 'knockSensor' },
    pos: [-118, 124, n === 1 ? (cz(1) + cz(2)) / 2 : (cz(3) + cz(4)) / 2],
    explode: [E(1, [-1, 0, 0], 180)],
    feeds: { from: ['block'], to: ['ecm'] },
    desc: `Knock sensor ${n} is bolted to the driver side of the block under the intake manifold, ${n === 1 ? 'between cylinders 1 and 2' : 'between cylinders 3 and 4'}. It hears the ping of detonation, and the computer retards spark on just that cylinder. The LNF has two knock sensors.`,
    symptoms: ['Low power from retarded timing', 'Knock codes'],
    codes: n === 1 ? ['P0324', 'P0326', 'P0327', 'P0328'] : ['P0324', 'P0331', 'P0332', 'P0333'],
    pn: '12567711 (GM catalog for 2008; CHARM P&L lists 12621820)',
    source: 'SM (two knock sensors, front and rear, left side under the intake manifold)', confidence: 'sourced',
  })),
  {
    id: 'hpfp_connector', name: 'HPFP electrical connector', system: 'electrical',
    shape: { type: 'plug', w: 24, h: 18, d: 28, wires: 2, wireDir: 'y', wireLen: 30, wireR: 1.8 },
    pos: [-146, 424, 367], rot: [-35.9, 0, 61.0],
    explode: [E(1, [0, 1, 0.2], 300), HEAD_LIFT],
    feeds: { from: ['ecm'], to: ['hpfp'] },
    desc: 'The two-wire connector on top of the high-pressure fuel pump (ECM X1-5 high control, X1-73 low control). The engine harness branch that runs to the intake cam sensor is clipped to the pump cover right here. On our car, wiggling this connector brings P0652 and both cam sensor codes and makes them go away.',
    symptoms: ['Fuel pressure codes if loose', 'In our case: P0652, P0343, P0368 change when wiggled'],
    codes: ['P0090', 'P0091', 'P0092', 'P0652'],
    pn: 'Connector Kompakt 2.8 series, see GM catalog',
    source: 'SM (connector on top of HPFP, harness clip on pump cover; img 289338903)', confidence: 'sourced',
  },
  {
    id: 'X100', name: 'Inline connector X100 (engine to body)', system: 'electrical',
    shape: { type: 'inline', w: 74, h: 42, d: 30, bolt: true, bundle: 15 },
    pos: X100_AT.pos, rot: X100_AT.rot,
    explode: [],
    feeds: { from: ['engine_harness'], to: ['accelerator_pedal', 'ebcm', 'ftp_sensor'] },
    desc: 'The 36-way connector that joins the engine harness to the instrument panel and body harness, below the underhood fuse block. The pedal sensor circuits, serial data to the ABS module and the fuel tank sensor circuits pass through it.',
    symptoms: ['Intermittent codes on several body-side circuits at once'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (right rear of the engine compartment, below the fuse block)', confidence: 'sourced',
  },
  {
    id: 'X162', name: 'Inline connector X162 (injector jumper)', system: 'electrical',
    shape: { type: 'inline', w: 44, h: 30, d: 24, bundle: 10 },
    pos: [-170, 132, 130],
    explode: [E(1, [-1, 0, 0], 120)],
    feeds: { from: ['engine_harness'], to: ['injectors', 'frp_sensor'] },
    desc: 'A 12-way connector joining the engine harness to the fuel injector jumper harness on the driver side near knock sensor 1. All four injectors and the fuel rail pressure sensor connect through it.',
    symptoms: ['Misfire on several cylinders or fuel pressure codes if loose'],
    codes: [],
    pn: 'See GM catalog',
    source: 'SM (left side, near knock sensor 1)', confidence: 'sourced',
  },
  ...[['G103', [120, 210, 444], 'right rear of the engine', 'Ignition coil grounds and the brake vacuum pump'], ['G104', [112, 256, -36], 'right front of the engine', 'ECM grounds X2-1, X2-2, X2-4, MAF/IAT, and the battery negative cable'],
    ['G106', G106_POS, 'right frame rail by the battery', 'battery negative cable'], ['G102', [430, 70, -720], 'right front frame rail', 'cooling fan and relay coil grounds'], ['G105', [-430, 70, -760], 'left front frame rail', 'ABS module (EBCM) ground']].map(([id, pos, where, what]) => ({
    id, name: `Ground ${id}`, system: 'electrical', shapeKey: 'ground', group: 'grounds',
    shape: { type: 'ground' },
    pos,
    explode: [],
    feeds: { from: [], to: [] },
    desc: `Ground point ${id}, ${where}. It grounds: ${what}. A loose or corroded ground causes strange intermittent faults on everything that uses it.`,
    symptoms: ['Multiple unrelated electrical faults', 'Voltage drop on ground circuits'],
    codes: [],
    pn: '',
    source: 'SM (ground distribution diagrams and A-Z index)', confidence: id === 'G103' || id === 'G104' ? 'sourced' : 'estimated',
  })),
  {
    id: 'accelerator_pedal', name: 'Gas pedal position sensor (ghost)', system: 'electrical', ghost: true, selectable: true, opacity: 0.35,
    shape: { type: 'group', items: [{ type: 'box', w: 70, h: 140, d: 14, rot: [-30, 0, 0] }, { type: 'box', w: 50, h: 50, d: 60, at: [0, 70, 30] }] },
    pos: [-360, 120, 940],
    explode: [],
    feeds: { from: ['ecm'], to: ['throttle_body'] },
    desc: 'The accelerator pedal assembly in the driver footwell, with two position sensors inside. Sensor 1 is powered by 5-volt reference 2 (ECM X2-49, through connector X100 B9), the same reference as both cam sensors. Sensor 2 is on reference 3. The computer compares them and opens the throttle to match.',
    symptoms: ['Reduced engine power', 'No throttle response', 'Pedal codes'],
    codes: ['P2122', 'P2123', 'P2127', 'P2128', 'P2138', 'P0652'],
    pn: '10351285 (CHARM P&L; 15220019 with alloy sport pedal)',
    source: 'SM (driver footwell on the pedal bracket)', confidence: 'sourced',
  },
  {
    id: 'ebcm', name: 'ABS module (EBCM, ghost)', system: 'electrical', ghost: true, selectable: true, opacity: 0.35,
    shape: { type: 'rbox', w: 120, h: 110, d: 140, r: 8 },
    pos: [-440, 150, 260],
    explode: [],
    feeds: { from: ['ecm'], to: [] },
    desc: 'The electronic brake control module and hydraulic unit on the driver-side frame rail. It gets engine torque information from the ECM over high-speed GMLAN serial data (routed through the transmission module and X100). If the engine computer reports it cannot reduce torque, for example because of engine codes, the EBCM stores C0561 "System Disabled Information Stored" and turns off traction control. GM calls C0561 information only.',
    symptoms: ['Service traction system message', 'ABS light with communication faults'],
    codes: ['C0561', 'U0100'],
    pn: 'See GM catalog',
    source: 'SM (left frame rail; fore-aft position differs between two SM views)', confidence: 'estimated',
  },
  {
    id: 'brake_booster_sensor', name: 'Brake booster vacuum sensor (ghost)', system: 'electrical', ghost: true, selectable: true, opacity: 0.35,
    shape: { type: 'group', items: [{ type: 'cyl', r: 10, h: 24 }, { type: 'box', w: 26, h: 16, d: 20, at: [0, 18, 0] }] },
    pos: [-520, 430, 520],
    explode: [],
    feeds: { from: ['brake_booster'], to: ['ecm'] },
    desc: 'Reads vacuum in the brake booster so the ECM can run the electric vacuum pump; direct injection and boost leave little manifold vacuum. It is on 5-volt reference 3.',
    symptoms: ['Hard brake pedal', 'Vacuum pump running constantly'],
    codes: ['P0556', 'P0557', 'P0558'],
    pn: 'See GM catalog',
    source: 'SM schematic; position on the booster estimated', confidence: 'estimated',
  },
  {
    id: 'ac_pressure_sensor', name: 'A/C refrigerant pressure sensor (ghost)', system: 'electrical', ghost: true, selectable: true, opacity: 0.35,
    shape: { type: 'group', items: [{ type: 'cyl', r: 10, h: 24 }, { type: 'box', w: 26, h: 16, d: 20, at: [0, 18, 0] }] },
    pos: [360, 230, -420],
    explode: [],
    feeds: { from: [], to: ['ecm'] },
    desc: 'Reads A/C high-side pressure for the ECM (it controls the compressor clutch and the fan). It is on 5-volt reference 3.',
    symptoms: ['A/C not working', 'Fan running with A/C'],
    codes: ['P0532', 'P0533'],
    pn: 'See GM catalog',
    source: 'SM schematic; position on the A/C line estimated', confidence: 'estimated',
  },
  {
    id: 'ftp_sensor', name: 'Fuel tank pressure sensor (ghost)', system: 'electrical', ghost: true, selectable: true, opacity: 0.35,
    shape: { type: 'group', items: [{ type: 'cyl', r: 10, h: 24 }, { type: 'box', w: 26, h: 16, d: 20, at: [0, 18, 0] }] },
    pos: [80, 190, 1450],
    explode: [],
    feeds: { from: ['fuel_tank'], to: ['ecm'] },
    desc: 'Measures fuel tank vapor pressure for EVAP leak tests. It is on 5-volt reference 1, through X100 and rear connectors X406/X408.',
    symptoms: ['EVAP codes'],
    codes: ['P0451', 'P0452', 'P0453', 'P0641'],
    pn: 'See GM catalog',
    source: 'SM schematic; at the tank', confidence: 'estimated',
  },

  // ---------------------------------------------------------------- Context ghosts (not selectable)
  {
    id: 'firewall', name: 'Firewall', system: 'context', ghost: true, doubleSide: true,
    shape: { type: 'extrude', depth: 6, outline: [[-680, -60], [-150, -60], [-150, 220], [150, 220], [150, -60], [680, -60], [680, 640], [-680, 640]] },
    pos: [0, 0, 580],
    explode: [],
    feeds: { from: [], to: [] },
    desc: 'Firewall (dash panel) with the transmission tunnel.', symptoms: [], codes: [], pn: '', source: 'OM, SCAN; shape estimated', confidence: 'estimated',
  },
  {
    id: 'frame_rails', name: 'Front frame rails', system: 'context', ghost: true,
    shape: { type: 'group', items: [{ type: 'box', w: 70, h: 110, d: 1500, at: [-430, 40, -60] }, { type: 'box', w: 70, h: 110, d: 1500, at: [430, 40, -60] }] },
    pos: [0, 0, 0],
    explode: [],
    feeds: { from: [], to: [] },
    desc: 'Hydroformed steel frame rails.', symptoms: [], codes: [], pn: '', source: 'FORUM; shape estimated', confidence: 'estimated',
  },
  {
    id: 'strut_towers', name: 'Front spring towers', system: 'context', ghost: true,
    shape: { type: 'group', items: [{ type: 'cyl', r: 95, h: 380, at: [-420, 110, 100] }, { type: 'cyl', r: 95, h: 380, at: [420, 110, 100] }] },
    pos: [0, 0, 0],
    explode: [],
    feeds: { from: [], to: [] },
    desc: 'Front suspension spring towers beside the engine.', symptoms: [], codes: [], pn: '', source: 'SCAN and OWNER photos (passenger-side strut top beside the power steering reservoir); driver side mirrored; shape estimated', confidence: 'estimated',
  },
  {
    id: 'bellhousing', name: '5L40-E bellhousing (ghost)', system: 'context', ghost: true,
    shape: { type: 'lathe', axis: 'z', seg: 40, pts: [[150, 0], [210, 10], [205, 120], [150, 220], [110, 260]] },
    pos: [0, 0, 470],
    explode: [E(1, [0, 0, 1], 200)],
    feeds: { from: ['flexplate'], to: [] },
    desc: 'Outline of the 5L40-E automatic transmission bellhousing.', symptoms: [], codes: [], pn: '', source: 'SM; shape estimated', confidence: 'estimated',
  },
  {
    id: 'brake_booster', name: 'Brake booster and master cylinder (ghost)', system: 'context', ghost: true,
    shape: { type: 'group', items: [{ type: 'cyl', r: 115, h: 90, axis: 'z' }, { type: 'cyl', r: 30, h: 150, axis: 'z', at: [0, 0, -110] }, { type: 'rbox', w: 130, h: 60, d: 138, r: 12, at: [0, 76, -154] }, { type: 'cyl', r: 12, h: 40, at: [20, 126, -199] }, { type: 'cyl', r: 26, h: 14, at: [20, 153, -199] }] },
    pos: [-533, 330, 480],
    explode: [],
    feeds: { from: [], to: [] },
    desc: 'Brake booster on the driver-side firewall; the master cylinder reservoir position comes from the LiDAR scan.', symptoms: [], codes: [], pn: '', source: 'SCAN, OM', confidence: 'estimated',
  },
  {
    id: 'front_tires', name: 'Front tires (ghost)', system: 'context', ghost: true,
    shape: { type: 'group', items: [-1, 1].map((s) => ({ type: 'cyl', r: TIRE_R, h: 245, axis: 'z', at: [0, 0, s * 771] })) },
    pos: [0, FRONT_AXLE.y, FRONT_AXLE.z], rot: [0, 90, 0], opacity: 0.08,
    anim: { type: 'drive', member: 'output', k: -1 / FINAL_DRIVE },
    explode: [],
    feeds: { from: [], to: [] },
    desc: 'Front wheels and P245/45R18 tires for scale. They roll at the same speed as the rear wheels when the car is driving.', symptoms: [], codes: [], pn: '', source: 'SCAN (wheel well position); front track 1542 mm (Saturn 2008 spec); estimated', confidence: 'estimated',
  },
];

// Layout constants shared with the flow and wiring data.
export const LAYOUT = { TURBO, RAIL, PLENUM, AIRBOX, CAC, TSTAT, WP, RAD, SURGE, CAM_X, CAM_Y, HEAD_TOP, TB_Z, DECK };

// ---- Transmission and driveline
const TRANS_FLANGE_Z = 1180;   // 5L40-E drive flange (placeholder until the transmission is placed)
PARTS.push(...drivelineParts(TRANS_FLANGE_Z));

// ---- Connectors and harness branches ---------------------------------------------------------------------------
// Every connector in the model reports where its wires leave (the taped tail of its pigtail), which way they leave,
// and where the back of the connector is. A harness branch runs from that tail to the nearest point on a trunk.
// The same branches are the paths the circuit wires follow in Wiring mode.
const CONN_TYPES = /"type":"(plug|coil|injector|sensorCyl|knockSensor|mapSensor|threadSensor|o2sensor|solenoid|alternator|starter|throttleBody|ecm|fuseBlock|inline|ground)"/;
export const CONNECTORS = {};
{
  const cache = new Map();
  for (const p of PARTS) {
    if (p.ghost || !CONN_TYPES.test(JSON.stringify(p.shape))) continue;
    const key = p.shapeKey ?? p.id;
    if (!cache.has(key)) cache.set(key, anchorsOf(p.shape));
    const o = p.pos ?? [0, 0, 0];
    CONNECTORS[p.id] = cache.get(key).map((a) => ({ name: a.name, tail: step(o, rotate(a.tail, p.rot), 1), dir: rotate(a.dir, p.rot), back: step(o, rotate(a.back, p.rot), 1) }));
  }
}
// Trunk points exactly as the wiring graph densifies them (every 60 mm or less), so branches join the graph.
const TRUNK_PTS = [];
for (const [k, poly] of Object.entries(HARNESS)) {
  for (let i = 0; i < poly.length; i++) {
    if (i > 0) {
      const a = poly[i], b = poly[i - 1];
      const n = Math.floor(Math.hypot(...a.map((v, j) => v - b[j])) / 60);
      for (let s = 1; s < n; s++) TRUNK_PTS.push({ k, p: b.map((v, j) => v + (a[j] - v) * (s / n)) });
    }
    TRUNK_PTS.push({ k, p: poly[i] });
  }
}
const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const BRANCH_R = { ecm: 11, fuse_block: 12, starter: 2.6, G102: 3.5, G103: 3.5, G104: 3.5, G105: 3.5 };
const NO_BRANCH = new Set(['G106']);   // G106 is the battery negative cable's own ground
export const BRANCH_ROUTES = {};
const branchItems = [];
for (const [id, list] of Object.entries(CONNECTORS)) {
  if (NO_BRANCH.has(id)) continue;
  for (const c of list) {
    if (TRUNK_PTS.some((q) => dist3(q.p, c.tail) < 14)) continue;
    // Injectors and the rail pressure sensor hang off the injector jumper; everything else off the engine harness.
    const jumper = /^injector_|^frp_sensor$/.test(id);
    let best = null;
    for (const q of TRUNK_PTS) {
      if (/^inj/.test(q.k) !== jumper) continue;
      const d = dist3(q.p, c.tail); if (!best || d < best.d) best = { d, p: q.p };
    }
    if (!best || best.d < 14) continue;                       // already sits on a trunk (inline connectors)
    const lead = Math.max(10, Math.min(45, best.d * 0.35));
    const L = step(c.tail, c.dir, lead);
    const toL = unit(L.map((v, i) => v - best.p[i]));
    const mid = step(best.p, toL, Math.min(40, dist3(L, best.p) / 2));
    const pts = [step(c.tail, c.dir, -8), c.tail, L, mid, best.p];
    BRANCH_ROUTES[`br:${id}:${c.name ?? 0}`] = [c.tail, L, mid, best.p];
    branchItems.push({ type: 'tube', r: BRANCH_R[id] ?? (c.name === 'X2' && id === 'generator' ? 4.5 : 3.8), pts, tension: 0.4 });
  }
}
// X162 joins the engine harness (side A) to the injector jumper (side B): wires pass straight through it.
BRANCH_ROUTES.x162 = CONNECTORS.X162.map((c) => c.tail);
PARTS.push({
  id: 'harness_branches', name: 'Engine harness branches', system: 'electrical', color: '#3a3f46', texture: 'loom', texRepeat: [24, 1],
  shape: { type: 'group', items: branchItems },
  pos: [0, 0, 0],
  explode: [E(1, [0, 1, 0], 120)],
  feeds: { from: ['engine_harness'], to: ECM_INPUTS },
  desc: 'The short branches of the engine harness. Each one leaves a main bundle and runs to one connector: a coil, an injector, a sensor or a solenoid. At the connector the loose wires come out of the loom under a wrap of tape and go into the back of the plug. A chafed branch is a common cause of an intermittent code for just one sensor.',
  symptoms: ['A code for one sensor that comes and goes', 'Codes that change when you wiggle the harness'],
  codes: [],
  pn: 'Part of the engine harness (not sold separately)',
  source: 'Branch paths estimated from the connector positions; connectors from SM location views', confidence: 'estimated',
});
