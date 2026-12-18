/* 三筆 SANBI Service Worker
   只做基本離線殼：HTML 走 network-first（不長期快取，避免舊版卡住），
   圖示/manifest 走 cache-first。改版時把 VERSION +1 即可清掉舊快取。 */
var VERSION = "sanbi-v1";
var SHELL_CACHE = VERSION + "-shell";
var STATIC_CACHE = VERSION + "-static";
var STATIC_ASSETS = [
  "manifest.webmanifest",
  "icon.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(function (cache) { return cache.addAll(STATIC_ASSETS); })
      .catch(function () { /* 圖示抓不到也不擋安裝 */ })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key.indexOf(VERSION) === 0 ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; /* Supabase/字型等外部請求不攔 */

  var isStatic = STATIC_ASSETS.some(function (name) {
    return url.pathname.endsWith("/" + name);
  });

  if (isStatic) {
    /* 圖示/manifest：cache-first，背景更新 */
    event.respondWith(
      caches.match(req).then(function (hit) {
        var network = fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(STATIC_CACHE).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        }).catch(function () { return hit; });
        return hit || network;
      })
    );
    return;
  }

  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/")) {
    /* HTML：network-first，離線時才用快取殼 */
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(SHELL_CACHE).then(function (cache) { cache.put("index.html", copy); });
        }
        return res;
      }).catch(function () {
        return caches.match("index.html").then(function (hit) {
          return hit || new Response("目前離線，請連上網路後重新整理。", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        });
      })
    );
  }
});
