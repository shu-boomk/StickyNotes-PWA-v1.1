self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("memo-app-cache").then(cache => {
      return cache.addAll(["./index.html", "./manifest.json"]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});

// 🔔 プッシュ通知を受け取る
self.addEventListener("push", e => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(
    self.registration.showNotification(data.title || "リマインダー", {
      body: data.body || "時間になりました！",
      icon: "icon-192.png"
    })
  );
});

