// Animated arrows moving along flow paths.
import * as THREE from 'three';

export class FlowArrows {
  constructor(ctx) {
    this.ctx = ctx;
    this.group = new THREE.Group();
    this.group.name = 'flow-arrows';
    ctx.scene.add(this.group);
    this.items = [];
    this.t = 0;
    this.speed = 140; // mm per second
    ctx.onTick((dt) => this.tick(dt));
  }

  clear() {
    for (const it of this.items) { it.mesh.geometry.dispose(); it.mesh.material.dispose(); it.line?.geometry.dispose(); it.line?.material.dispose(); }
    this.group.clear();
    this.items = [];
  }

  // paths: [{ points: [Vector3...], color }]
  show(paths) {
    this.clear();
    for (const p of paths) {
      if (p.points.length < 2) continue;
      const curve = new THREE.CatmullRomCurve3(p.points, false, 'centripetal', 0.5);
      const len = curve.getLength();
      const n = Math.max(4, Math.min(140, Math.round(len / 70)));
      const geo = new THREE.ConeGeometry(9, 26, 10);
      geo.rotateX(Math.PI / 2); // point along +Z
      const mat = new THREE.MeshBasicMaterial({ color: p.color, depthTest: false, transparent: true, opacity: 0.95 });
      const mesh = new THREE.InstancedMesh(geo, mat, n);
      mesh.renderOrder = 10;
      mesh.frustumCulled = false;
      const lineGeo = new THREE.TubeGeometry(curve, Math.round(len / 15), 2.2, 6, false);
      const line = new THREE.Mesh(lineGeo, new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.35, depthTest: false }));
      line.renderOrder = 9;
      this.group.add(line, mesh);
      this.items.push({ curve, len, n, mesh, line });
    }
    this.tick(0);
  }

  tick(dt) {
    if (!this.items.length) return;
    this.t += dt * this.speed;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), tan = new THREE.Vector3();
    const fwd = new THREE.Vector3(0, 0, 1), one = new THREE.Vector3(1, 1, 1);
    for (const it of this.items) {
      for (let i = 0; i < it.n; i++) {
        const u = (((this.t / it.len) + i / it.n) % 1 + 1) % 1;
        it.curve.getPointAt(u, pos);
        it.curve.getTangentAt(u, tan);
        q.setFromUnitVectors(fwd, tan.normalize());
        m.compose(pos, q, one);
        it.mesh.setMatrixAt(i, m);
      }
      it.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
