// 2D schematic for a set of circuits, drawn from wiring.json (factory pins, colors, circuit numbers).
import { WIRE_COLORS } from '../data/systems.js';
import { esc } from './dom.js';

const COLW = 112;
const LEVEL = 74;

function deviceOf(node) {
  if (!node) return { key: '?', label: '?' };
  if (node.kind === 'ecm') return { key: 'ECM', label: 'Engine Control Module (ECM)', short: 'ECM' };
  if (node.kind === 'fuseblock' || node.kind === 'relay') return { key: 'UBEC', label: 'Underhood fuse block', short: 'Fuse block' };
  if (node.kind === 'battery') return { key: 'BATT', label: 'Battery', short: 'Battery' };
  if (node.kind === 'module') return { key: node.label.split(' ')[0], label: node.label.split(' ')[0], short: node.label.split(' ')[0] };
  if (node.kind === 'component') {
    const name = (node.partName ?? node.partId).replace(/ \(ghost\)/, '');
    return { key: node.partId, label: name, short: name.replace(/position sensor/i, 'sensor').replace(/^(Intake|Exhaust) cam sensor/, '$1 CMP').slice(0, 16) };
  }
  return { key: node.id, label: node.label, short: node.label.slice(0, 14) };
}

function pinText(node) {
  if (!node) return '';
  if (node.kind === 'ecm') return `${node.connectorId.replace('ECM-', '')}-${node.pin}`;
  if (node.kind === 'component') return node.pin;
  if (node.kind === 'fuseblock') return node.label.replace('Fuse block ', '');
  if (node.kind === 'relay') return node.label.replace(/.*terminal /, 'term ');
  return node.label;
}

function wireStroke(color) {
  const [base, stripe] = String(color).split('/');
  return { base: WIRE_COLORS[base] ?? '#cfd4da', stripe: stripe ? WIRE_COLORS[stripe] : null };
}

