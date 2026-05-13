self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // A simple dummy fetch handler to satisfy PWA install requirements.
  // We just let the browser handle requests normally.
  e.respondWith(fetch(e.request).catch(() => new Response("Offline Mode")));
});

self.addEventListener('push', (e) => {
  // Push notifications logic if implemented from server
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientsArr) => {
      // If a Window tab matching the targeted URL already exists, focus that;
      if (clientsArr.length > 0) {
        return clientsArr[0].focus();
      }
      return clients.openWindow('/');
    })
  );
});
