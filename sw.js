const CACHE_NAME = "kingcode-v6.5";
const VERSION_URL = "./version.json";

const CORE = [
  "./",
  "./index.html",
  "./version.json",
  "./manifest.json",

  // CSS
  "./css/index.css",
  "./css/console.css",
  "./css/toggle.css",
  "./css/welcome.css",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css",

  // JavaScript
  "./js/index.js",
  "./js/storage.js",
  "./js/console.js",
  "./js/console-fn.js",
  "./js/ebukatoast.js",
  "./js/custom-prompt.js",
  "./js/debounce.js",
  "./js/auto-comp-html.js",
  "./js/auto-comp-css.js",
  "./js/is_shown.js",
  "./js/fflate.js",

  // Images
  "./assets/images/logo.jpg",
  "./assets/images/logo.png",

  // App Icons
  "./assets/icons/icon.png",
  "./assets/icons/icon.ico",
  "./assets/icons/icon64.png",
  "./assets/icons/icon192.png",
  "./assets/icons/icon512.png",

  // Language Icons
  "./assets/icons/html.svg",
  "./assets/icons/css.svg",
  "./assets/icons/javascript.svg",

  // Custom Fonts
  "./assets/fonts/Digital7.ttf",
  "./assets/fonts/orbitron-bold.otf",
  "./assets/fonts/orbitron-light.otf",

  // Font Awesome Webfonts (CDN)
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/webfonts/fa-brands-400.woff2",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/webfonts/fa-regular-400.woff2",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/webfonts/fa-solid-900.woff2",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/webfonts/fa-v4compatibility.woff2"
];

const CACHEABLE = new Set(
  CORE.map(path => new URL(path, self.location).href)
);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    await Promise.all(
      CORE.map(async file => {
        try {
          const res = await fetch(file, {
            cache: "reload",
            credentials: "same-origin"
          });

          if (res.ok && res.status === 200) {
            await cache.put(file, res.clone());
          }
        } catch (err) {
          console.warn("Failed to cache:", file);
        }
      })
    );

    self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {

    const keys = await caches.keys();

    await Promise.all(
      keys.map(key => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      })
    );

    await self.clients.claim();
    
  })());
});

self.addEventListener("fetch", event => {

  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // Ignore cross-origin requests
  if (url.origin !== self.location.origin) return;

  // Ignore blob/data URLs
  if (
    url.protocol === "blob:" ||
    url.protocol === "data:"
  ) return;

  // Ignore anything that isn't a KingCode asset
  if (!CACHEABLE.has(url.href)) return;

  event.respondWith((async () => {

    const cache = await caches.open(CACHE_NAME);

    const cached = await cache.match(event.request);

    if (cached) {

      fetch(event.request, {
        cache: "reload"
      }).then(async res => {

        if (res.ok && res.status === 200) {
          await cache.put(event.request, res.clone());
        }

      }).catch(() => {});

      return cached;
    }

    try {

      const res = await fetch(event.request, {
        cache: "reload"
      });

      if (res.ok && res.status === 200) {
        await cache.put(event.request, res.clone());
      }

      return res;

    } catch {

      if (event.request.mode === "navigate") {
        return cache.match("./index.html");
      }

      return new Response("Offline", {
        status: 503,
        statusText: "Offline"
      });

    }

  })());

});

let checking = false;

async function checkForUpdates() {

  if (checking) return;

  checking = true;

  try {
    
    const res = await fetch(`${VERSION_URL}?t=${Date.now()}`, { 
      cache: "no-store" 
    });
    if (!res.ok) return;

    const latest = await res.json();

    const cache = await caches.open(CACHE_NAME);

    const stored = await cache.match(VERSION_URL);

    let currentVersion = null;

    if (stored) {
      currentVersion = (await stored.json()).version;
    }

    if (currentVersion === latest.version) return;

    await Promise.all(
      CORE.map(async file => {
        try {

          const fresh = await fetch(file + "?t=" + Date.now(), {
            cache: "reload",
            credentials: "same-origin"
          });

          if (fresh.ok && fresh.status === 200) {
            await cache.put(file, fresh.clone());
          }

        } catch {}
      })
    );

    await cache.put(
      VERSION_URL,
      new Response(JSON.stringify(latest), {
        headers: {
          "Content-Type": "application/json"
        }
      })
    );

    const clients = await self.clients.matchAll();

    clients.forEach(client => {
      client.postMessage({
        type: "UPDATE_AVAILABLE",
        version: latest.version
      });
    });

  } finally {

    checking = false;

  }

}

self.addEventListener("message", event => {

  switch (event.data) {

    case "CHECK_FOR_UPDATES":
      checkForUpdates();
      break;

    case "SKIP_WAITING":
      self.skipWaiting();
      break;

  }

});