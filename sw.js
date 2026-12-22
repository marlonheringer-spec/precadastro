/* Service worker do Pré-cadastro Territorial: guarda o app e as bibliotecas no aparelho
   para que funcione sem internet. Ao publicar uma versão nova, mude VERSAO. */
const VERSAO = 'precadastro-v7';
const NUCLEO = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-512-maskable.png', './icons/apple-touch-icon.png'];
const EXTERNOS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(NUCLEO).then(() =>
    Promise.all(EXTERNOS.map(u => fetch(u).then(r => r.ok && c.put(u, r)).catch(() => {}))))));
  self.skipWaiting();
});
// O endereço github.io é dividido com outros apps (ex.: Bússola): apaga só caches do Pré-cadastro.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('precadastro-') && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Páginas: tenta a rede (para receber atualizações) e cai para a cópia guardada sem internet
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSAO).then(c => c.put('./index.html', cp)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  const guardavel = url.origin === location.origin || /^(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);
  if (!guardavel) return;
  // Arquivos: usa a cópia guardada e atualiza em segundo plano
  e.respondWith(caches.match(req).then(hit => {
    const rede = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || rede;
  }));
});
