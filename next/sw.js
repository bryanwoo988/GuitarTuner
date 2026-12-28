/* Guitar Tuner service worker: opens at once, with or without internet.
   Everything comes from the copy saved on the phone; no page ever waits for the network.
   A new release changes VERSION below: the browser notices, saves the whole new set beside the old
   one, and only when that is complete does it take over. The page then offers "Update now", and the
   next opening is the new version either way.
   Only caches that start with 'gtnext-' are ever cleaned: every app on this address shares one cache storage. */
const VERSION = '1.5.0', CACHE = 'gtnext-' + VERSION;
const FILES = ['./', 'style.css', 'pitch.js', 'tones.js', 'whatsnew.js', 'theory.js', 'app.js', 'learn.js', 'manifest.webmanifest', 'qr.svg', 'icon.svg', 'icon-180.png', 'icon-192.png'];
const home = new URL('./', self.location).href, saved = new Set(FILES.map(f => new URL(f, home).href));
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    // asked for with the version in the address, so no copy kept on the way can answer with an older file
    const got = await Promise.all(FILES.map(async f => { const r = await fetch(f + '?v=' + VERSION, { cache: 'reload', credentials: 'same-origin' }); if (!r.ok) throw r.status; return [f, r]; }));
    for (const [f, r] of got) if ((f === './' || f === 'app.js') && !(await r.clone().text()).includes(VERSION)) throw 'an older ' + f;       // half-published: leave the old set alone and try again later
    const c = await caches.open(CACHE); await Promise.all(got.map(([f, r]) => c.put(new URL(f, home).href, r)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gtnext-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), page = u.origin + u.pathname, key = page === home + 'index.html' ? home : page;       // whatever ?query it was opened with
  if (e.request.method !== 'GET' || !saved.has(key)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
