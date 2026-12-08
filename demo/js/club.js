const ROMANOS = ["I","II","III","IV","V","VI","VII","VIII","IX"];
const DIAMANTE = '<i class="cl-punto" aria-hidden="true"></i>';
const SILUETA = '<svg viewBox="0 0 120 150" aria-hidden="true"><circle cx="60" cy="52" r="26"/><path d="M14 150c0-30 20-52 46-52s46 22 46 52z"/></svg>';
const FOTOS = {portada:"img/muestra/portada.jpg", salon:"img/muestra/salon.jpg", sillas:"img/muestra/sillas.jpg", herramientas:"img/muestra/herramientas.jpg"};

function regla(){ return `<div class="cl-regla" aria-hidden="true"></div>`; }
function mayus(t){ return String(t || "").replace(/^./, c=> c.toUpperCase()); }
function serviciosPrincipales(){ return S.servicios.filter(s=> s.categoria !== "Extras"); }
function serviciosExtras(){ return S.servicios.filter(s=> s.categoria === "Extras"); }
function desdeQ(lista){ const p = lista.map(s=> Number(s.precio) || 0).filter(Boolean); return p.length ? money(Math.min(...p)) : ""; }
function revelar(root){
  const els = $$(".cl-rev", root);
  if(!("IntersectionObserver" in window) || REDUCED){ els.forEach(e=> e.classList.add("in")); return; }
  const io = new IntersectionObserver(ents=> ents.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }), {threshold:0, rootMargin:"0px 0px -3% 0px"});
  els.forEach(e=> io.observe(e));
}
function cabeza(n, kicker, titulo, texto){
  return `<header class="lx-cab cl-rev"><p class="lx-kicker"><span>${n}</span><i></i>${kicker}</p><h2 class="lx-h2">${titulo}</h2>${texto ? `<p class="lx-texto">${texto}</p>` : ""}</header>`;
}

function pintarMarco(){
  const c = S.config;
  const wa = waLink(c.whatsapp, "Hola, quiero agendar en Prestige.");
  $("#hdrSocial").innerHTML = c.instagram ? `<a href="${esc(c.instagram)}" target="_blank" rel="noopener" aria-label="Instagram de Prestige">${IC.ig}</a>` : "";
  const est = estadoHoy(), hh = S.horarios.find(h=> h.dia_semana === new Date().getDay());
  const abre = proximaApertura(), rango = hh && hh.activo ? h12(hh.hora_inicio) + " – " + h12(hh.hora_fin) : "";
  const estado = est.abierto ? "Abierto ahora · " + rango : (hh && hh.activo ? (abre.startsWith("Abre hoy") ? "" : "Cerrado ahora · ") : "Cerrado hoy · ") + abre;
  const items = [["servicios","Servicios"],["barberos","Barberos"],["agenda","Reservar"],["club","Club Prestige"],["visitanos","Visítanos"]];
  const yo = leerLocal(), yoN = yo.nombre && yo.sesion ? primerNombre(yo.nombre) : "";
  $("#menuOv").innerHTML = `<div class="mn-foto" aria-hidden="true"><img src="${FOTOS.salon}" alt=""><div class="mn-foto-pie"><img src="${LOGO}" alt=""><p>${esc(c.direccion || "")}</p></div></div>
    <div class="mn-cuerpo">
      <button type="button" class="mn-cuenta" data-go="mis-citas" title="Abre tu cuenta: citas, sellos y membresía"><span class="mn-yo">${yoN ? esc(yoN[0].toUpperCase()) : IC.user}</span><span class="mn-yo-t"><small>Mi cuenta</small><b>${yoN ? `Hola, ${esc(yoN)}` : "Iniciar sesión"}</b><em>Tus citas, sellos y membresía</em></span><span class="mn-yo-ir">${IC.arrowR}</span></button>
      <nav class="mn-nav" aria-label="Menú">${items.map(([id, t, ruta], i)=>`<button ${ruta ? `data-go="${id}"` : `data-anchor="${id}"`} style="--i:${i}"><i>${String(i+1).padStart(2,"0")}</i><span>${t}</span></button>`).join("")}</nav>
      <div class="mn-pie">
        <div class="mn-hoy"><small>Hoy · ${DIAS[new Date().getDay()]}</small><b>${hh && hh.activo ? h12(hh.hora_inicio) + " – " + h12(hh.hora_fin) : "Cerrado hoy"}</b><span class="${est.abierto ? "on" : ""}"><em></em>${est.abierto ? "Abierto ahora" : proximaApertura()}</span></div>
        <div class="mn-red">${c.instagram ? `<a href="${esc(c.instagram)}" target="_blank" rel="noopener">${IC.ig}<span>Instagram</span></a>` : ""}${wa ? `<a href="${wa}" target="_blank" rel="noopener">${IC.wa}<span>WhatsApp</span></a>` : ""}<button type="button" class="mn-tema" id="mnTema">${PR_SOL}<span>Claro u oscuro</span></button></div>
        <button class="lx-btn claro grande" data-reservar>Reservar cita ${IC.arrowR}</button>
      </div>
    </div>`;
  $("#mnTema").onclick = ()=> $("#temaBtn").click();
  $("#ftr").innerHTML = `<div class="lx-pie">
    <img src="${LOGO}" alt="Prestige Barbershop">
    <div class="lx-pie-linea" aria-hidden="true"></div>
    <p>${esc(c.direccion || "")}</p>
    <div class="lx-pie-links">${c.instagram ? `<a href="${esc(c.instagram)}" target="_blank" rel="noopener">${IC.ig} @prestigereu</a>` : ""}${wa ? `<a href="${wa}" target="_blank" rel="noopener">${IC.wa} 3976 0284</a>` : ""}</div>
    <small>© ${new Date().getFullYear()} Prestige Barbershop · Página y sistema de reservas: Monterroso Dev Studio</small>
  </div>`;
}

function proximaApertura(){
  const hoy = new Date(), m = hoy.getHours() * 60 + hoy.getMinutes();
  for(let k = 0; k < 8; k++){
    const d = (hoy.getDay() + k) % 7, h = S.horarios.find(x=> x.dia_semana === d);
    if(!h || !h.activo) continue;
    const [hi, mi] = hhmm(h.hora_inicio).split(":").map(Number);
    if(k === 0 && m >= hi * 60 + mi) continue;
    return "Abre " + (k === 0 ? "hoy" : k === 1 ? "mañana" : "el " + DIAS[d].toLowerCase()) + " a las " + h12(h.hora_inicio);
  }
  return "Cerrado ahora";
}

