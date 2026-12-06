// 3D wires: every circuit drawn as its own wire, routed along the engine harness branches.
// Pins, colors and circuit numbers come from src/data/generated/wiring.json (factory tables and schematics).
// The harness paths themselves are approximate (SM routing views); see SOURCES.md.
import * as THREE from 'three';
import { WIRE_COLORS } from '../data/systems.js';

// ---- Harness graph
function buildGraph(routes) {
  const verts = [];
  const adj = [];
  const find = (p) => {
    for (let i = 0; i < verts.length; i++) if (verts[i].distanceTo(p) < 2) return i;
    verts.push(p.clone()); adj.push([]); return verts.length - 1;
  };
  for (const pts of Object.values(routes)) {
    let prev = -1;
    // Densify long segments so stubs attach close to where the component is.
    const dense = [];
    for (let i = 0; i < pts.length; i++) {
      const a = new THREE.Vector3(...pts[i]);
      if (i > 0) {
        const b = new THREE.Vector3(...pts[i - 1]);
        const n = Math.floor(a.distanceTo(b) / 60);
        for (let k = 1; k < n; k++) dense.push(b.clone().lerp(a, k / n));
      }
      dense.push(a);
    }
    for (const p of dense) {
      const v = find(p);
      if (prev >= 0 && prev !== v) { adj[prev].push(v); adj[v].push(prev); }
      prev = v;
    }
  }
  return { verts, adj };
}

function nearest(g, p) {
  let best = 0, bd = Infinity;
  g.verts.forEach((v, i) => { const d = v.distanceToSquared(p); if (d < bd) { bd = d; best = i; } });
  return best;
}

