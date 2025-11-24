// nome do cache
const cacheName = "Jogo-da-velha-v1";

// INSTALAÇÃO
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => {
      return cache.addAll([
        "./",            // raiz
        "./index.html",
        "./style.css",
        "./index.js",
        "./appstore.png",
        "./playstore.png",
        "./manifest.json",
        "./sw.js"
      ]);
    })
  );
  self.skipWaiting();
});

// ATIVAÇÃO
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

// FETCH
self.addEventListener("fetch", event => {
  const req = event.request;
  event.respondWith(cacheFirst(req));
});

// Estratégia: cache primeiro
async function cacheFirst(req) {
  const cache = await caches.open(cacheName);

  const cached = await cache.match(req);
  if (cached) return cached;

  try {
    const fresh = await fetch(req);
    cache.put(req, fresh.clone());
    return fresh;
  } catch (e) {
    return cached;
  }
}