function irSeccion(app, id){
  S.route = "inicio"; document.body.dataset.route = "inicio"; renderInicio(app);
  requestAnimationFrame(()=>{ const el = document.getElementById(id); if(el) window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 70, behavior:"instant"}); });
}
function renderServicios(app){ irSeccion(app, "servicios"); }
function renderBarberos(app){ irSeccion(app, "barberos"); }
function renderMembresia(app){ irSeccion(app, "club"); }
function renderSellos(app){ irSeccion(app, "sellos"); }
function renderProductos(app){ irSeccion(app, "productos"); }
function renderVisitanos(app){ irSeccion(app, "visitanos"); }

function renderInicio(app){
  const c = S.config, est = estadoHoy();
  const nuevo = Number(c.promo_apertura) && !leerLocal().telefono;
  const barbs = S.barberos || [];
  const dias = [1,2,3,4,5,6,0].map(d=> S.horarios.find(h=> h.dia_semana === d)).filter(Boolean);
  const hoy = new Date().getDay();
  const res = (S.resenas || []).slice(0, 3);
  const planes = S.planes || [];
  const meta = Number(c.puntos_para_premio) || 10;
  app.innerHTML = `<div class="lx">
    <section class="lx-hero">
      <div class="lx-hero-foto" aria-hidden="true"><img src="${FOTOS.portada}" alt="" fetchpriority="high"></div>
      <div class="lx-hero-in">
        <div class="lx-marca">
          <span class="lx-raya" aria-hidden="true"></span>
          <h1 class="lx-h1">Prestige</h1>
          <span class="lx-raya" aria-hidden="true"></span>
          <p class="lx-marca-sub"><i aria-hidden="true"></i><span>Barbershop</span><i aria-hidden="true"></i></p>
          <span class="lx-raya corta" aria-hidden="true"></span>
          <p class="lx-desde">since 2026 · Retalhuleu</p>
        </div>
        <p class="lx-hero-sub">Corte, barba y una bebida de cortesía. No es solo una barbería: es la experiencia completa.</p>
        <div class="lx-acc">
          <button class="lx-btn claro grande" data-reservar>Reservar cita ${IC.arrowR}</button>
          <button class="lx-btn borde grande" data-anchor="servicios">Ver servicios</button>
        </div>
        ${nuevo ? `<p class="lx-promo">Primera visita · <b>${Number(c.promo_apertura)} % menos</b> en tu corte</p>` : ""}
      </div>
      <div class="lx-datos">
        <div><b class="${est.abierto ? "on" : ""}"><i></i>${est.abierto ? "Abierto" : "Cerrado"}</b><span>${esc(est.texto.replace(/^(Abierto ahora|Cerrado ahora|Cerrado hoy) ?·? ?/, "") || "Hoy")}</span></div>
        <div><b>${S.promedio || "5.0"}</b><span>${S.totalResenas || 0} reseñas</span></div>
        <div><b>${barbs.length}</b><span>barberos</span></div>
      </div>
    </section>

    <section class="lx-sec" id="servicios">
      ${cabeza("01", "La carta", "Servicios", "Todo incluye bebida de cortesía. Pagas en la barbería, después de tu servicio.")}
      <div class="lx-carta">
        <figure class="lx-foto-alta cl-rev"><img src="${FOTOS.herramientas}" alt="Tijeras y navajas sobre una toalla" loading="lazy"></figure>
        <div>
          <div class="lx-menu">${serviciosPrincipales().map((s, i)=>`<button class="lx-plato cl-rev" data-carta="${s.id}" style="--i:${i}">
            <span class="lx-plato-l"><b>${esc(s.nombre)}</b><i aria-hidden="true"></i><em>${money(s.precio)}</em></span>
            <small>${esc(s.descripcion || "")}</small>
            <span class="lx-plato-pie"><span>${durTxt(s.duracion_minutos)}</span><span class="lx-plato-ir">Reservar ${IC.arrowR}</span></span>
          </button>`).join("")}</div>
          ${serviciosExtras().length ? `<p class="lx-mini">Para completar</p><div class="lx-extras">${serviciosExtras().map(s=>`<span>${esc(s.nombre)} <b>${money(s.precio)}</b></span>`).join("")}</div>` : ""}
        </div>
      </div>
    </section>

    <section class="lx-sec" id="barberos">
      ${cabeza("02", "El equipo", "Barberos", "Escoge con quién, o reserva con el primero que tenga silla libre.")}
      <div class="lx-barbs">${barbs.map((b, i)=>{ const p = proximoLibreDe(b.id, 45); return `<article class="lx-barb cl-rev" style="--i:${i}">
        <div class="lx-barb-foto">${b.foto_url ? `<img src="${esc(b.foto_url)}" alt="${esc(b.nombre)}, barbero de Prestige" loading="lazy">` : SILUETA}</div>
        <div class="lx-barb-i">
          <p class="lx-mini">${esc(b.titulo || "Barbero")}</p>
          <h3>${esc(b.nombre)}</h3>
          <p class="lx-barb-bio">${esc(b.bio || "")}</p>
          <p class="lx-libre ${p ? "on" : ""}"><i></i>${cuandoTxt(p)}</p>
          <button class="lx-btn borde" data-conbarb="${b.id}">Reservar con ${esc(b.nombre)}</button>
        </div>
      </article>`; }).join("")}</div>
      ${res.length ? `<div class="lx-resenas-in"><p class="lx-kicker lx-resenas-k"><span>${S.promedio || "5.0"}</span><i></i>de 5 · ${S.totalResenas || res.length} reseñas en Google</p>
      <div class="lx-resenas">${res.map((r,i)=>`<figure class="cl-rev" style="--i:${i}"><div class="lx-estrellas" aria-label="${r.calificacion} de 5">${Array.from({length:5}, (_,k)=> `<i class="${k < r.calificacion ? "on" : ""}"></i>`).join("")}</div><blockquote>«${esc(r.comentario)}»</blockquote><figcaption>${esc(r.nombre || "Cliente")}</figcaption></figure>`).join("")}</div></div>` : ""}
    </section>

    <div id="clEsp">${espaciosInicioHtml()}</div>

    <section class="lx-sec" id="club">
      ${cabeza("04", "Club Prestige", "Para los de siempre", "Una membresía al mes con tus visitas apartadas, y una tarjeta de sellos que te regala el corte.")}
      ${planes.length ? `<div class="lx-planes" id="membresia">${planes.map((p, i)=>{ const s = S.servicios.find(x=> x.id === p.servicio_id) || {}, ahorro = (Number(s.precio) || 0) * p.usos_mes - p.precio; return `<article class="lx-plan ${p.destacado ? "dest" : ""} cl-rev" style="--i:${i}">
        <p class="lx-mini">${p.destacado ? "La más pedida" : "Membresía"}</p>
        <h3>${esc(p.nombre)}</h3>
        <p class="lx-plan-p"><b>${money(p.precio)}</b><span>al mes</span></p>
        <ul>${[`${p.usos_mes} × ${s.nombre || "servicio"}`, p.extra, "Reservas desde tu celular"].filter(Boolean).map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
        ${ahorro > 0 ? `<p class="lx-ahorro">Ahorras ${money(ahorro)} cada mes</p>` : ""}
        <button class="lx-btn ${p.destacado ? "claro" : "borde"}" data-quieroplan="${p.id}">Pedir mi membresía</button>
      </article>`; }).join("")}</div>` : ""}
      <div class="lx-dos lx-club-sellos" id="sellos">
        <div>
          <p class="lx-mini">Tarjeta de sellos</p>
          <h3 class="lx-club-h3">Cada visita suma</h3>
          <p class="lx-texto">Al completar ${meta} sellos, ${esc((c.premio_texto || "tu siguiente corte va por la casa").toLowerCase())}.</p>
          <ol class="lx-pasos">${["Reservas y vienes a tu cita.", "Al terminar, te cae el sello en tu celular.", "Con la tarjeta llena, la cortesía se aplica sola."].map((t,i)=>`<li class="cl-rev" style="--i:${i}"><span>${ROMANOS[i]}</span><p>${t}</p></li>`).join("")}</ol>
          <button class="lx-btn borde" data-go="mis-citas">Ver mi tarjeta</button>
        </div>
        <div class="cl-rev">${tarjetaMuestra()}</div>
      </div>
    </section>

    <section class="lx-sec" id="visitanos">
      <div class="lx-visita">
        <figure class="lx-foto-alta cl-rev"><img src="${FOTOS.sillas}" alt="Sillas de barbero" loading="lazy"></figure>
        <div>
          ${cabeza("05", "Visítanos", "2.º nivel, NovaPlaza", "Retalhuleu. Sube al segundo nivel y busca el poste.")}
          <div class="lx-horario cl-rev">${dias.map(h=>`<p class="${h.dia_semana === hoy ? "hoy" : ""}"><span>${DIAS[h.dia_semana]}</span><i aria-hidden="true"></i><b>${h.activo ? h12(h.hora_inicio) + " – " + h12(h.hora_fin) : "Cerrado"}</b></p>`).join("")}</div>
          <div class="lx-contacto">
            ${c.maps_link ? `<a class="lx-btn borde" href="${esc(c.maps_link)}" target="_blank" rel="noopener">${IC.pin} Cómo llegar</a>` : ""}
            ${c.whatsapp ? `<a class="lx-btn borde" href="${waLink(c.whatsapp, "Hola, tengo una consulta.")}" target="_blank" rel="noopener">${IC.wa} WhatsApp</a>` : ""}
          </div>
        </div>
      </div>
      ${productosActivos().length ? `<div class="lx-botica" id="productos">
        <p class="lx-kicker"><span>Reuzel</span><i></i>Productos en la barbería</p>
        <div class="lx-prods">${productosActivos().map((p, i)=>`<article class="lx-prod cl-rev" style="--i:${i}">
          <div class="lx-prod-img">${p.foto_url ? `<img src="${esc(p.foto_url)}" alt="${esc(p.nombre)}" loading="lazy">` : IC.box}</div>
          <h3>${esc(p.nombre.split(" · ")[0])}</h3><small>${esc(p.nombre.split(" · ")[1] || "")}</small>
          <div class="lx-prod-pie"><b>${money(p.precio)}</b><a class="lx-enlace" href="${waLink(c.whatsapp, "Hola, quiero apartar " + p.nombre + " para mi próxima visita.")}" target="_blank" rel="noopener">Apartar</a></div>
        </article>`).join("")}</div>
      </div>` : ""}
    </section>
  </div>
  <div class="lx-flota" id="lxFlota"><button class="lx-btn claro grande" data-reservar>Reservar cita ${IC.arrowR}</button></div>`;
  app.onclick = e=>{
    const r = e.target.closest("[data-carta]"); if(r){ const s = S.servicios.find(x=> String(x.id) === r.dataset.carta); if(s) iniciarReserva({servicio:s}); return; }
    const cd = e.target.closest("[data-idia]"); if(cd){ S.cal.dia = cd.dataset.idia; refrescarEspaciosInicio(); return; }
    const cm = e.target.closest("[data-imes]"); if(cm){ S.cal.mes = cm.dataset.imes; refrescarEspaciosInicio(); return; }
    const cb = e.target.closest("[data-ibarb]"); if(cb){ S.cal.barb = cb.dataset.ibarb ? Number(cb.dataset.ibarb) : null; refrescarEspaciosInicio(); return; }
    const w = e.target.closest("#agenda [data-wait]"); if(w) abrirEspera(w.dataset.wait);
  };
  revelar(app);
  flotante(); avanceScroll();
}

