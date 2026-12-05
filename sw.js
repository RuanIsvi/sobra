// Service worker do SOBRA: guarda o jogo no celular para funcionar sem internet.
// Ao publicar uma versão nova, mude o número em VERSAO para os celulares baixarem a atualização.
const VERSAO = 'sobra-v36';
const ARQUIVOS = [
  './',
  './index.html',
  './sobra.html',
  './valendo.html',
  './quem.html',
  './tabuleiro.html',
  './domino.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './vendor/peerjs.min.js',
  './vendor/qrcode.js',
  './ptr.js',
  './glass.css'
];

self.addEventListener('install', e => {
  // cache: 'reload' busca direto do servidor, sem pegar cópia antiga guardada pelo navegador
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Páginas: com internet, sempre a versão mais nova; sem internet, a guardada.
// Demais arquivos (ícones, bibliotecas): o guardado na hora e a atualização em segundo plano.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSAO).then(async cache => {
      // ignoreSearch: o link de convite (?sala=...) abre a mesma página guardada
      const guardado = await cache.match(req, {ignoreSearch: true}) ||
                       (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);
      const rede = fetch(req, req.mode === 'navigate' ? {cache: 'no-cache'} : undefined).then(res => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      });
      if (req.mode === 'navigate'){
        // espera a rede por até 4 s; se não vier (sem sinal, sinal fraco), abre a guardada
        const limite = new Promise(ok => setTimeout(() => ok(null), 4000));
        const r = await Promise.race([rede.catch(() => null), limite]);
        return r || guardado || rede;
      }
      return guardado || rede.catch(() => guardado);
    })
  );
});
