const CACHE_NAME = 'athkari-pwa-v2';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/icon.svg',
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL).catch((err) => console.log('Cache AddAll error', err));
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName.startsWith('athkari-pwa-')) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  
  if (request.method !== 'GET') return;
  
  e.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        e.waitUntil(
          fetch(request).then((response) => {
            if (response && response.status === 200) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, response);
              });
            }
          }).catch(() => {})
        );
        return cachedResponse;
      }
      
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });
        }
        return response;
      }).catch(() => {
        if (request.destination === 'document') {
          return caches.match('/');
        }
        return new Response("Offline Content - التطبيق يعمل الآن بدون إنترنت", { status: 503 });
      });
    })
  );
});

self.addEventListener('push', (e) => {
  let title = 'أذكاري';
  let options = {
    body: 'لديك إشعار جديد',
    icon: '/icon-192.png',
    badge: '/icon.svg',
    vibrate: [100, 50, 100],
    data: { url: '/' }
  };

  if (e.data) {
    try {
      const data = e.data.json();
      title = data.title || title;
      options.body = data.body || options.body;
      options.data.url = data.url || '/';
    } catch (err) {
      options.body = e.data.text();
    }
  }

  e.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientsArr) => {
      const targetUrl = e.notification.data.url || '/';
      if (clientsArr.length > 0) {
        clientsArr[0].navigate(targetUrl);
        return clientsArr[0].focus();
      }
      return clients.openWindow(targetUrl);
    })
  );
});

self.addEventListener('sync', (event) => {
  console.log('Background sync triggered', event.tag);
  if (event.tag === 'sync-data') {
    event.waitUntil(Promise.resolve());
  }
});

self.addEventListener('periodicsync', (event) => {
  console.log('Periodic background sync triggered', event.tag);
  if (event.tag === 'update-data') {
    event.waitUntil(Promise.resolve());
  }
});
