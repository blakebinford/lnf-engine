// Connector face views drawn from the factory end-view drawings (research/pinouts_*.json).
// GM's end views are drawn as the mating (terminal) face; the backprobe view is the mirror image (derived).
import { WIRE_COLORS } from '../data/systems.js';
import { esc } from './dom.js';

const GM_SKIP = new Set(['I', 'O', 'Q']);
function letterSeq(a, b) {
  const out = [];
  const step = a <= b ? 1 : -1;
  for (let c = a.charCodeAt(0); step > 0 ? c <= b.charCodeAt(0) : c >= b.charCodeAt(0); c += step) {
    const ch = String.fromCharCode(c);
    if (!GM_SKIP.has(ch)) out.push(ch);
  }
  return out;
}
function numSeq(a, b, prefix = '') {
  const out = [];
  const step = a <= b ? 1 : -1;
  for (let i = a; step > 0 ? i <= b : i >= b; i += step) out.push(prefix + i);
  return out;
}
const cell = (pin, inferred = false) => ({ pin, inferred });
const row = (pins, inferredExcept = []) => pins.map((p) => cell(p, inferredExcept.length > 0 && !inferredExcept.includes(p)));

// Inline connector layouts (GM's LEFT drawing in each end view; the right drawing is its mirror).
const INLINE = {
  X100: { rows: [numSeq(8, 1, 'A'), numSeq(12, 1, 'B'), numSeq(12, 1, 'C'), ['D8', 'D7', 'D6', null, null, 'D3', 'D2', 'D1']], note: 'Rows A-D; left half of GM\'s drawing. Cavities between the labeled row ends are counted in order.', labeled: ['A8', 'A1', 'B12', 'B1', 'C12', 'C1', 'D8', 'D1'] },
  X162: { rows: [numSeq(6, 1), numSeq(12, 7)], labeled: ['6', '1', '12', '7'] },
  X406: { rows: [numSeq(4, 1), numSeq(8, 5)], labeled: ['4', '1', '8', '5'] },
  X408: { rows: [numSeq(4, 1), numSeq(8, 5)], labeled: ['4', '1', '8', '5'] },
  X120: { rows: [letterSeq('A', 'H'), letterSeq('S', 'J')], labeled: ['A', 'H', 'S', 'J'] },
  X122: { rows: [['A', 'B']], labeled: ['A', 'B'] },
  X400: { rows: [['1', '2', '3', '4']], labeled: ['1', '2', '3', '4'], latchBottom: true },
  X401: { rows: [letterSeq('D', 'A'), letterSeq('H', 'E')], labeled: ['D', 'A', 'H', 'E'] },
  X207: { rows: numSeq(1, 6).map((k) => [String(2 * k), String(2 * k - 1)]), labeled: ['2', '1', '12', '11'] },
};

export function gridFor(conn) {
  const L = conn.layout ?? '';
  const id = conn.id;
  if (INLINE[id]) {
    const d = INLINE[id];
    return { rows: d.rows.map((r) => r.map((p) => (p == null ? null : cell(p, !d.labeled.includes(p))))), note: d.note, latchBottom: d.latchBottom };
  }
  if (id === 'ECM-X1') {
    return { rows: [numSeq(1, 24), numSeq(25, 48), numSeq(49, 72), numSeq(73, 96)].map((r) => row(r.map(String), ['1', '24', '73', '96'])), bar: 2, note: 'GM labels only pins 1, 24, 73 and 96. The two inner rows are numbered 25-48 and 49-72 by counting (inferred).' };
  }
  if (id === 'ECM-X2') {
    const small = [numSeq(58, 46), numSeq(45, 33), numSeq(32, 20), numSeq(19, 7)].map((r) => row(r.map(String), ['58', '46', '45', '33', '32', '20', '19', '7']));
    return {
      rows: [
        [...small[0].slice(0, 13), null, cell('6'), cell('5')],
        [...small[1].slice(0, 13), null, cell('4'), cell('3')],
        [...small[2].slice(0, 13), null, cell('2'), cell('1')],
        [...small[3].slice(0, 13), null, null, null],
      ],
      bar: 2, note: 'Small cavities: GM labels both ends of each row; the rest are counted. Large power cavities 1-6 at right.',
    };
  }
  if (id.startsWith('UBEC')) {
    const n = /12 rows/.test(L) ? 12 : 6;
    const cols = ['F', 'E', 'D', 'C', 'B', 'A'];
    return { rows: numSeq(1, n).map((r) => cols.map((c) => cell(`${c}${r}`, true))), note: 'Grid F-A by rows; GM labels the corners. Not all cavities are used.' };
  }
  if (id === 'FAN') return { rows: [[null, cell('3'), null], [cell('2'), null, cell('1')], [null, cell('4'), null]] };
  if (id === 'EOP') return { rows: [[cell('A')]] };
  if (id === 'DLC') return { rows: [numSeq(1, 8).map((p) => cell(String(p), !['1', '8'].includes(String(p)))), numSeq(9, 16).map((p) => cell(String(p), !['9', '16'].includes(String(p))))] };
  if (id === 'EBCM') {
    return { rows: [numSeq(32, 47), [null, ...numSeq(17, 31)], numSeq(1, 16)].map((r) => r.map((p) => (p == null ? null : cell(String(p), !['1', '16', '17', '31', '32', '47'].includes(String(p)))))), note: 'GM labels only 1, 16, 17, 31, 32 and 47; the rest are counted.' };
  }
  // Bracket layouts: "Top: [C][(B)][A]; Bottom: [F][(E)][D]" or "[C][(B, unlabeled)][A]"
  const parts = /Top:/.test(L) ? L.split(/;|Bottom:/).filter((s) => s.includes('[')) : [L];
  const rows = parts.map((s) => [...s.matchAll(/\[([^\]]*)\]/g)].map((m) => {
    const t = m[1].trim();
    if (/^\(?unlabeled\)?$/.test(t)) return cell('?', true);
    const inf = t.startsWith('(');
    const pin = t.replace(/[()]/g, '').split(',')[0].trim();
    return cell(pin, inf);
  }));
  if (!rows.length || !rows[0].length) return { rows: [conn.pins.map((p) => cell(p.pin, true))], note: 'Face drawing not available; pins shown in table order.' };
  return { rows };
}

