import * as THREE from 'three';
import { build, setMainColor } from './shapes.js';
import { SYSTEM_BY_ID } from '../data/systems.js';

const D2R = Math.PI / 180;
const HIGHLIGHT = new THREE.Color('#2563eb');

// Small procedural textures (grayscale, multiplied with the vertex colors).
const TEX = {};
function texture(name, repeat) {
  if (!TEX[name]) {
    const c = document.createElement('canvas');
    const g = c.getContext('2d');
    if (name === 'loom') {
      // Corrugated split-loom conduit: light and dark rings along the tube.
      c.width = 16; c.height = 4;
      for (let x = 0; x < 16; x++) { const v = 150 + 105 * Math.max(0, Math.sin((x / 16) * Math.PI * 2)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 1, 4); }
    }
    TEX[name] = c;
  }
  const tex = new THREE.CanvasTexture(TEX[name]);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(...(repeat ?? [1, 1]));
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function eulerQuat(rot) {
  return new THREE.Quaternion().setFromEuler(new THREE.Euler((rot?.[0] ?? 0) * D2R, (rot?.[1] ?? 0) * D2R, (rot?.[2] ?? 0) * D2R, 'XYZ'));
}

export function instanceMatrix(inst) {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(...(inst.pos ?? [0, 0, 0])),
    eulerQuat(inst.rot),
    new THREE.Vector3(1, 1, 1),
  );
}

export class PartsView {
  constructor(ctx, parts) {
    this.ctx = ctx;
    this.root = new THREE.Group();
    this.root.name = 'engine';
    ctx.scene.add(this.root);
    this.entries = new Map();
    this.pickables = [];
    this.selected = null;
    this.dimmed = null; // Set of ids kept bright when dimming others
    this.xray = false;
    this.clipPlanes = [];
    this.hiddenSystems = new Set();
    this.hiddenParts = new Set();
    this.geomCache = new Map();
    for (const p of parts) this.add(p);
  }

  geometryFor(p) {
    const key = p.shapeKey ?? null;
    if (key && this.geomCache.has(key)) return this.geomCache.get(key);
    const g = build(p.shape);
    g.computeBoundingSphere();
    if (key) this.geomCache.set(key, g);
    return g;
  }

  add(p) {
    const sys = SYSTEM_BY_ID[p.system];
    setMainColor(p.color ?? sys?.color ?? '#999999');
    const color = new THREE.Color(0xffffff);
    const ghost = !!p.ghost;
    const mat = new THREE.MeshStandardMaterial({
      color, vertexColors: true, map: p.texture ? texture(p.texture, p.texRepeat) : null,
      roughness: p.roughness ?? 0.58, metalness: p.metalness ?? 0.12,
      transparent: ghost || p.opacity != null, opacity: ghost ? (p.opacity ?? 0.14) : (p.opacity ?? 1),
      depthWrite: !ghost, side: p.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
    });
    const geom = this.geometryFor(p);
    let mesh;
    if (p.instances) {
      mesh = new THREE.InstancedMesh(geom, mat, p.instances.length);
      p.instances.forEach((inst, i) => mesh.setMatrixAt(i, instanceMatrix(inst)));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    } else {
      mesh = new THREE.Mesh(geom, mat);
    }
    mesh.userData.partId = p.id;
    const obj = new THREE.Group();
    obj.name = p.id;
    obj.add(mesh);
    const basePos = new THREE.Vector3(...(p.pos ?? [0, 0, 0]));
    const baseQuat = eulerQuat(p.rot);
    obj.position.copy(basePos);
    obj.quaternion.copy(baseQuat);
    this.root.add(obj);
    const e = {
      part: p, obj, mesh, mat, baseColor: color.clone(), basePos, baseQuat,
      baseOpacity: mat.opacity, ghost,
      explodeOffset: new THREE.Vector3(), animPos: new THREE.Vector3(), animQuat: new THREE.Quaternion(),
    };
    // Optional spinning piece (pulley, turbo wheel): its own mesh that turns about the part's local Z axis
    // while the housing stays still. It keeps its own material so x-ray fades only the housing.
    if (p.spinShape) {
      setMainColor(p.color ?? sys?.color ?? '#999999');
      const sg = build(p.spinShape);
      e.spinMat = mat.clone();
      e.spinMesh = new THREE.Mesh(sg, e.spinMat);
      e.spinMesh.userData.partId = p.id;
      e.spinner = new THREE.Group();
      e.spinner.add(e.spinMesh);
      obj.add(e.spinner);
      if (!ghost && p.selectable !== false) this.pickables.push(e.spinMesh);
    }
    // Cutaway quadrant fixed in the world (it does not turn with a spinning part): clips away everything above
    // p.cutQuadrant.y and to the passenger side of p.cutQuadrant.x, matching the sawn-open cases.
    if (p.cutQuadrant) {
      const q = p.cutQuadrant;
      e.quadPlanes = [new THREE.Plane(new THREE.Vector3(-1, 0, 0), q.x ?? 0), new THREE.Plane(new THREE.Vector3(0, -1, 0), q.y ?? 0)];
      for (const m of [mat, e.spinMat].filter(Boolean)) { m.clippingPlanes = e.quadPlanes; m.clipIntersection = true; m.side = THREE.DoubleSide; }
    }
    this.entries.set(p.id, e);
    if (!ghost && p.selectable !== false) this.pickables.push(mesh);
  }

