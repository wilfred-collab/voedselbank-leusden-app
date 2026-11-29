// Zorgt dat de app ook zonder internet werkt: bij het eerste bezoek
// worden alle bestanden op het toestel bewaard.
// Verhoog het versienummer als je de inhoud aanpast.
const CACHE = "intake-v17";
const FILES = ["./", "index.html", "style.css", "app.js", "content.js", "manifest.webmanifest", "icon.svg", "logo.svg", "icon-192.png", "icon-512.png"];
// Alle geluidsbestanden, zodat voorlezen ook offline werkt.
const AUDIO = ["audio/ar/b1.m4a", "audio/ar/b11.m4a", "audio/ar/b12.m4a", "audio/ar/b13.m4a", "audio/ar/b14.m4a", "audio/ar/b15.m4a", "audio/ar/b2.m4a", "audio/ar/b3.m4a", "audio/ar/b4.m4a", "audio/ar/b5.m4a", "audio/ar/b6.m4a", "audio/ar/b7.m4a", "audio/ar/b8.m4a", "audio/ar/e1.m4a", "audio/ar/e2.m4a", "audio/ar/e3.m4a", "audio/ar/e4.m4a", "audio/ar/g1.m4a", "audio/ar/g2.m4a", "audio/ar/g3.m4a", "audio/ar/i1.m4a", "audio/ar/i2.m4a", "audio/ar/i3.m4a", "audio/ar/k1.m4a", "audio/ar/k2.m4a", "audio/ar/k3.m4a", "audio/ar/notClear.m4a", "audio/ar/showOrTell.m4a", "audio/ar/tell.m4a", "audio/ar/v1.m4a", "audio/ar/v2.m4a", "audio/ar/v3.m4a", "audio/ar/v4.m4a", "audio/ar/w1.m4a", "audio/ar/w2.m4a", "audio/ar/w3.m4a", "audio/ar/welcome.m4a", "audio/ar/welcome_balie.m4a", "audio/ar/zin1.m4a", "audio/ar/zin2.m4a", "audio/ar/zin3.m4a", "audio/ar/zin4.m4a", "audio/ar/zin5.m4a", "audio/en/b1.m4a", "audio/en/b11.m4a", "audio/en/b12.m4a", "audio/en/b13.m4a", "audio/en/b14.m4a", "audio/en/b15.m4a", "audio/en/b2.m4a", "audio/en/b3.m4a", "audio/en/b4.m4a", "audio/en/b5.m4a", "audio/en/b6.m4a", "audio/en/b7.m4a", "audio/en/b8.m4a", "audio/en/e1.m4a", "audio/en/e2.m4a", "audio/en/e3.m4a", "audio/en/e4.m4a", "audio/en/g1.m4a", "audio/en/g2.m4a", "audio/en/g3.m4a", "audio/en/i1.m4a", "audio/en/i2.m4a", "audio/en/i3.m4a", "audio/en/k1.m4a", "audio/en/k2.m4a", "audio/en/k3.m4a", "audio/en/notClear.m4a", "audio/en/showOrTell.m4a", "audio/en/tell.m4a", "audio/en/v1.m4a", "audio/en/v2.m4a", "audio/en/v3.m4a", "audio/en/v4.m4a", "audio/en/w1.m4a", "audio/en/w2.m4a", "audio/en/w3.m4a", "audio/en/welcome.m4a", "audio/en/welcome_balie.m4a", "audio/en/zin1.m4a", "audio/en/zin2.m4a", "audio/en/zin3.m4a", "audio/en/zin4.m4a", "audio/en/zin5.m4a", "audio/fr/b1.m4a", "audio/fr/b11.m4a", "audio/fr/b12.m4a", "audio/fr/b13.m4a", "audio/fr/b14.m4a", "audio/fr/b15.m4a", "audio/fr/b2.m4a", "audio/fr/b3.m4a", "audio/fr/b4.m4a", "audio/fr/b5.m4a", "audio/fr/b6.m4a", "audio/fr/b7.m4a", "audio/fr/b8.m4a", "audio/fr/e1.m4a", "audio/fr/e2.m4a", "audio/fr/e3.m4a", "audio/fr/e4.m4a", "audio/fr/g1.m4a", "audio/fr/g2.m4a", "audio/fr/g3.m4a", "audio/fr/i1.m4a", "audio/fr/i2.m4a", "audio/fr/i3.m4a", "audio/fr/k1.m4a", "audio/fr/k2.m4a", "audio/fr/k3.m4a", "audio/fr/notClear.m4a", "audio/fr/showOrTell.m4a", "audio/fr/tell.m4a", "audio/fr/v1.m4a", "audio/fr/v2.m4a", "audio/fr/v3.m4a", "audio/fr/v4.m4a", "audio/fr/w1.m4a", "audio/fr/w2.m4a", "audio/fr/w3.m4a", "audio/fr/welcome.m4a", "audio/fr/welcome_balie.m4a", "audio/fr/zin1.m4a", "audio/fr/zin2.m4a", "audio/fr/zin3.m4a", "audio/fr/zin4.m4a", "audio/fr/zin5.m4a", "audio/tr/b1.m4a", "audio/tr/b11.m4a", "audio/tr/b12.m4a", "audio/tr/b13.m4a", "audio/tr/b14.m4a", "audio/tr/b15.m4a", "audio/tr/b2.m4a", "audio/tr/b3.m4a", "audio/tr/b4.m4a", "audio/tr/b5.m4a", "audio/tr/b6.m4a", "audio/tr/b7.m4a", "audio/tr/b8.m4a", "audio/tr/e1.m4a", "audio/tr/e2.m4a", "audio/tr/e3.m4a", "audio/tr/e4.m4a", "audio/tr/g1.m4a", "audio/tr/g2.m4a", "audio/tr/g3.m4a", "audio/tr/i1.m4a", "audio/tr/i2.m4a", "audio/tr/i3.m4a", "audio/tr/k1.m4a", "audio/tr/k2.m4a", "audio/tr/k3.m4a", "audio/tr/notClear.m4a", "audio/tr/showOrTell.m4a", "audio/tr/tell.m4a", "audio/tr/v1.m4a", "audio/tr/v2.m4a", "audio/tr/v3.m4a", "audio/tr/v4.m4a", "audio/tr/w1.m4a", "audio/tr/w2.m4a", "audio/tr/w3.m4a", "audio/tr/welcome.m4a", "audio/tr/welcome_balie.m4a", "audio/tr/zin1.m4a", "audio/tr/zin2.m4a", "audio/tr/zin3.m4a", "audio/tr/zin4.m4a", "audio/tr/zin5.m4a"];
FILES.push(...AUDIO);

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // Vertaalverzoeken naar andere websites (zoals MyMemory) niet bewaren.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  // Eerst online proberen (zodat aanpassingen direct zichtbaar zijn), anders de bewaarde versie.
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
