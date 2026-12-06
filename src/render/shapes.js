// Procedural geometry builders. Every shape in src/data is a plain object that
// one of these functions turns into a BufferGeometry in part-local millimeters.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ENGINE, CYL_Z, PIN_PHASE } from '../data/engine.js';

const D2R = Math.PI / 180;
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);

// ---- Tones: each piece of a part carries a vertex color. 'main' is the part's system color;
// the rest are neutral materials so details read as metal, rubber, plastic or ceramic.
const TONES = {
  metal: '#c6cbd1', steel: '#8b939c', dark: '#3b4046', black: '#1f2226', rubber: '#26292d',
  ceramic: '#f1eee6', copper: '#b8733a', brass: '#c9a24a', red: '#c62f2b', yellow: '#e8c21c',
  white: '#f7f7f5', orange: '#e2741d', blue: '#2f6fd6', glass: '#d6e6ec', cut: '#b8433a',
};
let MAIN = new THREE.Color('#9aa3ad');
export function setMainColor(c) { MAIN = new THREE.Color(c); }
function toneColor(t) {
  if (!t || t === 'main') return MAIN;
  if (t === 'mainDark') return MAIN.clone().multiplyScalar(0.6);
  if (t === 'mainLight') return MAIN.clone().lerp(new THREE.Color(1, 1, 1), 0.4);
  if (t.startsWith('#')) return new THREE.Color(t);
  return new THREE.Color(TONES[t] ?? '#ff00ff');
}
// Paint a geometry with one tone (vertex colors).
export function T(g, tone) {
  const c = toneColor(tone);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}
// ---- Connector anchors -----------------------------------------------------------------------------------------
// Where the wires leave each connector. In anchor mode (anchorsOf) every connector also emits three tiny marker pieces
// in reserved colors: the tail (end of the wire stub, where the harness branch takes over), a point 10 mm further out
// along the wire direction, and the back of the connector. They go through every transform the connector does, so
// anchorsOf() can read the world-ready positions back out of the finished geometry. Normal builds emit nothing.
let ANCHOR = null;
const anchorHex = (code) => `#fe${code.toString(16).padStart(2, '0')}fd`;
const ANCHOR_RB = new THREE.Color(anchorHex(0));
const ANCHOR_G = Array.from({ length: 256 }, (_, i) => new THREE.Color(anchorHex(i)).g);
function anchorPieces(tail, dir, back, name) {
  if (!ANCHOR) return [];
  const k = ANCHOR.names.length;
  ANCHOR.names.push(name ?? null);
  const d = dir.clone().normalize();
  return [tail, tail.clone().addScaledVector(d, 10), back].map((q, j) => T(new THREE.TetrahedronGeometry(0.4).translate(q.x, q.y, q.z), anchorHex(k * 3 + j)));
}
export function anchorsOf(shape) {
  ANCHOR = { names: [] };
  let g, names;
  try { g = build(shape); } finally { names = ANCHOR.names; ANCHOR = null; }
  const col = g.attributes.color, pos = g.attributes.position;
  const acc = new Map();
  for (let i = 0; i < col.count; i++) {
    if (Math.abs(col.getX(i) - ANCHOR_RB.r) > 1e-4 || Math.abs(col.getZ(i) - ANCHOR_RB.b) > 1e-4) continue;
    let code = 0, best = Infinity;
    ANCHOR_G.forEach((v, c) => { const e = Math.abs(v - col.getY(i)); if (e < best) { best = e; code = c; } });
    const a = acc.get(code) ?? [0, 0, 0, 0];
    a[0] += pos.getX(i); a[1] += pos.getY(i); a[2] += pos.getZ(i); a[3]++;
    acc.set(code, a);
  }
  const pt = (code) => { const a = acc.get(code); return a ? [a[0] / a[3], a[1] / a[3], a[2] / a[3]] : null; };
  return names.map((name, k) => {
    const tail = pt(k * 3), far = pt(k * 3 + 1), back = pt(k * 3 + 2);
    if (!tail || !far) return null;
    const d = far.map((v, i) => v - tail[i]); const l = Math.hypot(...d);
    return { name, tail, dir: d.map((v) => v / l), back };
  }).filter(Boolean);
}
// A wire (or cable) leaving a terminal or bundle: short lead, tape at the end, anchor at the tail.
function wireLead(from, dir, len, r, name, tone = 'black') {
  const d = V(dir).normalize(), a = V(from), tail = a.clone().addScaledVector(d, len);
  const g = new THREE.TubeGeometry(new THREE.LineCurve3(a, tail), 4, r, 8, false);
  const tape = new THREE.CylinderGeometry(r + 1.2, r + 1.2, 8, 12).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d));
  const tc = tail.clone().addScaledVector(d, -4); tape.translate(tc.x, tc.y, tc.z);
  return [T(g, tone), T(tape, 'black'), ...anchorPieces(tail, d, a, name)];
}

// Merge pieces; unpainted pieces get the main tone.
function M(...pieces) {
  return mergeGeometries(pieces.flat().filter(Boolean).map((g) => clean(g.attributes.color ? g : T(g, 'main'))));
}

function clean(g) {
  let out = g.index ? g.toNonIndexed() : g;
  out.clearGroups();
  for (const k of Object.keys(out.attributes)) {
    if (!['position', 'normal', 'uv', 'color'].includes(k)) out.deleteAttribute(k);
  }
  if (!out.attributes.uv) {
    const n = out.attributes.position.count;
    out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  }
  if (!out.attributes.normal) out.computeVertexNormals();
  return out;
}

function axisRotate(g, axis) {
  // Geometry built along Y; rotate to requested axis.
  if (axis === 'x') g.rotateZ(-Math.PI / 2);
  else if (axis === 'z') g.rotateX(Math.PI / 2);
  return g;
}

function place(g, at, rot) {
  if (rot) {
    const e = new THREE.Euler(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R, 'XYZ');
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(e));
  }
  if (at) g.translate(at[0], at[1], at[2]);
  return g;
}

const B = {};

B.box = (s) => new THREE.BoxGeometry(s.w, s.h, s.d);
B.rbox = (s) => new RoundedBoxGeometry(s.w, s.h, s.d, 2, s.r ?? 4);
B.sphere = (s) => new THREE.SphereGeometry(s.r, s.seg ?? 16, s.seg2 ?? 12);
B.cyl = (s) => axisRotate(new THREE.CylinderGeometry(s.r2 ?? s.r, s.r, s.h, s.seg ?? 24, 1, !!s.open), s.axis ?? 'y');
B.torus = (s) => {
  const g = new THREE.TorusGeometry(s.R, s.r, s.seg2 ?? 8, s.seg ?? 32, (s.arc ?? 360) * D2R);
  // Torus lies in XY plane (axis Z). Rotate to requested axis.
  if ((s.axis ?? 'z') === 'y') g.rotateX(Math.PI / 2);
  else if (s.axis === 'x') g.rotateY(Math.PI / 2);
  return g;
};
B.lathe = (s) => {
  const pts = s.pts.map((p) => new THREE.Vector2(p[0], p[1]));
  return axisRotate(new THREE.LatheGeometry(pts, s.seg ?? 24), s.axis ?? 'y');
};
B.tube = (s, tone) => {
  const pts = s.pts.map(V);
  const curve = new THREE.CatmullRomCurve3(pts, !!s.closed, 'centripetal', s.tension ?? 0.5);
  const n = s.segs ?? Math.max(12, Math.round(curve.getLength() / 12));
  const g = new THREE.TubeGeometry(curve, n, s.r, s.rseg ?? 10, !!s.closed);
  const extra = [];
  if (s.clamps) extra.push(...clampsFor(curve, s.r));
  if (s.ribs) {
    // Corrugated section: rings that follow the curve between u0 and u1.
    const { u0, u1, n: k = 6 } = s.ribs;
    for (let i = 0; i < k; i++) {
      const u = u0 + ((u1 - u0) * i) / Math.max(1, k - 1);
      const rg = new THREE.TorusGeometry(s.r + 1.2, 2.4, 6, 24);
      rg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), curve.getTangentAt(u)));
      const c = curve.getPointAt(u); rg.translate(c.x, c.y, c.z);
      extra.push(T(rg, 'mainDark'));
    }
  }
  return extra.length ? M(T(g, s.tone ?? tone ?? 'main'), ...extra) : g;
};
// Polyline tube with gentle corner rounding (for pipes that should run straight).
B.pipe = (s, tone) => {
  const path = new THREE.CurvePath();
  const pts = s.pts.map(V);
  const rad = s.bend ?? 30;
  if (pts.length === 2) path.add(new THREE.LineCurve3(pts[0], pts[1]));
  else {
    let prev = pts[0].clone();
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i - 1], b = pts[i], c = pts[i + 1];
      const dirIn = b.clone().sub(a).normalize();
      const dirOut = c.clone().sub(b).normalize();
      const lenIn = b.distanceTo(a), lenOut = c.distanceTo(b);
      const r = Math.min(rad, lenIn / 2, lenOut / 2);
      const p1 = b.clone().addScaledVector(dirIn, -r);
      const p2 = b.clone().addScaledVector(dirOut, r);
      if (prev.distanceTo(p1) > 0.01) path.add(new THREE.LineCurve3(prev.clone(), p1));
      path.add(new THREE.QuadraticBezierCurve3(p1, b.clone(), p2));
      prev = p2;
    }
    path.add(new THREE.LineCurve3(prev, pts[pts.length - 1]));
  }
  const n = s.segs ?? Math.max(16, Math.round(path.getLength() / 10));
  const g = new THREE.TubeGeometry(path, n, s.r, s.rseg ?? 12, false);
  return s.clamps ? M(T(g, s.tone ?? tone ?? 'main'), clampsFor(path, s.r)) : g;
};
// Extrude a 2D outline (in the shape's local XY) along +Z by depth, then orient.
B.extrude = (s) => {
  const shape = new THREE.Shape(s.outline.map((p) => new THREE.Vector2(p[0], p[1])));
  for (const c of s.circles ?? []) {
    const h = new THREE.Path();
    h.absarc(c[0], c[1], c[2], 0, Math.PI * 2, true);
    shape.holes.push(h);
  }
  for (const hole of s.holes ?? []) shape.holes.push(new THREE.Path(hole.map((p) => new THREE.Vector2(p[0], p[1]))));
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: s.depth, bevelEnabled: !!s.bevel, bevelSize: s.bevel ?? 0, bevelThickness: s.bevel ?? 0, bevelSegments: 2,
    curveSegments: s.curveSegments ?? 24,
  });
  g.translate(0, 0, -s.depth / 2);
  // 'z' (default): outline in XY, extruded along Z. 'y': outline in XZ, extruded along Y. 'x': outline in ZY, extruded along X.
  if (s.axis === 'y') g.rotateX(-Math.PI / 2);
  else if (s.axis === 'x') g.rotateY(Math.PI / 2);
  return g;
};
// Ring of teeth around a cylinder (sprockets, pulleys with ribs).
B.sprocket = (s) => {
  const parts = [B.cyl({ r: s.r - (s.tooth ?? 3), h: s.h, axis: 'y', seg: 32 })];
  const n = s.teeth ?? 24;
  for (let i = 0; i < n; i++) {
    const t = new THREE.BoxGeometry(s.tooth ?? 3, s.h, (2 * Math.PI * s.r) / n / 2);
    t.translate(s.r - (s.tooth ?? 3) / 2, 0, 0);
    t.rotateY((i / n) * Math.PI * 2);
    parts.push(t);
  }
  const g = M(parts);
  return axisRotate(g, s.axis ?? 'z');
};
// Helical coil spring along Y.
B.spring = (s) => {
  const turns = s.turns ?? 6, R = s.R, h = s.h;
  class Helix extends THREE.Curve {
    getPoint(t, target = new THREE.Vector3()) {
      const a = t * turns * Math.PI * 2;
      return target.set(R * Math.cos(a), t * h - h / 2, R * Math.sin(a));
    }
  }
  return axisRotate(new THREE.TubeGeometry(new Helix(), Math.round(turns * 18), s.r, 6, false), s.axis ?? 'y');
};
// Closed loop around circles (belts, chains). circles: [[x, y, r], ...] listed in travel order,
// clockwise in the local XY plane (set ccw: true if listed counterclockwise). Width along Z.
B.loop = (s) => {
  const c = s.circles;
  const n = c.length;
  const sgn = s.ccw ? -1 : 1;
  const tangents = [];
  for (let i = 0; i < n; i++) {
    const a = c[i], b = c[(i + 1) % n];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const d = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    const off = Math.acos(Math.max(-1, Math.min(1, (a[2] - b[2]) / d)));
    const ta = ang + sgn * off;
    tangents.push([
      [a[0] + a[2] * Math.cos(ta), a[1] + a[2] * Math.sin(ta)],
      [b[0] + b[2] * Math.cos(ta), b[1] + b[2] * Math.sin(ta)],
    ]);
  }
  const pts = [];
  for (let i = 0; i < n; i++) {
    const cur = tangents[i];
    const next = tangents[(i + 1) % n];
    pts.push(cur[0], cur[1]);
    const cc = c[(i + 1) % n];
    const a0 = Math.atan2(cur[1][1] - cc[1], cur[1][0] - cc[0]);
    const a1 = Math.atan2(next[0][1] - cc[1], next[0][0] - cc[0]);
    let da = a1 - a0;
    if (sgn > 0) { while (da > 0) da -= Math.PI * 2; } else { while (da < 0) da += Math.PI * 2; }
    const steps = Math.max(4, Math.round(Math.abs(da) * cc[2] / 6));
    for (let k = 1; k < steps; k++) {
      const a = a0 + (da * k) / steps;
      pts.push([cc[0] + cc[2] * Math.cos(a), cc[1] + cc[2] * Math.sin(a)]);
    }
  }
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], 0)), true, 'centripetal', 0.1);
  const g = new THREE.TubeGeometry(curve, pts.length * 2, s.thick ?? 3, 4, true);
  g.scale(1, 1, (s.width ?? 20) / ((s.thick ?? 3) * 2));
  return g;
};