function pinRecord(conn, pin, half) {
  const p = conn.pins.find((x) => String(x.pin) === String(pin));
  if (!p) return null;
  if (p.left_table || p.right_table) {
    const t = half === 'right' ? p.right_table : p.left_table;
    return { size: t?.size, color: t?.color, circuit: t?.circuit, function: t?.function };
  }
  return p;
}

// view: 'wire' (backprobe, mirrored) or 'terminal' (as GM draws it)
export function renderConnectorFace(conn, { view = 'wire', highlightPins = [], half = 'left' } = {}) {
  const g = gridFor(conn);
  const mirror = view === 'wire';
  const rows = g.rows.map((r) => (mirror ? [...r].reverse() : r));
  const nCols = Math.max(...rows.map((r) => r.length));
  const cw = nCols > 16 ? 26 : nCols > 8 ? 34 : 46;
  const ch = cw;
  const W = Math.max(260, nCols * cw + 60);
  const H = rows.length * (ch + 18) + 90 + (g.bar ? 10 : 0);
  const ox = (W - nCols * cw) / 2;
  const oy = 50;
  const out = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" font-family="Inter, sans-serif">`];
  const latchY = g.latchBottom ? H - 24 : 14;
  out.push(`<rect x="${ox - 18}" y="${oy - 18}" width="${nCols * cw + 36}" height="${rows.length * (ch + 18) + 22 + (g.bar ? 10 : 0)}" rx="12" fill="#f6f7f9" stroke="#0f1720"/>`);
  out.push(`<rect x="${W / 2 - 26}" y="${latchY}" width="52" height="14" rx="3" fill="#fff" stroke="#0f1720"/>`);
  out.push(`<text x="${W / 2}" y="${latchY + 10.5}" text-anchor="middle" font-size="9" fill="#44505c">LATCH</text>`);
  rows.forEach((r, ri) => {
    const y = oy + ri * (ch + 18) + (g.bar && ri >= g.bar ? 10 : 0);
    r.forEach((c, ci) => {
      if (!c) return;
      const x = ox + ci * cw;
      const rec = c.pin !== '?' ? pinRecord(conn, c.pin, half) : null;
      const used = rec && rec.color && rec.color !== '-' && !/not used|not available/i.test(rec.function ?? '');
      const [base, stripe] = used ? String(rec.color).split('/') : [];
      const hl = highlightPins.map(String).includes(String(c.pin));
      out.push(`<rect x="${x + 3}" y="${y + 3}" width="${cw - 6}" height="${ch - 6}" rx="3" fill="${used ? (WIRE_COLORS[base] ?? '#ddd') : '#fff'}" stroke="${hl ? '#2563eb' : '#0f1720'}" stroke-width="${hl ? 3 : 1}" ${c.inferred && c.pin === '?' ? 'stroke-dasharray="3 2"' : ''}/>`);
      if (used && stripe && WIRE_COLORS[stripe]) out.push(`<rect x="${x + 3}" y="${y + ch / 2 - 3}" width="${cw - 6}" height="6" fill="${WIRE_COLORS[stripe]}"/>`);
      out.push(`<text x="${x + cw / 2}" y="${y + ch + 11}" text-anchor="middle" font-size="${cw < 30 ? 8.5 : 10.5}" font-family="ui-monospace, Menlo, monospace" fill="${c.inferred ? '#9aa3ad' : '#0f1720'}" font-style="${c.inferred ? 'italic' : 'normal'}">${esc(c.pin)}</text>`);
    });
  });
  if (g.bar) {
    const y = oy + g.bar * (ch + 18) - 9;
    out.push(`<rect x="${ox}" y="${y}" width="${nCols * cw}" height="6" fill="#0f1720"/>`);
  }
  out.push(`<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="10.5" fill="#44505c">${mirror ? 'Wire side (where you backprobe): mirror of GM\'s drawing' : 'Terminal side, as drawn in the GM end view'}</text>`);
  out.push('</svg>');
  return { svg: out.join(''), note: g.note ?? null };
}

export function pinTable(conn, half = 'left') {
  return conn.pins.map((p) => {
    const t = p.left_table || p.right_table ? (half === 'right' ? p.right_table : p.left_table) : p;
    return { pin: p.pin, size: t?.size ?? '', color: t?.color ?? '', circuit: t?.circuit ?? '', fn: t?.function ?? '' };
  });
}
