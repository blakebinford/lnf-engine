// LiDAR scan overlay (our car's engine bay, Scaniverse export, meters).
// Scan axes (research/scan.md): -X = front of car, -Z = passenger side, +Y = up.
// Model axes: +X = passenger, +Y = up, +Z = rear, millimeters. So: rotate -90 deg about Y, scale 1000,
// then translate so the scanned coil row and cam cover top line up with the model's.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import scanUrl from '../assets/redline-scan-lite.glb?url';

// Registered on the engine itself: the four coil connectors (side to side, front to back and a 2.8 degree twist)
// and the flat top of the cam cover (height). Everything mounted to the body is then fitted to the scan.
export const SCAN_TRANSFORM = { rotY: -85.7, scale: 1000, offset: [-119, 230, 20] };

export function setupScanOverlay(app, checkbox) {
  let root = null;
  let loading = false;
  const panel = document.createElement('div');
  panel.id = 'scan-panel';
  panel.hidden = true;
  panel.innerHTML = `
    <div class="sp-head"><span>LiDAR scan of our car</span></div>
    <label class="lbl small">Opacity <input id="scan-opacity" type="range" min="10" max="100" value="85"></label>
    <div class="small muted" style="margin:6px 0 4px">Nudge alignment (mm)</div>
    <div class="nudge">
      <button data-ax="0" data-d="-10">X-</button><button data-ax="0" data-d="10">X+</button>
      <button data-ax="1" data-d="-10">Y-</button><button data-ax="1" data-d="10">Y+</button>
      <button data-ax="2" data-d="-10">Z-</button><button data-ax="2" data-d="10">Z+</button>
    </div>
    <div class="small muted" id="scan-off" style="margin-top:6px"></div>
    <p class="small muted" style="margin:8px 0 0">Real-world scale. Edges of the scan are distorted; trust the top of the engine.</p>`;
  document.getElementById('viewport').append(panel);
  const offset = [...SCAN_TRANSFORM.offset];
  const showOff = () => { panel.querySelector('#scan-off').textContent = `Offset ${offset.join(', ')}`; };
  panel.querySelectorAll('.nudge button').forEach((b) => b.addEventListener('click', () => {
    offset[Number(b.dataset.ax)] += Number(b.dataset.d);
    if (root) root.position.set(...offset);
    showOff();
  }));
  panel.querySelector('#scan-opacity').addEventListener('input', (e) => {
    if (!root) return;
    root.traverse((o) => { if (o.isMesh) { o.material.opacity = Number(e.target.value) / 100; o.material.transparent = o.material.opacity < 1; } });
  });

  function load() {
    loading = true;
    checkbox.disabled = true;
    new GLTFLoader().load(scanUrl, (gltf) => {
      root = gltf.scene;
      root.traverse((o) => {
        if (o.isMesh) {
          o.material = new THREE.MeshBasicMaterial({ map: o.material.map, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
          o.userData.scan = true;
        }
      });
      root.rotation.y = THREE.MathUtils.degToRad(SCAN_TRANSFORM.rotY);
      root.scale.setScalar(SCAN_TRANSFORM.scale);
      root.position.set(...offset);
      root.renderOrder = -1;
      app.ctx.scene.add(root);
      loading = false;
      checkbox.disabled = false;
      showOff();
    }, undefined, (err) => {
      loading = false;
      checkbox.disabled = false;
      checkbox.checked = false;
      console.error('scan load failed', err);
    });
  }

  checkbox.addEventListener('change', () => {
    panel.hidden = !checkbox.checked;
    if (checkbox.checked && !root && !loading) load();
    if (root) root.visible = checkbox.checked;
  });
  app.scan = { get root() { return root; }, offset };
}
