import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { site } from '../src/config/site.js';

const watch = process.argv.includes('--watch');
const out = 'dist';
const opts = {
  entryPoints: { app: 'src/main.jsx' }, bundle: true, minify: !watch, sourcemap: watch, outdir: out + '/assets',
  loader: { '.woff2': 'file', '.woff': 'file' }, assetNames: '[name]-[hash]', jsx: 'automatic',
  define: { 'process.env.NODE_ENV': JSON.stringify(watch ? 'development' : 'production') }, logLevel: 'info'
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function copy(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, f.name), d = path.join(dst, f.name);
    f.isDirectory() ? copy(s, d) : fs.copyFileSync(s, d);
  }
}
function html() {
  const { identity: id, contact: c, seo } = site;
  const title = `${id.fullName} | ${id.profession}`;
  const url = site.websiteUrl.replace(/\/$/, '');
  const img = url ? `${url}/${seo.ogImage}` : seo.ogImage;
  const initials = id.fullName.split(' ').map((w) => w[0]).join('').slice(0, 2);
  const fav = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='${site.appearance.accent}'/><text x='32' y='43' font-size='30' font-family='Impact,sans-serif' text-anchor='middle' fill='white'>${initials}</text></svg>`;
  const sameAs = [c.linkedin, c.github, c.youtube, c.instagram, c.x, c.facebook].filter(Boolean);
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: id.fullName, jobTitle: id.profession, ...(url && { url }), ...(c.email && { email: c.email }), ...(id.location && { address: id.location }), ...(sameAs.length && { sameAs }) };
  const meta = [
    `<title>${esc(title)}</title>`, `<meta name="description" content="${esc(seo.description)}">`,
    url && `<link rel="canonical" href="${url}/">`,
    `<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(seo.description)}"><meta property="og:image" content="${esc(img)}">`,
    url && `<meta property="og:url" content="${url}/">`,
    `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(seo.description)}">`,
    `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(fav)}">`,
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>`
  ].filter(Boolean).join('\n');
  return fs.readFileSync('index.html', 'utf8').replace('<!--META-->', meta);
}
async function build() {
  fs.rmSync(out, { recursive: true, force: true });
  await esbuild.build(opts);
  copy('public', out);
  fs.writeFileSync(out + '/index.html', html());
  console.log('Built to dist/');
}
if (watch) {
  const ctx = await esbuild.context({ ...opts, plugins: [{ name: 'html', setup(b) { b.onEnd(() => { fs.mkdirSync(out, { recursive: true }); copy('public', out); fs.writeFileSync(out + '/index.html', html()); }); } }] });
  await ctx.watch(); const s = await ctx.serve({ servedir: out, port: 5173 }); console.log('Dev server: http://localhost:' + s.port);
} else await build();
