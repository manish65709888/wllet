// Minimal service worker - network first, no aggressive caching
const CACHE_NAME = 'tiktok-wallet-v2';

self.addEventListener('install', e => {
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    // Clear ALL old caches
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', e => {
    // Always go to network - no cache
    return;
});