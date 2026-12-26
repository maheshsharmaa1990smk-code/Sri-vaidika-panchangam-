const CACHE_NAME = "vaidika-panchangam-v8";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./1798317362055.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
