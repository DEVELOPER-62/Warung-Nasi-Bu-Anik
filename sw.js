const CACHE_NAME = "warung-cahce-v1";
const urlToCahce = [
    "index.html",
    "About.html",
    "favicon.jpg",
    "icon-192.jpg",
    "icon-512.jpg",
    "1.jpg",
    "2.jpg",
    "3.jpg"
];
//instal: simpan file ke cahce
self.addEventListener("instal", event => {
    event.waitUntil(
        cahces.open(CACHE_NAME), then(cahce => {
            console.log("Caching files...");
            return caches.addAll(urlToCache);
        })
    )
})

self.addEventListener("fetch", event => {
    event.respondWith(

        caches.match(event.request). them(response => {
            return response ||
fetch.match(event.request);
        })
    )
})

self.addEventListener("active", event => {
    event.waitUntil(
        cache.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
            )
        })
    )
})