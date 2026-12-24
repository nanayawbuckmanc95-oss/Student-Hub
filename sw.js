/* Cache the app shell for repeat visits. Account services still need a connection. */
const CACHE = 'studenthub-shell-ui-1';
const FILES = [
  './', './index.html', './styles.css?v=ui-1', './dashboard.css?v=ui-1',
  './app.js?v=ui-1', './dashboard.js?v=ui-1', './ui.js?v=ui-1',
  './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'
];
const urls = new Set(FILES.map(file => new URL(file, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('studenthub-shell-') && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./index.html')));
  } else if (urls.has(url.href)) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
