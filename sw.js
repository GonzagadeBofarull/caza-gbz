/* CAZA GBZ · service worker: guarda la app para usarla sin conexión.
   Con conexión pide siempre la versión publicada; sin ella (o si tarda) usa la copia guardada. */
const CACHE = 'cazagbz-app';
const WAIT = 2500; // ms que espera a la red antes de usar la copia
const FILES = [
  './', 'index.html', 'manifest.json',
  'content/examen-armas.js',
  'content/modulo-01.js',
  'content/modulo-02.js',
  'content/modulo-03.js',
  'content/modulo-04.js',
  'content/modulo-05.js',
  'content/modulo-06.js',
  'content/modulo-07.js',
  'content/modulo-08.js',
  'content/modulo-09.js',
  'content/modulo-10.js',
  'content/modulo-11.js',
  'content/modulo-12.js',
  'content/registro.js',
  'css/styles.css',
  'js/app.js',
  'js/core.js',
  'js/diagrams.js',
  'js/gamification.js',
  'js/gl3d.js',
  'js/lesson-engine.js',
  'js/media.js',
  'js/pwa.js',
  'js/scenes3d.js',
  'js/srs.js',
  'icons/icon-192.png'
];
const key = req => { const u = new URL(req.url); u.search = ''; u.hash = ''; return u.href; };

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

let offUntil = 0; // si la red falla o tarda, durante unos segundos se sirve todo de la copia sin volver a esperar

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // fotos y enlaces externos: directos
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), k = key(req), saved = await cache.match(k);
    if (saved && (navigator.onLine === false || Date.now() < offUntil)) return saved;
    const net = fetch(req.url, { cache: 'no-cache' }).then(async r => { if (r.ok) await cache.put(k, r.clone()); return r; });
    if (!saved) return net;
    const copy = () => { offUntil = Date.now() + 15000; return saved; };
    const late = new Promise(ok => setTimeout(ok, WAIT)).then(() => null);
    const r = await Promise.race([net.catch(() => null), late]);
    return r ? (r.ok ? r : saved) : copy();
  })());
});
