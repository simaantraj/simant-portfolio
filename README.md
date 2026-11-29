<div align="center">

# Simant Raj | Developer Portfolio

A dark, editorial, single-page portfolio with a live "Builder Swarm" intro animation.
Built with React 19, plain CSS and esbuild. Static output, no backend.

**[Live site](https://simaantraj.github.io/REPO-NAME/)** &nbsp;|&nbsp; [LinkedIn](https://www.linkedin.com/in/simant-raj/) &nbsp;|&nbsp; [GitHub](https://github.com/simaantraj)

![Desktop preview](https://raw.githubusercontent.com/simaantraj/REPO-NAME/main/screenshots/desktop.png)

</div>

---

## Highlights

- **Builder Swarm intro.** On a first desktop visit, the page blanks and a swarm of labeled cursors rebuilds it live, then returns to the top. It can be replayed from the header, and `Esc` skips it.
- **Project portfolio.** Filter tabs with counts, search, a "See all" toggle, and generated pattern thumbnails. New public repos from GitHub are added automatically.
- **Experience and craft.** Skills grouped by area, a rotating terminal-style console, and an accordion timeline of roles.
- **Tools marquee.** Endless scrolling row of technologies with pause and "See all".
- **Job description matcher.** Paste a job description and see which of my skills appear in it. It runs fully in the browser and sends nothing anywhere.
- **Theme and motion controls.** Light/Dark and Motion on/off, both remembered. Reduced-motion preferences are respected.
- **Responsive.** Built for phones, tablets and desktops, with a full-screen mobile menu.
- **SEO ready.** Title, description, Open Graph, Twitter tags and JSON-LD are generated at build time from one config file.

| Projects | Mobile |
| --- | --- |
| ![Projects section](https://raw.githubusercontent.com/simaantraj/REPO-NAME/main/screenshots/work.png) | <img src="https://raw.githubusercontent.com/simaantraj/REPO-NAME/main/screenshots/mobile.png" alt="Mobile preview" width="260"> |

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19 (JSX) |
| Styling | Plain CSS with custom properties, one stylesheet |
| Bundler | esbuild |
| Fonts | Anton, Manrope, Caveat, JetBrains Mono, self-hosted via Fontsource |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages) |

## Getting started

Requirements: [Node.js](https://nodejs.org) LTS.

```bash
git clone https://github.com/simaantraj/REPO-NAME.git
cd REPO-NAME
npm install
npm run dev
```

Then open `http://localhost:5173`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Watch mode with a local server |
| `npm run build` | Production build into `dist/` |
| `npm run build:pages` | Build, then copy the result into `docs/` for GitHub Pages |
| `npm run check` | Sanity checks (files exist, links are https, build output present) |

## Project structure

```
.
├── index.html               # template; the build injects SEO tags
├── scripts/
│   ├── build.mjs            # esbuild bundle, copy public/, write dist/index.html
│   ├── check.mjs            # sanity checks
│   └── pages.mjs            # dist/ -> docs/ for GitHub Pages
├── public/assets/           # portrait and other images
├── src/
│   ├── main.jsx             # app shell: theme, motion, reveal, swarm
│   ├── config/site.js       # identity, contact links, preferences
│   ├── data/profile.js      # projects, tools, skills, experience, achievements
│   ├── components/          # Header, Hero, Work, Tools, Craft, Journey, Life, Contact, Footer
│   ├── motion/swarm.js      # Builder Swarm engine
│   └── styles.css
├── screenshots/             # images used in this README
└── docs/                    # built site served by GitHub Pages
```

## Customize

- **Identity and links:** `src/config/site.js` (name, headline, intro, contact links, accent colour, availability line, résumé path).
- **Content:** `src/data/profile.js` (projects, tools, skills, roles, achievements, GitHub username for auto-added repos).
- **Photos:** replace files in `public/assets/`.
- **Swarm:** `src/motion/swarm.js` (cursor names and colours). Turn the auto-play off with `autoSwarmOnFirstVisit: false` in `site.js`.

An empty value in `site.js` hides the related link or section.

## Deploy

### GitHub Pages

1. Run `npm run build:pages`.
2. Commit and push everything, including `docs/`.
3. In the repo go to **Settings > Pages**, choose **Deploy from a branch**, set branch `main` and folder `/docs`, then save.
4. The site goes live at `https://<username>.github.io/<repo-name>/` after a minute or two.

Run `npm run build:pages` again and push after every content change.

### Netlify, Vercel or Cloudflare Pages

Build command `npm run build`, publish directory `dist`.

After going live on your own domain, set `websiteUrl` in `src/config/site.js`, then rebuild and redeploy.

## Notes

- The page makes network requests only to the GitHub API (to list public repositories). If it is blocked, the page works normally without it.
- The visitor counter is disabled by default. Enable it in `site.js` after setting a real domain.

## Contact

**Simant Raj**, B.Tech CSE student, Kolkata, India

- Email: [simaantraj@gmail.com](mailto:simaantraj@gmail.com)
- LinkedIn: [simant-raj](https://www.linkedin.com/in/simant-raj/)
- GitHub: [simaantraj](https://github.com/simaantraj)

© 2026 Simant Raj. All rights reserved.