export function renderSchematic(wiring, circuitIds, selectedId, partNames) {
  const circuits = circuitIds.map((id) => wiring.circuits.find((c) => c.id === id)).filter(Boolean);
  const N = (id) => ({ ...wiring.nodes[id], partName: partNames(wiring.nodes[id]?.partId) });
  const cols = circuits.map((c) => {
    const nodes = c.nodes.map(N);
    return { c, top: nodes[0], mid: nodes.slice(1, -1), bottom: nodes[nodes.length - 1] };
  });
  const levels = Math.max(1, ...cols.map((x) => x.mid.length));
  const W = Math.max(360, cols.length * COLW + 40);
  const H = 190 + levels * LEVEL;
  const topY = 24, topH = 54, botY = H - 78, botH = 54;
  const x0 = 20 + COLW / 2;
  const colX = (i) => x0 + i * COLW;
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Inter, sans-serif">`);
  out.push(`<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 L6 0" stroke="#e6e9ee"/></pattern></defs>`);
  // Device boxes (merge consecutive columns with the same device).
  const boxes = (key, y, h) => {
    let i = 0;
    while (i < cols.length) {
      const d = deviceOf(cols[i][key]);
      let j = i;
      while (j + 1 < cols.length && deviceOf(cols[j + 1][key]).key === d.key) j++;
      const x1 = colX(i) - COLW / 2 + 6, x2 = colX(j) + COLW / 2 - 6;
      out.push(`<rect x="${x1}" y="${y}" width="${x2 - x1}" height="${h}" rx="5" fill="#fff" stroke="#0f1720" stroke-dasharray="${d.key === 'ECM' ? '0' : '0'}"/>`);
      const text = (x2 - x1) < d.label.length * 6.6 ? d.short ?? d.label : d.label;
      out.push(`<text x="${(x1 + x2) / 2}" y="${key === 'top' ? y + 18 : y + h - 10}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f1720">${esc(text)}</text>`);
      i = j + 1;
    }
  };
  boxes('top', topY, topH);
  boxes('bottom', botY, botH);
  // Columns.
  cols.forEach((col, i) => {
    const x = colX(i);
    const sel = col.c.id === selectedId;
    const pts = [{ y: topY + topH, node: col.top }];
    col.mid.forEach((n, k) => pts.push({ y: topY + topH + (k + 1) * ((botY - topY - topH) / (col.mid.length + 1)), node: n }));
    pts.push({ y: botY, node: col.bottom });
    out.push(`<g class="sch-col" data-circuit="${esc(col.c.id)}" style="cursor:pointer">`);
    out.push(`<rect x="${x - COLW / 2 + 4}" y="${topY + topH}" width="${COLW - 8}" height="${botY - topY - topH}" fill="${sel ? '#e8efff' : 'transparent'}"/>`);
    // Pin labels at the device boxes.
    out.push(`<text x="${x}" y="${topY + topH - 8}" text-anchor="middle" font-size="11" font-family="ui-monospace, Menlo, monospace" fill="#44505c">${esc(pinText(col.top))}</text>`);
    out.push(`<text x="${x}" y="${botY + 16}" text-anchor="middle" font-size="11" font-family="ui-monospace, Menlo, monospace" fill="#44505c">${esc(pinText(col.bottom))}</text>`);
    for (let k = 0; k < pts.length - 1; k++) {
      const seg = col.c.segments[k] ?? col.c.segments[col.c.segments.length - 1];
      const y1 = pts[k].y, y2 = pts[k + 1].y;
      const st = wireStroke(seg.color);
      const dash = seg.unverified ? ' stroke-dasharray="7 5"' : '';
      out.push(`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${sel ? '#2563eb' : '#0f1720'}" stroke-width="${sel ? 7 : 5}"${dash}/>`);
      out.push(`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${st.base}" stroke-width="3.2"${dash}/>`);
      if (st.stripe) out.push(`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${st.stripe}" stroke-width="1.3"${dash}/>`);
      const ym = (y1 + y2) / 2;
      out.push(`<text x="${x + 8}" y="${ym - 2}" font-size="11" font-family="ui-monospace, Menlo, monospace" fill="#0f1720">${esc(seg.circuit)}</text>`);
      out.push(`<text x="${x + 8}" y="${ym + 11}" font-size="11" font-family="ui-monospace, Menlo, monospace" fill="#44505c">${esc(seg.color)}</text>`);
      if (seg.unverified) out.push(`<text x="${x + 8}" y="${ym + 24}" font-size="10" fill="#b45309">unverified</text>`);
    }
    // Intermediate nodes.
    for (const p of pts.slice(1, -1)) {
      const n = p.node;
      const y = p.y;
      const lbl = n.kind === 'inline' ? `${n.connectorId} ${n.pin}` : n.kind === 'splice' ? n.id : n.kind === 'ground' ? n.id
        : n.kind === 'fuseblock' ? n.label.replace('Fuse block ', 'UBEC ') : n.kind === 'relay' ? n.label.replace(/^(.*) Relay (\d+) terminal (\d+)$/i, 'K$2 t$3') : n.label;
      if (n.kind === 'inline') {
        out.push(`<path d="M ${x - 9} ${y - 6} Q ${x} ${y + 4} ${x + 9} ${y - 6}" fill="none" stroke="#0f1720" stroke-width="1.6"/>`);
        out.push(`<path d="M ${x - 9} ${y + 2} Q ${x} ${y + 12} ${x + 9} ${y + 2}" fill="none" stroke="#0f1720" stroke-width="1.6"/>`);
      } else if (n.kind === 'splice') {
        out.push(`<circle cx="${x}" cy="${y}" r="5" fill="${n.unverified ? '#b45309' : '#0f1720'}"/>`);
      } else if (n.kind === 'ground') {
        out.push(`<path d="M ${x - 10} ${y} H ${x + 10} M ${x - 6} ${y + 4} H ${x + 6} M ${x - 2} ${y + 8} H ${x + 2}" stroke="#0f1720" stroke-width="1.6"/>`);
      } else if (n.kind === 'fuseblock' || n.kind === 'relay' || n.kind === 'fuse') {
        out.push(`<rect x="${x - 9}" y="${y - 6}" width="18" height="12" fill="#fff" stroke="#0f1720"/>`);
      } else {
        out.push(`<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#fff" stroke="#0f1720"/>`);
      }
      out.push(`<text x="${x - 13}" y="${y + 4}" text-anchor="end" font-size="10.5" font-weight="600" fill="${n.unverified ? '#b45309' : '#0f1720'}">${esc(lbl)}${n.unverified ? '?' : ''}</text>`);
    }
    out.push('</g>');
  });
  out.push('</svg>');
  return out.join('');
}