// ----- Engine-specific builders -----
// Crankshaft along +Z at angle 0 (cylinder 1 pin up). Local origin = crank centerline at block front face.
B.crankshaft = () => {
  const g = [];
  const mains = [CYL_Z[0] - 48, CYL_Z[0] + 48, CYL_Z[1] + 48, CYL_Z[2] + 48, CYL_Z[3] + 48];
  for (const z of mains) g.push(place(B.cyl({ r: 28, h: 22, axis: 'z' }), [0, 0, z]));
  g.push(place(B.cyl({ r: 18, h: 70, axis: 'z' }), [0, 0, -38])); // snout
  g.push(place(B.cyl({ r: 26, h: 20, axis: 'z' }), [0, 0, -6]));
  g.push(place(B.cyl({ r: 44, h: 14, axis: 'z' }), [0, 0, CYL_Z[3] + 70])); // flange
  for (let i = 0; i < 4; i++) {
    const phase = PIN_PHASE[i + 1] * D2R;
    const py = ENGINE.throw * Math.cos(phase), px = -ENGINE.throw * Math.sin(phase);
    g.push(place(B.cyl({ r: 24.5, h: 22, axis: 'z' }), [px, py, CYL_Z[i]]));
    for (const dz of [-17, 17]) {
      // web + counterweight
      const web = new THREE.BoxGeometry(56, 92, 12);
      web.translate(0, 0, 0);
      const cw = B.cyl({ r: 62, h: 12, axis: 'z', seg: 24 });
      const cwMask = cw; // half disc approximated by full disc offset
      cwMask.translate(0, -26, 0);
      const both = M(web, cwMask);
      both.rotateZ(phase);
      both.translate(0, 0, CYL_Z[i] + dz);
      g.push(both);
    }
  }
  return M(g);
};

// Piston: local origin at the piston pin center, crown up (+Y). Pin axis along Z.
B.piston = () => {
  const r = ENGINE.bore / 2 - 0.4;
  const ch = ENGINE.pistonCompressionHeight;
  const body = B.lathe({
    pts: [[0, ch - 3], [r - 12, ch - 4.5], [r - 3, ch - 1], [r, ch], [r, ch - 18], [r - 0.6, -26], [r - 3, -30], [r - 6, -30], [r - 6, ch - 20], [0, ch - 20]],
    seg: 32,
  });
  const rings = [ch - 6, ch - 10, ch - 14].map((y) => place(B.torus({ R: r, r: 0.9, axis: 'y', seg: 32, seg2: 4 }), [0, y, 0]));
  const pin = B.cyl({ r: 11.5, h: r * 2 - 10, axis: 'z' });
  return M(body, rings.map((r) => T(r, 'steel')), T(pin, 'metal'));
};

// Connecting rod: local origin at the small-end center; big end at -rodLength on Y. Eye axes along Z.
B.conrod = () => {
  const L = ENGINE.rodLength;
  const small = B.cyl({ r: 15, h: 20, axis: 'z' });
  const big = place(B.cyl({ r: 33, h: 22, axis: 'z' }), [0, -L, 0]);
  const beam = place(new THREE.BoxGeometry(18, L - 40, 14), [0, -L / 2, 0]);
  const cap = place(new THREE.BoxGeometry(80, 12, 22), [0, -L - 22, 0]);
  return M(small, big, beam, T(cap, 'mainDark'));
};

// Cam lobe profile (2D) with base radius rb and lift h; nose along +Y at angle 0.
function lobeShape(rb, h, n = 48) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const x = Math.atan2(Math.sin(t), Math.cos(t)); // -pi..pi measured from +Y
    const w = 1.25; // half-width of nose (rad)
    const lift = Math.abs(x) < w ? h * Math.cos((Math.PI / 2) * (x / w)) ** 2 : 0;
    const r = rb + lift;
    pts.push([-r * Math.sin(t), r * Math.cos(t)]);
  }
  return pts;
}

// Camshaft along +Z. lobes: [{z, angle}] where angle is the nose direction in degrees (0 = +Y, positive = rotation about +Z).
B.camshaft = (s) => {
  const g = [place(B.cyl({ r: 13.5, h: s.length, axis: 'z', seg: 16 }), [0, 0, s.z0 + s.length / 2])];
  for (const j of s.journals) g.push(place(B.cyl({ r: 15, h: 18, axis: 'z', seg: 20 }), [0, 0, j]));
  const prof = lobeShape(17, 6.1);
  for (const l of s.lobes) {
    const e = B.extrude({ outline: prof, depth: 14 });
    e.rotateZ(l.angle * D2R);
    e.translate(0, 0, l.z);
    g.push(e);
  }
  if (s.hpfpLobe) {
    const pts = [];
    for (let i = 0; i < 72; i++) {
      const t = (i / 72) * Math.PI * 2;
      const r = 16 + 5 * Math.cos((3 * t) / 2) ** 2;
      pts.push([-r * Math.sin(t), r * Math.cos(t)]);
    }
    const e = B.extrude({ outline: pts, depth: 16 });
    e.rotateZ((s.hpfpLobe.angle ?? 0) * D2R);
    e.translate(0, 0, s.hpfpLobe.z);
    g.push(e);
  }
  if (s.reluctorZ != null) {
    // 4-tooth target wheel with teeth of different widths.
    const widths = [20, 35, 50, 65];
    const wheel = [place(B.cyl({ r: 22, h: 6, axis: 'z', seg: 24 }), [0, 0, s.reluctorZ])];
    widths.forEach((w, i) => {
      const tooth = new THREE.BoxGeometry(8, 10, 6);
      tooth.translate(0, 26, 0);
      tooth.scale(w / 20, 1, 1);
      tooth.rotateZ((i * 90) * D2R);
      tooth.translate(0, 0, s.reluctorZ);
      wheel.push(tooth);
    });
    g.push(...wheel);
  }
  return M(g);
};

// Valve along local -Y from the tip (origin) to the head. Instanced with tilt.
B.valve = (s) => B.lathe({
  pts: [[0, 0], [s.stem / 2, 0], [s.stem / 2, -(s.len - 10)], [s.head / 2 - 2, -(s.len - 2)], [s.head / 2, -s.len + 1], [s.head / 2, -s.len], [0, -s.len]],
  seg: 16,
});

