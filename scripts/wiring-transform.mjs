// Turns the factory-manual transcriptions (research/*.json) into the app's wiring data.
// Nothing here invents pins, colors or circuit numbers: it only reorganizes what the research files hold,
// and flags conflicts recorded there as "unverified".
import fs from 'node:fs';
import path from 'node:path';
import { PARTS, HARNESS, CONNECTORS, BRANCH_ROUTES } from '../src/data/parts.js';

const PART = Object.fromEntries(PARTS.map((p) => [p.id, p]));

// Node text in circuits.json -> component (part id, connector id).
const COMP = [
  [/^CMP intake (\w)$/, 'cmp_sensor_intake', 'CMP-INT'],
  [/^CMP exhaust (\w)$/, 'cmp_sensor_exhaust', 'CMP-EXH'],
  [/^CMP Actuator Solenoid - Intake (\w)$/, 'cam_solenoid_intake', 'CMP-ACT-INT'],
  [/^CMP Actuator Solenoid - Exhaust (\w)$/, 'cam_solenoid_exhaust', 'CMP-ACT-EXH'],
  [/^CKP (\w)$/, 'ckp_sensor', 'CKP'],
  [/^Coil (\d) (\w)$/, 'coil_$1', 'COIL-$1'],
  [/^INJ(\d) (\w)$/, 'injector_$1', 'INJ-$1'],
  [/^HO2S1 (\w)$/, 'ho2s1', 'HO2S-1'],
  [/^HO2S2 (\w)$/, 'ho2s2', 'HO2S-2'],
  [/^MAF (\w)$/, 'maf_sensor', 'MAF-IAT'],
  [/^IAPT (\w)$/, 'boost_sensor', 'TMAP-BOOST'],
  [/^MAP (\w)$/, 'map_sensor', 'MAP'],
  [/^FRP (\w)$/, 'frp_sensor', 'FRP'],
  [/^ECT (\w)$/, 'ect_sensor', 'ECT'],
  [/^EOP Switch (\w)$/, 'oil_pressure_sensor', 'EOP'],
  [/^KS(\d) (\w)$/, 'knock_sensor_$1', 'KS-$1'],
  [/^Throttle Body (\w)$/, 'throttle_body', 'TB'],
  [/^APP (\w)$/, 'accelerator_pedal', null],
  [/^HPFP (\w)$/, 'hpfp_connector', 'HPFP'],
  [/^Purge (\w)$/, 'evap_purge', 'EVAP-PURGE'],
  [/^Vent (\w)$/, 'evap_canister', 'EVAP-VENT'],
  [/^Fan (\w)$/, 'cooling_fan', 'FAN'],
  [/^Generator X1 (\w)$/, 'generator', 'GEN-X1'],
  [/^Generator X2 (\w)$/, 'generator', null],
  [/^Starter X\d (\w)$/, 'starter', null],
  [/^Turbocharger Wastegate Solenoid (\w)$/, 'wastegate_solenoid', 'TC-WG'],
  [/^Turbocharger Bypass Valve Solenoid (\w)$/, 'bypass_solenoid', 'TC-BYPASS'],
  [/^Fuel Pump and Sender (\w)$/, 'fuel_pump_module', 'FPS'],
  [/^FTP (\w)$/, 'ftp_sensor', 'FTP'],
  [/^A\/C Refrigerant Pressure Sensor (\w)$/, 'ac_pressure_sensor', null],
  [/^Brake Booster Vacuum Sensor (\w)$/, 'brake_booster_sensor', null],
  [/^EBCM (\w+)$/, 'ebcm', 'EBCM'],
];

