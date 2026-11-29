/* Builder Swarm (compact engine). Mark elements with data-sw="box|text|media|line".
   Start: header button or Alt+Shift+S. Esc ends early and reveals everything.
   No control bar, speed fixed at 1.5x, auto-scroll always on. */
const NAMES = ['COMPILER', 'LINTER', 'DEBUGGER', 'RUNNER', 'BUNDLER', 'PARSER', 'TESTER', 'DEPLOYER', 'GIT', 'SHELL', 'QUERY', 'CACHE', 'KERNEL', 'STACK'];
const COLORS = ['#e5323e', '#f2efeb', '#ff8a5c', '#ffd166', '#7cc6ff', '#9b8cff', '#5fe39a', '#ff6b9a'];
const SPEED = 1.5;

const CSS = `
.sw-h{opacity:0!important;transition:none!important}
.sw-show{transition:opacity .4s ease!important}
#sw{position:fixed;inset:0;z-index:500;pointer-events:none;overflow:hidden;font-family:'JetBrains Mono',ui-monospace,monospace;transition:opacity .5s}
#sw.out{opacity:0}
.sw-ag{position:absolute;left:0;top:0;will-change:transform}
.sw-ag svg{position:absolute;left:-2px;top:-2px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))}
.sw-tag{position:absolute;left:15px;top:19px;white-space:nowrap;padding:3px 7px;border-radius:2px 8px 8px 8px;background:var(--c);color:#0b0b0b;font:700 9px/1.2 'JetBrains Mono',monospace;letter-spacing:.04em}
.sw-ph{position:absolute;left:0;top:0;border:1px solid var(--c);background:rgba(242,239,235,.05)}
.sw-wh{position:absolute;left:0;top:0;padding:2px 6px;border-radius:3px;background:var(--c);color:#0b0b0b;font:700 10px/1.3 'JetBrains Mono',monospace;white-space:nowrap}
.sw-ruler{position:absolute;background:rgba(14,13,13,.92);z-index:3}
.sw-rt{left:0;right:0;top:0;height:18px;border-bottom:1px solid rgba(242,239,235,.14);background-image:repeating-linear-gradient(90deg,rgba(242,239,235,.28) 0 1px,transparent 1px 10px)}
.sw-rl{left:0;top:0;bottom:0;width:18px;border-right:1px solid rgba(242,239,235,.14);background-image:repeating-linear-gradient(180deg,rgba(242,239,235,.28) 0 1px,transparent 1px 10px)}
.sw-done{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.86);text-align:center;opacity:0;transition:opacity .6s,transform .8s cubic-bezier(.22,1,.36,1);width:min(92vw,900px)}
.sw-done::before{content:'';position:absolute;inset:-40% -10%;background:radial-gradient(ellipse at center,rgba(9,9,9,.92) 30%,transparent 70%);z-index:-1}
.sw-done.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
.sw-done h3{margin:0;font:400 clamp(44px,8.5vw,128px)/.9 'Anton',Impact,sans-serif;text-transform:uppercase;color:#f2efeb}
.sw-done h3 em{font-style:normal;color:#e5323e}
.sw-done p{margin:14px 0 0;font:600 12px 'JetBrains Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(242,239,235,.7)}
.sw-done .ok{display:inline-grid;place-items:center;width:54px;height:54px;margin-bottom:14px;border-radius:50%;background:#5fe39a;color:#0b0b0b;font:800 26px system-ui,sans-serif}
`;
const ARROW = '<svg width="20" height="24" viewBox="0 0 20 24"><path d="M2 2v18l5-4.8 3.4 7.6 3.1-1.4-3.3-7.4H17z" fill="var(--c)" stroke="#0b0b0b" stroke-width="1.4" stroke-linejoin="round"/></svg>';

