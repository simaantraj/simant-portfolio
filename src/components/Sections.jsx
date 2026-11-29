import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context.js';
import { PROJECTS, GH_USER, TOOLS, SKILL_GROUPS, SOFT, STATS, ROLES, ACHIEVEMENTS, CP, SKS, PERSONAL } from '../data/profile.js';

const ext = { target: '_blank', rel: 'noopener noreferrer' };
const Dot = () => <span className="dot">.</span>;
const Kicker = ({ n, children }) => <p className="kicker" data-sw="text">{n} / {children}</p>;

export function Header() {
  const { site, theme, setTheme, motion, setMotion, playSwarm } = useApp();
  const [open, setOpen] = useState(false);
  const links = [['work', 'Work'], ['craft', 'Craft'], ['journey', 'Journey'], ['contact', 'Contact']];
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const k = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [open]);
  return (
    <>
    <header className="hdr">
      <div className="prog" id="prog" />
      <div className="wrap hdr-in">
        <a href="#top" className="logo" data-logo aria-label="Back to top">{site.identity.displayName}<Dot /></a>
        <nav className="nav" aria-label="Primary">
          {links.map(([id, l]) => <a key={id} href={'#' + id} className={active === id ? 'on' : ''}>{l}</a>)}
        </nav>
        <div className="ctrls">
          <button className="pill acc" onClick={playSwarm} title="Replay the builder swarm (Alt+Shift+S)"><span className="lbl">Swarm</span><span aria-hidden="true">▶</span></button>
          <button className="pill" aria-pressed={motion} onClick={() => setMotion(!motion)} title="Motion on/off"><span className="lbl">Motion {motion ? 'on' : 'off'}</span><span aria-hidden="true">◐</span></button>
          <button className="pill" aria-pressed={theme === 'light'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Light / dark"><span className="lbl">{theme === 'dark' ? 'Light' : 'Dark'}</span><span aria-hidden="true">☼</span></button>
          {site.contact.email && <a className="btn solid sm hide-m" href="#contact">Hire me</a>}
          <button className="pill menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        </div>
      </div>
    </header>
      {open && (
        <div className="mmenu" role="dialog" aria-label="Menu">
          {links.map(([id, l], i) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}><small>0{i + 1}</small>{l}</a>)}
          <button className="btn solid" onClick={() => { setOpen(false); playSwarm(); }}>Play swarm</button>
        </div>
      )}
    </>
  );
}

