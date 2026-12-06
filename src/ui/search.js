// Search box: find any part by name, id, system or trouble code.
import { h, clear } from './dom.js';
import { SYSTEM_BY_ID } from '../data/systems.js';

export function setupSearch(app) {
  const input = document.getElementById('search');
  const box = document.getElementById('search-results');
  let results = [];
  let hl = 0;
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ');
  const index = app.parts.filter((p) => !p.ghost || p.selectable).map((p) => ({
    p, text: norm(`${p.name} ${p.id.replace(/_/g, ' ')} ${SYSTEM_BY_ID[p.system]?.name ?? ''} ${(p.codes ?? []).join(' ')} ${p.pn ?? ''}`),
  }));
  function run() {
    const q = norm(input.value).trim();
    clear(box);
    if (!q) { box.hidden = true; return; }
    const words = q.split(/\s+/);
    results = index
      .map((r) => ({ ...r, score: words.every((w) => r.text.includes(w)) ? (norm(r.p.name).startsWith(q) ? 2 : 1) : 0 }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name))
      .slice(0, 12);
    hl = 0;
    if (!results.length) { box.append(h('div', { class: 'muted small', style: { padding: '8px 10px' } }, 'No match')); box.hidden = false; return; }
    results.forEach((r, i) => box.append(h('button', { class: i === hl ? 'hl' : '', onpointerdown: (e) => { e.preventDefault(); pick(r.p.id); } },
      h('span', {}, r.p.name), h('span', { class: 'sys' }, SYSTEM_BY_ID[r.p.system]?.name ?? ''))));
    box.hidden = false;
  }
  function pick(id) {
    box.hidden = true;
    input.value = '';
    input.blur();
    app.select(id, { focus: true, reveal: true });
  }
  input.addEventListener('input', run);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      hl = (hl + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % Math.max(1, results.length);
      [...box.children].forEach((c, i) => c.classList.toggle('hl', i === hl));
    } else if (e.key === 'Enter' && results[hl]) pick(results[hl].p.id);
    else if (e.key === 'Escape') { box.hidden = true; input.blur(); }
  });
  input.addEventListener('blur', () => setTimeout(() => { box.hidden = true; }, 120));
}