export function createSwarm({ logo = '[data-logo]', finaleDelay = 0 } = {}) {
  let style = null, L = null, active = false, EP = 0, tasks = [], agents = [], raf = 0, total = 0, phase = 'build';
  const off = [];
  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); off.push(() => t.removeEventListener(ev, fn, o)); };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const ez = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const rc = (el) => el.getBoundingClientRect();
  const D = (ms) => ms / SPEED;
  const alive = (ep) => active && ep === EP;
  const div = (cls) => { const d = document.createElement('div'); d.className = cls; L.appendChild(d); return d; };
  const tween = (dur, fn, ep) => new Promise((res) => {
    const t0 = performance.now();
    const f = (now) => { if (!alive(ep)) return res(false); const t = Math.min(1, (now - t0) / dur); fn(t); t < 1 ? requestAnimationFrame(f) : res(true); };
    f(t0);
  });

  function mkAgent(i, x, y) {
    const e = div('sw-ag'); e.style.setProperty('--c', COLORS[i % COLORS.length]);
    e.innerHTML = ARROW + '<span class="sw-tag"><b></b><em style="font-style:normal;font-weight:400;opacity:.8"></em></span>';
    e.querySelector('b').textContent = NAMES[i % NAMES.length];
    const a = { i, e, x, y, busy: false, c: COLORS[i % COLORS.length], em: e.querySelector('em') };
    a.set = (nx, ny) => { a.x = nx; a.y = ny; e.style.transform = `translate3d(${nx}px,${ny}px,0)`; };
    a.set(x, y); agents.push(a); return a;
  }
  function moveTo(a, pt, ep, dur) {
    const sx = a.x, sy = a.y, p0 = pt(), dist = Math.hypot(p0.x - sx, p0.y - sy);
    dur = dur || D(Math.min(900, Math.max(240, dist * 0.7)));
    return tween(dur, (t) => { const e = ez(t), p = pt(); a.set(sx + (p.x - sx) * e, sy + (p.y - sy) * e); }, ep);
  }

  function collect() {
    const els = [...document.querySelectorAll('[data-sw]')].filter((el) => el.getClientRects().length);
    const map = new Map(); tasks = [];
    els.forEach((el) => { const t = { el, kind: el.dataset.sw, state: 'wait', parent: null, kids: [] }; map.set(el, t); tasks.push(t); });
    tasks.forEach((t) => { for (let p = t.el.parentElement; p; p = p.parentElement) if (map.has(p)) { t.parent = map.get(p); t.parent.kids.push(t); break; } });
    total = tasks.length;
  }
  const visible = (r) => r.width > 0 && r.bottom > 0 && r.top < innerHeight * 0.94 && r.right > 0 && r.left < innerWidth;
  function reveal(t, animate) {
    if (t.state === 'done') return;
    t.state = 'done'; const el = t.el; el.style.clipPath = '';
    if (animate) { el.classList.add('sw-show'); el.classList.remove('sw-h'); setTimeout(() => el.classList.remove('sw-show'), 420); }
    else el.classList.remove('sw-h');
  }
  const ready = (t) => t.state === 'wait' && (!t.parent || t.parent.state === 'done') && visible(rc(t.el));
  function pick(a) {
    let best = null, bs = Infinity;
    for (const t of tasks) { if (!ready(t)) continue; const r = rc(t.el); const s = r.top * 1.2 + Math.hypot(r.left - a.x, r.top - a.y) * 0.35; if (s < bs) { bs = s; best = t; } }
    if (best) best.state = 'claimed';
    return best;
  }
  function passBy() { for (const t of tasks) if (t.state === 'wait') { const r = rc(t.el); if (r.bottom < 0) reveal(t, false); } }

  const B = {
    async box(a, t, ep) {
      const el = t.el;
      await moveTo(a, () => { const r = rc(el); return { x: r.left, y: r.top }; }, ep); if (!alive(ep)) return;
      const ph = div('sw-ph'); ph.style.setProperty('--c', a.c); ph.style.borderRadius = getComputedStyle(el).borderRadius;
      const wh = div('sw-wh'); wh.style.setProperty('--c', a.c);
      const r0 = rc(el), dur = D(Math.min(1050, Math.max(420, (r0.width + r0.height) * 0.75)));
      await tween(dur, (k) => {
        const e = ez(k), r = rc(el), w = Math.max(1, r.width * e), h = Math.max(1, r.height * e);
        a.set(r.left + w, r.top + h);
        ph.style.transform = `translate(${r.left}px,${r.top}px)`; ph.style.width = w + 'px'; ph.style.height = h + 'px';
        wh.textContent = `${Math.round(w)} × ${Math.round(h)}`; wh.style.transform = `translate(${r.left + w + 10}px,${r.top + h + 8}px)`;
      }, ep);
      reveal(t, true); wh.remove(); ph.style.transition = 'opacity .4s'; ph.style.opacity = '0'; setTimeout(() => ph.remove(), 450);
    },
    async text(a, t, ep) {
      const el = t.el, R = () => rc(el);
      await moveTo(a, () => { const r = R(); return { x: r.left, y: r.top + 12 }; }, ep); if (!alive(ep)) return;
      el.classList.remove('sw-h'); el.style.clipPath = 'inset(0 100% 0 0)';
      const chars = Math.max(1, (el.textContent || '').length), dur = D(Math.min(1400, Math.max(260, chars * 18)));
      await tween(dur, (k) => {
        const r = R(), e = ez(k);
        // reveal row by row, then across the last row
        const rows = Math.max(1, Math.round(r.height / 24)), p = e * rows, row = Math.min(rows - 1, Math.floor(p)), frac = p - row;
        const top = (row / rows) * 100, bottom = ((row + 1) / rows) * 100;
        el.style.clipPath = `polygon(0 0,100% 0,100% ${top}%,${frac * 100}% ${top}%,${frac * 100}% ${bottom}%,0 ${bottom}%)`;
        a.set(r.left + r.width * frac, r.top + r.height * (row + 0.7) / rows);
      }, ep);
      reveal(t, false);
    },
    async media(a, t, ep) {
      const el = t.el;
      await moveTo(a, () => { const r = rc(el); return { x: r.right - 6, y: r.top }; }, ep); if (!alive(ep)) return;
      el.classList.remove('sw-h'); el.style.clipPath = 'inset(0 0 100% 0)';
      await tween(D(Math.min(900, Math.max(420, rc(el).height * 1.6))), (k) => {
        const e = ez(k), r = rc(el); el.style.clipPath = `inset(0 0 ${(100 - e * 100).toFixed(2)}% 0)`; a.set(r.right - 6, r.top + r.height * e);
      }, ep);
      reveal(t, false);
    },
    async line(a, t, ep) {
      const el = t.el;
      await moveTo(a, () => { const r = rc(el); return { x: r.left, y: r.top }; }, ep); if (!alive(ep)) return;
      await tween(D(500), (k) => { const r = rc(el); a.set(r.left + r.width * ez(k), r.top); }, ep);
      reveal(t, true);
    }
  };

  async function run(a, t) {
    const ep = EP; a.busy = true; a.em.textContent = ' · ' + t.kind;
    try { await (B[t.kind] || B.box)(a, t, ep); } catch { /* never block content */ }
    if (alive(ep)) reveal(t, true);
    a.em.textContent = ''; a.busy = false;
  }
  async function loop(a, ep) {
    while (alive(ep)) { const t = pick(a); if (t) await run(a, t); else await sleep(140); }
  }

  let stuckT = 0, tourT = 0;
  function tick() {
    if (!active) return;
    const now = performance.now(), pending = tasks.some((t) => t.state !== 'done');
    const idle = agents.every((a) => !a.busy), anyReady = tasks.some(ready);
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    if (phase === 'build') {
      agents.forEach((a, i) => { if (a.busy) return; const ang = now / 900 + i; a.set(a.x + (Math.cos(ang) * 40 + innerWidth * (0.2 + 0.6 * ((i * 0.37) % 1)) - a.x) * 0.02, a.y + (innerHeight * 0.7 - a.y) * 0.02); });
      if (pending && idle && !anyReady && !atBottom && now > tourT) { tourT = now + D(1100); scrollBy({ top: innerHeight * 0.6, behavior: 'smooth' }); }
      if (pending && idle && !anyReady && atBottom) { if (!stuckT) stuckT = now; else if (now - stuckT > 700) tasks.forEach((t) => reveal(t, true)); } else stuckT = 0;
      if (!pending) { phase = 'finale'; setTimeout(() => finale(EP), finaleDelay); }
    }
    raf = requestAnimationFrame(tick);
  }
  async function finale(ep) {
    if (!alive(ep)) return;
    const msg = div('sw-done'); msg.setAttribute('role', 'status');
    msg.innerHTML = `<span class="ok">✓</span><h3>Agents <em>finished.</em></h3><p>${total} layers built by ${agents.length} agents</p>`;
    requestAnimationFrame(() => requestAnimationFrame(() => msg.classList.add('on')));
    const t0 = performance.now();
    const spin = (now) => { if (!alive(ep) || phase !== 'finale') return; const R = Math.min(innerWidth, innerHeight) * 0.3; agents.forEach((a, i) => { const ang = now / 650 + (i / agents.length) * Math.PI * 2; a.em.textContent = ' · done ✓'; a.set(a.x + (innerWidth / 2 + Math.cos(ang) * R - a.x) * 0.12, a.y + (innerHeight / 2 + Math.sin(ang) * R * 0.78 - a.y) * 0.12); }); requestAnimationFrame(spin); };
    requestAnimationFrame(spin);
    await sleep(2000); if (!alive(ep)) return;
    scrollTo({ top: 0, behavior: 'smooth' });
    while (alive(ep) && scrollY > 4 && performance.now() - t0 < 8000) await sleep(100);
    if (!alive(ep)) return;
    msg.classList.remove('on'); phase = 'home';
    const lg = document.querySelector(logo), r = lg ? rc(lg) : { left: 40, top: 20, width: 80, height: 30 };
    await Promise.all(agents.map((a, i) => new Promise((res) => setTimeout(() => moveTo(a, () => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 }), ep, 700).then(() => { a.e.style.opacity = '0'; res(); }), i * 60))));
    if (alive(ep)) stop();
  }
  function rulers() {
    div('sw-ruler sw-rt'); div('sw-ruler sw-rl');
  }

  async function start() {
    if (active) teardown(false);
    if (!style) { style = document.createElement('style'); style.id = 'sw-css'; style.textContent = CSS; document.head.appendChild(style); }
    active = true; EP++; const ep = EP; phase = 'build'; stuckT = 0; tourT = 0;
    scrollTo({ top: 0, behavior: 'instant' });
    L = document.createElement('div'); L.id = 'sw'; document.body.appendChild(L);
    collect(); rulers();
    tasks.forEach((t) => t.el.classList.add('sw-h'));
    const lg = document.querySelector(logo); const lr = lg ? rc(lg) : { left: innerWidth / 2 - 40, top: innerHeight / 2 - 20, width: 80, height: 40 };
    const cx = lr.left + Math.min(lr.width, 60) / 2 + 6, cy = lr.top + lr.height / 2 + 26;
    const n = innerWidth < 700 ? 5 : 9;
    for (let i = 0; i < n; i++) mkAgent(i, cx, cy);
    await tween(D(1300), (k) => {
      const rad = 18 + 46 * ez(Math.min(1, k * 1.6));
      agents.forEach((a, i) => { const ang = k * Math.PI * 2.2 + (i / n) * Math.PI * 2; a.set(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.7); });
    }, ep);
    if (!alive(ep)) return;
    agents.forEach((a, i) => setTimeout(() => loop(a, ep), i * 70));
    raf = requestAnimationFrame(tick);
  }
  function teardown(fade) {
    active = false; EP++; cancelAnimationFrame(raf);
    tasks.forEach((t) => { t.el.classList.remove('sw-h', 'sw-show'); t.el.style.clipPath = ''; t.state = 'done'; });
    tasks = []; agents = [];
    const layer = L; L = null;
    if (layer) { if (fade) { layer.classList.add('out'); setTimeout(() => layer.remove(), 520); } else layer.remove(); }
  }
  function stop() { if (active) teardown(true); }

  on(window, 'keydown', (e) => {
    if (e.altKey && e.shiftKey && (e.key === 'S' || e.key === 's' || e.code === 'KeyS')) { e.preventDefault(); active ? stop() : start(); return; }
    if (active && e.key === 'Escape') stop();
  });
  on(window, 'scroll', () => active && requestAnimationFrame(passBy), { passive: true });
  window.addEventListener('pagehide', stop);

  return { start, stop, get active() { return active; }, destroy() { stop(); off.forEach((f) => f()); style?.remove(); style = null; } };
}
