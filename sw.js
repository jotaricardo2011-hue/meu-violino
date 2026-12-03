// Modo offline do Meu Violino.
// Página (HTML): busca sempre a versão nova na internet; sem internet, usa a cópia guardada.
// Sons, imagens e o resto: usa a cópia guardada e atualiza em segundo plano.
// Suba a versão a cada mudança publicada.
const CACHE = 'mv-v5';
const FILES = ["./", "index.html", "licoes.js", "lib/abcjs-basic-min.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "abertura.gif", "clave.webp", "braco.webp", "sons/violin-mp3/A3.mp3", "sons/violin-mp3/A4.mp3", "sons/violin-mp3/A5.mp3", "sons/violin-mp3/A6.mp3", "sons/violin-mp3/A7.mp3", "sons/violin-mp3/Ab3.mp3", "sons/violin-mp3/Ab4.mp3", "sons/violin-mp3/Ab5.mp3", "sons/violin-mp3/Ab6.mp3", "sons/violin-mp3/Ab7.mp3", "sons/violin-mp3/B3.mp3", "sons/violin-mp3/B4.mp3", "sons/violin-mp3/B5.mp3", "sons/violin-mp3/B6.mp3", "sons/violin-mp3/B7.mp3", "sons/violin-mp3/Bb3.mp3", "sons/violin-mp3/Bb4.mp3", "sons/violin-mp3/Bb5.mp3", "sons/violin-mp3/Bb6.mp3", "sons/violin-mp3/Bb7.mp3", "sons/violin-mp3/C3.mp3", "sons/violin-mp3/C4.mp3", "sons/violin-mp3/C5.mp3", "sons/violin-mp3/C6.mp3", "sons/violin-mp3/C7.mp3", "sons/violin-mp3/D3.mp3", "sons/violin-mp3/D4.mp3", "sons/violin-mp3/D5.mp3", "sons/violin-mp3/D6.mp3", "sons/violin-mp3/D7.mp3", "sons/violin-mp3/Db3.mp3", "sons/violin-mp3/Db4.mp3", "sons/violin-mp3/Db5.mp3", "sons/violin-mp3/Db6.mp3", "sons/violin-mp3/Db7.mp3", "sons/violin-mp3/E3.mp3", "sons/violin-mp3/E4.mp3", "sons/violin-mp3/E5.mp3", "sons/violin-mp3/E6.mp3", "sons/violin-mp3/E7.mp3", "sons/violin-mp3/Eb3.mp3", "sons/violin-mp3/Eb4.mp3", "sons/violin-mp3/Eb5.mp3", "sons/violin-mp3/Eb6.mp3", "sons/violin-mp3/Eb7.mp3", "sons/violin-mp3/F3.mp3", "sons/violin-mp3/F4.mp3", "sons/violin-mp3/F5.mp3", "sons/violin-mp3/F6.mp3", "sons/violin-mp3/F7.mp3", "sons/violin-mp3/G3.mp3", "sons/violin-mp3/G4.mp3", "sons/violin-mp3/G5.mp3", "sons/violin-mp3/G6.mp3", "sons/violin-mp3/G7.mp3", "sons/violin-mp3/Gb3.mp3", "sons/violin-mp3/Gb4.mp3", "sons/violin-mp3/Gb5.mp3", "sons/violin-mp3/Gb6.mp3", "sons/violin-mp3/Gb7.mp3", "sons/acoustic_grand_piano-mp3/A1.mp3", "sons/acoustic_grand_piano-mp3/A2.mp3", "sons/acoustic_grand_piano-mp3/A3.mp3", "sons/acoustic_grand_piano-mp3/A4.mp3", "sons/acoustic_grand_piano-mp3/A5.mp3", "sons/acoustic_grand_piano-mp3/A6.mp3", "sons/acoustic_grand_piano-mp3/Ab1.mp3", "sons/acoustic_grand_piano-mp3/Ab2.mp3", "sons/acoustic_grand_piano-mp3/Ab3.mp3", "sons/acoustic_grand_piano-mp3/Ab4.mp3", "sons/acoustic_grand_piano-mp3/Ab5.mp3", "sons/acoustic_grand_piano-mp3/Ab6.mp3", "sons/acoustic_grand_piano-mp3/B1.mp3", "sons/acoustic_grand_piano-mp3/B2.mp3", "sons/acoustic_grand_piano-mp3/B3.mp3", "sons/acoustic_grand_piano-mp3/B4.mp3", "sons/acoustic_grand_piano-mp3/B5.mp3", "sons/acoustic_grand_piano-mp3/B6.mp3", "sons/acoustic_grand_piano-mp3/Bb1.mp3", "sons/acoustic_grand_piano-mp3/Bb2.mp3", "sons/acoustic_grand_piano-mp3/Bb3.mp3", "sons/acoustic_grand_piano-mp3/Bb4.mp3", "sons/acoustic_grand_piano-mp3/Bb5.mp3", "sons/acoustic_grand_piano-mp3/Bb6.mp3", "sons/acoustic_grand_piano-mp3/C1.mp3", "sons/acoustic_grand_piano-mp3/C2.mp3", "sons/acoustic_grand_piano-mp3/C3.mp3", "sons/acoustic_grand_piano-mp3/C4.mp3", "sons/acoustic_grand_piano-mp3/C5.mp3", "sons/acoustic_grand_piano-mp3/C6.mp3", "sons/acoustic_grand_piano-mp3/D1.mp3", "sons/acoustic_grand_piano-mp3/D2.mp3", "sons/acoustic_grand_piano-mp3/D3.mp3", "sons/acoustic_grand_piano-mp3/D4.mp3", "sons/acoustic_grand_piano-mp3/D5.mp3", "sons/acoustic_grand_piano-mp3/D6.mp3", "sons/acoustic_grand_piano-mp3/Db1.mp3", "sons/acoustic_grand_piano-mp3/Db2.mp3", "sons/acoustic_grand_piano-mp3/Db3.mp3", "sons/acoustic_grand_piano-mp3/Db4.mp3", "sons/acoustic_grand_piano-mp3/Db5.mp3", "sons/acoustic_grand_piano-mp3/Db6.mp3", "sons/acoustic_grand_piano-mp3/E1.mp3", "sons/acoustic_grand_piano-mp3/E2.mp3", "sons/acoustic_grand_piano-mp3/E3.mp3", "sons/acoustic_grand_piano-mp3/E4.mp3", "sons/acoustic_grand_piano-mp3/E5.mp3", "sons/acoustic_grand_piano-mp3/E6.mp3", "sons/acoustic_grand_piano-mp3/Eb1.mp3", "sons/acoustic_grand_piano-mp3/Eb2.mp3", "sons/acoustic_grand_piano-mp3/Eb3.mp3", "sons/acoustic_grand_piano-mp3/Eb4.mp3", "sons/acoustic_grand_piano-mp3/Eb5.mp3", "sons/acoustic_grand_piano-mp3/Eb6.mp3", "sons/acoustic_grand_piano-mp3/F1.mp3", "sons/acoustic_grand_piano-mp3/F2.mp3", "sons/acoustic_grand_piano-mp3/F3.mp3", "sons/acoustic_grand_piano-mp3/F4.mp3", "sons/acoustic_grand_piano-mp3/F5.mp3", "sons/acoustic_grand_piano-mp3/F6.mp3", "sons/acoustic_grand_piano-mp3/G1.mp3", "sons/acoustic_grand_piano-mp3/G2.mp3", "sons/acoustic_grand_piano-mp3/G3.mp3", "sons/acoustic_grand_piano-mp3/G4.mp3", "sons/acoustic_grand_piano-mp3/G5.mp3", "sons/acoustic_grand_piano-mp3/G6.mp3", "sons/acoustic_grand_piano-mp3/Gb1.mp3", "sons/acoustic_grand_piano-mp3/Gb2.mp3", "sons/acoustic_grand_piano-mp3/Gb3.mp3", "sons/acoustic_grand_piano-mp3/Gb4.mp3", "sons/acoustic_grand_piano-mp3/Gb5.mp3", "sons/acoustic_grand_piano-mp3/Gb6.mp3"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // só apaga cópias antigas DESTE app: o site tem outros apps no mesmo armazenamento
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mv-v') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const pagina = req.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(req.url).pathname);
  if (pagina) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const r = await fetch(req, { cache: 'no-store' });
        if (r && r.ok) c.put('index.html', r.clone());
        return r;
      } catch (x) {
        return (await c.match('index.html')) || (await c.match('./')) || Response.error();
      }
    })());
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone());
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