// Positions (model mm) for nodes that are not parts. Splices from SM routing views (locations.json), others estimated.
const loc = (x, y, z) => [x, y, z];
const FIXED = {
  J102: loc(-600, 350, 500), J104: loc(-230, 250, 30), J107: loc(88, 425, 280), J108: loc(-610, 340, 500), J110: loc(-630, 330, 490),
  J116: loc(420, 170, 460), J117: loc(84, 436, 50), J120: loc(-260, 180, -60), J121: loc(120, 250, 0), J123: loc(88, 425, 290),
  J124: loc(88, 427, 235), J126: loc(100, 250, -40), J137: loc(-650, 300, 500), J140: loc(88, 425, 380), J141: loc(-690, 150, 480),
  J142: loc(-230, 320, 230),
  // Not in the location views (estimated): body-side and fuse block splices.
  J101: loc(-420, 200, 120), J105: loc(420, 150, -650), J109: loc(-430, 120, -620), J201: loc(480, 410, 405), J401: loc(0, 120, 1380),
  J405: loc(60, 160, 1400), S206: loc(150, 380, 760), S219: loc(-100, 300, 820), S220: loc(-80, 300, 820),
  X100: PART.X100.pos, X162: loc(-170, 132, 130), X406: loc(200, 150, 1150), C120: loc(-330, 200, -40),
  G102: loc(430, 70, -720), G103: loc(120, 210, 444), G104: loc(112, 256, -36), G105: loc(-430, 70, -760), G106: loc(440, 110, 440), G402: loc(0, 80, 1450),
  BCM: loc(200, 320, 820), TCM: loc(-800, 140, 525), VCIM: loc(300, 300, 900), IPC: loc(-200, 450, 820), DLC: loc(-250, 220, 860),
  TERM: loc(-120, 300, 840), FUSE: CONNECTORS.fuse_block[0].back.map(Math.round), BATT: loc(548, 150, 500), FLINK: loc(520, 420, 380),
};

function nodeInfo(text) {
  let m;
  if ((m = text.match(/^ECM (X[12])-(\d+)/))) return { id: `ECM-${m[1]}-${m[2]}`, kind: 'ecm', label: `ECM ${m[1]}-${m[2]}`, partId: 'ecm', connectorId: `ECM-${m[1]}`, pin: m[2] };
  if ((m = text.match(/^(X\d{3}|C120) (?:cav )?(\w+)/))) return { id: `${m[1]}-${m[2]}`, kind: 'inline', label: `${m[1]} cavity ${m[2]}`, connectorId: m[1], pin: m[2], at: m[1] };
  if ((m = text.match(/^([JS]\d{3})/))) return { id: m[1], kind: 'splice', label: `Splice ${m[1]}`, at: m[1] };
  if ((m = text.match(/^(G\d{3})/))) return { id: m[1], kind: 'ground', label: `Ground ${m[1]}`, at: m[1] };
  if ((m = text.match(/^Fuse Block - Underhood (?:(X\d|C\d) )?(.+)$/))) {
    const conn = m[1] ? m[1].replace('C', 'X') : null;
    return { id: `UBEC-${conn ?? ''}-${m[2]}`, kind: 'fuseblock', label: `Fuse block ${conn ? conn + ' ' : ''}${m[2]}`, partId: 'fuse_block', connectorId: conn ? `UBEC-${conn}` : null, pin: m[2], at: 'FUSE' };
  }
  if ((m = text.match(/^(.+ Relay \d+) terminal (\d+)/i))) return { id: `REL-${m[1]}-${m[2]}`.replace(/\s+/g, '_'), kind: 'relay', label: `${m[1]} terminal ${m[2]}`, partId: 'fuse_block', at: 'FUSE' };
  if (/^Battery/.test(text)) return { id: `BATT${text.includes('-') ? '-' : '+'}`, kind: 'battery', label: text, partId: 'battery', at: 'BATT' };
  if (/^Fusible Link/.test(text)) return { id: 'FLINK', kind: 'fuse', label: 'Fusible link', at: 'FLINK' };
  for (const [prefix, key] of [['BCM', 'BCM'], ['TCM', 'TCM'], ['VCIM', 'VCIM'], ['IPC', 'IPC'], ['DLC', 'DLC'], ['Terminator', 'TERM']]) {
    if (text.startsWith(prefix)) return { id: text.replace(/\s+/g, '_'), kind: 'module', label: text, at: key, partId: key === 'TCM' ? 'tcm' : null };
  }
  for (const [re, pid, cid] of COMP) {
    const mm = text.match(re);
    if (mm) {
      const partId = pid.replace('$1', mm[1]);
      const connectorId = cid ? cid.replace('$1', mm[1]) : null;
      const pin = mm[mm.length - 1];
      return { id: `${partId}:${pin}`, kind: 'component', label: `${PART[partId]?.name ?? partId} pin ${pin}`, partId, connectorId, pin };
    }
  }
  return { id: text.replace(/\s+/g, '_'), kind: 'other', label: text };
}

