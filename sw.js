/* Macht BimaPranada offline nutzbar. Mit Internet wird immer die neueste Fassung geladen. */
const LAGER = "bimapranada-app";
const DATEIEN = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if(r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const schluessel = r.mode === "navigate" ? "./" : r;
  e.respondWith(fetch(r).then(a => {
    if(a.ok){ const kopie = a.clone(); e.waitUntil(caches.open(LAGER).then(c => c.put(schluessel, kopie))); }
    return a;
  }).catch(() => caches.open(LAGER).then(c => c.match(schluessel)).then(a => a || Response.error())));
});