// Roller finger follower: lever along local X from valve tip (0) to lash adjuster (+span).
B.follower = (s) => {
  const span = s.span ?? 34;
  const arm = place(new THREE.BoxGeometry(span + 8, 6, 12), [span / 2, 0, 0]);
  const roller = place(B.cyl({ r: 8.5, h: 10, axis: 'z', seg: 16 }), [span / 2, 7, 0]);
  return M(arm, T(roller, 'metal'));
};

// ===================== Detailed part builders =====================
// Small helpers ---------------------------------------------------------
const cylY = (r, h, seg = 20, r2) => new THREE.CylinderGeometry(r2 ?? r, r, h, seg);
const at = (g, x, y, z) => { g.translate(x, y, z); return g; };
const boxAt = (w, h, d, x, y, z) => at(new THREE.BoxGeometry(w, h, d), x, y, z);
const rboxAt = (w, h, d, r, x, y, z) => at(new RoundedBoxGeometry(w, h, d, 2, r), x, y, z);
const hexY = (r, h) => cylY(r, h, 6);
// Orient a +Y-built geometry so +Y points along dir ('x','-x','y','-y','z','-z').
function orientY(g, dir) {
  const m = { x: [0, 0, -90], '-x': [0, 0, 90], y: [0, 0, 0], '-y': [180, 0, 0], z: [90, 0, 0], '-z': [-90, 0, 0] }[dir ?? 'y'];
  return place(g, null, m);
}
// Lathe helper along +Y.
const latheY = (pts, seg = 24) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg);
// Ring of evenly spaced bolt heads on a circle in the XY plane at z.
function boltCircle(n, R, r, h, z = 0, tone = 'metal') {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const g = hexY(r, h); g.rotateX(Math.PI / 2); g.translate(R * Math.cos(a), R * Math.sin(a), z);
    out.push(T(g, tone));
  }
  return out;
}
// Thread profile (zigzag) for a lathe, from y0 to y1.
function threadPts(r, y0, y1, pitch = 1.3, depth = 0.6) {
  const pts = [];
  for (let y = y0; y <= y1 + 1e-6; y += pitch / 2) pts.push([((Math.round((y - y0) / (pitch / 2))) % 2 ? r - depth : r), y]);
  return pts;
}

// Electrical connector housing with latch and wires leaving the back.
// Built with the mating face toward -Y and wires leaving toward +Y, then turned to `wireDir`.
export const plugTapeR = (n) => 2.6 + 0.45 * n;
B.plug = (s) => {
  const w = s.w ?? 20, h = s.h ?? 16, d = s.d ?? 24;
  const parts = [
    T(rboxAt(w, h, d, 2.5, 0, 0, 0), 'black'),
    T(boxAt(w + 2.4, 3, d + 2.4, 0, -h / 2 + 1.5, 0), 'dark'),             // mating collar
    T(boxAt(w * 0.45, h * 0.55, 3, 0, h * 0.05, d / 2 + 1.5), 'dark'),     // latch
    T(boxAt(w * 0.3, 2, 5, 0, h * 0.32, d / 2 + 3), 'dark'),               // latch tab
  ];
  const n = s.wires ?? 3;
  const len = Math.min(s.wireLen ?? 34, 22);           // short pigtail of loose wires, then tape and the harness branch
  const tapeR = plugTapeR(n);
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * Math.min(4.2, (w - 6) / Math.max(1, n - 1));
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, h / 2 - 1, 0), new THREE.Vector3(x * 0.85, h / 2 + len * 0.4, 0), new THREE.Vector3(x * 0.35, h / 2 + len * 0.8, 0),
      new THREE.Vector3(x * 0.15, h / 2 + len + 2, 0),
    ]);
    parts.push(T(new THREE.TubeGeometry(curve, 10, s.wireR ?? 1.3, 5, false), i % 3 === 1 ? 'dark' : 'black'));
  }
  parts.push(T(at(cylY(tapeR, 10, 12), 0, h / 2 + len + 1, 0), 'black'));                   // tape wrap
  parts.push(...anchorPieces(new THREE.Vector3(0, h / 2 + len + 6, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, h / 2, 0), s.name));
  return orientY(M(parts), s.wireDir ?? 'y');
};

// Coil-on-plug ignition coil. Origin as before: head at y 12..48, boot bottom at y -140. Connector at -X.
B.coil = () => {
  const p = [];
  p.push(T(rboxAt(44, 36, 40, 5, 0, 30, 0), 'main'));
  p.push(T(rboxAt(40, 6, 36, 2, 0, 50, 0), 'mainDark'));
  p.push(T(boxAt(14, 6, 24, 25, 18, 0), 'main'));                         // mounting ear
  p.push(T(at(hexY(5.5, 6), 27, 23, 0), 'metal'));                        // bolt head
  // Connector receptacle (mating face toward -X) with latch ramp
  p.push(T(rboxAt(18, 20, 26, 2, -30, 32, 0), 'black'));
  p.push(T(boxAt(2, 14, 20, -39.5, 32, 0), 'rubber'));                    // dark opening
  p.push(T(boxAt(10, 3, 10, -30, 43.5, 0), 'dark'));                      // latch ramp
  for (let i = 0; i < 4; i++) p.push(T(boxAt(1, 2, 1.2, -39.8, 30, -6 + i * 4), 'brass')); // pins
  p.push(B.plug({ w: 18, h: 14, d: 24, wires: 4, wireDir: '-x', wireLen: 18 }).translate(-47, 32, 0));   // harness plug, latched
  // Body tube with ribs, then rubber boot
  p.push(T(at(cylY(12.5, 60, 20), 0, -20, 0), 'mainDark'));
  for (const y of [-6, -22, -38]) p.push(T(at(cylY(13.6, 2, 20), 0, y, 0), 'main'));
  p.push(T(at(cylY(9.6, 44, 16), 0, -72, 0), 'rubber'));
  p.push(T(at(cylY(9.6, 8, 16, 7.5), 0, -98, 0), 'rubber'));
  return M(p);
};

// Spark plug: tip (electrodes) at y -44, terminal nut at the top (about y 39).
B.sparkplug = () => {
  const p = [];
  p.push(T(at(cylY(1.1, 4.5, 8), 0, -42, 0), 'metal'));                  // center electrode
  p.push(T(boxAt(2.2, 6, 2.2, 0, -43.5, 4.6), 'steel'));                  // ground electrode (side)
  p.push(T(boxAt(2.2, 1.6, 6, 0, -46, 2.3), 'steel'));                    // ground electrode (bent under)
  p.push(T(latheY([[0, -40], ...threadPts(7, -40, -21, 1.25, 0.7), [7, -21], [0, -21]], 20), 'metal')); // threads
  p.push(T(at(cylY(8.8, 1.6, 20), 0, -20.2, 0), 'steel'));                // gasket
  p.push(T(at(hexY(9.6, 11), 0, -13.6, 0), 'steel'));                     // hex (16 mm socket)
  p.push(T(latheY([[0, -8], [8.6, -8], [8.6, -6], [6.4, -3.5], [0, -3.5]], 20), 'metal')); // crimp
  // Ribbed white insulator
  const ins = [[0, -4], [5.4, -4]];
  for (let y = -2; y < 26; y += 5) ins.push([5.4, y], [6.3, y + 0.8], [6.3, y + 2.4], [5.4, y + 3.2]);
  ins.push([5.0, 28], [4.2, 31], [0, 31]);
  p.push(T(latheY(ins, 20), 'ceramic'));
  p.push(T(at(cylY(2.6, 6, 10), 0, 33.5, 0), 'metal'));                 // terminal post
  p.push(T(at(cylY(3.6, 3.2, 12), 0, 37.8, 0), 'metal'));               // terminal nut
  return M(p);
};

// Direct injector along X: tip toward +X, connector at the back (-X) with wires going up.
B.injector = () => {
  const p = [];
  p.push(T(at(cylY(8, 56, 18), 0, 0, 0).rotateZ(-Math.PI / 2), 'main'));
  p.push(T(new THREE.TorusGeometry(8.4, 1.5, 6, 18).rotateY(Math.PI / 2).translate(-24, 0, 0), 'rubber')); // upper O-ring
  p.push(T(at(cylY(9.8, 4, 18), 0, 0, 0).rotateZ(-Math.PI / 2).translate(-18, 0, 0), 'metal'));
  p.push(T(at(cylY(6, 16, 16), 0, 0, 0).rotateZ(-Math.PI / 2).translate(34, 0, 0), 'metal'));
  p.push(T(new THREE.TorusGeometry(6.2, 1.1, 6, 16).rotateY(Math.PI / 2).translate(42, 0, 0), 'dark')); // combustion seal
  p.push(T(at(cylY(3.4, 14, 12, 2.6), 0, 0, 0).rotateZ(-Math.PI / 2).translate(50, 0, 0), 'metal'));  // nozzle
  p.push(B.plug({ w: 16, h: 14, d: 20, wires: 2, wireDir: 'y', wireLen: 26 }).translate(-36, 8, 0));
  return M(p);
};

// Cylindrical position sensor (cam or crank). Sensing tip toward -Z, connector toward +Z, flange with bolt.
B.sensorCyl = (s) => {
  const p = [];
  p.push(T(at(cylY(9, 14, 16), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -12), 'main'));
  p.push(T(new THREE.TorusGeometry(9.3, 1.4, 6, 16).translate(0, 0, -6), 'rubber'));
  p.push(T(rboxAt(44, 22, 6, 3, 8, 0, -2), 'main'));                       // mounting flange
  p.push(T(at(hexY(5, 7), 0, 0, 0).rotateX(Math.PI / 2).translate(22, 0, 2), 'metal')); // bolt
  p.push(T(at(cylY(11, 12, 16), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, 6), 'mainDark'));
  p.push(B.plug({ w: 22, h: 14, d: 18, wires: 3, wireDir: s.wireDir ?? 'y', wireLen: s.wireLen ?? 30 }).translate(0, 4, 20));
  return M(p);
};