function flotante(){
  const f = $("#lxFlota"), h = $(".lx-hero");
  if(!f || !h) return;
  f.classList.toggle("ver", window.scrollY > h.offsetHeight * .75);
}
const SECCIONES_NAV = ["servicios","barberos","agenda","club","visitanos"];
const NAV_DE = {};
function avanceScroll(){
  const y = window.scrollY, alto = document.documentElement.scrollHeight - window.innerHeight;
  const p = $("#hdrProgreso");
  if(p) p.style.transform = `scaleX(${alto > 0 ? Math.min(1, Math.max(0, y / alto)) : 0})`;
  let activa = "";
  if(S.route === "inicio"){
    const linea = window.innerHeight * .4;
    SECCIONES_NAV.forEach(id=>{ const el = document.getElementById(id); if(el && el.getBoundingClientRect().top <= linea) activa = id; });
    if(document.getElementById("visitanos") && window.innerHeight + y >= document.documentElement.scrollHeight - 4) activa = "visitanos";
  }
  const nav = NAV_DE[activa] || activa;
  $$(".hdr-nav button[data-anchor]").forEach(b=> b.classList.toggle("activo", b.dataset.anchor === nav));
  $$(".mn-nav button[data-anchor]").forEach(b=> b.classList.toggle("activo", b.dataset.anchor === activa));
  $$(".hdr-cuenta,.mn-nav button[data-go=mis-citas]").forEach(b=> b.classList.toggle("activo", S.route === "mis-citas"));
}
let tickClub = false;
window.addEventListener("scroll", ()=>{ if(tickClub) return; tickClub = true; requestAnimationFrame(()=>{ tickClub = false; flotante(); }); }, {passive:true});
window.addEventListener("resize", ()=> requestAnimationFrame(avanceScroll), {passive:true});

