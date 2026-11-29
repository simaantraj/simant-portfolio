// Copies dist/ to docs/ so GitHub Pages can serve it (Settings > Pages > main /docs).
import fs from 'node:fs';
fs.rmSync('docs', { recursive: true, force: true });
fs.cpSync('dist', 'docs', { recursive: true });
fs.writeFileSync('docs/.nojekyll', '');
console.log('Copied dist/ to docs/ for GitHub Pages');
