// Fonctionnement hors-ligne : on garde tous les fichiers de l'appli sur la tablette
const VERSION = 'cartable-v1';
const FICHIERS = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'js/outils.js', 'js/exos-maths.js', 'js/exos-physique.js', 'js/tuto.js', 'js/app.js', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))); self.clients.claim(); });
// Réseau d'abord (pour recevoir les mises à jour), sinon la copie gardée
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const copie = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copie)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
