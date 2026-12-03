/* OhmTone service worker – hálózat először, offline tartalék */
var CACHE = 'ohmtone-1.8.1';
var FILES = ['./', 'index.html', 'style.css?v=1.8.1', 'config.js?v=1.8.1', 'i18n.js?v=1.8.1', 'guide.js?v=1.8.1', 'calc.js?v=1.8.1', 'cars.js?v=1.8.1', 'templates.js?v=1.8.1', 'wiring.js?v=1.8.1', 'diagrams.js?v=1.8.1', 'tone.js?v=1.8.1', 'eq.js?v=1.8.1', 'meter.js?v=1.8.1', 'app.js?v=1.8.1', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; })
    .catch(function () { return caches.match(e.request, { ignoreSearch: false }).then(function (m) { return m || caches.match('index.html'); }); }));
});
