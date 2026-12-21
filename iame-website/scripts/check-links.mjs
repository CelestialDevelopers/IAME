// Link checker: every internal href/src on every built page must resolve, and every #anchor must exist.
// Usage: node scripts/check-links.mjs   (run after node build.mjs)
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const files = execSync(`find "${SITE}" -name "*.html"`).toString().trim().split('\n');
const ids = new Map();
const pathOf = (f) => '/' + f.slice(SITE.length + 1).replace(/index\.html$/, '');
for (const f of files) ids.set(pathOf(f), new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));

const resolve = (url) => {
  const p = join(SITE, decodeURIComponent(url));
  if (existsSync(p) && statSync(p).isFile()) return true;
  return existsSync(join(p, 'index.html'));
};

let bad = 0, checked = 0, ext = new Set();
for (const f of files) {
  const html = readFileSync(f, 'utf8'), from = pathOf(f);
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:|upi:|data:|javascript:)/.test(raw)) { if (raw.startsWith('http')) ext.add(raw.split('?')[0]); continue; }
    if (raw === '#' || raw === '') { console.log(`✗ empty/# link on ${from}`); bad++; continue; }
    checked++;
    const [pathPart, hash] = raw.split('#');
    const target = (pathPart || from).split('?')[0];
    if (!resolve(target)) { console.log(`✗ ${from} → ${raw} (missing)`); bad++; continue; }
    if (hash && ids.has(target) && !ids.get(target).has(hash)) { console.log(`✗ ${from} → ${raw} (no #${hash})`); bad++; }
  }
}
console.log(`\nChecked ${checked} internal links across ${files.length} pages: ${bad ? bad + ' problem(s)' : 'all OK'}.`);
console.log(`External links (not fetched): ${ext.size}`);
process.exit(bad ? 1 : 0);
