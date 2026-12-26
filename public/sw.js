/* Keeps the site working on a weak or lost signal: pages come from the network first and from the
   last visit when the network fails; photos and code are kept once they have been downloaded. */
const VERSION = "v1";
const PAGES = `pages-${VERSION}`;
const FILES = `files-${VERSION}`;
const MAX_FILES = 160;
const PATIENCE = 5000;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(["/offline.html", "/logo.svg"])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== PAGES && k !== FILES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const trim = async (cache) => {
  const keys = await cache.keys();
  if (keys.length > MAX_FILES) await Promise.all(keys.slice(0, keys.length - MAX_FILES).map((k) => cache.delete(k)));
};

const page = async (request) => {
  const cache = await caches.open(PAGES);
  const saved = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request).then((r) => {
    if (r.ok && r.type === "basic") cache.put(request, r.clone());
    return r;
  });
  if (!saved) return network.catch(async () => (await cache.match("/offline.html")) || Response.error());
  const late = new Promise((done) => setTimeout(() => done(saved), PATIENCE));
  return Promise.race([network.catch(() => saved), late]);
};

const file = async (request) => {
  const cache = await caches.open(FILES);
  const saved = await cache.match(request);
  if (saved) return saved;
  const r = await fetch(request);
  if (r.ok && r.status === 200) {
    cache.put(request, r.clone()).then(() => trim(cache), () => {});
  }
  return r;
};

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;
  if (request.mode === "navigate") e.respondWith(page(request));
  else if (/^\/(_next\/static|img)\//.test(url.pathname)) e.respondWith(file(request));
});
