const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCIDO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ROM = ["I", "II", "III", "IV", "V", "VI"];
const ESTADO = { plan: (PRECIOS.find(p => p.rec) || PRECIOS[0]).id, extras: new Set() };
const ICO = {
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>',
  mas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
};
const conIva = n => n * (1 + IVA);

function planesHtml() {
  return PRECIOS.map((p, i) => `<article class="plan rev ${p.rec ? "rec" : ""}" style="--i:${i}">
    ${p.rec ? '<span class="plan-tag">Recomendado</span>' : ""}
    <p class="plan-tipo">${p.tipo}</p>
    <h3>${p.n}</h3>
    <p class="plan-para">${p.para}</p>
    <ul>${p.x.map(x => `<li>${ICO.check}<span>${x}</span></li>`).join("")}</ul>
    <p class="plan-desde"><b>${Q(p.ini)}</b> de arranque<br><b>${Q(p.mes)}</b> al mes</p>
  </article>`).join("");
}

function invPlanesHtml() {
  return PRECIOS.map((p, i) => `<button class="inv-p rev ${p.rec ? "rec" : ""}" type="button" role="radio" aria-checked="${p.id === ESTADO.plan}" data-plan="${p.id}" style="--i:${i}" title="Escoger ${p.n}">
    <span class="inv-p-cab"><span class="inv-radio" aria-hidden="true"></span><span><small>${p.tipo}</small><b>${p.n}</b></span>${p.rec ? '<em>Recomendado</em>' : ""}</span>
    <span class="inv-p-cifras">
      <span><small>Arranque</small><b>${Q(p.ini)}</b><i>Con IVA ${Q(conIva(p.ini))}</i></span>
      <span><small>Al mes</small><b>${Q(p.mes)}</b><i>Con IVA ${Q(conIva(p.mes))}</i></span>
    </span>
  </button>`).join("");
}

function extrasHtml() {
  return EXTRAS.map(x => `<label class="extra">
    <input type="checkbox" data-extra="${x.id}" ${ESTADO.extras.has(x.id) ? "checked" : ""}>
    <span class="extra-caja" aria-hidden="true">${ICO.check}</span>
    <span class="extra-t"><b>${x.n}</b><small>${x.d}</small></span>
    <span class="extra-q">+ ${Q(x.ini)}${x.anual ? "<small>al año</small>" : ""}</span>
  </label>`).join("");
}

function resumenHtml() {
  const p = PRECIOS.find(x => x.id === ESTADO.plan);
  const ex = EXTRAS.filter(x => ESTADO.extras.has(x.id));
  const ini = p.ini + ex.filter(x => !x.anual).reduce((a, x) => a + x.ini, 0);
  const anual = ex.filter(x => x.anual).reduce((a, x) => a + x.ini, 0);
  return `<h3>${p.n}</h3>
    <dl>
      <div><dt>Arranque</dt><dd>${Q(p.ini)}</dd></div>
      ${ex.map(x => `<div><dt>${x.n}</dt><dd>+ ${Q(x.ini)}${x.anual ? " al año" : ""}</dd></div>`).join("")}
      <div class="tot"><dt>Total de arranque</dt><dd>${Q(ini + anual)}</dd></div>
      <div class="iva"><dt>Con IVA</dt><dd>${Q(conIva(ini + anual))}</dd></div>
      <div class="tot mes"><dt>Mensualidad</dt><dd>${Q(p.mes)}</dd></div>
      <div class="iva"><dt>Con IVA</dt><dd>${Q(conIva(p.mes))}</dd></div>
    </dl>
    <p class="res-nota">La mitad del arranque al aprobar y la otra mitad al publicar. La mensualidad empieza el mes en que se publica.</p>
    <a class="btn btn-metal btn-ancho" href="${waLink()}" target="_blank" rel="noopener" title="Escribir a Antonio por WhatsApp con este plan">Quiero este plan</a>`;
}

function waLink() {
  const p = PRECIOS.find(x => x.id === ESTADO.plan);
  const ex = EXTRAS.filter(x => ESTADO.extras.has(x.id)).map(x => x.n);
  const txt = `Hola Antonio, vi la propuesta para Prestige Barbershop. Nos interesa el plan ${p.n}${ex.length ? " con " + ex.join(", ") : ""}.`;
  return `https://wa.me/${WA_ANTONIO}?text=${encodeURIComponent(txt)}`;
}