// Knock sensor: donut bolted to the block (axis along X, face toward -X), with a short pigtail and plug.
B.knockSensor = () => {
  const p = [];
  p.push(T(latheY([[6, -6], [15, -6], [15, 6], [6, 6]], 20).rotateZ(-Math.PI / 2), 'main'));
  p.push(T(at(hexY(8, 6), 0, 0, 0).rotateZ(-Math.PI / 2).translate(-9, 0, 0), 'metal'));
  p.push(T(at(cylY(4, 6, 10), 0, 0, 0).rotateZ(-Math.PI / 2).translate(10, 0, 0), 'metal'));
  p.push(T(boxAt(10, 10, 12, 0, 0, 16), 'mainDark'));
  const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 20), new THREE.Vector3(-4, 10, 34), new THREE.Vector3(-8, 26, 40)]);
  p.push(T(new THREE.TubeGeometry(c, 10, 2.6, 6, false), 'black'));
  p.push(B.plug({ w: 16, h: 12, d: 18, wires: 2, wireDir: 'y', wireLen: 18 }).translate(-8, 34, 40));
  return M(p);
};

// Pressure sensor (MAP, boost/IAT2): body, mounting ear with bolt, nozzle down, plug at the side.
B.mapSensor = (s) => {
  const p = [];
  p.push(T(rboxAt(34, 14, 26, 3, 0, 8, 0), 'main'));
  p.push(T(boxAt(12, 4, 14, 22, 3, 0), 'main'));
  p.push(T(at(hexY(4.5, 5), 24, 7, 0), 'metal'));
  p.push(T(at(cylY(5, 10, 12), 0, -2, 0), 'dark'));
  p.push(T(new THREE.TorusGeometry(5.2, 1.2, 6, 14).rotateX(Math.PI / 2).translate(0, -3, 0), 'rubber'));
  p.push(B.plug({ w: 18, h: 12, d: 16, wires: s?.wires ?? 3, wireDir: '-x', wireLen: 24 }).translate(-24, 10, 0));
  return M(p);
};

// Threaded sensor (coolant temperature, oil pressure): brass/steel hex and thread, connector body on top (+Y).
B.threadSensor = (s) => {
  const p = [];
  p.push(T(latheY([[0, -18], ...threadPts(6.5, -18, -6, 1.4, 0.6), [6.5, -6], [0, -6]], 16), s.brass ? 'brass' : 'metal'));
  p.push(T(at(hexY(10, 8), 0, -2, 0), s.brass ? 'brass' : 'steel'));
  p.push(T(at(cylY(9, 10, 16), 0, 7, 0), 'main'));
  p.push(B.plug({ w: 18, h: 14, d: 14, wires: s.wires ?? 2, wireDir: 'y', wireLen: 24 }).translate(0, 18, 0));
  return M(p);
};

// Heated oxygen sensor along +Y (tip toward -Y): perforated shield, threads, hex, body, cable to a plug.
B.o2sensor = (s) => {
  const p = [];
  p.push(T(at(cylY(6, 14, 14), 0, -22, 0), 'steel'));
  for (let i = 0; i < 3; i++) p.push(T(at(cylY(6.4, 1.5, 14), 0, -26 + i * 4, 0), 'dark'));
  p.push(T(latheY([[0, -15], ...threadPts(8.5, -15, -4, 1.5, 0.7), [8.5, -4], [0, -4]], 16), 'metal'));
  p.push(T(at(hexY(11.5, 9), 0, 1, 0), 'steel'));
  p.push(T(at(cylY(7, 18, 14), 0, 14, 0), 'metal'));
  p.push(T(at(cylY(5, 10, 12), 0, 27, 0), 'rubber'));
  const len = s.cable ?? 90;
  const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 30, 0), new THREE.Vector3(6, 30 + len * 0.4, 10), new THREE.Vector3(-4, 30 + len * 0.8, 30), new THREE.Vector3(0, 30 + len, 46)]);
  p.push(T(new THREE.TubeGeometry(c, 16, 2.6, 6, false), 'black'));
  p.push(B.plug({ w: 22, h: 16, d: 20, wires: s.wires ?? 4, wireDir: 'z', wireLen: 20 }).translate(0, 30 + len, 58));
  return M(p);
};

// Solenoid valve (cam phaser, wastegate, bypass, purge): body, mounting flange, plug, optional hose nipples.
B.solenoid = (s) => {
  const p = [];
  const L = s.len ?? 44;
  p.push(T(at(cylY(s.r ?? 13, L, 18), 0, 0, 0), 'main'));
  p.push(T(rboxAt(40, 5, 22, 2, 0, -L / 2 + 6, 0), 'mainDark'));
  p.push(T(at(hexY(4.5, 5), 15, -L / 2 + 11, 0), 'metal'));
  if (s.spool) p.push(T(at(cylY(7, 18, 12), 0, -L / 2 - 8, 0), 'metal'));
  for (let i = 0; i < (s.nipples ?? 0); i++) {
    const g = at(cylY(3.6, 18, 10), 0, 0, 0).rotateZ(Math.PI / 2).translate((s.r ?? 13) + 7, -8 + i * 14, 0);
    p.push(T(g, 'dark'));
  }
  p.push(B.plug({ w: 18, h: 14, d: 18, wires: 2, wireDir: s.wireDir ?? 'y', wireLen: 24 }).translate(0, L / 2 + 8, 0));
  return M(p);
};

// Poly-V pulley along Z (front face toward -Z): grooved rim, web and hub.
B.pulley = (s) => {
  const r = s.r, w = s.w ?? 22, ribs = s.ribs ?? 6;
  const pts = [[r * 0.32, -w / 2], [r - 3, -w / 2], [r, -w / 2 + 1.5]];
  const step = (w - 3) / ribs;
  for (let i = 0; i < ribs; i++) { const y = -w / 2 + 1.5 + i * step; pts.push([r - 2.2, y + step / 2], [r, y + step]); }
  pts.push([r - 3, w / 2], [r * 0.32, w / 2]);
  const g = T(latheY(pts, 36), s.tone ?? 'metal');
  const hub = T(at(cylY(r * 0.3, w + 6, 16), 0, 0, 0), 'steel');
  return M(g, hub).rotateX(Math.PI / 2);
};

// Generator along Z: pulley at -Z, vented body, rear cover with B+ stud and plug, mounting ears.
B.alternator = (s) => {
  const p = [];
  const r = s.r ?? 64;
  const body = [[0, -60], [r - 8, -60], [r, -50]];
  for (let y = -44; y < 30; y += 8) body.push([r, y], [r - 3, y + 2], [r - 3, y + 5], [r, y + 7]);
  body.push([r, 40], [r - 6, 54], [r * 0.55, 58], [0, 58]);
  p.push(T(latheY(body, 32).rotateX(Math.PI / 2), 'main'));
  p.push(T(at(cylY(r + 1.5, 10, 32), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -8), 'mainDark'));   // stator band
  for (let i = 0; i < 16; i++) {                                                                       // front vents
    const g = boxAt(4, 10, 3, 0, r * 0.62, 0); g.rotateZ((i / 16) * Math.PI * 2); g.translate(0, 0, -61);
    p.push(T(g, 'dark'));
  }
  if (s.pulley !== false) p.push(B.pulley({ r: s.pulley ?? 30, w: 24 }).translate(0, 0, s.pulleyZ ?? -84));
  p.push(T(boxAt(22, 30, 30, 0, r + 6, -20), 'mainDark'));                                            // mounting ears
  p.push(T(boxAt(22, 30, 30, 0, -r - 6, -20), 'mainDark'));
  p.push(T(at(cylY(4, 16, 10), 0, 0, 0).rotateX(Math.PI / 2).translate(r * 0.45, r * 0.2, 66), 'brass')); // B+ stud
  p.push(T(at(cylY(8, 14, 12), 0, 0, 0).rotateX(Math.PI / 2).translate(r * 0.45, r * 0.2, 66), 'red'));   // red boot
  p.push(B.plug({ w: 20, h: 14, d: 16, wires: 2, wireDir: 'z', wireLen: 24, name: 'X1' }).translate(-r * 0.4, r * 0.25, 62));
  p.push(T(at(cylY(5, 12, 8), 0, 0, 0).rotateX(Math.PI / 2).translate(r * 0.35, r * 0.3, 60), 'brass'));       // B+ stud
  p.push(...wireLead([r * 0.35, r * 0.3, 66], [0.2, 0.3, 0.93], 30, 4.5, 'X2', 'red'));
  return M(p);
};

// Starter motor along Z: pinion end toward +Z (flexplate), solenoid on top, terminals.
B.starter = () => {
  const p = [];
  p.push(T(at(cylY(42, 120, 24), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -20), 'main'));
  p.push(T(at(cylY(44, 8, 24), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -80), 'mainDark'));
  p.push(T(latheY([[0, 0], [40, 0], [34, 30], [18, 50], [0, 50]], 20).rotateX(Math.PI / 2).translate(0, 0, 40), 'metal'));
  p.push(B.sprocket({ r: 12, h: 14, teeth: 10, tooth: 2.5, axis: 'z' }).translate(0, -8, 96));
  p.push(T(at(cylY(24, 100, 20), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 50, 10), 'mainLight'));   // solenoid
  p.push(T(at(cylY(5, 14, 10), 0, 0, 0).rotateX(Math.PI / 2).translate(10, 54, -45), 'brass'));       // B+ terminal
  p.push(T(at(cylY(3, 10, 8), 0, 0, 0).rotateX(Math.PI / 2).translate(-8, 60, -44), 'brass'));        // S terminal
  p.push(T(new THREE.TorusGeometry(5, 1.4, 6, 12).translate(-8, 60, -50), 'copper'));                  // ring terminal
  p.push(...wireLead([-8, 60, -50], [-0.3, 0.5, -0.8], 34, 2.2, 'S'));
  p.push(T(rboxAt(90, 70, 10, 4, 0, 10, 44), 'metal'));                                               // mounting flange
  p.push(...boltCircle(2, 38, 6, 8, 50).map((g) => g.translate(0, 10, 0)));
  return M(p);
};

