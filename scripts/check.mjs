/* Guards against the two things that have actually gone wrong on this site:
   a placeholder address shipping to production, and a page pointing at a file
   that is not there.

       node scripts/check.mjs

   Exits non-zero with a list of problems. Run by .github/workflows/ci.yml. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { frontMatter } from './lib/markdown.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

const listing = (dir) =>
  fs.existsSync(path.join(ROOT, dir)) ? fs.readdirSync(path.join(ROOT, dir)).map((f) => `${dir}/${f}`).filter((f) => f.endsWith('.html')) : [];

const htmlFiles = ['index.html', 'cv.html', 'notes.html', '404.html', ...listing('projects'), ...listing('notes')];

const textFiles = [
  ...htmlFiles,
  ...fs.readdirSync(path.join(ROOT, 'js')).map((f) => `js/${f}`),
  ...fs.readdirSync(path.join(ROOT, 'css')).map((f) => `css/${f}`),
  'README.md',
  'robots.txt',
  'manifest.webmanifest',
  'sitemap.xml',
  'feed.xml',
];

/* ---------- 1. no placeholder addresses ---------- */

for (const file of textFiles) {
  const src = read(file);
  for (const m of src.matchAll(/[\w.+-]*example\.(com|org|net)/g)) {
    problems.push(`${file}: placeholder address "${m[0]}"`);
  }
}

/* ---------- 2. every local asset a page asks for exists ---------- */

const ASSET = /(?:^|["'(\s])((?:\.\.\/)?(?:img|media|models|data|fonts|css|js)\/[A-Za-z0-9_@%./-]+\.(?:webp|png|jpe?g|svg|ico|mp4|webm|glb|json|gz|js|css|woff2))/g;

for (const file of htmlFiles) {
  const base = path.dirname(file);
  for (const m of read(file).matchAll(ASSET)) {
    const target = path.normalize(path.join(base, m[1].split('?')[0]));
    if (!fs.existsSync(path.join(ROOT, target))) problems.push(`${file}: missing ${m[1]}`);
  }
}

/* ---------- 2b. every book cover in data.js, and the shelf copy the library loads ---------- */

for (const m of read('js/data.js').matchAll(/img\/covers\/[A-Za-z0-9_@%./-]+\.(?:webp|png|jpe?g)/g)) {
  const target = m[0];
  const shelf = target.replace('img/covers/', 'img/covers/shelf/');
  if (!fs.existsSync(path.join(ROOT, target))) problems.push(`js/data.js: missing ${target}`);
  else if (!fs.existsSync(path.join(ROOT, shelf))) problems.push(`js/data.js: ${target} has no shelf copy (${shelf})`);
}

/* ---------- 3. sitemap entries exist ---------- */

const SITE = 'https://antonocik.github.io/antono-portfolio/';
for (const m of read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const rel = m[1].replace(SITE, '') || 'index.html';
  const target = rel.endsWith('/') ? `${rel}index.html` : rel;
  if (!fs.existsSync(path.join(ROOT, target))) problems.push(`sitemap.xml: ${m[1]} has no file`);
}

/* ---------- 4. every project has a page, and every page is in the sitemap ---------- */

const pages = JSON.parse(read('data/pages.json'));
const sitemap = read('sitemap.xml');
for (const [title, url] of Object.entries(pages)) {
  if (!fs.existsSync(path.join(ROOT, url))) problems.push(`data/pages.json: ${title} -> ${url} is missing`);
  if (!sitemap.includes(`${SITE}${url}`)) problems.push(`sitemap.xml: ${url} is not listed`);
}

/* ---------- 5. the head of every page has what social previews need ---------- */

for (const file of htmlFiles) {
  if (file === '404.html') continue;
  const src = read(file);
  for (const [label, re] of [
    ['canonical', /<link rel="canonical" href="https:\/\/[^"]+">/],
    ['og:image', /<meta property="og:image" content="https:\/\/[^"]+">/],
    ['description', /<meta name="description" content="[^"]{40,}">/],
  ]) {
    if (!re.test(src)) problems.push(`${file}: no absolute ${label}`);
  }
}

/* ---------- 6. notes: each post has a page, a feed item and a sitemap entry ---------- */

const posts = JSON.parse(read('data/posts.json')).posts || [];
const feed = read('feed.xml');
const noteFiles = fs.existsSync(path.join(ROOT, 'data/notes'))
  ? fs.readdirSync(path.join(ROOT, 'data/notes')).filter((f) => f.endsWith('.md'))
  : [];
const isDraft = (file) => /^(true|yes|1)$/i.test(String(frontMatter(read(`data/notes/${file}`)).data.draft || '').trim());
const drafts = noteFiles.filter(isDraft);
const sources = noteFiles.filter((f) => !isDraft(f));

for (const post of posts) {
  if (!fs.existsSync(path.join(ROOT, post.url))) problems.push(`data/posts.json: ${post.title} -> ${post.url} is missing`);
  if (!sitemap.includes(`${SITE}${post.url}`)) problems.push(`sitemap.xml: ${post.url} is not listed`);
  if (!feed.includes(`${SITE}${post.url}`)) problems.push(`feed.xml: ${post.url} is not listed`);
}
if (posts.length !== sources.length) {
  problems.push(`data/notes holds ${sources.length} post(s) but data/posts.json lists ${posts.length}: run node scripts/build-pages.mjs`);
}
for (const file of drafts) {
  const url = `notes/${file.replace(/\.md$/, '')}.html`;
  if (fs.existsSync(path.join(ROOT, url))) problems.push(`${file} is a draft but ${url} is published`);
}

/* ---------- 6b. every page's share picture is a real, absolute URL ---------- */

for (const file of htmlFiles) {
  const src = read(file);
  // a noindex page (404) is never shared, so it carries no share picture
  if (/<meta name="robots" content="[^"]*noindex/.test(src)) continue;
  const og = src.match(/<meta property="og:image" content="([^"]+)"/);
  if (!og) {
    problems.push(`${file}: no og:image`);
    continue;
  }
  const url = og[1];
  if (!url.startsWith(SITE)) {
    problems.push(`${file}: og:image is not an absolute ${SITE} URL (${url})`);
    continue;
  }
  const target = path.normalize(url.slice(SITE.length));
  if (!fs.existsSync(path.join(ROOT, target))) problems.push(`${file}: og:image ${url} is not on disk`);
}

