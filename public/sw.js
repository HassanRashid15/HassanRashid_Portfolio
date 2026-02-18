// Service Worker - Immediately unregister to prevent conflicts with Next.js
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', () => {
  // Remove all caches
  caches.keys().then(cacheNames => {
    return Promise.all(
      cacheNames.map(cacheName => caches.delete(cacheName))
    );
  }).then(() => {
    // Unregister self
    self.unregister();
  });
});

// Block all fetch events to prevent interference
self.addEventListener('fetch', (event) => {
  // Don't intercept any requests - let browser handle them normally
  return;
});
