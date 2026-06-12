const CACHE = 'toeic-long-v1';
const ASSETS = [
  '/toeic-long-app/',
  '/toeic-long-app/index.html',
  '/toeic-long-app/passages.js',
  '/toeic-long-app/passages2.js',
  '/toeic-long-app/manifest.json',
  '/toeic-long-app/icon-192.png',
  '/toeic-long-app/icon-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request))); });
