import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

// Engine center used as the orbit target (mm, model coordinates).
export const ENGINE_CENTER = new THREE.Vector3(0, 160, 200);

export function createScene(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0xfbfbfc, 1);
  renderer.localClippingEnabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const labels = new CSS2DRenderer();
  labels.domElement.style.position = 'absolute';
  labels.domElement.style.inset = '0';
  labels.domElement.style.pointerEvents = 'none';
  host.appendChild(labels.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 10, 20000);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8dde3, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(900, 1600, -1200);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.6);
  fill.position.set(-1400, 600, 900);
  scene.add(fill);

  // Ground grid for orientation (100 mm cells), below the oil pan.
  const grid = new THREE.GridHelper(3000, 30, 0xe3e6ea, 0xeef0f3);
  grid.position.set(0, -260, 200);
  scene.add(grid);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.screenSpacePanning = true;
  controls.minDistance = 150;
  controls.maxDistance = 6000;
  controls.target.copy(ENGINE_CENTER);

  const views = {
    // Camera offsets from the target. Model: +X passenger, +Y up, +Z rear.
    iso: new THREE.Vector3(1250, 900, -1350),
    top: new THREE.Vector3(0, 2300, 1),
    bottom: new THREE.Vector3(0, -2300, 1),
    front: new THREE.Vector3(0, 250, -2200),
    rear: new THREE.Vector3(0, 450, 2200),
    left: new THREE.Vector3(-2200, 300, 0),
    right: new THREE.Vector3(2200, 300, 0),
    trans: new THREE.Vector3(700, 300, 380),      // transmission cutaway, seen from the open (top passenger) side
    driveline: new THREE.Vector3(1500, 900, 900),
  };
  const viewTargets = { trans: new THREE.Vector3(0, 0, 760), driveline: new THREE.Vector3(0, 40, 1500) };
  // How much of the model each view should fit (radius in mm around its target). The camera backs off until a
  // sphere this size fits the narrower side of the screen, so a tall phone screen starts as far out as it needs.
  const VIEW_R = { trans: 380, driveline: 1150 };
  const DEFAULT_R = 780;
  function fitDistance(r) {
    const v = (camera.fov * Math.PI) / 360;
    const h = Math.atan(Math.tan(v) * camera.aspect);
    return r / Math.sin(Math.min(v, h));
  }

  let tween = null;
  function setView(name, target = ENGINE_CENTER, instant = false) {
    const off = (views[name] ?? views.iso).clone().normalize().multiplyScalar(fitDistance(VIEW_R[name] ?? DEFAULT_R));
    if (viewTargets[name]) target = viewTargets[name];
    const toPos = target.clone().add(off);
    const toUp = name === 'top' || name === 'bottom' ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0);
    if (instant) {
      camera.position.copy(toPos); controls.target.copy(target); camera.up.copy(toUp); camera.lookAt(target);
      controls.update();
      return;
    }
    tween = {
      t: 0, fromPos: camera.position.clone(), toPos, fromTarget: controls.target.clone(), toTarget: target.clone(),
      fromUp: camera.up.clone(), toUp,
    };
  }
  function focusOn(point, distance = 700) {
    const dir = camera.position.clone().sub(controls.target).normalize();
    tween = {
      t: 0, fromPos: camera.position.clone(), toPos: point.clone().addScaledVector(dir, distance),
      fromTarget: controls.target.clone(), toTarget: point.clone(), fromUp: camera.up.clone(), toUp: camera.up.clone(),
    };
  }

  // Back the camera off (or in) along its current direction until a sphere of radius r around the target fits.
  function fitRadius(r) {
    const dir = camera.position.clone().sub(controls.target).normalize();
    tween = {
      t: 0, fromPos: camera.position.clone(), toPos: controls.target.clone().addScaledVector(dir, fitDistance(r)),
      fromTarget: controls.target.clone(), toTarget: controls.target.clone(), fromUp: camera.up.clone(), toUp: camera.up.clone(),
    };
  }

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    labels.setSize(w, h);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host);
  resize();
  setView('iso', ENGINE_CENTER, true);

  const tickers = new Set();
  const timer = new THREE.Timer();
  let frames = 0, fpsT = 0, fps = 0;
  function loop() {
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.1);
    if (tween) {
      tween.t = Math.min(1, tween.t + dt / 0.6);
      const e = tween.t < 0.5 ? 2 * tween.t * tween.t : 1 - (-2 * tween.t + 2) ** 2 / 2;
      camera.position.lerpVectors(tween.fromPos, tween.toPos, e);
      controls.target.lerpVectors(tween.fromTarget, tween.toTarget, e);
      camera.up.lerpVectors(tween.fromUp, tween.toUp, e).normalize();
      if (tween.t >= 1) tween = null;
    }
    controls.update();
    grid.visible = camera.position.y > grid.position.y;   // looking from underneath, the floor grid would be in the way
    for (const f of tickers) f(dt);
    renderer.render(scene, camera);
    labels.render(scene, camera);
    frames++; fpsT += dt;
    if (fpsT > 1) { fps = frames / fpsT; frames = 0; fpsT = 0; }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  return {
    renderer, scene, camera, controls, labels, setView, focusOn, fitRadius, fitDistance,
    onTick: (f) => tickers.add(f), offTick: (f) => tickers.delete(f),
    getFps: () => fps,
  };
}
