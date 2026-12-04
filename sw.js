// Endereço antigo: apaga a cópia guardada e leva o tablet para o endereço novo.
const NOVO = 'https://digitalpressbr.github.io/varanda/';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(cs => Promise.all(cs.map(c => c.navigate(NOVO).catch(() => {})))));
});
self.addEventListener('fetch', () => {});