function dos(n){ return String(n).padStart(2, "0"); }
function libresMapa(iso, bid){
  const m = new Map();
  libresDelDia(iso, 45).filter(x=> !bid || x.barbero.id === bid).forEach(x=> x.horas.forEach(h=>{ if(!m.has(h)) m.set(h, x.barbero.id); }));
  return [...m.entries()].sort((x, y)=> x[0].localeCompare(y[0])).map(([hora, id])=> ({hora, bid:id}));
}
function calMes(cfg){
  const hoy = new Date(), hoyIso = isoDate(hoy);
  const lim = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + VENTANA_DIAS - 1);
  const [y, m] = cfg.mes.split("-").map(Number);
  const idx = y * 12 + (m - 1), idxHoy = hoy.getFullYear() * 12 + hoy.getMonth(), idxLim = lim.getFullYear() * 12 + lim.getMonth();
  const mesDe = i=> Math.floor(i / 12) + "-" + dos(i % 12 + 1);
  const off = (new Date(y, m - 1, 1).getDay() + 6) % 7, nd = new Date(y, m, 0).getDate();
  const ventana = new Map(diasVentana(VENTANA_DIAS).map(d=> [d.iso, d]));
  let celdas = Array.from({length:off}, ()=> `<span class="cal-x" aria-hidden="true"></span>`).join("");
  for(let d = 1; d <= nd; d++){
    const iso = y + "-" + dos(m) + "-" + dos(d), v = ventana.get(iso);
    if(!v){ celdas += `<span class="cal-d fuera" aria-hidden="true"><span>${d}</span></span>`; continue; }
    if(!v.disponible){ celdas += `<span class="cal-d cerrado" title="Cerrado"><span>${d}</span></span>`; continue; }
    const libre = cfg.conEspacio(iso), on = iso === cfg.sel;
    celdas += `<button class="cal-d ${libre ? "libre" : "lleno"} ${on ? "on" : ""} ${iso === hoyIso ? "hoy" : ""}" data-${cfg.pref}dia="${iso}" aria-pressed="${on}" aria-label="${mayus(fmtFechaLarga(iso))}${libre ? ", hay espacio" : ", sin espacios"}"><span>${d}</span><i aria-hidden="true"></i></button>`;
  }
  return `<div class="cal">
    <div class="cal-top"><button class="cal-nav" data-${cfg.pref}mes="${mesDe(idx - 1)}" ${idx > idxHoy ? "" : "disabled"} aria-label="Mes anterior">${IC.arrowL}</button><b>${MESES[m - 1]} ${y}</b><button class="cal-nav" data-${cfg.pref}mes="${mesDe(idx + 1)}" ${idx < idxLim ? "" : "disabled"} aria-label="Mes siguiente">${IC.arrowR}</button></div>
    <div class="cal-sem" aria-hidden="true">${["Lu","Ma","Mi","Ju","Vi","Sá","Do"].map(x=>`<span>${x}</span>`).join("")}</div>
    <div class="cal-grid">${celdas}</div>
    <div class="cal-ley"><span><i class="p"></i>Hay espacio</span><span><i class="c"></i>Cerrado</span></div>
  </div>`;
}
function franjasHtml(lista, sel, attr){
  const G = [["Mañana", h=> toMin(h) < 720], ["Tarde", h=> toMin(h) >= 720 && toMin(h) < 1080], ["Noche", h=> toMin(h) >= 1080]];
  return `<div class="ag">${G.map(([n, f])=>{ const l = lista.filter(x=> f(x.hora)); return l.length ? `<div class="ag-fr"><p class="ag-t"><span>${n}</span><small>${l.length} ${l.length === 1 ? "libre" : "libres"}</small></p><div class="ag-h">${l.map(x=>`<button class="${x.hora === sel ? "on" : ""}" ${attr}="${x.val}" aria-pressed="${x.hora === sel}">${x.hora}</button>`).join("")}</div></div>` : ""; }).join("")}</div>`;
}
function barbTabs(sel, attr){
  return `<div class="ag-barb" role="group" aria-label="Barbero"><button class="${sel ? "" : "on"}" ${attr}="" aria-pressed="${!sel}">Cualquiera</button>${(S.barberos || []).map(x=>`<button class="${sel === x.id ? "on" : ""}" ${attr}="${x.id}" aria-pressed="${sel === x.id}">${monograma(x)}<span>${esc(x.nombre)}</span></button>`).join("")}</div>`;
}
function espaciosInicioHtml(){
  if(!(S.barberos || []).length) return "";
  const st = S.cal || (S.cal = {barb:null});
  if(!st.dia || !diasVentana(VENTANA_DIAS).some(d=> d.iso === st.dia && d.disponible)) st.dia = diaConEspacios() || null;
  if(!st.dia) return "";
  if(!st.mes) st.mes = st.dia.slice(0, 7);
  const conEsp = iso=> libresDelDia(iso, 45).some(x=> (!st.barb || x.barbero.id === st.barb) && x.horas.length);
  const lista = libresMapa(st.dia, st.barb);
  const bb = st.barb ? barberoDe(st.barb) : null;
  return `<section class="lx-hoy lx-cal" id="agenda" aria-label="Calendario de espacios">
    <div class="lx-cal-l"><p class="lx-kicker"><span>03</span><i></i>Reserva en línea</p><h2 class="lx-h2">Escoge tu día</h2><p class="lx-cal-txt">Los días con punto dorado tienen silla libre. Toca una hora y escoges tu servicio.</p>${calMes({mes:st.mes, sel:st.dia, pref:"i", conEspacio:conEsp})}</div>
    <div class="lx-cal-r">
      <div class="ag-cab"><p class="lx-mini">${mayus(fmtFechaLarga(st.dia))}</p><h3>${lista.length ? lista.length + (lista.length === 1 ? " hora libre" : " horas libres") : "Sin horas libres"}</h3></div>
      ${barbTabs(st.barb, "data-ibarb")}
      ${lista.length ? franjasHtml(lista.map(x=> ({hora:x.hora, val:st.dia + "|" + x.bid + "|" + x.hora})), null, "data-espacio") : `<div class="ag-vacio"><p>No quedan espacios${bb ? " con " + esc(bb.nombre) : ""} este día.</p><button class="lx-enlace" data-wait="${st.dia}">Avísame si se libera uno ${IC.arrowR}</button></div>`}
    </div>
  </section>`;
}
function refrescarEspaciosInicio(){
  const e = $("#clEsp"); if(!e) return;
  const y = window.scrollY, f = document.activeElement, clave = f && f.closest && f.closest("#clEsp") ? ["data-idia","data-imes","data-ibarb"].find(a=> f.hasAttribute(a)) : null, val = clave ? f.getAttribute(clave) : null;
  e.innerHTML = espaciosInicioHtml();
  window.scrollTo(0, y);
  if(clave){ const n = e.querySelector(`[${clave}="${val}"]`); if(n && !n.disabled) n.focus({preventScroll:true}); }
}

