import './styles.css';
import * as THREE from 'three';
import { createScene, ENGINE_CENTER } from './render/scene.js';
import { PartsView } from './render/partsView.js';
import { applyExplode, stageLabel } from './render/explode.js';
import { Running, sliderToRpm } from './render/running.js';
import { PARTS } from './data/parts.js';
import { renderSystems, renderInfo } from './ui/explore.js';
import { setupSearch } from './ui/search.js';
import { toast } from './ui/dom.js';
import { createFlowMode } from './ui/flowMode.js';
import { createWiringMode } from './ui/wiringMode.js';
import { createDiagnoseMode } from './ui/diagnoseMode.js';
import { createQuizMode } from './ui/quizMode.js';
import { createViewCube } from './ui/viewCube.js';
import { setupMobile } from './ui/mobile.js';
import WIRING from './data/generated/wiring.json';
import { SYSTEMS } from './data/systems.js';

const SYSTEM_NAMES = Object.fromEntries(SYSTEMS.map((s) => [s.id, s.name]));

const host = document.getElementById('canvas-host');
const left = document.getElementById('left');
const right = document.getElementById('right');
const ctx = createScene(host);
const view = new PartsView(ctx, PARTS);
for (const p of PARTS) if (p.defaultHidden) view.hiddenParts.add(p.id);
view.applyVisibility();

const partIndex = new Map(PARTS.map((p) => [p.id, p]));
const groupFirst = new Map();
for (const p of PARTS) if (p.group && !groupFirst.has(p.group)) groupFirst.set(p.group, p.id);

