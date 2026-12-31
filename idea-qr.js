// Media luna en la pantalla del QR: ideas por correo
(function () {
  const T = {
    es:"💡 ¿Tienes alguna idea para mejorar este traductor? Envíame un correo",
    en:"💡 Any idea to improve this translator? Send me an email",
    de:"💡 Eine Idee für diesen Übersetzer? Schick mir eine E-Mail",
    fr:"💡 Une idée pour améliorer ce traducteur ? Écrivez-moi",
    it:"💡 Un’idea per migliorare questo traduttore? Scrivimi",
    pt:"💡 Tem uma ideia para melhorar este tradutor? Envie um e-mail",
    nl:"💡 Een idee voor deze vertaler? Stuur me een e-mail",
    sv:"💡 Har du en idé för översättaren? Mejla mig",
    tr:"💡 Bu çevirmen için bir fikrin mi var? Bana e-posta gönder",
    ru:"💡 Есть идея, как улучшить переводчик? Напишите мне",
    ar:"💡 هل لديك فكرة لتحسين المترجم؟ راسلني",
    hi:"💡 अनुवादक को बेहतर बनाने का कोई सुझाव? मुझे ईमेल करें",
    ja:"💡 改善のアイデアはありますか？メールをください",
    ko:"💡 번역기 개선 아이디어가 있나요? 이메일 주세요",
    "zh-CN":"💡 有改进翻译器的想法吗？请发邮件给我"
  };
  const ventana = document.getElementById("qrx-ov");
  const a = document.createElement("a");
  a.id = "ideaQR";
  a.href = "mailto:proyectosolaronline@gmail.com?subject=" + encodeURIComponent("Idea para el traductor");
  a.style.cssText = "position:fixed;top:env(safe-area-inset-top,0px);left:50%;transform:translateX(-50%);z-index:5;width:min(88vw,340px);height:64px;display:block;color:#fff;font:700 11.5px/1.25 system-ui,sans-serif;text-align:center;text-decoration:none";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.style.cssText = "position:absolute;left:0;top:0;overflow:hidden";
  const texto = document.createElement("span");
  texto.style.cssText = "position:absolute;left:36px;right:36px;top:1px;height:54px;display:flex;align-items:center;justify-content:center";
  a.append(svg, texto);
  // Color moderno y movimiento suave
  const css = document.createElement("style");
  css.textContent =
    "@keyframes ideaBaja{from{transform:translate(-50%,-100%)}to{transform:translate(-50%,0)}}" +
    "@keyframes ideaLuz{0%,100%{opacity:.45}50%{opacity:1}}" +
    "#qrx-ov.open #ideaQR{animation:ideaBaja .5s ease-out}" +
    "#ideaQR .gl{animation:ideaLuz 2.4s ease-in-out infinite}" +
    "@media (prefers-reduced-motion:reduce){#ideaQR,#ideaQR .gl{animation:none!important}}";
  document.head.append(css);
  ventana.append(a);

  // Glifo: cartucho redondeado con número maya (puntos y barras)
  const glifo = n => {
    const barras = Math.floor(n / 5), puntos = n % 5;
    const alto = barras * 3.5 + (puntos ? 3.5 : 0);
    let y = alto / 2, p = '';
    for (let i = 0; i < barras; i++) { y -= 3.5; p += '<rect x="-5" y="' + (y + .75) + '" width="10" height="2" rx="1" fill="#fff"/>'; }
    for (let i = 0; i < puntos; i++) p += '<circle cx="' + (i - (puntos - 1) / 2) * 3 + '" cy="' + (y - 1.75) + '" r="1.25" fill="#fff"/>';
    return p;
  };
  // Se dibuja al tamaño real de la pantalla, sin estirar
  function dibujarMarco() {
    const W = a.clientWidth;
    const linea = "M4 -8L28 52Q31 59 39 59H" + (W - 39) + "Q" + (W - 31) + " 59 " + (W - 28) + " 52L" + (W - 4) + " -8";
    svg.setAttribute("width", W); svg.setAttribute("height", 64);
    const grad = (id, x2, y2, colores) => '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' +
      colores.map((c, i) => '<stop offset="' + i / (colores.length - 1) + '" stop-color="' + c + '"/>').join("") + "</linearGradient>";
    svg.innerHTML = "<defs>" + grad("ideaFondo", W, 64, ["#1e1b4b", "#4c1d95"]) +
      grad("ideaBorde", W, 0, ["#06b6d4", "#8b5cf6", "#ec4899"]) + "</defs>" + '<path d="' + linea + 'Z" fill="url(#ideaFondo)"/><path d="' + linea + '" fill="none" stroke="url(#ideaBorde)" stroke-width="9" stroke-linejoin="round"/>';
    const guia = svg.querySelector("path[stroke]");
    const ini = 14, fin = guia.getTotalLength() - 14;
    const n = Math.floor((fin - ini) / 18);
    for (let i = 0; i <= n; i++) {
      const q = guia.getPointAtLength(ini + (fin - ini) * i / n);
      const g = document.createElementNS(NS, "g");
      g.setAttribute("transform", "translate(" + q.x + " " + q.y + ") scale(.55)");
      g.innerHTML = '<g class="gl" style="animation-delay:' + (i * .12).toFixed(2) + 's">' + glifo([1, 7, 3, 9, 4, 11][i % 6]) + "</g>";
      svg.append(g);
    }
  }
  new MutationObserver(() => {
    if (!ventana.classList.contains("open")) return;
    dibujarMarco();
    const c = document.getElementById("txPop").hidden ? txUI() : txDst.code;
    texto.textContent = T[c === "yua" ? "es" : c] || T.en;
  }).observe(ventana, { attributes: true, attributeFilter: ["class"] });
})();