function tarjetaMuestra(){
  const n = 7;
  return `<div class="tarjeta-pr muestra" aria-label="Tarjeta de sellos de muestra">
    <div class="tp-top"><img src="${LOGO}" alt=""></div>
    <div class="tp-sellos">${Array.from({length:10}, (_,i)=>`<span class="${i < n ? "on" : ""}" style="--i:${i}">${i < n ? `<img src="${LOGO}" alt="">` : ""}</span>`).join("")}</div>
    <div class="tp-datos"><div><small>NOMBRE</small><b>Tu nombre</b></div><div><small>PREMIOS</small><b>0 premios</b></div></div>
  </div>`;
}

function renderEspacios(app){ irSeccion(app, "agenda"); }

function pasoBar(st, total){
  return `<div class="cl-pasos" aria-label="Paso ${st} de ${total}">${Array.from({length:total}, (_,i)=>`<span class="${i + 1 < st ? "hecho" : i + 1 === st ? "ahora" : ""}">${ROMANOS[i]}</span>`).join("<i></i>")}</div>`;
}
function renderWizard(app){
  if(!S.booking) S.booking = nuevaReserva();
  const b = S.booking, total = 3;
  if(!b.items.length && S.wizardStep > 1) S.wizardStep = 1;
  if(S.wizardStep > total) S.wizardStep = total;
  const st = S.wizardStep, entra = st !== S.lastStep; S.lastStep = st;
  const dur = sumaDuracion(b.items), precioServ = sumaPrecio(b.items), precio = precioServ + sumaProductos(b.productos);
  const sel = id => b.items.some(it=> it.servicio.id === id);
  let cuerpo = "", info = "", ok = false, txt = "Continuar";

  if(st === 1){
    cuerpo = `<div class="cl-carta sel">${serviciosPrincipales().map((s,i)=>`<button class="cl-fila ${sel(s.id) ? "on" : ""}" data-wsrv="${s.id}" style="--i:${i}" aria-pressed="${sel(s.id)}">
        <span class="cl-fila-top"><span class="cl-check" aria-hidden="true">${IC.check}</span><b>${esc(s.nombre)}</b><i></i><span class="cl-precio">${money(s.precio)}</span></span>
        <span class="cl-fila-desc">${esc(s.descripcion || "")}</span><span class="cl-fila-pie"><small>${durTxt(s.duracion_minutos)}</small></span></button>`).join("")}</div>
      ${serviciosExtras().length ? `<p class="cl-mini" style="margin:30px 0 10px">Para completar · opcional</p><div class="cl-extras-sel">${serviciosExtras().map(s=>`<button class="cl-chipx ${sel(s.id) ? "on" : ""}" data-wsrv="${s.id}" aria-pressed="${sel(s.id)}">${sel(s.id) ? IC.check : IC.plus}<span>${esc(s.nombre)}</span><b>${money(s.precio)}</b></button>`).join("")}</div>` : ""}`;
    ok = b.items.some(it=> it.servicio.categoria !== "Extras");
    info = ok ? `<b>${esc(b.items.map(it=> it.servicio.nombre).join(" + "))}</b><span>${durTxt(dur)} · ${money(precioServ)}</span>` : `<b>Escoge tu servicio</b><span>Los extras se suman después</span>`;
  }
  if(st === 2){
    const dias = diasVentana(VENTANA_DIAS);
    const abiertos = dias.filter(d=> d.disponible);
    if(!b.fecha || !abiertos.some(d=> d.iso === b.fecha)) b.fecha = (abiertos.find(d=> calcularSlots(d.iso, dur, null, b.barbero ? b.barbero.id : null).some(x=> !x.ocupado)) || abiertos[0] || {}).iso || null;
    const slots = b.fecha ? calcularSlots(b.fecha, dur, null, b.barbero ? b.barbero.id : null) : [];
    if(b.hora && !slots.some(s=> s.hora === b.hora && !s.ocupado)) b.hora = null;
    const libres = slots.filter(s=> !s.ocupado);
    if(!b.calMes) b.calMes = (b.fecha || isoDate(new Date())).slice(0, 7);
    const conEsp = iso=> calcularSlots(iso, dur, null, b.barbero ? b.barbero.id : null).some(x=> !x.ocupado);
    cuerpo = `<p class="cl-mini">¿Con quién?</p>
      <div class="cl-barberos">
        <button class="cl-bb ${b.barbero ? "" : "on"}" data-wbarb2="" aria-pressed="${!b.barbero}"><span class="mono any">${IC.users}</span><b>Cualquiera</b><small>El primero libre</small></button>
        ${(S.barberos || []).map(x=>`<button class="cl-bb ${b.barbero && b.barbero.id === x.id ? "on" : ""}" data-wbarb2="${x.id}" aria-pressed="${!!(b.barbero && b.barbero.id === x.id)}">${monograma(x)}<b>${esc(x.nombre)}</b><small>${esc(x.titulo || "")}</small></button>`).join("")}
      </div>
      <div class="cal-dos">
        <div><p class="cl-mini">¿Qué día?</p>${calMes({mes:b.calMes, sel:b.fecha, pref:"w", conEspacio:conEsp})}</div>
        <div><p class="cl-mini">${b.fecha ? "¿A qué hora? · " + mayus(fmtFechaLarga(b.fecha)) : "¿A qué hora?"}</p>
        ${libres.length ? franjasHtml(libres.map(x=> ({hora:x.hora, val:x.hora})), b.hora, "data-whora2")
          : `<div class="cl-vacio"><p>${b.fecha ? `No quedan espacios ${b.barbero ? "con " + esc(b.barbero.nombre) + " " : ""}este día.` : "No hay días abiertos por ahora."}</p>${b.fecha ? `<button class="cl-link" data-wait="${b.fecha}">Avísame si se libera uno ${IC.arrowR}</button>` : ""}</div>`}</div>
      </div>`;
    ok = !!b.hora;
    info = b.hora ? `<b>${mayus(DIAS_C[parseIso(b.fecha).getDay()])} ${parseIso(b.fecha).getDate()} ${MES_C[parseIso(b.fecha).getMonth()]} · ${h12(b.hora)}</b><span>${b.barbero ? "Con " + esc(b.barbero.nombre) : "Con el primero libre"} · termina ${h12(addMin(b.hora, dur))}</span>` : `<b>Escoge una hora</b><span>${durTxt(dur)} de servicio</span>`;
  }
  if(st === 3){
    const l = leerLocal();
    cuerpo = `<div class="cl-datos">
      <div class="cl-form">
        <div class="cl-campo"><label for="fNombre">Nombre completo</label><input id="fNombre" autocomplete="name" value="${esc(b.nombre)}" placeholder="Como quieres que te llamemos"></div>
        <div class="cl-campo"><label for="fTel">WhatsApp</label><input id="fTel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(b.telefono)}" placeholder="Ej. 5512 3456"><small>Ahí te llega la confirmación y un recordatorio.</small></div>
        ${S.config.referidos_activo && !l.telefono ? `<div class="cl-campo"><label for="fRef">¿Quién te recomendó? (opcional)</label><input id="fRef" autocapitalize="characters" placeholder="Código de un amigo"></div>` : ""}
        <div class="cl-campo" id="cumBox">${cumpleCampo(l.cumple)}</div>
      </div>
      <div class="sum-card cl-comanda">
        <p class="cl-mini">Tu reserva</p>
        ${b.items.map(it=> `<div class="sum-row"><span>${esc(it.servicio.nombre)}</span><b>${money(it.servicio.precio)}</b></div>`).join("")}
        <div class="sum-row det"><span>${mayus(fmtFechaLarga(b.fecha))} · ${h12(b.hora)} – ${h12(addMin(b.hora, dur))}</span><button class="cl-link" data-wir="2">Cambiar</button></div>
        <div class="sum-row det"><span>${b.barbero ? "Con " + esc(b.barbero.nombre) : "Con el primero que esté libre"}</span></div>
        ${lineasBeneficio(b, precioServ)}
        <div class="sum-row total"><span>Total</span><b>${money(precio - beneficioMonto(b, precioServ))}</b></div>
        <p class="cl-nota">Pagas en la barbería. Bebida de cortesía incluida.</p>
      </div>
    </div>`;
    ok = true; txt = "Confirmar mi silla";
    info = `<b>${mayus(DIAS_C[parseIso(b.fecha).getDay()])} ${parseIso(b.fecha).getDate()} ${MES_C[parseIso(b.fecha).getMonth()]} · ${h12(b.hora)}</b><span>${b.barbero ? "Con " + esc(b.barbero.nombre) : "Con el primero libre"} · ${durTxt(dur)}</span>`;
  }
  const TIT = [["¿Qué te haces <em>hoy?</em>", "Escoge tu servicio. Puedes sumar extras."], ["¿Con quién y <em>cuándo?</em>", "Lo que ves libre, está libre."], ["A nombre de <em>quién</em>", "Último paso. Sin cuentas ni contraseñas."]][st - 1];
  app.innerHTML = `<div class="cl-res ${entra ? "entra" : ""}">
    <div class="cl-res-top"><button class="cl-volver" id="wBack">${IC.arrowL}<span>${st === 1 ? "Inicio" : "Atrás"}</span></button>${pasoBar(st, total)}<span class="cl-mini">${st} de ${total}</span></div>
    <h1 class="cl-h2">${TIT[0]}</h1><p class="cl-lead">${TIT[1]}</p>
    <div id="wBody">${cuerpo}</div>
  </div>
  <div class="cl-barra" id="wBar"><div class="cl-barra-i ${ok ? "" : "apagado"}">${info}</div><button class="cl-btn oro" id="wNext" ${ok ? "" : "disabled"}>${txt}</button></div>`;
  const wd = $("#wDias"); if(wd){ const on = $(".on", wd); if(on) wd.scrollLeft = on.offsetLeft - wd.offsetLeft - 12; }

  $("#wBack").onclick = ()=>{ if(st === 1) return go("inicio"); S.wizardStep = st - 1; renderWizard(app); window.scrollTo(0,0); };
  $("#wNext").onclick = ()=>{
    if(st === 3) return enviarReserva();
    S.wizardStep = st + 1; renderWizard(app); window.scrollTo(0,0);
  };
  $("#wBody").onclick = e=>{
    const t = e.target.closest("[data-wsrv],[data-wbarb2],[data-wdia],[data-wmes],[data-whora2],[data-wait],[data-wir]"); if(!t || t.disabled) return;
    if(t.dataset.wsrv){
      const s = S.servicios.find(x=> String(x.id) === t.dataset.wsrv);
      if(sel(s.id)) b.items = b.items.filter(it=> it.servicio.id !== s.id); else b.items.push({clave:uid(), servicio:s, etiqueta:""});
      b.hora = null;
    }
    else if(t.dataset.wbarb2 !== undefined){ b.barbero = t.dataset.wbarb2 ? barberoDe(Number(t.dataset.wbarb2)) : null; b.hora = null; }
    else if(t.dataset.wdia){ b.fecha = t.dataset.wdia; b.hora = null; }
    else if(t.dataset.wmes){ b.calMes = t.dataset.wmes; }
    else if(t.dataset.whora2){ b.hora = t.dataset.whora2; }
    else if(t.dataset.wait){ return abrirEspera(t.dataset.wait); }
    else if(t.dataset.wir){ S.wizardStep = Number(t.dataset.wir); renderWizard(app); window.scrollTo(0,0); return; }
    const y = window.scrollY, sx = wd ? wd.scrollLeft : 0;
    renderWizard(app); window.scrollTo(0, y);
    const wd2 = $("#wDias"); if(wd2) wd2.scrollLeft = sx;
  };
  if(st === 3){
    $("#fNombre").oninput = e=> b.nombre = e.target.value;
    $("#fTel").oninput = e=>{ b.telefono = e.target.value; revisarBeneficios(b); };
    revisarBeneficios(b);
  }
}
async function enviarReserva(){
  const b = S.booking;
  b.nombre = $("#fNombre").value.trim(); b.telefono = $("#fTel").value.trim();
  b.ref = $("#fRef") ? $("#fRef").value.trim() : "";
  if(b.nombre.length < 2){ toast("Escribe tu nombre"); return $("#fNombre").focus(); }
  if(soloDigitos(b.telefono).length < 8){ toast("Revisa tu número de WhatsApp"); return $("#fTel").focus(); }
  const cu = $("#fCumD") ? leerCumple("fCumD","fCumM") : {ok:true, d:null, m:null};
  if(!cu.ok){ toast(cu.msg); return; }
  b.cumple = cu;
  return hacerReserva(false);
}