// A/C compressor along Z: clutch pulley at -Z, ribbed body, line manifold on top, mounting ears.
B.acCompressor = (s) => {
  const p = [];
  const body = [[0, -70], [56, -70]];
  for (let y = -64; y < 60; y += 12) body.push([60, y], [60, y + 8], [57, y + 10]);
  body.push([56, 72], [0, 72]);
  p.push(T(latheY(body, 28).rotateX(Math.PI / 2).translate(0, 0, 20), 'main'));
  if (s.pulley !== false) {
    p.push(B.pulley({ r: s.pulley ?? 56, w: 26 }).translate(0, 0, s.pulleyZ ?? -92));
    p.push(T(at(cylY(46, 4, 28), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, (s.pulleyZ ?? -92) - 15), 'metal')); // clutch plate
  }
  p.push(T(rboxAt(40, 22, 44, 4, 0, 64, 30), 'metal'));                                             // line manifold
  p.push(T(at(cylY(9, 26, 12), 0, 82, 18), 'metal'));
  p.push(T(at(cylY(7, 26, 12), 0, 82, 44), 'metal'));
  p.push(T(boxAt(20, 26, 30, -62, 0, -30), 'mainDark'));
  p.push(T(boxAt(20, 26, 30, 62, 0, 60), 'mainDark'));
  return M(p);
};

// Power steering pump along Z: pulley at -Z, body, reservoir line fittings.
B.psPump = (s) => {
  const p = [];
  p.push(T(at(cylY(46, 100, 22), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, 10), 'main'));
  p.push(T(rboxAt(60, 40, 50, 6, 0, 40, 30), 'mainDark'));
  if (s.pulley !== false) p.push(B.pulley({ r: s.pulley ?? 60, w: 18, ribs: 4 }).translate(0, 0, s.pulleyZ ?? -74));
  p.push(T(at(cylY(8, 28, 12), 18, 68, 30), 'metal'));
  p.push(T(at(cylY(6, 24, 12), 0, 0, 0).rotateZ(Math.PI / 2).translate(-40, 40, 40), 'metal'));
  return M(p);
};

// Harmonic balancer along Z: hub, rubber ring, outer ring with two poly-V grooves (main belt and PS belt).
B.balancer = () => {
  const p = [];
  p.push(T(at(cylY(24, 44, 20), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -2), 'steel'));       // hub
  p.push(T(at(cylY(58, 6, 32), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, 2), 'metal'));         // web
  p.push(T(latheY([[60, -20], [64, -20], [64, 20], [60, 20]], 40).rotateX(Math.PI / 2), 'rubber'));// rubber ring
  p.push(B.pulley({ r: 80, w: 20, ribs: 6, tone: 'main' }).translate(0, 0, -10));                   // main belt groove
  p.push(B.pulley({ r: 76, w: 14, ribs: 4, tone: 'mainDark' }).translate(0, 0, 8));                 // PS belt groove
  p.push(T(at(hexY(14, 10), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -26), 'metal'));          // bolt
  p.push(T(boxAt(4, 10, 2, 0, 74, -21), 'white'));                                                   // timing mark
  return M(p);
};

// Engine control module: finned aluminum case with two connectors and lever locks on the +X face.
B.ecm = () => {
  const p = [];
  p.push(T(rboxAt(40, 170, 190, 4, 0, 0, 0), 'metal'));
  for (let i = 0; i < 12; i++) p.push(T(boxAt(10, 150, 2.5, -24, 0, -80 + i * 14.5), 'steel'));     // cooling fins
  p.push(T(rboxAt(26, 120, 50, 3, 30, -6, -55), 'black'));                                            // X1 (96-way)
  p.push(T(rboxAt(26, 100, 42, 3, 30, -16, 12), 'black'));                                            // X2 (58-way)
  p.push(T(boxAt(4, 110, 4, 45, -6, -78), 'dark'));                                                   // lever arms
  p.push(T(boxAt(4, 90, 4, 45, -16, -6), 'dark'));
  for (const z of [-55, 12]) {                                                                         // wire bundles out the top
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(36, 50, z), new THREE.Vector3(60, 90, z), new THREE.Vector3(90, 110, z + 10)]);
    p.push(T(new THREE.TubeGeometry(c, 12, 12, 10, false), 'black'));
    p.push(...anchorPieces(new THREE.Vector3(90, 110, z + 10), c.getTangentAt(1), new THREE.Vector3(30, 50, z), z < 0 ? 'X1' : 'X2'));
  }
  p.push(T(boxAt(8, 40, 160, -24, -96, 0), 'steel'));                                                 // bracket
  return M(p);
};

// Underhood fuse block: black base, lid with latches and ribs, red cover over the B+ jump terminal.
B.fuseBlock = () => {
  const p = [];
  p.push(T(rboxAt(230, 70, 170, 8, 0, -10, 0), 'black'));
  p.push(T(rboxAt(236, 26, 176, 8, 0, 34, 0), 'dark'));
  for (let i = 0; i < 6; i++) p.push(T(boxAt(200, 3, 4, 0, 48, -60 + i * 24), 'black'));
  p.push(T(boxAt(10, 26, 30, -122, 28, 0), 'black'));
  p.push(T(boxAt(10, 26, 30, 122, 28, 0), 'black'));
  p.push(T(rboxAt(56, 22, 40, 6, 70, 54, -50), 'red'));
  p.push(T(boxAt(120, 6, 20, -30, 50, 60), 'main'));                                                  // label band
  p.push(...wireLead([-90, -44, 0], [0, -1, 0], 22, 13, 'X1'));                                       // engine harness out the bottom
  return M(p);
};

// Battery: case, lid, lead posts with red (+) and black (-) terminal covers, hold-down bar.
B.battery = () => {
  const p = [];
  p.push(T(boxAt(175, 160, 240, 0, -8, 0), 'black'));
  p.push(T(rboxAt(179, 16, 244, 4, 0, 80, 0), 'dark'));
  p.push(T(at(cylY(9, 16, 12), -50, 94, -82), 'steel'));
  p.push(T(at(cylY(9, 16, 12), 50, 94, -82), 'steel'));
  p.push(T(rboxAt(30, 20, 34, 6, -50, 104, -82), 'red'));
  p.push(T(rboxAt(30, 20, 34, 6, 50, 104, -82), 'black'));
  p.push(T(boxAt(190, 6, 22, 0, 92, 40), 'metal'));
  return M(p);
};

// Electronic throttle body along Z (air flows +Z): bore ring with butterfly plate, flange, motor housing, plug.
B.throttleBody = () => {
  const p = [];
  p.push(T(latheY([[31, -28], [38, -28], [38, -22], [39.5, -19], [38, -16], [38, 28], [31, 28], [31, -28]], 32).rotateX(Math.PI / 2), 'metal'));  // bore and hose neck with bead
  const plate = at(cylY(30, 2, 32), 0, 0, 0); plate.rotateX(Math.PI / 2); plate.rotateX(0.35);
  p.push(T(plate, 'steel'));                                                                           // butterfly
  p.push(T(at(cylY(3, 80, 8), 0, 0, 0).rotateZ(Math.PI / 2), 'steel'));                              // shaft
  p.push(T(rboxAt(100, 100, 10, 8, 0, 0, 26), 'metal'));                                              // flange
  p.push(...boltCircle(4, 44, 4.5, 6, 32).map((g) => { g.rotateZ(Math.PI / 4); return g; }));
  p.push(T(rboxAt(46, 72, 56, 6, -58, 10, 0), 'black'));                                              // motor + sensor housing
  p.push(T(at(cylY(16, 40, 18), 0, 0, 0).rotateZ(Math.PI / 2).translate(-56, -26, 0), 'black'));
  p.push(B.plug({ w: 22, h: 14, d: 20, wires: 6, wireDir: 'y', wireLen: 26 }).translate(-58, 54, -6));
  return M(p);
};

// Radiator-style core: real fins (thin plates) between two end tanks. Width along X.
B.core = (s) => {
  const p = [];
  const w = s.w, h = s.h, d = s.d;
  p.push(T(boxAt(w, h, d * 0.3, 0, 0, 0), 'dark'));
  const n = Math.round(w / (s.pitch ?? 5));
  for (let i = 0; i <= n; i++) p.push(T(boxAt(0.8, h, d, -w / 2 + (i * w) / n, 0, 0), s.fin ?? 'metal'));
  for (let j = 0; j <= Math.round(h / 22); j++) p.push(T(boxAt(w, 2, d * 0.9, 0, -h / 2 + j * 22, 0), 'steel'));
  p.push(T(rboxAt(s.tankW ?? 30, h + 20, d + 18, 6, -w / 2 - (s.tankW ?? 30) / 2, 0, 0), s.tank ?? 'black'));
  p.push(T(rboxAt(s.tankW ?? 30, h + 20, d + 18, 6, w / 2 + (s.tankW ?? 30) / 2, 0, 0), s.tank ?? 'black'));
  return M(p);
};

// Air cleaner box: lower housing, ribbed lid, clips, intake snorkel at the front.
B.airbox = (s) => {
  const p = [];
  const w = s.w, h = s.h, d = s.d;
  p.push(T(rboxAt(w, h * 0.55, d, 14, 0, -h * 0.22, 0), 'mainDark'));
  p.push(T(rboxAt(w + 4, h * 0.45, d + 4, 14, 0, h * 0.27, 0), 'main'));
  for (let i = 0; i < 12; i++) p.push(T(boxAt(w * 0.7, 6, 5, -w * 0.08, h * 0.5 + 2, -d * 0.38 + i * (d * 0.065)), 'mainDark'));
  for (const [x, z] of [[-w / 2 - 3, -d * 0.3], [-w / 2 - 3, d * 0.3], [w / 2 + 3, -d * 0.3], [w / 2 + 3, d * 0.3]]) p.push(T(boxAt(6, 26, 18, x, 4, z), 'black'));
  p.push(T(rboxAt(120, 50, 70, 12, -w * 0.25, -h * 0.1, -d / 2 - 30), 'mainDark'));                   // snorkel
  if (s.outlet) p.push(T(rboxAt(84, 76, 44, 12, s.outlet[0], s.outlet[1], s.outlet[2]), 'mainDark'));      // outlet collar
  return M(p);
};

