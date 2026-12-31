// Picture URLs in a page's HTML: point to the smaller WebP copy where scripts/optimise-images.py made one, and add a
// hash of the file (?v=…) so browsers can keep the picture for good (see the cache headers in build.mjs) and still
// fetch it again when it changes. Links to full-size photos (href) and social previews (content) keep their originals.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const PUBLIC = new URL('../public', import.meta.url).href;
const urls = new Map();
function versioned(path) {
  if (!urls.has(path)) {
    const copy = path + '.webp', use = existsSync(new URL(PUBLIC + copy)) ? copy : path, file = new URL(PUBLIC + use);
    urls.set(path, existsSync(file) ? `${use}?v=${createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8)}` : path);
  }
  return urls.get(path);
}
export const withImageUrls = (html) => html.replace(/((?:\s(?:data-)?src(?:set)?=")|url\()(\/assets\/img\/[^"?)\s]+)(?=["?)\s])/g, (m, before, path) => before + versioned(path));
