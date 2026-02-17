const CACHE_NAME = 'aura-portfolio-v1';
const STATIC_CACHE = 'static-cache-v1';
const RUNTIME_CACHE = 'runtime-cache-v1';

// Assets to cache on install
const STATIC_ASSETS = [
  '/',
  '/Assets/Images/portfolioimg.webp',
  // Add other static assets as needed
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(STATIC_ASSETS))
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      );
    })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests and external requests
  if (request.method !== 'GET' || url.origin !== location.origin) {
    return;
  }

  // Strategy: Cache first for static assets, network first for API calls
  const isStaticAsset = url.pathname.includes('/Assets/') || 
                       url.pathname.includes('/_next/static/') ||
                       url.pathname.endsWith('.js') ||
                       url.pathname.endsWith('.css') ||
                       url.pathname.endsWith('.webp') ||
                       url.pathname.endsWith('.jpg') ||
                       url.pathname.endsWith('.png');

  event.respondWith(
    caches.open(isStaticAsset ? STATIC_CACHE : RUNTIME_CACHE)
      .then((cache) => cache.match(request))
      .then((response) => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }

        return fetch(request)
          .then((networkResponse) => {
            // Cache successful network responses
            if (networkResponse.ok && isStaticAsset) {
              cache.put(request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => {
            // Return a basic offline page for HTML requests
            if (request.headers.get('accept')?.includes('text/html')) {
              return new Response(
                '<html><body><h1>Offline</h1><p>Please check your connection.</p></body></html>',
                { status: 503, statusText: 'Service Unavailable' }
              );
            }
          });
      })
  );
});
