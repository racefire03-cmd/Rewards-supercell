// Service worker : l'app fonctionne hors ligne avec la dernière version vue.
// Réseau d'abord (les nouveautés arrivent vite), cache en secours.
const CACHE = "rewards-v2";
const PRECACHE = [
  "./",
  "index.html",
  "data.js",
  "manifest1.webmanifest",
  "icon1-192.png",
  "icon1-512.png",
  "icon1-180.png",
  "icon1-maskable-512.png",
  "assets/banner1.jpg",
  "assets/coins.png",
  "assets/gems.png",
  "assets/powerpoints.png",
  "assets/starrdrop.png",
  "assets/chaosdrop.png",
  "assets/bling.png",
  "assets/credits.png",
  "assets/qr/bulb-pin.png",
  "assets/qr/candle-spray.png",
  "assets/qr/cartoon-skull.png",
  "assets/qr/classic-brawl-profile-icon.png",
  "assets/qr/clown-pin.png",
  "assets/qr/hank-spray.png",
  "assets/qr/kaiju-profile-icon.png",
  "assets/qr/m-profile-icon.png",
  "assets/qr/mindblown-skull-pin.png",
  "assets/qr/pizza-planet-profile-icon.png",
  "assets/qr/scroll-spray.png",
  "assets/qr/spike-profile-icon1.png",
  "assets/qr/spike-profile-icon2.png",
  "assets/qr/subway-spray.png",
  "assets/qr/thief-pin.png",
  "assets/qr/thinking-pin.png",
  "assets/qr/white-spray.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith("http")) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
