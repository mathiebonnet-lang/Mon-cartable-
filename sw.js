// Fonctionnement hors-ligne : on garde tous les fichiers de l'appli sur la tablette
const VERSION = 'scholadom-v23';
const FICHIERS = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'js/outils.js', 'js/exos-maths.js', 'js/exos-physique.js', 'js/exos-maths-college.js', 'js/exos-maths-lycee.js', 'js/exos-physique-plus.js', 'js/exos-sti2d-sup.js', 'js/exos-chimie.js', 'js/exos-classement.js', 'js/tuto.js', 'js/app.js', 'icones/scholadom-icone-192.png', 'icones/scholadom-icone-512.png', 'icones/scholadom-icone.svg', 'images/scholadom-logo-sans-fond.svg', 'images/chargement-portrait.png', 'images/chargement-paysage.png', 'images/chargement-octobre-portrait.png', 'images/chargement-octobre-paysage.png', 'images/chargement-decembre-portrait.png', 'images/chargement-decembre-paysage.png', 'images/premiere-ouverture-noel-portrait.png', 'images/premiere-ouverture-noel-paysage.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))); self.clients.claim(); });
// Réseau d'abord (pour recevoir les mises à jour), sinon la copie gardée
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const copie = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copie)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