// Component wires end at the back of the component's connector (from the model's connector anchors).
function nodePos(n) {
  if (n.at && FIXED[n.at]) return FIXED[n.at];
  const list = CONNECTORS[n.partId];
  if (list?.length) {
    const want = n.connectorId?.match(/X\d$/)?.[0] ?? (n.partId === 'generator' ? 'X2' : null);
    const c = list.find((a) => a.name === want) ?? list[0];
    return c.back.map((v) => Math.round(v * 10) / 10);
  }
  const p = PART[n.partId];
  return p ? (p.pos ?? [0, 0, 0]) : null;
}

const UNVERIFIED_NOTE = /conflict| but |\bsay\b|\(schematic and/i;
const SPLICE_ID_NOTE = /splice is (J\d+) .* but (J\d+)/i;

function classify(c) {
  const id = c.id;
  const sysRef = (id.match(/^5V(\d)/) || (c.system ?? '').match(/5V(\d)/) || [])[1];
  const ref = sysRef ? `5V${sysRef}` : null;
  let kind = 'signal';
  if (/LOWREF|LOW-REF|low reference/i.test(id + c.name)) kind = 'low reference';
  else if (/-REF$/.test(id)) kind = 'reference';
  else if (/GND|NEG/.test(id)) kind = 'ground';
  else if (/IGN|FEED|BATT|PWR|ACC|B\+|DLC-BATT|CABLE/.test(id)) kind = 'power';
  else if (/HSGMLAN/.test(id)) kind = 'serial data';
  else if (/CTRL|-IC$|CONTROL|HIGH$|LOW$|TAC-MOTOR|SOLENOID|-F$|-L$/.test(id)) kind = 'control';
  return { ref, kind };
}

export function buildWiring(root) {
  const rd = (f) => JSON.parse(fs.readFileSync(path.join(root, 'research', f), 'utf8'));
  const C = rd('circuits.json');
  const comp = rd('pinouts_components.json');
  const ecmInline = rd('pinouts_ecm_inline.json');

  const nodes = {};
  const circuits = [];
  for (const c of C.circuits) {
    const segs = [];
    const order = [];
    const addNode = (text) => {
      const n = nodeInfo(text);
      if (!nodes[n.id]) nodes[n.id] = { ...n, pos: nodePos(n), texts: [text] };
      else if (!nodes[n.id].texts.includes(text)) nodes[n.id].texts.push(text);
      if (order[order.length - 1] !== n.id) order.push(n.id);
      return n.id;
    };
    for (const s of c.segments) {
      const a = addNode(s.from);
      const b = addNode(s.to);
      let unverified = false;
      const sm = s.note && s.note.match(SPLICE_ID_NOTE);
      if (sm) { nodes[sm[1]].unverified = `Splice number unverified: ${sm[1]} in one schematic, ${sm[2]} in another`; }
      else if (s.note && UNVERIFIED_NOTE.test(s.note)) unverified = true;
      segs.push({ a, b, color: s.color, circuit: s.circuit, note: s.note ?? null, unverified });
    }
    const verification = c.verification ?? '';
    const circuitUnverified = /unverified/i.test(verification) && !/^unverified splice number/i.test(verification);
    if (circuitUnverified) for (const s of segs) s.unverified = true;
    const { ref, kind } = classify(c);
    // The component this circuit serves: last component node, else first non-ECM node.
    const compNode = [...order].reverse().map((k) => nodes[k]).find((n) => n.kind === 'component')
      ?? order.map((k) => nodes[k]).find((n) => n.kind !== 'ecm');
    const ecmNode = order.map((k) => nodes[k]).find((n) => n.kind === 'ecm') ?? null;
    circuits.push({
      id: c.id, name: c.name, system: c.system, ref, kind,
      ecm: ecmNode ? { connectorId: ecmNode.connectorId, pin: ecmNode.pin } : null,
      partId: compNode?.partId ?? null,
      nodes: order, segments: segs,
      unverified: circuitUnverified || segs.some((s) => s.unverified),
      verification, notes: c.notes ?? null,
      source: { image: c.source_image, url: c.source_url, title: c.source_title },
      extra: (c.additional_sources ?? []).map((s) => ({ image: s.image, title: s.title })),
    });
  }

  // Groups: one per served component (what you would click on the engine), plus system groups.
  const groups = new Map();
  const groupFor = (c) => {
    if (c.partId && !['fuse_block', 'tcm', 'battery'].includes(c.partId)) return c.partId;
    if (/GMLAN|DLC/.test(c.id)) return 'serial_data';
    if (/^ECM-|PWR-TRN|MIL/.test(c.id)) return 'ecm_power';
    if (/STARTER|CRNK|CLUTCH|BATT-/.test(c.id)) return 'starter';
    if (/^GEN/.test(c.id)) return 'generator';
    if (/^FP-/.test(c.id)) return 'fuel_pump_module';
    if (/^FAN/.test(c.id)) return 'cooling_fan';
    if (/^EBCM/.test(c.id)) return 'ebcm';
    return c.partId ?? 'other';
  };
  const GROUP_NAMES = { serial_data: 'Serial data link (ECM to ABS module)', ecm_power: 'ECM power and grounds', starter: 'Starter circuit', other: 'Other' };
  for (const c of circuits) {
    c.group = groupFor(c);
    if (!groups.has(c.group)) groups.set(c.group, { id: c.group, name: GROUP_NAMES[c.group] ?? PART[c.group]?.name ?? c.group, partId: PART[c.group] ? c.group : null, circuits: [] });
    groups.get(c.group).circuits.push(c.id);
  }

  // Connectors (face views and pin tables).
  const connectors = {};
  const partForConn = {};
  for (const [, pid, cid] of COMP) if (cid) partForConn[cid] = pid;
  for (const x of comp.connectors) {
    connectors[x.id] = {
      id: x.id, name: x.name, kind: 'component', partId: partForConn[x.id]?.replace('$1', (x.id.match(/-(\d)$/) || [])[1]) ?? null,
      partInfo: x.part_info ?? null, layout: x.face?.layout ?? null, faceNote: x.face?.description ?? null,
      pins: x.pins, sourceUrl: x.source_url, images: x.image_ids ?? [],
    };
  }
  for (const x of ecmInline.connectors) {
    connectors[x.id] = {
      id: x.id, name: x.name, kind: x.kind ?? (x.id.startsWith('ECM') ? 'component' : 'inline'), partId: x.id.startsWith('ECM') ? 'ecm' : (PART[x.id] ? x.id : null),
      partInfo: x.part_info ?? x.halves ?? null, layout: x.face?.layout ?? null, faceNote: x.face?.description ?? null,
      pins: x.pins, sourceUrl: x.source_url, images: x.image_ids ?? [], sidesNote: x.sides_note ?? null,
    };
  }

  // Harness graph for 3D routing: engine trunks from parts.js plus approximate body routes (estimated).
  const routes = {
    ...HARNESS,
    ...BRANCH_ROUTES,
    front: [[-276, 232, -120], [-360, 160, -420], [-300, 110, -640], [0, 110, -680], [300, 110, -640], [432, 90, -660]],
    leftRail: [[-360, 160, -420], [-470, 150, -150], [-530, 200, 100], [-530, 220, 300], [-600, 345, 505]],
    body: [HARNESS.pass[0], [300, 330, 700], [100, 330, 800], [-150, 300, 840], [-330, 180, 900]],
    rear: [[100, 330, 800], [100, 120, 1100], [60, 120, 1350]],
    bodyEcm: [HARNESS.cowl[0], [-560, 300, 650], [-330, 180, 900]],
  };
  return {
    meta: { source: 'Operation CHARM 2008 Saturn Sky L4-2.0L Turbo (GM service information), transcribed in research/', note: 'Harness paths are approximate; pins, colors and circuit numbers come only from the factory tables and schematics.' },
    circuits, nodes, groups: [...groups.values()], connectors, routes,
    viewConvention: ecmInline.view_convention ?? null,
  };
}
