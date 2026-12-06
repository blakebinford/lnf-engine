// Engine dimensions and timing data for the LNF model.
// Units: millimeters and degrees. Coordinate system (see SOURCES.md section 2):
//   +X = vehicle right (passenger), +Y = up, +Z = toward the rear (firewall).
//   Origin = crankshaft centerline at the front face of the block.
// Each value carries its source key from SOURCES.md and a confidence.

export const ENGINE = {
  bore: 86.0,            // SM spec table img 510412719 (sourced)
  stroke: 86.0,          // SM (sourced)
  throw: 43.0,           // stroke / 2
  rodLength: 145.5,      // SAAB B207 sibling data (estimated)
  pistonCompressionHeight: 30.85, // Wiseco LNF replica (estimated)
  deckHeight: 221.0,     // GMR Gen I race block (estimated)
  boreSpacing: 96.0,     // FORUM only (estimated)
  cyl1Z: 75.0,           // block front face to cylinder 1 center (estimated)
  blockLength: 440.0,    // (estimated)
  headHeight: 154.0,     // estimated: SAAB Gen I head is 129 mm, raised so the published 10.3 mm lift valvetrain fits (LNF head differs)
  compressionRatio: 9.2, // SM, GMPK (sourced)
  firingOrder: [1, 3, 4, 2], // SM (sourced)
  // Crank angle (deg, crank rotation) at which each cylinder is at TDC compression.
  // Cyl 1 at 0, then 180 deg apart in firing order.
  tdcCompression: { 1: 0, 3: 180, 4: 360, 2: 540 },
  // Valve events from GM "ECOtec Camshaft Info" (GMCAM): lobe centers in crank degrees
  // relative to TDC compression of that cylinder's cycle (intake ATDC overlap TDC = 360).
  // Intake lobe center 126 deg ATDC (after gas-exchange TDC), exhaust lobe center 120 deg BTDC.
  valve: {
    lift: 10.3,                   // GMCAM, both cams (sourced, web)
    intakeCenter: 360 + 126,      // cycle degrees (0 = TDC compression)
    exhaustCenter: 360 - 120,
    intakeDuration: 255,          // derived so lift reaches 1 mm at 203.6 deg (GMCAM)
    exhaustDuration: 243,         // derived so lift reaches 1 mm at 194.0 deg (GMCAM)
  },
  valveHead: { intake: 35.1, exhaust: 30.1 }, // SAAB Gen I (estimated)
  valveStem: 6.0,
  valveTilt: 18,          // degrees from vertical (estimated; valve angles not published)
  camX: 66,               // intake cam at -X, exhaust cam at +X (estimated; cam center distance not published)
  camY: 357.5,            // (estimated)
  hpfpLobes: 3,           // SM: three-lobe cam (sourced)
  balanceShaftRatio: 2,   // estimated (normal for an inline-4; tooth counts not in SM)
};

// Cylinder centers along Z.
export const CYL_Z = [1, 2, 3, 4].map((n) => ENGINE.cyl1Z + (n - 1) * ENGINE.boreSpacing);

// Crankpin phase (deg) per cylinder: 1 and 4 up together, 2 and 3 up together.
export const PIN_PHASE = { 1: 0, 2: 180, 3: 180, 4: 0 };

// Stroke names in a 720-degree cycle starting at TDC compression.
export function strokeOf(cycleDeg) {
  const d = ((cycleDeg % 720) + 720) % 720;
  if (d < 180) return 'power';
  if (d < 360) return 'exhaust';
  if (d < 540) return 'intake';
  return 'compression';
}

// Piston pin height above crank centerline for crank angle a (deg) and pin phase p.
export function pistonPinY(a, phase) {
  const r = ENGINE.throw;
  const l = ENGINE.rodLength;
  const t = ((a + phase) * Math.PI) / 180;
  return r * Math.cos(t) + Math.sqrt(l * l - (r * Math.sin(t)) ** 2);
}

// Valve lift for a cosine-squared profile centered on `center` with total `duration` (crank deg).
export function valveLift(cycleDeg, center, duration, lift) {
  let x = (((cycleDeg - center) % 720) + 720) % 720;
  if (x > 360) x -= 720;
  const half = duration / 2;
  if (Math.abs(x) >= half) return 0;
  const c = Math.cos((Math.PI * x) / duration);
  return lift * c * c;
}
