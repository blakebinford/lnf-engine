// Drivetrain behind the engine: 5L40-E gear train data and a solver for how fast every member turns in each range.
// Speeds are relative to the engine crankshaft (1 = crank speed, same direction). The torque converter clutch is
// treated as applied, so the turbine (transmission input) turns with the engine; the model notes where that differs.
// Gear train definition: filled from research/transmission.json (see SOURCES.md for what is sourced vs estimated).
export { TRANS } from './transmission5l40e.js';
import { TRANS } from './transmission5l40e.js';

export const FINAL_DRIVE = 3.73;                  // GM 2006 GXP spec sheet (secondary source)
export const TIRE_DIAMETER_MM = 457.2 + 2 * 0.45 * 245; // P245/45R18 (GM spec): 18 in rim + two 45% sidewalls of 245 mm

// Least squares with a tiny ridge term: satisfies every constraint when they agree, and leaves any member the
// constraints do not decide (a free member in Neutral) at rest.
function lsq(rows, names) {
  const n = names.length, idx = Object.fromEntries(names.map((k, i) => [k, i]));
  const A = Array.from({ length: n }, () => new Array(n).fill(0)), b = new Array(n).fill(0);
  for (const { c, rhs = 0 } of rows) {
    const v = new Array(n).fill(0);
    for (const [k, w] of Object.entries(c)) v[idx[k]] += w;
    for (let i = 0; i < n; i++) { if (!v[i]) continue; b[i] += v[i] * rhs; for (let j = 0; j < n; j++) A[i][j] += v[i] * v[j]; }
  }
  for (let i = 0; i < n; i++) A[i][i] += 1e-9;
  for (let col = 0; col < n; col++) {                      // Gauss-Jordan with partial pivoting
    let piv = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(A[r][col]) > Math.abs(A[piv][col])) piv = r;
    [A[col], A[piv]] = [A[piv], A[col]]; [b[col], b[piv]] = [b[piv], b[col]];
    const d = A[col][col] || 1e-12;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = A[r][col] / d;
      if (!f) continue;
      for (let j = col; j < n; j++) A[r][j] -= f * A[col][j];
      b[r] -= f * b[col];
    }
  }
  return Object.fromEntries(names.map((k, i) => [k, Math.round((b[i] / A[i][i]) * 1e6) / 1e6]));
}

const cache = new Map();
// Solve one range ('P', 'R', 'N', '1'...'5'). Returns member speeds (x engine), what is applied and holding, and the ratio.
export function solveRange(range) {
  if (cache.has(range)) return cache.get(range);
  const T = TRANS;
  const rows = [{ c: { [T.input]: 1 }, rhs: 1 }];
  for (const g of T.willis) rows.push({ c: { [g.a]: 1, [g.c]: -1 + g.k, [g.b]: -g.k } });   // (wa - wc) = k (wb - wc)
  for (const lock of T.locks[range] ?? []) {
    if (lock.length === 1) rows.push({ c: { [lock[0]]: 1 } });                               // held to the case
    else rows.push({ c: { [lock[0]]: 1, [lock[1]]: -1 } });                                  // turning together
  }
  if (range === 'P' || range === 'N') rows.push({ c: { [T.output]: 1 } });                  // car standing still
  const w = lsq(rows, T.members);
  const applied = T.chart[range] ?? [], holding = T.holding?.[range] ?? [];
  // Parts that are not gear-train members: the converter, the case, and the races between clutches and sprags.
  w.impeller = 1;
  w.case = 0;
  w.stator = range === '1' || range === 'R' || range === 'P' || range === 'N' ? 0 : w.turbine; // held while multiplying torque, freewheels once coupled
  w.fwdRace = applied.includes('forward clutch') ? w.turbine : w.rearSun;                    // forward clutch hub (sprag outer race)
  w.interRace = applied.includes('intermediate clutch') ? 0 : w.frontSun;                     // intermediate sprag outer race
  w.secondRace = applied.includes('2nd clutch') ? 0 : w.reactionRing;                         // 2nd sprag outer race
  const ratio = w[T.output] ? 1 / w[T.output] : null;
  const res = { range, w, applied, holding, ratio };
  cache.set(range, res);
  return res;
}

// Pinion spin relative to its carrier, from a mesh: external mesh reverses, internal mesh keeps direction.
export function pinionRel(w, mesh) {
  // mesh = { gear, carrier, zGear, zPinion, internal }
  const rel = (w[mesh.gear] - w[mesh.carrier]) * (mesh.zGear / mesh.zPinion);
  return mesh.internal ? rel : -rel;
}

// Road speed for an engine rpm in a range.
export function mphAt(range, rpm) {
  const r = solveRange(range).ratio;
  if (!r) return 0;
  const wheelRpm = rpm / r / FINAL_DRIVE;
  return (wheelRpm * Math.PI * TIRE_DIAMETER_MM * 60) / 1609344;
}
