/* Service worker: buka app tanpa internet. Naikkan VERSION setiap kali fail berubah. */
const VERSION = "studio-raya-v2.5.0";
const SHELL = ["./", "index.html", "admin.html", "services.js", "vendor/qrcode.js", "vendor/jsqr.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "/assets/aistudio/1d8f0ace-decd-4ef1-bb40-9e4c9d8e03cf_6ad35436.jpeg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.pathname.startsWith("/api/")) return; // Jangan cache status kunci slot
  if (url.origin !== location.origin) {           // fon Google: cache bila dapat
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
    }).catch(() => r)));
    return;
  }
  e.respondWith(fetch(e.request).then(res => {      // rangkaian dahulu, cache sebagai sandaran
    const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
