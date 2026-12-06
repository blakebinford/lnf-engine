// Validates parts data: unique ids, feed links, and trouble codes against GM's list for this car (2.0L engine and its 5L40-E).
import fs from 'node:fs';
import { PARTS } from '../src/data/parts.js';
const dtc = JSON.parse(fs.readFileSync(new URL('../research/dtc_list.json', import.meta.url)));
const ok = new Map();
for (const c of dtc.codes) if (['2.0L', 'both', 'transmission'].includes(c.engine) || /^[CU]/.test(c.code)) ok.set(c.code, c.descriptor);
for (const c of dtc.supplementary_from_chart_pages ?? []) if (!ok.has(c.code)) ok.set(c.code, c.descriptor + ' (chart page)');
const ids = new Set(PARTS.map((p) => p.id));
const groups = new Set(PARTS.map((p) => p.group).filter(Boolean));
const dup = PARTS.map((p) => p.id).filter((id, i, a) => a.indexOf(id) !== i);
if (dup.length) console.log('DUPLICATE IDS', dup);
const missing = new Map();
const badCodes = new Map();
for (const p of PARTS) {
  for (const k of ['from', 'to', 'also']) for (const r of p.feeds?.[k] ?? []) if (!ids.has(r) && !groups.has(r)) missing.set(r, [...(missing.get(r) ?? []), p.id]);
  for (const c of p.codes ?? []) if (!ok.has(c)) badCodes.set(c, [...(badCodes.get(c) ?? []), p.id]);
}
console.log('parts', PARTS.length, 'groups', [...groups].join(','));
console.log('MISSING LINKS', Object.fromEntries(missing));
console.log('CODES NOT IN GM 2.0L LIST', Object.fromEntries(badCodes));
