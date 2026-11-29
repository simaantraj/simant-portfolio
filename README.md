# Simant Raj: Portfolio

Commands: `npm install`, `npm run dev`, `npm run build` (writes `dist/`), `npm run check`.

Deploy: drag `dist/` into Netlify, or connect the repo with build command `npm run build` and publish directory `dist`.

Where to edit:
- `src/config/site.js`: name, headline, intro, contact links, accent colour, domain, swarm on/off, availability line, résumé path.
- `src/data/profile.js`: projects, tools, skills, experience, achievements, console lines, JD-matcher keywords, GitHub username.
- `src/components/Sections.jsx`: section layouts.
- `src/motion/swarm.js`: Builder Swarm (cursor names, colours).
- `public/assets/portrait.webp`: your photo. `public/docs/`: put your résumé PDF here.

Hidden for now (no data supplied): Videos, Creator/community, Lab before/after, Ways cards, credential vault, visitor counter.
After going live: set `websiteUrl` in site.js, rebuild, redeploy.

## GitHub Pages
1. `npm run build:pages` (builds and copies the site into `docs/`).
2. Commit and push everything, including `docs/`.
3. GitHub repo > Settings > Pages > Source: "Deploy from a branch", Branch: `main`, Folder: `/docs` > Save.
4. Live at `https://<username>.github.io/<repo-name>/` after a minute or two.
Run `npm run build:pages` again and push after every change.
