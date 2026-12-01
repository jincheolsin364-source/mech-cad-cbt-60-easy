/* ============================================================================
 * Service Worker for 전산응용기계제도기능사 CBT 60제 (Android WebAPK / Offline PWA)
 * ============================================================================ */
const CACHE_VERSION = 'mech-cbt-pwa-v2';
const SHELL_URLS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css?v=8',
  './data/index.js?v=8',
  './data/concept_bank.js?v=8',
  './supertonic_web.js?v=8',
  './tts.js?v=8',
  './easy_explainer.js?v=8',
  './app.js?v=8',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Only handle same-origin requests; let HuggingFace ONNX & jsDelivr CDN pass through
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  // Data JSONs & icons: cache-first with background refresh for instant offline study
  if (url.pathname.startsWith('/data/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const hit = await cache.match(req);
        const net = fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // App shell / navigation: network-first with cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
