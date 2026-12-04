// Guarda la cáscara de la página para que abra aunque no haya señal. Lo demás siempre va a la red.
var V = 'docs-escaneados-v1';
var ARCHIVOS = ['./', 'index.html', 'config.js', 'logo.jpg', 'manifest.webmanifest'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // primero la red (así los cambios llegan), si falla lo guardado
  e.respondWith(fetch(e.request).then(function (r) {
    var copia = r.clone(); caches.open(V).then(function (c) { c.put(e.request, copia); }); return r;
  }).catch(function () { return caches.match(e.request); }));
});
