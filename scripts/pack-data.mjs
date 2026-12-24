/* Gzips the catalogue the Radar page loads. GitHub Pages serves .json
   uncompressed, so the 1.3 MB list arrives as 1.3 MB; the browser unpacks this
   copy instead (DecompressionStream) and falls back to the plain file.

   Run after refreshing data/catalog.json:  node scripts/pack-data.mjs */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

for (const file of ['data/catalog.json']) {
  const src = path.join(ROOT, file);
  const raw = fs.readFileSync(src);
  const gz = zlib.gzipSync(raw, { level: 9 });
  fs.writeFileSync(`${src}.gz`, gz);
  console.log(`${file}: ${(raw.length / 1024).toFixed(0)} KB -> ${(gz.length / 1024).toFixed(0)} KB gzipped`);
}
