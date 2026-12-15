// Permite instalar o LTI Hub como app. Rede primeiro; o cache só entra sem conexão.
const CACHE = 'lti-hub-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copia = res.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)));
        }
        return res;
      })
      .catch(async () => (await caches.match(req)) || Response.error())
  );
});
