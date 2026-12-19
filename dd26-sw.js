const CACHE_NAME = 'dd26-d3-v3';
const APP_FILES = [
  './dd26.html',
  './coach.css',
  './d3-gallery.css',
  './coach.js',
  './dd26-manifest.webmanifest',
  './dd26-icon.svg',
  './dd26-coach.png',
  './dd26-captains.png',
  './team-china.png',
  './team-canada.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./dd26.html', copy));
          return response;
        })
        .catch(() => caches.match('./dd26.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
