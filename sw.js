/* Traductor Express: con señal usa la versión nueva; sin señal, la guardada */
const PREFIJO = "express|" + self.registration.scope + "|";
const CACHE = PREFIJO + "v5";
const ARCHIVOS = ["./", "index.html", "frases-db.js", "i18n.js", "icon-192.png",
  "banner_yucatan.png", "fondo_boton.jpg", "imagen/fondo_boton.jpg", "imagen/fondo_pantalla.jpg",
  "ayuda-crisis.html", "tutorial.js", "tutorial.mp4"];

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

// el video se pide por partes (sobre todo en iPhone): se le entrega solo el trozo pedido
async function trozo(res, rango) {
  const m = /bytes=(\d*)-(\d*)/.exec(rango);
  if (!m || res.status !== 200) return res;
  const datos = await res.blob(), total = datos.size;
  const ini = m[1] ? Number(m[1]) : Math.max(0, total - Number(m[2]));
  const fin = m[1] && m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
  if (ini > fin) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + total } });
  return new Response(datos.slice(ini, fin + 1), { status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "video/mp4",
    "Content-Range": "bytes " + ini + "-" + fin + "/" + total,
    "Content-Length": String(fin - ini + 1),
    "Accept-Ranges": "bytes" } });
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // una sola copia por página: la clave va sin ?cliente=
  const u = new URL(req.url);
  u.search = "";
  const clave = u.href;
  const guardado = async () => (await caches.open(CACHE)).match(clave);
  const bajar = () => fetch(req.url, { cache: "no-cache" }).then(async r => {
    if (r.status === 200) await (await caches.open(CACHE)).put(clave, r.clone());
    return r;
  });
  const rango = req.headers.get("range");
  if (rango) {
    // primero la copia guardada, para no bajar el video completo en cada trozo
    e.respondWith(guardado().then(r => r || bajar()).then(r => trozo(r, rango)));
    return;
  }
  const red = bajar();
  e.waitUntil(red.catch(() => {}));
  // con señal débil no espera más de 3 segundos
  const lento = new Promise(ok => setTimeout(ok, 3000)).then(guardado);
  e.respondWith(
    Promise.race([red, lento.then(r => r || red)])
      .catch(async () => (await guardado()) || Response.error()));
});
