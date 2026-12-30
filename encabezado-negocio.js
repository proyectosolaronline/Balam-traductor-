/* Encabezado: bandera e idioma a la izquierda; datos del negocio a la derecha */
(function () {
  function iniciar() {
    var c = window.NEG;
    var cara = document.getElementById('txCaraMain');
    if (!c || window.ES_EXTERNO === false || !cara) return;

    var S = '#txModal #txCaraMain:has(>.neg)';
    var css = document.createElement('style');
    css.textContent =
      S + '{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;align-content:center;align-items:center;column-gap:8px;row-gap:0;height:46.5px;box-sizing:border-box;padding:1px 8px 1px 26px;overflow:hidden}' +
      S + '>i{grid-area:1/1;font-size:24px;line-height:28px}' +
      S + '>div:not(.neg){grid-area:2/1;text-align:center}' +
      S + '>div:not(.neg)>small{display:none}' +
      S + '>div:not(.neg)>b{font-size:11px;line-height:14px}' +
      '.neg{grid-area:1/2/3/3;min-width:0;text-align:right}' +
      '.neg>div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.neg .nom{font-size:14px;line-height:16px;font-weight:800}' +
      '.neg .des{font-size:10px;line-height:12px;font-weight:500;opacity:.9}' +
      '.neg .bts{display:flex;justify-content:flex-end;gap:5px;margin-top:1px}' +
      '.neg a{background:#FFBF00;color:#1A1200;border-radius:999px;padding:0 7px;font-size:9px;line-height:14px;font-weight:800;text-decoration:none}';
    document.head.appendChild(css);

    function crear(tag, clase, texto, padre) {
      var e = document.createElement(tag);
      e.className = clase;
      e.textContent = texto;
      padre.appendChild(e);
      return e;
    }

    var neg = crear('div', 'neg', '', cara);
    crear('div', 'nom', c.nombre, neg);
    if (c.descripcion) crear('div', 'des', c.descripcion, neg);
    var fila = crear('div', 'bts', '', neg);

    function boton(texto, url) {
      var a = crear('a', '', texto, fila);
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.onclick = function (ev) { ev.stopPropagation(); };
    }
    if (c.ubicacion) boton('📍 Cómo llegar',
      'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.ubicacion));
    if (c.link) boton(/wa\.me|whatsapp\.com/i.test(c.link) ? '💬 WhatsApp' : '🌐 Ver negocio', c.link);

    /* ===== Traducción del encabezado ===== */
    var partes = [], cache = {}, actual = 'es';
    function parte(el, texto) { if (el && texto) partes.push({ el: el, texto: texto, es: el.textContent }); }

    var giro = c.nombre;
    if (c.marca) {
      var marca = c.marca.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      giro = c.nombre.replace(new RegExp(marca, 'i'), '').trim();
    }
    parte(neg.querySelector('.nom'), giro);
    parte(neg.querySelector('.des'), c.descripcion);
    fila.querySelectorAll('a').forEach(function (a) { parte(a, a.textContent); });

    function traducir() {
 //     var l = txSrc && (txSrc.code === 'es' ? txDst : txSrc);
      var l = txSrc;
      var idioma = l && l.code !== 'yua' ? l.code : 'es';
      if (idioma === actual) return;
      actual = idioma;
      partes.forEach(function (p) {
        if (idioma === 'es') { p.el.textContent = p.es; return; }
        var k = idioma + '|' + p.texto;
        cache[k] = cache[k] || tr(p.texto, 'es', idioma);
        Promise.resolve(cache[k]).then(function (t) {
          if (actual !== idioma) return;
          p.el.textContent = p.el.className === 'nom' && c.marca ? c.marca + ' · ' + t : t;
        }).catch(function () {
          delete cache[k];
          if (actual === idioma) p.el.textContent = p.es;
        });
      });
    }
    new MutationObserver(traducir).observe(cara, { subtree: true, childList: true, characterData: true });
    traducir();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
