const SCOPE_PREFIX = '/aura';
const CACHE_NAME = 'aura-portfolio-v2';
const urlsToCache = [
  `${SCOPE_PREFIX}/`,
  `${SCOPE_PREFIX}/manifest.json`,
  `${SCOPE_PREFIX}/_next/static/css/app/layout.css`,
  `${SCOPE_PREFIX}/_next/static/chunks/app/layout.js`,
  `${SCOPE_PREFIX}/_next/static/chunks/app/page.js`,
  `${SCOPE_PREFIX}/Assets/Images/hero-bg.jpg`,
  `${SCOPE_PREFIX}/favicon.ico`
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('Service Worker installed');
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('Service Worker activated');
      return self.clients.claim();
    })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', (event) => {
  // Only handle requests within the configured scope prefix to avoid
  // interfering with other projects on the same origin.
  const reqUrl = new URL(event.request.url);
  if (!reqUrl.pathname.startsWith(SCOPE_PREFIX)) {
    return; // let the network handle it
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) return response;

        const fetchRequest = event.request.clone();
        return fetch(fetchRequest).then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }

          const responseToCache = networkResponse.clone();

          if (event.request.url.includes('/_next/') ||
              event.request.url.includes('/Assets/') ||
              event.request.url.endsWith('.css') ||
              event.request.url.endsWith('.js') ||
              event.request.url.endsWith('.jpg') ||
              event.request.url.endsWith('.png') ||
              event.request.url.endsWith('.webp') ||
              event.request.url.endsWith('.avif')) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }

          return networkResponse;
        }).catch(() => {
          if (event.request.headers.get('accept')?.includes('text/html')) {
            return caches.match(`${SCOPE_PREFIX}/`);
          }
        });
      })
  );
});

// Background sync for offline actions (optional)
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Handle background sync logic here
      console.log('Background sync triggered')
    );
  }
});

// Push notification handler (optional)
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'New notification from Aura Portfolio',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    }
  };
  
  event.waitUntil(
    self.registration.showNotification('Aura Portfolio', options)
  );
});
