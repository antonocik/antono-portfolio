/* The one check that needs the network: every link the site points at, followed.

       node scripts/check-links.mjs          # exits non-zero on a dead link
       node scripts/check-links.mjs --slow   # five seconds between probes

   scripts/check.mjs proves the local files exist; this proves the addresses people
   land on after leaving still answer. Dead links on a portfolio are worse than missing
   ones, because they advertise themselves as work and then fail. Not run in CI: a
   three-minute network check on every push teaches everyone to ignore it. Run it before
   a CV goes out, or when a project's home moves. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://antonocik.github.io/antono-portfolio/';
const SLOW = process.argv.includes('--slow');
const TIMEOUT = 15000;

const htmlFiles = ['index.html', 'cv.html', 'notes.html', '404.html',
  ...fs.readdirSync(path.join(ROOT, 'projects')).filter((f) => f.endsWith('.html')).map((f) => `projects/${f}`),
  ...(fs.existsSync(path.join(ROOT, 'notes'))
    ? fs.readdirSync(path.join(ROOT, 'notes')).filter((f) => f.endsWith('.html')).map((f) => `notes/${f}`)
    : [])];

const seen = new Map();   // url -> the pages that point at it
for (const file of htmlFiles) {
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  for (const [, href] of src.matchAll(/href="([^"]+)"/g)) {
    if (!/^https?:/.test(href) || href.startsWith(SITE)) continue;
    if (!seen.has(href)) seen.set(href, []);
    seen.get(href).push(file);
  }
}

const probe = async (url) => {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT),
        headers: { 'user-agent': 'antono-portfolio link check' },
      });
      // a few hosts refuse HEAD outright, so a 405 falls through to GET
      if (method === 'HEAD' && (res.status === 405 || res.status === 403 || res.status === 501)) continue;
      return res.status;
    } catch (err) {
      if (method === 'GET') return err.name === 'TimeoutError' ? 'timeout' : err.message;
    }
  }
  return 'no answer';
};

const queue = [...seen.keys()].sort();
console.log(`following ${queue.length} outside link(s) found in ${htmlFiles.length} page(s)`);
const dead = [];
for (const url of queue) {
  const status = await probe(url);
  const ok = status >= 200 && status < 400;
  console.log(`  ${ok ? 'ok  ' : 'DEAD'} ${status}  ${url}`);
  if (!ok) dead.push({ url, status, pages: seen.get(url) });
  if (SLOW) await new Promise((r) => setTimeout(r, 5000));
}

if (dead.length) {
  console.error(`\n${dead.length} dead link(s):`);
  for (const { url, status, pages } of dead) console.error(`  - ${status}  ${url}\n      linked from ${[...new Set(pages)].join(', ')}`);
  process.exit(1);
}
console.log(`\nall ${queue.length} outside link(s) answer`);
