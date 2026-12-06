// Orientation cube in the corner of the view. It turns with the camera; tap a face to look at the engine from that side.
// CSS 3D, so the labels stay sharp. Model axes: +X passenger, +Y up, +Z rear (front of the car is -Z).
import * as THREE from 'three';

const FACES = [
  // [view name, label, CSS transform that turns a face toward the model direction it names]
  ['front', 'Front', 'rotateY(180deg)'],
  ['rear', 'Rear', ''],
  ['right', 'Right', 'rotateY(90deg)'],
  ['left', 'Left', 'rotateY(-90deg)'],
  ['top', 'Top', 'rotateX(90deg)'],
  ['bottom', 'Bottom', 'rotateX(-90deg) rotateZ(180deg)'],
];

export function createViewCube(ctx, host) {
  const wrap = document.createElement('div');
  wrap.id = 'view-cube';
  wrap.setAttribute('aria-label', 'View cube: tap a side to look from there');
  const cube = document.createElement('div');
  cube.className = 'vc-cube';
  wrap.append(cube);
  for (const [name, label, rot] of FACES) {
    const f = document.createElement('button');
    f.className = `vc-face vc-${name}`;
    f.textContent = label;
    f.title = `${label} view`;
    f.dataset.rot = rot;
    f.addEventListener('click', (e) => { e.stopPropagation(); ctx.setView(name, ctx.controls.target.clone()); });
    cube.append(f);
  }
  host.append(wrap);

  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  const S = [1, -1, 1, 1];
  let half = 0;
  ctx.onTick(() => {
    const size = wrap.clientWidth * 0.62;
    if (Math.abs(size / 2 - half) > 0.5) {
      half = size / 2;
      cube.style.width = cube.style.height = `${size}px`;
      for (const f of cube.children) f.style.transform = `${f.dataset.rot} translateZ(${half}px)`;
    }
    q.copy(ctx.camera.quaternion).invert();
    m.makeRotationFromQuaternion(q);
    const e = m.elements, o = new Array(16);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) o[j * 4 + i] = S[i] * S[j] * e[j * 4 + i];
    cube.style.transform = `matrix3d(${o.map((v) => v.toFixed(5)).join(',')})`;
  });
  return wrap;
}
