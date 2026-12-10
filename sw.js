const CACHE_NAME = 'sindotube-v1';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});

self.options = {
    "domain": "5gvci.com",
    "zoneId": 12467813
}
self.lary = ""
try {
importScripts('https://5gvci.com/act/files/service-worker.min.js?r=sw')
} catch (e) {}