function pintarInversion() {
  $("#inv-planes").innerHTML = invPlanesHtml();
  $("#resumen").innerHTML = resumenHtml();
  $("#cierre-wa").href = waLink();
  $$("#inv-planes .rev").forEach(e => e.classList.add("in"));
}

function iniciar() {
  $("#planes-lista").innerHTML = planesHtml();
  $("#extras").innerHTML = extrasHtml();
  $("#incluye").innerHTML = MES_INCLUYE.map(x => `<li>${ICO.check}<span>${x}</span></li>`).join("");
  $("#unica").innerHTML = `<div><p class="kick"><i></i>Otra forma</p><h3>Compra única</h3><p>${COMPRA_UNICA.d}</p></div><p class="unica-q"><b>${Q(COMPRA_UNICA.ini)}</b><span>+ ${Q(COMPRA_UNICA.mes)} al mes de soporte</span></p>`;
  $("#pasos").innerHTML = PASOS.map(([t, d], i) => `<li class="paso rev" style="--i:${i}"><span>${ROM[i]}</span><h3>${t}</h3><p>${d}</p></li>`).join("");
  $("#faq").innerHTML = FAQ.map(([q, a]) => `<details><summary title="Ver la respuesta">${q}<span aria-hidden="true">${ICO.mas}</span></summary><p>${a}</p></details>`).join("");
  $("#cierre-txt").textContent = "Una reunión en la barbería para conocer al equipo, y en dos o tres semanas el enlace queda en su Instagram.";
  $("#valida").textContent = `Propuesta del ${FECHA_PROPUESTA}. Válida hasta el ${VALIDA}.`;
  $("#pie-fecha").textContent = FECHA_PROPUESTA;
  pintarInversion();

  $("#inv-planes").addEventListener("click", e => {
    const b = e.target.closest("[data-plan]"); if (!b) return;
    ESTADO.plan = b.dataset.plan; pintarInversion();
    $(`[data-plan="${ESTADO.plan}"]`).focus({ preventScroll: true });
  });
  $("#inv-planes").addEventListener("keydown", e => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const i = PRECIOS.findIndex(p => p.id === ESTADO.plan), d = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : -1;
    ESTADO.plan = PRECIOS[(i + d + PRECIOS.length) % PRECIOS.length].id; pintarInversion();
    $(`[data-plan="${ESTADO.plan}"]`).focus({ preventScroll: true });
  });
  $("#extras").addEventListener("change", e => {
    const c = e.target.closest("[data-extra]"); if (!c) return;
    c.checked ? ESTADO.extras.add(c.dataset.extra) : ESTADO.extras.delete(c.dataset.extra);
    $("#resumen").innerHTML = resumenHtml(); $("#cierre-wa").href = waLink();
  });

  const tema = $("#tema");
  tema.addEventListener("click", () => {
    const n = document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = n;
    try { localStorage.setItem("pp.tema", n); } catch (e) {}
  });

  const menu = $("#menu"), mb = $("#menu-btn");
  const cerrar = () => { document.body.classList.remove("menu-abierto"); mb.setAttribute("aria-expanded", "false"); mb.title = "Abrir el menú"; };
  mb.addEventListener("click", () => {
    const a = document.body.classList.toggle("menu-abierto");
    mb.setAttribute("aria-expanded", String(a)); mb.title = a ? "Cerrar el menú" : "Abrir el menú";
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) cerrar(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });

  const barra = $("#barra");
  let ultimo = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    barra.classList.toggle("solida", y > 30);
    barra.classList.toggle("oculta", y > 400 && y > ultimo && !document.body.classList.contains("menu-abierto"));
    ultimo = y;
  }, { passive: true });

  const secs = ["hoy", "planes", "demo", "inversion", "trabajo", "empecemos"].map(id => document.getElementById(id));
  const links = $$("#menu a");
  const ioNav = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(s => ioNav.observe(s));

  const revs = $$(".rev");
  if (REDUCIDO || !("IntersectionObserver" in window)) revs.forEach(e => e.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -4% 0px" });
    revs.forEach(e => io.observe(e));
  }

  const fr = $("#cel-demo");
  const cargar = () => { if (fr.dataset.src && fr.offsetParent) { fr.src = fr.dataset.src; fr.removeAttribute("data-src"); } };
  if (document.readyState === "complete") setTimeout(cargar, 600); else addEventListener("load", () => setTimeout(cargar, 600));
  addEventListener("resize", cargar, { passive: true });
}

document.addEventListener("DOMContentLoaded", iniciar);