export function Hero() {
  const { site, motion } = useApp();
  const id = site.identity, c = site.contact;
  const [nums, setNums] = useState(STATS.map(([v]) => v));
  const ref = useRef(null);
  useEffect(() => {
    if (!motion) { setNums(STATS.map(([v]) => v)); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const f = (now) => { const k = Math.min(1, (now - t0) / 1200);
        setNums(STATS.map(([v]) => { const n = parseFloat(v); if (isNaN(n)) return v; const cur = n * (1 - Math.pow(1 - k, 3)); return k >= 1 ? v : (v.includes('.') ? cur.toFixed(2) : Math.round(cur) + (v.includes('+') ? '+' : '')); }));
        k < 1 && requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }, { threshold: 0.3 });
    ref.current && io.observe(ref.current); return () => io.disconnect();
  }, [motion]);
  return (
    <section id="top" className="hero" ref={ref}>
      <div className="bgword" aria-hidden="true">PORTFOLIO</div>
      <div className="wrap">
        <div className="hero-top">
          <p className="kicker" data-sw="text">{id.profession}{id.roleLine2 ? ' / ' + id.roleLine2 : ''}</p>
          {id.availability && <span className="avail" data-sw="box"><i /> {id.availability}</span>}
        </div>
        <div className="hero-grid">
          <div className="hero-l">
            <p className="script" data-sw="text">Hello, I'm</p>
            <h1 className="name" data-sw="text">{id.fullName.split(' ').map((w, i, a) => <span key={i}>{w}{i === a.length - 1 && <Dot />}<br /></span>)}</h1>
            <p className="tag" data-sw="text">{id.headline[0]} {id.headline[1]}</p>
            <p className="intro" data-sw="text">{id.intro}</p>
            <div className="cta">
              <a className="btn solid" href="#work" data-sw="box">See my work <b>→</b></a>
              {id.resume ? <a className="btn ghost" href={id.resume} {...ext} data-sw="box">Résumé <b>→</b></a> : c.github && <a className="btn ghost" href={c.github} {...ext} data-sw="box">GitHub <b>→</b></a>}
            </div>
            {id.location && <p className="loc" data-sw="text">◉ {id.location}</p>}
          </div>
          <div className="hero-c">
            <div className="orbit" aria-hidden="true" />
            <div className="ring" data-sw="media"><img src={id.portrait} alt={id.portraitAlt} width="420" height="420" /></div>
            <span className="chip c1" data-sw="box">BUILDING</span>
            <span className="chip c2" data-sw="box">ACTIVE</span>
            <div className="now" data-sw="box"><small>Currently</small>B.Tech CSE at RCCIIT</div>
          </div>
          <div className="hero-r">
            <div className="badge" data-sw="box">Built to be used</div>
            <ul className="stats">
              {STATS.map(([, l], i) => <li key={l} data-sw="box"><strong>{nums[i]}</strong><span>{l}</span></li>)}
            </ul>
          </div>
        </div>
        <div className="hero-bot">
          <a href="#work" data-sw="text">▶ See the work</a>
          <span data-sw="text">Scroll to discover ↓</span>
          <span data-sw="text">2023 to 2027</span>
        </div>
      </div>
    </section>
  );
}

function pattern(cat) {
  let h = 0; for (const ch of cat) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return 'p' + (h % 5);
}

