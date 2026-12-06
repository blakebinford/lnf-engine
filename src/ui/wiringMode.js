// Wiring mode: 3D wires along the harness and a linked 2D schematic for each circuit group,
// plus connector face views. All pins, colors and circuit numbers come from the factory transcriptions.
import { h, clear } from './dom.js';
import { WIRE_COLORS } from '../data/systems.js';
import { Wires3D } from '../render/wires3d.js';
import { renderSchematic } from './schematic.js';
import { renderConnectorFace, pinTable } from './connectorView.js';

const CATS = [
  { name: 'Sensors', ids: ['ckp_sensor', 'cmp_sensor_intake', 'cmp_sensor_exhaust', 'knock_sensor_1', 'knock_sensor_2', 'maf_sensor', 'boost_sensor', 'map_sensor', 'ect_sensor', 'oil_pressure_sensor', 'frp_sensor', 'ho2s1', 'ho2s2', 'accelerator_pedal', 'throttle_body', 'ac_pressure_sensor', 'brake_booster_sensor', 'ftp_sensor'] },
  { name: 'Actuators', ids: ['injector_1', 'injector_2', 'injector_3', 'injector_4', 'hpfp_connector', 'coil_1', 'coil_2', 'coil_3', 'coil_4', 'cam_solenoid_intake', 'cam_solenoid_exhaust', 'wastegate_solenoid', 'bypass_solenoid', 'evap_purge', 'evap_canister', 'fuel_pump_module'] },
  { name: 'Power, grounds and data', ids: ['ecm_power', 'serial_data', 'ebcm', 'starter', 'generator', 'cooling_fan'] },
];
const KIND_ORDER = { reference: 0, 'low reference': 1, signal: 2, control: 3, power: 4, ground: 5, 'serial data': 6 };
export const REF_INFO = {
  '5V1': 'ECM 5-volt reference 1: fuel rail pressure, MAP, boost/IAT 2 and fuel tank pressure sensors.',
  '5V2': 'ECM 5-volt reference 2: intake cam sensor, exhaust cam sensor and gas pedal sensor 1. A short to ground on it sets P0652.',
  '5V3': 'ECM 5-volt reference 3: crank sensor, throttle position sensors, gas pedal sensor 2, A/C pressure and brake booster vacuum sensors.',
};

