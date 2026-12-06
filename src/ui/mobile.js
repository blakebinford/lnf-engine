// Phone and small-tablet layout: the same panels become sheets.
//  - Mode panel (systems, flow steps, circuits, test steps, quiz): drops down from under the mode tabs.
//    Open it by swiping down on the tabs, tapping the pill in the view, or tapping the active tab again.
//  - Details (part info, schematics): a sheet from the bottom that opens to half height when you tap a part.
//  - Controls (run, gear, speed, explode, x-ray, section): a sheet above the bottom nav.
// Only one sheet is open at a time.
const MQ = '(max-width: 820px), (max-height: 560px)';

export function setupMobile(app) {
  const mq = window.matchMedia(MQ);
  const body = document.body;
  const leftPanel = document.getElementById('left-panel');
  const rightPanel = document.getElementById('right-panel');
  const right = document.getElementById('right');
  const controls = document.getElementById('bottombar');
  const pill = document.getElementById('panel-pill');
  const tabs = document.getElementById('modes');
  const canvas = app.ctx.renderer.domElement;
  const state = { top: false, details: 'closed', controls: false };

  function apply() {
    body.classList.toggle('top-open', state.top);
    body.classList.toggle('details-peek', state.details === 'peek');
    body.classList.toggle('details-full', state.details === 'full');
    body.classList.toggle('controls-open', state.controls);
    for (const el of [leftPanel, rightPanel]) el.style.transform = '';
    document.getElementById('nav-controls')?.classList.toggle('on', state.controls);
    pill.setAttribute('aria-expanded', String(state.top));
  }
  const open = {
    top(on = true) { state.top = on; if (on) { state.details = 'closed'; state.controls = false; } apply(); },
    details(level = 'peek') { state.details = level; if (level !== 'closed') { state.top = false; state.controls = false; } apply(); },
    controls(on = !state.controls) { state.controls = on; if (on) { state.top = false; state.details = 'closed'; } apply(); },
  };
  app.mobile = { isOn: () => mq.matches, open, state };

  // ---- Drag gestures (pointer events, so they work for touch and mouse)
  function drag(el, { start, move, end }) {
    el.addEventListener('pointerdown', (e) => {
      if (!mq.matches || e.button !== 0) return;
      if (e.target.closest('button, input, select, a') && !e.target.closest('[data-drag-ok]')) return;
      const s = { y: e.clientY, t: performance.now(), moved: false, id: e.pointerId };
      start?.(s);
      // Follow the pointer on the window, so the drag keeps going after it leaves the element.
      const mv = (ev) => {
        if (ev.pointerId !== s.id) return;
        const dy = ev.clientY - s.y;
        if (!s.moved && Math.abs(dy) > 8) s.moved = true;
        if (s.moved) { ev.preventDefault(); move?.(dy, s); }
      };
      const fin = (ev) => {
        if (ev.pointerId !== s.id) return;
        window.removeEventListener('pointermove', mv);
        window.removeEventListener('pointerup', fin);
        window.removeEventListener('pointercancel', fin);
        const dy = ev.clientY - s.y, v = dy / Math.max(1, performance.now() - s.t);
        if (s.moved) {
          end?.(dy, v, s);
          // A drag is not a tap: swallow the click the browser sends after it.
          const kill = (k) => { k.stopPropagation(); k.preventDefault(); };
          window.addEventListener('click', kill, { capture: true, once: true });
          setTimeout(() => window.removeEventListener('click', kill, true), 400);
        }
      };
      window.addEventListener('pointermove', mv, { passive: false });
      window.addEventListener('pointerup', fin);
      window.addEventListener('pointercancel', fin);
    });
  }

  // Height of the flow or quiz bar, so the quick buttons sit above it.
  const banner = document.getElementById('mode-banner');
  new ResizeObserver(() => document.documentElement.style.setProperty('--banner-h', `${Math.round(banner.offsetHeight)}px`)).observe(banner);

  // Height of the top bar, so the sheets line up under it.
  const topbar = document.getElementById('topbar');
  new ResizeObserver(() => document.documentElement.style.setProperty('--top-h', `${Math.round(topbar.getBoundingClientRect().bottom)}px`)).observe(topbar);
  for (const el of [tabs, pill, document.getElementById('left-grip')]) el.dataset.dragOk = '';

  // Mode panel: swipe down on the tabs or the pill to open, swipe up on the panel's grip to close.
  for (const el of [tabs, pill]) {
    drag(el, {
      move(dy) { if (!state.top && dy > 0) leftPanel.style.transform = `translateY(calc(-100% + ${Math.min(dy, leftPanel.offsetHeight)}px))`; },
      end(dy, v) { leftPanel.style.transform = ''; if (dy > 40 || v > 0.5) open.top(true); },
    });
  }
  pill.addEventListener('click', () => open.top(!state.top));
  const grip = document.getElementById('left-grip');
  grip.addEventListener('click', () => open.top(false));
  drag(grip, {
    move(dy) { if (dy < 0) leftPanel.style.transform = `translateY(${dy}px)`; },
    end(dy, v) { leftPanel.style.transform = ''; if (dy < -40 || v < -0.5) open.top(false); else apply(); },
  });
  // Tapping the active mode tab toggles its panel; switching modes opens the new mode's panel.
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-mode]');
    if (!b || !mq.matches) return;
    if (b.dataset.mode === app.mode && b.dataset.wasActive === '1') open.top(!state.top);
    else if (b.dataset.mode === 'wiring' || b.dataset.mode === 'diagnose') open.top(true);   // these start from a list
    else if (state.top) open.top(true);                                                        // keep an open panel open
  });
  tabs.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('button[data-mode]');
    if (b) b.dataset.wasActive = b.dataset.mode === app.mode ? '1' : '0';
  }, true);

  // Details sheet: drag its header between closed, half and full height.
  const head = rightPanel.querySelector('.side-head');
  const levelY = () => ({ closed: rightPanel.offsetHeight, peek: rightPanel.offsetHeight * 0.52, full: 0 });
  drag(head, {
    move(dy) {
      const y = Math.max(0, levelY()[state.details === 'closed' ? 'peek' : state.details] + dy);
      rightPanel.style.transition = 'none';
      rightPanel.style.visibility = 'visible';
      rightPanel.style.transform = `translateY(${y}px)`;
    },
    end(dy, v) {
      rightPanel.style.transition = '';
      rightPanel.style.visibility = '';
      const L = levelY(), y = L[state.details] + dy + v * 160;
      const best = Object.entries(L).sort((a, b) => Math.abs(a[1] - y) - Math.abs(b[1] - y))[0][0];
      open.details(best);
    },
  });
  head.addEventListener('click', (e) => {
    if (!mq.matches || e.target.closest('button')) return;
    open.details(state.details === 'full' ? 'peek' : 'full');
  });

  // Open the details sheet when a tap or a panel button changes what it shows.
  let changed = false;
  new MutationObserver(() => { changed = true; }).observe(right, { childList: true, subtree: true });
  const watch = (el, { closeOnEmpty = false } = {}) => {
    el.addEventListener('pointerdown', () => { changed = false; }, true);
    el.addEventListener('click', () => {
      queueMicrotask(() => setTimeout(() => {
        if (!mq.matches) return;
        if (app.mode === 'quiz') return;                       // the quiz shows its answer in the banner
        if (changed && (app.selected || app.mode === 'wiring' || app.mode === 'diagnose')) open.details('peek');
        else if (closeOnEmpty && !app.selected && state.details !== 'closed' && app.mode === 'explore') open.details('closed');
      }, 0));
    });
  };
  watch(document.getElementById('left'));
  watch(document.getElementById('search-results'));
  app.onPicked = (id) => {
    if (!mq.matches || app.mode === 'quiz') return;
    if (id) open.details('peek');
    else if (state.details !== 'closed') open.details('closed');
  };

  // Bottom nav.
  document.querySelectorAll('#bottomnav [data-view]').forEach((b) => b.addEventListener('click', () => {
    open.details('closed');
    app.ctx.setView(b.dataset.view);
  }));
  document.getElementById('nav-reset').addEventListener('click', () => { app.resetAll(); open.top(false); });
  document.getElementById('nav-controls').addEventListener('click', () => open.controls());
  document.getElementById('hide-left').addEventListener('click', () => { if (mq.matches) open.top(false); });
  document.getElementById('hide-right').addEventListener('click', () => { if (mq.matches) open.details('closed'); });

  // Running readout: compact on phones, tap to show what is applied and holding.
  document.getElementById('viewport').addEventListener('click', (e) => {
    const sp = e.target.closest('#stroke-panel');
    if (sp && mq.matches) sp.classList.toggle('expanded');
  });

  // Keep the panel pill labeled with what the panel holds.
  const PILL = { explore: 'Systems', flow: 'Flow steps', wiring: 'Circuits', diagnose: 'Test steps', quiz: 'Quiz options' };
  app.onModeChange = (mode) => {
    pill.querySelector('span').textContent = PILL[mode] ?? 'Panel';
    if (mq.matches && state.details !== 'closed') open.details('closed');
  };

  function onChange() {
    body.classList.toggle('mobile', mq.matches);
    state.top = false; state.details = 'closed'; state.controls = false;
    apply();
    document.getElementById('hide-left').textContent = mq.matches ? 'Close' : 'Hide ‹';
    document.getElementById('hide-right').textContent = mq.matches ? 'Close' : '› Hide';
  }
  mq.addEventListener('change', onChange);
  onChange();
}
