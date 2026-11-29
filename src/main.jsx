import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/anton/400.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/700.css';
import '@fontsource/caveat/400.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles.css';
import { site } from './config/site.js';
import { AppCtx } from './context.js';
import { createSwarm } from './motion/swarm.js';
import { Header, Hero, Work, Tools, Craft, Journey, Life, Contact, Footer } from './components/Sections.jsx';

const sk = site.storageKey;
const read = (k, d) => { try { return localStorage.getItem(sk + '-' + k) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(sk + '-' + k, v); } catch { /* blocked */ } };
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function App() {
  const [theme, setTheme] = useState(read('theme', site.appearance.theme));
  const [motion, setMotion] = useState(read('motion', reduced ? 'off' : 'on') === 'on');
  const swarm = useRef(null);

  useEffect(() => { document.documentElement.dataset.theme = theme; write('theme', theme); }, [theme]);
  useEffect(() => { document.documentElement.classList.toggle('nomo', !motion); write('motion', motion ? 'on' : 'off'); if (!motion) swarm.current?.stop(); }, [motion]);
  useEffect(() => { document.documentElement.style.setProperty('--red', site.appearance.accent); }, []);

  // reveal observer + mutation observer for later-rendered cards
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.rv').forEach((e) => e.classList.add('vis')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: 0.12 });
    const scan = () => document.querySelectorAll('.rv:not(.vis)').forEach((e) => io.observe(e));
    scan(); const mo = new MutationObserver(scan); mo.observe(document.body, { childList: true, subtree: true });
    const bar = document.getElementById('prog');
    const sc = () => { const h = document.documentElement.scrollHeight - innerHeight; if (bar) bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
    addEventListener('scroll', sc, { passive: true }); sc();
    return () => { io.disconnect(); mo.disconnect(); removeEventListener('scroll', sc); };
  }, []);

  useEffect(() => {
    swarm.current = createSwarm({ logo: '[data-logo]', finaleDelay: site.preferences.swarmFinaleDelayMs });
    const flag = sk + '-swarm-seen';
    let seen = false; try { seen = !!sessionStorage.getItem(flag); } catch { /* */ }
    const desktop = matchMedia('(pointer:fine)').matches && innerWidth >= 900;
    if (site.preferences.autoSwarmOnFirstVisit && !seen && desktop && motion && !reduced) {
      try { sessionStorage.setItem(flag, '1'); } catch { /* */ }
      requestAnimationFrame(() => swarm.current.start());
    }
    return () => swarm.current.destroy();
  }, []);

  const playSwarm = useCallback(() => { if (motion) swarm.current?.start(); }, [motion]);
  const ctx = useMemo(() => ({ site, theme, setTheme, motion, setMotion, playSwarm }), [theme, motion, playSwarm]);
  return (
    <AppCtx.Provider value={ctx}>
      <Header />
      <main><Hero /><Work /><Tools /><Craft /><Journey /><Life /><Contact /></main>
      <Footer />
    </AppCtx.Provider>
  );
}
createRoot(document.getElementById('root')).render(<App />);
