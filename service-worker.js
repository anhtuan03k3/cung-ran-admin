self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open("fc-cung-ran-admin").then(function(cache) {
      return cache.addAll(["/"]);
    })
  );
});
