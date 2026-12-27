/* Guitar Tuner service worker: opens with no internet.
   Newest files from the server when it answers in time, else the saved copy.
   Only caches that start with 'gtuner-' are ever cleaned: every app on this
   address shares one cache storage. */
const CACHE = 'gtuner-v1', WAIT = 1500;
const FILES = ['./', 'style.css', 'pitch.js', 'tones.js', 'whatsnew.js', 'theory.js', 'app.js', 'learn.js', 'manifest.webmanifest', 'qr.svg', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gtuner-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), scope = new URL('./', self.location).href;
  if (e.request.method !== 'GET' || !u.href.startsWith(scope)) return;
  const page = u.origin + u.pathname, app = page === scope || page === scope + 'index.html';   // the app itself, whatever ?query it was opened with
  const key = app ? scope : page;
  const net = fetch(app ? scope : u.href, { cache: 'no-cache', credentials: 'same-origin' }).then(async r => {
    if (!r.ok) throw r.status;
    const c = await caches.open(CACHE); await c.put(key, r.clone()); return r;
  });
  e.waitUntil(net.catch(() => {}));
  const late = new Promise((_, no) => setTimeout(no, WAIT));
  e.respondWith(Promise.race([net, late]).catch(async () => (await (await caches.open(CACHE)).match(key)) || net));
});
