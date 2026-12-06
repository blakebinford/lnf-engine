// Diagnose mode: highlights the three 5-volt reference circuits and walks the P0652 test sequence with
// test points marked on the engine.
import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { h, clear } from './dom.js';
import { CASE, STEPS, TEST_POINTS, C0561, TSBS } from '../data/diagnosis.js';
import DTC from '../data/generated/dtc.json';

const REF_COLORS = { '5V1': '#0ea5e9', '5V2': '#e11d48', '5V3': '#16a34a' };

export function createDiagnoseMode(app) {
  const W = app.wiring;
  const markers = new THREE.Group();
  markers.visible = false;
  app.ctx.scene.add(markers);
  let step = 0;
  let showRefs = { '5V1': true, '5V2': true, '5V3': true };

  function posOf(tp) {
    if (tp.node && W.nodes[tp.node]?.pos) return new THREE.Vector3(...W.nodes[tp.node].pos);
    if (tp.part) return app.view.worldCenter(tp.part);
    return null;
  }

  function placeMarkers() {
    markers.clear();
    const s = STEPS[step];
    (s.points ?? []).forEach((key, i) => {
      const tp = TEST_POINTS[key];
      const p = posOf(tp);
      if (!p) return;
      const div = document.createElement('div');
      div.className = 'lbl3d tp';
      div.textContent = `${i + 1}  ${tp.label}`;
      const obj = new CSS2DObject(div);
      obj.position.copy(p).add(new THREE.Vector3(0, 28 + i * 22, 0));
      markers.add(obj);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(9, 14, 10), new THREE.MeshBasicMaterial({ color: '#0f1720', depthTest: false }));
      dot.renderOrder = 12;
      dot.position.copy(p);
      markers.add(dot);
    });
  }

  function refCircuits() {
    return W.circuits.filter((c) => c.ref && showRefs[c.ref]);
  }

  function apply(focus) {
    const wires = app.wires;
    wires.show(true);
    const list = refCircuits();
    const ids = list.map((c) => c.id);
    wires.highlight(ids, null);
    for (const c of list) for (const m of wires.meshes.get(c.id) ?? []) {
      m.material.emissive.set(REF_COLORS[c.ref]);
      m.material.emissiveIntensity = c.ref === '5V2' ? 0.75 : 0.45;
    }
    app.view.focus(['hpfp_connector', 'cmp_sensor_intake', 'cmp_sensor_exhaust', 'accelerator_pedal', 'engine_harness', 'ecm', 'hpfp', 'X100']);
    app.view.select('hpfp_connector');
    placeMarkers();
    markers.visible = true;
    if (focus) {
      const pts = (STEPS[step].points ?? []).map((k) => posOf(TEST_POINTS[k])).filter(Boolean);
      if (pts.length) {
        const box = new THREE.Box3().setFromPoints(pts);
        const c = box.getCenter(new THREE.Vector3());
        app.ctx.focusOn(c, Math.max(900, box.getSize(new THREE.Vector3()).length() * 1.6));
      }
    }
  }

  function goto(i) {
    step = Math.max(0, Math.min(STEPS.length - 1, i));
    apply(true);
    renderLeft(document.getElementById('left'));
  }

  function renderLeft(el) {
    clear(el);
    const s = STEPS[step];
    el.append(
      h('div', { class: 'section' },
        h('h2', {}, 'Diagnose'),
        h('h3', { style: { fontSize: '17px' } }, CASE.title),
        h('p', { class: 'small' }, CASE.symptom),
        h('div', { style: { display: 'flex', gap: '10px', flexWrap: 'wrap', margin: '4px 0 12px' } },
          ...Object.entries(REF_COLORS).map(([r, col]) => h('label', { class: 'lbl small' },
            h('input', { type: 'checkbox', checked: showRefs[r], onchange: (e) => { showRefs[r] = e.target.checked; apply(false); } }),
            h('span', { class: 'swatch', style: { background: col, display: 'inline-block' } }), `Ref ${r.slice(2)}`)))),
      h('div', { class: 'section' },
        h('h4', { style: { marginTop: 0 } }, `Step ${step + 1} of ${STEPS.length}`),
        h('div', { style: { fontWeight: 600, marginBottom: '8px' } }, s.title),
        h('div', { class: 'note info' }, h('span', { class: 'mono small' }, 'GM: '), s.gm),
        s.ours ? h('div', { class: 'note' }, h('b', {}, 'Our suggestion, not GM\'s. '), 'Order: ', s.order.join(', then ')) : null,
        h('p', { class: 'small' }, s.detail),
        s.branches ? h('ul', { class: 'bul small' }, ...s.branches.map((b) => h('li', {}, b))) : null,
        h('div', { style: { display: 'flex', gap: '8px', marginTop: '12px' } },
          h('button', { class: 'btn', disabled: step === 0, onclick: () => goto(step - 1) }, 'Previous'),
          h('button', { class: 'btn primary', disabled: step === STEPS.length - 1, onclick: () => goto(step + 1) }, 'Next step'))),
      h('div', { class: 'section' },
        h('ol', { class: 'list-steps small' }, ...STEPS.map((x, i) => h('li', { class: i === step ? 'cur' : '', style: { cursor: 'pointer' }, onclick: () => goto(i) }, x.title)))),
    );
  }

  function renderRight(el) {
    clear(el);
    el.append(
      h('div', { class: 'section' },
        h('h2', {}, 'What the codes mean'),
        h('ul', { class: 'plain small' }, ...CASE.codes.map((c) => h('li', {}, h('span', { class: 'mono', style: { marginRight: '8px' } }, c), DTC.codes[c]?.d ?? ''))),
        h('p', { class: 'small', style: { marginTop: '12px' } }, CASE.gmFaultTable),
        h('p', { class: 'small' }, CASE.reference2),
        h('div', { class: 'note' }, CASE.hpfpLink),
        h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
          h('button', { class: 'btn', onclick: () => { app.setMode('wiring'); app.modes.wiring.showGroup('ref:5V2'); } }, 'Reference 2 schematic'),
          h('button', { class: 'btn', onclick: () => { app.setMode('wiring'); app.modes.wiring.showGroup('cmp_sensor_intake'); } }, 'Intake cam sensor plug'),
          h('button', { class: 'btn', onclick: () => { app.setMode('wiring'); app.modes.wiring.showGroup('hpfp_connector'); } }, 'HPFP plug'))),
      h('div', { class: 'section' },
        h('h4', {}, 'C0561 in the ABS module'),
        h('p', { class: 'small' }, h('span', { class: 'mono' }, 'C0561 '), C0561.descriptor),
        h('p', { class: 'small' }, C0561.text),
        h('p', { class: 'small muted' }, C0561.path)),
      h('div', { class: 'section' },
        h('h4', {}, 'Related GM bulletins'),
        h('ul', { class: 'plain small' }, ...TSBS.map((t) => h('li', { style: { marginBottom: '6px' } }, h('span', { class: 'mono' }, t.id), ' ', t.text)))),
      h('div', { class: 'section' },
        h('h4', {}, 'Meter safety'),
        h('p', { class: 'small' }, 'GM says not to backprobe sealed connectors such as the cam sensor plugs; it damages the seals. Its voltage checks are done with the plug unplugged, using J-35616 test adapters on the terminal face. Use a 10 megohm digital meter (GM names the J 39200) on ECM circuits.')),
    );
  }

  return {
    renderLeft, renderRight,
    enter() { document.getElementById('app').classList.add('wide-right'); app.setExplode(0); apply(true); },
    exit() { markers.visible = false; app.wires.show(false); app.view.focus(null); app.view.select(null); document.getElementById('app').classList.remove('wide-right'); },
    onPick(id) { if (id) app.select(id); },
    goto,
  };
}
