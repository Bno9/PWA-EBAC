const CACHE_APP = "PWA APPv/3"
const CACHE_URLS = [
    "/",
    "/index.html",
    "/style.css",
    "/script.js",
    "/manifest.json",
    "/lista-tarefa.avif",
    "/screenshots/screenshot1.png",
    "/icons/icon-192x192.png",
    "/icons/icon-512x512.png"
]

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_APP)
            .then((cache) => 
                cache.addAll(CACHE_URLS)
            )
            .then(() => self.skipWaiting())
    )
})

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName !== CACHE_APP) {
                            return caches.delete(cacheName)
                        }
                    })
                )
            })
            .then(() => self.clients.claim())
    )
})

//Como o APP nao usa API, nao fiz o fetch
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                return response || fetch(event.request);
            })
    );
});