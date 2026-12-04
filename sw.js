// Service worker do SOBRA: guarda o jogo no celular para funcionar sem internet.
// Ao publicar uma versão nova, mude o número em VERSAO para os celulares baixarem a atualização.
const VERSAO = 'sobra-v15';
const ARQUIVOS = [
  './',
  './index.html',
  './sobra.html',
  './valendo.html',
  './quem.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './vendor/peerjs.min.js',
  './vendor/qrcode.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Responde com o que está guardado e, em segundo plano, busca a versão mais nova.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSAO).then(async cache => {
      // ignoreSearch: o link de convite (?sala=...) abre o mesmo index.html guardado
      const guardado = await cache.match(req, {ignoreSearch: true}) ||
                       (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);
      const rede = fetch(req).then(res => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => guardado);
      return guardado || rede;
    })
  );
});
