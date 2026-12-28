/* Offline shell for the portfolio: the dashboard, the CV, the fonts and the
   images it needs to look like itself. Everything else falls through to the
   network, and a new deploy is picked up on the same visit because the page
   asks for versioned URLs (?v=) — a new version is a URL the cache has never
   seen, so it goes to the network instead of matching the previous deploy. */

const CACHE = 'antono-v3';
const SHELL = [
  './',
  'index.html',
  'cv.html',
  'notes.html',
  '404.html',
  'manifest.webmanifest',
  'css/fonts.css',
  'css/style.css',
  'css/refresh.css',
  'css/theme.css',
  'css/page.css',
  'css/layout.css',
  'js/data.js',
  'js/site.js',
  'js/main.js',
  'js/ui.js',
  'js/theme.js',
  'fonts/urbanist-var.woff2',
  'fonts/inter-tight-var.woff2',
  'fonts/instrument-serif-400.woff2',
  'fonts/jetbrains-mono-var.woff2',
  'favicon.svg',
  'img/profile.webp',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const cacheKey = (req) => req.url.split('?')[0];
const isVersioned = (url) => /[?&]v=/.test(url);

// One copy per file: a new ?v= replaces the old one instead of piling up.
// (The bare, precached copy is left alone — it is what offline falls back to.)
async function keep(url, res) {
  const c = await caches.open(CACHE);
  const base = url.split('?')[0];
  for (const k of await c.keys()) {
    if (k.url !== url && isVersioned(k.url) && k.url.split('?')[0] === base) await c.delete(k);
  }
  await c.put(url, res);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // pages: network first, so a deploy shows up straight away, cache as the fallback
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(cacheKey(req), copy));
          return res;
        })
        .catch(() => caches.match(cacheKey(req)).then((hit) => hit || caches.match('index.html'))),
    );
    return;
  }

  // a ?v= asset never changes under its own URL, so a hit is the current copy
  if (isVersioned(req.url)) {
    e.respondWith(
      caches.match(req.url).then(
        (hit) =>
          hit ||
          fetch(req)
            .then((res) => {
              if (res.ok) keep(req.url, res.clone()).catch(() => {});
              return res;
            })
            .catch(() => caches.match(cacheKey(req))),
      ),
    );
    return;
  }

  // unversioned assets: cache first, refreshed in the background
  e.respondWith(
    caches.match(cacheKey(req)).then((hit) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) caches.open(CACHE).then((c) => c.put(cacheKey(req), res.clone()));
          return res;
        })
        .catch(() => hit);
      return hit || network;
    }),
  );
});
