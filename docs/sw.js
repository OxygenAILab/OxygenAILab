const CACHE_NAME = "oxygen-site-v13";
// 页面直接读这条缓存记录，判断「上一次导航到底走没走通网络」
const OFFLINE_FLAG = "/__offline-state";
const PRECACHE = [
  "/",
  "/about/",
  "/careers/",
  "/careers/search/",
  "/careers/agent-product-lead/",
  "/careers/backend-core/",
  "/careers/platform-api/",
  "/careers/frontend/",
  "/careers/art-modeling/",
  "/careers/sales/",
  "/careers/customer-success/",
  "/careers/technical-ops/",
  "/careers/lab-model-lead/",
  "/careers/lab-training-inference/",
  "/careers/lab-evaluation-alignment/",
  "/contact/",
  "/developers/",
  "/model/",
  "/news/",
  "/news/company-announcements/",
  "/news/product-releases/",
  "/products/release-notes/",
  "/products/release-notes/rss.xml",
  "/index/introducing-mnemosyne/",
  "/index/introducing-ariadne/",
  "/index/building-odysseus-training-path/",
  "/index/thanatos-prometheus/",
  "/news/prima-beta-8/",
  "/news/nothing-platform-gpt-6-3-astra/",
  "/news/nothing-platform-deepseek-flash-1214/",
  "/news/oxygenveriflow-age-range/",
  "/news/prima-public-beta/",
  "/news/prima-beta-test/",
  "/news/prima-beta-research/",
  "/news/sparkplan-primaplan-pricing/",
  "/pricing/",
  "/privacy/",
  "/progress/",
  "/research/",
  "/terms/",
  "/404.html",
  "/favicon-v3.png",
  "/og.jpg",
  "/robots.txt",
  "/sitemap.xml",
];

const CACHEABLE_TYPES = new Set([
  "text/css",
  // Vite 产物按规范用 text/javascript，旧写法 application/javascript 也要留着
  "text/javascript",
  "application/javascript",
  "application/x-javascript",
  "image/png",
  "image/svg+xml",
  "image/jpeg",
  "image/webp",
  "image/avif",
  "font/woff",
  "font/woff2",
  "font/ttf",
  "font/otf",
  "application/xml",
  "text/plain",
]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
      ),
    ),
  );
  self.clients.claim();
});

function markState(offline) {
  return caches
    .open(CACHE_NAME)
    .then((cache) =>
      cache.put(OFFLINE_FLAG, new Response(offline ? "offline" : "online", { headers: { "content-type": "text/plain" } })),
    )
    .catch(() => {});
}

// 服务器不可达时 navigator.onLine 仍然是 true，所以还要主动告诉页面内容来自缓存。
function broadcast(message) {
  return self.clients
    .matchAll({ type: "window" })
    .then((clients) => clients.forEach((client) => client.postMessage(message)))
    .catch(() => {});
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          markState(false);
          broadcast({ type: "NETWORK_OK" });
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => {
            markState(true);
            broadcast({ type: "SERVED_FROM_CACHE" });
            return cached || caches.match("/");
          }),
        ),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (!response.ok) return response;
          const type = response.headers.get("content-type")?.split(";")[0]?.trim();
          if (type && CACHEABLE_TYPES.has(type)) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
    }),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SYNC_CACHE") {
    caches.open(CACHE_NAME).then((cache) => {
      Promise.all(
        PRECACHE.map((url) =>
          fetch(url, { cache: "no-cache" })
            .then((response) => {
              if (!response.ok) return false;
              cache.put(url, response.clone());
              return true;
            })
            .catch(() => false),
        ),
      ).then((results) => markState(results.some((ok) => ok) ? false : true));
    });
  }
});
