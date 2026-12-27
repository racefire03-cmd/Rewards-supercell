// Service worker : l'app fonctionne hors ligne avec la dernière version vue.
// Réseau d'abord (les nouveautés arrivent vite), cache en secours.
const CACHE = "rewards-v15";
const PRECACHE = [
  "./",
  "index.html",
  "data.js",
  "manifest1.webmanifest",
  "icon1-192.png",
  "icon1-512.png",
  "icon1-180.png",
  "icon1-maskable-512.png",
  "assets/cover.jpg",
  "assets/games/brawlstars.png",
  "assets/games/clashroyale.png",
  "assets/games/clashofclans.png",
  "assets/games/hayday.png",
  "assets/items/coc-gold.png",
  "assets/items/coc-elixir.png",
  "assets/items/coc-dark-elixir.png",
  "assets/items/coc-gems.png",
  "assets/items/coc-anchor.png",
  "assets/items/coc-potion.png",
  "assets/items/creator-bea.webp",
  "assets/items/creator-bea.png",
  "assets/items/creator-spray.png",
  "assets/items/creator-trusted.png",
  "assets/items/hd-nail.png",
  "assets/items/hd-holly.png",
  "assets/items/hd-diamond.png",
  "assets/items/hd-topiary.png",
  "assets/items/hd-rhino.png",
  "assets/items/hd-market-feast.png",
  "assets/items/hd-crate.png",
  "assets/items/hd-carols.png",
  "assets/items/cr-2star-magic-chest.png",
  "assets/items/cr-barbarians-banner.png",
  "assets/items/cr-magic-lucky-chest-dec26.png",
  "assets/items/cr-magic-lucky-chest-nov26.png",
  "assets/items/cr-gold-1000.png",
  "assets/items/cr-electro-giant.png",
  "assets/items/cr-princess-evo.png",
  "assets/items/cr-boo.png",
  "assets/items/cr-skeleton-shield.png",
  "assets/items/cr-snowglobe.png",
  "assets/items/cr-kiss-cup.png",
  "assets/items/cr-movie.png",
  "assets/items/cr-ice-wizard.png",
  "assets/items/cr-berserker.png",
  "assets/items/cr-ronin.png",
  "assets/items/cr-fly-hog-frame.png",
  "assets/items/cr-fly-hog-deco.png",
  "assets/items/cr-jojo-musketeer.png",
  "assets/items/cr-clash-animals.png",
  "assets/items/cat-cr-emotes.png",
  "assets/items/cat-cr-banners.png",
  "assets/items/cat-cr-coffres.png",
  "assets/items/cat-cr-ressources.png",
  "assets/items/cat-coc-ressources.png",
  "assets/items/cat-hd-decorations.png",
  "assets/items/cat-hd-autre.png",
  "assets/items/cat-hd-ressources.png",
  "assets/items/coc-xmas-pack.png",
  "assets/items/coc-hammer-pack.png",
  "assets/items/godzilla-egg-pin.png",
  "assets/qr/godzilla-egg-pin.png",
  "assets/items/brawlidays-pin.png",
  "assets/items/cr-archer-queen-emote.png",
  "assets/items/hd-snowy-hedge.png",
  "assets/qr/brawlidays-pin.png",
  "assets/items/bulb-pin.png",
  "assets/items/cat-icones.png",
  "assets/items/cat-pins.png",
  "assets/items/cat-sprays.png",
  "assets/items/candle-spray.png",
  "assets/items/cartoon-skull.png",
  "assets/items/classic-brawl-profile-icon.png",
  "assets/items/clown-pin.png",
  "assets/items/hank-spray.png",
  "assets/items/kaiju-profile-icon.png",
  "assets/items/kit-pass.png",
  "assets/items/m-profile-icon.png",
  "assets/items/mindblown-skull-pin.png",
  "assets/items/pizza-planet-profile-icon.png",
  "assets/items/scroll-spray.png",
  "assets/items/spike-profile-icon1.png",
  "assets/items/spike-profile-icon2.png",
  "assets/items/subway-spray.png",
  "assets/items/thief-pin.png",
  "assets/items/thief-pin.webp",
  "assets/items/thinking-pin.png",
  "assets/items/white-spray.png",
  "assets/coins.png",
  "assets/gems.png",
  "assets/powerpoints.png",
  "assets/starrdrop.png",
  "assets/chaosdrop.png",
  "assets/bling.png",
  "assets/credits.png",
  "assets/qr/hd-topiary.png",
  "assets/qr/hd-rhino.png",
  "assets/qr/hd-200x-holly.png",
  "assets/qr/hd-100x-holly.png",
  "assets/qr/hd-market-feast.png",
  "assets/qr/hd-festive-crate.png",
  "assets/qr/hd-holiday-carols.png",
  "assets/qr/cr-2star-magic-chest.png",
  "assets/qr/cr-barbarians-banner.png",
  "assets/qr/cr-magic-lucky-chest-dec26.png",
  "assets/qr/cr-magic-lucky-chest-nov26.png",
  "assets/qr/cr-gold-1000.png",
  "assets/qr/cr-electro-giant.png",
  "assets/qr/cr-princess-evo.png",
  "assets/qr/cr-boo.png",
  "assets/qr/cr-skeleton-shield.png",
  "assets/qr/cr-snowglobe.png",
  "assets/qr/cr-kiss-cup.png",
  "assets/qr/cr-movie.png",
  "assets/qr/cr-ice-wizard.png",
  "assets/qr/cr-berserker.png",
  "assets/qr/cr-ronin.png",
  "assets/qr/cr-fly-hog-frame.png",
  "assets/qr/cr-fly-hog-deco.png",
  "assets/qr/cr-jojo-musketeer.png",
  "assets/qr/cr-clash-animals.png",
  "assets/qr/100x-coins.png",
  "assets/qr/coc-50000-gold.png",
  "assets/qr/500x-coins.png",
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
  if (req.method !== "GET" || !req.url.startsWith("http") || req.url.includes("abacus.")) return;
  // Images : servies tout de suite depuis le cache, puis rafraîchies en arrière-plan
  if (req.destination === "image" && new URL(req.url).origin === location.origin) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req, { cache: "no-cache" }).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    }));
    return;
  }
  e.respondWith(
    fetch(req, new URL(req.url).origin === location.origin ? { cache: "no-cache" } : undefined).then(res => {
      if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