function renderConfirmacion(app){
  const c = S.lastCita; if(!c) return go("inicio", {replace:true});
  const cfg = S.config;
  const nombres = c.items.map(it=> it.servicio.nombre).join(" + ");
  const wa = waLink(cfg.whatsapp, `Hola, soy ${c.cliente.nombre}. Acabo de reservar ${nombres} el ${fmtFechaLarga(c.fecha)} a las ${h12(c.hora_inicio)}${c.barbero ? " con " + c.barbero.nombre : ""}.`);
  app.innerHTML = `<div class="cl-pag cl-conf">
    <p class="cl-mini">Reserva confirmada</p>
    <h1 class="cl-h2">Tu silla está <em>lista, ${esc(primerNombre(c.cliente.nombre))}</em></h1>
    <div class="cl-invitacion">
      <img src="${LOGO}" alt="Prestige Barbershop">
      ${regla()}
      <p class="cl-inv-fecha">${mayus(fmtFechaLarga(c.fecha))}</p>
      <p class="cl-inv-hora">${h12(c.hora_inicio)}<span> – ${h12(c.hora_fin)}</span></p>
      <p class="cl-inv-serv">${esc(nombres)}</p>
      <p class="cl-mini">${c.barbero ? "Con " + esc(c.barbero.nombre) : "Con el equipo Prestige"} · 2.º nivel, NovaPlaza</p>
      ${c.membresia ? `<p class="cl-inv-benef">${IC.check} Se descuenta de tu membresía «${esc(c.membresia)}»</p>` : c.descuento_pct ? `<p class="cl-inv-benef">${IC.gift} Primera visita: ${c.descuento_pct}% menos en tu corte</p>` : ""}
    </div>
    <div class="cl-acciones col">
      <a class="cl-btn linea" href="${gcalLink(c, nombres)}" target="_blank" rel="noopener">${IC.cal} Agregar a Google Calendar</a>
      <a class="cl-btn linea" href="${icsHref(c, nombres)}" download="cita-prestige.ics">${IC.apple} Agregar a Apple Calendar</a>
      ${wa ? `<a class="cl-btn linea" href="${wa}" target="_blank" rel="noopener">${IC.wa} Avisar por WhatsApp</a>` : ""}
      <button class="cl-btn oro" data-go="mis-citas">Ver mi cuenta</button>
    </div>
    <p class="cl-nota">¿Cambio de planes? Puedes mover o cancelar tu cita desde «Mi cuenta» hasta ${horasCambio()} horas antes.</p>
  </div>`;
}

