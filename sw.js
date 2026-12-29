/* Traductor Express: con señal usa la versión nueva; sin señal, la guardada */
const PREFIJO = "express|" + self.registration.scope + "|";
const CACHE = PREFIJO + "v4";
const ARCHIVOS = ["./", "index.html", "frases-db.js", "i18n.js", "icon-192.png",
  "banner_yucatan.png", "fondo_boton.jpg", "imagen/fondo_boton.jpg", "imagen/fondo_pantalla.jpg"];

self.addEventListener("install", e => {
  self.skipWaiting();
  // si falta algún archivo, los demás se guardan igual
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.allSettled(ARCHIVOS.map(a => c.add(new Request(a, { cache: "reload" }))))));
});

self.addEventListener("activate", e => {
  // borra solo las versiones viejas de esta app, no las de tus otros repositorios
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIJO) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // una sola copia por página: la clave va sin ?cliente=
  const u = new URL(req.url);
  u.search = "";
  const clave = u.href;
  const red = fetch(req.url, { cache: "no-cache" }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(clave, r.clone());
    return r;
  });
  e.waitUntil(red.catch(() => {}));
  const guardado = async () => (await caches.open(CACHE)).match(clave);
  // con señal débil no espera más de 3 segundos
  const lento = new Promise(ok => setTimeout(ok, 3000)).then(guardado);
  e.respondWith(
    Promise.race([red, lento.then(r => r || red)])
      .catch(async () => (await guardado()) || Response.error()));
});
