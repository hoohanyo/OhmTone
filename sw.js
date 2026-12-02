/* Tunify service worker – hálózat először, offline tartalék */
var CACHE = 'tunify-1.6.3';
var FILES = ['./', 'index.html', 'style.css?v=1.6.3', 'config.js?v=1.6.3', 'i18n.js?v=1.6.3', 'guide.js?v=1.6.3', 'calc.js?v=1.6.3', 'cars.js?v=1.6.3', 'templates.js?v=1.6.3', 'wiring.js?v=1.6.3', 'diagrams.js?v=1.6.3', 'tone.js?v=1.6.3', 'eq.js?v=1.6.3', 'meter.js?v=1.6.3', 'app.js?v=1.6.3', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; })
    .catch(function () { return caches.match(e.request, { ignoreSearch: false }).then(function (m) { return m || caches.match('index.html'); }); }));
});
