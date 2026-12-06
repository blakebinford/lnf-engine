// Checks every hose, pipe and line end in the model: how far its end ring is from the nearest other part.
// Usage: node scripts/check-joints.mjs [partId,partId,...]. GAP rows over 4 mm are worth a look; ends that sit
// inside the same part (a hose sleeved over its own pipe, runners inside the plenum) show as gaps by design.
import * as THREE from 'three';
import { PARTS } from '../src/data/parts.js';
import { build } from '../src/render/shapes.js';
const D2R = Math.PI / 180;
const q = (rot) => new THREE.Quaternion().setFromEuler(new THREE.Euler((rot?.[0] ?? 0) * D2R, (rot?.[1] ?? 0) * D2R, (rot?.[2] ?? 0) * D2R, 'XYZ'));
const args = process.argv.slice(2);
const clash = args.includes('--clash');
const onlyArg = args.find((a) => !a.startsWith('--'));
const only = onlyArg ? onlyArg.split(',') : null;
// world triangles per part
const parts = [];
for (const p of PARTS) {
  if (p.ghost && !['firewall', 'brake_booster', 'heater_core', 'fuel_tank', 'fuel_pump_module', 'evap_canister'].includes(p.id)) continue;
  const m = new THREE.Matrix4().compose(new THREE.Vector3(...(p.pos ?? [0, 0, 0])), q(p.rot), new THREE.Vector3(1, 1, 1));
  const geos = [];
  const g = build(p.shape); g.applyMatrix4(m);
  if (p.instances) {
    for (const inst of p.instances) {
      const gi = build(p.shape);
      gi.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...(inst.pos ?? [0, 0, 0])), q(inst.rot), new THREE.Vector3(1, 1, 1)));
      gi.applyMatrix4(m); geos.push(gi);
    }
  } else geos.push(g);
  if (p.spinShape) { const s = build(p.spinShape); s.applyMatrix4(m); geos.push(s); }
  const tris = [];
  const box = new THREE.Box3();
  for (const gg of geos) {
    const pos = gg.attributes.position, idx = gg.index;
    const n = idx ? idx.count : pos.count;
    for (let i = 0; i < n; i += 3) {
      const a = idx ? idx.getX(i) : i, b = idx ? idx.getX(i + 1) : i + 1, c = idx ? idx.getX(i + 2) : i + 2;
      const t = new THREE.Triangle(new THREE.Vector3().fromBufferAttribute(pos, a), new THREE.Vector3().fromBufferAttribute(pos, b), new THREE.Vector3().fromBufferAttribute(pos, c));
      tris.push(t); box.expandByPoint(t.a); box.expandByPoint(t.b); box.expandByPoint(t.c);
    }
  }
  parts.push({ p, m, tris, box });
}
const tmp = new THREE.Vector3();
function nearest(pt, selfId) {
  let best = { d: Infinity, id: null };
  for (const P of parts) {
    if (P.p.id === selfId) continue;
    if (P.box.distanceToPoint(pt) > Math.min(best.d, 80)) continue;
    for (const t of P.tris) { t.closestPointToPoint(pt, tmp); const d = tmp.distanceTo(pt); if (d < best.d) best = { d, id: P.p.id }; }
  }
  return best;
}
// collect tube/pipe items with their world transform
const ends = [];
const walk = (s, m, id, path) => {
  if (s.type === 'group') { s.items.forEach((it, i) => walk(it, m, id, `${path}.${i}`)); return; }
  if ((s.type === 'tube' || s.type === 'pipe') && s.pts) {
    const local = new THREE.Matrix4();
    if (s.at || s.rot) local.compose(new THREE.Vector3(...(s.at ?? [0, 0, 0])), q(s.rot), new THREE.Vector3(1, 1, 1));
    const W = m.clone().multiply(local);
    const pts = s.pts.map((p) => new THREE.Vector3(...p).applyMatrix4(W));
    for (const [k, a, b] of [['start', pts[0], pts[1]], ['end', pts[pts.length - 1], pts[pts.length - 2]]]) {
      ends.push({ id, path, k, p: a, dir: a.clone().sub(b).normalize(), r: s.r });
    }
  }
};
for (const P of parts) if (!only || only.includes(P.p.id)) walk(P.p.shape, P.m, P.p.id, 'shape');
if (clash) {
  // --clash: walk each hose or pipe centerline and report where it passes through another part.
  const IGNORE = new Set(['engine_harness', 'harness_branches', 'cylinders', 'oil_gallery']);
  const seen = new Set();
  for (const e of ends) {
    const key = e.id + e.path; if (seen.has(key)) continue; seen.add(key);
    const P = parts.find((q) => q.p.id === e.id);
    const items = []; const walk2 = (s, path) => { if (s.type === 'group') s.items.forEach((it, i) => walk2(it, `${path}.${i}`)); else if (path === e.path) items.push(s); };
    walk2(P.p.shape, 'shape');
    const s = items[0]; if (!s) continue;
    const pts = s.pts.map((q) => new THREE.Vector3(...q).applyMatrix4(P.m));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', s.tension ?? 0.5);
    const len = curve.getLength(); let worst = { c: Infinity };
    for (let u = 0.08; u <= 0.92; u += 8 / len) {
      const q = curve.getPointAt(u);
      for (const O of parts) {
        if (O.p.id === e.id || IGNORE.has(O.p.id) || O.p.ghost || O.box.distanceToPoint(q) > s.r) continue;
        for (const tr of O.tris) { tr.closestPointToPoint(q, tmp); const c = tmp.distanceTo(q) - s.r; if (c < worst.c) worst = { c, id: O.p.id, at: q.toArray().map(Math.round) }; }
      }
    }
    if (worst.c < -3) console.log(`CLASH ${e.id}${e.path.replace('shape', '')} passes ${(-worst.c).toFixed(0)} mm into ${worst.id} near (${worst.at})`);
  }
  process.exit(0);
}
const rows = [];
for (const e of ends) {
  // ring at the very end plus a point just beyond the end along the axis
  const u = new THREE.Vector3(1, 0, 0); if (Math.abs(u.dot(e.dir)) > 0.9) u.set(0, 1, 0);
  const a = u.clone().cross(e.dir).normalize(), b = e.dir.clone().cross(a).normalize();
  let ringBest = { d: Infinity, id: null };
  for (let i = 0; i < 8; i++) {
    const th = (i / 8) * Math.PI * 2;
    const rp = e.p.clone().addScaledVector(a, e.r * Math.cos(th)).addScaledVector(b, e.r * Math.sin(th));
    const n = nearest(rp, e.id); if (n.d < ringBest.d) ringBest = n;
  }
  const beyond = nearest(e.p.clone().addScaledVector(e.dir, 4), e.id);
  rows.push({ id: e.id, item: e.path.replace('shape', ''), end: e.k, at: e.p.toArray().map(Math.round).join(','), r: e.r, ring: +ringBest.d.toFixed(1), ringPart: ringBest.id, tip: +beyond.d.toFixed(1), tipPart: beyond.id });
}
rows.sort((x, y) => y.ring - x.ring);
for (const r of rows) console.log(`${r.ring > 4 ? 'GAP ' : 'ok  '} ${r.id}${r.item} ${r.end} @(${r.at}) r${r.r}  ring->${r.ringPart} ${r.ring}mm  tip->${r.tipPart} ${r.tip}mm`);