/* ---------- 6c. weight: a big file must be one the visitor asks for ---------- */

const WEIGHT_LIMIT = 4 * 1024 * 1024;         // over this, a file has to be on demand
const MEDIA_BUDGET = 12 * 1024 * 1024;        // everything under media/ together
const walk = (dir) =>
  fs.existsSync(path.join(ROOT, dir))
    ? fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])
    : [];

// videos are declared in js/data.js and drawn from a template in js/main.js, so the
// rule is checked on both: every declared film counts as on demand, and the template
// that draws it must keep preload="none" and a poster frame.
const lazyVideos = new Set(
  [...read('js/data.js').matchAll(/video:\s*'([^']+)'/g)].map((m) => path.normalize(m[1].split('?')[0])),
);
const videoTemplate = (read('js/main.js').match(/<video[^>]*>/g) || []).join(' ');
if (!/preload="none"/.test(videoTemplate)) problems.push('js/main.js: the video template lost preload="none"');
if (!/poster="\$\{/.test(videoTemplate)) problems.push('js/main.js: the video template lost its poster frame');

let media = 0;
for (const file of walk('media')) {
  const { size } = fs.statSync(path.join(ROOT, file));
  media += size;
  if (size > WEIGHT_LIMIT && !lazyVideos.has(path.normalize(file))) {
    problems.push(`${file} is ${(size / 1024 / 1024).toFixed(1)} MB and is not held back until asked for`);
  }
}
if (media > MEDIA_BUDGET) {
  problems.push(`media/ carries ${(media / 1024 / 1024).toFixed(1)} MB; the budget is 12 MB`);
}

/* ---------- 7. the skin is stamped, and the offline shell carries it ---------- */

// index.html and 404.html are written by hand, so they are the pages a deploy can leave behind in a cache:
// both carry one stamp, and both are stamped by the same run of version.mjs
const STAMPED_PAGES = ['index.html', '404.html'];
const stamped = [];
for (const page of STAMPED_PAGES) {
  for (const m of read(page).matchAll(/(?:href|src)="((?:\.\/)?(?:css|js)\/[A-Za-z0-9._-]+\.(?:css|js))(\?[^"]*)?(")/g)) {
    const url = m[1].replace(/^\.\//, '');
    if (!/\?v=/.test(m[2] || '')) problems.push(`${page}: ${url} has no ?v= stamp (run node scripts/version.mjs)`);
    if (page === 'index.html') stamped.push({ url, query: m[2] || '' });
  }
}
const stamps = new Set(
  STAMPED_PAGES.flatMap((page) => [...read(page).matchAll(/(?:css|js)\/[^"?]+\?v=([^"]+)/g)].map((m) => m[1])),
);
if (stamps.size > 1) problems.push(`the stamped pages disagree on the version: ${[...stamps].join(', ')} (run node scripts/version.mjs)`);

const swSrc = read('sw.js');
const shellBlock = swSrc.match(/const SHELL = \[([\s\S]*?)\];/);
const shell = shellBlock ? [...shellBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : [];

if (!shell.length) problems.push('sw.js: no SHELL list found');
for (const file of shell) {
  if (!fs.existsSync(path.join(ROOT, file))) problems.push(`sw.js: ${file} is precached but not on disk`);
}
for (const { url } of stamped.filter((s) => s.url.endsWith('.css'))) {
  if (!shell.includes(url)) problems.push(`sw.js: ${url} is linked by index.html but not in the offline shell`);
}
if (stamped.some((s) => s.url === 'js/theme.js') && !shell.includes('js/theme.js')) {
  problems.push('sw.js: js/theme.js is linked by index.html but not in the offline shell');
}

/* ---------- 8. the feed is advertised everywhere, and no page forgets the theme ---------- */

for (const file of htmlFiles) {
  const src = read(file);
  if (!/<link rel="alternate" type="application\/rss\+xml"[^>]*href="[^"]*feed\.xml">/.test(src)) {
    problems.push(`${file}: does not advertise feed.xml (rel="alternate" type="application/rss+xml")`);
  }
  // the skin is dark-aware, so the page has to know the theme before the first paint or it flashes light
  if (!/css\/theme\.css/.test(src)) continue;
  if (!/dataset\.theme =/.test(src)) problems.push(`${file}: links theme.css but decides the theme after the first paint`);
  if (!/(?:src|href)="(?:\.{1,2}\/)*js\/theme\.js/.test(src)) problems.push(`${file}: links theme.css but never loads js/theme.js, so the switch is dead`);
}

/* ---------- report ---------- */

if (problems.length) {
  console.error(`${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(
  `checked ${htmlFiles.length} pages and ${posts.length} note(s)${drafts.length ? ` (${drafts.length} draft${drafts.length > 1 ? 's' : ''} held back)` : ''}: no placeholders, every asset, sitemap and feed entry resolves`,
);
