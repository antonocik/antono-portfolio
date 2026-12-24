/* Re-encodes the heavy pictures: the book covers on the Library shelf and
   Ronie's backdrop. Only writes a file when the new one is smaller.

   Needs sharp (not a dependency of the site itself):
       npm i -g sharp     # or run it from a folder that has sharp installed

       node scripts/optimise-images.mjs */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const sharp = require(process.env.SHARP_PATH || 'sharp');

const JOBS = [
  { dir: 'img/covers', width: 640, quality: 72 },
  { dir: 'img/covers/shelf', width: 520, quality: 72 },
  { dir: 'img/projects', width: 1400, quality: 74 },
  { dir: 'img/tunnel', width: 1000, quality: 72 },
  { files: ['img/ronie-bg.webp', 'img/ronie-bg-lit.webp'], width: 1600, quality: 64 },
];

let saved = 0;

async function shrink(file, width, quality) {
  const before = fs.statSync(file).size;
  const out = await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6 }).toBuffer();
  if (out.length < before) {
    fs.writeFileSync(file, out);
    saved += before - out.length;
    console.log(`${file}: ${Math.round(before / 1024)} KB -> ${Math.round(out.length / 1024)} KB`);
  }
}

for (const job of JOBS) {
  const files = job.files || fs.readdirSync(path.join(ROOT, job.dir)).filter((f) => f.endsWith('.webp')).map((f) => path.join(job.dir, f));
  for (const file of files) await shrink(path.join(ROOT, file), job.width, job.quality);
}

console.log(`saved ${(saved / 1024 / 1024).toFixed(2)} MB`);
