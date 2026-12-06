// Quiz mode: names a part, you click it on the engine, it keeps score.
import { h, clear } from './dom.js';
import { SYSTEMS, SYSTEM_BY_ID } from '../data/systems.js';
import { renderInfo } from './explore.js';

const SKIP = new Set(['cylinders', 'oil_gallery', 'engine_harness', 'top_cover', 'crank_sprockets', 'G102', 'G105', 'G106']);
const KEY = 'lnf-quiz-best';
const readBest = () => { try { return Number(localStorage.getItem(KEY) ?? 0) || 0; } catch { return 0; } };

export function createQuizMode(app) {
  const pool = (sys) => app.parts.filter((p) => !p.ghost && p.selectable !== false && !SKIP.has(p.id) && (!sys || p.system === sys));
  const st = { sys: null, target: null, score: 0, tries: 0, wrong: 0, streak: 0, feedback: null, revealed: false, best: readBest() };
  let timer = null;

  function next() {
    clearTimeout(timer);
    const list = pool(st.sys).filter((p) => app.view.isShown(p.id) && p.id !== st.target?.id);
    st.target = list[Math.floor(Math.random() * list.length)] ?? null;
    st.wrong = 0;
    st.revealed = false;
    st.feedback = null;
    app.view.select(null);
    render();
  }

  function render() {
    renderLeft(document.getElementById('left'));
    renderRight(document.getElementById('right'));
    renderBanner();
  }

  // Phone banner: the part to find, the answer, and the buttons, over the view.
  function renderBanner() {
    app.setBanner(h('div', { class: 'mb-quiz' },
      h('div', { class: 'mb-q' },
        h('span', { class: 'mb-kicker mono' }, `FIND  \u00b7  ${st.score} / ${st.tries}  \u00b7  streak ${st.streak}`),
        h('span', { class: 'mb-title' }, st.target ? st.target.name : 'No parts to quiz'),
        st.feedback ? h('span', { class: `mb-text feedback ${st.feedback.ok ? 'ok' : 'bad'}` }, st.feedback.text) : null),
      h('div', { class: 'mb-btns' },
        (st.feedback?.ok || st.revealed) ? h('button', { class: 'btn', onclick: () => app.mobile?.open.details('peek') }, 'Details') : h('button', { class: 'btn', onclick: () => reveal() }, 'Show me'),
        h('button', { class: 'btn primary', onclick: () => next() }, st.feedback?.ok ? 'Next' : 'Skip'))));
  }

  function renderLeft(el) {
    clear(el);
    el.append(
      h('div', { class: 'section' },
        h('h2', {}, 'Quiz'),
        h('p', { class: 'small' }, 'Find this part on the engine and click it.'),
        h('div', { class: 'quiz-target' }, st.target ? st.target.name : 'No parts to quiz'),
        st.target ? h('div', { class: 'small muted' }, `System: ${SYSTEM_BY_ID[st.target.system]?.name}`) : null,
        st.feedback ? h('p', { class: `feedback ${st.feedback.ok ? 'ok' : 'bad'}`, style: { marginTop: '12px', fontWeight: 600 } }, st.feedback.text) : null,
        h('div', { style: { display: 'flex', gap: '8px', marginTop: '16px' } },
          h('button', { class: 'btn', onclick: () => reveal() }, 'Show me'),
          h('button', { class: 'btn primary', onclick: () => next() }, st.feedback?.ok ? 'Next' : 'Skip')),
        h('div', { class: 'score', style: { marginTop: '20px' } },
          `Score ${st.score} / ${st.tries}   Streak ${st.streak}   Best streak ${st.best}`)),
      h('div', { class: 'section' },
        h('h4', {}, 'Only ask about'),
        h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } },
          h('button', { class: `chip${!st.sys ? ' on' : ''}`, onclick: () => { st.sys = null; next(); } }, 'Everything'),
          ...SYSTEMS.filter((s) => s.id !== 'context').map((s) => h('button', { class: `chip${st.sys === s.id ? ' on' : ''}`, onclick: () => { st.sys = s.id; app.view.showAll(); next(); } }, s.name)))),
      h('div', { class: 'section' },
        h('p', { class: 'small muted' }, 'Tip: use X-ray, Explode or hide systems to reach parts inside the engine. Hidden parts are not asked.')),
    );
  }

  function renderRight(el) {
    if (st.feedback?.ok || st.revealed) renderInfo(el, app, st.target.id);
    else {
      clear(el);
      el.append(h('div', { class: 'section' }, h('h2', {}, 'Part details'), h('p', { class: 'muted' }, 'Details appear after you find the part.')));
    }
  }

  function reveal() {
    if (!st.target) return;
    st.revealed = true;
    st.streak = 0;
    st.feedback = { ok: false, text: `Here it is: ${st.target.name}.` };
    app.select(st.target.id, { focus: true, reveal: true });
    render();
  }

  return {
    renderLeft, renderRight,
    enter() { app.view.focus(null); if (!st.target) next(); else render(); },
    exit() { clearTimeout(timer); app.view.select(null); app.setBanner(null); },
    onPick(id) {
      if (!id || !st.target || st.feedback?.ok) return;
      st.tries++;
      if (id === st.target.id) {
        st.score++;
        st.streak++;
        if (st.streak > st.best) { st.best = st.streak; try { localStorage.setItem(KEY, String(st.best)); } catch { /* storage unavailable */ } }
        st.feedback = { ok: true, text: `Yes! That is the ${st.target.name.toLowerCase()}.` };
        app.view.select(id);
        render();
        timer = setTimeout(next, 2600);
      } else {
        st.wrong++;
        st.streak = 0;
        const p = app.partById(id);
        st.feedback = { ok: false, text: `That is the ${p?.name.toLowerCase() ?? 'something else'}. Try again.` };
        app.view.select(id);
        if (st.wrong >= 3) { reveal(); return; }
        render();
      }
    },
  };
}
