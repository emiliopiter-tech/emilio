const CACHE_NAME = 'isabel-arta-offline-v12';
const ASSETS = [
  "./",
  "./img/apple-touch-icon.png",
  "./img/arta_medallas.jpg",
  "./img/banner.jpg",
  "./img/extra_musica.jpg",
  "./img/icon-192.png",
  "./img/icon-512.png",
  "./img/logo_juegos.webp",
  "./img/logo_principal.webp",
  "./img/mod_fillblank.jpg",
  './img/mod_minimal.jpg',
  './img/mod_stories.jpg',
  './img/mod_riddles.jpg',
  "./img/mod_karaoke.jpg",
  "./img/mod_listen.jpg",
  "./img/mod_logic.jpg",
  "./img/mod_memory.jpg",
  "./img/mod_mirror.jpg",
  "./img/mod_missions.jpg",
  "./img/mod_oddone.jpg",
  "./img/mod_place.jpg",
  "./img/mod_scenes.jpg",
  "./img/mod_sequences.jpg",
  "./img/mod_syllables.jpg",
  "./img/portada.webp",
  "./img/poster_full.jpg",
  "./img/saludo_isabel.jpg",
  "./img_juegos/bingo.webp",
  "./img_juegos/chain.webp",
  "./img_juegos/classify.webp",
  "./img_juegos/intruder.webp",
  "./img_juegos/memory.webp",
  "./img_juegos/missing.webp",
  "./img_juegos/sentence.webp",
  "./img_juegos/sequence.webp",
  "./img_juegos/shadow.webp",
  "./img_juegos/wood.webp",
  './img_juegos/rhyme.webp',
  './img_juegos/opposites.webp',
  './img_juegos/wordsearch.webp',
  './img_juegos/simon.webp',
  './audios/portada.mp3',
  './audios/saludo.mp3',
  './audios/avatar.mp3',
  './audios/banner.mp3',
  './audios/empezamos.mp3',
  './audios/bien_hecho.mp3',
  './audios/muy_bien.mp3',
  './audios/bloque_ok.mp3',
  './audios/todos_bloques.mp3',
  './audios/mas_despacio.mp3',
  './audios/variar_orden.mp3',
  './audios/crea_frase.mp3',
  './audios/reintento.mp3',
  './audios/pista_intruso.mp3',
  './audios/pista_silabas.mp3',
  './audios/orden_perfecto.mp3',
  './audios/loto_completo.mp3',
  './audios/prueba_voz.mp3',
  "./index.html",
  "./manifest.json",
  "./rincon_juegos_isabel_y_arta.html"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((networkResp) => {
        if (networkResp && networkResp.status === 200 && networkResp.type === 'basic') {
          const copy = networkResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return networkResp;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
