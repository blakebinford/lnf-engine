// Explore mode: systems panel (left) and part info panel (right).
import { h, clear } from './dom.js';
import { SYSTEMS, SYSTEM_BY_ID } from '../data/systems.js';
import DTC from '../data/generated/dtc.json';

export const GROUP_NAMES = {
  pistons: 'Pistons', connecting_rods: 'Connecting rods', ignition_coils: 'Ignition coils', spark_plugs: 'Spark plugs',
  injectors: 'Fuel injectors', knock_sensors: 'Knock sensors', grounds: 'Ground points',
};

const append = (el, ...kids) => el.append(...kids.flat().filter((k) => k != null && k !== false));

export function confidenceTag(conf) {
  return h('span', { class: `tag ${conf}` }, conf);
}

export function renderSystems(el, app) {
  clear(el);
  const counts = {};
  for (const p of app.parts) counts[p.system] = (counts[p.system] ?? 0) + 1;
  el.append(
    h('div', { class: 'section' },
      h('h2', {}, 'Systems'),
      ...SYSTEMS.map((s) => {
        const hidden = app.view.hiddenSystems.has(s.id);
        return h('div', { class: `sys-row${hidden ? ' off' : ''}` },
          h('span', { class: 'swatch', style: { background: s.color } }),
          h('span', { class: 'name', title: `${counts[s.id] ?? 0} parts`, onclick: () => app.toggleSystem(s.id) }, s.name),
          h('button', { class: `chip${hidden ? '' : ' on'}`, onclick: () => app.toggleSystem(s.id) }, hidden ? 'Show' : 'Hide'),
          h('button', { class: 'chip', onclick: () => app.isolateSystem(s.id) }, 'Isolate'));
      }),
      h('div', { style: { marginTop: '12px', display: 'flex', gap: '8px' } },
        h('button', { class: 'btn', onclick: () => app.showAllSystems() }, 'Show all'))),
    h('div', { class: 'section' },
      h('h2', {}, 'How to use'),
      app.mobile?.isOn() ? h('ul', { class: 'bul small' },
        h('li', {}, 'One finger turns the engine, pinch to zoom, two fingers move it.'),
        h('li', {}, 'Tap a part to learn about it. Double-tap to zoom to it; everything else turns see-through until you tap empty space.'),
        h('li', {}, 'Tap a side of the cube in the corner to look from that side.'),
        h('li', {}, "Swipe down on the tabs, or tap the button at the top left of the view, for each mode's panel."),
        h('li', {}, 'Run and Explode are the round buttons at the bottom right. Gear, Speed, X-ray and Section are under Controls.'),
        h('li', {}, 'Front of the car is the timing-chain end. Driver side is the intake side.'))
      : h('ul', { class: 'bul small' },
        h('li', {}, 'Drag to orbit, right-drag to pan, scroll to zoom.'),
        h('li', {}, 'Point at a part to see its name. Click it to learn about it. Double-click to zoom to it; everything else turns see-through until you click empty space.'),
        h('li', {}, 'Click a side of the cube in the corner to look from that side; it turns with the engine.'),
        h('li', {}, 'Hide a side panel with the Hide button at its top, or press [ and ]. Bring it back with the tab on the edge of the view.'),
        h('li', {}, 'Turn on X-ray to see inside see-through parts like the block, head and turbo housings.'),
        h('li', {}, 'Explode, X-ray, Section, Run and the Gear selector are in the bottom bar.'),
        h('li', {}, 'Front of the car is the timing-chain end. Driver side is the intake side.'))),
  );
}

function partLink(app, id) {
  const p = app.partById(id);
  const label = p ? p.name : (GROUP_NAMES[id] ?? id);
  return h('li', {}, h('button', { class: 'linkbtn', onclick: () => app.select(id, { focus: true }) }, label));
}

export function renderInfo(el, app, id) {
  clear(el);
  if (!id) {
    el.append(h('div', { class: 'section' },
      h('h2', {}, 'Part details'),
      h('p', {}, 'Click any part of the engine to see what it is, what feeds it and what it feeds, how it fails, and its part number.'),
      h('p', { class: 'muted small' }, `${app.parts.filter((p) => !p.ghost).length} parts modeled. Gray see-through shapes are car body context.`)));
    return;
  }
  const p = app.partById(id);
  if (!p) return;
  const sys = SYSTEM_BY_ID[p.system];
  const from = p.feeds?.from ?? [];
  const to = p.feeds?.to ?? [];
  const members = p.group ? app.parts.filter((q) => q.group === p.group) : [];
  append(el,
    h('div', { class: 'section' },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' } },
        h('span', { class: 'swatch', style: { background: sys?.color, width: '10px', height: '10px', borderRadius: '2px', display: 'inline-block' } }),
        h('span', { class: 'muted small' }, sys?.name ?? p.system)),
      h('h3', {}, p.name),
      h('div', { style: { margin: '6px 0 16px', display: 'flex', gap: '6px', alignItems: 'center' } }, confidenceTag(p.confidence), h('span', { class: 'muted small' }, 'position')),
      h('p', {}, p.desc),
      members.length > 1 ? h('div', { class: 'small muted', style: { margin: '-4px 0 8px' } }, 'Others in this set: ',
        ...members.filter((m) => m.id !== p.id).map((m, i) => [i ? ', ' : '', h('button', { class: 'linkbtn', onclick: () => app.select(m.id) }, m.name.replace(/.* (\d)$/, '$1').replace(/^.*\((front|rear)\)$/, '$1'))])) : null,
      h('div', { style: { display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' } },
        h('button', { class: 'btn', onclick: () => { app.focusPart(p.id); renderInfo(el, app, id); } }, 'Zoom to'),
        app.view.dimmed ? h('button', { class: 'btn ghost', onclick: () => { app.view.focus(null); renderInfo(el, app, id); } }, 'Show everything') : null,
        h('button', { class: 'btn ghost', onclick: () => app.hidePart(p.id) }, 'Hide'),
        app.wiringGroupFor(p.id) ? h('button', { class: 'btn', onclick: () => app.showWiringFor(p.id) }, 'Show wiring') : null)),
    (from.length || to.length) ? h('div', { class: 'section' },
      from.length ? [h('h4', {}, 'Fed by'), h('ul', { class: 'plain' }, ...from.map((x) => partLink(app, x)))] : null,
      to.length ? [h('h4', {}, 'Feeds'), h('ul', { class: 'plain' }, ...to.map((x) => partLink(app, x)))] : null) : null,
    p.symptoms?.length ? h('div', { class: 'section' }, h('h4', {}, 'Common failure symptoms'), h('ul', { class: 'bul' }, ...p.symptoms.map((s) => h('li', {}, s)))) : null,
    p.codes?.length ? h('div', { class: 'section' }, h('h4', {}, 'Related trouble codes'),
      h('ul', { class: 'plain small' }, ...p.codes.map((c) => h('li', {}, h('span', { class: 'mono', style: { marginRight: '8px' } }, c), DTC.codes[c]?.d ?? '')))) : null,
    h('div', { class: 'section' },
      h('h4', {}, 'Typical replacement part'),
      h('p', { class: 'small' }, p.pn || 'Not found'),
      h('h4', {}, 'Where the position comes from'),
      h('p', { class: 'small' }, p.source),
      h('p', { class: 'muted small' }, 'Source keys are listed in SOURCES.md. "Estimated" means the position itself is inferred; all sizes are approximate.')),
  );
}