function shortest(g, a, b) {
  if (a === b) return [a];
  const dist = new Array(g.verts.length).fill(Infinity);
  const prev = new Array(g.verts.length).fill(-1);
  const done = new Array(g.verts.length).fill(false);
  dist[a] = 0;
  for (;;) {
    let u = -1, best = Infinity;
    for (let i = 0; i < dist.length; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
    if (u < 0 || u === b) break;
    done[u] = true;
    for (const v of g.adj[u]) {
      const d = dist[u] + g.verts[u].distanceTo(g.verts[v]);
      if (d < dist[v]) { dist[v] = d; prev[v] = u; }
    }
  }
  if (dist[b] === Infinity) return [a, b];
  const path = [];
  for (let v = b; v >= 0; v = prev[v]) path.unshift(v);
  return path;
}

// ---- Wire textures: base color with GM tracer stripe; dashed for unverified.
const texCache = new Map();
function wireTexture(color, dashed) {
  const key = `${color}|${dashed}`;
  if (texCache.has(key)) return texCache.get(key);
  const [base, stripe] = String(color).split('/');
  const c = document.createElement('canvas');
  c.width = 64; c.height = 16;
  const g = c.getContext('2d');
  g.fillStyle = WIRE_COLORS[base] ?? WIRE_COLORS.NA;
  g.fillRect(0, 0, 64, 16);
  if (stripe && WIRE_COLORS[stripe]) {
    g.fillStyle = WIRE_COLORS[stripe];
    g.fillRect(0, 2, 64, 4);
    g.fillRect(0, 10, 64, 4);
  }
  if (dashed) g.clearRect(36, 0, 28, 16);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

function hash(s) { let x = 2166136261; for (const ch of s) { x ^= ch.charCodeAt(0); x = Math.imul(x, 16777619); } return (x >>> 0) / 4294967296; }

export class Wires3D {
  constructor(app) {
    this.app = app;
    this.data = app.wiring;
    this.group = new THREE.Group();
    this.group.name = 'wires';
    this.group.visible = false;
    app.ctx.scene.add(this.group);
    this.graph = buildGraph(this.data.routes);
    this.meshes = new Map();  // circuitId -> [mesh]
    this.pickables = [];
    this.markers = new THREE.Group();
    this.group.add(this.markers);
    this.built = false;
  }

  nodePos(id) {
    const n = this.data.nodes[id];
    return n?.pos ? new THREE.Vector3(...n.pos) : null;
  }

  route(aId, bId) {
    const a = this.nodePos(aId), b = this.nodePos(bId);
    if (!a || !b) return [];
    if (a.distanceTo(b) < 1) return [a, b];
    const va = nearest(this.graph, a), vb = nearest(this.graph, b);
    const viaGraph = shortest(this.graph, va, vb).map((i) => this.graph.verts[i]);
    let len = a.distanceTo(viaGraph[0]) + b.distanceTo(viaGraph[viaGraph.length - 1]);
    for (let i = 1; i < viaGraph.length; i++) len += viaGraph[i].distanceTo(viaGraph[i - 1]);
    // Inside the fuse block or between very close points, go direct.
    if (a.distanceTo(b) < 90 || len > a.distanceTo(b) * 4 && a.distanceTo(b) < 250) return [a, b];
    return [a, ...viaGraph, b];
  }

  build() {
    if (this.built) return;
    this.built = true;
    for (const c of this.data.circuits) {
      const list = [];
      const h = hash(c.id);
      const ang = h * Math.PI * 2;
      const rad = 5 + (hash(c.id + 'r') * 9);
      c.segments.forEach((s, si) => {
        let pts = this.route(s.a, s.b);
        if (pts.length < 2) return;
        // Offset the middle of the run so parallel wires show as a bundle.
        const total = pts.reduce((acc, p, i) => acc + (i ? p.distanceTo(pts[i - 1]) : 0), 0);
        let run = 0;
        const up = new THREE.Vector3(0, 1, 0);
        pts = pts.map((p, i) => {
          if (i) run += p.distanceTo(pts[i - 1]);
          if (i === 0 || i === pts.length - 1) return p.clone();
          const t = run / total;
          const ramp = Math.min(1, t / 0.08, (1 - t) / 0.08);
          const dir = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[i - 1]).normalize();
          const side = new THREE.Vector3().crossVectors(dir, Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).normalize();
          const up2 = new THREE.Vector3().crossVectors(side, dir).normalize();
          return p.clone().addScaledVector(side, Math.cos(ang) * rad * ramp).addScaledVector(up2, Math.sin(ang) * rad * ramp);
        });
        const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.2);
        const len = curve.getLength();
        const geo = new THREE.TubeGeometry(curve, Math.max(8, Math.round(len / 14)), 2.1, 6, false);
        const tex = wireTexture(s.color, s.unverified).clone();
        tex.needsUpdate = true;
        tex.repeat.set(Math.max(1, len / 30), 1);
        const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.05, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.userData = { circuitId: c.id, segment: si };
        this.group.add(mesh);
        list.push(mesh);
        this.pickables.push(mesh);
      });
      this.meshes.set(c.id, list);
    }
    // Node markers: splices (dots), inline connectors (blocks), grounds.
    for (const [id, n] of Object.entries(this.data.nodes)) {
      if (!n.pos) continue;
      let geo = null;
      if (n.kind === 'splice') geo = new THREE.SphereGeometry(7, 12, 8);
      else if (n.kind === 'ground') geo = new THREE.CylinderGeometry(9, 9, 5, 12);
      if (!geo) continue;
      const mat = new THREE.MeshBasicMaterial({ color: n.unverified ? '#b45309' : '#0f1720' });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...n.pos);
      m.userData = { nodeId: id };
      this.markers.add(m);
    }
  }

  show(on) { if (on) this.build(); this.group.visible = on; }

  // Emphasize a set of circuits; others fade. selectedId gets a glow.
  highlight(circuitIds, selectedId) {
    const set = circuitIds ? new Set(circuitIds) : null;
    for (const [id, list] of this.meshes) {
      const on = !set || set.has(id);
      for (const m of list) {
        m.material.opacity = on ? 1 : 0.12;
        m.material.alphaTest = on ? 0.5 : 0;
        m.material.depthWrite = on;
        m.material.emissive.set(id === selectedId ? '#2563eb' : '#000000');
        m.material.emissiveIntensity = id === selectedId ? 0.7 : 0;
        m.scale.setScalar(1);
        m.renderOrder = id === selectedId ? 5 : on ? 4 : 1;
        m.material.depthTest = id !== selectedId;
        m.material.needsUpdate = true;
      }
    }
  }

  pick(ray) {
    if (!this.group.visible) return null;
    const hits = ray.intersectObjects(this.pickables.filter((m) => m.material.opacity > 0.5), false);
    return hits[0]?.object.userData.circuitId ?? null;
  }

  centerOf(circuitIds) {
    const box = new THREE.Box3();
    for (const id of circuitIds) for (const m of this.meshes.get(id) ?? []) box.expandByObject(m);
    return box.isEmpty() ? null : box.getCenter(new THREE.Vector3());
  }
}
