// CacheStorage is shared by the origin, including the independent Lingua PWA.
const SCOPE = self.registration.scope;
const PREFIX = 'clincontour-latin:' + SCOPE + ':';
const CACHE_NAME = PREFIX + 'core-v1';
const AUDIO_CACHE = PREFIX + 'audio';
const CORE_ASSETS = [
  './',
  './index.html',
  './embed-bridge.js',
  './css/design-system.css',
  './manifest.webmanifest',
  './assets/favicon.svg',
  './assets/fonts/golos-text-normal-cyrillic.woff2',
  './assets/fonts/golos-text-normal-latin-ext.woff2',
  './assets/fonts/golos-text-normal-latin.woff2',
  './assets/fonts/literata-normal-cyrillic.woff2',
  './assets/fonts/literata-normal-latin-ext.woff2',
  './assets/fonts/literata-normal-latin.woff2',
  './js/icons.js',
  './js/i18n.js',
  './js/state.js',
  './js/speech.js',
  './js/aphorisms-data.js',
  './js/gaudeamus-data.js',
  './js/gaudeamus-glossary.js',
  './js/gaudeamus-audio.js',
  './js/course-lessons.js',
  './js/course-sem2.js',
  './js/course-data.js',
  './js/course.js',
  './js/app.js'
];

// v27 used a shared namespace. Copy only our full audio responses, never
// delete the legacy bucket or use it to resolve documents/scripts.
async function preserveAudio() {
  const legacy = 'lingua-medica-v27';
  if (!(await caches.has(legacy))) return;
  const old = await caches.open(legacy);
  const audio = await caches.open(AUDIO_CACHE);
  for (const req of await old.keys()) {
    if (!req.url.startsWith(SCOPE) || !new URL(req.url).pathname.includes('/audio/')) continue;
    if (await audio.match(req)) continue;
    const response = await old.match(req);
    if (response && response.status === 200) await audio.put(req, response);
  }
}

self.addEventListener('install', event => {
  // A failed precache must leave the previous worker in service.
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => preserveAudio().catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(PREFIX) && key !== CACHE_NAME &&
          /^core-v\d+$/.test(key.slice(PREFIX.length))).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function fetchAndStore(event, name) {
  const req = event.request;
  return fetch(req).then(response => {
    if (response.status === 200 && response.url.startsWith(SCOPE)) {
      const copy = response.clone();
      event.waitUntil(caches.open(name).then(cache => cache.put(req, copy)).catch(() => {}));
    }
    return response;
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;

  if (new URL(req.url).pathname.includes('/audio/')) {
    if (req.headers.has('range')) return;
    event.respondWith(
      caches.match(req, { cacheName: AUDIO_CACHE })
        .then(cached => cached || fetchAndStore(event, AUDIO_CACHE))
    );
    return;
  }

  // Network-first, with an HTML fallback only for navigations.
  event.respondWith(
    fetchAndStore(event, CACHE_NAME).catch(async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      if (cached) return cached;
      if (req.mode === 'navigate') {
        return (await cache.match('./index.html')) || Response.error();
      }
      return Response.error();
    })
  );
});
