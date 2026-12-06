// Flow mode: pick a system, watch arrows run along its path, and walk it part by part.
import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { h, clear } from './dom.js';
import { FLOWS } from '../data/flows.js';
import { FlowArrows } from '../render/flowArrows.js';
import { renderInfo } from './explore.js';

export function createFlowMode(app) {
  const arrows = new FlowArrows(app.ctx);
  const labelDiv = document.createElement('div');
  labelDiv.className = 'lbl3d flow';
  const label = new CSS2DObject(labelDiv);
  label.visible = false;
  app.ctx.scene.add(label);
  let flow = null;
  let steps = [];   // flattened [{pathName, step, end: Vector3}]
  let idx = 0;
  let follow = true;

  function load(id) {
    flow = FLOWS.find((f) => f.id === id);
    steps = [];
    const paths = [];
    for (const p of flow.paths) {
      const pts = [];
      for (const s of p.steps) {
        for (const q of s.pts) pts.push(new THREE.Vector3(...q));
        steps.push({ pathName: p.name, step: s, end: new THREE.Vector3(...s.pts[s.pts.length - 1]) });
      }
      paths.push({ points: dedupe(pts), color: flow.color });
    }
    arrows.show(paths);
    const ids = new Set(steps.map((s) => s.step.part));
    for (const s of steps) { const p = app.partById(s.step.part); if (p?.group) app.parts.filter((q) => q.group === p.group).forEach((q) => ids.add(q.id)); }
    app.view.focus([...ids].map((x) => app.resolve(x)));
    goto(0);
  }

  function dedupe(pts) {
    return pts.filter((p, i) => i === 0 || p.distanceTo(pts[i - 1]) > 1);
  }

  function goto(i) {
    if (!steps.length) return;
    idx = Math.max(0, Math.min(steps.length - 1, i));
    const s = steps[idx];
    app.select(s.step.part);
    labelDiv.textContent = `${idx + 1}. ${app.partById(s.step.part)?.name ?? s.step.part}`;
    label.position.copy(s.end);
    label.visible = true;
    if (follow) app.ctx.focusOn(s.end, 950);
    renderLeft(document.getElementById('left'));
    renderRight(document.getElementById('right'));
    renderBanner();
  }

  // Phone banner: the current step with previous and next, so the flow can be walked without opening a panel.
  function renderBanner() {
    const s = steps[idx];
    app.setBanner(h('div', { class: 'mb-flow' },
      h('button', { class: 'mb-arrow', 'aria-label': 'Previous part', disabled: idx === 0, onclick: () => goto(idx - 1) }, '\u2039'),
      h('button', { class: 'mb-main', onclick: () => app.mobile?.open.details('peek') },
        h('span', { class: 'mb-kicker mono' }, `${flow.name.toUpperCase()}  ${idx + 1} / ${steps.length}`),
        h('span', { class: 'mb-title' }, app.partById(s.step.part)?.name ?? s.step.part),
        h('span', { class: 'mb-text' }, s.step.text)),
      h('button', { class: 'mb-arrow', 'aria-label': 'Next part', disabled: idx >= steps.length - 1, onclick: () => goto(idx + 1) }, '\u203a')));
  }

  function renderLeft(el) {
    clear(el);
    el.append(
      h('div', { class: 'section' },
        h('h2', {}, 'Flow tracing'),
        h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' } },
          ...FLOWS.map((f) => h('button', { class: `chip${flow?.id === f.id ? ' on' : ''}`, onclick: () => load(f.id) }, f.name))),
        flow ? h('p', { class: 'small' }, flow.intro) : h('p', {}, 'Pick a system.'),
        flow ? h('div', { style: { display: 'flex', gap: '8px', margin: '12px 0 4px' } },
          h('button', { class: 'btn', onclick: () => goto(idx - 1), disabled: idx === 0 }, 'Previous'),
          h('button', { class: 'btn primary', onclick: () => goto(idx + 1), disabled: idx >= steps.length - 1 }, 'Next part'),
          h('label', { class: 'lbl small', style: { marginLeft: 'auto' } },
            h('input', { type: 'checkbox', checked: follow, onchange: (e) => { follow = e.target.checked; } }), 'Follow')) : null),
      flow ? h('div', { class: 'section' },
        ...flow.paths.map((p) => [
          h('div', { class: 'group-title' }, p.name),
          h('ol', { class: 'list-steps' }, ...p.steps.map((s) => {
            const gi = steps.findIndex((x) => x.step === s);
            return h('li', { class: gi === idx ? 'cur' : '', style: { cursor: 'pointer' }, onclick: () => goto(gi) }, app.partById(s.part)?.name ?? s.part);
          })),
        ])) : null,
    );
  }

  function renderRight(el) {
    if (!flow || !steps.length) { clear(el); return; }
    const s = steps[idx];
    renderInfo(el, app, app.resolve(s.step.part));
    el.prepend(h('div', { class: 'section note info', style: { marginBottom: '24px' } },
      h('div', { class: 'mono', style: { marginBottom: '4px' } }, `${flow.name.toUpperCase()}  ${idx + 1} / ${steps.length}  ${s.pathName}`), s.step.text));
  }

  return {
    renderLeft, renderRight,
    enter() { if (!flow) load('air'); else load(flow.id); },
    exit() { arrows.clear(); label.visible = false; app.view.focus(null); app.setBanner(null); },
    onPick(id) {
      if (!id) return;
      const gi = steps.findIndex((s) => app.resolve(s.step.part) === app.resolve(id));
      if (gi >= 0) goto(gi);
      else { app.select(id); renderInfo(document.getElementById('right'), app, id); }
    },
    load, goto,
  };
}
