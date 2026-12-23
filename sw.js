/* Mode hors ligne du planner d'Orianne.
   Le service worker garde une copie de l'appli (pas de tes données : elles sont dans IndexedDB).
   Il ne garde jamais mes-donnees.json ni la météo. */
const VERSION = 'planner-v11';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/icon.svg', 'fond.html', 'ev05.js', 'ciel/etoiles.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  // jamais en cache : tes données de départ et la météo
  if (url.pathname.endsWith('mes-donnees.json') || url.hostname.endsWith('open-meteo.com')) return;
  // la page : d'abord internet (pour les mises à jour), sinon la copie
  if (req.mode === 'navigate') {
    const nom = url.pathname.endsWith('fond.html') ? 'fond.html' : 'index.html';
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(nom, c)); return r; })
      .catch(() => caches.match(nom)));
    return;
  }
  // le reste (icônes, polices, le moteur du fond) : la copie d'abord, sinon internet
  const sameOrFonts = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || url.hostname === 'cdn.jsdelivr.net';
  if (!sameOrFonts) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
    return r;
  })));
});