function renderMisCitas(app){
  const l0 = leerLocal();
  if(l0.telefono && !S.omitirAuto && !S.misCitasRefrescando){
    S.misCitasRefrescando = true;
    if(!S.cliente) app.innerHTML = `<div class="cl-pag"><p class="cl-mini">Mi cuenta</p><h1 class="cl-h2">Un momento…</h1></div>`;
    buscarCliente(l0.telefono, true).finally(()=>{ S.misCitasRefrescando = false; S.omitirAuto = true; if(S.route === "mis-citas") renderMisCitas($("#app")); });
    if(!S.cliente) return;
  }
  if(!S.cliente){
    app.innerHTML = `<div class="cl-pag cl-entrar">
      <img class="cl-entrar-logo" src="${LOGO}" alt="Prestige Barbershop">
      <p class="cl-mini">Mi cuenta</p>
      <h1 class="cl-h2">Tus citas, tu tarjeta <em>y tu membresía</em></h1>
      <p class="cl-lead">Escribe el WhatsApp con el que reservaste. Nada de contraseñas.</p>
      <div class="cl-campo"><label for="mcTel">WhatsApp</label><input id="mcTel" type="tel" inputmode="tel" autocomplete="tel" placeholder="Ej. 5555 1234" value="${esc(l0.telefono || "")}"></div>
      <button class="cl-btn oro ancho" id="mcGo">Entrar</button>
      <p class="cl-nota">¿Primera vez? <button class="cl-link" data-reservar>Reserva aquí</button> · Para probar la demo usa <b>5555 1234</b>.</p>
    </div>`;
    const ir = ()=> buscarCliente($("#mcTel").value);
    $("#mcGo").onclick = ir; $("#mcTel").onkeydown = e=>{ if(e.key === "Enter") ir(); };
    return;
  }
  const cl = S.cliente, hoy = isoDate(new Date()), cfg = S.config;
  const grupos = agruparCitas(S.citasCliente);
  const prox = grupos.filter(g=> g.estado === "confirmada" && g.fecha >= hoy).sort((a,b)=> (a.fecha + a.hora_inicio).localeCompare(b.fecha + b.hora_inicio));
  const hechas = grupos.filter(g=> g.estado === "completada").sort((a,b)=> b.fecha.localeCompare(a.fecha));
  const m = S.membresiaCliente, meta = Number(cfg.puntos_para_premio) || 10, pts = Number(cl.puntos_actuales) || 0;
  const hr = new Date().getHours(), saludo = hr < 12 ? "Buenos días" : hr < 19 ? "Buenas tardes" : "Buenas noches";
  const nb = g=> (S.citasCliente.find(x=> x.visita_id === g.key && x.barberos) || {}).barberos;
  app.innerHTML = `<div class="cl-pag cl-cuenta">
    <div class="cl-pag-top"><button class="cl-volver" data-go="inicio">${IC.arrowL}<span>Inicio</span></button><button class="cl-btn oro chico" data-reservar>Reservar</button></div>
    <p class="cl-mini">${saludo}</p><h1 class="cl-h2">${esc(primerNombre(cl.nombre))}<em>.</em></h1>
    <h2 class="cl-h3">Próximas citas</h2>
    ${prox.length ? prox.map(g=>{ const pc = puedeCambiar(g), b = nb(g); return `<article class="cl-cita-card">
        <div class="cl-cc-fecha"><b>${parseIso(g.fecha).getDate()}</b><span>${MES_C[parseIso(g.fecha).getMonth()]}</span></div>
        <div class="cl-cc-b"><b>${esc(nombresGrupo(g))}</b><span>${DIAS[parseIso(g.fecha).getDay()]} · ${h12(g.hora_inicio)} – ${h12(g.hora_fin)}${b ? " · con " + esc(b.nombre) : ""}</span>
          <span class="cl-estado ${g.confirmo ? "ok" : ""}">${g.confirmo ? IC.check + " Asistencia confirmada" : "Por confirmar"}</span></div>
        <div class="cl-cc-acc">
          ${g.confirmo ? "" : `<button class="cl-btn oro chico" data-mcconf="${g.key}">Confirmar</button>`}
          ${pc ? `<button class="cl-btn linea chico" data-mcmov="${g.key}">Cambiar hora</button><button class="cl-link rojo" data-mccan="${g.key}">Cancelar</button>` : `<span class="cl-nota">Faltan menos de ${horasCambio()} h: escríbenos por WhatsApp para cambiarla.</span>`}
        </div>
      </article>`; }).join("") : `<div class="cl-vacio"><p>No tienes citas próximas.</p><button class="cl-btn linea chico" data-reservar>Reservar mi silla</button></div>`}

    ${m ? `<h2 class="cl-h3">Tu membresía</h2>
      <article class="cl-metal oro mia"><div class="cl-metal-top"><span class="cl-chip-tarj"></span><img src="${LOGO}" alt=""></div>
        <p class="cl-mini">El Círculo Prestige</p><h3>${esc(m.plan.nombre)}</h3>
        <p class="cl-metal-precio"><b>${m.quedan}</b><span>de ${m.plan.usos_mes} visitas este mes</span></p>
        <div class="cl-uso"><i style="--w:${Math.round(m.quedan / m.plan.usos_mes * 100)}%"></i></div>
        <p class="cl-mini">Vence el ${fmtFechaLarga(m.hasta)}</p></article>` : ""}

    ${cfg.fidelidad_activa ? `<h2 class="cl-h3">Tu tarjeta Prestige</h2>${tarjetaSellos(cl, pts, meta)}` : ""}

    ${hechas.length ? `<h2 class="cl-h3">Tus visitas</h2><div class="cl-hist">${hechas.slice(0, 8).map(g=>`<div><span>${mayus(fmtFecha(g.fecha))}</span><i></i><b>${esc(nombresGrupo(g))}</b></div>`).join("")}</div>
      <button class="cl-btn linea chico" id="mcRepetir" style="margin-top:14px">Repetir mi último servicio</button>` : ""}

    ${cfg.referidos_activo && cl.codigo_referido ? `<h2 class="cl-h3">Invita a un amigo</h2><div class="cl-codigo"><div><span class="cl-mini">Tu código</span><b>${esc(cl.codigo_referido)}</b></div><button class="cl-btn linea chico" id="mcCopy">${IC.copy} Copiar</button></div>` : ""}

    ${cl.tiene_cumple ? "" : `<h2 class="cl-h3">Tu cumpleaños <small>(opcional)</small></h2><div class="cl-cumple">${selectCumple("mcCumD","mcCumM")}<button class="cl-btn linea chico" id="mcCumOk">Guardar</button></div>`}

    <p class="cl-pie-links"><button class="cl-link" id="mcOtro">Entrar con otro número</button>${DIAMANTE}<button class="cl-link" id="mcOlvidar">Olvidar este dispositivo</button></p>
  </div>`;

  const grupo = k=> grupos.find(g=> g.key === k);
  app.onclick = async e=>{
    const cf = e.target.closest("[data-mcconf]");
    if(cf){ cf.disabled = true; const {data} = await sb.rpc("cita_accion", {p_telefono:cl.telefono, p_visita:cf.dataset.mcconf, p_accion:"confirmar"}); if(data && data.ok) toast("Gracias, te esperamos"); else toast(mensajeReserva((data || {}).error)); S.omitirAuto = true; return buscarCliente(cl.telefono, true); }
    const mv = e.target.closest("[data-mcmov]");
    if(mv) return hojaReprogramar(grupo(mv.dataset.mcmov), cl, ()=> buscarCliente(cl.telefono, true));
    const cn = e.target.closest("[data-mccan]");
    if(cn){
      const g = grupo(cn.dataset.mccan);
      openSheet(`<h3>¿Cancelar tu cita?</h3><p class="sub">${esc(nombresGrupo(g))}, ${fmtFechaLarga(g.fecha)} a las ${h12(g.hora_inicio)}. El espacio queda libre para otro cliente.</p>
        <div class="sh-actions"><button class="pill pill-ghost" id="cnNo">Mejor no</button><button class="pill pill-white" id="cnSi">Sí, cancelar</button></div>`, sh=>{
        $("#cnNo", sh).onclick = closeSheet;
        $("#cnSi", sh).onclick = async ()=>{ const {data} = await sb.rpc("cita_accion", {p_telefono:cl.telefono, p_visita:g.key, p_accion:"cancelar"}); closeSheet(); toast(data && data.ok ? "Cita cancelada" : mensajeReserva((data || {}).error)); S.citasAt = 0; buscarCliente(cl.telefono, true); };
      });
    }
  };
  const rep = $("#mcRepetir");
  if(rep) rep.onclick = ()=>{
    const u = hechas[0];
    S.booking = nuevaReserva();
    S.booking.items = u.items.map(it=>{ const s = S.servicios.find(x=> x.id === it.servicio_id); return s ? {clave:uid(), servicio:s, etiqueta:""} : null; }).filter(Boolean);
    const b0 = nb(u); if(b0) S.booking.barbero = (S.barberos || []).find(x=> x.nombre === b0.nombre) || null;
    S.wizardStep = 2; S.lastStep = 0; go("agendar");
  };
  const cp = $("#mcCopy"); if(cp) cp.onclick = ()=> navigator.clipboard && navigator.clipboard.writeText(cl.codigo_referido).then(()=> toast("Código copiado"));
  const cumOk = $("#mcCumOk"); if(cumOk) cumOk.onclick = async ()=>{
    const cu = leerCumple("mcCumD","mcCumM"); if(!cu.ok) return toast(cu.msg); if(!cu.d) return toast("Elige el día y el mes");
    const {data} = await sb.rpc("guardar_cumple", {p_telefono:cl.telefono, p_dia:cu.d, p_mes:cu.m});
    toast(data ? "Guardado. ¡Gracias!" : "No se pudo guardar"); guardarLocal({cumple:true}); buscarCliente(cl.telefono, true);
  };
  $("#mcOtro").onclick = ()=>{ S.cliente = null; S.omitirAuto = true; renderMisCitas(app); };
  $("#mcOlvidar").onclick = ()=>{ try{ localStorage.removeItem("prestige_cliente"); }catch(err){} S.cliente = null; S.citasCliente = []; S.omitirAuto = true; toast("Listo, este dispositivo ya no te recuerda"); renderMisCitas(app); };
}
