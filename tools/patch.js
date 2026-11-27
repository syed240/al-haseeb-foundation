// Adds tools/overrides.css to every mirrored page. Safe to run repeatedly.
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '..');
fs.copyFileSync(path.join(__dirname, 'overrides.css'), path.join(SITE, 'overrides.css'));
const LINK = '<link rel="stylesheet" href="/overrides.css"/>';
let n = 0;
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) { walk(f); continue; }
    if (e.name !== 'index.html') continue;
    let h = fs.readFileSync(f, 'utf8');
    if (h.includes('/overrides.css')) continue;
    h = h.replace('</head>', LINK + '</head>');
    fs.writeFileSync(f, h); n++;
  }
}
['en', 'ur'].forEach(l => walk(path.join(SITE, l)));
console.log('patched', n, 'pages');
