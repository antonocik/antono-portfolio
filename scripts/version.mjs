/* Stamps the hand-written pages' stylesheet and script references with one
   token, so a deploy is never served from a cache. Generated pages are rebuilt
   wholesale, so they carry no version.

       node scripts/version.mjs            # uses the current commit's short SHA
       node scripts/version.mjs 2026-12-24 # or a token of your own

   Run it just before committing a change to css/ or js/. */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const token = process.argv[2] || execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim();

const PAGES = ['index.html', '404.html'];
const stamp = (src) =>
  src.replace(
    /((?:href|src)=")((?:\.\/)?(?:css|js)\/[a-z0-9._-]+\.(?:css|js))(?:\?[^"]*)?(")/g,
    (_, open, url, close) => `${open}${url}?v=${token}${close}`,
  );

let changed = 0;
for (const page of PAGES) {
  const file = path.join(ROOT, page);
  const before = fs.readFileSync(file, 'utf8');
  const after = stamp(before);
  if (after !== before) {
    fs.writeFileSync(file, after);
    changed += 1;
  }
}
console.log(`${changed ? `stamped ${changed} page(s)` : `${PAGES.length} page(s) already`} at v=${token}`);
