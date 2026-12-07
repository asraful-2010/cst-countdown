const CACHE = 'cst-countdown-20261207111613';
const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-64.png",
  "fonts/hind-siliguri-bengali-400-normal.woff2",
  "fonts/hind-siliguri-latin-400-normal.woff2",
  "fonts/hind-siliguri-bengali-500-normal.woff2",
  "fonts/hind-siliguri-latin-500-normal.woff2",
  "fonts/hind-siliguri-bengali-600-normal.woff2",
  "fonts/hind-siliguri-latin-600-normal.woff2",
  "fonts/hind-siliguri-bengali-700-normal.woff2",
  "fonts/hind-siliguri-latin-700-normal.woff2",
  "fonts/anek-bangla-bengali-700-normal.woff2",
  "fonts/anek-bangla-latin-700-normal.woff2",
  "fonts/anek-bangla-bengali-800-normal.woff2",
  "fonts/anek-bangla-latin-800-normal.woff2",
  "fonts/space-grotesk-latin-500-normal.woff2",
  "fonts/space-grotesk-latin-700-normal.woff2"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // Online: always the newest page. Offline: the saved copy.
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('index.html', copy));
          return res;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
