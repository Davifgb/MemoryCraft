const CACHE_NAME = 'memorycraft-v1';

const urlsToCache = [
    './',
    './pages/index.html',
    './pages/game.html',

    './css/reset.css',
    './css/login.css',
    './css/game.css',

    './js/login.js',
    './js/game.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                return response || fetch(event.request);
            })
    );
});