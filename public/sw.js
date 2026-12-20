try { importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js"); } catch (e) {} // CDN bloqué : le cache doit continuer de marcher

// Service worker : pages en « réseau d'abord » (repli hors-ligne), fichiers statiques en cache.
// Les appels à d'autres domaines (Worker du score, Google Sheets, YouTube) ne sont JAMAIS mis en cache.
const CACHE = "vbd-v2"; // changer ce nom purge les anciens caches chez les visiteurs

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("vbd-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  if (req.mode === "navigate") {
    e.respondWith(
      Promise.race([fetch(req), new Promise((_, no) => setTimeout(no, 5000))]) // réseau lent : repli sur le cache après 5 s
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
        .catch(() => caches.match(req).then(m => m || caches.match(self.registration.scope)).then(m => m || fetch(req)))
     );
    return;
  }
  e.respondWith(caches.match(req).then(cached => {
    const net = fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => cached);
    return cached || net;
  }));
});