const app = {
  ctx, view, parts: PARTS, wiring: WIRING, mode: 'explore', selected: null, modes: {},
  explodeT: 0,
  partById(id) { return partIndex.get(id) ?? partIndex.get(groupFirst.get(id)); },
  resolve(id) { return partIndex.has(id) ? id : groupFirst.get(id) ?? null; },
  select(id, opts = {}) {
    const rid = id ? this.resolve(id) : null;
    this.selected = rid;
    view.select(rid);
    if (rid && opts.reveal) {
      const p = partIndex.get(rid);
      if (view.hiddenSystems.has(p.system)) { view.setSystemHidden(p.system, false); this.refreshLeft(); }
      view.hiddenParts.delete(rid); view.applyVisibility();
    }
    if (rid && opts.focus) this.focusPart(rid);
    else if (this.mode === 'explore') view.focus(null);
    this.current().onSelect?.(rid, opts);
  },
  focusPart(id) {
    const e = view.get(this.resolve(id));
    if (!e) return;
    // In Explore, fade everything else so a part buried inside the engine is visible.
    if (this.mode === 'explore') view.focus([e.part.id]);
    const box = new THREE.Box3().setFromObject(e.obj);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    ctx.focusOn(sphere.center, Math.max(380, sphere.radius * 4.2));
  },
  hidePart(id) { view.hiddenParts.add(id); view.applyVisibility(); this.select(null); toast('Hidden. Use "Show all" in Systems to bring it back.'); },
  toggleSystem(sys) { view.setSystemHidden(sys, !view.hiddenSystems.has(sys)); this.refreshLeft(); },
  isolateSystem(sys) { view.isolate(sys); this.refreshLeft(); },
  showAllSystems() { view.showAll(); for (const p of PARTS) if (p.defaultHidden) view.hiddenParts.add(p.id); view.applyVisibility(); this.refreshLeft(); },
  wiringGroupFor(partId) { return WIRING.groups.find((g) => g.partId === partId || (g.id === 'ecm_power' && partId === 'ecm'))?.id ?? null; },
  showWiringFor(partId) { this.setMode('wiring'); this.modes.wiring.showGroup?.(this.wiringGroupFor(partId)); },
  current() { return this.modes[this.mode]; },
  refreshLeft() { this.current().renderLeft?.(left); },
  refreshRight() { this.current().renderRight?.(right); },
  setMode(mode) {
    if (mode === this.mode && this.current().entered) return;
    this.current().exit?.();
    this.current().entered = false;
    this.mode = mode;
    this.setBanner(null);
    document.querySelectorAll('#modes button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    this.onModeChange?.(mode);
    this.current().enter?.();
    this.current().entered = true;
    // Header labels name the mode; the panel bodies carry their own section headings.
    const titles = { explore: ['Explore', 'Details'], flow: ['Flow', 'Details'], wiring: ['Wiring', 'Schematic'], diagnose: ['Diagnose', 'Details'], quiz: ['Quiz', 'Details'] }[mode] ?? ['', ''];
    document.getElementById('left-title').textContent = titles[0];
    document.getElementById('right-title').textContent = titles[1];
    this.refreshLeft();
    this.refreshRight();
  },
  // Compact bar over the view on phones (flow step, quiz question). Pass null to remove.
  setBanner(node) {
    const b = document.getElementById('mode-banner');
    b.replaceChildren(...(node ? [node] : []));
    b.hidden = !node;
  },
  // Back to the start: whole engine in the 3D view, nothing selected, hidden, exploded, cut or running.
  resetAll() {
    this.select(null);
    view.focus(null);
    this.showAllSystems();
    this.setExplode(0);
    xray.checked = false; view.setXray(false);
    secAxis.value = 'off'; updateSection();
    running.reset(); runBtn.textContent = 'Run'; runBtn.classList.remove('primary');
    gearSel.value = '1'; running.setGear('1');
    ctx.setView('iso');
    this.refreshLeft(); this.refreshRight();
  },
  setExplode(t) {
    this.explodeT = t;
    applyExplode(view, t);
    document.getElementById('explode').value = String(Math.round(t * 100));
    document.getElementById('explode-val').textContent = `${Math.round(t * 100)}%`;
    document.getElementById('explode').title = stageLabel(t);
  },
};

// ---- Explore mode
app.modes.explore = {
  renderLeft: (el) => renderSystems(el, app),
  renderRight: (el) => renderInfo(el, app, app.selected),
  onSelect: () => renderInfo(right, app, app.selected),
  enter() { view.focus(null); },
};
app.modes.flow = createFlowMode(app);
app.modes.wiring = createWiringMode(app);
app.modes.diagnose = createDiagnoseMode(app);
app.modes.quiz = createQuizMode(app);

// ---- Picking
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let down = null;
let lastTap = null;
ctx.renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse', n: e.isPrimary ? 1 : 2 }; });
function pickAt(e) {
  const r = ctx.renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, ctx.camera);
  const mode = app.current();
  if (mode.pick) { const hit = mode.pick(ray); if (hit !== undefined) return hit; }
  return view.pick(ray)?.id ?? null;
}
ctx.renderer.domElement.addEventListener('pointerup', (e) => {
  if (!down || !e.isPrimary || Math.hypot(e.clientX - down.x, e.clientY - down.y) > (down.touch ? 12 : 5) || e.button !== 0) return;
  const id = pickAt(e);
  // Double tap on a touch screen zooms to the part, like a double click.
  const now = performance.now();
  if (down.touch && lastTap && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
    lastTap = null;
    if (id && partIndex.has(id)) { app.focusPart(id); return; }
  }
  lastTap = { t: now, x: e.clientX, y: e.clientY };
  const mode = app.current();
  if (mode.onPick) mode.onPick(id);
  else app.select(id);
  app.onPicked?.(id);
});
// ---- Hover labels: name of whatever is under the mouse.
const tip = document.getElementById('hover-tip');
let hoverQueued = null;
ctx.renderer.domElement.addEventListener('pointermove', (e) => {
  if (e.buttons || e.pointerType === 'touch') { tip.hidden = true; return; }
  hoverQueued = e;
});
ctx.renderer.domElement.addEventListener('pointerleave', () => { hoverQueued = null; tip.hidden = true; view.hover(null); });
ctx.onTick(() => {
  if (!hoverQueued) return;
  const e = hoverQueued;
  hoverQueued = null;
  const id = pickAt(e);
  const r = ctx.renderer.domElement.getBoundingClientRect();
  let text = null, sys = null;
  if (id && id.startsWith('circuit:')) {
    const c = WIRING.circuits.find((x) => x.id === id.slice(8));
    text = c?.name; sys = c ? `circuit ${c.segments[0]?.circuit ?? ''} ${c.segments[0]?.color ?? ''}` : null;
    view.hover(null);
  } else if (id) {
    const p = app.partById(id);
    text = p?.name; sys = p ? (SYSTEM_NAMES[p.system] ?? '') : null;
    view.hover(id);
  } else view.hover(null);
  if (!text) { tip.hidden = true; return; }
  tip.innerHTML = '';
  tip.append(text);
  if (sys) { const s = document.createElement('span'); s.className = 'sys'; s.textContent = sys; tip.append(s); }
  tip.style.left = `${e.clientX - r.left}px`;
  tip.style.top = `${e.clientY - r.top}px`;
  tip.hidden = false;
});
ctx.renderer.domElement.addEventListener('dblclick', (e) => {
  const id = pickAt(e);
  if (id && partIndex.has(id)) app.focusPart(id);
});

// ---- Mode tabs, views
document.querySelectorAll('#modes button').forEach((b) => b.addEventListener('click', () => app.setMode(b.dataset.mode)));
document.querySelectorAll('#views button').forEach((b) => {
  b.addEventListener('click', () => (b.dataset.view === 'reset' ? app.resetAll() : ctx.setView(b.dataset.view)));
});
createViewCube(ctx, document.getElementById('viewport'));
document.getElementById('axis-legend').textContent = 'Front of car = timing-chain end.  Driver side = intake side.';

// ---- Explode
document.getElementById('explode').addEventListener('input', (e) => app.setExplode(Number(e.target.value) / 100));