  get(id) { return this.entries.get(id); }

  // Compose final transform: base + explode + animation.
  compose(e) {
    e.obj.position.copy(e.basePos).add(e.explodeOffset).add(e.animPos);
    e.obj.quaternion.copy(e.baseQuat).multiply(e.animQuat);
  }
  composeAll() { for (const e of this.entries.values()) this.compose(e); }

  worldCenter(id) {
    const e = this.entries.get(id);
    if (!e) return null;
    const box = new THREE.Box3().setFromObject(e.obj);
    return box.getCenter(new THREE.Vector3());
  }

  pick(raycaster) {
    const visible = this.pickables.filter((m) => this.isShown(m.userData.partId));
    const hits = raycaster.intersectObjects(visible, false);
    for (const h of hits) {
      const id = h.object.userData.partId;
      const e = this.entries.get(id);
      // Skip see-through structure in x-ray mode so inner parts are clickable.
      if (this.xray && e.part.xray && h.object !== e.spinMesh) continue;
      if (this.clipPlanes.length && !this.clipPlanes.every((pl) => pl.distanceToPoint(h.point) >= 0)) continue;
      if (!this.clipPlanes.length && e.quadPlanes && e.quadPlanes.every((pl) => pl.distanceToPoint(h.point) < 0)) continue;
      return { id, point: h.point };
    }
    return null;
  }

  isShown(id) {
    const e = this.entries.get(id);
    if (!e) return false;
    return !this.hiddenSystems.has(e.part.system) && !this.hiddenParts.has(id);
  }

  applyVisibility() {
    for (const [id, e] of this.entries) e.obj.visible = this.isShown(id);
  }

  setSystemHidden(sys, hidden) {
    if (hidden) this.hiddenSystems.add(sys); else this.hiddenSystems.delete(sys);
    this.applyVisibility();
  }

  isolate(sys) {
    this.hiddenSystems.clear();
    for (const e of this.entries.values()) {
      if (e.part.system !== sys && e.part.system !== 'context') this.hiddenSystems.add(e.part.system);
    }
    this.applyVisibility();
  }

  showAll() { this.hiddenSystems.clear(); this.hiddenParts.clear(); this.applyVisibility(); }

  setXray(on) { this.xray = on; this.refreshMaterials(); }

  setClipping(planes) {
    this.clipPlanes = planes;
    for (const e of this.entries.values()) {
      if (e.ghost) continue;
      for (const m of [e.mat, e.spinMat].filter(Boolean)) {
        const quad = !planes.length && e.quadPlanes;
        m.clippingPlanes = planes.length ? planes : quad ? e.quadPlanes : null;
        m.clipIntersection = !!quad;
        m.clipShadows = false;
        m.side = planes.length || quad ? THREE.DoubleSide : (e.part.doubleSide ? THREE.DoubleSide : THREE.FrontSide);
        m.needsUpdate = true;
      }
    }
  }

  select(id) { this.selected = id; this.refreshMaterials(); }

  // Faint highlight under the mouse (does not change selection).
  hover(id) {
    if (id === this.hovered) return;
    const prev = this.entries.get(this.hovered);
    if (prev && this.hovered !== this.selected) for (const m of [prev.mat, prev.spinMat].filter(Boolean)) { m.emissive.set(0x000000); m.emissiveIntensity = 0; }
    this.hovered = id;
    const e = this.entries.get(id);
    if (e && id !== this.selected) for (const m of [e.mat, e.spinMat].filter(Boolean)) { m.emissive.set(0x2563eb); m.emissiveIntensity = 0.22; }
  }

  // Keep only `ids` bright; everything else fades. Pass null to clear.
  focus(ids) { this.dimmed = ids ? new Set(ids) : null; this.refreshMaterials(); }

  refreshMaterials() {
    for (const [id, e] of this.entries) {
      const layers = [[e.mat, e.mesh, true]];
      if (e.spinMat) layers.push([e.spinMat, e.spinMesh, false]);
      for (const [m, mesh, xrayable] of layers) {
        const xr = this.xray && e.part.xray && xrayable;
        let opacity = e.baseOpacity;
        let transparent = e.ghost || e.baseOpacity < 1;
        let depthWrite = !e.ghost;
        if (xr) { opacity = 0.1; transparent = true; depthWrite = false; }
        if (this.dimmed && !this.dimmed.has(id) && !e.ghost) { opacity = Math.min(opacity, 0.14); transparent = true; depthWrite = false; }
        // Parts kept bright while others fade are drawn last, so the faded parts in front do not tint them.
        const keep = this.dimmed && this.dimmed.has(id) && !e.ghost;
        if (keep && !xr) { transparent = true; depthWrite = true; }
        mesh.renderOrder = keep ? 10 : 0;
        m.opacity = opacity;
        m.transparent = transparent;
        m.depthWrite = depthWrite;
        m.emissive.set(id === this.selected ? HIGHLIGHT : 0x000000);
        m.emissiveIntensity = id === this.selected ? 0.3 : 0;
        m.needsUpdate = true;
      }
    }
  }

  setTint(id, color) {
    const e = this.entries.get(id);
    if (!e) return;
    e.mat.color.set(color ?? e.baseColor);
  }
}
