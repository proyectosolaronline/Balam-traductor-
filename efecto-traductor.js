/* Efecto del botón Traducir: dos palabras al centro + luces de pista */
(function () {
  var btn = document.getElementById('txGo');
  var txt = document.getElementById('txIn');
  if (!btn || !txt) return;

  var css = document.createElement('style');
  css.textContent =
    '#txModal #txGo.ef-on{position:relative;overflow:hidden;background:#04342c;color:transparent}' +
    '#txGo.ef-on>span:not(.ef-capa){visibility:hidden}' +
    '.ef-capa{position:absolute;inset:0;display:none;color:#fff;pointer-events:none}' +
    '.ef-on .ef-capa{display:block}' +
    '.ef-pal{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;white-space:nowrap}' +
    '.ef-pista{position:absolute;left:18px;right:18px;display:flex;justify-content:space-between}' +
    '.ef-pista i{width:5px;height:5px;border-radius:50%;background:#fac775}';
  document.head.appendChild(css);

  function crear(tag, clase, padre) {
    var e = document.createElement(tag);
    e.className = clase;
    padre.appendChild(e);
    return e;
  }

  var capa = crear('span', 'ef-capa', btn);
  capa.setAttribute('aria-hidden', 'true');
  var izq = crear('span', 'ef-pal', capa);
  var der = crear('span', 'ef-pal', capa);
  var luces = [], N = 11;
  ['top', 'bottom'].forEach(function (lado) {
    var fila = crear('span', 'ef-pista', capa);
    fila.style[lado] = '7px';
    for (var i = 0; i < N; i++) {
      luces.push({ e: crear('i', '', fila), d: Math.min(i, N - 1 - i) });
    }
  });

  var activo = false, inicio = null;

  function paso(ts) {
    if (!activo) return;
    if (inicio === null) inicio = ts;
    var m = (ts - inicio) % 2000;
    var x = (1 - Math.min(m / 1000, 1)) * 100;
    var k = m >= 1000 ? (m - 1000) / 1000 * 9 : -9;
    izq.style.transform = 'translateX(' + -x + '%)';
    der.style.transform = 'translateX(' + x + '%)';
    luces.forEach(function (l) {
      var d = k - l.d;
      l.e.style.opacity = d >= 0 && d < 2.5 ? 1 : 0.15;
    });
    requestAnimationFrame(paso);
  }

  function revisar() {
    /* la app reescribe el texto del botón al cambiar de idioma: se vuelve a colocar la capa */
    if (capa.parentNode !== btn) btn.appendChild(capa);
    var nodo = btn.firstChild;
    if (nodo && nodo.nodeType === 3) {
      var label = nodo.textContent.replace('→', '').trim();
      if (label && izq.textContent !== label) izq.textContent = der.textContent = label;
    }
    var hay = !!txt.value.trim();
    if (hay === activo) return;
    activo = hay;
    inicio = null;
    btn.classList.toggle('ef-on', hay);
    if (hay) requestAnimationFrame(paso);
  }

  setInterval(revisar, 250);
})();
