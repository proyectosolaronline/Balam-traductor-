/* Efecto en los botones Traducir del exprés (pantalla y teclado): dos palabras al centro + luces de pista */
(function () {
  var txt = document.getElementById('txIn');
  if (!txt) return;
  var SEL = '#txGo, #txMain .kbxTop .ir';
  var N = 11, activos = [], corriendo = false, inicio = null;

  var css = document.createElement('style');
  css.textContent =
    '#txModal #txGo.ef-on{position:relative}' +
    '#txModal #txGo.ef-on,#txModal .kbxTop .ir.ef-on{overflow:hidden;background:#04342c;color:transparent}' +
    '#txModal .kbxTop .ir{position:relative}' +
    '.ef-capa{position:absolute;inset:0;display:none;color:#fff;pointer-events:none}' +
    '.ef-on>.ef-capa{display:block}' +
    '.ef-pal{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;white-space:nowrap}' +
    '.ef-pista{position:absolute;left:14px;right:14px;display:flex;justify-content:space-between}' +
    '.ef-pista i{width:4px;height:4px;border-radius:50%;background:#fac775}';
  document.head.appendChild(css);

  function crear(tag, clase, padre) {
    var e = document.createElement(tag);
    e.className = clase;
    padre.appendChild(e);
    return e;
  }

  function preparar(btn) {
    if (btn.ef && btn.ef.capa.parentNode === btn) return btn.ef;
    var capa = crear('span', 'ef-capa', btn);
    capa.setAttribute('aria-hidden', 'true');
    var ef = { capa: capa, izq: crear('span', 'ef-pal', capa), der: crear('span', 'ef-pal', capa), luces: [] };
    ['top', 'bottom'].forEach(function (lado) {
      var fila = crear('span', 'ef-pista', capa);
      fila.style[lado] = '4px';
      for (var i = 0; i < N; i++) {
        ef.luces.push({ e: crear('i', '', fila), d: Math.min(i, N - 1 - i) });
      }
    });
    btn.ef = ef;
    return ef;
  }

  function paso(ts) {
    if (!activos.length) { corriendo = false; return; }
    if (inicio === null) inicio = ts;
    var m = (ts - inicio) % 2000;
    var x = (1 - Math.min(m / 1000, 1)) * 100;
    var k = m >= 1000 ? (m - 1000) / 1000 * 9 : -9;
    activos.forEach(function (ef) {
      ef.izq.style.transform = 'translateX(' + -x + '%)';
      ef.der.style.transform = 'translateX(' + x + '%)';
      ef.luces.forEach(function (l) {
        var d = k - l.d;
        l.e.style.opacity = d >= 0 && d < 2.5 ? 1 : 0.15;
      });
    });
    requestAnimationFrame(paso);
  }

  function revisar() {
    var hay = txt.value.trim().length > 0;
    activos = [];
    document.querySelectorAll(SEL).forEach(function (btn) {
      var ef = preparar(btn);
      var nodo = btn.firstChild;
      if (nodo && nodo.nodeType === 3) {
        var label = nodo.textContent.replace('\u2192', '').trim();
        if (label && ef.izq.textContent !== label) ef.izq.textContent = ef.der.textContent = label;
      }
      btn.classList.toggle('ef-on', hay);
      if (hay) activos.push(ef);
    });
    if (activos.length && !corriendo) {
      corriendo = true;
      inicio = null;
      requestAnimationFrame(paso);
    }
  }

  setInterval(revisar, 200);
})();