export function Work() {
  const [filter, setFilter] = useState('All');
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const [extra, setExtra] = useState([]);
  useEffect(() => {
    if (!GH_USER) return;
    fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed`).then((r) => (r.ok ? r.json() : [])).then((rs) => {
      if (!Array.isArray(rs)) return;
      const known = PROJECTS.map((p) => (p.link || '').toLowerCase());
      setExtra(rs.filter((r) => !r.fork && !r.archived && !known.includes((r.html_url || '').toLowerCase()))
        .map((r) => ({ cat: 'GitHub', s: 'pub', l: 'Public', t: r.name.replace(/[-_]/g, ' '), d: r.description || 'Public repository on GitHub.', stack: r.language ? [r.language] : [], link: r.html_url })));
    }).catch(() => {});
  }, []);
  const list = useMemo(() => [...PROJECTS, ...extra].sort((a, b) => (a.s === 'pub' ? 0 : 1) - (b.s === 'pub' ? 0 : 1)), [extra]);
  const cats = [...new Set(list.map((p) => p.cat))].filter((c) => c !== 'GitHub');
  const tabs = ['All', ...cats, 'Public'];
  const count = (t) => list.filter((p) => (t === 'All' ? true : t === 'Public' ? p.s === 'pub' : p.cat === t)).length;
  const shown = list.filter((p) => (filter === 'All' ? true : filter === 'Public' ? p.s === 'pub' : p.cat === filter))
    .filter((p) => (p.t + p.cat + p.d + p.stack.join(' ')).toLowerCase().includes(q.toLowerCase()));
  const vis = all ? shown : shown.slice(0, 6);
  return (
    <section id="work" className="sec">
      <div className="wrap">
        <Kicker n="01">Project portfolio</Kicker>
        <h2 className="h2" data-sw="text">Built to be used<Dot /></h2>
        <div className="bar" data-sw="box">
          <div className="tabs" role="group" aria-label="Filter projects">
            {tabs.map((t) => <button key={t} aria-pressed={filter === t} onClick={() => { setFilter(t); setAll(false); }}>{t} <small>{count(t)}</small></button>)}
          </div>
          <input type="search" placeholder="Search projects" aria-label="Search projects" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="grid">
          {vis.map((p) => {
            const Tag = p.link ? 'a' : 'div';
            return (
              <Tag key={p.t + p.cat} className="card rv" {...(p.link ? { href: p.link, ...ext } : {})} data-sw="box">
                <div className={'thumb ' + pattern(p.cat)}><span className="cat">{p.cat}</span><span className={'st ' + p.s}>{p.l}</span><h3>{p.t}</h3></div>
                <div className="cbody"><p>{p.d}</p><div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  <span className="open">{p.link ? 'Open on GitHub ↗' : 'Private project'}</span></div>
              </Tag>
            );
          })}
        </div>
        {!vis.length && <p className="empty">No project matches that search. Try another keyword.</p>}
        {!all && shown.length > 6 && <button className="btn ghost center" onClick={() => setAll(true)}>See all ({shown.length}) <b>→</b></button>}
      </div>
    </section>
  );
}

export function Tools() {
  const [paused, setPaused] = useState(false);
  const [all, setAll] = useState(false);
  return (
    <section className="sec tools" aria-label="Tools">
      <div className="wrap tools-h">
        <h2 className="h3" data-sw="text">The tools I trust<Dot /></h2>
        <div><button className="pill" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button> <button className="pill" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Hide' : 'See all'}</button></div>
      </div>
      {all ? <div className="wrap wrapped">{TOOLS.map((t) => <span key={t}>{t}</span>)}</div> : (
        <div className="marq" data-sw="box"><div className={'track' + (paused ? ' paused' : '')}>{[...TOOLS, ...TOOLS].map((t, i) => <span key={i} aria-hidden={i >= TOOLS.length}>{t}</span>)}</div></div>
      )}
    </section>
  );
}

export function Craft() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % CP.length), 3000); return () => clearInterval(t); }, []);
  return (
    <section id="craft" className="sec">
      <div className="wrap">
        <Kicker n="02">Experience and craft</Kicker>
        <h2 className="h2" data-sw="text">Skills with proof<Dot /></h2>
        <div className="craft">
          <div className="skills">
            {SKILL_GROUPS.map(([g, items]) => (
              <div key={g} className="sg rv" data-sw="box"><h3>{g}</h3><div className="chips">{items.map((s) => <span key={s}>{s}</span>)}</div></div>
            ))}
          </div>
          <div className="side">
            <div className="console rv" data-sw="box" aria-live="off">
              <p className="dots"><i /><i /><i /></p>
              <p className="cmd">$ {CP[i][0]}</p>
              <p className="res">{CP[i][1]}</p>
            </div>
            <div className="soft rv" data-sw="box"><h3>Working style</h3><div className="chips">{SOFT.map((s) => <span key={s}>{s}</span>)}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  const [open, setOpen] = useState(0);
  return (
    <section id="journey" className="sec">
      <div className="wrap">
        <Kicker n="03">Journey</Kicker>
        <h2 className="h2" data-sw="text">Where I have built<Dot /></h2>
        <div className="jgrid">
          <div className="acc-list">
            {ROLES.map((r, i) => (
              <div key={r.org} className={'acc rv' + (open === i ? ' open' : '')} data-sw="box">
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span><small>{r.when}</small><b>{r.title}</b><em>{r.org}</em></span><i>{open === i ? '−' : '+'}</i>
                </button>
                {open === i && <div className="acc-b"><ul>{r.pts.map((p) => <li key={p}>{p}</li>)}</ul><div className="chips">{r.tags.map((t) => <span key={t}>{t}</span>)}</div>{r.link && <a className="lnk" href={r.link} {...ext}>View the code ↗</a>}</div>}
              </div>
            ))}
          </div>
          <div className="ach">
            {ACHIEVEMENTS.map(([t, d]) => <div key={t} className="tile rv" data-sw="box"><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Life() {
  if (!PERSONAL) return null;
  return (
    <section id="life" className="sec">
      <div className="wrap life">
        <figure className="shot" data-sw="media"><img src={PERSONAL.img} alt={PERSONAL.alt} loading="lazy" width="1100" height="1467" /></figure>
        <div>
          <Kicker n="04">Beyond code</Kicker>
          <h2 className="h2" data-sw="text">{PERSONAL.title}<Dot /></h2>
          <p className="intro" data-sw="text">{PERSONAL.text}</p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { site } = useApp();
  const c = site.contact;
  const [jd, setJd] = useState('');
  const [res, setRes] = useState(null);
  const [o, setO] = useState('');
  const rows = [['Email', c.email, 'mailto:' + c.email], ['LinkedIn', c.linkedin, c.linkedin], ['GitHub', c.github, c.github], ['Location', site.identity.location, '']].filter((r) => r[1]);
  const match = () => {
    const t = jd.toLowerCase(); if (!t.trim()) { setRes(null); return; }
    const hits = SKS.filter((k) => new RegExp('(^|[^a-z0-9+])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9+])').test(t));
    setRes({ pct: Math.round((hits.length / SKS.length) * 100), hits: hits.slice(0, 12), n: hits.length });
  };
  return (
    <section id="contact" className="sec">
      <div className="wrap">
        <Kicker n="05">Contact</Kicker>
        <h2 className="h2" data-sw="text">Let's build something<Dot /></h2>
        <div className="cgrid">
          <ul className="rows">
            {rows.map(([l, v, h]) => <li key={l} className="rv" data-sw="box"><small>{l}</small>{h ? <a href={h} {...(h.startsWith('mailto') ? {} : ext)}>{v.replace(/^https?:\/\/(www\.)?/, '')}</a> : <span>{v}</span>}</li>)}
          </ul>
          <div className="accs">
            <div className={'acc rv' + (o === 'a' ? ' open' : '')} data-sw="box">
              <button aria-expanded={o === 'a'} onClick={() => setO(o === 'a' ? '' : 'a')}><span><b>30-second brief</b></span><i>{o === 'a' ? '−' : '+'}</i></button>
              {o === 'a' && <div className="acc-b"><ul><li>B.Tech CSE student (2023 to 2027) at RCCIIT, Kolkata.</li><li>Software Development Intern at BCCL: Java REST APIs, MySQL, Git, Agile.</li><li>Reached Round 2 of Venture X among 100+ teams.</li></ul><div className="chips"><span>Java</span><span>Python</span><span>MySQL</span><span>Git</span></div></div>}
            </div>
            <div className={'acc rv' + (o === 'b' ? ' open' : '')} data-sw="box">
              <button aria-expanded={o === 'b'} onClick={() => setO(o === 'b' ? '' : 'b')}><span><b>Job description matcher</b></span><i>{o === 'b' ? '−' : '+'}</i></button>
              {o === 'b' && <div className="acc-b"><textarea rows="5" placeholder="Paste a job description" aria-label="Job description" value={jd} onChange={(e) => setJd(e.target.value)} />
                <button className="btn solid sm" onClick={match}>Check match</button>
                {res && <p className="mres"><b>{res.pct}%</b> of my skills appear ({res.n}/{SKS.length}). {res.hits.length ? 'Matches: ' + res.hits.join(', ') : 'No matches found.'}</p>}
                <small className="muted">Runs in your browser. Nothing is sent anywhere.</small></div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { site } = useApp();
  const c = site.contact;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="giant" aria-hidden="true" data-sw="text">{site.identity.fullName.toUpperCase()}<span>.</span></div>
        <div className="foot-row">
          <p>© {new Date().getFullYear()} {site.copyrightHolder}. All rights reserved.</p>
          <div className="soc">
            {c.github && <a href={c.github} {...ext}>GitHub</a>}{c.linkedin && <a href={c.linkedin} {...ext}>LinkedIn</a>}{c.email && <a href={'mailto:' + c.email}>Email</a>}
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
