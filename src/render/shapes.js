// Procedural geometry builders. Every shape in src/data is a plain object that
// one of these functions turns into a BufferGeometry in part-local millimeters.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ENGINE, CYL_Z, PIN_PHASE } from '../data/engine.js';

const D2R = Math.PI / 180;
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);

function clean(g) {
  let out = g.index ? g.toNonIndexed() : g;
  out.clearGroups();
  for (const k of Object.keys(out.attributes)) {
    if (!['position', 'normal', 'uv'].includes(k)) out.deleteAttribute(k);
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
B.tube = (s) => {
  const pts = s.pts.map(V);
  const curve = new THREE.CatmullRomCurve3(pts, !!s.closed, 'centripetal', s.tension ?? 0.5);
  const n = s.segs ?? Math.max(12, Math.round(curve.getLength() / 12));
  return new THREE.TubeGeometry(curve, n, s.r, s.rseg ?? 10, !!s.closed);
};
// Polyline tube with gentle corner rounding (for pipes that should run straight).
B.pipe = (s) => {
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
  return new THREE.TubeGeometry(path, n, s.r, s.rseg ?? 12, false);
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
  const g = mergeGeometries(parts.map(clean));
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
      const both = mergeGeometries([clean(web), clean(cwMask)]);
      both.rotateZ(phase);
      both.translate(0, 0, CYL_Z[i] + dz);
      g.push(both);
    }
  }
  return mergeGeometries(g.map(clean));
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
  return mergeGeometries([body, ...rings, pin].map(clean));
};

// Connecting rod: local origin at the small-end center; big end at -rodLength on Y. Eye axes along Z.
B.conrod = () => {
  const L = ENGINE.rodLength;
  const small = B.cyl({ r: 15, h: 20, axis: 'z' });
  const big = place(B.cyl({ r: 33, h: 22, axis: 'z' }), [0, -L, 0]);
  const beam = place(new THREE.BoxGeometry(18, L - 40, 14), [0, -L / 2, 0]);
  const cap = place(new THREE.BoxGeometry(80, 12, 22), [0, -L - 22, 0]);
  return mergeGeometries([small, big, beam, cap].map(clean));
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
  return mergeGeometries(g.map(clean));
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
  return mergeGeometries([arm, roller].map(clean));
};

// Coil-on-plug ignition coil: tall body with a connector head and a boot below.
B.coil = () => {
  const head = place(new THREE.BoxGeometry(46, 40, 40), [0, 30, 0]);
  const conn = place(new THREE.BoxGeometry(16, 18, 24), [-30, 34, 0]);
  const body = place(B.cyl({ r: 13, h: 100, seg: 16 }), [0, -40, 0]);
  const boot = place(B.cyl({ r: 9, h: 50, seg: 12 }), [0, -115, 0]);
  return mergeGeometries([head, conn, body, boot].map(clean));
};

B.sparkplug = () => mergeGeometries([
  B.cyl({ r: 5, h: 28, seg: 12 }),
  place(B.cyl({ r: 8, h: 14, seg: 6 }), [0, -18, 0]),
  place(B.cyl({ r: 6, h: 20, seg: 12 }), [0, -34, 0]),
].map(clean));

// Composite: list of {shape, at, rot}.
B.group = (s) => mergeGeometries(s.items.map((it) => build(it)));

export function build(shape) {
  const fn = B[shape.type];
  if (!fn) throw new Error(`Unknown shape type ${shape.type}`);
  const g = fn(shape);
  if (shape.at || shape.rot) place(g, shape.at, shape.rot);
  return clean(g);
}

export const builders = B;
