/* Conversaciones guardadas: botón flotante. Usa el idioma del turista y del promotor elegidos en el traductor. */
(function () {
  const $ = id => document.getElementById(id);
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  // t = turista pregunta, p = promotor responde, $ = respuesta con precio
  const G = {
    "🏺": [["t","Busco artesanías. ¿Qué es esta pieza?","I'm looking for handicrafts. What is this piece?","Je cherche de l'artisanat. Qu'est-ce que c'est ?","Ich suche Kunsthandwerk. Was ist das?"],
      ["p","Es una pieza tallada en madera, hecha a mano.","It is a hand-carved wooden piece.","C'est une pièce en bois sculptée à la main.","Das ist ein handgeschnitztes Stück aus Holz."],
      ["t","¿Cuánto cuesta?","How much is it?","Combien ça coûte ?","Wie viel kostet das?"],["$"]],
    "🏨": [["t","Busco un hotel para esta noche.","I'm looking for a hotel for tonight.","Je cherche un hôtel pour ce soir.","Ich suche ein Hotel für heute Nacht."],
      ["p","Tenemos habitación con aire acondicionado y desayuno.","We have a room with air conditioning and breakfast.","Nous avons une chambre climatisée avec petit-déjeuner.","Wir haben ein Zimmer mit Klimaanlage und Frühstück."],
      ["t","¿Cuánto cuesta por noche?","How much is it per night?","Quel est le prix par nuit ?","Was kostet es pro Nacht?"],["$"]],
    "🚌": [["t","Quiero viajar en autobús. ¿A qué hora sale?","I want to travel by bus. What time does it leave?","Je veux voyager en bus. À quelle heure part-il ?","Ich möchte mit dem Bus fahren. Wann fährt er ab?"],
      ["p","Sale a las nueve de la mañana.","It leaves at nine in the morning.","Il part à neuf heures du matin.","Er fährt um neun Uhr morgens ab."],
      ["t","¿Cuánto cuesta el boleto?","How much is the ticket?","Combien coûte le billet ?","Was kostet die Fahrkarte?"],["$"]],
    "✈️": [["t","Quiero viajar en avión. ¿Cuánto cuesta?","I want to fly. How much is it?","Je veux prendre l'avion. Combien ça coûte ?","Ich möchte fliegen. Was kostet das?"],["$"],
      ["p","Confirme el horario y el precio con la aerolínea.","Please confirm the time and price with the airline.","Confirmez l'horaire et le prix auprès de la compagnie.","Bitte bestätigen Sie Zeit und Preis bei der Fluggesellschaft."]]
  };
  const PRECIO = ["El precio es","The price is","Le prix est","Der Preis ist"], FIJOS = ["es","en","fr","de"];
  const frases = [PRECIO].concat(...Object.values(G).map(g => g.filter(x => x[0] !== "$").map(x => x.slice(1))));
  const memo = leer("convTr", {});
  const texto = (f, c) => FIJOS.includes(c) ? f[FIJOS.indexOf(c)] : (memo[c] || {})[f[0]];
  const turista = () => (txDst.code !== "es" ? txDst : txSrc).code;
  const promotor = () => { const par = [txSrc.code, txDst.code]; return par.includes("es") ? "es" : par.find(c => c !== turista()) || "es"; };

  // con internet deja guardadas en el celular las frases del idioma elegido
  const ocupados = {};
  async function preparar(c) {
    if (FIJOS.includes(c) || ocupados[c] || !navigator.onLine) return;
    ocupados[c] = true;
    for (const f of frases) {
      if (texto(f, c)) continue;
      try { (memo[c] = memo[c] || {})[f[0]] = await tr(f[0], "es", c); guardar("convTr", memo); } catch (e) { break; }
    }
    ocupados[c] = false;
    if (caja.classList.contains("ver")) pinta();
  }
  fetch("conversaciones.js").then(r => r.ok ? r.text() : "").then(s => { if (s) try { localStorage.setItem("convJS", s); } catch (e) {} }).catch(() => {});

  document.head.insertAdjacentHTML("beforeend", `<style>
#convBtn{position:fixed;right:14px;top:calc(18px + env(safe-area-inset-top));z-index:105;width:52px;height:52px;border-radius:50%;border:2px solid #04281f;background:#FFBF00;font-size:26px;box-shadow:0 6px 16px rgba(0,0,0,.35)}
#conv,#convPad{position:fixed;z-index:116;display:none;flex-direction:column;gap:8px;background:#04281f;color:#fff}
#conv{inset:0;padding:calc(8px + env(safe-area-inset-top)) 8px calc(8px + env(safe-area-inset-bottom))}
#conv.ver,#convPad.ver{display:flex}
#conv button,#convPad button,#convPad input,#convPad select{min-height:48px;border:0;border-radius:14px;font:700 16px system-ui,sans-serif}
#conv button,#convPad button{background:#0f4c3f;color:#fff;padding:8px 12px}
#conv .fila{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#conv .sel,#convPad .ok{background:#FFBF00;color:#1A1200}
#conv .chat{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
#conv .chat button{flex:none;max-width:90%;text-align:start}
#conv .chat .t{align-self:flex-start;background:#5b21b6}
#conv .chat .p{align-self:flex-end;background:#047857}
#conv small{display:block;font-weight:400;opacity:.8}
#convPad{left:0;right:0;bottom:0;z-index:117;padding:10px;border-radius:18px 18px 0 0;background:#0b2b3a}
#convPad .fila{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#convPad input,#convPad select{width:100%;min-width:0;padding:0 8px}
</style>`);
  document.body.insertAdjacentHTML("beforeend", `<button id="convBtn" type="button" aria-label="Conversaciones">💬</button>
<div id="conv"><div class="fila"></div><div class="chat"></div><button type="button" class="cerrar">✕ Cerrar</button></div>
<div id="convPad"><output style="font-size:24px;text-align:center"></output>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><select><option>USD</option><option>EUR</option><option>CAD</option><option>GBP</option><option>JPY</option><option>MXN</option></select><input inputmode="decimal" placeholder="Pesos por 1"></div>
<div class="fila"></div><button type="button" class="ok">✔ Decir precio</button><button type="button" class="no">Cerrar</button></div>`);
  const caja = $("conv"), pad = $("convPad"), btn = $("convBtn"), chat = caja.querySelector(".chat");
  const [mon, tc] = [pad.querySelector("select"), pad.querySelector("input")];
  let grupo = "🏺", digitos = "", precios = {};
  const decir = (s, c) => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = LOCALE[c] || c; speechSynthesis.speak(u); };
  const cambio = m => m === "MXN" ? 1 : parseFloat(String(leer("tc" + m, m === "USD" ? "20.12" : "")).replace(",", ".")) || 0;
  const dinero = n => "$" + n + " MXN" + (mon.value !== "MXN" && cambio(mon.value) ? " (≈ " + (n / cambio(mon.value)).toFixed(2) + " " + mon.value + ")" : "");

  function pinta() {
    const T = turista(), P = promotor();
    chat.textContent = "";
    caja.querySelectorAll(".fila button").forEach(b => b.classList.toggle("sel", b.textContent === grupo));
    G[grupo].forEach(([q, ...f]) => {
      const esPrecio = q === "$", n = precios[grupo];
      if (esPrecio) f = PRECIO;
      const a = texto(f, T), m = texto(f, P) || f[0], b = document.createElement("button"), s = document.createElement("small");
      b.type = "button"; b.className = q === "t" ? "t" : "p";
      b.textContent = esPrecio && !n ? "💲 Pregunte el precio 🔢" : (a || "📶 Falta internet para guardar este idioma") + (esPrecio ? ": " + dinero(n) : "");
      s.textContent = m + (esPrecio && n ? ": " + dinero(n) : ""); b.append(s);
      b.onclick = () => {
        if (esPrecio) return abrirPad();
        if (q === "t") decir(m, P); else if (a) decir(a, T);
      };
      chat.append(b);
    });
  }
  const verPad = () => pad.querySelector("output").textContent = dinero(Number(digitos || 0));
  function abrirPad() { digitos = ""; tc.value = leer("tc" + mon.value, mon.value === "USD" ? "20.12" : ""); verPad(); pad.classList.add("ver"); }
  Object.keys(G).forEach(k => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = k;
    b.onclick = () => { grupo = k; pad.classList.remove("ver"); pinta(); };
    caja.querySelector(".fila").append(b);
  });
  ["1","2","3","4","5","6","7","8","9","00","0","⌫"].forEach(k => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = k;
    b.onclick = () => { digitos = k === "⌫" ? digitos.slice(0, -1) : (digitos + k).replace(/^0+/, "").slice(0, 7); verPad(); };
    pad.querySelector(".fila").append(b);
  });
  mon.onchange = () => { abrirPad(); pinta(); };
  tc.oninput = () => { guardar("tc" + mon.value, tc.value); verPad(); };
  pad.querySelector(".ok").onclick = () => {
    if (!Number(digitos)) return;
    precios[grupo] = Number(digitos); pad.classList.remove("ver"); pinta();
    const T = turista(), a = texto(PRECIO, T); if (a) decir(a + ": " + dinero(precios[grupo]), T);
  };
  pad.querySelector(".no").onclick = () => pad.classList.remove("ver");
  btn.onclick = () => {
    const c = turista();
    mon.value = c === "en" ? "USD" : ["fr","de","it","nl","pt"].includes(c) ? "EUR" : "USD";
    preparar(c); preparar(promotor()); pinta(); caja.classList.add("ver");
  };
  caja.querySelector(".cerrar").onclick = () => { caja.classList.remove("ver"); pad.classList.remove("ver"); };
  setInterval(() => {
    btn.style.display = $("txPop").hidden && $("txPick").style.display === "none" ? "block" : "none";
    preparar(turista()); preparar(promotor());
  }, 2000);
})();
