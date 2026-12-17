// Retrait de la V1 (17/12/2026) : ce service worker remplace l'ancien sur les appareils qui avaient installé l'appli.
// Il efface tous les caches, se désinscrit et recharge les pages ouvertes, qui affichent alors « appli remplacée ».
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k)
  await self.registration.unregister()
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url)
})()))
self.addEventListener('fetch', (e) => e.respondWith(fetch(e.request)))