// ---- X-ray and section
const xray = document.getElementById('xray');
xray.addEventListener('change', () => view.setXray(xray.checked));
const secAxis = document.getElementById('section-axis');
const secVal = document.getElementById('section');
function updateSection() {
  const ax = secAxis.value;
  secVal.disabled = ax === 'off';
  if (ax === 'off') { view.setClipping([]); return; }
  const t = Number(secVal.value) / 100;
  let plane;
  if (ax === 'x') plane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), -300 + 600 * t);      // keep x <= c (cut away the passenger side)
  else if (ax === 'z') plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -(-100 + 600 * t)); // keep z >= c (cut away the front)
  else plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), -150 + 700 * t);                   // keep y <= c (cut away the top)
  view.setClipping([plane]);
}
secAxis.addEventListener('change', () => {
  if (secAxis.value === 'x') { secVal.value = 50; ctx.setView('right'); }
  if (secAxis.value === 'z') { secVal.value = 45; ctx.setView('front'); }
  if (secAxis.value === 'y') { secVal.value = 55; ctx.setView('top'); }
  updateSection();
});
secVal.addEventListener('input', updateSection);

// ---- Running
const running = new Running(app);
app.running = running;
const runBtn = document.getElementById('run-toggle');
const speed = document.getElementById('run-speed');
const rpmLbl = document.getElementById('run-rpm');
speed.value = 42;
function updateRpm() {
  running.rpm = sliderToRpm(Number(speed.value));
  rpmLbl.textContent = `${running.rpm < 10 ? running.rpm.toFixed(1) : Math.round(running.rpm)} rpm`;
}
updateRpm();
speed.addEventListener('input', updateRpm);
runBtn.addEventListener('click', () => {
  running.setRunning(!running.running);
  runBtn.textContent = running.running ? 'Pause' : 'Run';
  runBtn.classList.toggle('primary', running.running);
});
document.getElementById('run-step').addEventListener('click', () => running.step(10));
const gearSel = document.getElementById('run-gear');
gearSel.addEventListener('change', () => running.setGear(gearSel.value));

// ---- LiDAR scan overlay (left out of the web build, which does not carry the scan)
if (import.meta.env.MODE === 'web') document.getElementById('scan-ctl').remove();
else import('./render/scan.js').then((m) => m.setupScanOverlay(app, document.getElementById('scan-toggle')));

setupSearch(app);
setupMobile(app);
app.setMode('explore');

// ---- Collapsible side panels (buttons on the viewport edges, [ ] and \\ keys).
const appEl = document.getElementById('app');
const readPanels = () => { try { return JSON.parse(localStorage.getItem('lnf-panels') ?? '{}'); } catch { return {}; } };
const savePanels = () => { try { localStorage.setItem('lnf-panels', JSON.stringify({ left: appEl.classList.contains('left-collapsed'), right: appEl.classList.contains('right-collapsed') })); } catch { /* storage unavailable */ } };
function setPanel(side, collapsed) {
  tip.hidden = true;
  appEl.classList.toggle(`${side}-collapsed`, collapsed);
  const both = appEl.classList.contains('left-collapsed') && appEl.classList.contains('right-collapsed');
  document.getElementById('toggle-both').textContent = both ? 'Show panels' : 'Hide panels';
  savePanels();
}
const togglePanel = (side) => setPanel(side, !appEl.classList.contains(`${side}-collapsed`));
document.getElementById('toggle-left').addEventListener('click', () => togglePanel('left'));
document.getElementById('hide-left').addEventListener('click', () => { if (!app.mobile.isOn()) setPanel('left', true); });
document.getElementById('hide-right').addEventListener('click', () => { if (!app.mobile.isOn()) setPanel('right', true); });
document.getElementById('toggle-right').addEventListener('click', () => togglePanel('right'));
document.getElementById('toggle-both').addEventListener('click', () => {
  const both = appEl.classList.contains('left-collapsed') && appEl.classList.contains('right-collapsed');
  setPanel('left', !both); setPanel('right', !both);
});
{ const s = readPanels(); setPanel('left', !!s.left); setPanel('right', !!s.right); }
if (app.mobile.isOn()) { appEl.classList.remove('left-collapsed', 'right-collapsed'); }

// Keyboard: Escape clears selection; [ ] \ toggle panels.
window.addEventListener('keydown', (e) => {
  const typing = ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName);
  if (e.key === 'Escape' && !typing) app.select(null);
  if (typing || app.mobile.isOn()) return;
  if (e.key === '[') togglePanel('left');
  if (e.key === ']') togglePanel('right');
  if (e.key === '\\') document.getElementById('toggle-both').click();
});

window.__app = { ctx, view, app, THREE, ENGINE_CENTER };
window.__ready = true;
document.getElementById('loading').classList.add('done');
setTimeout(() => document.getElementById('loading').remove(), 400);
