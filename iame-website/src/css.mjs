// Inline CSS for each page: site.css and fonts.css, cut down to the rules that page can use and minified, so the first
// paint waits for no stylesheet. A rule is dropped only when every selector in it needs a class that appears neither
// in the page's HTML nor in the text of any script the page loads. Classes that scripts build from a prefix
// ('tag--' + label) are kept by that prefix. Rule order never changes. /assets/css/site.css stays the source to edit.
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

function minify(css) {
  let out = '';
  // strings and url(...) pass through untouched; comments go; other white space collapses
  for (const m of css.matchAll(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^"')]*\)|\s+|[^\s"'/u]+|[\s\S]/g)) {
    const t = m[0];
    if (t.startsWith('/*')) continue;
    out += /^\s/.test(t) ? ' ' : t;
  }
  return out;
}

// → [{ head, body }] for rules, [{ head, kids }] for @media, @supports and @container
function parse(css) {
  const nodes = [];
  let i = 0;
  while (i < css.length) {
    let j = i, quote = '';
    for (; j < css.length; j++) {
      const c = css[j];
      if (quote) { if (c === '\\') j++; else if (c === quote) quote = ''; } else if (c === '"' || c === "'") quote = c;
      else if (c === '{' || c === ';') break;
    }
    const head = css.slice(i, j).trim();
    if (j >= css.length) { if (head) throw new Error('CSS: unexpected end near ' + head.slice(0, 80)); break; }
    if (css[j] === ';') { if (head) nodes.push({ head: head + ';' }); i = j + 1; continue; }
    let k = j + 1, depth = 1;
    for (quote = ''; k < css.length && depth; k++) {
      const c = css[k];
      if (quote) { if (c === '\\') k++; else if (c === quote) quote = ''; } else if (c === '"' || c === "'") quote = c;
      else if (c === '{') depth++; else if (c === '}') depth--;
    }
    if (depth) throw new Error('CSS: unclosed block ' + head.slice(0, 80));
    const inner = css.slice(j + 1, k - 1).trim();
    nodes.push(/^@(media|supports|container)\b/.test(head) ? { head, kids: parse(inner) } : { head, body: inner });
    i = k;
  }
  return nodes;
}

// The classes a selector cannot match without: those outside :not(), :is(), :where(), :has() and [attribute] tests.
function needs(selector) {
  let s = selector.replace(/\[[^\]]*\]/g, ''), prev;
  do { prev = s; s = s.replace(/\([^()]*\)/g, ''); } while (s !== prev);
  return [...s.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map((m) => m[1]);
}
function splitSelectors(head) {
  const out = []; let depth = 0, from = 0;
  for (let i = 0; i < head.length; i++) {
    if (head[i] === '(' || head[i] === '[') depth++; else if (head[i] === ')' || head[i] === ']') depth--;
    else if (head[i] === ',' && !depth) { out.push(head.slice(from, i)); from = i + 1; }
  }
  return out.concat(head.slice(from)).map(needs);
}

let sheet, faces;
const scriptTokens = new Map();
const tokensOf = (text) => text.match(/[\w-]+/g) || [];

function load() {
  const prep = (nodes) => nodes.map((n) => (n.kids ? { ...n, kids: prep(n.kids) } : { ...n, sel: n.head.startsWith('@') ? null : splitSelectors(n.head) }));
  sheet = prep(parse(minify(read('public/assets/css/site.css'))));
  faces = parse(minify(read('src/fonts.css'))).map((n) => ({ css: `${n.head}{${n.body}}`, family: n.body.match(/font-family: ?'([^']+)'/)[1] }));
}

export function pageCss(html, scripts) {
  if (!sheet) load();
  const have = new Set(), prefixes = new Set();
  for (const m of html.matchAll(/\bclass="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) have.add(c);
  for (const s of scripts) {
    if (!scriptTokens.has(s)) scriptTokens.set(s, tokensOf(read('public/assets/js/' + s)));
    for (const t of scriptTokens.get(s)) { have.add(t); if (/[a-z]-+$/i.test(t)) prefixes.add(t); }
  }
  const known = (c) => have.has(c) || [...prefixes].some((p) => c.startsWith(p));
  const keep = (nodes) => nodes.map((n) => {
    if (n.kids) { const inner = keep(n.kids); return inner && `${n.head}{${inner}}`; }
    if (n.body === undefined) return n.head;
    return !n.sel || n.sel.some((classes) => classes.every(known)) ? `${n.head}{${n.body.replace(/;$/, '').replace(/; /g, ';')}}` : '';
  }).join('');
  const css = keep(sheet);
  const used = (family) => css.includes(`'${family}'`) || html.includes(family);
  return faces.filter((f) => used(f.family)).map((f) => f.css).join('') + css;
}

const fontFile = (re) => read('src/fonts.css').match(re)[0];
// The two fonts of every page's first screen
export const preloadFonts = [fontFile(/\/assets\/fonts\/geist-latin-(?!ext)[\w]+\.woff2/), fontFile(/\/assets\/fonts\/literata-latin-(?!ext)[\w]+\.woff2/)];
