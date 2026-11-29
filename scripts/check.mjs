import fs from 'node:fs';
import path from 'node:path';
import { site } from '../src/config/site.js';
let bad = 0; const fail = (m) => { console.error('FAIL', m); bad++; };
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(path.join(d, f.name)) : [path.join(d, f.name)]));
// 1. no reference-owner strings in source
for (const f of walk('src')) { const t = fs.readFileSync(f, 'utf8').toLowerCase(); for (const w of ['atifsportfolio', 'atif ']) if (t.includes(w)) fail(`${f} contains "${w}"`); }
// 2. referenced local files exist
const need = [site.identity.portrait, site.identity.resume, site.seo.ogImage].filter(Boolean);
for (const p of need) if (!fs.existsSync(path.join('public', p))) fail('missing public/' + p);
// 3. external links are https
for (const [k, v] of Object.entries(site.contact)) if (v && k !== 'email' && !v.startsWith('https://')) fail(`contact.${k} is not https`);
// 4. build output
for (const f of ['dist/index.html', 'dist/assets/app.js', 'dist/assets/app.css']) if (!fs.existsSync(f)) fail('missing ' + f + ' (run npm run build first)');
console.log(bad ? `${bad} check(s) failed` : 'All checks passed'); process.exit(bad ? 1 : 0);
