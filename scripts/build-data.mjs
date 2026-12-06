// Builds the app's generated data from the research files (the factory-manual transcriptions).
// Inputs:  research/dtc_list.json, research/circuits.json, research/pinouts_*.json, research/locations.json
// Outputs: src/data/generated/*.json
import fs from 'node:fs';
import path from 'node:path';
import { PARTS } from '../src/data/parts.js';
import { buildWiring } from './wiring-transform.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = (f) => JSON.parse(fs.readFileSync(path.join(root, 'research', f), 'utf8'));
const outDir = path.join(root, 'src/data/generated');
fs.mkdirSync(outDir, { recursive: true });
const write = (f, obj) => {
  fs.writeFileSync(path.join(outDir, f), JSON.stringify(obj));
  console.log('wrote', f, (JSON.stringify(obj).length / 1024).toFixed(1), 'KB');
};

// ---- Trouble codes used by parts (GM descriptors for this vehicle)
const dtc = rd('dtc_list.json');
const all = new Map();
for (const c of [...dtc.codes, ...(dtc.supplementary_from_chart_pages ?? [])]) {
  const prev = all.get(c.code);
  // Prefer the 2.0L row when GM splits a code by engine or module.
  if (!prev || (c.engine === '2.0L' && prev.engine !== '2.0L')) all.set(c.code, c);
}
const used = new Set(PARTS.flatMap((p) => p.codes ?? []));
for (const c of ['P0652', 'P0343', 'P0368', 'P0642', 'P0698', 'C0561', 'U0100', 'U0073']) used.add(c);
const dtcOut = {};
for (const code of [...used].sort()) {
  const c = all.get(code);
  if (!c) { console.warn('missing DTC', code); continue; }
  dtcOut[code] = { d: c.descriptor, engine: c.engine, module: c.module ?? c.set_by ?? null };
}
write('dtc.json', { source: dtc.source_url, codes: dtcOut });

// ---- Wiring
const wiring = buildWiring(root);
write('wiring.json', wiring);
