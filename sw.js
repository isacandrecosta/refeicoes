// Guarda a app no aparelho para funcionar sem internet. Tenta sempre a versão nova primeiro.
const CACHE = 'refeicoes-3';
const FICHEIROS = ['./', 'index.html', 'app.css', 'icone.svg', 'icone-192.png', 'icone-512.png', 'icone-mascara.png', 'manifest.webmanifest', 'js/app.js', 'js/motor.js', 'js/alimentos.js', 'js/receitas.js', 'js/passos.js', 'js/imagens.js'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHEIROS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('refeicoes-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then((x) => x.put(e.request, c))); } return r; }).catch(() => caches.match(e.request)));
});
