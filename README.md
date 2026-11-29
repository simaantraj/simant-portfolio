<div align="center">

# 💻 Simant Raj | Developer Portfolio

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=22&pause=1200&color=E5323E&center=true&vCenter=true&width=700&lines=B.Tech+CSE+Student+%7C+Kolkata;Software+Development+Intern+at+BCCL;Java+%7C+Python+%7C+MySQL+%7C+Web;Building+real-world+software)](https://github.com/simaantraj)

![React](https://img.shields.io/badge/REACT-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JAVASCRIPT-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-PLAIN-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![esbuild](https://img.shields.io/badge/ESBUILD-BUNDLER-FFCF00?style=for-the-badge&logo=esbuild&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GITHUB-PAGES-222222?style=for-the-badge&logo=githubpages&logoColor=white)

[**🔗 Live Site**](https://simaantraj.github.io/simant-portfolio/) &nbsp;•&nbsp; [**💼 LinkedIn**](https://www.linkedin.com/in/simant-raj/) &nbsp;•&nbsp; [**🐙 GitHub**](https://github.com/simaantraj)

<br>

<img src="https://raw.githubusercontent.com/simaantraj/simant-portfolio/main/screenshots/swarm.gif" alt="Builder Swarm intro animation" width="760">

<sub>The Builder Swarm intro: labeled cursors rebuild the page live on the first visit.</sub>

</div>

---

## 📌 About the Project

A dark, editorial, single-page portfolio built with **React 19**, plain CSS and **esbuild**. It shows my projects, skills, experience and contact details, and opens with a live **Builder Swarm** animation where a swarm of labeled cursors rebuilds the page in front of the visitor.

The site is fully static, so it needs no backend and runs on any static host.

---

## ✨ Features

| Feature | What it does |
| --- | --- |
| 🎬 **Builder Swarm intro** | On a first desktop visit the page blanks and cursors rebuild it live, then return to the top. Replay from the header, press `Esc` to skip. |
| 🗂️ **Project portfolio** | Filter tabs with counts, search, "See all", generated pattern thumbnails. Public GitHub repos are added automatically. |
| 🧠 **Experience and craft** | Skills grouped by area, a rotating terminal-style console and an accordion timeline of roles. |
| 🔁 **Tools marquee** | Endless scrolling row of technologies with pause and "See all". |
| 🎯 **JD matcher** | Paste a job description and see which of my skills appear in it. Runs fully in the browser. |
| 🌗 **Theme and motion** | Light/Dark and Motion on/off, both remembered. Reduced-motion is respected. |
| 📱 **Responsive** | Phones, tablets and desktops, with a full-screen mobile menu. |
| 🔍 **SEO ready** | Title, description, Open Graph, Twitter tags and JSON-LD generated at build time. |

---

## 🖼️ Screenshots

<div align="center">

| Home | Projects | Mobile |
| :---: | :---: | :---: |
| <img src="https://raw.githubusercontent.com/simaantraj/simant-portfolio/main/screenshots/desktop.png" alt="Home" width="380"> | <img src="https://raw.githubusercontent.com/simaantraj/simant-portfolio/main/screenshots/work.png" alt="Projects" width="380"> | <img src="https://raw.githubusercontent.com/simaantraj/simant-portfolio/main/screenshots/mobile.png" alt="Mobile" width="170"> |

</div>

---

## 🛠️ Tech Stack

| Area | Choice |
| --- | --- |
| UI | React 19 (JSX) |
| Styling | Plain CSS with custom properties, one stylesheet |
| Bundler | esbuild |
| Fonts | Anton, Manrope, Caveat, JetBrains Mono (self-hosted via Fontsource) |
| Hosting | GitHub Pages, Netlify, Vercel or Cloudflare Pages |

---

## 📁 Project Structure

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

---

## 🚀 Getting Started

Requirements: [Node.js](https://nodejs.org) LTS.

```bash
git clone https://github.com/simaantraj/simant-portfolio.git
cd simant-portfolio
npm install
npm run dev
```

Open `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Watch mode with a local server |
| `npm run build` | Production build into `dist/` |
| `npm run build:pages` | Build, then copy the result into `docs/` for GitHub Pages |
| `npm run check` | Sanity checks (files exist, links are https, build output present) |

---

## 🎨 Customize

- **Identity and links:** `src/config/site.js`
- **Projects, skills, roles, achievements:** `src/data/profile.js`
- **Photos:** `public/assets/`
- **Swarm names and colours:** `src/motion/swarm.js`. Turn auto-play off with `autoSwarmOnFirstVisit: false` in `site.js`.

An empty value in `site.js` hides the related link or section.

---

## 🌐 Deploy

**GitHub Pages**

1. Run `npm run build:pages`.
2. Commit and push everything, including `docs/`.
3. Repo **Settings > Pages**: *Deploy from a branch*, branch `main`, folder `/docs`, then save.
4. Live at `https://simaantraj.github.io/simant-portfolio/`.

Run `npm run build:pages` and push again after every content change.

**Netlify, Vercel, Cloudflare Pages:** build command `npm run build`, publish directory `dist`.

---

## 📝 Notes

- The page calls only the GitHub API (to list public repositories). If it is blocked, the site still works.
- The visitor counter is off by default. Enable it in `site.js` after setting a real domain.

---

## 👨‍💻 Author

**Simant Raj**, B.Tech CSE student, Kolkata, India

📧 [simaantraj@gmail.com](mailto:simaantraj@gmail.com) &nbsp;•&nbsp; 💼 [LinkedIn](https://www.linkedin.com/in/simant-raj/) &nbsp;•&nbsp; 🐙 [GitHub](https://github.com/simaantraj)

<div align="center">

© 2026 Simant Raj. All rights reserved.

</div>