// Camshaft cover: body, coil wells, perimeter bolts, longitudinal ribs, PCV nipple, oil fill neck.
B.camCover = () => {
  const p = [];
  p.push(T(rboxAt(236, 62, 470, 14, -8, 0, 0), 'main'));
  p.push(T(rboxAt(70, 34, 430, 10, -82, 40, 0), 'main'));                                            // raised intake-side rail
  for (let i = 0; i < 6; i++) p.push(T(boxAt(4, 10, 26, -118, 32, -120 + i * 44), 'mainDark'));       // ECOTEC lettering band
  p.push(T(rboxAt(50, 14, 420, 6, 72, 34, 0), 'mainLight'));                                          // exhaust-side ledge
  for (const x of [-38, 40]) p.push(T(boxAt(5, 6, 400, x, 32, 0), 'mainDark'));                      // coil channel walls
  for (let i = 0; i < 4; i++) p.push(T(at(cylY(22, 6, 24), 0, 32, -140 + i * 96), 'mainDark'));      // coil wells
  for (let i = 0; i < 7; i++) for (const x of [-120, 104]) p.push(T(at(hexY(5, 6), x, 30, -200 + i * 66), 'metal')); // bolts
  p.push(T(at(cylY(22, 26, 24), -100, 52, 210), 'main'));                                            // oil fill neck on the rail
  p.push(T(at(cylY(6, 22, 10), 0, 0, 0).rotateZ(Math.PI / 2).translate(-128, 22, -175), 'dark'));   // PCV fresh-air nipple
  return M(p);
};

// Oil pan: body, flange lip, ribs, drain plug.
B.oilPan = (s) => {
  const p = [];
  p.push(T(rboxAt(s.w, s.h, s.d, 12, 0, 0, 0), 'main'));
  p.push(T(rboxAt(s.w + 14, 8, s.d + 14, 3, 0, s.h / 2 - 4, 0), 'mainDark'));
  for (let i = 0; i < 6; i++) p.push(T(boxAt(4, s.h * 0.7, s.d * 0.9, -s.w / 2 + 30 + i * ((s.w - 60) / 5), -4, 0), 'mainDark'));
  p.push(T(at(hexY(9, 8), 0, -s.h / 2 - 4, s.d / 2 - 60), 'metal'));
  return M(p);
};

// Ground point: bolt with copper ring terminal and a short black cable.
B.ground = () => {
  const p = [];
  p.push(T(new THREE.TorusGeometry(8, 2.4, 6, 16).rotateX(Math.PI / 2), 'copper'));
  p.push(T(boxAt(16, 3, 8, 14, 0, 0), 'copper'));
  p.push(T(at(hexY(6, 6), 0, 4, 0), 'metal'));
  const c = new THREE.CatmullRomCurve3([new THREE.Vector3(22, 0, 0), new THREE.Vector3(40, 6, 10), new THREE.Vector3(56, 18, 16)]);
  p.push(T(new THREE.TubeGeometry(c, 10, 3.5, 6, false), 'black'));
  p.push(...anchorPieces(new THREE.Vector3(56, 18, 16), c.getTangentAt(1), new THREE.Vector3(0, 0, 0), 'G'));
  return M(p);
};

// Inline harness connector: two mated housings with a latch and wire bundles on both sides (along Z).
B.inline = (s) => {
  const p = [];
  const w = s.w ?? 60, h = s.h ?? 36, d = s.d ?? 30;
  p.push(T(rboxAt(w, h, d, 4, 0, 0, -d / 2 - 1), 'black'));
  p.push(T(rboxAt(w + 4, h + 4, d, 4, 0, 0, d / 2 + 1), 'dark'));
  p.push(T(boxAt(w * 0.4, 6, d * 0.8, 0, h / 2 + 4, 0), 'dark'));
  if (s.bolt) p.push(T(at(hexY(6, 8), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, d + 6), 'metal'));
  for (const sgn of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, sgn * d), new THREE.Vector3(0, 0, sgn * (d + 20))]);
    p.push(T(new THREE.TubeGeometry(c, 4, s.bundle ?? 10, 10, false), 'black'));
    p.push(...anchorPieces(new THREE.Vector3(0, 0, sgn * (d + 20)), new THREE.Vector3(0, 0, sgn), new THREE.Vector3(0, 0, sgn * d), sgn < 0 ? 'A' : 'B'));
  }
  return M(p);
};

// Hose or pipe clamps at both ends of a curve.
function clampsFor(curve, r, tone = 'metal') {
  const out = [];
  for (const u of [0.02, 0.98]) {
    const ptt = curve.getPointAt(u), tan = curve.getTangentAt(u);
    const g = new THREE.TorusGeometry(r + 1.6, 1.6, 6, 18);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan));
    g.translate(ptt.x, ptt.y, ptt.z);
    out.push(T(g, tone));
  }
  return out;
}
export { clampsFor };


