const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCIDO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ROM = ["I", "II", "III", "IV", "V", "VI"];
const ESTADO = { plan: (PRECIOS.find(p => p.rec) || PRECIOS[0]).id };
const ICO = {
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>',
  mas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
};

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
      <span><small>Arranque</small><b>${Q(p.ini)}</b></span>
      <span><small>Al mes</small><b>${Q(p.mes)}</b></span>
    </span>
  </button>`).join("");
}

function resumenHtml() {
  const p = PRECIOS.find(x => x.id === ESTADO.plan);
  return `<h3>${p.n}</h3>
    <dl>
      <div class="tot"><dt>Arranque</dt><dd>${Q(p.ini)}</dd></div>
      <div class="tot mes"><dt>Mensualidad</dt><dd>${Q(p.mes)}</dd></div>
    </dl>
    <p class="res-nota">Precios más IVA. La mitad del arranque al aprobar y la otra mitad al publicar. La mensualidad empieza el mes en que se publica.</p>
    <a class="btn btn-metal btn-ancho" href="${waLink()}" target="_blank" rel="noopener" title="Escribir a Antonio por WhatsApp con este plan">Quiero este plan</a>`;
}

function waLink() {
  const p = PRECIOS.find(x => x.id === ESTADO.plan);
  const txt = `Hola Antonio, vi la propuesta para Prestige Barbershop. Nos interesa el plan ${p.n}.`;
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
  $("#incluye").innerHTML = MES_INCLUYE.map(x => `<li>${ICO.check}<span>${x}</span></li>`).join("");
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