export function createWiringMode(app) {
  const W = app.wiring;
  const wires = new Wires3D(app);
  app.wires = wires;
  const circuitById = new Map(W.circuits.map((c) => [c.id, c]));
  const groupById = new Map(W.groups.map((g) => [g.id, g]));
  const partName = (id) => app.partById(id)?.name ?? id;
  const state = { group: null, circuit: null, conn: null, connView: 'wire', half: 'left' };

  function refGroup(ref) {
    const ids = W.circuits.filter((c) => c.ref === ref).sort((a, b) => (a.partId ?? '').localeCompare(b.partId ?? '') || (KIND_ORDER[a.kind] ?? 9) - (KIND_ORDER[b.kind] ?? 9)).map((c) => c.id);
    return { id: `ref:${ref}`, name: `5-volt reference ${ref.slice(2)} circuit`, circuits: ids, ref };
  }
  function getGroup(id) {
    if (!id) return null;
    if (id.startsWith('ref:')) return refGroup(id.slice(4));
    const g = groupById.get(id);
    if (!g) return null;
    const ids = [...g.circuits].sort((a, b) => (KIND_ORDER[circuitById.get(a).kind] ?? 9) - (KIND_ORDER[circuitById.get(b).kind] ?? 9));
    return { ...g, circuits: ids, name: g.id === 'ebcm' ? 'ABS module (EBCM): power, ground, serial data' : g.name };
  }

  function partsOf(group) {
    const ids = new Set(['ecm']);
    for (const cid of group.circuits) for (const nid of circuitById.get(cid).nodes) { const n = W.nodes[nid]; if (n?.partId) ids.add(n.partId); }
    return [...ids].filter((id) => app.partById(id));
  }

  function showGroup(id, circuitId = null, opts = {}) {
    const g = getGroup(id);
    if (!g) return;
    state.group = id;
    state.circuit = circuitId ?? g.circuits[0] ?? null;
    const c = circuitById.get(state.circuit);
    const comp = c?.nodes.map((n) => W.nodes[n]).reverse().find((n) => n.connectorId && W.connectors[n.connectorId]);
    state.conn = comp?.connectorId ?? null;
    state.pin = comp?.pin ?? null;
    state.half = 'left';
    apply(opts.focus !== false);
  }

  function selectCircuit(cid) {
    state.circuit = cid;
    const c = circuitById.get(cid);
    const comp = c?.nodes.map((n) => W.nodes[n]).reverse().find((n) => n.connectorId && W.connectors[n.connectorId]);
    if (comp) { state.conn = comp.connectorId; state.pin = comp.pin; }
    apply(false);
  }

  function apply(focus) {
    const g = getGroup(state.group);
    wires.show(true);
    wires.highlight(g?.circuits ?? null, state.circuit);
    app.view.focus(g ? partsOf(g) : []);
    app.view.select(null);
    if (focus && g) {
      const ctr = wires.centerOf(g.circuits);
      if (ctr) app.ctx.focusOn(ctr, 1500);
    }
    renderLeft(document.getElementById('left'));
    renderRight(document.getElementById('right'));
  }

  function wireRow(c) {
    const seg = c.segments.find((s) => s.color && s.color !== '(through TCM)') ?? c.segments[0];
    const [base, stripe] = String(seg?.color ?? '').split('/');
    return h('div', { class: `wire-row${state.circuit === c.id ? ' sel' : ''}`, onclick: () => selectCircuit(c.id) },
      h('span', { class: 'wire-sw', style: { background: stripe ? `linear-gradient(${WIRE_COLORS[base]} 30%, ${WIRE_COLORS[stripe]} 30% 70%, ${WIRE_COLORS[base]} 70%)` : WIRE_COLORS[base] ?? '#ccc' } }),
      h('span', {}, c.name, c.unverified ? h('span', { class: 'tag unverified', style: { marginLeft: '6px' } }, 'unverified') : null),
      h('span', { class: 'mono muted' }, seg?.circuit ?? ''));
  }

  function renderLeft(el) {
    clear(el);
    const g = getGroup(state.group);
    el.append(
      h('div', { class: 'section' },
        h('h2', {}, 'Wiring'),
        h('p', { class: 'small' }, 'Pick a circuit group. Click a wire on the engine or in the schematic to see every connector and splice it passes through.'),
        h('div', { class: 'note' }, 'Pins, wire colors and circuit numbers are from the GM service manual for this car. Dashed wires are "unverified": GM\'s own tables disagree there. Harness paths on the engine are approximate.')),
      g ? h('div', { class: 'section' },
        h('div', { class: 'group-title' }, g.name),
        ...g.circuits.map((id) => wireRow(circuitById.get(id)))) : null,
      h('div', { class: 'section' },
        h('div', { class: 'group-title' }, '5-volt reference circuits'),
        h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } },
          ...['5V1', '5V2', '5V3'].map((r) => h('button', { class: `chip${state.group === `ref:${r}` ? ' on' : ''}`, onclick: () => showGroup(`ref:${r}`) }, `Reference ${r.slice(2)}`))),
        ...CATS.map((cat) => [
          h('div', { class: 'group-title' }, cat.name),
          h('ul', { class: 'plain small' }, ...cat.ids.filter((id) => groupById.has(id)).map((id) => {
            const gg = getGroup(id);
            return h('li', {}, h('button', { class: 'linkbtn', style: { color: state.group === id ? 'var(--ink)' : undefined, fontWeight: state.group === id ? 600 : 400 }, onclick: () => showGroup(id) }, gg.name));
          })),
        ])),
    );
  }

  function nodeRow(n, i) {
    const conn = n.connectorId && W.connectors[n.connectorId];
    let label = n.label;
    if (n.kind === 'ecm') label = `ECM connector ${n.connectorId.replace('ECM-', '')}, pin ${n.pin}`;
    if (n.kind === 'inline') label = `Inline connector ${n.connectorId}, cavity ${n.pin}`;
    if (n.kind === 'splice') label = `Splice ${n.id}`;
    if (n.kind === 'ground') label = `Ground ${n.id}`;
    if (n.kind === 'component') label = `${partName(n.partId)}, pin ${n.pin}`;
    return h('li', {}, h('div', {},
      conn ? h('button', { class: 'linkbtn', onclick: () => { state.conn = n.connectorId; state.pin = n.pin; state.half = 'left'; renderRight(document.getElementById('right')); } }, label) : h('span', {}, label),
      n.unverified ? h('div', { class: 'small', style: { color: 'var(--warn)' } }, n.unverified) : null));
  }

  function renderRight(el) {
    clear(el);
    const g = getGroup(state.group);
    if (!g) {
      el.append(h('div', { class: 'section' }, h('h2', {}, 'Wiring diagrams'),
        h('p', {}, 'Pick a circuit group on the left, or click a sensor or actuator on the engine.')));
      return;
    }
    const c = circuitById.get(state.circuit);
    const sch = h('div', { style: { overflowX: 'auto', margin: '0 -4px' } });
    sch.innerHTML = renderSchematic(W, g.circuits, state.circuit, partName);
    const svgEl = sch.querySelector('svg'); svgEl?.classList.add('schematic'); if (g.circuits.length <= 3) svgEl.style.width = '100%';
    sch.addEventListener('click', (e) => {
      const col = e.target.closest('[data-circuit]');
      if (col) selectCircuit(col.dataset.circuit);
    });
    el.append(h('div', { class: 'section' },
      h('h2', {}, 'Schematic'),
      h('h3', { style: { fontSize: '17px' } }, g.name),
      g.ref ? h('p', { class: 'small' }, REF_INFO[g.ref]) : null,
      sch));
    if (c) {
      const nodes = c.nodes.map((id) => W.nodes[id]);
      el.append(h('div', { class: 'section' },
        h('h4', {}, 'Selected wire'),
        h('div', { style: { fontWeight: 600, marginBottom: '4px' } }, c.name),
        h('div', { class: 'kv', style: { marginBottom: '8px' } },
          h('span', { class: 'k' }, 'Type'), h('span', {}, c.kind + (c.ref ? ` (${c.ref})` : '')),
          h('span', { class: 'k' }, 'Circuit / color'), h('span', { class: 'mono' }, c.segments.filter((s) => s.circuit !== '-').map((s) => `${s.circuit} ${s.color}`).filter((v, i, a) => a.indexOf(v) === i).join('  then  '))),
        c.unverified ? h('div', { class: 'note' }, h('b', {}, 'Unverified. '), c.verification && /unverified/i.test(c.verification) ? c.verification : '', ...c.segments.filter((s) => s.unverified && s.note).map((s) => h('div', {}, s.note))) : null,
        h('h4', {}, 'Passes through, in order'),
        h('ol', { class: 'list-steps' }, ...nodes.map(nodeRow)),
        c.notes ? h('p', { class: 'small muted', style: { marginTop: '8px' } }, String(c.notes)) : null,
        h('p', { class: 'small muted' }, 'Source: GM schematic "', c.source.title ?? '', '" ',
          h('a', { href: `https://charm.li/images/DM16Q313/gm160/${c.source.image}/`, target: '_blank', rel: 'noopener' }, `image ${c.source.image}`))));
    }
    if (state.conn && W.connectors[state.conn]) el.append(connectorSection(W.connectors[state.conn]));
  }

  function connectorSection(conn) {
    const isInline = conn.kind === 'inline';
    const face = renderConnectorFace(conn, { view: state.connView, highlightPins: state.pin ? [state.pin] : [], half: state.half });
    const svg = h('div', { class: 'conn-face', html: face.svg, style: { padding: '8px' } });
    const rows = pinTable(conn, state.half).filter((r) => r.color && r.color !== '-' && !/^not used/i.test(r.fn));
    const desc = conn.partInfo?.description ?? conn.partInfo?.[state.half]?.part_info?.description ?? '';
    return h('div', { class: 'section' },
      h('h4', {}, 'Connector face'),
      h('div', { style: { fontWeight: 600 } }, conn.name),
      desc ? h('div', { class: 'small muted', style: { marginBottom: '8px' } }, desc) : null,
      h('div', { style: { display: 'flex', gap: '8px', margin: '8px 0', flexWrap: 'wrap' } },
        h('div', { class: 'seg-toggle' },
          h('button', { class: state.connView === 'wire' ? 'on' : '', onclick: () => { state.connView = 'wire'; renderRight(document.getElementById('right')); } }, 'Wire side (backprobe)'),
          h('button', { class: state.connView === 'terminal' ? 'on' : '', onclick: () => { state.connView = 'terminal'; renderRight(document.getElementById('right')); } }, 'Terminal side (GM view)')),
        isInline ? h('div', { class: 'seg-toggle' },
          h('button', { class: state.half === 'left' ? 'on' : '', onclick: () => { state.half = 'left'; renderRight(document.getElementById('right')); } }, 'Half 1'),
          h('button', { class: state.half === 'right' ? 'on' : '', onclick: () => { state.half = 'right'; renderRight(document.getElementById('right')); } }, 'Half 2')) : null),
      svg,
      face.note ? h('p', { class: 'small muted', style: { marginTop: '6px' } }, face.note) : null,
      h('div', { class: 'note info' }, 'GM\'s connector drawings show the terminal (mating) face. The wire-side view is that drawing mirrored, which is what you see when you look at the back of the plug where the wires go in. GM warns not to backprobe sealed connectors; its tests are done with the plug unplugged, using J-35616 test adapters on the terminal face.'),
      h('table', { class: 'pin-table', style: { marginTop: '8px' } },
        h('thead', {}, h('tr', {}, h('th', {}, 'Pin'), h('th', {}, 'Wire'), h('th', {}, 'Circuit'), h('th', {}, 'Function'))),
        h('tbody', {}, ...rows.map((r) => h('tr', { class: String(r.pin) === String(state.pin) ? 'sel' : '' },
          h('td', { class: 'mono' }, r.pin), h('td', { class: 'mono' }, `${r.size} ${r.color}`), h('td', { class: 'mono' }, r.circuit), h('td', {}, r.fn))))),
      h('p', { class: 'small muted', style: { marginTop: '8px' } }, 'Source: GM connector end view ', ...(conn.images ?? []).slice(0, 3).map((id, i) => [i ? ', ' : '', h('a', { href: `https://charm.li/images/DM16Q313/gm160/${id}/`, target: '_blank', rel: 'noopener' }, id)])));
  }

  return {
    renderLeft, renderRight,
    enter() {
      document.getElementById('app').classList.add('wide-right');
      app.setExplode(0);
      wires.show(true);
      if (!state.group) showGroup('ref:5V2', null, { focus: true });
      else apply(true);
    },
    exit() { wires.show(false); app.view.focus(null); document.getElementById('app').classList.remove('wide-right'); },
    pick(ray) { const id = wires.pick(ray); return id ? `circuit:${id}` : undefined; },
    onPick(id) {
      if (!id) return;
      if (id.startsWith('circuit:')) {
        const cid = id.slice(8);
        const g = getGroup(state.group);
        if (g?.circuits.includes(cid)) selectCircuit(cid);
        else showGroup(circuitById.get(cid).group, cid, { focus: false });
        return;
      }
      const gid = app.wiringGroupFor(id);
      if (gid) showGroup(gid);
    },
    showGroup, selectCircuit, state, getGroup,
  };
}
