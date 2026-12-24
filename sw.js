/* Offline shell for the portfolio: the dashboard, the CV, the fonts and the
   images it needs to look like itself. Everything else falls through to the
   network, and a new deploy is picked up on the next visit because the page
   asks for versioned URLs (?v=). */

const CACHE = 'antono-v1';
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
  'css/page.css',
  'js/data.js',
  'js/site.js',
  'js/main.js',
  'js/ui.js',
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

  // assets: cache first, refreshed in the background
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