// ---- Sweeps and turbo internals -------------------------------------------------------
// Tube along points with a radius per point (for volutes whose passage grows), optional end caps.
function sweep(points, radii, radial = 16, caps = true) {
  const n = points.length;
  const tan = points.map((p, i) => points[Math.min(n - 1, i + 1)].clone().sub(points[Math.max(0, i - 1)]).normalize());
  let nor = Math.abs(tan[0].z) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1);
  nor.sub(tan[0].clone().multiplyScalar(nor.dot(tan[0]))).normalize();
  const pos = [];
  const idx = [];
  for (let i = 0; i < n; i++) {
    if (i > 0) { const q = new THREE.Quaternion().setFromUnitVectors(tan[i - 1], tan[i]); nor.applyQuaternion(q).normalize(); }
    const bin = new THREE.Vector3().crossVectors(tan[i], nor).normalize();
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const v = nor.clone().multiplyScalar(Math.cos(a)).addScaledVector(bin, Math.sin(a));
      pos.push(points[i].x + v.x * radii[i], points[i].y + v.y * radii[i], points[i].z + v.z * radii[i]);
    }
  }
  const R = radial + 1;
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < radial; j++) {
    const a = i * R + j, b = (i + 1) * R + j;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  if (caps) for (const [i, flip] of [[0, true], [n - 1, false]]) {
    const c = pos.length / 3;
    pos.push(points[i].x, points[i].y, points[i].z);
    for (let j = 0; j < radial; j++) {
      const a = i * R + j;
      if (flip) idx.push(c, a + 1, a); else idx.push(c, a, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Spiral volute in the XY plane: centerline radius R0->R1, passage radius r0->r1, from angle a0 (deg)
// through `arc` degrees (dir 1 = counterclockwise, -1 = clockwise), at height z.
function volute({ R0, R1, r0, r1, a0, arc, dir = 1, z = 0, steps = 48 }) {
  const pts = [], rad = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = (a0 + dir * arc * t) * D2R;
    const R = R0 + (R1 - R0) * t;
    pts.push(new THREE.Vector3(R * Math.cos(a), R * Math.sin(a), z));
    rad.push(r0 + (r1 - r0) * t);
  }
  return { geo: sweep(pts, rad, 18, true), end: pts[pts.length - 1], start: pts[0] };
}

// Thin blade sheet from a point function P(u, v) (u along the flow, v hub to tip), both faces lit.
function bladeSheet(P, nu = 12, nv = 5, thick = 0.9) {
  const pos = [], idx = [];
  for (const side of [-1, 1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const p = P(i / nu, j / nv, side * thick);
      pos.push(p.x, p.y, p.z);
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = base + i * (nv + 1) + j, b = a + nv + 1;
      if (side > 0) idx.push(a, b, a + 1, b, b + 1, a + 1); else idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const polar = (r, th, z, dt) => new THREE.Vector3(r * Math.cos(th + dt / Math.max(r, 1)), r * Math.sin(th + dt / Math.max(r, 1)), z);

// Compressor wheel (spins): hub plus 6 full blades and 6 splitter blades, air enters at -Z and leaves radially.
B.compressorWheel = (s = {}) => {
  const dir = s.dir ?? -1;
  const p = [];
  p.push(T(latheY([[0, -26], [5, -26], [8, -22], [10, -16], [15, -9], [24, -4], [38, 0], [43, 2], [43, 6], [0, 6]], 28).rotateX(Math.PI / 2), 'metal'));
  p.push(T(at(hexY(6, 6), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -29), 'steel'));
  for (let k = 0; k < 12; k++) {
    const th0 = (k / 12) * Math.PI * 2;
    const u0 = k % 2 ? 0.38 : 0;
    p.push(T(bladeSheet((u, v, dt) => {
      const uu = u0 + (1 - u0) * u;
      const rh = 8 + 34 * uu * uu, zh = -24 + 26 * uu;
      const rs = 29 + 15 * uu * uu, zs = -24 + 22 * uu;
      const th = th0 + dir * (0.9 * (1 - uu) ** 2 * (0.45 + 0.55 * v) - 0.35 * uu ** 3);
      return polar(rh + (rs - rh) * v, th, zh + (zs - zh) * v, dt);
    }, 12, 4), 'metal'));
  }
  return M(p);
};

// Turbine wheel (spins) with the shaft and floating bearings: exhaust enters radially, leaves toward +Z.
B.turbineWheel = (s = {}) => {
  const p = [];
  const dir = s.dir ?? -1;
  p.push(T(latheY([[0, -8], [33, -8], [36, -5], [31, 2], [17, 10], [10, 19], [7, 24], [0, 24]], 28).rotateX(Math.PI / 2), 'steel'));
  for (let k = 0; k < 11; k++) {
    const th0 = (k / 11) * Math.PI * 2;
    p.push(T(bladeSheet((u, v, dt) => {
      const rh = 36 - 27 * u ** 0.8, zh = -4 + 24 * u ** 1.4;
      const rs = 38 - 7 * u * u, zs = 3 + 19 * u;
      const th = th0 - dir * 0.75 * u * u * (0.4 + 0.6 * v);
      return polar(rh + (rs - rh) * v, th, zh + (zs - zh) * v, dt);
    }, 12, 4, 1.1), 'steel'));
  }
  const L = s.shaft ?? 112;
  p.push(T(at(cylY(4, L, 12), 0, 0, 0).rotateX(Math.PI / 2).translate(0, 0, -L / 2 - 6), 'metal'));
  for (const z of [-58, -38]) p.push(T(latheY([[4, -5], [9, -5], [9, 5], [4, 5]], 16).rotateX(Math.PI / 2).translate(0, 0, z), 'brass'));
  p.push(T(latheY([[4, -2], [14, -2], [14, 2], [4, 2]], 16).rotateX(Math.PI / 2).translate(0, 0, -48), 'brass')); // thrust collar
  return M(p);
};

// Compressor housing (still): growing scroll, shroud and inlet bore, diffuser walls, back plate, outlet to the charge pipe.
// The shaft turns counterclockwise seen from the turbine end (+Z), so both scrolls wrap that way.
B.compressorHousing = () => {
  const p = [];
  // The shaft turns clockwise seen from the turbine end, so the scroll grows clockwise and ends on the engine side,
  // where the outlet leaves straight up (as on the car: an aluminum elbow rises off the top of the compressor).
  p.push(T(volute({ R0: 56, R1: 62, r0: 7, r1: 17, a0: 160, arc: 340, dir: -1, z: -2 }).geo, 'main'));
  const out = [new THREE.Vector3(-62, -6, -2), new THREE.Vector3(-62, 30, -2), new THREE.Vector3(-62, 66, -2), new THREE.Vector3(-62, 84, -2)];
  p.push(T(sweep(out, [17, 18, 19, 20], 18, true), 'main'));
  p.push(T(at(cylY(32, 8, 24), -62, 84, -2), 'metal'));                                                  // outlet flange (top face at y 88)
  // shroud and inlet bore (hollow): the inner wall follows the wheel blade tips, flared lip at the front
  p.push(T(latheY([[30, -54], [30, -22], [37, -10], [46, -4], [50, -1], [57, -1], [57, -8], [45, -18], [37, -30], [37, -50], [40, -54], [38, -57], [31, -57], [30, -54]], 36).rotateX(Math.PI / 2), 'mainLight'));
  // diffuser wall between the wheel tip and the scroll
  p.push(T(latheY([[45, -4], [56, -4], [56, -2], [45, -2], [45, -4]], 36).rotateX(Math.PI / 2), 'main'));
  // back plate (seal plate) and V-band clamp to the center housing
  p.push(T(latheY([[7, 6], [66, 6], [66, 12], [7, 12], [7, 6]], 40).rotateX(Math.PI / 2), 'metal'));
  p.push(T(new THREE.TorusGeometry(66, 3, 6, 48).translate(0, 0, 12), 'steel'));
  return M(p);
};

// Turbine and center housing (still): twin scrolls with a divider, inlet flange facing up to the manifold,
// shroud and exducer bore to the outlet flange, wastegate port, flapper and arm, center housing with oil and coolant ports.
B.turbineHousing = () => {
  const p = [];
  // two scrolls (cylinders 1+4 and 2+3) side by side, plus a middle fill so the casting reads as one housing
  for (const z of [-10, 10]) p.push(T(volute({ R0: 62, R1: 56, r0: 13, r1: 4, a0: 95, arc: 330, dir: -1, z }).geo, 'main'));
  p.push(T(volute({ R0: 62, R1: 56, r0: 12, r1: 4, a0: 95, arc: 330, dir: -1, z: 0 }).geo, 'main'));
  p.push(T(latheY([[42, -1.2], [70, -1.2], [70, 1.2], [42, 1.2], [42, -1.2]], 40).rotateX(Math.PI / 2), 'mainDark'));   // scroll divider
  p.push(T(latheY([[20, -16], [58, -16], [58, -13], [20, -13], [20, -16]], 40).rotateX(Math.PI / 2), 'main'));          // back wall
  // inlet: exhaust arrives from the manifold flange on the engine side and enters the scrolls over the top
  const inl = [new THREE.Vector3(-64, 30, 0), new THREE.Vector3(-48, 48, 0), new THREE.Vector3(-26, 58, 0), new THREE.Vector3(-6, 62, 0)];
  p.push(T(sweep(inl, [24, 23, 20, 15], 18, true), 'main'));
  p.push(T(at(cylY(34, 10, 24), 0, 0, 0).rotateZ(Math.PI / 2).translate(-66, 30, 0), 'metal'));          // inlet flange
  p.push(T(boxAt(4, 50, 2.4, -70, 30, 0), 'dark'));                                                         // twin-scroll divider at the flange
  // shroud and exducer bore (hollow), outlet flange with a bore
  p.push(T(latheY([[37.5, 13], [46, 13], [46, 18], [42, 26], [40, 34], [32.5, 34], [32.5, 22], [35, 18], [37.5, 13]], 36).rotateX(Math.PI / 2), 'main'));
  const fl = B.extrude({ outline: [[-42, -48], [54, -48], [54, 40], [-42, 40]], circles: [[0, 0, 33], [42, 26, 10]], depth: 10, bevel: 2 });
  p.push(T(fl.translate(0, 0, 37), 'metal'));
  for (const [x, y] of [[-34, -40], [46, -40], [-34, 32], [24, 34]]) p.push(T(hexY(4.5, 6).rotateX(Math.PI / 2).translate(x, y, 45), 'metal'));
  // wastegate port boss, flapper (closed), hinge shaft and outer arm (the actuator rod hooks to the arm)
  p.push(T(at(cylY(13, 18, 16), 0, 0, 0).rotateX(Math.PI / 2).translate(42, 26, 23), 'main'));
  p.push(T(at(cylY(11, 2.5, 20), 0, 0, 0).rotateX(Math.PI / 2).translate(42, 26, 33.5), 'steel'));
  p.push(T(at(cylY(3, 28, 8), 0, 0, 0).rotateZ(Math.PI / 2).translate(60, 26, 33), 'steel'));
  p.push(T(sweep([new THREE.Vector3(74, 26, 33), new THREE.Vector3(75, 42, 26), new THREE.Vector3(76, 58, 18)], [3, 3, 3], 8, true), 'steel'));
  // heat shield between turbine and center housing, then the center housing
  p.push(T(latheY([[10, -24], [44, -24], [44, -21], [10, -21], [10, -24]], 32).rotateX(Math.PI / 2), 'steel'));
  p.push(T(latheY([[10, -66], [30, -66], [32, -60], [32, -32], [26, -26], [10, -26], [10, -66]], 28).rotateX(Math.PI / 2), 'steel'));
  p.push(T(at(cylY(6, 16, 12), 0, 37, -46), 'brass'));                                                      // oil feed
  p.push(T(at(cylY(10, 14, 12), 0, -37, -46), 'steel'));                                                    // oil drain
  p.push(T(B.disc({ r: 4.5, h: 16, seg: 10, dir: [-0.6, 0.8, 0] }).translate(-24, 24, -46), 'brass'));  // coolant in (from the head)
  p.push(T(at(cylY(4.5, 16, 10), 0, 0, 0).rotateZ(Math.PI / 2).translate(-36, -10, -46), 'brass'));
  return M(p);
};

// Joint pieces, each facing `dir` (placed by build() with `at`).
const facing = (g, dir) => g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), V(dir ?? [0, 0, 1]).normalize()));
B.ring = (s) => facing(new THREE.TorusGeometry(s.R, s.r ?? 1.8, 6, s.seg ?? 28), s.dir);           // hose clamp band or bead
B.disc = (s) => facing(new THREE.CylinderGeometry(s.r, s.r, s.h, s.seg ?? 24).rotateX(Math.PI / 2), s.dir); // spigot, flange, fitting

// ---- Drivetrain -------------------------------------------------------------------------------------------------
// Everything here is built along +Z (the shaft axis) and centered on it. Gears carry their real tooth counts.
const TAU = Math.PI * 2;
// Tooth outline around a circle: n teeth between root radius r0 and tip radius r1 (inward teeth when r1 < r0).
function toothPts(n, r0, r1, phase = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = phase + (i / n) * TAU, s = TAU / n;
    for (const [f, r] of [[0, r0], [0.18, r0], [0.32, r1], [0.68, r1], [0.82, r0]]) pts.push(new THREE.Vector2(r * Math.cos(a + f * s), r * Math.sin(a + f * s)));
  }
  return pts;
}
function circlePts(r, n = 48) { return Array.from({ length: n }, (_, i) => new THREE.Vector2(r * Math.cos((i / n) * TAU), r * Math.sin((i / n) * TAU))); }
function extrudeZ(shape, w) { const g = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -w / 2); return g; }
// External spur gear. s.r = pitch radius, s.teeth, s.w = face width, s.bore, optional s.hub {r, w}.
B.gear = (s) => {
  const m = (2 * s.r) / s.teeth;                       // module
  const shape = new THREE.Shape(toothPts(s.teeth, s.r - 1.25 * m, s.r + m, s.phase ?? 0));
  if (s.bore) shape.holes.push(new THREE.Path(circlePts(s.bore, 24).reverse()));
  const p = [T(extrudeZ(shape, s.w), s.tone ?? 'metal')];
  if (s.hub) p.push(T(B.cyl({ r: s.hub.r, h: s.hub.w, axis: 'z', seg: 24 }), s.tone ?? 'metal'));
  return M(p);
};
// Internal (ring) gear: teeth inward, plain outer rim.
B.ringGear = (s) => {
  const m = (2 * s.r) / s.teeth;
  const shape = new THREE.Shape(circlePts(s.outer ?? s.r + 3 * m, 64));
  shape.holes.push(new THREE.Path(toothPts(s.teeth, s.r + 1.25 * m, s.r - m).reverse()));
  return T(extrudeZ(shape, s.w), s.tone ?? 'metal');
};
// Planet carrier: two plates joined by bridges, with a pin for each pinion. s.orbit, s.n, s.pinR, s.w, s.rIn, s.rOut.
B.carrier = (s) => {
  const p = [];
  for (const z of [-s.w / 2, s.w / 2]) p.push(T(at(new THREE.CylinderGeometry(s.rOut, s.rOut, 4, 32).rotateX(Math.PI / 2), 0, 0, z), s.tone ?? 'steel'));
  for (let i = 0; i < s.n; i++) {
    const a = ((i + 0.5) / s.n) * TAU;
    p.push(T(at(new THREE.BoxGeometry(10, 10, s.w), s.orbit * Math.cos(a), s.orbit * Math.sin(a), 0), s.tone ?? 'steel'));
    const b = (i / s.n) * TAU + (s.pinPhase ?? 0);
    p.push(T(at(new THREE.CylinderGeometry(s.pinR, s.pinR, s.w + 6, 10).rotateX(Math.PI / 2), s.orbit * Math.cos(b), s.orbit * Math.sin(b), 0), 'metal'));
  }
  if (s.hub) p.push(T(B.cyl({ r: s.hub.r, h: s.hub.w, axis: 'z', seg: 20 }).translate(0, 0, s.hub.z ?? 0), s.tone ?? 'steel'));
  return M(p);
};
// Clutch plates: alternating steels (outer tabs) and frictions (inner teeth). phase 0 = steels, 1 = frictions.
B.clutchPlates = (s) => {
  const p = [], n = s.n ?? 4, t = s.t ?? 2.2, gap = s.gap ?? 1.2;
  const pitch = 2 * (t + gap);
  for (let i = 0; i < n; i++) {
    const z = -((n - 1) * pitch) / 2 + i * pitch + (s.phase ? pitch / 2 : 0);
    const ring = new THREE.Shape(circlePts(s.phase ? s.rOut - 4 : s.rOut, 48));
    ring.holes.push(new THREE.Path(circlePts(s.phase ? s.rIn : s.rIn + 4, 48).reverse()));
    p.push(T(extrudeZ(ring, t).translate(0, 0, z), s.phase ? 'copper' : 'metal'));
    for (let k = 0; k < 12; k++) {                                   // spline tabs
      const a = (k / 12) * TAU, r = s.phase ? s.rIn - 1.5 : s.rOut + 1.5;
      p.push(T(at(new THREE.BoxGeometry(3, 5, t), r * Math.cos(a), r * Math.sin(a), z).rotateZ(0), s.phase ? 'copper' : 'metal'));
    }
  }
  return M(p);
};
// Drum or hub: a thin shell of revolution from z0 to z1 at radius r with an optional closed end (web to rIn).
B.drum = (s) => {
  const t = s.t ?? 3, pts = [];
  if (s.web === 'front') pts.push([s.rIn, s.z0], [s.r, s.z0], [s.r, s.z1], [s.r - t, s.z1], [s.r - t, s.z0 + t], [s.rIn, s.z0 + t]);
  else if (s.web === 'rear') pts.push([s.r - t, s.z0], [s.r, s.z0], [s.r, s.z1], [s.rIn, s.z1], [s.rIn, s.z1 - t], [s.r - t, s.z1 - t]);
  else pts.push([s.r - t, s.z0], [s.r, s.z0], [s.r, s.z1], [s.r - t, s.z1]);
  pts.push(pts[0]);
  const g = latheZ(pts, s.seg ?? 40);
  if (s.splines) for (let k = 0; k < s.splines; k++) { const a = (k / s.splines) * TAU; g.userData.x = 0; }
  return T(g, s.tone ?? 'steel');
};
const latheZ = (pts, seg = 32, phiStart = 0, phiLen = TAU) => new THREE.LatheGeometry(pts.map((q) => new THREE.Vector2(q[0], q[1])), seg, phiStart, phiLen).rotateX(Math.PI / 2);
// Sprag (one-way clutch): inner and outer race with tilted sprags between.
B.sprag = (s) => {
  // s.part: 'outer' (outer race only), 'inner' (inner race and the sprags), or both
  const inner = T(latheZ([[s.rIn - 4, -s.w / 2], [s.rIn, -s.w / 2], [s.rIn, s.w / 2], [s.rIn - 4, s.w / 2], [s.rIn - 4, -s.w / 2]], 32), 'metal');
  const outer = T(latheZ([[s.rOut, -s.w / 2], [s.rOut + 4, -s.w / 2], [s.rOut + 4, s.w / 2], [s.rOut, s.w / 2], [s.rOut, -s.w / 2]], 32), 'metal');
  if (s.part === 'outer') return outer;
  const p = s.part === 'inner' ? [inner] : [inner, outer];
  const n = s.n ?? 18, rm = (s.rIn + s.rOut) / 2;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const b = new THREE.BoxGeometry(3, (s.rOut - s.rIn) * 1.05, s.w * 0.8).rotateZ(0.35).translate(0, rm, 0).rotateZ(a);
    p.push(T(b, 'steel'));
  }
  return M(p);
};
// Cutaway shell of revolution: lathe of a closed outline with a wedge removed, and flat cut faces where it was sawn.
// s.pts = closed outline [[r, z]...]; s.cut = [fromDeg, toDeg] removed (0 = down, 90 = +X, 180 = up, 270 = -X).
B.cutLathe = (s) => {
  const [c0, c1] = s.cut ?? [90, 180];
  const start = c1 * D2R, len = TAU - (c1 - c0) * D2R;
  const p = [T(latheZ(s.pts, s.seg ?? 48, start, len), s.tone ?? 'main')];
  const shape = new THREE.Shape(s.pts.map((q) => new THREE.Vector2(q[0], q[1])));
  for (const phi of [c0 * D2R, c1 * D2R]) {
    const g = new THREE.ShapeGeometry(shape);
    // lathe point (r, z) at angle phi sits at (r sin phi, z, r cos phi) before latheZ's rotateX
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(Math.sin(phi), 0, Math.cos(phi)), new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(phi), 0, -Math.sin(phi)));
    g.applyMatrix4(m).rotateX(Math.PI / 2);
    p.push(T(g, s.capTone ?? 'cut'));
  }
  return M(p);
};
// Torque converter half (impeller or turbine): a half torus shell with radial vanes.
B.converterHalf = (s) => {
  const R = s.R, r = s.r, dir = s.side === 'turbine' ? -1 : 1, n = s.vanes ?? 28, p = [], th = s.t ?? 2.5;
  const outer = [], inner = [];
  for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI; outer.push([R - r * Math.cos(a), dir * r * Math.sin(a)]); inner.push([R - (r - th) * Math.cos(a), dir * (r - th) * Math.sin(a)]); }
  const outline = [...outer, ...inner.reverse(), outer[0]];
  p.push(T(latheZ(outline, 40, s.phi0 ?? 0, s.phiLen ?? TAU), s.tone ?? 'steel'));
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const vane = new THREE.BoxGeometry(1.2, 2 * r * 0.78, r * 0.85).translate(0, R, dir * r * 0.45).rotateZ(a);
    p.push(T(vane, s.vaneTone ?? 'metal'));
  }
  return M(p);
};
// Stator: hub, one-way clutch race and angled vanes in the inner part of the torus.
B.stator = (s) => {
  const p = [T(latheZ([[s.rIn, -10], [s.rHub, -10], [s.rHub, 10], [s.rIn, 10], [s.rIn, -10]], 28), 'steel')];
  for (let i = 0; i < (s.n ?? 16); i++) {
    const v = new THREE.BoxGeometry(1.4, s.rOut - s.rHub, 14).rotateY(0.6).translate(0, (s.rOut + s.rHub) / 2, 0).rotateZ((i / (s.n ?? 16)) * TAU);
    p.push(T(v, 'metal'));
  }
  return M(p);
};
// Spiral-bevel style ring gear (differential) facing +Z, and the matching pinion along +Z.
B.bevelRing = (s) => {
  const p = [T(latheZ([[s.rIn, 0], [s.r + 4, 0], [s.r + 4, s.w * 0.4], [s.r - s.w * 0.5, s.w], [s.rIn, s.w], [s.rIn, 0]], 48), s.tone ?? 'metal')];
  for (let i = 0; i < s.teeth; i++) {
    const a = (i / s.teeth) * TAU;
    const tooth = new THREE.BoxGeometry(2.2, s.w * 0.9, s.w * 0.55).rotateX(-0.75).translate(0, s.r - s.w * 0.3, s.w * 0.72).rotateZ(a + 0.25 * 0);
    tooth.rotateZ(0);
    p.push(T(tooth, s.tone ?? 'metal'));
  }
  return M(p);
};
B.bevelPinion = (s) => {
  const p = [T(latheZ([[0, 0], [s.r, 0], [s.r * 0.55, s.len], [0, s.len], [0, 0]], 24), s.tone ?? 'metal')];
  for (let i = 0; i < s.teeth; i++) {
    const a = (i / s.teeth) * TAU;
    p.push(T(new THREE.BoxGeometry(2, s.r * 0.35, s.len * 0.95).rotateX(Math.atan2(s.r * 0.45, s.len)).translate(0, s.r * 0.78, s.len / 2).rotateZ(a), s.tone ?? 'metal'));
  }
  if (s.shaft) p.push(T(B.cyl({ r: s.shaft.r, h: s.shaft.len, axis: 'z', seg: 16 }).translate(0, 0, -s.shaft.len / 2), 'steel'));
  return M(p);
};
// Universal joint: two yokes and the cross. Yoke ears on +Z side at angle 0, mating yoke at 90 degrees.
B.ujoint = (s) => {
  const r = s.r ?? 22, p = [];
  for (const [z, ang] of [[-1, 0], [1, Math.PI / 2]]) {
    for (const sgn of [-1, 1]) p.push(T(at(new THREE.BoxGeometry(8, 14, r * 1.1), sgn * r * 0.9, 0, z * r * 0.35).rotateZ(ang), 'steel'));
    p.push(T(B.cyl({ r: r * 0.95, h: 8, axis: 'z', seg: 20 }).translate(0, 0, z * r * 0.95), 'steel'));
  }
  p.push(T(B.cyl({ r: 5, h: r * 2, axis: 'x', seg: 10 }), 'metal'), T(B.cyl({ r: 5, h: r * 2, axis: 'y', seg: 10 }), 'metal'));
  return M(p);
};
// Rubber boot with convolutions between r0 at z0 and r1 at z1.
B.boot = (s) => {
  const pts = [], n = s.folds ?? 6;
  for (let i = 0; i <= n * 4; i++) { const t = i / (n * 4); const r = s.r0 + (s.r1 - s.r0) * t + (i % 4 === 2 ? 5 : 0); pts.push([r, s.z0 + (s.z1 - s.z0) * t]); }
  return T(latheZ(pts, 24), 'rubber');
};

// Composite: list of {shape, at, rot}.
B.group = (s, tone) => mergeGeometries(s.items.map((it) => build(it, it.tone ?? tone)));

export function build(shape, tone) {
  const fn = B[shape.type];
  if (!fn) throw new Error(`Unknown shape type ${shape.type}`);
  const own = shape.tone ?? tone;
  const g = fn(shape, own);
  if (!g.attributes.color) T(g, own ?? 'main');
  if (shape.at || shape.rot) place(g, shape.at, shape.rot);
  return clean(g);
}

export const builders = B;
