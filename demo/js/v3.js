const PV_PALETAS = [{"k": "oro", "n": "Negro y oro", "g": "o", "f": "#0A0A0A", "a": "#D1A93F"}, {"k": "plata", "n": "Negro y plata", "g": "o", "f": "#0B0B0C", "a": "#B9BEC6"}, {"k": "grafito", "n": "Grafito y blanco", "g": "o", "f": "#121212", "a": "#E8E8E8"}, {"k": "rojo", "n": "Negro y rojo barbero", "g": "o", "f": "#0E0B0B", "a": "#D9534A"}, {"k": "mostaza", "n": "Negro y mostaza", "g": "o", "f": "#0E0D09", "a": "#E0B43A"}, {"k": "cobre", "n": "Carbón y cobre", "g": "o", "f": "#121110", "a": "#C8794A"}, {"k": "chocolate", "n": "Chocolate y caramelo", "g": "o", "f": "#16100C", "a": "#D59A5B"}, {"k": "terracota", "n": "Arena y terracota", "g": "o", "f": "#15110E", "a": "#D98B63"}, {"k": "marino", "n": "Azul marino y oro", "g": "o", "f": "#0A1020", "a": "#D1A93F"}, {"k": "petroleo", "n": "Petróleo y oro", "g": "o", "f": "#071417", "a": "#D1A93F"}, {"k": "verde", "n": "Verde botella y latón", "g": "o", "f": "#0B1410", "a": "#C2A15A"}, {"k": "vino", "n": "Vino y oro", "g": "o", "f": "#160A0D", "a": "#D1A93F"}, {"k": "ciruela", "n": "Ciruela y oro rosa", "g": "o", "f": "#150D17", "a": "#D9A38F"}, {"k": "crema", "n": "Crema", "g": "p", "f": "#FBF6EC", "a": "#E8CFA0"}, {"k": "durazno", "n": "Durazno", "g": "p", "f": "#FDF5F0", "a": "#F2B594"}, {"k": "rosa", "n": "Rosa", "g": "p", "f": "#FCF3F5", "a": "#E9A9B8"}, {"k": "lavanda", "n": "Lavanda", "g": "p", "f": "#F6F4FC", "a": "#B8A9E3"}, {"k": "celeste", "n": "Celeste", "g": "p", "f": "#F2F7FB", "a": "#9FC7E6"}, {"k": "menta", "n": "Menta", "g": "p", "f": "#F1F9F7", "a": "#98D8C8"}, {"k": "salvia", "n": "Salvia", "g": "p", "f": "#F3F7F2", "a": "#A9C4A6"}];
(()=>{ try{ const k = localStorage.getItem("prestige_paleta2") || "plata"; if(k && k !== "oro" && PV_PALETAS.some(x=> x.k === k)) document.documentElement.dataset.paleta = k; }catch(e){} })();
const PV_ROMBO = '<i class="pv-rombo" aria-hidden="true"></i>';
const pvConIntro = !matchMedia("(prefers-reduced-motion: reduce)").matches;
if(pvConIntro) document.documentElement.classList.add("pv-intro", "pv-tapa", "pv-logo-viaja", "pv-sin-hdr");

function pvIc(){ return {
  taza: sv('<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3.5v2M12 3.5v2"/>'),
  sello: sv('<circle cx="12" cy="9" r="6"/><path d="M8.5 13.9L7 21l5-2.5 5 2.5-1.5-7.1"/><path d="M9.8 9l1.5 1.5 3-3"/>'),
  rayo: sv('<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M9 15l2 2 4-4"/>')
}; }
function pvLetras(t){
  let k = 0;
  return String(t).split(" ").map(p=> `<b class="pv-pal">${[...p].map(ch=> `<i style="--i:${k++}">${ch}</i>`).join("")}</b>`).join(" ");
}
function pvTitulo(grande, cursiva, nivel){
  const h = nivel || "h2";
  return `<${h} class="pv-h2" aria-label="${grande}${cursiva ? " " + cursiva : ""}"><span aria-hidden="true">${pvLetras(grande)}</span>${cursiva ? ` <em aria-hidden="true">${cursiva}</em>` : ""}</${h}>`;
}
function pvCab(n, kicker, grande, cursiva, texto){
  return `<header class="pv-cab pv-anim"><p class="pv-kick"><b>${n}</b><i></i>${kicker}</p>${pvTitulo(grande, cursiva)}${texto ? `<p class="pv-txt">${texto}</p>` : ""}</header>`;
}
function pvEstado(){
  const est = estadoHoy(), hh = S.horarios.find(h=> h.dia_semana === new Date().getDay());
  const rango = hh && hh.activo ? h12(hh.hora_inicio) + " – " + h12(hh.hora_fin) : "";
  return {abierto:est.abierto, texto: est.abierto ? "Abierto ahora · " + rango : proximaApertura()};
}
function pvFrase(t, o = 0){
  let k = o;
  return t.split("|").map((x, j)=> x.trim().split(" ").map(w=> `<span class="${j === 1 ? "oro" : ""}" style="--w:${k++}">${w}</span>`).join(" ")).join(" ");
}

const PV_BARB_EXTRA = {
  "Diego": {tags:["Fades", "Texturas", "Clásicos"], nota:"4.9", n:38},
  "Kevin": {tags:["Barba", "Navaja", "Toalla caliente"], nota:"5.0", n:27},
  "Andrés": {tags:["Diseños", "Niños", "Líneas"], nota:"4.8", n:31}
};
function pvBarbExtra(b){
  const x = PV_BARB_EXTRA[b.nombre] || {};
  const tags = b.especialidades || x.tags || String(b.titulo || "").split(/ y |, /).filter(Boolean);
  return {tags, nota:b.calificacion || x.nota || "", n:b.num_resenas || x.n || 0};
}
function pvProximas(bid, n){
  const out = [];
  for(const d of diasVentana(7)){
    if(!d.disponible) continue;
    for(const x of calcularSlots(d.iso, 45, null, bid)){ if(!x.ocupado){ out.push({iso:d.iso, hora:x.hora}); if(out.length >= n) return out; } }
  }
  return out;
}
function pvDiaCorto(iso){
  const t = nombreDia(iso);
  if(t === "hoy" || t === "mañana") return t.replace(/^./, c=> c.toUpperCase());
  const d = parseIso(iso);
  return DIAS[d.getDay()].slice(0, 3) + " " + d.getDate();
}

function renderInicio(app){
  const c = S.config, est = pvEstado();
  const nuevo = Number(c.promo_apertura) && !leerLocal().telefono;
  const barbs = S.barberos || [];
  const dias = [1,2,3,4,5,6,0].map(d=> S.horarios.find(h=> h.dia_semana === d)).filter(Boolean);
  const hoy = new Date().getDay();
  const res = (S.resenas || []).slice(0, 3);
  const planes = S.planes || [];
  const meta = Number(c.puntos_para_premio) || 10;
  const prin = serviciosPrincipales(), extras = serviciosExtras();
  const estrella = prin.reduce((a, s)=> !a || Number(s.precio) > Number(a.precio) ? s : a, null);
  const resto = prin.filter(s=> s !== estrella);
  const wa = waLink(c.whatsapp, "Hola, quiero agendar en Prestige.");
  const cinta = [...prin.map(s=> s.nombre.replace(/ Prestige$/, "")), "Toalla caliente", "Reuzel", "Bebida de cortesía"];
  const letras = "PRESTIGE".split("").map((l, i)=> `<i style="--i:${i}">${l}</i>`).join("");
  const promedio = S.promedio || "5.0", ic = pvIc();
  const desde = Math.min(...prin.map(s=> Number(s.precio) || 0));

  app.innerHTML = `<div class="lx pv">
    <div class="pv-esc-hero" data-esc="pin">
      <section class="pv-hero">
        <div class="pv-hero-foto" aria-hidden="true"><img src="${FOTOS.portada}" alt="" fetchpriority="high"></div>
        <div class="pv-hero-sombra" aria-hidden="true"></div>
        <div class="pv-hero-in">
          <div class="pv-hero-l">
            <p class="pv-estado ${est.abierto ? "on" : ""}"><em></em>${esc(est.texto)}</p>
            <h1 class="pv-h1" aria-label="Prestige Barbershop"><span class="pv-h1-p" aria-hidden="true">${letras}</span><span class="pv-h1-s" aria-hidden="true"><em>Barbershop</em><small>Retalhuleu · since 2026</small></span></h1>
            <p class="pv-hero-txt">Corte, barba y una bebida de cortesía en el 2.º nivel de NovaPlaza. Reservas en un minuto y pagas en la barbería.</p>
            <div class="pv-acc">
              <button class="lx-btn claro grande pv-luz" data-reservar>Reservar cita ${IC.arrowR}</button>
              <button class="lx-btn borde grande" data-anchor="servicios">Ver la carta</button>
            </div>
            ${nuevo ? `<p class="pv-promo">${PV_ROMBO}<span>Primera visita: <b>${Number(c.promo_apertura)} % menos</b> en tu corte</span></p>` : ""}
          </div>
          <aside class="pv-hero-carta" aria-label="Precios principales">
            <p class="pv-kick"><i></i>La carta</p>
            ${prin.slice(0, 4).map(s=>`<button class="pv-hc-fila" data-carta="${s.id}"><span><b>${esc(s.nombre)}</b><small>${durTxt(s.duracion_minutos)}</small></span><em>${money(s.precio)}</em></button>`).join("")}
            <button class="pv-hc-mas" data-anchor="servicios">Toda la carta ${IC.arrowR}</button>
          </aside>
        </div>
        <div class="pv-cue" aria-hidden="true"><span></span></div>
        <div class="pv-cifras">
          <div class="cl-rev" style="--i:0"><b data-cuenta="${promedio}" data-dec="1">${promedio}</b><span>${S.totalResenas || 0} reseñas</span></div>
          <div class="cl-rev" style="--i:1"><b data-cuenta="${barbs.length}">${barbs.length}</b><span>barberos</span></div>
          <div class="cl-rev" style="--i:2"><b data-cuenta="${desde}" data-pre="Q ">${money(desde).replace(".00", "")}</b><span>desde</span></div>
        </div>
      </section>
    </div>

    <div class="pv-cinta" aria-hidden="true"><div class="pv-cinta-in">${[0,1].map(()=> `<span>${cinta.map(t=> `<b>${esc(t)}</b>${PV_ROMBO}`).join("")}</span>`).join("")}</div></div>

    <section class="pv-tira" aria-label="Lo que incluye">
      ${[[ic.rayo, "Reserva en un minuto", "Escoges día, hora y barbero desde el celular."], [ic.taza, "Bebida de cortesía", "Con cualquier servicio. La premium va aparte."], [ic.sello, "Tarjeta de sellos", `${meta} visitas y el siguiente corte va por la casa.`]].map(([i2, t, d], i)=>`<div class="pv-tira-i cl-rev" style="--i:${i}"><span class="pv-ico">${i2}</span><div><b>${t}</b><small>${d}</small></div></div>`).join("")}
    </section>

    <section class="pv-frase pv-esc-fija" data-esc="pin" aria-label="La experiencia">
      <div class="pv-frase-in"><img class="pv-frase-foto" src="${FOTOS.salon}" alt="" loading="lazy" decoding="async"><div class="pv-frase-c">
        <p class="pv-frase-t">${pvFrase("No es solo una barbería. Es la |Experiencia Prestige.")}</p>
        <p class="pv-frase-s">${pvFrase("Un espacio pensado para que te relajes, disfrutes el ambiente y vivas un servicio que va mucho más allá del corte.", 9)}</p>
        <div class="pv-frase-barra" aria-hidden="true"><i></i></div>
      </div></div>
    </section>

    <section class="pv-sec" id="servicios">
      ${pvCab("01", "Servicios", "La carta", "de la casa", "Todo incluye bebida de cortesía. Pagas en la barbería, al terminar.")}
      <p class="pv-carta-ayuda cl-rev"><span class="pve-fino">Pasa el puntero sobre un servicio para ver qué incluye</span><span class="pve-toque">Mantén presionado un servicio para ver qué incluye</span></p>
      ${estrella ? `<button class="pv-dest pv-anim" data-esc="entra" data-carta="${estrella.id}">
        <span class="pv-dest-foto" aria-hidden="true"><img src="${esc(estrella.foto_url || FOTOS.herramientas)}" alt="" loading="lazy"></span>
        <span class="pv-dest-in">
          <span class="pv-chip">La más completa</span>
          <b class="pv-dest-n">${esc(estrella.nombre)}</b>
          ${estrella.descripcion ? `<span class="pv-item-dw"><span><small>${esc(estrella.descripcion)}</small></span></span>` : ""}
          <span class="pv-dest-pie"><span class="pv-dur">${IC.clock}${durTxt(estrella.duracion_minutos)}</span><em>${money(estrella.precio)}</em><span class="pv-ir">${IC.arrowR}</span></span>
        </span>
      </button>` : ""}
      <ol class="pv-lista">${resto.map((s, i)=>`<li><button class="pv-item cl-rev" data-carta="${s.id}" style="--i:${i}">
        <span class="pv-item-foto" aria-hidden="true">${s.foto_url ? `<img src="${esc(s.foto_url)}" alt="" loading="lazy" decoding="async">` : ""}<span class="pv-num">${dos(i + 1)}</span></span>
        <span class="pv-item-c">
          <span class="pv-item-l"><b>${esc(s.nombre)}</b><i aria-hidden="true"></i><em>${money(s.precio)}</em></span>
          <span class="pv-dur">${IC.clock}${durTxt(s.duracion_minutos)}</span>
          ${s.descripcion ? `<span class="pv-item-dw"><span><small>${esc(s.descripcion)}</small></span></span>` : ""}
        </span>
        <span class="pv-ir">${IC.arrowR}</span>
      </button></li>`).join("")}</ol>
      ${extras.length ? `<div class="pv-extras cl-rev"><header><p class="pv-kick"><i></i>Para sumar a tu servicio</p><span>Los agregas al reservar</span></header><ul>${extras.map(s=>`<li>${s.foto_url ? `<img class="pv-x-foto" src="${esc(s.foto_url)}" alt="" loading="lazy" decoding="async">` : `<span class="pv-x-foto"></span>`}<b>${esc(s.nombre)}</b><em>+ ${money(s.precio)}</em></li>`).join("")}</ul></div>` : ""}
    </section>

    <section class="pv-sec" id="barberos">
      <div class="pv-hz"><div class="pv-hz-in">
      ${pvCab("02", "El equipo", "Barberos", "detrás de la silla", "Escoge con quién, o reserva con el primero que tenga silla libre.")}
      <div class="pv-barbs" data-esc="entra" data-k="1.1">${barbs.map((b, i)=>{ const x = pvBarbExtra(b), prox = pvProximas(b.id, 3); return `<article class="pv-barb pv-anim" style="--i:${i}">
        <div class="pv-barb-foto">${b.foto_url ? `<img src="${esc(b.foto_url)}" alt="${esc(b.nombre)}, barbero de Prestige" loading="lazy">` : SILUETA}
          <span class="pv-barb-telon" aria-hidden="true"></span>
          <span class="pv-barb-n" aria-hidden="true"><i>N.º</i> ${String(i + 1).padStart(2, "0")}</span>
          <div class="pv-barb-nom"><small>${esc(b.titulo || "Barbero")}</small><h3 aria-label="${esc(b.nombre)}">${(()=>{ let l = 0; return String(b.nombre || "").split(" ").map(w=> `<span class="pv-bw" aria-hidden="true">${[...w].map(c=> `<span class="pv-bl" style="--l:${l++}">${esc(c)}</span>`).join("")}</span>`).join(" "); })()}</h3></div>
        </div>
        <div class="pv-barb-cuerpo">
          ${x.nota ? `<p class="pv-barb-nota"><span class="pv-estrellas" aria-hidden="true">${Array.from({length:5}, ()=> IC.star).join("")}</span><b>${x.nota}</b>${x.n ? `<span>${x.n} reseñas</span>` : ""}</p>` : ""}
          ${x.tags.length ? `<ul class="pv-tags" aria-label="Especialidades">${x.tags.map(t=> `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          <p class="pv-barb-bio">${esc(b.bio || "")}</p>
        </div>
        <div class="pv-barb-pie">
          <p class="pv-kick"><i></i>Próximas horas</p>
          ${prox.length ? `<div class="pv-prox">${prox.map(p=> `<button data-espacio="${p.iso}|${b.id}|${p.hora}" aria-label="${esc(pvDiaCorto(p.iso))} a las ${h12(p.hora)} con ${esc(b.nombre)}"><small>${esc(pvDiaCorto(p.iso))}</small>${h12(p.hora)}</button>`).join("")}</div>` : `<p class="pv-sin">Sin espacios esta semana</p>`}
          <button class="lx-btn borde" data-conbarb="${b.id}">Reservar con ${esc(b.nombre)}</button>
        </div>
      </article>`; }).join("")}</div>
      </div></div>
      ${res.length ? `<div class="pv-resenas">
        <div class="pv-nota cl-rev"><b data-cuenta="${promedio}" data-dec="1">${promedio}</b><div class="pv-estrellas" aria-label="${promedio} de 5">${Array.from({length:5}, ()=> IC.star).join("")}</div><small>${S.totalResenas || res.length} reseñas en Google</small></div>
        ${res.map((r, i)=>{ const c = Math.max(0, Math.min(5, Math.round(Number(r.calificacion) || 5))), d = r.creado_en ? Math.max(0, Math.floor((Date.now() - new Date(r.creado_en).getTime()) / 864e5)) : null; return `<figure class="pv-resena cl-rev" style="--i:${i + 1}"><div class="pv-r-top"><div class="pv-estrellas chico" aria-label="${c} de 5">${Array.from({length:5}, (_, k)=> `<span class="${k < c ? "on" : ""}">${IC.star}</span>`).join("")}</div><span class="pv-r-g"><i>G</i>Google</span></div><blockquote>${esc(r.comentario)}</blockquote><figcaption><span>${esc((r.nombre || "C").slice(0, 1).toUpperCase())}</span><div><b>${esc(r.nombre || "Cliente")}</b>${d !== null ? `<small>${d === 0 ? "Hoy" : d === 1 ? "Ayer" : d < 30 ? `Hace ${d} días` : `Hace ${Math.round(d / 30)} ${Math.round(d / 30) === 1 ? "mes" : "meses"}`}</small>` : ""}</div></figcaption></figure>`; }).join("")}
      </div>` : ""}
    </section>

    <div id="clEsp">${espaciosInicioHtml()}</div>

    <section class="pv-club" id="club" data-esc="entra" data-k=".9">
      <div class="pv-club-in">
        ${pvCab("04", "Club Prestige", "El club", "para los de siempre", "Una membresía al mes con tus visitas apartadas, y una tarjeta de sellos que te regala el corte.")}
        ${planes.length ? `<div class="pv-planes" id="membresia" data-esc="entra" data-k="1.1">${planes.map((p, i)=>{ const s = S.servicios.find(x=> x.id === p.servicio_id) || {}, ahorro = (Number(s.precio) || 0) * p.usos_mes - p.precio; return `<article class="pv-plan ${p.destacado ? "dest" : ""} cl-rev" style="--i:${i}">
          ${p.destacado ? `<span class="pv-chip oro">La más pedida</span>` : `<span class="pv-chip">Membresía</span>`}
          <h3>${esc(p.nombre)}</h3>
          <p class="pv-plan-p"><b data-cuenta="${p.precio}" data-dinero="1">${money(p.precio)}</b><span>al mes</span></p>
          <ul>${[`${p.usos_mes} × ${s.nombre || "servicio"}`, p.extra, "Reservas desde tu celular"].filter(Boolean).map(t=>`<li>${IC.check}<span>${esc(t)}</span></li>`).join("")}</ul>
          ${ahorro > 0 ? `<p class="pv-ahorro">Ahorras ${money(ahorro)} cada mes</p>` : ""}
          <button class="lx-btn ${p.destacado ? "claro" : "borde"}" data-quieroplan="${p.id}">Pedir mi membresía</button>
        </article>`; }).join("")}</div>` : ""}
        <div class="pv-sellos" id="sellos">
          <div class="pv-anim">
            <p class="pv-kick"><i></i>Tarjeta de sellos</p>
            ${pvTitulo("Cada visita", "suma", "h3")}
            <p class="pv-txt">Al completar ${meta} sellos, ${esc((c.premio_texto || "tu siguiente corte va por la casa").toLowerCase())}.</p>
            <ol class="pv-pasos">${["Reservas y vienes a tu cita.", "Al terminar, te cae el sello en el celular.", "Con la tarjeta llena, la cortesía se aplica sola."].map((t, i)=>`<li><span>${dos(i + 1)}</span><p>${t}</p></li>`).join("")}</ol>
            <button class="lx-btn borde" data-go="mis-citas">Ver mi tarjeta</button>
          </div>
          <div class="pv-sellos-t pv-anim" data-esc="entra">${tarjetaMuestra()}</div>
        </div>
      </div>
    </section>

    <section class="pv-sec" id="visitanos">
      ${pvCab("05", "Visítanos", "Visítanos", "2.º nivel, NovaPlaza", "Retalhuleu. Sube al segundo nivel y busca el poste.")}
      <div class="pv-visita">
        <figure class="pv-foto"><img src="${FOTOS.sillas}" alt="Sillas de barbero de Prestige" loading="lazy"></figure>
        <div class="pv-horario cl-rev">
          <p class="pv-kick"><i></i>Horario</p>
          ${dias.map(h=>`<p class="${h.dia_semana === hoy ? "hoy" : ""}"><span>${DIAS[h.dia_semana]}${h.dia_semana === hoy ? "<small>hoy</small>" : ""}</span><i aria-hidden="true"></i><b>${h.activo ? h12(h.hora_inicio) + " – " + h12(h.hora_fin) : "Cerrado"}</b></p>`).join("")}
          <div class="pv-contacto">
            ${c.maps_link ? `<a class="lx-btn borde" href="${esc(c.maps_link)}" target="_blank" rel="noopener">${IC.pin} Cómo llegar</a>` : ""}
            ${c.whatsapp ? `<a class="lx-btn borde" href="${waLink(c.whatsapp, "Hola, tengo una consulta.")}" target="_blank" rel="noopener">${IC.wa} WhatsApp</a>` : ""}
          </div>
        </div>
      </div>
      ${productosActivos().length ? `<div class="pv-botica" id="productos">
        <div class="pv-botica-cab"><p class="pv-kick"><i></i>Reuzel en la barbería</p><small>Apártalo y lo pagas en tu visita.</small></div>
        <div class="pv-prods">${productosActivos().map((p, i)=>`<article class="pv-prod cl-rev" style="--i:${i}">
          <div class="pv-prod-img">${p.foto_url ? `<img src="${esc(p.foto_url)}" alt="${esc(p.nombre)}" loading="lazy">` : IC.box}</div>
          <h3>${esc(p.nombre.split(" · ")[0])}</h3><small>${esc(p.nombre.split(" · ")[1] || "")}</small>
          <div class="pv-prod-pie"><b>${money(p.precio)}</b><a href="${waLink(c.whatsapp, "Hola, quiero apartar " + p.nombre + " para mi próxima visita.")}" target="_blank" rel="noopener">Apartar ${IC.arrowR}</a></div>
        </article>`).join("")}</div>
      </div>` : ""}
    </section>

    <section class="pv-final" data-esc="entra" data-k="1.1">
      <div class="pv-final-foto" aria-hidden="true"><img src="${FOTOS.salon}" alt="" loading="lazy"></div>
      <div class="pv-final-in pv-anim">
        <p class="pv-kick"><i></i>Prestige Barbershop</p>
        ${pvTitulo("Tu silla", "te espera", "h2")}
        <div class="pv-acc">
          <button class="lx-btn claro grande pv-luz" data-reservar>Reservar cita ${IC.arrowR}</button>
          ${wa ? `<a class="lx-btn borde grande" href="${wa}" target="_blank" rel="noopener">${IC.wa} Escríbenos</a>` : ""}
        </div>
      </div>
    </section>
  </div>
  <div class="lx-flota" id="lxFlota"><button class="lx-btn claro grande" data-reservar>Reservar cita ${IC.arrowR}</button></div>`;

  app.onclick = e=>{
    const r = e.target.closest("[data-carta]"); if(r){ const s = S.servicios.find(x=> String(x.id) === r.dataset.carta); if(s) iniciarReserva({servicio:s}); return; }
    const cd = e.target.closest("[data-idia]"); if(cd){ S.cal.dia = cd.dataset.idia; refrescarEspaciosInicio(); return; }
    const cm = e.target.closest("[data-imes]"); if(cm && !cm.disabled){ S.cal.dir = cm.dataset.imes > S.cal.mes ? "sig" : "ant"; S.cal.mes = cm.dataset.imes; refrescarEspaciosInicio(); return; }
    const cb = e.target.closest("[data-ibarb]"); if(cb){ S.cal.barb = cb.dataset.ibarb ? Number(cb.dataset.ibarb) : null; S.cal.cambio = "barb"; refrescarEspaciosInicio(); return; }
    const w = e.target.closest("#agenda [data-wait]"); if(w) abrirEspera(w.dataset.wait);
  };
  revelar(app);
  pvMotor(app);
  pvPasos();
  pvRotador();
  flotante(); avanceScroll();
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
  return `<section class="pv-sec pv-agenda" id="agenda" aria-label="Calendario de espacios">
    ${pvCab("03", "Reserva en línea", "Tu silla", "a un toque", "Los días con punto dorado tienen silla libre. Toca una hora y escoges tu servicio.")}
    <div class="pv-agenda-in" data-esc="entra">
      <div class="pv-agenda-cal pv-anim">${calMes({mes:st.mes, sel:st.dia, pref:"i", conEspacio:conEsp})}</div>
      <div class="pv-agenda-h">
        <div class="ag-cab"><p class="pv-kick"><i></i>${mayus(fmtFechaLarga(st.dia))}</p><h3><b>${lista.length || "Sin"}</b> ${lista.length === 1 ? "hora libre" : "horas libres"}</h3></div>
        ${barbTabs(st.barb, "data-ibarb")}
        <div class="pv-horas pv-anim">${lista.length ? franjasHtml(lista.map(x=> ({hora:x.hora, val:st.dia + "|" + x.bid + "|" + x.hora})), null, "data-espacio") : `<div class="ag-vacio"><p>No quedan espacios${bb ? " con " + esc(bb.nombre) : ""} este día.</p><button class="lx-enlace" data-wait="${st.dia}">Avísame si se libera uno ${IC.arrowR}</button></div>`}</div>
      </div>
    </div>
  </section>`;
}
function refrescarEspaciosInicio(){
  const e = $("#clEsp"); if(!e) return;
  const y = window.scrollY, f = document.activeElement, clave = f && f.closest && f.closest("#clEsp") ? ["data-idia","data-imes","data-ibarb"].find(a=> f.hasAttribute(a)) : null, val = clave ? f.getAttribute(clave) : null;
  const dir = S.cal && S.cal.dir;
  if(S.cal){ S.cal.dir = null; S.cal.cambio = null; }
  e.innerHTML = espaciosInicioHtml();
  e.querySelectorAll(".cl-rev").forEach(n=> n.classList.add("in"));
  e.querySelectorAll(".pv-anim").forEach(n=> n.classList.add("pv-ver", "pv-ya"));
  pvIndices(e);
  if(dir){ const g = e.querySelector(".cal-grid"); if(g) g.classList.add("pv-mes-" + dir); }
  const h = e.querySelector(".pv-horas"); if(h){ h.classList.remove("pv-ya"); h.classList.add("pv-horas-nuevas"); }
  window.scrollTo(0, y);
  if(clave){ const n = e.querySelector(`[${clave}="${val}"]`); if(n && !n.disabled) n.focus({preventScroll:true}); }
  pvMarcarToque(e);
  pvToque = null;
  pvEscenasLista();
}

let pvIO = null;
function pvIndices(root){
  $$(".cal-grid .cal-d, .cal-grid .cal-x", root).forEach((d, k)=> d.style.setProperty("--k", k));
  $$(".ag-h button", root).forEach((d, k)=> d.style.setProperty("--k", Math.min(k, 24)));
  $$(".pvh-h", root).forEach((d, k)=> d.style.setProperty("--k", Math.min(k, 16)));
}
function pvContar(el){
  const fin = Number(el.dataset.cuenta), dec = Number(el.dataset.dec || 0), pre = el.dataset.pre || "", din = el.dataset.dinero;
  const fmt = v=> din ? money(v) : pre + v.toFixed(dec);
  if(REDUCED || !isFinite(fin)){ el.textContent = fmt(fin); return; }
  const t0 = performance.now(), dur = 1400;
  const paso = t=>{ const x = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - x, 4); el.textContent = fmt(din ? Math.round(fin * e) : fin * e); if(x < 1) requestAnimationFrame(paso); else el.textContent = fmt(fin); };
  requestAnimationFrame(paso);
}
function pvMotor(app){
  pvIndices(app);
  if(pvIO) pvIO.disconnect();
  const objetivos = [...$$(".pv-anim", app), ...$$("[data-cuenta]", app)];
  if(!("IntersectionObserver" in window)){ objetivos.forEach(e=> e.classList.add("pv-ver")); }
  else{
    pvIO = new IntersectionObserver(ents=> ents.forEach(en=>{
      if(!en.isIntersecting) return;
      const el = en.target;
      if(el.dataset.cuenta !== undefined){ if(!el.dataset.contado){ el.dataset.contado = "1"; pvContar(el); } }
      else el.classList.add("pv-ver");
      pvIO.unobserve(el);
    }), {threshold:0, rootMargin:"0px 0px -4% 0px"});
    objetivos.forEach(e=> pvIO.observe(e));
  }
  pvEscenasLista();
}

let pvEsc = [], pvFrases = [], pvPedido = 0, pvUltY = window.scrollY, pvVel = 0, pvRate = 1;
const pvLim = v=> v < 0 ? 0 : v > 1 ? 1 : v;
function pvAjustarHero(){
  const w = $(".pv-esc-hero"); if(!w) return;
  const h = w.querySelector(".pv-hero"), hin = w.querySelector(".pv-hero-in"), cif = w.querySelector(".pv-cifras");
  const cs = getComputedStyle(h), cc = getComputedStyle(cif);
  const alto = parseFloat(cs.paddingTop) + hin.offsetHeight + cif.offsetHeight + parseFloat(cc.marginTop) + 8;
  w.classList.toggle("pv-sin-pin", window.innerWidth < 768 || alto > window.innerHeight);
  pvHz();
}
function pvHz(){
  const hz = $(".pv-hz"); if(!hz) return;
  const inn = hz.firstElementChild, tr = hz.querySelector(".pv-barbs");
  const on = !REDUCED && !!tr && tr.children.length > 1 && window.innerWidth >= 900 && window.innerHeight >= 740;
  hz.classList.toggle("pv-hz-on", on);
  if(!on){ hz.removeAttribute("data-esc"); hz.style.height = ""; inn.style.width = ""; inn.style.marginLeft = ""; inn.style.removeProperty("--hz-x"); if(tr){ tr.style.removeProperty("--hz-d"); tr.style.removeProperty("--p"); } return; }
  hz.dataset.esc = "pin";
  const ancho = document.documentElement.clientWidth, x = Math.max(24, hz.getBoundingClientRect().left);
  inn.style.width = ancho + "px"; inn.style.marginLeft = -hz.getBoundingClientRect().left + "px"; inn.style.setProperty("--hz-x", x + "px");
  const d = Math.max(0, tr.scrollWidth - ancho);
  tr.style.setProperty("--hz-d", d + "px");
  hz.style.height = Math.round(window.innerHeight + Math.max(d * 1.1, window.innerHeight * .8)) + "px";
}
const PV_IDX = [["servicios", "La carta"], ["barberos", "Barberos"], ["agenda", "Tu silla"], ["club", "El club"], ["visitanos", "Visítanos"]];
let pvTits = [], pvCapas = [], pvIdx = null;
function pvIndiceArmar(){
  let x = document.getElementById("pvIndice");
  if(!document.querySelector(".pv #servicios")){ if(x) x.remove(); pvIdx = null; return; }
  if(!x){
    x = document.createElement("nav"); x.id = "pvIndice"; x.setAttribute("aria-label", "Secciones de la página");
    x.innerHTML = PV_IDX.map(([id, t], i)=> `<button type="button" data-ir="${id}" title="Ir a ${t}"><span>${t}</span><b>${String(i + 1).padStart(2, "0")}</b><i aria-hidden="true"></i></button>`).join("");
    document.body.appendChild(x);
    x.addEventListener("click", e=>{
      const b = e.target.closest("[data-ir]"); if(!b) return;
      const s = document.getElementById(b.dataset.ir); if(!s) return;
      window.scrollTo({top:s.getBoundingClientRect().top + window.scrollY - 24, behavior:REDUCED ? "auto" : "smooth"});
    });
  }
  pvIdx = {el:x, btns:[...x.querySelectorAll("button")], secs:PV_IDX.map(([id])=> document.getElementById(id)), act:-2, on:null};
}
function pvCapasMedir(){
  pvCapas.forEach(c=>{ const r = c.el.getBoundingClientRect(); c.y = r.top + window.scrollY + r.height / 2 - (parseFloat(c.v) || 0); });
}
function pvCapasLista(){
  pvCapas = REDUCED ? [] : [[".pv .pv-cab", .06], [".pv .pv-barb-n", .14]].flatMap(([sel, k])=> $$(sel).filter(el=> !el.closest(".pv-hz-on")).map(el=> ({el, k, y:0, v:""})));
  pvCapasMedir();
}
const PV_ESC_OBJ = ".pv-hz .pv-barbs,.pv-hero-foto img,.pv-hero-sombra,.pv-hero-l,.pv-hero-carta,.pv-cifras,.pv-cue,.pv-frase-t,.pv-frase-barra i,:scope>.pv-barb,:scope>.pv-plan,:scope>.pv-agenda-h,.tarjeta-pr.muestra,.pv-final-foto img,.pv-final-in";
function pvEscenasLista(){
  pvAjustarHero();
  pvEsc = $$("[data-esc]").map(el=>{
    const obj = [...el.querySelectorAll(PV_ESC_OBJ)].filter(o=> o.parentElement.closest("[data-esc]") === el);
    if(el.matches(".pv-dest,.pv-club")) obj.unshift(el);
    const pal = el.classList.contains("pv-frase") ? el.querySelectorAll(".pv-frase-t span, .pv-frase-s span") : null;
    return {el, tipo:el.dataset.esc, k:Number(el.dataset.k) || .8, obj, pal, n:-1, cur:null, v:""};
  });
  pvFrases = [];
  pvTits = REDUCED ? [] : $$(".pv .pv-cab .pv-h2").map(el=>{ el.classList.add("pv-h2-s"); el.style.setProperty("--n", el.querySelectorAll(".pv-pal i").length); return {el, cur:null, v:""}; });
  pvCapasLista();
  pvIndiceArmar();
  pvEsc.forEach(s=>{ if(s.pal){ s.el.style.setProperty("--fn", s.pal.length); if(REDUCED) s.el.style.setProperty("--fp", 1); } });
  pvPedir();
}
function pvPedir(){ if(!pvPedido) pvPedido = requestAnimationFrame(pvCuadro); }
let pvT = 0, pvSuaveOn = false;
function pvSuave(){
  if(pvSuaveOn || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  pvSuaveOn = true;
  let meta = window.scrollY, actual = meta, activo = false, ult = 0;
  const tope = ()=> Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const bloqueado = ()=> document.body.classList.contains("menu-open") || !!document.querySelector("#sheetRoot.show, #pvSplash");
  const puede = (el, dy)=>{
    for(let n = el instanceof Element ? el : null; n && n !== document.body && n !== document.documentElement; n = n.parentElement){
      if(n.scrollHeight <= n.clientHeight + 1) continue;
      const oy = getComputedStyle(n).overflowY;
      if(oy !== "auto" && oy !== "scroll") continue;
      if(dy < 0 ? n.scrollTop > 0 : n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true;
    }
    return false;
  };
  const paso = t=>{
    if(!activo) return;
    const dt = ult ? Math.min(48, Math.max(1, t - ult)) : 16.7; ult = t;
    actual += (meta - actual) * (1 - Math.pow(.928, dt / 16.7));
    if(Math.abs(meta - actual) < .4){ actual = meta; activo = false; ult = 0; }
    window.scrollTo({top:actual, behavior:"instant"});
    if(activo) requestAnimationFrame(paso);
  };
  window.addEventListener("wheel", e=>{
    if(e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || bloqueado() || puede(e.target, e.deltaY)) return;
    e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
    if(!activo){ meta = actual = window.scrollY; }
    meta = Math.max(0, Math.min(tope(), meta + d));
    if(!activo){ activo = true; ult = 0; requestAnimationFrame(paso); }
  }, {passive:false});
  window.addEventListener("scroll", ()=>{ if(activo && Math.abs(window.scrollY - actual) > 3){ activo = false; } if(!activo){ meta = actual = window.scrollY; } }, {passive:true});
  window.addEventListener("resize", ()=>{ meta = Math.min(meta, tope()); }, {passive:true});
}
function pvCuadro(t){
  pvPedido = 0;
  const ahora = t || performance.now(), dt = pvT ? Math.min(64, Math.max(1, ahora - pvT)) : 16.7; pvT = ahora;
  const a = pvSuaveOn ? 1 : 1 - Math.pow(.84, dt / 16.7);
  const y = window.scrollY, vh = window.innerHeight;
  pvVel = pvVel * .85 + (y - pvUltY) * .15; pvUltY = y;
  let sigue = false;
  if(!REDUCED){
    for(const s of pvEsc){
      if(!s.el.isConnected) continue;
      const r = s.el.getBoundingClientRect();
      if(r.bottom < -vh * .5 || r.top > vh * 1.5){ s.cur = null; continue; }
      const meta = s.tipo === "pin" ? pvLim(-r.top / Math.max(r.height - vh, vh * .75)) : pvLim((vh - r.top) / (vh * s.k));
      if(s.cur === null) s.cur = meta; else s.cur += (meta - s.cur) * a;
      if(Math.abs(meta - s.cur) < .0006) s.cur = meta; else sigue = true;
      const v = s.cur.toFixed(4);
      if(v !== s.v){ s.v = v; const nom = s.tipo === "pin" ? "--p" : "--e"; for(const o of s.obj) o.style.setProperty(nom, v); }
      if(s.pal){ const f = pvLim(s.cur * 1.25).toFixed(4); if(f !== s.f){ s.f = f; s.el.style.setProperty("--fp", f); } }
    }
    for(const s of pvTits){
      if(!s.el.isConnected) continue;
      const r = s.el.getBoundingClientRect();
      const meta = pvLim((vh * .96 - r.top) / (vh * .42));
      if(s.cur === null) s.cur = meta; else s.cur += (meta - s.cur) * a;
      if(Math.abs(meta - s.cur) < .001) s.cur = meta; else sigue = true;
      const v = s.cur.toFixed(3);
      if(v !== s.v){ s.v = v; s.el.style.setProperty("--t", v); }
    }
    for(const c of pvCapas){
      if(!c.el.isConnected) continue;
      const dy = c.y - y - vh / 2;
      if(Math.abs(dy) > vh * 1.4) continue;
      const v = (Math.max(-vh, Math.min(vh, dy)) * -c.k).toFixed(1);
      if(v !== c.v){ c.v = v; c.el.style.translate = `0 ${v}px`; }
    }
  }
  if(pvIdx){
    let k = -1;
    pvIdx.secs.forEach((s, i)=>{ if(s && s.isConnected && s.getBoundingClientRect().top <= vh * .4) k = i; });
    const fin = $(".pv-final"), hz = $(".pv-hz-on"), hr = hz ? hz.getBoundingClientRect() : null;
    const on = k >= 0 && !(fin && fin.getBoundingClientRect().top < vh * .55) && !(hr && hr.top <= 1 && hr.bottom >= vh - 1);
    if(on !== pvIdx.on){ pvIdx.on = on; pvIdx.el.classList.toggle("on", on); }
    if(k !== pvIdx.act){ pvIdx.act = k; pvIdx.btns.forEach((b, i)=>{ b.classList.toggle("act", i === k); if(i === k) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); }
  }
  pvCinta();
  pvHeaderListo(y);
  flotante();
  if(sigue || Math.abs(pvVel) > .3 || Math.abs(pvRate - 1) > .02) pvPedir(); else pvT = 0;
}
function pvCinta(){
  const c = $(".pv-cinta-in");
  if(!c || REDUCED || !c.getAnimations) return;
  const a = c.getAnimations()[0]; if(!a) return;
  const meta = 1 + Math.min(6, Math.abs(pvVel) / 6) * (pvVel < 0 ? -1.6 : 1);
  pvRate += (meta - pvRate) * .08;
  if(Math.abs(pvRate - 1) < .02) pvRate = 1;
  if(Math.abs(pvRate - a.playbackRate) > .01) a.playbackRate = pvRate;
}
window.addEventListener("scroll", pvPedir, {passive:true});
let pvMedida = 0;
window.addEventListener("resize", ()=>{ cancelAnimationFrame(pvMedida); pvMedida = requestAnimationFrame(()=>{ if($(".pv")) pvEscenasLista(); else pvPedir(); }); }, {passive:true});
window.addEventListener("load", ()=>{ pvAjustarHero(); pvCapasMedir(); pvPedir(); });
if("ResizeObserver" in window) new ResizeObserver(()=>{ cancelAnimationFrame(pvMedida); pvMedida = requestAnimationFrame(()=>{ if(!$(".pv")) return; pvAjustarHero(); pvCapasMedir(); pvPedir(); }); }).observe(document.documentElement);

function flotante(){
  const f = $("#lxFlota"), h = $(".pv-esc-hero") || $(".lx-hero");
  if(!f || !h) return;
  const vh = window.innerHeight, fijo = Math.max(0, h.offsetHeight - vh);
  f.classList.toggle("ver", window.scrollY > Math.max(fijo * .75, vh * .6));
}

let pvHdrY = 0, pvHdrAbajo = 0, pvHdrArriba = 0;
function pvHeaderListo(y){
  const h = $("#hdr"); if(!h) return;
  const dy = y - pvHdrY; pvHdrY = y;
  const quieto = REDUCED || y < 400 || document.body.classList.contains("menu-open") || h.contains(document.activeElement) || ($("#sheetRoot") && $("#sheetRoot").classList.contains("on"));
  if(quieto){ pvHdrAbajo = pvHdrArriba = 0; h.classList.remove("pv-oculto"); return; }
  if(dy > 0){ pvHdrAbajo += dy; pvHdrArriba = 0; } else if(dy < 0){ pvHdrArriba -= dy; pvHdrAbajo = 0; }
  if(pvHdrAbajo > 80) h.classList.add("pv-oculto");
  else if(pvHdrArriba > 24) h.classList.remove("pv-oculto");
}
document.addEventListener("focusin", e=>{ if(e.target.closest && e.target.closest("#hdr")) $("#hdr").classList.remove("pv-oculto"); });

let pvPasosIO = null;
function pvPasos(){
  const lis = $$(".pv-pasos li"); if(!lis.length) return;
  if(REDUCED || !("IntersectionObserver" in window)){ lis.forEach(l=> l.classList.add("pv-on")); return; }
  if(pvPasosIO) pvPasosIO.disconnect();
  pvPasosIO = new IntersectionObserver(es=> es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("pv-on"); pvPasosIO.unobserve(e.target); } }), {rootMargin:"-30% 0px -40% 0px"});
  lis.forEach(l=> pvPasosIO.observe(l));
}

let pvRotT = 0;
function pvRotador(){
  clearInterval(pvRotT);
  const em = $(".pv-final .pv-h2 em");
  if(!em || em.querySelector(".pv-rot")) return;
  const palabras = ["te espera", "está lista", "es tuya"];
  em.innerHTML = `<span class="pv-rot">${palabras.map((p, i)=>`<span class="${i ? "" : "on"}">${p}</span>`).join("")}</span>`;
  if(REDUCED) return;
  const sp = [...em.querySelectorAll(".pv-rot>span")];
  let i = 0;
  pvRotT = setInterval(()=>{
    if(!em.isConnected){ clearInterval(pvRotT); return; }
    if(document.hidden) return;
    const r = em.getBoundingClientRect(); if(r.bottom < 0 || r.top > innerHeight) return;
    const v = sp[i]; i = (i + 1) % sp.length;
    v.classList.add("sale"); v.classList.remove("on"); sp[i].classList.add("on");
    setTimeout(()=> v.classList.remove("sale"), 600);
  }, 2800);
}

let pvToque = null;
document.addEventListener("click", e=>{
  const t = e.target.closest("[data-wsrv],[data-wbarb2],[data-wdia],[data-wmes],[data-whora2],[data-idia],[data-imes],[data-ibarb],[data-wextra]");
  if(!t){ pvToque = null; return; }
  const at = [...t.attributes].find(a=> /^data-(wsrv|wbarb2|wdia|wmes|whora2|idia|imes|ibarb|wextra)$/.test(a.name));
  pvToque = at ? {n:at.name, v:at.value} : null;
}, true);
function pvMarcarToque(root){
  if(!pvToque || REDUCED) return;
  const el = root.querySelector(`[${pvToque.n}="${CSS.escape(pvToque.v)}"]`);
  if(el && pvToque.n !== "data-wmes" && pvToque.n !== "data-imes"){ el.classList.remove("pv-pop"); void el.offsetWidth; el.classList.add("pv-pop"); }
}
function pvRueda(el){
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodos = []; while(walker.nextNode()) if(/Q\s?\d/.test(walker.currentNode.nodeValue)) nodos.push(walker.currentNode);
  nodos.forEach(n=>{
    const frag = document.createElement("span");
    frag.innerHTML = n.nodeValue.replace(/[&<>]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]).replace(/Q\s?[\d,]+(\.\d+)?/g, m=>{
      const ch = [...m]; let k = ch.filter(c=> /\d/.test(c)).length;
      return `<span class="pv-rueda">${ch.map(c=> /\d/.test(c) ? `<i class="d" style="--r:${--k}">${c}</i>` : `<i>${c === " " ? "&nbsp;" : c}</i>`).join("")}</span>`;
    });
    n.replaceWith(...frag.childNodes);
  });
}

function pvMenuServicios(){
  const b = S.booking, sel = id=> b.items.some(it=> it.servicio.id === id);
  const prin = serviciosPrincipales(), extras = serviciosExtras();
  const estrella = prin.reduce((a, x)=> !a || Number(x.precio) > Number(a.precio) ? x : a, null);
  const resto = prin.filter(x=> x !== estrella);
  const grupos = [];
  resto.forEach(x=>{ const c = x.categoria || "Servicios"; let g = grupos.find(y=> y.c === c); if(!g){ g = {c, l:[]}; grupos.push(g); } g.l.push(x); });
  const toggle = on=> `<span class="pvs-add" aria-hidden="true">${on ? IC.check : IC.plus}</span>`;
  let n = 0;
  const fila = x=>{ n++; const on = sel(x.id); return `<button type="button" class="pvs-fila${on ? " on" : ""}" data-wsrv="${x.id}" aria-pressed="${on}" style="--i:${n}" title="${on ? "Quita" : "Agrega"} ${esc(x.nombre)} a tu orden">
      <span class="pvs-foto" aria-hidden="true">${x.foto_url ? `<img src="${esc(x.foto_url)}" alt="" decoding="async">` : ""}<span class="pvs-num">${String(n).padStart(2, "0")}</span></span>
      <span class="pvs-c">
        <span class="pvs-l"><b>${esc(x.nombre)}</b><i aria-hidden="true"></i><em>${money(x.precio)}</em></span>
        ${x.descripcion ? `<span class="pv-item-dw"><span><small>${esc(x.descripcion)}</small></span></span>` : ""}
        <span class="pvs-dur">${IC.clock}${durTxt(x.duracion_minutos)}</span>
      </span>
      ${toggle(on)}
    </button>`; };
  const items = b.items, dur = sumaDuracion(items), tot = sumaPrecio(items);
  const eOn = estrella && sel(estrella.id);
  return `<div class="pvs">
    <div class="pvs-menu">
      <p class="pv-carta-ayuda"><span class="pve-fino">Pasa el puntero sobre un servicio para ver qué incluye</span><span class="pve-toque">Mantén presionado un servicio para ver qué incluye</span></p>
      ${estrella ? `<button type="button" class="pvs-dest${eOn ? " on" : ""}" data-wsrv="${estrella.id}" aria-pressed="${eOn}" title="${eOn ? "Quita" : "Agrega"} ${esc(estrella.nombre)} a tu orden">
        <span class="pvs-d-foto" aria-hidden="true"><img src="${esc(estrella.foto_url || FOTOS.herramientas)}" alt=""></span>
        <span class="pvs-d-in">
          <span class="pvs-chip">${IC.star} La más completa</span>
          <b class="pvs-d-n">${esc(estrella.nombre)}</b>
          ${estrella.descripcion ? `<span class="pv-item-dw"><span><small>${esc(estrella.descripcion)}</small></span></span>` : ""}
          <span class="pvs-d-pie"><span class="pvs-dur">${IC.clock}${durTxt(estrella.duracion_minutos)}</span><em>${money(estrella.precio)}</em><span class="pvs-d-btn">${eOn ? IC.check + " En tu orden" : IC.plus + " Agregar"}</span></span>
        </span>
      </button>` : ""}
      ${grupos.map(g=> `<div class="pvs-grupo">${grupos.length > 1 ? `<p class="pvs-gt">${esc(g.c)}</p>` : ""}<div class="pvs-lista">${g.l.map(fila).join("")}</div></div>`).join("")}
      ${extras.length ? `<div class="pvs-extras">
        <p class="pvs-et"><span>Para completar</span><small>Opcional · se suman a tu servicio</small></p>
        <div class="pvs-ex">${extras.map(x=>{ const on = sel(x.id); return `<button type="button" class="pvs-x${on ? " on" : ""}" data-wsrv="${x.id}" aria-pressed="${on}" title="${on ? "Quita" : "Suma"} ${esc(x.nombre)}">${x.foto_url ? `<span class="pvs-x-foto" aria-hidden="true"><img src="${esc(x.foto_url)}" alt="" decoding="async"></span>` : ""}<span class="pvs-x-t"><b>${esc(x.nombre)}</b><small>+ ${money(x.precio)}</small></span>${toggle(on)}</button>`; }).join("")}</div>
      </div>` : ""}
      <p class="pvs-nota">${IC.check}<span>Todo incluye bebida de cortesía. Pagas en la barbería al terminar.</span></p>
    </div>
    <aside class="pvs-orden" aria-live="polite">
      <div class="pvs-o-cab"><img src="${LOGO}" alt=""><p>Tu orden</p></div>
      ${items.length ? `<ul class="pvs-o-lista">${items.map(it=> `<li><span>${esc(it.servicio.nombre)}</span><b>${money(it.servicio.precio)}</b></li>`).join("")}</ul>
        <div class="pvs-o-tot"><span>${IC.clock}${durTxt(dur)}</span><div><small>Total</small><b>${money(tot)}</b></div></div>` : `<p class="pvs-o-vacio">Toca un servicio para agregarlo. Aquí ves lo que llevas y cuánto es.</p>`}
    </aside>
  </div>`;
}
function pvDatos(app){
  const caja = app.querySelector(".cl-datos"); if(!caja) return;
  const b = S.booking, l = leerLocal(), ic = pvIc();
  const dur = sumaDuracion(b.items), precioServ = sumaPrecio(b.items), precio = precioServ + sumaProductos(b.productos);
  const ref = S.config.referidos_activo && !l.telefono;
  const fin = addMin(b.hora, dur), f = parseIso(b.fecha);
  const barb = b.barbero;
  caja.classList.add("pvd");
  const res = app.querySelector(".cl-res"); if(res) res.classList.add("pv-res-datos");
  caja.innerHTML = `<div class="pvd-form">
      <div class="pvd-cab"><span class="pvd-cab-i" aria-hidden="true">${IC.user}</span><div><b>Tus datos</b><small>Solo para apartar tu silla y avisarte.</small></div></div>
      <div class="pvd-campo"><label for="fNombre">Nombre completo</label><div class="pvd-in"><span class="pvd-in-i" aria-hidden="true">${IC.user}</span><input id="fNombre" autocomplete="name" value="${esc(b.nombre)}" placeholder="Como quieres que te llamemos"></div></div>
      <div class="pvd-campo"><label for="fTel">WhatsApp</label><div class="pvd-in pvd-tel"><span class="pvd-pre" aria-hidden="true">${IC.wa}<b>+502</b></span><input id="fTel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(b.telefono)}" placeholder="5512 3456"></div><small class="pvd-ayuda">${IC.check}Ahí te llega la confirmación y un recordatorio.</small></div>
      ${ref || !l.cumple ? `<p class="pvd-sep"><span>Opcional</span></p>` : ""}
      ${ref ? `<div class="pvd-campo"><label for="fRef">¿Quién te recomendó?</label><div class="pvd-in"><span class="pvd-in-i" aria-hidden="true">${IC.gift}</span><input id="fRef" autocapitalize="characters" placeholder="Código de un amigo"></div></div>` : ""}
      <div class="pvd-campo" id="cumBox">${l.cumple ? "" : `<label for="fCumD">Tu cumpleaños</label>${selectCumple("fCumD", "fCumM")}`}</div>
    </div>
    <aside class="pvd-ticket sum-card" aria-label="Tu reserva">
      <div class="pvd-t-cab"><img src="${LOGO}" alt=""><p>Tu reserva</p></div>
      <ul class="pvd-lista">${b.items.map(it=> `<li><span>${esc(it.servicio.nombre)}<small>${durTxt(Number(it.servicio.duracion_minutos) || 0)}</small></span><b>${money(it.servicio.precio)}</b></li>`).join("")}</ul>
      <div class="pvd-cuando">
        <div class="pvd-dato"><span class="pvd-dato-i" aria-hidden="true">${IC.cal}</span><div><small>Cuándo</small><b>${mayus(DIAS_C[f.getDay()])} ${f.getDate()} ${MES_C[f.getMonth()]} · ${h12(b.hora)}</b><em>Termina ${h12(fin)}</em></div><button type="button" class="pvd-cambiar" data-wir="2" title="Volver al paso 2 para cambiar el día, la hora o el barbero">Cambiar</button></div>
        <div class="pvd-dato"><span class="pvd-dato-i${barb && barb.foto_url ? " foto" : ""}" aria-hidden="true">${barb && barb.foto_url ? `<img src="${esc(barb.foto_url)}" alt="">` : IC.scissors}</span><div><small>Barbero</small><b>${barb ? esc(barb.nombre) : "El primero libre"}</b>${barb && barb.titulo ? `<em>${esc(barb.titulo)}</em>` : ""}</div></div>
      </div>
      ${lineasBeneficio(b, precioServ)}
      <div class="pvd-corte" aria-hidden="true"></div>
      <div class="sum-row total"><span>Total<small>${durTxt(dur)}</small></span><b>${money(precio - beneficioMonto(b, precioServ))}</b></div>
      <p class="pvd-nota">${ic.taza}Pagas en la barbería. Bebida de cortesía incluida.</p>
    </aside>`;
  $("#fNombre").oninput = e=> b.nombre = e.target.value;
  $("#fTel").oninput = e=>{ b.telefono = e.target.value; revisarBeneficios(b); };
}
const pvWizardBase = renderWizard;
let pvBarraTxt = "";
renderWizard = function(app){
  const antes = S.lastStep || 0, mesAntes = S.booking && S.booking.calMes;
  pvWizardBase.apply(this, arguments);
  const r = app.querySelector(".cl-res"); if(!r) return;
  if(S.wizardStep === 1){ const wb = app.querySelector("#wBody"); if(wb) wb.innerHTML = pvMenuServicios(); r.classList.add("pv-res-menu"); }
  if(S.wizardStep === 3) pvDatos(app);
  if(r.classList.contains("entra")) r.classList.add(S.wizardStep >= antes ? "pv-paso-sig" : "pv-paso-ant");
  pvBarberos(app);
  pvIndices(app);
  const g = app.querySelector(".cal-grid");
  if(g && pvToque && pvToque.n === "data-wmes" && mesAntes) g.classList.add(S.booking.calMes > mesAntes ? "pv-mes-sig" : "pv-mes-ant");
  if(pvToque && /data-(wdia|wbarb2|wsrv)/.test(pvToque.n)){ const a = app.querySelector(".ag, .pvh"); if(a) a.classList.add("pv-cascada"); }
  pvMarcarToque(app);
  const bi = app.querySelector(".cl-barra-i");
  if(bi){ const t = bi.textContent; if(pvBarraTxt && t !== pvBarraTxt){ bi.classList.add("pv-cambia"); if(!REDUCED) pvRueda(bi); } pvBarraTxt = t; }
  pvToque = null;
};

function h12n(t){ const [h, m] = hhmm(t).split(":").map(Number); return `${(h % 12) || 12}:${String(m || 0).padStart(2, "0")}`; }
function h12s(t){ return Number(hhmm(t).split(":")[0]) < 12 ? "a. m." : "p. m."; }
function h12(t){ return t ? `${h12n(t)} ${h12s(t)}` : ""; }
function h12b(t){ return `${h12n(t)}<small class="pv-ampm">${h12s(t)}</small>`; }
franjasHtml = function(lista, sel, attr){
  const porHora = new Map();
  lista.forEach(x=>{ const h = Number(hhmm(x.hora).split(":")[0]); if(!porHora.has(h)) porHora.set(h, []); porHora.get(h).push(x); });
  const horas = [...porHora.keys()].sort((a, b)=> a - b);
  const hSel = sel ? Number(hhmm(sel).split(":")[0]) : null;
  const mins = [...new Set(lista.map(x=> Number(hhmm(x.hora).split(":")[1])))].sort((a, b)=> a - b);
  let paso = 60; mins.forEach((m, i)=>{ if(i && m - mins[i - 1] < paso) paso = m - mins[i - 1]; }); if(mins.length === 1) paso = mins[0] ? Math.min(mins[0], 30) : 60; if(!(paso > 0) || 60 % paso) paso = 15;
  const cuartos = Array.from({length:60 / paso}, (_, i)=> i * paso);
  const G = [["Mañana", h=> h < 12], ["Tarde", h=> h >= 12 && h < 18], ["Noche", h=> h >= 18]];
  const etH = h=> `${(h % 12) || 12}<small>${h < 12 ? "a. m." : "p. m."}</small>`;
  const panel = h=> `<div class="pvh-m" data-pvh-m="${h}"${h === hSel ? "" : " hidden"}>
      <p class="pvh-paso"><span>2</span>¿A qué minuto? · ${(h % 12) || 12} ${h < 12 ? "a. m." : "p. m."}</p>
      <div class="pvh-ms" style="--n:${cuartos.length}">${cuartos.map(mm=>{ const x = porHora.get(h).find(y=> Number(hhmm(y.hora).split(":")[1]) === mm), t = `${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`; return x ? `<button type="button" class="pvh-min${x.hora === sel ? " on" : ""}" ${attr}="${x.val}" aria-pressed="${x.hora === sel}" title="Escoge las ${h12(x.hora)}"><b>:${String(mm).padStart(2, "0")}</b><small>${x.hora === sel ? "Elegida" : h12(x.hora)}</small></button>` : `<span class="pvh-min no" title="Las ${h12(t)} ya están ocupadas"><b>:${String(mm).padStart(2, "0")}</b><small>Ocupada</small></span>`; }).join("")}</div>
    </div>`;
  if(mins.length === 1 && [...porHora.values()].every(a=> a.length === 1)) return `<div class="pvh pvh-directo">
    <p class="pvh-paso">Escoge la hora · turnos de una hora</p>
    <div class="pvh-grupos">${G.map(([n, f])=>{ const hs = horas.filter(f); return hs.length ? `<div class="pvh-g"><p class="pvh-gt">${n}</p><div class="pvh-hs">${hs.map(h=>{ const x = porHora.get(h)[0], on = x.hora === sel; return `<button type="button" class="pvh-h${on ? " on" : ""}" ${attr}="${x.val}" aria-pressed="${on}" title="Escoge las ${h12(x.hora)}"><b>${etH(h)}</b><span>${on ? "Elegida" : "Libre"}</span></button>`; }).join("")}</div></div>` : ""; }).join("")}</div>
  </div>`;
  return `<div class="pvh">
    <p class="pvh-paso"><span>1</span>Escoge la hora</p>
    <div class="pvh-grupos">${G.map(([n, f])=>{ const hs = horas.filter(f); return hs.length ? `<div class="pvh-g"><p class="pvh-gt">${n}</p><div class="pvh-hs">${hs.map(h=> `<button type="button" class="pvh-h${h === hSel ? " on" : ""}" data-pvh="${h}" aria-pressed="${h === hSel}" aria-expanded="${h === hSel}" title="Muestra aquí abajo los minutos libres de las ${(h % 12) || 12} ${h < 12 ? "a. m." : "p. m."}"><b>${etH(h)}</b><span>${porHora.get(h).length} ${porHora.get(h).length === 1 ? "libre" : "libres"}</span></button>`).join("")}</div><div class="pvh-mins"${hs.includes(hSel) ? "" : " hidden"}>${hs.map(panel).join("")}</div></div>` : ""; }).join("")}</div>
    ${hSel === null ? `<p class="pvh-ayuda">Toca una hora y sus minutos salen justo debajo.</p>` : ""}
  </div>`;
};
function pvhAcomodar(caja){
  const b = caja.querySelector(".pvh-h.on"); if(!b) return;
  const cont = b.closest(".pvh-g") && b.closest(".pvh-g").querySelector(".pvh-mins"); if(!cont || cont.hidden) return;
  const fila = [...b.parentElement.querySelectorAll(".pvh-h")].filter(x=> x.offsetTop === b.offsetTop);
  const ult = fila[fila.length - 1];
  if(ult.nextElementSibling !== cont) ult.after(cont);
  cont.style.setProperty("--x", `${Math.round(b.getBoundingClientRect().left + b.offsetWidth / 2 - cont.getBoundingClientRect().left)}px`);
}
addEventListener("resize", ()=> document.querySelectorAll(".pvh").forEach(pvhAcomodar));
new MutationObserver(ls=>{ if(ls.some(l=> [...l.addedNodes].some(n=> n.nodeType === 1 && (n.matches(".pvh") || n.querySelector(".pvh"))))) requestAnimationFrame(()=> document.querySelectorAll(".pvh").forEach(pvhAcomodar)); }).observe(document.documentElement, {childList:true, subtree:true});
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-pvh]"); if(!b) return;
  const caja = b.closest(".pvh"); if(!caja) return;
  e.stopPropagation();
  const h = b.dataset.pvh;
  caja.querySelectorAll("[data-pvh]").forEach(x=>{ const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); x.setAttribute("aria-expanded", on); });
  let abierto = null;
  caja.querySelectorAll("[data-pvh-m]").forEach(x=>{ const on = x.dataset.pvhM === h; x.hidden = !on; if(on){ abierto = x; if(!REDUCED){ x.classList.remove("pvh-entra"); void x.offsetWidth; x.classList.add("pvh-entra"); } } });
  caja.querySelectorAll(".pvh-mins").forEach(x=> x.hidden = !(abierto && x.contains(abierto)));
  pvhAcomodar(caja);
  const ay = caja.querySelector(".pvh-ayuda"); if(ay) ay.remove();
  if(abierto) requestAnimationFrame(()=> abierto.scrollIntoView({block:"nearest", behavior: REDUCED ? "auto" : "smooth"}));
}, true);
function pvMin(t){ const [h, m] = hhmm(t).split(":").map(Number); return (h || 0) * 60 + (m || 0); }
function pvFalta(c){
  const d = parseIso(c.fecha), m = pvMin(c.hora_inicio); d.setHours(Math.floor(m / 60), m % 60, 0, 0);
  const min = Math.round((d - new Date()) / 60000), hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const dias = Math.round((parseIso(c.fecha) - hoy) / 86400000);
  if(min <= 0) return "Es ahora: te estamos esperando";
  if(dias === 0){ const h = Math.floor(min / 60), r = min % 60; return `Hoy, en ${h ? h + " h " : ""}${r ? r + " min" : ""}`.trim(); }
  if(dias === 1) return `Mañana a las ${h12(c.hora_inicio)}`;
  return `En ${dias} días · ${DIAS[parseIso(c.fecha).getDay()]} a las ${h12(c.hora_inicio)}`;
}
function pvCodigo(c){
  const id = String(c.citaId || (c.visita && c.visita.id) || "");
  const n = /^\d+$/.test(id) ? id.padStart(4, "0") : id.replace(/[^a-z0-9]/gi, "").slice(0, 6).toUpperCase();
  return "PB-" + (n || "0000");
}
renderConfirmacion = function(app){
  const c = S.lastCita; if(!c) return go("inicio", {replace:true});
  const cfg = S.config, d = parseIso(c.fecha);
  const nombres = c.items.map(it=> it.servicio.nombre).join(" + ");
  const total = c.items.reduce((t, it)=> t + (Number(it.servicio.precio) || 0), 0), desde = c.items.some(it=> esDesde(it.servicio));
  const dur = Math.max(0, pvMin(c.hora_fin) - pvMin(c.hora_inicio));
  const durTxt = dur >= 60 ? `${Math.floor(dur / 60)} h${dur % 60 ? " " + (dur % 60) + " min" : ""}` : `${dur} min`;
  const cod = pvCodigo(c), b = c.barbero;
  const wa = waLink(cfg.whatsapp, `Hola, soy ${c.cliente.nombre}. Acabo de reservar ${nombres} el ${fmtFechaLarga(c.fecha)} a las ${h12(c.hora_inicio)}${b ? " con " + b.nombre : ""}. Código ${cod}.`);
  const benef = c.membresia ? `<p class="pvc-benef">${IC.check}<span>Se descuenta de tu membresía «${esc(c.membresia)}»</span></p>` : c.descuento_pct ? `<p class="pvc-benef">${IC.gift}<span>Primera visita: ${c.descuento_pct} % menos en tu corte</span></p>` : "";
  app.innerHTML = `<div class="cl-pag cl-conf pv-conf">
    <header class="pvc-cab">
      <span class="pvc-sello" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7.5 7.5L37.5 19"/></svg></span>
      <p class="cl-mini">Reserva confirmada</p>
      <h1 class="cl-h2">Tu silla está <em>lista, ${esc(primerNombre(c.cliente.nombre))}</em></h1>
      <p class="pvc-falta">${IC.clock || ""}<span>${esc(pvFalta(c))}</span></p>
    </header>
    <div class="pvc-grid">
      <article class="pvc-ticket" aria-label="Tu boleto de cita">
        <div class="pvc-t-foto"><img src="${FOTOS.sillas}" alt="" aria-hidden="true"><img class="pvc-t-logo" src="${LOGO}" alt="Prestige Barbershop"></div>
        <div class="pvc-t-cuando">
          <div class="pvc-dia"><small>${esc(mayus(DIAS[d.getDay()]))}</small><b>${String(d.getDate()).padStart(2, "0")}</b><span>${esc(MESES[d.getMonth()].slice(0, 3).toUpperCase())}</span></div>
          <div class="pvc-hora"><b>${h12b(c.hora_inicio)}</b><span>a ${h12(c.hora_fin)} · ${durTxt}</span></div>
        </div>
        <dl class="pvc-datos">
          <div><dt>Servicio</dt><dd>${esc(nombres)}</dd></div>
          <div><dt>Barbero</dt><dd class="pvc-barb">${b && b.foto_url ? `<img src="${esc(b.foto_url)}" alt="">` : ""}${b ? esc(b.nombre) : "El primero libre"}</dd></div>
          <div><dt>Dónde</dt><dd>2.º nivel, NovaPlaza</dd></div>
          <div><dt>${c.membresia ? "Pago" : "Total"}</dt><dd class="pvc-total">${c.membresia ? "Membresía" : total > 0 ? (desde ? "Desde " : "") + money(total) : "A cotizar"}</dd></div>
        </dl>
        ${benef}
        <div class="pvc-corte" aria-hidden="true"></div>
        <div class="pvc-talon">
          <div><small>Código de tu cita</small><b>${cod}</b></div>
          <button type="button" class="pvc-copiar" data-copiar="${cod}" title="Copia el código de tu cita para mostrarlo en recepción">${IC.copy}<span>Copiar</span></button>
        </div>
      </article>
      <aside class="pvc-lado">
        <h2 class="pvc-h">Qué sigue</h2>
        <ol class="pvc-pasos">
          <li><i>01</i><div><b>Guárdala en tu calendario</b><span>Así te llega el aviso a tiempo.</span>
            <div class="pvc-cal"><a class="cl-btn linea" href="${gcalLink(c, nombres)}" target="_blank" rel="noopener" title="Abre Google Calendar con tu cita lista para guardar">${IC.cal} Google</a><a class="cl-btn linea" href="${icsHref(c, nombres)}" download="cita-prestige.ics" title="Baja el archivo de la cita para el calendario de tu iPhone o Mac">${IC.apple} Apple</a></div></div></li>
          <li><i>02</i><div><b>Llega 5 minutos antes</b><span>${esc(cfg.direccion || "2.º nivel, NovaPlaza · Retalhuleu")}. Muestra tu código en recepción.</span>
            ${cfg.maps_link ? `<a class="pvc-link" href="${esc(cfg.maps_link)}" target="_blank" rel="noopener" title="Abre el mapa hasta la barbería">${IC.pin} Cómo llegar</a>` : ""}</div></li>
          <li><i>03</i><div><b>Siéntate y relájate</b><span>Tu bebida de cortesía te espera. Pagas en la barbería al terminar.</span></div></li>
        </ol>
        <div class="pvc-acc">
          <button class="cl-btn oro" data-go="mis-citas" title="Abre tu cuenta: tus citas, tu tarjeta de sellos y tu membresía">Ver mi cuenta</button>
          ${wa ? `<a class="cl-btn linea" href="${wa}" target="_blank" rel="noopener" title="Abre WhatsApp con el mensaje de tu cita ya escrito">${IC.wa} Avisar por WhatsApp</a>` : ""}
        </div>
        <p class="cl-nota">¿Cambio de planes? Mueve o cancela tu cita desde «Mi cuenta» hasta ${horasCambio()} horas antes.</p>
      </aside>
    </div>
  </div>`;
  const cp = app.querySelector(".pvc-copiar");
  if(cp) cp.addEventListener("click", ()=>{
    const t = cp.dataset.copiar, ok = ()=>{ cp.classList.add("ok"); cp.querySelector("span").textContent = "Copiado"; setTimeout(()=>{ cp.classList.remove("ok"); cp.querySelector("span").textContent = "Copiar"; }, 1800); };
    if(navigator.clipboard) navigator.clipboard.writeText(t).then(ok, ()=> toast(t)); else toast(t);
  });
};

function pvBarbFoto(nombre){ const b = (S.barberos || []).find(x=> x.nombre === nombre); return b && b.foto_url ? b.foto_url : ""; }
let pvRelojT = 0;
function pvRelojes(){
  const els = $$(".pvm-reloj[data-hasta]");
  if(!els.length){ clearInterval(pvRelojT); pvRelojT = 0; return; }
  els.forEach(el=>{
    let ms = Math.max(0, new Date(el.dataset.hasta) - new Date());
    const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, sg = Math.floor(ms / 1000) % 60;
    const v = d ? [[d, d === 1 ? "día" : "días"], [h, "h"], [m, "min"]] : [[h, "h"], [m, "min"], [sg, "seg"]];
    el.innerHTML = v.map(([n, t])=> `<span><b>${String(n).padStart(2, "0")}</b><small>${t}</small></span>`).join("");
  });
}
function pvAnillo(n, meta){
  const r = 54, L = 2 * Math.PI * r, seg = L / meta, gap = meta > 14 ? 2 : 4;
  return `<svg class="pvm-anillo" viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="pvmOro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="pvm-st1"/><stop offset=".5" class="pvm-st2"/><stop offset="1" class="pvm-st3"/></linearGradient></defs>${Array.from({length:meta}, (_, i)=> `<circle cx="64" cy="64" r="${r}" class="${i < n ? "on" : ""}" style="--i:${i};stroke-dasharray:${(seg - gap).toFixed(2)} ${(L - seg + gap).toFixed(2)};stroke-dashoffset:${(-i * seg).toFixed(2)}"/>`).join("")}</svg>`;
}
renderMisCitas = function(app){
  pvRestablecerLink();
  const l0 = leerLocal();
  if(l0.telefono && l0.sesion && l0.sesion === soloDigitos(l0.telefono) && !S.omitirAuto && !S.misCitasRefrescando){
    S.misCitasRefrescando = true;
    if(!S.cliente) app.innerHTML = `<div class="cl-pag pv-cuenta"><div class="pvm-cargando"><p class="cl-mini">Mi cuenta</p><h1 class="cl-h2">Un <em>momento…</em></h1></div></div>`;
    buscarCliente(l0.telefono, true).finally(()=>{ S.misCitasRefrescando = false; S.omitirAuto = true; if(S.route === "mis-citas") renderMisCitas($("#app")); });
    if(!S.cliente) return;
  }
  if(!S.cliente){
    app.innerHTML = `<div class="cl-pag pv-cuenta pvl-pag">
      <div class="pvl">
        <div class="pvl-foto"><img src="${FOTOS.salon}" alt="">
          <div class="pvl-foto-in">
            <p class="pvl-kick">Club Prestige</p>
            <p class="pvl-cita">Todo lo tuyo, <em>en un solo lugar</em></p>
            <ul>
              <li><span class="pvl-ic">${IC.cal}</span><span><b>Tus citas</b>Confírmalas, muévelas o cancélalas</span></li>
              <li><span class="pvl-ic">${IC.star}</span><span><b>Tu tarjeta de sellos</b>Cada visita suma para tu premio</span></li>
              <li><span class="pvl-ic">${IC.gift}</span><span><b>Tu membresía</b>Cuántas visitas te quedan este mes</span></li>
            </ul>
          </div>
        </div>
        <div class="pvl-form">
          <img class="pvl-logo" src="${LOGO}" alt="Prestige Barbershop" width="96" height="96">
          <p class="pvl-kick">Mi cuenta</p>
          <h1 class="pvl-h">Bienvenido <em>de vuelta</em></h1>
          <p class="pvl-lead" id="mcLead">Entra con el WhatsApp con el que reservaste. Si ya creaste una contraseña, escríbela también.</p>
          <label class="pvl-lbl" for="mcTel">Tu WhatsApp</label>
          <div class="pvl-campo"><span>${IC.wa}+502</span><input id="mcTel" type="tel" inputmode="tel" autocomplete="username" placeholder="5555 1234" value="${esc(l0.telefono || "")}"></div>
          <div id="mcClaves">
            <label class="pvl-lbl" for="mcClave">Contraseña o código <span>si tienes</span></label>
            <div class="pvl-campo"><span>${IC.lock}</span><input id="mcClave" type="password" autocomplete="current-password" placeholder="Déjalo vacío si aún no tienes"><button type="button" class="pvl-ver" data-ver="mcClave" aria-label="Mostrar contraseña" title="Muestra u oculta la contraseña">${IC.eye}</button></div>
          </div>
          <p class="pvl-err" id="mcErr" role="alert" hidden></p>
          <button type="button" class="pvl-btn" id="mcGo" title="Entra a tu cuenta (Enter)">Entrar a mi cuenta ${IC.arrowR}</button>
          <p class="pvl-olv"><button type="button" class="cl-link" id="mcOlv" title="Le escribe a la barbería por WhatsApp para que te ayude con tu contraseña">¿Olvidaste tu contraseña?</button></p>
          <div class="pvl-demo"><span><b>Demo</b>5555 1234 · contraseña demo1234</span><button type="button" id="mcDemo" title="Escribe el número y la contraseña de prueba por ti">Llenar demo</button></div>
          <p class="pvl-alt">¿Primera vez? <button type="button" class="cl-link" data-reservar title="Abre la reserva para escoger servicio, barbero y hora">Reserva tu primera cita</button></p>
        </div>
      </div>
    </div>`;
    pvLoginClave(app);
    return;
  }
  const cl = S.cliente, hoy = isoDate(new Date()), cfg = S.config;
  const grupos = agruparCitas(S.citasCliente);
  const prox = grupos.filter(g=> g.estado === "confirmada" && g.fecha >= hoy).sort((a,b)=> (a.fecha + a.hora_inicio).localeCompare(b.fecha + b.hora_inicio));
  const hechas = grupos.filter(g=> g.estado === "completada").sort((a,b)=> b.fecha.localeCompare(a.fecha));
  const m = S.membresiaCliente, meta = Number(cfg.puntos_para_premio) || 10, pts = Number(cl.puntos_actuales) || 0;
  const enCiclo = pts >= meta ? meta : pts % meta, premios = Math.floor(pts / meta), faltan = meta - enCiclo;
  const hr = new Date().getHours(), saludo = hr < 12 ? "Buenos días" : hr < 19 ? "Buenas tardes" : "Buenas noches";
  const nivel = m ? "Círculo Prestige" : hechas.length >= 10 ? "Cliente frecuente" : "Cliente Prestige";
  const nb = g=> (S.citasCliente.find(x=> x.visita_id === g.key && x.barberos) || {}).barberos;
  const totalG = g=> g.items.reduce((t, it)=> t + (Number(it.precio) || 0), 0);
  const p0 = prox[0];
  const cuenta = {};
  [...hechas, ...prox].forEach(g=>{ const b = nb(g); if(b && b.nombre) cuenta[b.nombre] = (cuenta[b.nombre] || 0) + (g.estado === "completada" ? 1 : 0); });
  const favN = Object.keys(cuenta).sort((x, y)=> cuenta[y] - cuenta[x])[0];
  const favB = favN ? (S.barberos || []).find(x=> x.nombre === favN) : null, favC = favN ? cuenta[favN] : 0;
  const boleto = g=>{
    const d = parseIso(g.fecha), pc = puedeCambiar(g), b = nb(g), foto = b ? pvBarbFoto(b.nombre) : "", t = totalG(g);
    const dur = Math.max(0, pvMin(g.hora_fin) - pvMin(g.hora_inicio)), cod = pvCodigo({citaId:g.key});
    return `<article class="pvm-boleto${g.confirmo ? " ok" : ""}" aria-label="Cita del ${esc(fmtFechaLarga(g.fecha))}">
      <div class="pvm-b-talon">
        <small>${esc(mayus(DIAS[d.getDay()]))}</small><b>${String(d.getDate()).padStart(2, "0")}</b><span>${esc(MESES[d.getMonth()].slice(0, 3).toUpperCase())}</span>
        <button type="button" class="pvm-b-cod" data-mcqr="${g.key}" title="Muestra el código QR de tu cita para enseñarlo en recepción">${IC.qr}<span>${cod}</span></button>
      </div>
      <div class="pvm-b-cuerpo">
        <div class="pvm-b-fila">
          <span class="pvm-b-falta"><i aria-hidden="true"></i>${esc(pvFalta(g))}</span>
          <span class="pvm-estado ${g.confirmo ? "ok" : ""}">${g.confirmo ? IC.check + " Confirmada" : "Falta confirmar"}</span>
        </div>
        <div class="pvm-b-medio">
          <div class="pvm-b-hora"><b>${h12b(g.hora_inicio)}</b><span>a ${h12(g.hora_fin)}${dur ? `<br>${dur} min` : ""}</span></div>
          <div class="pvm-reloj" data-hasta="${g.fecha}T${hhmm(g.hora_inicio)}:00" aria-label="Tiempo que falta para tu cita"></div>
        </div>
        <h3 class="pvm-b-srv">${esc(nombresGrupo(g))}</h3>
        <div class="pvm-b-pie">
          <div class="pvm-b-barb">${foto ? `<img src="${esc(foto)}" alt="">` : `<span class="pvm-b-ini">${IC.scissors}</span>`}<div><small>Tu barbero</small><b>${b ? esc(b.nombre) : "El primero libre"}</b></div></div>
          ${t > 0 ? `<div class="pvm-b-total"><small>Total</small><b>${money(t)}</b></div>` : ""}
        </div>
        <div class="pvm-b-acc">
          ${g.confirmo ? "" : `<button class="cl-btn oro" data-mcconf="${g.key}" title="Le avisa a la barbería que sí vienes">${IC.check} Confirmar asistencia</button>`}
          ${pc ? `<button class="cl-btn linea chico" data-mcmov="${g.key}" title="Abre los horarios libres para mover esta cita">Cambiar hora</button><button class="cl-link rojo" data-mccan="${g.key}" title="Pregunta antes de cancelar y deja el espacio libre">Cancelar</button>` : `<p class="pvm-aviso">${IC.clock} Faltan menos de ${horasCambio()} h: para cambiarla escríbenos por WhatsApp.</p>`}
        </div>
      </div>
    </article>`;
  };
  const wa = waLink(cfg.whatsapp, `Hola, soy ${cl.nombre}. Quiero consultar sobre mi cita.`);
  const extras = [
    cfg.referidos_activo && cl.codigo_referido ? `<article class="pvm-lujo">
      <span class="pvm-l-ic">${IC.gift}</span>
      <h3 class="pvm-l-t">Invita a un amigo</h3>
      <p class="pvm-l-s">Pásale tu código. Cuando venga, los dos ganan.</p>
      <div class="pvm-codigo"><b>${esc(cl.codigo_referido)}</b><button class="pvm-copiar" id="mcCopy" title="Copia tu código para mandarlo por WhatsApp">${IC.copy}<span>Copiar</span></button></div>
    </article>` : "",
    cl.tiene_cumple ? "" : `<article class="pvm-lujo">
      <span class="pvm-l-ic">${IC.cal}</span>
      <h3 class="pvm-l-t">Tu cumpleaños <small>opcional</small></h3>
      <p class="pvm-l-s">Ese mes te tenemos un detalle de la casa.</p>
      <div class="cl-cumple">${selectCumple("mcCumD","mcCumM")}<button class="pvm-copiar" id="mcCumOk" title="Guarda tu día y mes de cumpleaños">${IC.check}<span>Guardar</span></button></div>
    </article>`,
  ].filter(Boolean).join("");
  app.innerHTML = `<div class="cl-pag cl-cuenta pv-cuenta">
    <div class="cl-pag-top"><button class="cl-volver" data-go="inicio" title="Regresa a la página de inicio">${IC.arrowL}<span>Inicio</span></button></div>

    <header class="pvm-hero">
      <img class="pvm-h-foto" src="${FOTOS.sillas}" alt="" aria-hidden="true">
      <span class="pvm-h-marco" aria-hidden="true"></span>
      <div class="pvm-h-top"><img src="${LOGO}" alt="Prestige Barbershop"><span class="pvm-nivel">${IC.star}<span>${nivel}</span></span></div>
      <div class="pvm-h-txt">
        <p class="pvm-h-saludo">${saludo}</p>
        <h1 class="pvm-nombre"><span>${esc(primerNombre(cl.nombre))}</span><em>${p0 ? "tu silla te espera" : hechas.length ? "qué gusto verte" : "bienvenido a la casa"}</em></h1>
        <p class="pvm-h-sub">${p0 ? `${IC.clock}<span>Próxima cita: <b>${esc(pvFalta(p0))}</b></span>` : hechas.length ? `${IC.scissors}<span>Tu último corte fue el ${esc(fmtFecha(hechas[0].fecha))}</span>` : `${IC.scissors}<span>Tu primera silla te espera</span>`}</p>
      </div>
      ${cfg.fidelidad_activa ? `<div class="pvm-h-sellos" title="Cada corte suma un sello. Al llegar a ${meta} te ganas: ${esc(cfg.premio_texto || "tu premio")}">
        <div class="pvm-anillo-caja">${pvAnillo(enCiclo, meta)}<div class="pvm-an-txt"><b data-cuenta="${enCiclo}">${enCiclo}</b><span>de ${meta} sellos</span></div></div>
        <p class="pvm-an-pie"><span class="pvm-an-m">${enCiclo} de ${meta} sellos</span>${enCiclo >= meta ? "¡Tienes un premio listo!" : `Faltan <b>${faltan}</b> para tu premio`}</p>
      </div>` : ""}
      <dl class="pvm-h-cifras">
        <div><dt>Visitas</dt><dd data-cuenta="${hechas.length}">${hechas.length}</dd></div>
        <div><dt>Citas próximas</dt><dd data-cuenta="${prox.length}">${prox.length}</dd></div>
        <div><dt>Premios</dt><dd data-cuenta="${premios}">${premios}</dd></div>
        <div><dt>Membresía</dt><dd class="pvm-txt">${m ? esc(m.plan.nombre) : "Sin plan"}</dd></div>
      </dl>
    </header>

    <nav class="pvm-rapidos" aria-label="Accesos rápidos">
      <button type="button" data-reservar title="Abre la reserva para escoger servicio, barbero y hora"><span class="pvm-r-ic">${IC.plus}</span><span class="pvm-r-t"><b>Reservar</b><small>${prox.length ? "Otra silla" : "Tu próxima silla"}</small></span></button>
      ${hechas.length ? `<button type="button" id="mcRepetir2" title="Abre la reserva con tu último servicio y barbero ya escogidos"><span class="pvm-r-ic">${IC.scissors}</span><span class="pvm-r-t"><b>Repetir</b><small>${esc(nombresGrupo(hechas[0]))}</small></span></button>` : ""}
      ${cfg.maps_link ? `<a href="${esc(cfg.maps_link)}" target="_blank" rel="noopener" title="Abre el mapa hasta la barbería"><span class="pvm-r-ic">${IC.pin}</span><span class="pvm-r-t"><b>Cómo llegar</b><small>NovaPlaza, 2.º nivel</small></span></a>` : ""}
      ${wa ? `<a href="${wa}" target="_blank" rel="noopener" title="Abre WhatsApp con la barbería"><span class="pvm-r-ic">${IC.wa}</span><span class="pvm-r-t"><b>WhatsApp</b><small>Te respondemos rápido</small></span></a>` : ""}
    </nav>

    <div class="pvm-grid">
      <div class="pvm-main">
        <section class="pvm-sec">
          <h2 class="pvm-h">Próximas citas</h2>
          ${prox.length ? prox.map(boleto).join("") : `<div class="pvm-vacio">
            <span class="pvm-l-ic">${IC.scissors}</span>
            <p class="pvm-v-t">No tienes citas próximas</p>
            <p class="pvm-v-s">Escoge tu barbero y la hora que te quede. Toma menos de un minuto.</p>
            <button class="cl-btn oro" data-reservar title="Abre la reserva para escoger servicio, barbero y hora">Reservar mi silla</button>
          </div>`}
        </section>

        ${hechas.length ? `<section class="pvm-sec">
          <h2 class="pvm-h">Tus visitas</h2>
          <ol class="pvm-hist" id="mcHist">${hechas.map((g, i)=>{ const b = nb(g), t = totalG(g), f = parseIso(g.fecha), anio = f.getFullYear() !== new Date().getFullYear() ? " " + f.getFullYear() : ""; return `<li class="${i >= 4 ? "pvm-h-mas" : ""}" style="--i:${Math.max(0, i - 4)}"><span class="pvm-hd"><b>${f.getDate()}</b><small>${MESES[f.getMonth()].slice(0, 3)}${anio}</small></span><div class="pvm-hb"><b>${esc(nombresGrupo(g))}</b>${b ? `<span>${b.foto_url ? `<img src="${esc(b.foto_url)}" alt="" width="20" height="20">` : ""}con ${esc(b.nombre)}</span>` : ""}</div>${t > 0 ? `<em>${money(t)}</em>` : ""}</li>`; }).join("")}</ol>
          ${hechas.length > 4 ? `<button type="button" class="pvm-vermas" id="mcVerMas" aria-expanded="false" aria-controls="mcHist" title="Muestra todas tus visitas anteriores"><span>Ver ${hechas.length - 4} ${hechas.length - 4 === 1 ? "visita" : "visitas"} más</span>${IC.chevR}</button>` : ""}
          <button class="cl-btn linea chico" id="mcRepetir" title="Abre la reserva con tu último servicio y barbero ya escogidos">Repetir mi último servicio</button>
        </section>` : ""}

        ${extras ? `<section class="pvm-sec">
          <h2 class="pvm-h">Beneficios</h2>
          <div class="pvm-extras">${extras}</div>
        </section>` : ""}
      </div>

      <aside class="pvm-lado">
        ${favB ? `<section class="pvm-sec">
          <h2 class="pvm-h">Tu barbero</h2>
          <article class="pvm-barbero">
            ${favB.foto_url ? `<div class="pvm-bb-foto"><img src="${esc(favB.foto_url)}" alt="${esc(favB.nombre)}"></div>` : ""}
            <div class="pvm-bb-txt">
              <small>De tu confianza</small>
              <b>${esc(favB.nombre)}</b>
              <span>${favC ? `${favC} ${favC === 1 ? "corte" : "cortes"} contigo` : "Tu próxima cita es con él"}</span>
              <button class="cl-btn linea chico" data-mcbarb="${esc(favB.nombre)}" title="Abre la reserva con ${esc(favB.nombre)} ya escogido">Reservar con ${esc(primerNombre(favB.nombre))}</button>
            </div>
          </article>
        </section>` : ""}
        ${m ? pvMemSeccion(m, cl) : ""}

        ${cfg.fidelidad_activa ? `<section class="pvm-sec">
          <h2 class="pvm-h">Tu tarjeta</h2>
          ${tarjetaSellos(cl, pts, meta)}
        </section>` : ""}
      </aside>
    </div>

    <p class="cl-pie-links"><button class="cl-link" id="mcOtro" title="Sale de esta cuenta para entrar con otro WhatsApp">Entrar con otro número</button>${DIAMANTE}<button class="cl-link" id="mcOlvidar" title="Borra tu número de este dispositivo">Olvidar este dispositivo</button>${DIAMANTE}<button class="cl-link" id="mcCambiarClave" title="${cl.tiene_clave ? "Ve o cambia tu contraseña" : "Crea una contraseña para tu cuenta"}">${cl.tiene_clave ? "Mi contraseña" : "Crear contraseña"}</button></p>
  </div>`;

  const grupo = k=> grupos.find(g=> g.key === k);
  app.onclick = async e=>{
    const cf = e.target.closest("[data-mcconf]");
    if(cf){
      cf.disabled = true;
      const key = cf.dataset.mcconf, y = scrollY;
      const res = await pvConfirmarFrente(cf.closest(".pvm-boleto"), sb.rpc("cita_accion", {p_telefono:cl.telefono, p_visita:key, p_accion:"confirmar"}), async ()=>{
        S.omitirAuto = true;
        await buscarCliente(cl.telefono, true);
        window.scrollTo({top:y, behavior:"instant"});
        const q = document.querySelector(`[data-mcqr="${CSS.escape(key)}"]`);
        return q && q.closest(".pvm-boleto");
      });
      const data = res && res.data;
      if(data && data.ok) toast("Gracias, te esperamos"); else toast(mensajeReserva((data || {}).error));
      return;
    }
    const qr = e.target.closest("[data-mcqr]");
    if(qr){
      const g = grupo(qr.dataset.mcqr), cod = pvCodigo({citaId:g.key});
      return openSheet(`<div class="pvm-qr-sh"><p class="cl-mini">Muéstralo en recepción</p><h3>${cod}</h3><div class="pvm-qr-img"><img src="${qrUrl(urlBase() + "#mis-citas?cita=" + cod, 320)}" alt="Código QR de tu cita ${cod}"></div><p class="sub">${esc(nombresGrupo(g))} · ${esc(fmtFechaLarga(g.fecha))} a las ${h12(g.hora_inicio)}</p></div><div class="sh-actions"><button class="pill pill-white" id="qrOk" title="Cierra el código">Listo</button></div>`, sh=> $("#qrOk", sh).onclick = closeSheet);
    }
    const fb = e.target.closest("[data-mcbarb]");
    if(fb){
      S.booking = nuevaReserva();
      S.booking.barbero = (S.barberos || []).find(x=> x.nombre === fb.dataset.mcbarb) || null;
      S.wizardStep = 1; S.lastStep = 0; return go("agendar");
    }
    const mv = e.target.closest("[data-mcmov]");
    if(mv) return hojaReprogramar(grupo(mv.dataset.mcmov), cl, ()=> buscarCliente(cl.telefono, true));
    const cn = e.target.closest("[data-mccan]");
    if(cn){
      const g = grupo(cn.dataset.mccan);
      openSheet(`<h3>¿Cancelar tu cita?</h3><p class="sub">${esc(nombresGrupo(g))}, ${fmtFechaLarga(g.fecha)} a las ${h12(g.hora_inicio)}. El espacio queda libre para otro cliente.</p>
        <div class="sh-actions"><button class="pill pill-ghost" id="cnNo" title="Cierra sin cancelar">Mejor no</button><button class="pill pill-white" id="cnSi" title="Cancela la cita y libera el espacio">Sí, cancelar</button></div>`, sh=>{
        $("#cnNo", sh).onclick = closeSheet;
        $("#cnSi", sh).onclick = async ()=>{ const {data} = await sb.rpc("cita_accion", {p_telefono:cl.telefono, p_visita:g.key, p_accion:"cancelar"}); closeSheet(); toast(data && data.ok ? "Cita cancelada" : mensajeReserva((data || {}).error)); S.citasAt = 0; buscarCliente(cl.telefono, true); };
      });
    }
  };
  const repetir = ()=>{
    const u = hechas[0];
    S.booking = nuevaReserva();
    S.booking.items = u.items.map(it=>{ const s = S.servicios.find(x=> x.id === it.servicio_id); return s ? {clave:uid(), servicio:s, etiqueta:""} : null; }).filter(Boolean);
    const b0 = nb(u); if(b0) S.booking.barbero = (S.barberos || []).find(x=> x.nombre === b0.nombre) || null;
    S.wizardStep = 2; S.lastStep = 0; go("agendar");
  };  [$("#mcRepetir"), $("#mcRepetir2")].forEach(x=>{ if(x) x.onclick = repetir; });
  const vm = $("#mcVerMas");
  if(vm) vm.onclick = ()=>{
    const h = $("#mcHist"), n = h.querySelectorAll(".pvm-h-mas").length, ab = !h.classList.contains("todo");
    h.classList.toggle("todo", ab); vm.setAttribute("aria-expanded", ab); vm.classList.toggle("ab", ab);
    vm.querySelector("span").textContent = ab ? "Ver menos" : `Ver ${n} ${n === 1 ? "visita" : "visitas"} más`;
    vm.title = ab ? "Muestra solo tus 4 visitas más recientes" : "Muestra todas tus visitas anteriores";
    if(!ab) h.scrollIntoView({block:"nearest", behavior:"smooth"});
  };
  clearInterval(pvRelojT); pvRelojes(); if($(".pvm-reloj")) pvRelojT = setInterval(pvRelojes, 1000);

  const cp = $("#mcCopy"); if(cp) cp.onclick = ()=> navigator.clipboard && navigator.clipboard.writeText(cl.codigo_referido).then(()=> toast("Código copiado"));
  const cumOk = $("#mcCumOk"); if(cumOk) cumOk.onclick = async ()=>{
    const cu = leerCumple("mcCumD","mcCumM"); if(!cu.ok) return toast(cu.msg); if(!cu.d) return toast("Elige el día y el mes");
    const {data} = await sb.rpc("guardar_cumple", {p_telefono:cl.telefono, p_dia:cu.d, p_mes:cu.m});
    toast(data ? "Guardado. ¡Gracias!" : "No se pudo guardar"); guardarLocal({cumple:true}); buscarCliente(cl.telefono, true);
  };
  $("#mcOtro").onclick = ()=>{ guardarLocal({sesion:""}); S.cliente = null; S.omitirAuto = true; renderMisCitas(app); };
  const cc = $("#mcCambiarClave"); if(cc) cc.onclick = ()=> pvMiClave(cl);
  pvAvisoClave(app, cl);
  app.querySelectorAll("[data-cuenta]").forEach(pvContar);
  $("#mcOlvidar").onclick = ()=>{ try{ localStorage.removeItem("prestige_cliente"); }catch(err){} S.cliente = null; S.citasCliente = []; S.omitirAuto = true; toast("Listo, este dispositivo ya no te recuerda"); renderMisCitas(app); };
};

function pvTemaColor(){
  const m = document.querySelector('meta[name="theme-color"]');
  if(m) m.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#0A0A0A");
}
function pvTemaTransicion(){
  const b = document.getElementById("temaBtn"); if(!b || b.dataset.pv) return;
  b.dataset.pv = "1";
  const orig = b.onclick;
  b.onclick = e=>{
    if(!orig) return;
    if(!document.startViewTransition || REDUCED){ orig.call(b, e); pvTemaColor(); return; }
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(()=>{ orig.call(b, e); pvTemaColor(); });
    vt.ready.then(()=> document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`]}, {duration:700, easing:"cubic-bezier(.23,1,.32,1)", pseudoElement:"::view-transition-new(root)"})).catch(()=>{});
  };
}

let pvRutaAnt = null;
function pvLogoLento(){
  const ant = pvRutaAnt; pvRutaAnt = S.route;
  if(S.route === "inicio" && ant && ant !== "inicio" && !REDUCED){ const h = document.documentElement; h.classList.add("pv-logo-lento"); clearTimeout(pvLogoLento.t); pvLogoLento.t = setTimeout(()=> h.classList.remove("pv-logo-lento"), 1900); }
}
function pvRuta(){
  const app = $("#app"); if(!app || REDUCED) return;
  app.classList.remove("pv-ruta"); void app.offsetWidth; app.classList.add("pv-ruta");
}
let pvPieIO = null;
function pvPie(){
  const p = $(".lx-pie"); if(!p) return;
  if(REDUCED || !("IntersectionObserver" in window)){ p.classList.add("pv-ver"); return; }
  if(p.classList.contains("pv-ver")) return;
  p.classList.add("pv-anim");
  if(pvPieIO) pvPieIO.disconnect();
  pvPieIO = new IntersectionObserver(en=>{ if(en.some(x=> x.isIntersecting)){ p.classList.add("pv-ver"); pvPieIO.disconnect(); } }, {threshold:.2});
  pvPieIO.observe(p);
}

function pvSplash(){
  if(!pvConIntro) return;
  const raiz = document.documentElement, d = document.createElement("div"), HD = "img/logo-vec.svg";
  d.id = "pvSplash"; d.setAttribute("aria-hidden", "true");
  d.innerHTML = `<div class="pvs-fondo"></div><div class="pvs-marca"><img class="pvs-base pvs-arriba" src="${HD}" alt=""><img class="pvs-abajo" src="${HD}" alt=""><span class="pvs-linea"></span><span class="pvs-brillo" style="-webkit-mask-image:url(${HD});mask-image:url(${HD})"></span></div>`;
  document.body.appendChild(d);
  raiz.classList.remove("pv-tapa");
  const marca = d.querySelector(".pvs-marca"), base = d.querySelector(".pvs-base");
  let visto = false, hecho = false;
  const mostrar = ()=>{ if(visto) return; visto = true; requestAnimationFrame(()=>{
    d.classList.add("visible");
    const anims = d.getAnimations ? d.getAnimations({subtree:true}) : [];
    if(anims.length) Promise.all(anims.map(x=> x.finished)).then(()=> setTimeout(salir, 100), ()=>{});
    else setTimeout(salir, 1000);
  }); };
  if(base.complete && base.naturalWidth) mostrar(); else{ base.addEventListener("load", mostrar); base.addEventListener("error", mostrar); }
  setTimeout(mostrar, 1500);
  const fin = ()=>{ raiz.classList.remove("pv-logo-viaja"); d.remove(); };
  const salir = ()=>{
    if(hecho) return; hecho = true;
    if(d.getAnimations) d.getAnimations({subtree:true}).forEach(x=>{ try{ x.finish(); }catch(e){} });
    d.classList.add("fuera");
    setTimeout(()=> raiz.classList.remove("pv-intro"), 120);
    const meta = document.querySelector("#brandHome .lg-o"), b = meta && meta.getBoundingClientRect();
    if(!marca.animate){ setTimeout(fin, 900); return; }
    if(!b || !b.width || b.bottom < 4 || b.top > innerHeight){
      const sale = marca.animate([{opacity:1, transform:"none"}, {opacity:0, transform:"scale(1.06)"}], {duration:520, easing:"cubic-bezier(.23,1,.32,1)", fill:"forwards"});
      sale.onfinish = fin; setTimeout(fin, 1200); return;
    }
    const a = marca.getBoundingClientRect(), w0 = marca.offsetWidth || a.width;
    const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2, k = b.width / w0;
    const cx = x0 + (x1 - x0) * .15, cy = y0 - (y0 - y1) * .08, cuadros = [];
    for(let i = 0; i <= 32; i++){
      const t = i / 32, e = t * t * t * (t * (t * 6 - 15) + 10), u = 1 - e, f = 1 - Math.pow(1 - t, 3);
      const x = u * u * x0 + 2 * u * e * cx + e * e * x1, y = u * u * y0 + 2 * u * e * cy + e * e * y1, s = 1 + (k - 1) * (e * .55 + f * .45);
      cuadros.push({transform:`translate(${(x - x0).toFixed(2)}px, ${(y - y0).toFixed(2)}px) scale(${s.toFixed(4)})`});
    }
    const vuelo = marca.animate(cuadros, {duration:720, easing:"linear", fill:"forwards"});
    vuelo.onfinish = fin;
    setTimeout(fin, 1600);
  };
  d.addEventListener("click", salir);
  setTimeout(salir, 4000);
}

function pvPaleta(){
  if(document.getElementById("pvPaleta")) return;
  const raiz = document.documentElement, w = document.createElement("div");
  w.id = "pvPaleta";
  const actual = ()=> raiz.dataset.paleta || "oro";
  w.innerHTML = `<button type="button" class="pp-btn" aria-expanded="false" aria-controls="ppPanel" aria-label="Colores de la página" title="Cambiar los colores de la página"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4.5 4H15a2 2 0 0 0-1.6 3.2l.3.4A1.5 1.5 0 0 1 12.5 22Z"/><circle cx="7.5" cy="10.5" r="1.2"/><circle cx="11" cy="6.8" r="1.2"/><circle cx="15.5" cy="7.5" r="1.2"/><circle cx="17.3" cy="11.6" r="1.2"/></svg></button><div class="pp-panel" id="ppPanel" role="dialog" aria-label="Colores de la página" hidden><h2>Colores</h2><p>20 combinaciones; cada una se ve en claro y en oscuro.</p><div class="pp-lista">${PV_PALETAS.map((x,i)=>`${i === 0 || PV_PALETAS[i-1].g !== x.g ? `<span class="pp-grupo">${x.g === "p" ? "Pastel" : "Clásicos"}</span>` : ""}<button type="button" class="pp-op" data-paleta="${x.k}" aria-pressed="${x.k === actual()}" title="Usar ${x.n}"><span class="pp-mu" style="--f:${x.f};--a:${x.a}" aria-hidden="true"></span><span>${x.n}</span></button>`).join("")}</div></div>`;
  document.body.appendChild(w);
  const btn = w.querySelector(".pp-btn"), panel = w.querySelector(".pp-panel");
  const abrir = si=>{ panel.hidden = !si; btn.setAttribute("aria-expanded", String(si)); if(si){ const o = panel.querySelector('[aria-pressed="true"]'); if(o) o.focus({preventScroll:true}); } };
  btn.addEventListener("click", ()=> abrir(panel.hidden));
  document.addEventListener("keydown", e=>{ if(e.key === "Escape" && !panel.hidden){ abrir(false); btn.focus({preventScroll:true}); } });
  document.addEventListener("pointerdown", e=>{ if(!panel.hidden && !w.contains(e.target)) abrir(false); });
  panel.addEventListener("click", e=>{
    const o = e.target.closest(".pp-op"); if(!o) return;
    const k = o.dataset.paleta;
    const aplicar = ()=>{ if(k === "oro") delete raiz.dataset.paleta; else raiz.dataset.paleta = k; pvTemaColor(); };
    try{ localStorage.setItem("prestige_paleta2", k); }catch(err){}
    panel.querySelectorAll(".pp-op").forEach(x=> x.setAttribute("aria-pressed", String(x === o)));
    if(document.startViewTransition && !REDUCED) document.startViewTransition(aplicar); else aplicar();
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  pvSplash();
  pvPaleta();
  if(typeof render === "function"){
    const base = render;
    render = function(){ pvLogoLento(); const out = base.apply(this, arguments); pvRuta(); pvPie(); pvEscenasLista(); return out; };
  }
  pvTemaTransicion(); pvTemaColor();
  setTimeout(()=>{ pvTemaTransicion(); pvPie(); }, 400);
});

pasoBar = function(st, total){
  const N = ["Servicio", "Barbero y hora", "Tus datos"];
  return `<ol class="pvp" aria-label="Paso ${st} de ${total}">${Array.from({length:total}, (_, i)=>{ const c = i + 1 < st ? "hecho" : i + 1 === st ? "ahora" : ""; return `<li class="${c}"${i + 1 === st ? ' aria-current="step"' : ""}><span class="pvp-n">${i + 1 < st ? IC.check : i + 1}</span><span class="pvp-t">${N[i] || ""}</span></li>`; }).join("")}</ol>`;
};
function pvBarberos(app){
  const box = app.querySelector(".cl-barberos"); if(!box) return;
  box.classList.add("pvb");
  const ok = `<span class="pvb-ok" aria-hidden="true">${IC.check}</span>`;
  box.querySelectorAll(".cl-bb").forEach(bt=>{
    const x = (S.barberos || []).find(y=> String(y.id) === bt.dataset.wbarb2);
    if(!x){
      bt.classList.add("pvb-any");
      bt.title = "Te agenda con el primer barbero que esté libre";
      bt.innerHTML = `<span class="pvb-tag">Más horarios</span><span class="pvb-caras" aria-hidden="true">${(S.barberos || []).slice(0, 3).map(y=> y.foto_url ? `<img src="${esc(y.foto_url)}" alt="" decoding="async">` : `<i>${esc((y.nombre || "?")[0])}</i>`).join("")}</span><span class="pvb-tx"><b>Cualquiera</b><small>El primero libre</small></span>${ok}`;
    } else {
      bt.title = `Agenda con ${x.nombre} y ve solo sus horarios`;
      bt.innerHTML = `${x.foto_url ? `<img class="pvb-foto" src="${esc(x.foto_url)}" alt="" decoding="async">` : `<span class="pvb-foto pvb-ini">${esc((x.nombre || "?")[0])}</span>`}<span class="pvb-tx"><b>${esc(x.nombre)}</b><small>${esc(x.titulo || "")}</small></span>${ok}`;
    }
  });
}
function pvTarjeta(o){
  const {nombre, premios, en, meta, codigo, qr} = o;
  return `<div class="tarjeta-pr pvt${o.muestra ? " muestra" : ""}" aria-label="${o.muestra ? "Tarjeta de sellos de muestra" : `Tarjeta de sellos: ${en} de ${meta}`}">
    <div class="pvt-top"><img class="pvt-logo" src="${LOGO}" alt="Prestige Barbershop"><div class="pvt-tipo"><small>Tarjeta de sellos</small><b>Club Prestige</b></div></div>
    <div class="pvt-cuenta"><b>${en}</b><span>de ${meta}<small>${en === 1 ? "sello" : "sellos"}</small></span><em>${en >= meta ? "Premio listo" : `Faltan ${meta - en}`}</em></div>
    <ol class="pvt-sellos">${Array.from({length:meta}, (_, i)=>{ const on = i < en, ult = i === meta - 1; return `<li class="${on ? "on" : ""}${ult ? " premio" : ""}" style="--i:${i}">${ult ? IC.gift : on ? IC.scissors : `<span>${i + 1}</span>`}</li>`; }).join("")}</ol>
    <div class="pvt-pie">
      <dl><div><dt>Nombre</dt><dd>${esc(nombre)}</dd></div><div><dt>Premios</dt><dd>${premios}</dd></div>${codigo ? `<div><dt>Código</dt><dd>${esc(codigo)}</dd></div>` : ""}</dl>
      ${qr ? `<button type="button" class="pvt-qr" data-qrg="${esc(o.qrg || qr)}" data-qrn="${esc(nombre)}" data-qrc="${esc(codigo || "")}" title="Agranda el código para mostrarlo en caja"><img src="${qr}" alt="Código QR de tu tarjeta" loading="lazy"><small>Toca para agrandar</small></button>` : ""}
    </div>
  </div>`;
}
tarjetaSellos = function(cl, pts, meta){
  const premios = Math.floor(pts / meta), en = pts >= meta ? meta : pts % meta;
  const link = urlBase() + "#mis-citas", cod = cl.codigo_referido || "";
  return `${pvTarjeta({nombre: primerNombre(cl.nombre), premios, en, meta, codigo: cod, qr: qrUrl(link + "?c=" + encodeURIComponent(cod || cl.telefono || ""), 240), qrg: qrUrl(link + "?c=" + encodeURIComponent(cod || cl.telefono || ""), 640)})}
  <p class="tp-txt">${pts >= meta ? `¡Tienes un premio! ${esc(S.config.premio_texto || "")}. Pídelo en tu próxima visita.` : `Te faltan ${meta - en} ${meta - en === 1 ? "sello" : "sellos"}. ${esc(S.config.premio_texto || "Tu premio te espera")}.`}</p>
  <div class="tp-wallet"><button type="button" class="cl-btn chico linea" data-guardar title="Explica cómo dejar tu tarjeta en la pantalla de inicio del celular">${IC.phoneI} Guardar en mi celular</button></div>`;
};
tarjetaMuestra = function(){ return pvTarjeta({nombre: "Tu nombre", premios: 0, en: 7, meta: 10, muestra: true}); };

function pvConfirmado(bo){
  const e = bo.querySelector(".pvm-estado");
  if(e){ e.classList.add("ok", "pvm-pop"); e.innerHTML = IC.check + " Confirmada"; }
  const b = bo.querySelector("[data-mcconf]");
  if(b){ b.classList.add("pvm-hecho"); b.innerHTML = IC.check + " Confirmada"; b.title = "Tu asistencia ya está confirmada"; }
}
const PV_TIJERA = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="pvf-hoja a"><circle cx="6" cy="6" r="3"/><path d="M8.1 8.1L20 20"/></g><g class="pvf-hoja b"><circle cx="6" cy="18" r="3"/><path d="M8.1 15.9L20 4"/></g></svg>`;
async function pvCorteFrente(cl){
  const EO = "cubic-bezier(.23,1,.32,1)", EIO = "cubic-bezier(.65,0,.35,1)", espera = ms=> new Promise(x=> setTimeout(x, ms));
  const talon = cl.querySelector(".pvm-b-talon"), cuerpo = cl.querySelector(".pvm-b-cuerpo");
  const h = matchMedia("(max-width:560px)").matches;
  const c = document.createElement("span"); c.className = "pvf-corte" + (h ? " h" : "");
  c.innerHTML = `<i class="pvf-guia"></i><i class="pvf-luz"></i><b>${PV_TIJERA}</b>`;
  const largo = h ? cl.offsetWidth : cl.offsetHeight;
  if(talon){ if(h) c.style.top = `${talon.offsetHeight - 1}px`; else c.style.left = `${talon.offsetWidth - 1}px`; }
  cl.appendChild(c);
  const tij = c.querySelector("b"), luz = c.querySelector(".pvf-luz"), guia = c.querySelector(".pvf-guia");
  const ha = c.querySelector(".pvf-hoja.a"), hb = c.querySelector(".pvf-hoja.b");
  const eje = (v)=> h ? `translate3d(${v}px,0,0)` : `translate3d(0,${v}px,0) rotate(90deg)`;
  guia.animate([{opacity:0}, {opacity:1}], {duration:200, easing:EO, fill:"forwards"});
  await tij.animate([{transform:eje(-26) + " scale(.9)", opacity:0}, {transform:eje(-4) + " scale(1)", opacity:1}], {duration:260, easing:EO, fill:"forwards"}).finished.catch(()=>{});
  const dur = Math.max(680, Math.min(980, largo * 2.55)), golpes = Math.max(4, Math.round(dur / 210));
  const abre = [{transform:"rotate(0deg)"}, {transform:"rotate(-14deg)"}, {transform:"rotate(0deg)"}], cierra = [{transform:"rotate(0deg)"}, {transform:"rotate(14deg)"}, {transform:"rotate(0deg)"}];
  ha.animate(abre, {duration:dur / golpes, iterations:golpes, easing:"cubic-bezier(.45,0,.55,1)"});
  hb.animate(cierra, {duration:dur / golpes, iterations:golpes, easing:"cubic-bezier(.45,0,.55,1)"});
  luz.animate([{transform:h ? "scaleX(0)" : "scaleY(0)"}, {transform:"none"}], {duration:dur, easing:EIO, fill:"forwards"});
  if(talon) talon.animate([{transform:"none"}, {transform:h ? "translate3d(0,-1.5px,0)" : "translate3d(-1.5px,0,0)"}, {transform:"none"}], {duration:dur, easing:EIO});
  await tij.animate([{transform:eje(-4)}, {transform:eje(largo - 10)}], {duration:dur, easing:EIO, fill:"forwards"}).finished.catch(()=>{});
  tij.animate([{transform:eje(largo - 10), opacity:1}, {transform:eje(largo + 22) + " scale(.92)", opacity:0}], {duration:240, easing:EO, fill:"forwards"});
  cl.classList.add("ok");
  if(talon){
    const fin = getComputedStyle(talon).transform;
    talon.animate([{transform:"none"}, {transform:h ? "translate3d(0,-11px,0) rotate(-1.2deg)" : "translate3d(-11px,0,0) rotate(-1.4deg)", offset:.55}, {transform:fin}], {duration:540, easing:EO});
  }
  if(cuerpo) cuerpo.animate([{transform:"none"}, {transform:h ? "translate3d(0,2px,0)" : "translate3d(2px,0,0)", offset:.4}, {transform:"none"}], {duration:420, easing:EO});
  luz.animate([{opacity:1}, {opacity:0}], {duration:320, delay:90, easing:EO, fill:"forwards"});
  guia.animate([{opacity:1}, {opacity:0}], {duration:220, easing:EO, fill:"forwards"});
  await espera(270);
  const s = document.createElement("span"); s.className = "pvf-sello";
  s.innerHTML = `${IC.check}<b>Confirmada</b><small>Prestige</small>`;
  (cuerpo || cl).appendChild(s);
  pvConfirmado(cl);
  const giro = h ? -9 : -11;
  s.animate([{opacity:0, transform:`rotate(${giro - 6}deg) scale(1.45)`, filter:"blur(3px)"}, {opacity:1, transform:`rotate(${giro}deg) scale(.97)`, filter:"blur(0)", offset:.7}, {opacity:1, transform:`rotate(${giro}deg) scale(1)`, filter:"blur(0)"}], {duration:340, easing:EO, fill:"forwards"});
  await espera(220);
  if(cuerpo) cuerpo.animate([{transform:"none"}, {transform:"translate3d(0,1.5px,0) scale(.995)", offset:.35}, {transform:"none"}], {duration:240, easing:EO});
  const onda = document.createElement("i"); onda.className = "pvf-onda"; s.appendChild(onda);
  onda.animate([{opacity:.55, transform:"scale(1)"}, {opacity:0, transform:"scale(1.6)"}], {duration:520, easing:EO, fill:"forwards"});
  await espera(620);
  c.remove();
}
async function pvConfirmarFrente(bo, trabajo, recargar){
  const llega = nb=>{ if(nb){ nb.style.visibility = ""; nb.classList.add("pvm-llega"); } };
  if(!bo || REDUCED || !bo.animate){ const [res] = await Promise.all([trabajo, pvCortar(bo)]); llega(await recargar()); return res; }
  const EO = "cubic-bezier(.23,1,.32,1)", EIO = "cubic-bezier(.65,0,.35,1)", espera = ms=> new Promise(x=> setTimeout(x, ms));
  const r = bo.getBoundingClientRect();
  const capa = document.createElement("div"); capa.className = "pvm-frente"; capa.setAttribute("aria-hidden", "true");
  const fondo = document.createElement("div"); fondo.className = "pvm-frente-f"; capa.appendChild(fondo);
  const foco = document.createElement("div"); foco.className = "pvm-frente-luz"; capa.appendChild(foco);
  const cl = bo.cloneNode(true); cl.classList.add("pvm-clon"); cl.querySelectorAll("[id]").forEach(x=> x.removeAttribute("id"));
  cl.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px`;
  capa.appendChild(cl); document.body.appendChild(capa);
  bo.style.visibility = "hidden";
  const k = Math.min(1.04, (innerWidth - 32) / r.width, (innerHeight - 48) / r.height);
  const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
  const tf = (x, y, s, g = 0)=> `perspective(1400px) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotateX(${g.toFixed(2)}deg) scale(${s.toFixed(4)})`;
  const centro = tf(dx, dy, k), S0 = "drop-shadow(0 2px 4px rgba(0,0,0,.2))", S1 = "drop-shadow(0 22px 26px rgba(0,0,0,.4))", S2 = "drop-shadow(0 44px 54px rgba(0,0,0,.5))";
  fondo.animate([{opacity:0}, {opacity:1}], {duration:460, easing:EO, fill:"forwards"});
  foco.animate([{opacity:0, transform:"scale(.85)"}, {opacity:1, transform:"scale(1)"}], {duration:820, delay:200, easing:EO, fill:"forwards"});
  const viaje = [];
  for(let i = 0; i <= 30; i++){
    const t = i / 30, e = t < .2 ? 0 : (u=> u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)((t - .2) / .8);
    const alza = t < .2 ? 1 - Math.pow(1 - t / .2, 3) : 1;
    const s = 1 + .025 * alza * (1 - e) + (k - 1) * e, g = 5 * Math.sin(Math.PI * e);
    viaje.push({transform:tf(dx * e, dy * e - 8 * alza * (1 - e), s, g), filter:t < .2 ? S1 : S2});
  }
  viaje[0].filter = S0;
  await cl.animate(viaje, {duration:790, easing:"linear", fill:"forwards"}).finished.catch(()=>{});
  await espera(100);
  const [res] = await Promise.all([trabajo, pvCorteFrente(cl)]);
  let nb = null;
  try{ nb = await recargar(); }catch(e){ console.error(e); }
  const b2 = nb && nb.getBoundingClientRect();
  const sello = cl.querySelector(".pvf-sello");
  if(b2 && b2.width && b2.bottom > 0 && b2.top < innerHeight){
    nb.style.visibility = "hidden";
    const ks = b2.width / r.width, tx = b2.left + b2.width / 2 - (r.left + r.width / 2), ty = b2.top + b2.height / 2 - (r.top + r.height / 2);
    const talon = cl.querySelector(".pvm-b-talon");
    if(sello) sello.animate([{opacity:1}, {opacity:0}], {duration:270, easing:EO, fill:"forwards"});
    cl.classList.add("pvm-junta");
    if(talon) talon.animate([{transform:getComputedStyle(talon).transform}, {transform:"none"}], {duration:420, delay:40, easing:EIO, fill:"forwards"});
    foco.animate([{opacity:1}, {opacity:0}], {duration:320, easing:EO, fill:"forwards"});
    fondo.animate([{opacity:1}, {opacity:0}], {duration:640, delay:180, easing:EO, fill:"forwards"});
    const vuelta = [];
    for(let i = 0; i <= 30; i++){
      const t = i / 30, e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      vuelta.push({transform:tf(dx + (tx - dx) * e, dy + (ty - dy) * e - 10 * Math.sin(Math.PI * e), k + (ks - k) * e, -4 * Math.sin(Math.PI * e)), filter:t > .85 ? S0 : S2});
    }
    await espera(160);
    await cl.animate(vuelta, {duration:700, easing:"linear", fill:"forwards"}).finished.catch(()=>{});
    llega(nb);
    await cl.animate([{opacity:1}, {opacity:0}], {duration:150, easing:EO, fill:"forwards"}).finished.catch(()=>{});
  }else{
    llega(nb);
    foco.animate([{opacity:1}, {opacity:0}], {duration:320, easing:EO, fill:"forwards"});
    fondo.animate([{opacity:1}, {opacity:0}], {duration:450, delay:60, easing:EO, fill:"forwards"});
    await cl.animate([{transform:centro, opacity:1}, {transform:tf(dx, dy - 12, k * .97), opacity:0}], {duration:360, easing:EO, fill:"forwards"}).finished.catch(()=>{});
  }
  capa.remove();
  return res;
}
function pvCortar(bo){
  if(!bo) return Promise.resolve();
  if(REDUCED){ bo.classList.add("ok"); pvConfirmado(bo); return new Promise(r=> setTimeout(r, 400)); }
  const c = document.createElement("span"); c.className = "pvm-corte"; c.setAttribute("aria-hidden", "true");
  c.innerHTML = `<i></i><b>${IC.scissors}</b>`;
  const t = bo.querySelector(".pvm-b-talon"), h = matchMedia("(max-width:560px)").matches;
  if(t){ if(h){ c.style.top = `${t.offsetHeight - 1}px`; c.style.setProperty("--d", `${bo.offsetWidth}px`); } else { c.style.left = `${t.offsetWidth - 1}px`; c.style.setProperty("--d", `${bo.offsetHeight}px`); } }
  bo.appendChild(c);
  void bo.offsetWidth;
  bo.classList.add("cortando");
  return new Promise(r=> setTimeout(()=>{
    bo.classList.add("ok", "cortado");
    pvConfirmado(bo);
    setTimeout(()=>{ document.documentElement.classList.add("pvm-quieto"); setTimeout(()=> document.documentElement.classList.remove("pvm-quieto"), 1200); r(); }, 820);
  }, 600));
}
const PV_NAV = ["hoy", "agenda", "clientes", "espera", "finanzas"];
const PV_ICN = {hoy:"home", agenda:"cal", clientes:"users", espera:"clock", finanzas:"chart"};
const PV_OA = {Recordar:"Manda el recordatorio por WhatsApp", Listo:"Marca la cita como terminada y suma su sello", "Confirmó":"Marca que el cliente confirmó que viene", Mover:"Cambia el día o la hora de la cita", Nombre:"Corrige el nombre del cliente", "No vino":"Marca que el cliente no llegó", Cancelar:"Cancela la cita"};
function pvPanelInstalar(){
  pvSuave();
  pvPanelEstructura();
  const pvMarcarBase = marcarNav;
  marcarNav = function(){
    const nav = document.getElementById("admTabs");
    if(nav && !nav.classList.contains("pvn")){
      nav.classList.add("pvn");
      nav.setAttribute("aria-label", "Secciones del panel");
      nav.innerHTML = `${PV_NAV.map(k=>{ const t = TABS.find(x=> x[0] === k); return t ? `<button type="button" data-tab="${k}" title="Abre ${t[1]}">${IC[PV_ICN[k]]}<span>${t[1]}</span></button>` : ""; }).join("")}<button type="button" class="pvn-mas" data-pvmas title="Muestra las demás secciones del panel">${IC.grid}<span>Más</span><i aria-hidden="true">${IC.chevR}</i></button>`;
      nav.addEventListener("click", e=>{ if(e.target.closest("[data-pvmas]")) hojaMas(); });
    }
    pvMarcarBase.apply(this, arguments);
    pvSbArmar(); pvSbMarcar();
    if(nav){
      const k = S.adminTab, m = nav.querySelector(".pvn-mas"), fuera = !PV_NAV.includes(k);
      if(m){ m.classList.toggle("on", fuera); m.querySelector("span").textContent = fuera ? (TABS.find(x=> x[0] === k) || ["", "Más"])[1] : "Más"; }
    }
  };
  const pvOrdBase = ordHtml;
  ordHtml = function(g, i, opt={}){
    let h = pvOrdBase.apply(this, arguments);
    h = h.replace(/<div class="ord-time"><b>[^<]*<\/b><span>[^<]*<\/span><\/div>/, `<div class="ord-time"><b>${h12n(g.hora_inicio)}</b><small>${h12s(g.hora_inicio)}</small><span>a ${h12n(g.hora_fin)}</span></div>`);
    h = h.replace(/class="oa([^"]*)"([^>]*)>(<svg[\s\S]*?<\/svg>)<span>([^<]*)<\/span>/g, (m, c, r, svg, t)=>{ const tt = PV_OA[t] || (t.startsWith("Fotos") ? "Ve las fotos de referencia" : t); return `class="oa${c}"${r} title="${tt}" aria-label="${t}">${svg}<span>${t}</span>`; });
    return h;
  };
  const pvHoyBase = tabHoy;
  tabHoy = async function(box){
    await pvHoyBase.apply(this, arguments);
    box.classList.add("pvhoy");
    const dc = box.querySelector(".day-card"), al = box.querySelector(".alerts"), nx = box.querySelector(".next-card"), filtro = box.querySelector("#barbF");
    if(filtro && dc){ filtro.classList.add("pvhoy-fil"); box.insertBefore(filtro, dc); }
    if(nx && dc) dc.after(nx);
    if(al){
      const sec = document.createElement("section"); sec.className = "pvhoy-at";
      sec.innerHTML = `<header class="grp-hd"><h3>Para atender</h3></header>`;
      al.querySelectorAll(".alert-pill").forEach(b=>{ b.insertAdjacentHTML("beforeend", `<i class="pvhoy-ir" aria-hidden="true">${IC.chevR}</i>`); b.title = "Abre esto para atenderlo"; });
      al.before(sec); sec.appendChild(al);
      if(nx || dc) (nx || dc).after(sec);
    }
    const qh = [...box.querySelectorAll("h3.side-h")].find(x=> /Accesos/.test(x.textContent)), q = box.querySelector(".quick");
    if(qh && q){
      const sec = document.createElement("section"); sec.className = "pvhoy-q";
      sec.innerHTML = `<header class="grp-hd"><h3>Accesos rápidos</h3></header>`;
      qh.remove(); q.before(sec); sec.appendChild(q);
      const T = {qkCita:"Agenda una cita a mano", qkVenta:"Registra la venta de un producto", qkGasto:"Anota un gasto del negocio", qkBloq:"Cierra un día o unas horas", qkServ:"Crea un servicio nuevo", qkQr:"Muestra el QR para que agenden solos", qkHist:"Crea la imagen de espacios libres para historias", qkMemb:"Abre las membresías"};
      q.querySelectorAll("button").forEach(b=>{ const s = b.querySelector("svg"); if(s && !s.parentElement.classList.contains("pvq-i")){ const w = document.createElement("span"); w.className = "pvq-i"; s.before(w); w.appendChild(s); } if(T[b.id]) b.title = T[b.id]; });
    }
    const cum = [...box.querySelectorAll("section.grp")].find(x=> /cumpleaños/i.test(x.textContent));
    const at = box.querySelector(".pvhoy-at"), qs = box.querySelector(".pvhoy-q");
    if(qs){ const ref = at || nx || dc; if(ref) ref.after(qs); }
    if(cum && qs) qs.after(cum);
  };
  const pvAgendaBase = tabAgenda;
  tabAgenda = async function(box){
    await pvAgendaBase.apply(this, arguments);
    box.classList.add("pvag");
    const st = box.querySelector("#agStrip"), nav = box.querySelector(".ag-nav");
    if(nav && st) st.before(nav);
    if(nav){
      const acc = document.createElement("div"); acc.className = "pvag-acc";
      const inp = nav.querySelector("#agDate"), rec = nav.querySelector("#agRec"), nue = nav.querySelector("#agNew");
      if(inp){
        const cal = document.createElement("label"); cal.className = "pvag-cal"; cal.title = "Elige cualquier fecha del calendario";
        cal.innerHTML = `${IC.cal}<span>Ir a fecha</span>`;
        inp.before(cal); cal.appendChild(inp);
        cal.addEventListener("click", e=>{ if(e.target === inp) return; e.preventDefault(); try{ inp.showPicker(); }catch(_){ inp.focus(); inp.click(); } });
        acc.appendChild(cal);
      }
      if(rec){ rec.title = "Manda recordatorio a las citas de este día"; acc.appendChild(rec); }
      if(nue){ nue.title = "Agenda una cita a mano"; acc.appendChild(nue); }
      nav.appendChild(acc);
      const p = nav.querySelector("#agPrev"), n = nav.querySelector("#agNext"), d = nav.querySelector(".ag-day");
      if(p) p.title = "Día anterior"; if(n) n.title = "Día siguiente";
      if(p && n && d){ const w = document.createElement("div"); w.className = "pvag-dia"; p.before(w); w.append(p, d, n); }
    }
    if(st){
      const f = parseIso(S.agFecha), lun = new Date(f.getFullYear(), f.getMonth(), f.getDate() - ((f.getDay() + 6) % 7)), hoy = isoDate(new Date());
      st.className = "pvag-sem";
      st.innerHTML = Array.from({length:7}, (_, i)=>{ const d = new Date(lun.getFullYear(), lun.getMonth(), lun.getDate() + i), iso = isoDate(d); return `<button type="button" class="${iso === S.agFecha ? "on" : ""}${iso === hoy ? " hoy" : ""}" data-agd="${iso}" aria-pressed="${iso === S.agFecha}" title="Ver las citas del ${fmtFechaLarga(iso)}"><span>${DIAS_C[d.getDay()]}</span><b>${d.getDate()}</b>${iso === hoy ? "<i>Hoy</i>" : ""}</button>`; }).join("");
      const sem = document.createElement("div"); sem.className = "pvag-semw";
      st.before(sem);
      sem.innerHTML = `<button type="button" class="circ" data-pvsem="-7" aria-label="Semana anterior" title="Semana anterior">${IC.chevL}</button>`;
      sem.appendChild(st);
      sem.insertAdjacentHTML("beforeend", `<button type="button" class="circ" data-pvsem="7" aria-label="Semana siguiente" title="Semana siguiente">${IC.chevR}</button>`);
      sem.addEventListener("click", e=>{ const b = e.target.closest("[data-pvsem]"); if(!b) return; const d = parseIso(S.agFecha); d.setDate(d.getDate() + Number(b.dataset.pvsem)); S.agFecha = isoDate(d); pintarTab(); });
    }
  };
}
document.addEventListener("DOMContentLoaded", pvPanelInstalar);
function hojaServicioEspacio(iso, bid, h){
  const b = barberoDe(bid);
  const caben = S.servicios.filter(s=> s.categoria !== "Extras" && calcularSlots(iso, s.duracion_minutos, null, bid).some(x=> x.hora === h && !x.ocupado));
  const dia = nombreDia(iso).replace(/^./, c=> c.toUpperCase());
  const nom = b ? b.nombre : "el equipo";
  const foto = b && b.foto_url ? `<img src="${esc(b.foto_url)}" alt="" width="58" height="58">` : `<span>${esc(nom[0].toUpperCase())}</span>`;
  const filas = caben.map((s, i)=> `<button type="button" class="pve-fila" data-espserv="${s.id}" data-pve="${i}" aria-describedby="pveD${i}" title="Elegir ${esc(s.nombre)} y seguir con tus datos"><i>${String(i + 1).padStart(2, "0")}</i><span class="pve-nm"><b>${esc(s.nombre)}</b><small>${IC.clock}${durTxt(s.duracion_minutos)} · termina ${h12(addMin(h, s.duracion_minutos))}</small><span class="pve-dw" id="pveD${i}"><span><span class="pve-desc">${esc(s.descripcion || "Pregúntale a tu barbero qué incluye este servicio.")}</span></span></span></span><em>${precioHtml(s)}</em><span class="pve-ir">${IC.arrowR}</span></button>`).join("");
  openSheet(`<div class="pve">
    <div class="pve-cab"><span class="pve-foto">${foto}</span><div><small class="pve-kick">Tu espacio</small><h3>${esc(dia)} <span>${h12b(h)}</span></h3><p>con <b>${esc(nom)}</b>${b && b.titulo ? ` · ${esc(b.titulo)}` : ""}</p></div></div>
    <p class="pve-pide">¿Qué te vas a hacer?</p>
    ${caben.length ? `<p class="pve-ayuda"><span class="pve-fino">Pasa el puntero sobre un servicio para ver qué incluye</span><span class="pve-toque">Mantén presionado un servicio para ver qué incluye</span></p><div class="pve-lista">${filas}</div>` : `<div class="empty-note">Ese espacio ya no alcanza. Elige otra hora.</div>`}
  </div>`, sh=>{
    const lista = $(".pve-lista", sh);
    let activo = -1, timer = 0, sostenido = false, x0 = 0, y0 = 0;
    const ver = i=>{
      if(!lista || i === activo) return; activo = i;
      sh.querySelectorAll(".pve-fila").forEach(f=> f.classList.toggle("ver", f.dataset.pve === String(i)));
    };
    if(lista){
      lista.addEventListener("pointerover", e=>{ if(e.pointerType !== "mouse") return; const f = e.target.closest(".pve-fila"); if(f) ver(Number(f.dataset.pve)); });
      lista.addEventListener("pointerleave", e=>{ if(e.pointerType === "mouse") ver(-1); });
      lista.addEventListener("focusin", e=>{ const f = e.target.closest(".pve-fila"); if(f && f.matches(":focus-visible")) ver(Number(f.dataset.pve)); });
      lista.addEventListener("focusout", e=>{ if(!e.relatedTarget || !lista.contains(e.relatedTarget)) ver(-1); });
      lista.addEventListener("pointerdown", e=>{
        if(e.pointerType === "mouse") return;
        const f = e.target.closest(".pve-fila"); if(!f) return;
        x0 = e.clientX; y0 = e.clientY; sostenido = false; clearTimeout(timer);
        timer = setTimeout(()=>{ sostenido = true; ver(Number(f.dataset.pve)); if(navigator.vibrate) navigator.vibrate(8); }, 380);
      });
      lista.addEventListener("pointermove", e=>{ if(e.pointerType !== "mouse" && Math.hypot(e.clientX - x0, e.clientY - y0) > 10) clearTimeout(timer); });
      const soltar = e=>{ if(e.pointerType === "mouse") return; clearTimeout(timer); if(sostenido) ver(-1); };
      lista.addEventListener("pointerup", soltar);
      lista.addEventListener("pointercancel", soltar);
      lista.addEventListener("contextmenu", e=>{ if(e.target.closest(".pve-fila")) e.preventDefault(); });
    }
    sh.onclick = e=>{
      const x = e.target.closest("[data-espserv]"); if(!x) return;
      if(sostenido){ sostenido = false; return; }
      const s = S.servicios.find(v=> String(v.id) === x.dataset.espserv);
      S.booking = nuevaReserva(); S.booking.items = [{clave:uid(), servicio:s, etiqueta:""}]; S.booking.barbero = b; S.booking.fecha = iso; S.booking.hora = h; S.booking.sorprende = true;
      closeSheet(); S.wizardStep = pasosReserva().indexOf("datos") + 1; S.lastStep = 0; go("agendar");
    };
  });
}
function pvMembresia(p0){
  const planes = (S.planes || []).filter(x=> x.activo !== false);
  const l = leerLocal();
  const st = {plan:p0, paso:1, nombre:l.nombre || "", tel:l.telefono || "", barbero:0, codigo:""};
  const servDe = p=> (S.servicios || []).find(s=> s.id === p.servicio_id) || null;
  const ahorro = p=>{ const s = servDe(p); return s ? Number(s.precio) * Number(p.usos_mes) - Number(p.precio) : 0; };
  const incluye = p=> [`${p.usos_mes} × ${(servDe(p) || {}).nombre || "servicio"} al mes`, p.extra, "Reservas desde tu celular, sin filas"].filter(Boolean);
  const TIT = ["Elige tu membresía", "Tus datos", "Solicitud enviada"];
  const pasos = ()=> `<ol class="pvmb-pasos" aria-label="Paso ${st.paso} de 3">${["Plan", "Tus datos", "Listo"].map((t, i)=> `<li class="${i + 1 < st.paso ? "hecho" : i + 1 === st.paso ? "on" : ""}"><i>${i + 1 < st.paso ? IC.check : i + 1}</i><span>${t}</span></li>`).join("")}</ol>`;
  const paso1 = ()=>{
    const p = st.plan, a = ahorro(p);
    return `<div class="pvmb-seg" role="radiogroup" aria-label="Planes">${planes.map(x=> `<button type="button" role="radio" aria-checked="${x.id === p.id}" class="pvmb-sg ${x.id === p.id ? "on" : ""}" data-mbpl="${x.id}" title="Ver el plan ${esc(x.nombre)}"><b>${esc(x.nombre)}</b><small>${money(x.precio)}</small></button>`).join("")}</div>
      <div class="pvmb-card">
        <div class="pvmb-card-top"><img src="${LOGO}" alt="Prestige Barbershop" width="44" height="44"><span>Club Prestige</span></div>
        ${p.destacado ? `<i class="pvmb-card-tag">La más pedida</i>` : ""}
        <b class="pvmb-card-n">${esc(p.nombre)}</b>
        <div class="pvmb-card-pie"><div><small>Cada mes</small><strong>${money(p.precio)}</strong></div><div><small>Visitas</small><strong>${p.usos_mes} al mes</strong></div></div>
      </div>
      ${a > 0 ? `<div class="pvmb-ah"><span>Por separado pagarías <s>${money(Number(p.precio) + a)}</s></span><b>Ahorras ${money(a)} al mes</b></div>` : ""}
      <ul class="pvmb-ben">${incluye(p).map(t=> `<li>${IC.check}<span>${esc(t)}</span></li>`).join("")}</ul>
      <button type="button" class="pill pill-white pill-block" id="mbSig" title="Seguir con tus datos">Continuar ${IC.arrowR}</button>
      <p class="pvmb-nota">Se paga en la barbería el día que te la activan.</p>`;
  };
  const paso2 = ()=> `<div class="pvmb-res"><span><b>${esc(st.plan.nombre)}</b> · ${money(st.plan.precio)} al mes</span><button type="button" data-mbir="1" title="Volver a elegir el plan">Cambiar</button></div>
      <div class="field"><label for="mbNom">Nombre completo</label><input id="mbNom" autocomplete="name" value="${esc(st.nombre)}"><small class="pvmb-err" id="mbNomE" hidden>Escribe tu nombre.</small></div>
      <div class="field"><label for="mbTel">WhatsApp</label><input id="mbTel" type="tel" inputmode="tel" autocomplete="tel" placeholder="5555 1234" value="${esc(st.tel)}"><small id="mbTelN">Por aquí te confirmamos la activación.</small><small class="pvmb-err" id="mbTelE" hidden>Revisa el número: son 8 dígitos.</small></div>
      <div class="field"><label>Tu barbero de confianza <span class="pvmb-op">opcional</span></label><div class="pvmb-barbs">${[{id:0, nombre:"Cualquiera"}].concat(S.barberos || []).map(b=> `<button type="button" class="pvmb-bb ${st.barbero === b.id ? "on" : ""}" data-mbbb="${b.id}" aria-pressed="${st.barbero === b.id}" title="${b.id ? "Prefiero a " + esc(b.nombre) : "Me atiende quien esté libre"}">${b.foto_url ? `<img src="${esc(b.foto_url)}" alt="" width="28" height="28">` : `<span>${b.id ? esc(b.nombre[0]) : "★"}</span>`}${esc(b.nombre)}</button>`).join("")}</div></div>
      <div class="sh-actions"><button type="button" class="pill pill-ghost" data-mbir="1" title="Volver al plan">${IC.arrowL} Atrás</button><button type="button" class="pill pill-white" id="mbOk" title="Enviar la solicitud de membresía">Pedir mi membresía</button></div>`;
  const paso3 = ()=> `<div class="pvmb-ok"><span class="pvmb-sello">${IC.check}</span><p>Tu membresía <b>${esc(st.plan.nombre)}</b> quedó pedida, ${esc(primerNombre(st.nombre))}.</p><small>Código de solicitud <b>${st.codigo}</b></small></div>
      <ol class="pvmb-sigue">
        <li><i>01</i><div><b>Te escribimos por WhatsApp</b><span>Al ${esc(st.tel.replace(/(\d{4})(\d{4})$/, "$1 $2"))}, para confirmar tu plan.</span></div></li>
        <li><i>02</i><div><b>La activan en tu próxima visita</b><span>Pagas ${money(st.plan.precio)} en la barbería y empieza a contar el mes.</span></div></li>
        <li><i>03</i><div><b>Tus visitas, en «Mi cuenta»</b><span>Ahí ves cuántas te quedan y agendas en un minuto.</span></div></li>
      </ol>
      <div class="sh-actions"><button type="button" class="pill pill-ghost" id="mbCerrar" title="Cerrar esta ventana">Cerrar</button><button type="button" class="pill pill-white" id="mbAgendar" title="Ir a escoger día y hora">Agendar mi visita ${IC.arrowR}</button></div>`;
  const EO = "cubic-bezier(.23,1,.32,1)";
  const marcarPasos = sh=>{
    const ol = $(".pvmb-pasos", sh); if(!ol) return;
    ol.setAttribute("aria-label", `Paso ${st.paso} de 3`);
    [...ol.children].forEach((li, i)=>{
      const n = i + 1, era = li.classList.contains("hecho"), hecho = n < st.paso, on = n === st.paso;
      li.classList.toggle("hecho", hecho); li.classList.toggle("on", on);
      const ic = li.querySelector("i");
      if(hecho !== era){ ic.innerHTML = hecho ? IC.check : String(n); if(!REDUCED && ic.animate) ic.animate([{opacity:0, transform:"scale(.85)"}, {opacity:1, transform:"none"}], {duration:380, easing:EO, delay:hecho ? 140 : 0, fill:"backwards"}); }
    });
  };
  const entrar = (c, dir)=>{
    if(REDUCED || !c.animate) return;
    const els = [...c.children].flatMap(el=> el.matches("ol") ? [...el.children] : el.matches(".pvmb-ok") ? [...el.children] : [el]);
    els.forEach((el, i)=> el.animate([{opacity:0, transform:`translate3d(${dir * 14}px,6px,0)`}, {opacity:1, transform:"none"}], {duration:560, easing:EO, delay:40 + i * 45, fill:"backwards"}));
  };
  const pintar = (sh, dir = 1)=>{
    const c = $(".pvmb-cuerpo", sh), h = $(".pvmb h3", sh);
    const poner = ()=>{
      c.getAnimations().forEach(a=> a.cancel());
      h.textContent = TIT[st.paso - 1];
      c.innerHTML = st.paso === 1 ? paso1() : st.paso === 2 ? paso2() : paso3();
      sh.scrollTop = 0;
      if(dir === 0){ const cd = $(".pvmb-card", c); if(cd && !REDUCED && cd.animate) cd.animate([{opacity:.4, transform:"translate3d(0,8px,0) scale(.98)"}, {opacity:1, transform:"none"}], {duration:360, easing:EO}); return; }
      if(!REDUCED && h.animate) h.animate([{opacity:0, transform:"translate3d(0,6px,0)"}, {opacity:1, transform:"none"}], {duration:460, easing:EO});
      entrar(c, dir);
      if(st.paso === 3) pvmbFiesta(c);
    };
    if(dir !== 0) marcarPasos(sh);
    if(dir === 0 || REDUCED || !c.animate || !c.firstElementChild) return poner();
    h.animate([{opacity:1}, {opacity:0}], {duration:150, easing:EO, fill:"forwards"});
    c.animate([{opacity:1, transform:"none"}, {opacity:0, transform:`translate3d(${dir * -10}px,0,0)`}], {duration:180, easing:EO, fill:"forwards"}).finished.then(()=>{ h.getAnimations().forEach(a=> a.cancel()); poner(); }).catch(poner);
  };
  const leer = sh=>{ const n = $("#mbNom", sh), t = $("#mbTel", sh); if(n) st.nombre = n.value.trim(); if(t) st.tel = soloDigitos(t.value); };
  openSheet(`<div class="pvmb"><small class="pve-kick">Club Prestige · Membresía</small><h3>${TIT[0]}</h3>${pasos()}<div class="pvmb-cuerpo">${paso1()}</div></div>`, sh=>{
    sh.classList.add("pvmb-sh");
    sh.addEventListener("click", async e=>{
      const pl = e.target.closest("[data-mbpl]");
      if(pl){ st.plan = planes.find(x=> String(x.id) === pl.dataset.mbpl) || st.plan; return pintar(sh, 0); }
      const bb = e.target.closest("[data-mbbb]");
      if(bb){ leer(sh); st.barbero = Number(bb.dataset.mbbb); sh.querySelectorAll("[data-mbbb]").forEach(x=>{ const on = x === bb; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); return; }
      if(e.target.closest("[data-mbir]")){ leer(sh); st.paso = 1; return pintar(sh, -1); }
      if(e.target.closest("#mbSig")){ st.paso = 2; pintar(sh, 1); const n = $("#mbNom", sh); if(n && !n.value && window.innerWidth > 720) setTimeout(()=> n.focus({preventScroll:true}), 420); return; }
      if(e.target.closest("#mbCerrar")) return closeSheet();
      if(e.target.closest("#mbAgendar")){ closeSheet(); S.booking = nuevaReserva(); if(st.barbero) S.booking.barbero = barberoDe(st.barbero); S.wizardStep = 1; S.lastStep = 0; return go("agendar"); }
      const ok = e.target.closest("#mbOk"); if(!ok) return;
      leer(sh);
      const malN = st.nombre.length < 2, malT = st.tel.length < 8;
      $("#mbNomE", sh).hidden = !malN; $("#mbTelE", sh).hidden = !malT; $("#mbTelN", sh).hidden = malT;
      $("#mbNom", sh).setAttribute("aria-invalid", malN); $("#mbTel", sh).setAttribute("aria-invalid", malT);
      if(malN || malT) return (malN ? $("#mbNom", sh) : $("#mbTel", sh)).focus();
      ok.disabled = true; ok.textContent = "Enviando…";
      try{
        let {data:cl} = await sb.from("clientes").select("*").eq("telefono", st.tel).maybeSingle();
        if(!cl){ const r = await sb.from("clientes").insert({nombre:st.nombre, telefono:st.tel, codigo_referido:genCodigo(st.nombre)}).select().single(); cl = r.data; }
        const r = await sb.from("membresias").insert({cliente_id:cl.id, plan_id:st.plan.id, desde:null, hasta:null, usados:0, activa:false, estado:"solicitada", barbero_id:st.barbero || null}).select().single();
        const id = r.data && r.data.id; st.codigo = "MB-" + (typeof id === "number" ? String(id).padStart(4, "0") : String(id || Date.now()).replace(/[^a-z0-9]/gi, "").slice(-5).toUpperCase());
        guardarLocal({nombre:st.nombre, telefono:st.tel});
        st.paso = 3; pintar(sh, 1);
      }catch(err){ console.error(err); ok.disabled = false; ok.textContent = "Pedir mi membresía"; toast("No se pudo enviar. Intenta de nuevo"); }
    });
  });
}
const PV_IC_REC = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17a8 8 0 0 1 16 0M12 9V6.5M10 6.5h4M2.5 20h19"/></svg>`;
const PV_GRUPOS = [
  ["Día a día", [["hoy", "Hoy", "home"], ["recepcion", "Recepción", "rec"], ["agenda", "Agenda", "cal"], ["espera", "Lista de espera", "clock"]]],
  ["Clientes", [["clientes", "Clientes", "users"], ["club", "Club Prestige", "gift"], ["resenas", "Reseñas", "star"]]],
  ["Negocio", [["finanzas", "Finanzas", "chart"], ["productos", "Productos", "box"], ["promos", "Promos", "gift"]]],
  ["Tu página", [["servicios", "Servicios", "scissors"], ["equipo", "Equipo", "user"], ["estilos", "Estilos", "image"], ["trabajos", "Antes y después", "image"], ["horario", "Horario", "clock"], ["pagina", "Página", "eye"]]],
  ["Sistema", [["ajustes", "Ajustes", "gear"]]]
];
function pvPanelEstructura(){
  if(!TABS.some(t=> t[0] === "recepcion")) TABS.splice(1, 0, ["recepcion", "Recepción"]);
  const im = TABS.findIndex(t=> t[0] === "membresias"); if(im >= 0) TABS[im] = ["club", "Club Prestige"];
  const nm = NAV_MAS.findIndex(t=> t[0] === "membresias"); if(nm >= 0) NAV_MAS[nm] = ["club", "Club Prestige", "gift"];
  if(!NAV_MAS.some(t=> t[0] === "recepcion")) NAV_MAS.unshift(["recepcion", "Recepción", "bell"]);
  const pvPintarBase = pintarTab;
  pintarTab = async function(){
    const pt = location.hash.match(/[?&]tab=([a-z]+)/);
    if(pt && pt[1] !== S.pvTabHash && TABS.some(t=> t[0] === pt[1])){ S.pvTabHash = pt[1]; S.adminTab = pt[1]; marcarNav(); }
    if(S.adminTab === "membresias") S.adminTab = "club";
    const box = $("#admBody");
    if(box && (S.adminTab === "recepcion" || S.adminTab === "club")){
      box.style.animation = "none"; void box.offsetWidth; box.style.animation = "";
      try{ await (S.adminTab === "recepcion" ? pvRecepcion : pvClub)(box); }catch(e){ console.error(e); box.innerHTML = `<div class="adm-empty">No se pudo cargar esta sección.</div>`; }
      pvSbMarcar();
      return;
    }
    return pvPintarBase.apply(this, arguments);
  };
}
function pvSbArmar(){
  const adm = $(".adm"), main = adm && $(".adm-main", adm);
  if(!main || $("#pvSb")) return;
  const n = document.createElement("nav");
  n.id = "pvSb"; n.className = "pvsb"; n.setAttribute("aria-label", "Todas las secciones del panel");
  n.innerHTML = PV_GRUPOS.map(([g, items])=> `<div class="pvsb-g"><p>${g}</p>${items.map(([k, l, ic])=> `<button type="button" data-tab="${k}" title="Abre ${l}"><span class="pvsb-i">${ic === "rec" ? PV_IC_REC : IC[ic]}</span><span class="pvsb-l">${l}</span><i class="pvsb-n" data-n="${k}" hidden></i></button>`).join("")}</div>`).join("")
    + `<div class="pvsb-g pvsb-pie"><button type="button" data-go="inicio" title="Ve la página como la ve el cliente"><span class="pvsb-i">${IC.eye}</span><span class="pvsb-l">Ver la página</span></button></div>`;
  main.before(n);
  n.addEventListener("click", e=>{ const b = e.target.closest("[data-tab]"); if(b) irTab(b.dataset.tab); });
  pvSbCuentas();
}
function pvSbMarcar(){
  if(S.adminTab === "membresias") S.adminTab = "club";
  $$("#pvSb [data-tab]").forEach(b=>{ const on = b.dataset.tab === S.adminTab; b.classList.toggle("on", on); if(on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
}
async function pvSbCuentas(){
  const hoy = isoDate(new Date());
  let e = 0, s = 0;
  try{ const r = await sb.from("waitlist").select("*", {count:"exact", head:true}).eq("estado", "esperando").gte("fecha_deseada", hoy); e = r.count || 0; }catch(_){}
  try{ const r = await sb.from("membresias").select("*").eq("estado", "solicitada"); s = (r.data || []).filter(m=> !m.activa).length; }catch(_){}
  [["espera", e], ["club", s]].forEach(([k, v])=>{ const i = document.querySelector(`#pvSb [data-n="${k}"]`); if(!i) return; i.hidden = !v; i.textContent = v > 9 ? "9+" : v; });
}
function pvHace(ts){
  if(!ts) return "";
  const d = Math.floor((Date.now() - new Date(ts).getTime()) / 864e5);
  return d <= 0 ? "pidió hoy" : d === 1 ? "pidió ayer" : `pidió hace ${d} días`;
}
async function pvRecepcion(box){
  const hoy = isoDate(new Date());
  const vivos = r=> agruparCitas(r).filter(g=> g.estado !== "cancelada");
  let dia = hoy, rows = await citasDelDia(hoy);
  if(!vivos(rows).length){
    for(let i = 1; i <= 10; i++){ const d = new Date(); d.setDate(d.getDate() + i); const iso = isoDate(d), r = await citasDelDia(iso); if(vivos(r).length){ dia = iso; rows = r; break; } }
  }
  let motivo = "";
  if(dia !== hoy){ try{ const {data} = await sb.from("bloqueos").select("*").eq("fecha", hoy); const b = (data || []).find(x=> x.todo_el_dia); if(b) motivo = b.motivo || ""; }catch(_){} }
  const grupos = vivos(rows).sort((a, b)=> a.hora_inicio.localeCompare(b.hora_inicio));
  const llego = g=> rows.some(c=> g.ids.includes(c.id) && c.llego_en);
  const col = {llegar:[], silla:[], listos:[], falta:[]};
  grupos.forEach(g=>{ if(g.estado === "completada") col.listos.push(g); else if(g.estado === "no_asistio") col.falta.push(g); else if(llego(g)) col.silla.push(g); else col.llegar.push(g); });
  const cobrado = col.listos.reduce((a, g)=> a + totalGrupo(g), 0);
  const esHoy = dia === hoy, ahora = ahoraHHMM();
  const tarjeta = (g, tipo)=>{
    const cl = g.cliente || {}, b = barberoDe(g.barbero_id), cod = pvCodigo({citaId:g.key}), t = totalGrupo(g);
    const tarde = tipo === "llegar" && esHoy && hhmm(g.hora_inicio) < ahora;
    const wa = cl.telefono ? `<a class="pvr-b" href="${waLink(cl.telefono, `Hola ${primerNombre(cl.nombre)}, te esperamos en Prestige Barbershop a las ${h12(g.hora_inicio)}.`)}" target="_blank" rel="noopener" title="Escríbele por WhatsApp" aria-label="WhatsApp">${IC.wa}</a>` : "";
    const acc = tipo === "llegar" ? `<button type="button" class="pvr-b ok" data-rec="llego" data-id="${g.key}" title="Marca que el cliente ya está en la barbería">${IC.check}<span>Llegó</span></button>${wa}<button type="button" class="pvr-b" data-rec="falta" data-id="${g.key}" title="Marca que el cliente no llegó">${IC.x}<span>No vino</span></button>`
      : tipo === "silla" ? `<button type="button" class="pvr-b ok" data-rec="listo" data-id="${g.key}" title="Termina la visita, suma su sello y arma el recibo">${IC.check}<span>Listo y cobrar</span></button>`
      : tipo === "listos" ? `<span class="pvr-est">${IC.check}Pagado</span>` : `<span class="pvr-est mal">No vino</span>`;
    return `<article class="pvr-c ${tipo}${tarde ? " tarde" : ""}" data-busca="${esc(((cl.nombre || "") + " " + soloDigitos(cl.telefono || "") + " " + cod).toLowerCase())}">
      <div class="pvr-h"><b>${h12n(g.hora_inicio)}</b><small>${h12s(g.hora_inicio)}</small></div>
      <div class="pvr-d"><b>${esc(cl.nombre || "Cliente")}${tarde ? `<em class="pvr-tarde">Va tarde</em>` : ""}</b><span>${esc(nombresGrupo(g))}</span><span class="pvr-m">${b ? `${b.foto_url ? `<img src="${esc(b.foto_url)}" alt="" width="18" height="18">` : ""}${esc(b.nombre)}` : "El primero libre"}<i></i><code>${cod}</code>${t ? `<i></i>${money(t)}` : ""}</span></div>
      <div class="pvr-acc">${acc}</div>
    </article>`;
  };
  const vacio = t=> `<p class="pvr-vacio">${t}</p>`;
  const barbs = (S.barberos || []).map(b=>{
    const en = col.silla.find(g=> g.barbero_id === b.id), sig = col.llegar.find(g=> g.barbero_id === b.id);
    const est = en ? `Con ${esc(primerNombre((en.cliente || {}).nombre))} hasta ${h12(en.hora_fin)}` : sig ? `Libre · sigue a las ${h12(sig.hora_inicio)}` : "Libre el resto del día";
    return `<div class="pvr-bb ${en ? "ocup" : ""}">${b.foto_url ? `<img src="${esc(b.foto_url)}" alt="" width="44" height="44">` : `<span class="pvc-av">${esc(iniciales(b.nombre))}</span>`}<div><b>${esc(b.nombre)}</b><span><i></i>${est}</span></div></div>`;
  }).join("");
  const kpi = (l, v, c = "")=> `<div class="pvr-k ${c}"><small>${l}</small><b>${v}</b></div>`;
  box.innerHTML = `<div class="pvr">
    ${dia !== hoy ? `<div class="pvr-aviso">${IC.cal}<p><b>Hoy no hay citas${motivo ? ` · ${esc(motivo)}` : ""}.</b> Te mostramos el ${esc(fmtFechaLarga(dia).toLowerCase())} para que veas cómo se trabaja en recepción.</p></div>` : ""}
    <header class="pvr-cab">
      <div><p class="pvr-kick">${esHoy ? "Hoy" : "Vista previa"} · ${esc(fmtFechaLarga(dia))}</p><p class="pvr-sub">Registra quién llega, quién está en la silla y cobra al terminar.</p></div>
      <div class="pvr-cab-acc"><label class="pvr-busca">${IC.search}<input id="pvrQ" type="search" autocomplete="off" placeholder="Código, nombre o teléfono" aria-label="Busca una cita por código, nombre o teléfono" title="Escribe y presiona Enter para registrar la llegada si hay una sola cita"></label><button type="button" class="pill pill-white pill-sm" id="pvrSin" title="Agenda a alguien que llegó sin cita">${IC.plus} Sin cita</button></div>
    </header>
    <div class="pvr-kpis">${kpi("Por llegar", col.llegar.length)}${kpi("En la silla", col.silla.length, "silla")}${kpi("Atendidos", col.listos.length)}${kpi("Cobrado", money(cobrado), "oro")}</div>
    ${barbs ? `<section class="pvr-barbs" aria-label="Cómo está cada barbero">${barbs}</section>` : ""}
    <div class="pvr-cols">
      <section class="pvr-col"><header><h3>Por llegar</h3><i>${col.llegar.length}</i></header>${col.llegar.map(g=> tarjeta(g, "llegar")).join("") || vacio("Ya llegaron todos.")}</section>
      <div class="pvr-col2">
        <section class="pvr-col"><header><h3>En la silla</h3><i>${col.silla.length}</i></header>${col.silla.map(g=> tarjeta(g, "silla")).join("") || vacio("Nadie en la silla ahora.")}</section>
        <section class="pvr-col"><header><h3>Atendidos</h3><i>${col.listos.length + col.falta.length}</i></header>${col.listos.map(g=> tarjeta(g, "listos")).join("")}${col.falta.map(g=> tarjeta(g, "falta")).join("") || (col.listos.length ? "" : vacio("Aquí aparecen al terminar."))}</section>
      </div>
    </div>
  </div>`;
  const root = $(".pvr", box), q = $("#pvrQ", root);
  q.addEventListener("input", ()=>{ const v = q.value.trim().toLowerCase(), d = soloDigitos(v); root.querySelectorAll(".pvr-c").forEach(c=> c.hidden = !!v && !c.dataset.busca.includes(d.length >= 3 && d.length === v.replace(/\s/g, "").length ? d : v)); });
  q.addEventListener("keydown", e=>{ if(e.key !== "Enter") return; const vis = [...root.querySelectorAll(".pvr-c.llegar:not([hidden])")]; if(vis.length === 1) vis[0].querySelector('[data-rec="llego"]').click(); });
  $("#pvrSin", root).onclick = ()=> hojaNuevaCita({fecha:dia});
  root.addEventListener("click", async e=>{
    const b = e.target.closest("[data-rec]"); if(!b) return;
    const g = grupos.find(x=> x.key === b.dataset.id); if(!g) return;
    b.disabled = true;
    if(b.dataset.rec === "llego"){ await sb.from("citas").update({llego_en:new Date().toISOString()}).in("id", g.ids); toast(`${primerNombre((g.cliente || {}).nombre) || "El cliente"} ya llegó`); return pvRecepcion(box); }
    if(b.dataset.rec === "falta"){ await sb.from("citas").update({estado:"no_asistio"}).in("id", g.ids); toast("Marcado: no vino"); return pvRecepcion(box); }
    if(b.dataset.rec === "listo"){
      await sb.from("citas").update({estado:"completada"}).in("id", g.ids);
      if(S.config.fidelidad_activa && g.cliente && g.cliente.id) await sb.from("clientes").update({puntos_actuales:(Number(g.cliente.puntos_actuales) || 0) + (Number(S.config.puntos_por_visita) || 1)}).eq("id", g.cliente.id);
      await recompensaReferido(g); await usarMembresia(g);
      S.citasAt = 0; S.churn = null;
      await pvRecepcion(box); pintarLateral(); hojaFinalizarVisita(g);
    }
  });
}
async function pvClub(box){
  const hoy = isoDate(new Date());
  const hace30 = new Date(); hace30.setDate(hace30.getDate() - 30);
  const [{data:planes}, {data:mems}, {data:cls}, {data:cits}] = await Promise.all([
    sb.from("membresia_planes").select("*").order("precio"),
    sb.from("membresias").select("*, clientes(id,nombre,telefono)").order("creado_en", {ascending:false}),
    sb.from("clientes").select("id,nombre,telefono,puntos_actuales"),
    sb.from("citas").select("cliente_id,fecha,estado").eq("estado", "completada").gte("fecha", isoDate(hace30))
  ]);
  const pls = (planes || []).slice().sort((a, b)=> Number(a.precio) - Number(b.precio));
  const plan = id=> pls.find(p=> p.id === id) || {};
  const NIV = ["Clásico", "Premium", "VIP"];
  const nivel = id=>{ const i = pls.findIndex(p=> p.id === id); return Math.max(0, Math.min(2, i)); };
  const sello = id=>{ const n = nivel(id); return `<span class="pvc-nv n${n}">${NIV[n]}</span>`; };
  const dias = iso=> Math.round((parseIso(iso) - parseIso(hoy)) / 864e5);
  const activas = (mems || []).filter(m=> m.activa && m.hasta >= hoy).sort((a, b)=> a.hasta.localeCompare(b.hasta));
  const pend = (mems || []).filter(m=> !m.activa && m.estado === "solicitada");
  const mensual = activas.reduce((a, m)=> a + (Number(plan(m.plan_id).precio) || 0), 0);
  const meta = Number(S.config.puntos_para_premio) || 10;
  const conPts = (cls || []).filter(c=> Number(c.puntos_actuales) > 0).sort((a, b)=> b.puntos_actuales - a.puntos_actuales);
  const premios = conPts.filter(c=> Number(c.puntos_actuales) >= meta).length;
  const pronto = activas.filter(m=> dias(m.hasta) <= 7).length;
  const vence = d=> d <= 0 ? "Hoy" : d === 1 ? "Mañana" : `En ${d} días`;
  const av = n=> `<span class="pvc-av">${esc(iniciales(n))}</span>`;
  const fCorta = iso=>{ const f = parseIso(iso); return `${f.getDate()} ${MESES[f.getMonth()].slice(0, 3)}`; };
  const cliPor = id=> (cls || []).find(c=> c.id === id) || {};
  const visitas = {};
  (cits || []).forEach(c=>{ if(!c.cliente_id) return; (visitas[c.cliente_id] = visitas[c.cliente_id] || new Set()).add(c.fecha); });
  const podio = Object.entries(visitas).map(([id, s])=> ({c:cliPor(isNaN(id) ? id : (cliPor(id).id ? id : Number(id))), n:s.size})).filter(x=> x.c.nombre).sort((a, b)=> b.n - a.n).slice(0, 3);
  const socioDe = id=> activas.find(m=> (m.clientes || {}).id === id);
  const ideas = [];
  activas.filter(m=> dias(m.hasta) <= 7).slice(0, 2).forEach(m=>{ const c = m.clientes || {}, p = plan(m.plan_id); ideas.push({t:"Renovación", c, txt:`Su ${p.nombre || "membresía"} vence ${vence(dias(m.hasta)).toLowerCase()}.`, msg:`Hola ${primerNombre(c.nombre)}, tu membresía ${p.nombre || ""} vence pronto. ¿Te la dejamos lista para que no pierdas tus visitas?`}); });
  conPts.filter(c=> Number(c.puntos_actuales) >= meta).slice(0, 1).forEach(c=> ideas.push({t:"Premio listo", c, txt:"Ya completó su tarjeta de sellos.", msg:`Hola ${primerNombre(c.nombre)}, ya tienes tu premio del Club Prestige. ¿Cuándo vienes por él?`}));
  conPts.filter(c=>{ const p = Number(c.puntos_actuales) % meta; return Number(c.puntos_actuales) < meta && meta - p <= 2; }).slice(0, 1).forEach(c=>{ const f = meta - Number(c.puntos_actuales) % meta; ideas.push({t:"Cerca del premio", c, txt:`Le ${f === 1 ? "falta 1 sello" : `faltan ${f} sellos`} para su premio.`, msg:`Hola ${primerNombre(c.nombre)}, te ${f === 1 ? "falta un sello" : `faltan ${f} sellos`} para tu premio del Club Prestige. ¿Agendamos tu próxima visita?`}); });
  pend.filter(m=> Date.now() - new Date(m.creado_en).getTime() > 864e5).slice(0, 1).forEach(m=>{ const c = m.clientes || {}; ideas.push({t:"Sin respuesta", c, txt:`${mayus(pvHace(m.creado_en))} su membresía y aún no le escriben.`, msg:`Hola ${primerNombre(c.nombre)}, gracias por pedir tu membresía del Club Prestige. ¿Cuándo pasas a activarla?`}); });
  const top = pls.find(p=> p.destacado) || pls[pls.length - 1] || {};
  box.innerHTML = `<div class="pvc">
    <header class="pvc-hero">
      <div class="pvc-hero-l">
        <p class="pvr-kick">Club Prestige · Sala de socios</p>
        <b class="pvc-mrr">${money(mensual)}<small>al mes</small></b>
        <span>${activas.length} ${activas.length === 1 ? "socio activo" : "socios activos"} · cada membresía dura 30 días</span>
        <div class="pvc-hero-k">
          <div class="${pend.length ? "alerta" : ""}"><small>Solicitudes</small><b>${pend.length}</b></div>
          <div><small>Vencen en 7 días</small><b>${pronto}</b></div>
          <div><small>Premios listos</small><b>${premios}</b></div>
        </div>
      </div>
      <div class="pvc-carta" aria-hidden="true">
        <div class="pvc-carta-top"><img src="${LOGO}" alt=""><span>Club Prestige</span></div>
        <b>Socio ${esc(NIV[nivel(top.id)])}</b>
        <div class="pvc-carta-pie"><span><small>Socios</small>${activas.length}</span><span><small>Plan estrella</small>${esc(top.nombre || "—")}</span></div>
      </div>
    </header>
    ${ideas.length ? `<section class="pvc-sec"><header class="pvc-sh"><h3>Para retener hoy</h3><span>${ideas.length} ${ideas.length === 1 ? "idea" : "ideas"}</span></header><div class="pvc-ret">${ideas.map(x=> `<article class="pvc-idea"><small>${esc(x.t)}</small><b>${esc(x.c.nombre || "Cliente")}</b><p>${esc(x.txt)}</p>${x.c.telefono ? `<a class="pvc-wa" href="${waLink(x.c.telefono, x.msg)}" target="_blank" rel="noopener" title="Abre WhatsApp con un mensaje listo para ${esc(primerNombre(x.c.nombre))}">${IC.wa}<span>Escribirle</span></a>` : ""}</article>`).join("")}</div></section>` : ""}
    ${pend.length ? `<section class="pvc-sec"><header class="pvc-sh"><h3>Pidieron membresía</h3><span>${pend.length} por atender</span></header>${pend.map(m=>{ const c = m.clientes || {}, p = plan(m.plan_id), bb = m.barbero_id ? barberoDe(m.barbero_id) : null; return `<article class="pvc-sol">${av(c.nombre)}<div class="pvc-sd"><b>${esc(c.nombre || "Cliente")}${sello(m.plan_id)}</b><span>${esc(p.nombre || "Plan")} · ${money(p.precio || 0)} al mes</span><span class="pvr-m">${esc(c.telefono || "")}<i></i>${pvHace(m.creado_en)}${bb ? `<i></i>prefiere a ${esc(bb.nombre)}` : ""}</span></div><div class="pvr-acc">${c.telefono ? `<a class="pvr-b" href="${waLink(c.telefono, `Hola ${primerNombre(c.nombre)}, recibimos tu solicitud de la membresía ${p.nombre || ""}. ¿Cuándo vienes para activarla?`)}" target="_blank" rel="noopener" title="Escríbele por WhatsApp" aria-label="WhatsApp">${IC.wa}</a>` : ""}<button type="button" class="pvr-b ok" data-mbact="${m.id}" title="Activa la membresía por 30 días al cobrarla">${IC.check}<span>Activar y cobrar</span></button></div></article>`; }).join("")}</section>` : ""}
    <section class="pvc-sec">
      <header class="pvc-sh"><h3>Socios</h3><button type="button" class="pill pill-ghost pill-sm" id="pvcNuevo" title="Activa una membresía a un cliente que ya pagó">${IC.plus} Nuevo socio</button></header>
      ${activas.length ? activas.map(m=>{ const c = m.clientes || {}, p = plan(m.plan_id), u = Number(m.usados) || 0, tot = Number(p.usos_mes) || 1, d = dias(m.hasta); return `<div class="pvc-soc n${nivel(m.plan_id)}">${av(c.nombre)}<div class="pvc-sd"><b>${esc(c.nombre || "Cliente")}${sello(m.plan_id)}</b><span>${esc(p.nombre || "Plan")} · ${money(p.precio || 0)}${m.desde ? ` · socio desde ${fCorta(m.desde)}` : ""}</span></div><div class="pvc-uso"><div class="pvc-bar"><i style="--u:${Math.min(1, u / tot)}"></i></div><small>${u} de ${tot} visitas</small></div><div class="pvc-vence ${d <= 7 ? "pronto" : ""}"><small>Vence</small><b>${vence(d)}</b></div>${d <= 7 ? `<button type="button" class="pvr-b ok" data-mbact="${m.id}" title="Renueva por 30 días más al cobrarla">Renovar</button>` : `<span class="pvc-ok" title="Al día">${IC.check}</span>`}</div>`; }).join("") : `<p class="pvr-vacio">Todavía no hay socios. Activa el primero con «Nuevo socio».</p>`}
    </section>
    <div class="pvc-dos">
      <section class="pvc-sec"><header class="pvc-sh"><h3>Los más fieles</h3><span>Últimos 30 días</span></header>
        ${podio.length ? `<ol class="pvc-pod">${podio.map((x, i)=>{ const s = socioDe(x.c.id); return `<li class="p${i + 1}"><span class="pvc-pos">${i + 1}</span>${av(x.c.nombre)}<b>${esc(primerNombre(x.c.nombre))}</b><small>${x.n} ${x.n === 1 ? "visita" : "visitas"}</small>${s ? sello(s.plan_id) : ""}</li>`; }).join("")}</ol>` : `<p class="pvr-vacio">Aún no hay visitas atendidas en los últimos 30 días.</p>`}
      </section>
      <section class="pvc-sec"><header class="pvc-sh"><h3>Tarjetas de sellos</h3><span>Premio a los ${meta}</span></header>
        ${conPts.slice(0, 5).map(c=>{ const pts = Number(c.puntos_actuales) || 0, en = pts >= meta ? meta : pts % meta; return `<div class="pvc-tj">${av(c.nombre)}<div class="pvc-sd"><b>${esc(c.nombre)}</b><div class="pvc-dots" aria-label="${en} de ${meta} sellos">${Array.from({length:meta}, (_, i)=> `<i class="${i < en ? "on" : ""}"></i>`).join("")}</div></div>${pts >= meta ? `<span class="pvc-premio">Premio listo</span>` : `<small class="pvc-faltan">Faltan ${meta - en}</small>`}</div>`; }).join("") || `<p class="pvr-vacio">Aún no hay sellos.</p>`}
      </section>
    </div>
    <section class="pvc-sec"><header class="pvc-sh"><h3>Niveles y planes</h3><span>${pls.length} a la venta</span></header>
      <div class="pvc-niveles">${pls.map(p=>{ const s = (S.servicios || []).find(x=> x.id === p.servicio_id) || {}, n = activas.filter(m=> m.plan_id === p.id).length, nv = nivel(p.id); return `<article class="pvc-pl2 n${nv}"><header>${sello(p.id)}${p.destacado ? `<span class="pvc-dest">La más pedida</span>` : ""}</header><b>${esc(p.nombre)}</b><em>${money(p.precio)}<small>al mes</small></em><p>${p.usos_mes} × ${esc(s.nombre || "servicio")}${p.extra ? ` · ${esc(p.extra)}` : ""}</p><footer><span>${n} ${n === 1 ? "socio" : "socios"}</span><button type="button" class="pvr-b" data-plan="${p.id}" title="Edita precio, visitas y lo que incluye">Editar</button></footer></article>`; }).join("")}</div>
    </section>
  </div>`;
  const root = $(".pvc", box);
  root.addEventListener("click", async e=>{
    const a = e.target.closest("[data-mbact]");
    if(a){ a.disabled = true; const d = new Date(); d.setDate(d.getDate() + 30); await sb.from("membresias").update({activa:true, estado:"activa", desde:hoy, hasta:isoDate(d), usados:0}).eq("id", a.dataset.mbact); toast("Membresía activa por 30 días"); pvSbCuentas(); return pvClub(box); }
    const p = e.target.closest("[data-plan]");
    if(p) return hojaPlan((planes || []).find(x=> String(x.id) === p.dataset.plan));
    if(e.target.closest("#pvcNuevo")) return hojaNuevoSocio(planes || []);
  });
}

function pvCumDias(m){ return m ? [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1] : 31; }
function pvCumPintar(w){
  const sd = document.getElementById(w.dataset.d), sm = document.getElementById(w.dataset.m);
  if(!sd || !sm) return;
  const m = Number(sm.value) || 0;
  if(Number(sd.value) > pvCumDias(m)) sd.value = "";
  const d = Number(sd.value) || 0;
  const [fd, fm] = w.querySelectorAll(".pvcum-f");
  fd.querySelector("b").textContent = d || "—"; fd.classList.toggle("lleno", !!d);
  fm.querySelector("b").textContent = m ? MESES[m - 1] : "—"; fm.classList.toggle("lleno", !!m);
  const lado = w.querySelector(".pvcum-pop").dataset.lado, l = w.querySelector(".pvcum-lista");
  if(lado === "d"){ l.className = "pvcum-lista dias"; l.setAttribute("aria-label", "Día"); l.innerHTML = Array.from({length:pvCumDias(m)}, (_, i)=> `<button type="button" role="option" aria-selected="${d === i + 1}" data-cd="${i + 1}" class="${d === i + 1 ? "on" : ""}" title="Día ${i + 1}">${i + 1}</button>`).join(""); }
  if(lado === "m"){ l.className = "pvcum-lista meses"; l.setAttribute("aria-label", "Mes"); l.innerHTML = MESES.map((n, i)=> `<button type="button" role="option" aria-selected="${m === i + 1}" data-cm="${i + 1}" class="${m === i + 1 ? "on" : ""}" title="${n}">${n}</button>`).join(""); }
}
function pvCumAbrir(w, lado){
  document.querySelectorAll(".pvcum.abierto").forEach(o=>{ if(o !== w) pvCumAbrir(o, ""); });
  const pop = w.querySelector(".pvcum-pop");
  pop.dataset.lado = lado || "";
  w.classList.toggle("abierto", !!lado);
  w.querySelectorAll(".pvcum-f").forEach(f=>{ const on = f.dataset.abre === lado; f.classList.toggle("on", on); f.setAttribute("aria-expanded", on ? "true" : "false"); });
  if(lado){ pvCumPintar(w); const sel = w.querySelector(".pvcum-lista .on") || w.querySelector(".pvcum-lista button"); if(sel && !REDUCED && sel.parentElement.animate) sel.parentElement.animate([{opacity:0, transform:"translate3d(0,-4px,0)"}, {opacity:1, transform:"none"}], {duration:200, easing:"cubic-bezier(.23,1,.32,1)"}); }
}
document.addEventListener("click", e=>{
  const w = e.target.closest(".pvcum");
  if(!w){ document.querySelectorAll(".pvcum.abierto").forEach(o=> pvCumAbrir(o, "")); return; }
  const sd = document.getElementById(w.dataset.d), sm = document.getElementById(w.dataset.m);
  const f = e.target.closest(".pvcum-f");
  if(f){ const lado = f.dataset.abre; return pvCumAbrir(w, w.querySelector(".pvcum-pop").dataset.lado === lado ? "" : lado); }
  const bm = e.target.closest("[data-cm]");
  if(bm){ sm.value = bm.dataset.cm; sm.dispatchEvent(new Event("change", {bubbles:true})); pvCumPintar(w); return setTimeout(()=> pvCumAbrir(w, sd.value ? "" : "d"), 120); }
  const bd = e.target.closest("[data-cd]");
  if(bd){ sd.value = bd.dataset.cd; sd.dispatchEvent(new Event("change", {bubbles:true})); pvCumPintar(w); return setTimeout(()=> pvCumAbrir(w, sm.value ? "" : "m"), 120); }
});
document.addEventListener("focusin", e=>{
  if(e.target.classList && e.target.classList.contains("pvcum-nat")){ const w = e.target.closest(".pvcum"); const lado = e.target.id === w.dataset.m ? "m" : "d"; w.querySelector(`.pvcum-f[data-abre="${lado}"]`).focus(); pvCumAbrir(w, lado); }
});
document.addEventListener("keydown", e=>{
  if(e.key !== "Escape") return;
  const w = document.querySelector(".pvcum.abierto");
  if(w){ e.stopPropagation(); const lado = w.querySelector(".pvcum-pop").dataset.lado; pvCumAbrir(w, ""); const f = w.querySelector(`.pvcum-f[data-abre="${lado}"]`); if(f) f.focus(); }
}, true);
document.addEventListener("click", e=>{
  const q = e.target.closest(".pvt-qr[data-qrg]");
  if(!q) return;
  e.preventDefault();
  openSheet(`<div class="pvqr"><p class="pvqr-k">Club Prestige · Tarjeta de sellos</p><h3>Muéstralo en caja</h3><div class="pvqr-img"><img src="${esc(q.dataset.qrg)}" alt="Código QR de tu tarjeta" width="300" height="300"><i class="pvqr-esq a"></i><i class="pvqr-esq b"></i><i class="pvqr-esq c"></i><i class="pvqr-esq d"></i></div><p class="pvqr-n">${esc(q.dataset.qrn || "")}${q.dataset.qrc ? ` · <b>${esc(q.dataset.qrc)}</b>` : ""}</p><p class="pvqr-tip">Sube el brillo de tu pantalla si el lector no lo toma.</p></div><div class="sh-actions"><button class="pill pill-white" id="pvqrOk" title="Cierra el código">Listo</button></div>`, sh=>{ sh.classList.add("sh-qr"); $("#pvqrOk", sh).onclick = closeSheet; });
});

(()=>{
  let t = 0, x0 = 0, y0 = 0, it = null, sostenido = false;
  const soltar = ()=>{ clearTimeout(t); t = 0; if(it){ it.classList.remove("ver"); it = null; } };
  document.addEventListener("pointerdown", e=>{
    if(e.pointerType === "mouse") return;
    const b = e.target.closest(".pv-item,.pv-dest,.pvs-dest,.pvs-fila"); if(!b || !b.querySelector(".pv-item-dw")) return;
    sostenido = false; x0 = e.clientX; y0 = e.clientY;
    t = setTimeout(()=>{ it = b; b.classList.add("ver"); sostenido = true; if(navigator.vibrate) navigator.vibrate(8); }, 380);
  }, {passive:true});
  document.addEventListener("pointermove", e=>{ if(t && !it && Math.hypot(e.clientX - x0, e.clientY - y0) > 10){ clearTimeout(t); t = 0; } }, {passive:true});
  document.addEventListener("pointerup", soltar, {passive:true});
  document.addEventListener("pointercancel", soltar, {passive:true});
  document.addEventListener("contextmenu", e=>{ if(e.target.closest(".pv-item,.pv-dest,.pvs-dest,.pvs-fila")) e.preventDefault(); });
  document.addEventListener("click", e=>{ if(sostenido && e.target.closest(".pv-item,.pv-dest,.pvs-dest,.pvs-fila")){ sostenido = false; e.preventDefault(); e.stopPropagation(); } }, true);
})();

function pvIrConfirmacion(){
  const app = $("#app");
  if(REDUCED || !app || !app.animate){ go("confirmacion", {replace:true}); return; }
  const cur = "cubic-bezier(.23,1,.32,1)";
  app.animate([{opacity:1, transform:"none"}, {opacity:0, transform:"translateY(-10px)"}], {duration:200, easing:cur, fill:"forwards"}).finished.then(()=>{
    go("confirmacion", {replace:true});
    app.getAnimations().forEach(a=> a.cancel());
    app.animate([{opacity:0, transform:"translateY(14px)"}, {opacity:1, transform:"none"}], {duration:460, easing:cur});
  });
}

function pvmbFiesta(c){
  if(REDUCED || !c.animate) return;
  const ok = c.querySelector(".pvmb-ok"); if(!ok) return;
  const sello = ok.firstElementChild;
  if(sello && sello.animate){
    sello.animate([{opacity:0, transform:"scale(.9)"}, {opacity:1, transform:"none"}], {duration:620, easing:"cubic-bezier(.23,1,.32,1)", delay:120, fill:"backwards"});
    const r = document.createElement("i"); r.className = "pvmb-onda"; sello.appendChild(r);
    r.animate([{opacity:.45, transform:"scale(1)"}, {opacity:0, transform:"scale(1.6)"}], {duration:1100, easing:"cubic-bezier(.23,1,.32,1)", delay:380, fill:"backwards"}).finished.then(()=> r.remove()).catch(()=>{});
  }
}

function pvYo(){
  const b = document.getElementById("hdrYo"); if(!b) return;
  const l = leerLocal(), n = l.nombre && l.sesion ? primerNombre(l.nombre) : "";
  b.innerHTML = n ? `<b>${esc(n[0].toUpperCase())}</b>` : IC.user;
  b.classList.toggle("con", !!n);
  b.setAttribute("aria-label", n ? `Mi cuenta de ${n}` : "Mi cuenta");
}
document.addEventListener("DOMContentLoaded", pvYo);
window.addEventListener("storage", pvYo);
window.addEventListener("hashchange", pvYo);
document.addEventListener("DOMContentLoaded", ()=>{
  if(typeof openSheet === "function"){
    const abre = openSheet;
    openSheet = function(){
      const out = abre.apply(this, arguments);
      const sh = document.querySelector("#sheetRoot .sh");
      if(sh){
        const root = sh.parentNode, x0 = sh.querySelector(".sh-x");
        if(root && x0){ const x = document.createElement("button"); x.type = "button"; x.className = "circ sh-cerrar"; x.setAttribute("aria-label", "Cerrar"); x.title = "Cierra esta ventana (Esc)"; x.innerHTML = x0.innerHTML; x.onclick = ()=> closeSheet(); root.appendChild(x); }
        sh.addEventListener("click", e=>{ if(e.target === sh) closeSheet(); });
        const ver = ()=>{ const m = sh.scrollHeight - sh.clientHeight; sh.classList.toggle("sh-arriba", sh.scrollTop > 4); sh.classList.toggle("sh-mas", m > 4 && sh.scrollTop < m - 4); };
        sh.addEventListener("scroll", ver, {passive:true});
        if("ResizeObserver" in window){ const ro = new ResizeObserver(ver); ro.observe(sh); Array.from(sh.children).forEach(x=> ro.observe(x)); }
        let rq = 0; new MutationObserver(()=>{ cancelAnimationFrame(rq); rq = requestAnimationFrame(ver); }).observe(sh, {childList:true, subtree:true});
        requestAnimationFrame(ver); setTimeout(ver, 600);
      }
      return out;
    };
  }
  const g = guardarLocal;
  guardarLocal = o=>{ g(o); pvYo(); };
});
document.addEventListener("click", e=>{ if(e.target.closest("#mcOlvidar")) setTimeout(pvYo, 0); });

function pvLoginClave(app){
  let nombre = "";
  const err = t=>{ const e = $("#mcErr"); e.textContent = t || ""; e.hidden = !t; if(t && !REDUCED && e.animate) e.animate([{opacity:0, transform:"translate3d(0,-4px,0)"}, {opacity:1, transform:"none"}], {duration:220, easing:"cubic-bezier(.23,1,.32,1)"}); };
  const btn = $("#mcGo");
  const sacude = ()=>{ const f = $("#mcClave"); f.select(); if(!REDUCED && f.parentElement.animate) f.parentElement.animate([{transform:"translate3d(0,0,0)"}, {transform:"translate3d(-6px,0,0)"}, {transform:"translate3d(5px,0,0)"}, {transform:"translate3d(-3px,0,0)"}, {transform:"none"}], {duration:320, easing:"cubic-bezier(.23,1,.32,1)"}); };
  const ocupado = si=>{ btn.disabled = si; btn.classList.toggle("cargando", si); };
  const entrar = async ()=>{
    err("");
    const tel = soloDigitos($("#mcTel").value), c = $("#mcClave").value.trim();
    if(tel.length < 8){ err("Escribe tu número de WhatsApp completo."); return $("#mcTel").focus(); }
    ocupado(true);
    try{
      const {data:est} = await sb.rpc("cliente_clave_estado", {p_telefono:tel});
      if(!est || !est.existe){ err("No encontramos una cuenta con ese número. Si es tu primera vez, reserva tu primera cita."); return; }
      nombre = est.nombre || "";
      if(est.tiene_clave && !c){ err("Tu cuenta tiene contraseña. Escríbela, o pide un código a la barbería."); return $("#mcClave").focus(); }
      const {data:ok} = await sb.rpc("cliente_entrar", {p_telefono:tel, p_clave:c});
      if(!ok){ err("La contraseña o el código no es correcto."); return sacude(); }
      if(ok.codigo) toast("Entraste con tu código");
      guardarLocal({telefono:tel, sesion:tel, nombre:nombre || leerLocal().nombre || ""});
      S.omitirAuto = true;
      await buscarCliente(tel);
    }catch(e){ console.error(e); err("No se pudo entrar. Revisa tu conexión e intenta de nuevo."); }
    finally{ if(btn.isConnected) ocupado(false); }
  };
  btn.onclick = entrar;
  app.querySelectorAll(".pvl-form input").forEach(i=> i.addEventListener("keydown", e=>{ if(e.key === "Enter") entrar(); }));
  $("#mcTel").addEventListener("input", ()=> err(""));
  app.querySelectorAll("[data-ver]").forEach(b=> b.onclick = ()=>{ const i = document.getElementById(b.dataset.ver), ver = i.type === "password"; i.type = ver ? "text" : "password"; b.classList.toggle("on", ver); b.setAttribute("aria-label", ver ? "Ocultar contraseña" : "Mostrar contraseña"); i.focus(); });
  $("#mcDemo").onclick = ()=>{ $("#mcTel").value = "5555 1234"; $("#mcClave").value = "demo1234"; err(""); btn.focus(); };
  $("#mcOlv").onclick = ()=>{
    const t = soloDigitos($("#mcTel").value);
    if(t.length < 8){ err("Escribe primero tu número de WhatsApp para pedir ayuda con tu contraseña."); return $("#mcTel").focus(); }
    window.open(waLink(S.config.whatsapp, `Hola, olvidé mi contraseña de Mi cuenta. Mi número es ${t.replace(/(\d{4})(\d{4})$/, "$1 $2")}. ${urlBase()}#mis-citas?restablecer=${t}`), "_blank", "noopener");
  };
}
function pvAvisoClave(app, cl){
  if(cl.tiene_clave) return;
  const hero = app.querySelector(".pvm-rapidos") || app.querySelector(".pvm-hero"); if(!hero) return;
  hero.insertAdjacentHTML("afterend", `<div class="pvk-aviso" role="note"><span class="pvk-ic">${IC.lock}</span><div class="pvk-tx"><b>Falta crear tu contraseña</b><p>Es opcional. Con ella, solo tú puedes ver tus citas, tu tarjeta de sellos y tu membresía.</p></div><button type="button" class="cl-btn oro chico" data-pvk-crear title="Crea una contraseña para tu cuenta">Crear contraseña</button></div>`);
  const a = hero.nextElementSibling;
  a.querySelector("[data-pvk-crear]").onclick = ()=> pvMiClave(cl);
  if(!REDUCED && a.animate) a.animate([{opacity:0, transform:"translate3d(0,10px,0)"}, {opacity:1, transform:"none"}], {duration:600, delay:450, easing:"cubic-bezier(.23,1,.32,1)", fill:"backwards"});
}
async function pvMiClave(cl){
  const tiene = !!cl.tiene_clave;
  let actual = "";
  if(tiene){ const {data} = await sb.rpc("cliente_mi_clave", {p_telefono:cl.telefono}); actual = data || ""; }
  const ojo = id=> `<button type="button" class="pvk-ojo" data-ojo="${id}" aria-label="Mostrar contraseña" title="Muestra u oculta la contraseña">${IC.eye}</button>`;
  openSheet(`<div class="pvk-hoja"><p class="cl-mini">Mi cuenta</p><h3>${tiene ? "Mi contraseña" : "Crear contraseña"}</h3>
    <p class="sub">${tiene ? "Esta es tu contraseña. Puedes cambiarla cuando quieras." : "Es opcional. Con ella, nadie más puede entrar a tu cuenta con solo tu número."}</p>
    ${tiene ? `<div class="pvk-ver"><small>Tu contraseña</small><div><input id="ccVer" type="password" value="${esc(actual)}" readonly aria-label="Tu contraseña">${ojo("ccVer")}</div></div><p class="pvk-sep">Cambiarla</p>` : ""}
    <div class="field"><label for="ccN">${tiene ? "Nueva contraseña" : "Tu contraseña"}</label><div class="pvk-in"><input id="ccN" type="password" autocomplete="new-password" placeholder="Mínimo 6 caracteres">${ojo("ccN")}</div></div>
    <div class="field"><label for="ccR">Repítela</label><div class="pvk-in"><input id="ccR" type="password" autocomplete="new-password" placeholder="Igual que arriba">${ojo("ccR")}</div></div>
    <p class="pvl-err" id="ccErr" role="alert" hidden></p></div>
    <div class="sh-actions"><button class="pill pill-ghost" id="ccNo" title="Cierra sin cambiar nada">Cancelar</button><button class="pill pill-white" id="ccSi" title="${tiene ? "Guarda la nueva contraseña" : "Crea tu contraseña"}">${tiene ? "Guardar" : "Crear contraseña"}</button></div>`, sh=>{
    const err = t=>{ const e = $("#ccErr", sh); e.textContent = t || ""; e.hidden = !t; };
    sh.querySelectorAll("[data-ojo]").forEach(b=> b.onclick = ()=>{ const i = $("#" + b.dataset.ojo, sh), ver = i.type === "password"; i.type = ver ? "text" : "password"; b.classList.toggle("on", ver); b.setAttribute("aria-label", ver ? "Ocultar contraseña" : "Mostrar contraseña"); });
    $("#ccNo", sh).onclick = closeSheet;
    $("#ccSi", sh).onclick = async ()=>{
      const n = $("#ccN", sh).value, r = $("#ccR", sh).value;
      if(n.length < 6) return err("La contraseña necesita al menos 6 caracteres.");
      if(n !== r) return err("Las dos no coinciden.");
      const {data:ok} = await sb.rpc("cliente_guardar_clave", {p_telefono:cl.telefono, p_clave:n, p_actual:actual});
      if(!ok) return err("No se pudo guardar. Intenta de nuevo.");
      cl.tiene_clave = true; if(S.cliente) S.cliente.tiene_clave = true;
      closeSheet(); toast(tiene ? "Contraseña cambiada" : "Listo, tu cuenta ya tiene contraseña");
      const av = document.querySelector(".pvk-aviso");
      if(av){ const quita = ()=> av.remove(); if(!REDUCED && av.animate){ const al = av.offsetHeight; av.style.overflow = "hidden"; av.animate([{opacity:1, height:al + "px"}, {opacity:0, height:"0px", marginTop:"0px", marginBottom:"0px", paddingTop:"0px", paddingBottom:"0px"}], {duration:420, easing:"cubic-bezier(.23,1,.32,1)"}).onfinish = quita; } else quita(); }
      const lk = document.getElementById("mcCambiarClave"); if(lk){ lk.textContent = "Mi contraseña"; lk.title = "Ve o cambia tu contraseña"; }
    };
  });
}
async function pvBloqueClave(el, buscar){
  if(!el) return;
  const {data:d} = await sb.rpc("cliente_ver_clave", {p_buscar:buscar});
  if(!d){ el.innerHTML = `<p class="pvk-nada">No encontramos un cliente con ese número o código.</p>`; return; }
  const neg = S.config.nombre || "Prestige Barbershop", n1 = primerNombre(d.nombre), url = urlBase() + "#mis-citas";
  const msgClave = d.clave ? `Hola ${n1}, tu contraseña de Mi cuenta en ${neg} es: ${d.clave}\nEntra aquí con tu número y esa contraseña: ${url}` : "";
  el.innerHTML = `<div class="pvk">
    <div class="pvk-top"><span class="pvk-ic">${IC.lock}</span><div><b>Contraseña de Mi cuenta</b><small>${esc(d.nombre)} · +502 ${d.telefono.replace(/(\d{4})(\d{4})$/, "$1 $2")}${d.codigo ? ` · código ${esc(d.codigo)}` : ""}</small></div></div>
    ${d.clave ? `<div class="pvk-ver"><div><input type="password" value="${esc(d.clave)}" readonly aria-label="Contraseña de ${esc(d.nombre)}"><button type="button" class="pvk-ojo" data-pvk-ojo aria-label="Mostrar contraseña" title="Muestra u oculta la contraseña">${IC.eye}</button></div></div>` : `<p class="pvk-falta">${IC.lock} Aún no crea su contraseña: entra solo con su número.</p>`}
    <div class="pvk-acc">${d.clave ? `<a class="pill pill-ghost" href="${waLink(d.telefono, msgClave)}" target="_blank" rel="noopener" title="Abre WhatsApp con su contraseña lista para mandársela">${IC.wa} Mandarle su contraseña</a>` : ""}<button type="button" class="pill pill-ghost" data-pvk-cod title="Crea un código de un solo uso para que entre sin contraseña (dura 30 minutos)">${IC.clock} Código de un uso</button></div>
    <div class="pvk-cod" hidden></div>
  </div>`;
  const ojo = el.querySelector("[data-pvk-ojo]");
  if(ojo) ojo.onclick = ()=>{ const i = ojo.previousElementSibling, ver = i.type === "password"; i.type = ver ? "text" : "password"; ojo.classList.toggle("on", ver); ojo.setAttribute("aria-label", ver ? "Ocultar contraseña" : "Mostrar contraseña"); };
  el.querySelector("[data-pvk-cod]").onclick = async e=>{
    const b = e.currentTarget; b.disabled = true;
    const {data:cod} = await sb.rpc("cliente_codigo_entrada", {p_telefono:d.telefono});
    b.disabled = false;
    if(!cod) return toast("No se pudo crear el código. Entra al panel e intenta de nuevo.");
    const caja = el.querySelector(".pvk-cod"), msg = `Hola ${n1}, tu código para entrar a Mi cuenta en ${neg} es ${cod}. Escríbelo donde dice contraseña; sirve una sola vez en los próximos 30 minutos: ${url}`;
    caja.innerHTML = `<small>Código de un uso · 30 minutos</small><b>${cod.replace(/(\d{3})(\d{3})/, "$1 $2")}</b><a class="pill pill-white" href="${waLink(d.telefono, msg)}" target="_blank" rel="noopener" title="Abre WhatsApp con el código listo para mandárselo">${IC.wa} Mandarle el código</a>`;
    caja.hidden = false;
    if(!REDUCED && caja.animate) caja.animate([{opacity:0, transform:"translate3d(0,6px,0) scale(.98)"}, {opacity:1, transform:"none"}], {duration:320, easing:"cubic-bezier(.23,1,.32,1)"});
  };
}
function pvBuscarClave(){
  openSheet(`<div class="pvk-hoja"><p class="cl-mini">Panel de la barbería</p><h3>Ver contraseña</h3><p class="sub">Pídele al cliente su número o su código de cliente.</p>
    <div class="field"><label for="bkQ">Número o código</label><div class="pvk-in"><input id="bkQ" autocomplete="off" placeholder="Ej. 5555 1234 o DANIE123"><button type="button" class="pvk-ojo" id="bkIr" aria-label="Buscar" title="Busca al cliente (Enter)">${IC.search}</button></div></div>
    <div id="bkRes"></div></div><div class="sh-actions"><button class="pill pill-ghost" id="bkFin" title="Cierra esta ventana">Listo</button></div>`, sh=>{
    const ir = ()=>{ const q = $("#bkQ", sh).value.trim(); if(q) pvBloqueClave($("#bkRes", sh), q); };
    $("#bkIr", sh).onclick = ir; $("#bkQ", sh).onkeydown = e=>{ if(e.key === "Enter") ir(); };
    $("#bkFin", sh).onclick = closeSheet;
    setTimeout(()=> $("#bkQ", sh).focus({preventScroll:true}), 300);
  });
}
function pvRestablecerLink(){
  const q = new URLSearchParams(location.hash.split("?")[1] || ""), tel = soloDigitos(q.get("restablecer") || "");
  if(!tel) return;
  try{ history.replaceState(null, "", location.pathname + location.search + "#mis-citas"); }catch(e){}
  sb.auth.getSession().then(r=>{ if(r && r.data && r.data.session) pvHojaTemporal(tel); }, ()=>{});
}
async function pvHojaTemporal(tel){
  const {data:est} = await sb.rpc("cliente_clave_estado", {p_telefono:tel});
  if(!est || !est.existe){ toast("No hay un cliente con ese número"); return; }
  openSheet(`<div class="pvk-hoja"><p class="cl-mini">Panel de la barbería</p><h3>Ayuda con su contraseña</h3><p class="sub"><b>${esc(est.nombre || "Cliente")}</b> pidió ayuda para entrar a Mi cuenta.</p><div id="rcBloque"></div></div><div class="sh-actions"><button class="pill pill-ghost" id="rcFin" title="Cierra esta ventana">Listo</button></div>`, sh=>{
    $("#rcFin", sh).onclick = closeSheet;
    pvBloqueClave($("#rcBloque", sh), tel);
  });
}
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-guardar]"); if(!b) return;
  e.preventDefault(); e.stopPropagation();
  const app = typeof esApp === "function" && esApp(), ev = typeof PUSH !== "undefined" ? PUSH.instalar : null;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const pIos = `<li><b>iPhone</b><span>En Safari, toca <i>Compartir</i> abajo y luego <i>Agregar a inicio</i>.</span></li>`;
  const pAnd = `<li><b>Android</b><span>En Chrome, toca el menú <i>⋮</i> arriba y luego <i>Agregar a la pantalla principal</i>.</span></li>`;
  const pasos = app ? "" : `<ol class="pvg-pasos">${ios ? pIos + pAnd : pAnd + pIos}</ol>`;
  openSheet(`<div class="pvg-hoja"><p class="cl-mini">Tu tarjeta de sellos</p><h3>${app ? "Ya la tienes en tu celular" : "Guárdala en tu celular"}</h3><p class="sub">${app ? "Abres Prestige desde tu pantalla de inicio y tu tarjeta está en Mi cuenta. Los sellos se suman solos cuando el barbero marca tu corte como listo." : "Tu tarjeta vive en tu cuenta de Prestige, sin descargar nada. Deja la página en tu pantalla de inicio y la abres con un toque, como una app. Los sellos se suman solos cuando el barbero marca tu corte como listo."}</p>${pasos}</div><div class="sh-actions">${ev && !app ? `<button class="pill pill-white" id="pvgInst" title="Agrega Prestige a la pantalla de inicio">${IC.download} Agregar ahora</button>` : ""}<button class="pill ${ev && !app ? "pill-ghost" : "pill-white"}" id="pvgOk" title="Cierra esta ventana">Entendido</button></div>`, sh=>{
    $("#pvgOk", sh).onclick = closeSheet;
    const ins = $("#pvgInst", sh);
    if(ins) ins.onclick = async ()=>{ PUSH.instalar = null; closeSheet(); try{ ev.prompt(); await ev.userChoice; }catch(er){} };
  });
}, true);
const PVF = [["barbero", "Barbero"], ["dia", "Día"], ["hora", "Hora"]];
const PVF_TIT = {barbero:["¿Con <em>quién?</em>", "Escoge tu barbero o deja que te toque el primero libre."], dia:["¿Qué <em>día?</em>", "Los días con punto tienen espacio."], hora:["¿A qué <em>hora?</em>", "Lo que ves libre, está libre."]};
let pvfFuerza = null, pvfKAntes = -1;
const pvWizardSinFases = renderWizard;
renderWizard = function(app){
  const antes = S.lastStep || 0, t = pvToque, bk = S.booking;
  let dir = 0;
  if(S.wizardStep === 2 && bk){
    if(pvfFuerza !== null){ dir = pvfFuerza; pvfFuerza = null; }
    else if(antes !== 2){ bk.sub = antes === 3 && bk.hora ? "hora" : "barbero"; dir = antes === 3 ? -1 : 1; pvfKAntes = -1; }
    else if(t && t.n === "data-wbarb2"){ bk.sub = "dia"; dir = 1; }
    else if(t && t.n === "data-wdia"){ bk.sub = "hora"; dir = 1; }
    if(!bk.sub) bk.sub = "barbero";
  }
  pvWizardSinFases.apply(this, arguments);
  if(S.wizardStep === 2 && S.booking) pvFases(app, dir);
};
function pvfIr(app, sub, dir){
  S.booking.sub = sub; pvfFuerza = dir;
  renderWizard(app);
  window.scrollTo({top:0, behavior:"instant"});
}
function pvFases(app, dir){
  const bk = S.booking, wb = app.querySelector("#wBody"); if(!wb) return;
  const barb = wb.querySelector(".cl-barberos"), dos = wb.querySelector(".cal-dos"); if(!barb || !dos) return;
  const sub = bk.sub, k = PVF.findIndex(x=> x[0] === sub);
  const f = bk.fecha ? parseIso(bk.fecha) : null;
  const val = [bk.barbero ? bk.barbero.nombre : "Cualquiera", f ? `${DIAS_C[f.getDay()]} ${f.getDate()} ${MES_C[f.getMonth()]}` : "", bk.hora ? h12(bk.hora) : ""];
  const cont = document.createElement("div");
  cont.className = "pvf";
  cont.innerHTML = `<nav class="pvf-ind" aria-label="Partes de este paso"><ol>${PVF.map(([id, n], i)=>{
    const c = i < k ? "hecho" : i === k ? "ahora" : "", off = id === "hora" && !bk.fecha;
    const ttl = i === k ? `Estás escogiendo ${n.toLowerCase()}` : i < k ? `Cambiar ${n.toLowerCase()}` : `Ir a ${n.toLowerCase()}`;
    return `<li class="${c}"><button type="button" data-pvf="${id}" ${off ? "disabled" : ""} ${i === k ? 'aria-current="step"' : ""} title="${ttl}"><span class="pvf-n" aria-hidden="true">${i < k ? IC.check : i + 1}</span><span class="pvf-t"><small>${n}</small>${i < k && val[i] ? `<b>${esc(val[i])}</b>` : ""}</span></button></li>`;
  }).join("")}</ol><span class="pvf-riel" aria-hidden="true"><i></i></span></nav>`;
  const pane = document.createElement("section");
  pane.className = `pvf-pane pvf-${sub}${dir > 0 ? " pvf-sig" : dir < 0 ? " pvf-ant" : ""}`;
  pane.setAttribute("aria-label", PVF[k][1]);
  const sinTitulo = nodos=> [...nodos].filter(n=> !(n.nodeType === 1 && n.matches(".cl-mini")));
  if(sub === "barbero") pane.append(barb);
  else if(sub === "dia") pane.append(...sinTitulo(dos.children[0].childNodes));
  else pane.append(...sinTitulo(dos.children[1].childNodes));
  cont.append(pane);
  wb.replaceChildren(cont);
  barb.querySelectorAll(".cl-bb").forEach((b, i)=> b.style.setProperty("--k", i));
  if(sub === "hora" && dir){ const a = pane.querySelector(".ag, .pvh"); if(a) a.classList.add("pv-cascada"); }
  const h1 = app.querySelector(".cl-res .cl-h2"), lead = app.querySelector(".cl-res .cl-lead");
  if(h1){ h1.innerHTML = PVF_TIT[sub][0]; if(dir){ h1.classList.remove("pvf-tit"); void h1.offsetWidth; h1.classList.add("pvf-tit"); } }
  if(lead) lead.textContent = PVF_TIT[sub][1];
  const fill = cont.querySelector(".pvf-riel i"), hasta = (k + 1) / PVF.length, desde = pvfKAntes < 0 ? hasta : (pvfKAntes + 1) / PVF.length;
  fill.style.transform = `scaleX(${hasta})`;
  if(desde !== hasta && !REDUCED && fill.animate) fill.animate([{transform:`scaleX(${desde})`}, {transform:`scaleX(${hasta})`}], {duration:560, easing:"cubic-bezier(.23,1,.32,1)"});
  pvfKAntes = k;
  cont.querySelector(".pvf-ind").addEventListener("click", e=>{
    const b = e.target.closest("[data-pvf]"); if(!b || b.disabled) return;
    const j = PVF.findIndex(x=> x[0] === b.dataset.pvf); if(j === k) return;
    pvfIr(app, b.dataset.pvf, j > k ? 1 : -1);
  });
  const back = app.querySelector("#wBack");
  if(back && k > 0){ back.onclick = ()=> pvfIr(app, PVF[k - 1][0], -1); back.title = `Volver a escoger ${PVF[k - 1][1].toLowerCase()}`; }
  const nx = app.querySelector("#wNext"), bi = app.querySelector(".cl-barra-i");
  if(nx && sub !== "hora"){
    const sig = PVF[k + 1][0], puede = sub === "barbero" || !!bk.fecha;
    nx.disabled = !puede; nx.textContent = sub === "barbero" ? "Escoger día" : "Ver horas";
    nx.title = sub === "barbero" ? "Sigue con el día de tu cita" : "Muestra las horas libres de ese día";
    nx.onclick = ()=> pvfIr(app, sig, 1);
    if(bi){
      bi.classList.toggle("apagado", !puede);
      bi.innerHTML = sub === "barbero" ? `<b>${bk.barbero ? "Con " + esc(bk.barbero.nombre) : "Con el primero libre"}</b><span>Toca un barbero para seguir</span>` : `<b>${f ? esc(mayus(fmtFechaLarga(bk.fecha))) : "Escoge un día"}</b><span>Toca un día para ver sus horas</span>`;
      pvBarraTxt = bi.textContent;
    }
  }
  if(dir) requestAnimationFrame(()=> window.scrollTo({top:0, behavior:"instant"}));
}

(function(){
  const sel = "button, a[href], [role=button], img[src*='qrserver.com']";
  const texto = e=>{
    if(e.tagName === "IMG"){ if(!e.hasAttribute("tabindex")){ e.setAttribute("tabindex", "0"); e.setAttribute("role", "button"); } return "Toca para ampliar el código QR"; }
    const h = e.getAttribute("href") || "";
    if(/wa\.me|whatsapp/i.test(h)) return "Escribir por WhatsApp";
    if(h.startsWith("tel:")) return "Llamar al " + h.slice(4);
    if(/instagram\.com/i.test(h)) return "Abrir Instagram";
    if(/facebook\.com/i.test(h)) return "Abrir Facebook";
    if(/maps|goo\.gl/i.test(h)) return "Abrir el mapa";
    const a = e.getAttribute("aria-label"); if(a) return a.trim();
    const l = (e.innerText || e.textContent || "").split("\n").map(x=> x.trim()).filter(x=> x && !/^\d{1,2}$/.test(x));
    return l.slice(0, 2).join(" · ").slice(0, 90);
  };
  const pasar = ()=>{
    document.querySelectorAll(sel).forEach(e=>{
      if(e.hasAttribute("title") && !e.hasAttribute("data-tt")) return;
      const t = texto(e); if(!t) return;
      if(e.title !== t){ e.title = t; e.setAttribute("data-tt", ""); }
    });
  };
  let pend = false;
  const pedir = ()=>{ if(pend) return; pend = true; requestAnimationFrame(()=>{ pend = false; pasar(); }); };
  const arrancar = ()=>{ pasar(); new MutationObserver(pedir).observe(document.body, {childList:true, subtree:true, characterData:true}); };
  if(document.body) arrancar(); else document.addEventListener("DOMContentLoaded", arrancar);
})();

function pvMemDatos(m){
  const hoy = isoDate(new Date());
  const serv = (S.servicios || []).find(s=> s.id === m.plan.servicio_id) || {};
  const precio = Number(serv.precio) || 0, total = m.plan.usos_mes || 4;
  const enRango = c=> c.servicio_id === m.plan.servicio_id && (!m.desde || c.fecha >= m.desde) && (!m.hasta || c.fecha <= m.hasta);
  const citas = (S.citasCliente || []).filter(enRango);
  const hechas = citas.filter(c=> c.estado === "completada" && c.fecha <= hoy).sort((a,b)=> (a.fecha + a.hora_inicio).localeCompare(b.fecha + b.hora_inicio));
  const apartadas = citas.filter(c=> c.estado === "confirmada" && c.fecha >= hoy).sort((a,b)=> (a.fecha + a.hora_inicio).localeCompare(b.fecha + b.hora_inicio));
  const usadas = Math.min(total, Number(m.usados) || 0);
  const slots = [];
  for(let i = 0; i < total; i++){
    if(i < usadas){ const c = hechas[hechas.length - usadas + i]; slots.push({tipo:"usada", c}); }
    else { const c = apartadas[i - usadas]; slots.push(c ? {tipo:"apartada", c} : {tipo:"libre"}); }
  }
  const fin = m.hasta ? parseIso(m.hasta) : null, h0 = parseIso(hoy);
  const dias = fin ? Math.max(0, Math.round((fin - h0) / 864e5)) : null;
  const ahorro = Math.max(0, precio * total - Number(m.plan.precio || 0));
  const codigo = "PB-S" + String(m.id || "").replace(/[^a-z0-9]/gi, "").slice(0, 5).toUpperCase();
  return {serv, precio, total, usadas, quedan: total - usadas, apartadas: slots.filter(s=> s.tipo === "apartada").length, slots, dias, ahorro, codigo};
}
function pvMemFechaC(iso){ const d = parseIso(iso); return `${d.getDate()} ${MES_C[d.getMonth()]}`; }
function pvMemSlots(d){
  return `<ol class="pvmm-slots" style="--n:${d.total}" aria-label="Visitas del mes: ${d.usadas} usadas de ${d.total}">${d.slots.map((s, i)=>{
    const t = s.tipo === "usada" ? "Usada" : s.tipo === "apartada" ? "Apartada" : "Libre";
    const f = s.c ? pvMemFechaC(s.c.fecha) : "";
    return `<li class="pvmm-slot ${s.tipo}" style="--i:${i}"><span class="pvmm-dot">${s.tipo === "usada" ? IC.check : s.tipo === "apartada" ? IC.cal : `<b>${i + 1}</b>`}</span><small>${f || t}</small></li>`;
  }).join("")}</ol>`;
}
const pvRosetaCache = {};
function pvRoseta(n, R, r, dd, rot, color, ancho){
  const key = [n, R, r, dd, rot, color, ancho].join("|"); if(pvRosetaCache[key]) return pvRosetaCache[key];
  const mcd = (a, b)=> b ? mcd(b, a % b) : a;
  const c = R + Math.abs(dd) - r + 2, pasos = 1400, vueltas = Math.PI * 2 * r / mcd(R, r), paths = [];
  for(let k = 0; k < n; k++){
    const a0 = rot * k * Math.PI / 180, ca = Math.cos(a0), sa = Math.sin(a0); let p = "";
    for(let i = 0; i <= pasos; i++){
      const t = i / pasos * vueltas;
      const x = (R - r) * Math.cos(t) + dd * Math.cos((R - r) / r * t), y = (R - r) * Math.sin(t) - dd * Math.sin((R - r) / r * t);
      p += (i ? "L" : "M") + (c + x * ca - y * sa).toFixed(1) + " " + (c + x * sa + y * ca).toFixed(1);
    }
    paths.push(`<path d="${p}"/>`);
  }
  return pvRosetaCache[key] = `<svg viewBox="0 0 ${c * 2} ${c * 2}" fill="none" stroke="${color}" stroke-width="${ancho}" aria-hidden="true">${paths.join("")}</svg>`;
}
const pvLacreForma = (()=>{ let p = ""; const N = 120; for(let i = 0; i <= N; i++){ const a = i / N * Math.PI * 2, r = 44 + 2.4 * Math.sin(a * 7 + .6) + 1.5 * Math.sin(a * 13 + 1.9) + 1.2 * Math.sin(a * 3 + .3); p += (i ? "L" : "M") + (50 + r * Math.cos(a)).toFixed(2) + " " + (50 + r * Math.sin(a)).toFixed(2); } return p + "Z"; })();
let pvLacreN = 0;
function pvMemSello(d){
  const n = Math.max(1, d.total), k = ++pvLacreN;
  return `<div class="pvc2-sello-w" role="img" aria-label="${d.quedan} de ${n} ${n === 1 ? "visita libre" : "visitas libres"} este mes">
    <div class="pvc2-sello" aria-hidden="true">
      <svg class="pvc2-lacre" viewBox="0 0 100 100">
        <defs>
          <radialGradient id="pvLa${k}" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="#C23A50"/><stop offset=".4" stop-color="#861A2E"/><stop offset="1" stop-color="#3A0610"/></radialGradient>
          <radialGradient id="pvLb${k}" cx="64%" cy="70%" r="70%"><stop offset="0" stop-color="#8E1E33"/><stop offset=".6" stop-color="#6A1222"/><stop offset="1" stop-color="#420914"/></radialGradient>
        </defs>
        <path d="${pvLacreForma}" fill="url(#pvLa${k})"/>
        <path d="${pvLacreForma}" fill="none" stroke="rgba(255,190,200,.18)" stroke-width="1" transform="translate(50 50) scale(.9) translate(-50 -50)"/>
        <circle cx="50" cy="50" r="34.5" fill="none" stroke="rgba(255,175,185,.28)" stroke-width="1.4"/>
        <circle cx="50" cy="50" r="33" fill="url(#pvLb${k})"/>
        <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="2.2"/>
      </svg>
      <span class="pvc2-lacre-logo"><i></i></span>
    </div>
  </div>`;
}
const PV_MES_N = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
function pvMemNivel(m){
  const desde = m.desde ? parseIso(m.desde) : new Date(), hoy = new Date();
  const meses = (hoy.getFullYear() - desde.getFullYear()) * 12 + hoy.getMonth() - desde.getMonth();
  const n = desde.getFullYear() <= 2026 ? {t:"Miembro fundador", e:3} : meses >= 24 ? {t:"Socio de honor", e:3} : meses >= 12 ? {t:"Socio distinguido", e:2} : {t:"Socio", e:1};
  n.desde = PV_MES_N[desde.getMonth()] + " " + desde.getFullYear();
  return n;
}
function pvMemCanto(){
  return Array.from({length:9}, (_, i)=> `<span class="pvmm-canto" style="--z:${(-.5 - i * .5).toFixed(1)}px" aria-hidden="true"></span>`).join("");
}
const PV_FIRMA = `<svg class="pvc2-firma-t" viewBox="0 0 120 34" aria-hidden="true"><path d="M6 24C10 8 22 4 24 12C26 20 14 22 12 16C18 26 30 26 36 18C40 12 44 22 48 18C52 14 54 22 58 18C62 14 64 22 70 17C76 12 80 24 88 16C94 10 100 18 114 12"/><path d="M18 29C48 25 80 31 112 24"/></svg>`;
const PV_ESTRELLA = `<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 .6l1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.3-2 3-.3z"/></svg>`;
function pvMemTarjeta(m, cl, d, grande){
  const nivel = pvMemNivel(m);
  const micro1 = "PRESTIGE BARBERSHOP · CÍRCULO PRESTIGE · RETALHULEU · ".repeat(5);
  const micro2 = "SOCIO ACTIVO · PERSONAL E INTRANSFERIBLE · ".repeat(6);
  return `<div class="pvmm-wrap mat-cert${grande ? " grande" : ""}" role="button" tabindex="0" aria-pressed="false" aria-label="Certificado de membresía ${esc(m.plan.nombre)}. Toca para ver el reverso" title="Toca para voltear la tarjeta">
    <div class="pvmm-flip">
      ${pvMemCanto()}
      <article class="pvmm-card pvmm-frente pvc2">
        <span class="pvc2-fondo" aria-hidden="true">${pvRoseta(7, 96, 34, 58, 51.4, "rgba(214,174,87,.09)", .55)}</span>
        <div class="pvc2-marco">
          <span class="pvc2-micro t" aria-hidden="true">${micro1}</span><span class="pvc2-micro b" aria-hidden="true">${micro2}</span>
          <img class="pvc2-agua" src="${LOGO}" alt="" aria-hidden="true">
          <div class="pvc2-med"><img src="${LOGO}" alt="Prestige Barbershop"><div class="pvc2-firma">${PV_FIRMA}<small>Dirección · Prestige</small></div></div>
          <div class="pvc2-txt">
            <p class="pvc2-nivel"><span class="pvc2-est">${PV_ESTRELLA.repeat(nivel.e)}</span><em>${nivel.t}</em><em class="pvc2-desde">Socio desde ${nivel.desde}</em></p>
            <small>Certificado de membresía</small>
            <h3>${esc(m.plan.nombre)}</h3>
            <p class="pvc2-nom">${esc(cl.nombre || "")}</p>
            <p class="pvc2-ser">Nº ${d.codigo}</p>
            <p class="pvc2-microser" aria-hidden="true">${(d.codigo.replace(/-/g, "") + " ").repeat(14)}</p>
          </div>
          <div class="pvc2-arriba"><span class="pvc2-holo" aria-hidden="true"></span><span class="pvc2-estado">Activa</span></div>
          ${pvMemSello(d)}
        </div>
        <span class="pvmm-luz" aria-hidden="true"></span>
      </article>
      <article class="pvmm-card pvmm-reverso" aria-hidden="true">
        <span class="pvmm-guil" aria-hidden="true"></span><span class="pvmm-luz" aria-hidden="true"></span>
        <span class="pvmm-banda"></span>
        <div class="pvmm-firma"><span class="pvmm-firma-l"><i>${esc(cl.nombre || "")}</i></span><span class="pvmm-holo" aria-hidden="true"></span></div>
        <div class="pvmm-rev-b">
          <div class="pvmm-rev-t"><small>Código de socio</small><b>${d.codigo}</b><p>${d.total} × ${esc(d.serv.nombre || m.plan.nombre)} al mes${m.plan.extra ? ` · ${esc(m.plan.extra)}` : ""}</p></div>
          <img class="pvmm-rev-qr" src="${qrUrl(urlBase() + "#mis-citas?socio=" + d.codigo, 200)}" alt="Código QR de socio ${d.codigo}" width="84" height="84" loading="lazy">
        </div>
      </article>
    </div>
  </div>
  <p class="pvmm-pista">${IC.chevR}<span>Toca la tarjeta para ver el reverso</span></p>`;
}
function pvMemUso(m, d){
  return `<div class="pvmm-uso">
    <div class="pvmm-uso-cab">
      <p class="pvmm-quedan"><b>${d.quedan}</b><span>de ${d.total} ${d.total === 1 ? "visita libre" : "visitas libres"}<em>este mes</em></span></p>
      <p class="pvmm-renueva"><small>Se renueva</small><b>${d.dias === 0 ? "Hoy" : d.dias === 1 ? "Mañana" : `En ${d.dias} días`}</b></p>
    </div>
    ${pvMemSlots(d)}
  </div>`;
}
function pvMemSeccion(m, cl){
  const d = pvMemDatos(m);
  return `<section class="pvm-sec">
    <h2 class="pvm-h">Tu membresía</h2>
    ${pvMemTarjeta(m, cl, d, false)}
    ${pvMemUso(m, d)}
    <div class="pvmm-acc">
      <button type="button" class="cl-btn oro" data-mmres title="Abre la reserva con ${esc(d.serv.nombre || "tu servicio")} ya escogido">Usar una visita</button>
      <button type="button" class="cl-btn linea" data-mmver title="Abre todo lo de tu membresía: visitas, beneficios y código de socio">Ver mi membresía</button>
    </div>
  </section>`;
}
function pvMemReservar(m){
  const d = pvMemDatos(m);
  S.booking = nuevaReserva();
  if(d.serv && d.serv.id) S.booking.items = [{servicio:d.serv, etiqueta:""}];
  closeSheet();
  S.wizardStep = S.booking.items.length ? 2 : 1; S.lastStep = 0; go("agendar");
}
function pvMemHoja(m, cl){
  const d = pvMemDatos(m);
  const wa = t=> waLink(S.config.whatsapp, t);
  const fila = (s, i)=>{
    const c = s.c, b = c && c.barberos ? c.barberos.nombre : "";
    const txt = s.tipo === "usada" ? (c ? `${mayus(fmtFechaLarga(c.fecha))}${b ? ` con ${esc(primerNombre(b))}` : ""}` : "Ya la usaste este mes")
      : s.tipo === "apartada" ? `${mayus(fmtFechaLarga(c.fecha))} a las ${h12(c.hora_inicio)}${b ? ` con ${esc(primerNombre(b))}` : ""}`
      : "Disponible para cuando quieras";
    return `<li class="pvmm-v ${s.tipo}"><span class="pvmm-dot">${s.tipo === "usada" ? IC.check : s.tipo === "apartada" ? IC.cal : `<b>${i + 1}</b>`}</span><div><b>Visita ${i + 1} · ${s.tipo === "usada" ? "Usada" : s.tipo === "apartada" ? "Apartada" : "Libre"}</b><small>${txt}</small></div></li>`;
  };
  const sh = openSheet(`<div class="pvmm">
    <p class="cl-mini">Tu membresía</p>
    ${pvMemTarjeta(m, cl, d, true)}
    <div class="pvmm-cifras">
      <div><b>${d.usadas}</b><small>${d.usadas === 1 ? "Usada" : "Usadas"}</small></div>
      <div><b>${d.quedan}</b><small>${d.quedan === 1 ? "Libre" : "Libres"}</small></div>
      <div><b>${d.dias ?? "—"}</b><small>${d.dias === 1 ? "Día para renovar" : "Días para renovar"}</small></div>
    </div>
    <h4 class="pvmm-h">Tus visitas de este mes</h4>
    <ol class="pvmm-lista">${d.slots.map(fila).join("")}</ol>
    <h4 class="pvmm-h">Tu plan incluye</h4>
    <ul class="pvmm-inc">
      <li>${IC.scissors}<span><b>${d.total} × ${esc(d.serv.nombre || "servicio")}</b>${d.precio ? `Cada uno vale ${money(d.precio)} por separado` : ""}</span></li>
      ${m.plan.extra ? `<li>${IC.gift}<span><b>${esc(m.plan.extra)}</b>Parte de tu plan cada mes</span></li>` : ""}
      <li>${IC.cal}<span><b>Reservas desde tu celular</b>Escoges barbero y hora en un minuto</span></li>
    </ul>
    <div class="pvmm-ahorro"><span>Pagas <b>${money(m.plan.precio)}</b> al mes</span><span>Ahorras <b>${money(d.ahorro)}</b> si usas tus ${d.total} visitas</span></div>
    <div class="pvmm-codigo"><div><small>Código de socio</small><b>${d.codigo}</b><span>Muéstralo en recepción si te lo piden.</span></div><img src="${qrUrl(urlBase() + "#mis-citas?socio=" + d.codigo, 200)}" alt="Código QR de socio ${d.codigo}" width="96" height="96" loading="lazy"></div>
    <p class="pvmm-nota">Se renueva el ${esc(fmtFechaLarga(m.hasta).toLowerCase())}. Las visitas que no uses no pasan al mes siguiente.</p>
    <div class="pvmm-btns">
      <button type="button" class="cl-btn oro" id="mmUsar" title="Abre la reserva con ${esc(d.serv.nombre || "tu servicio")} ya escogido">Usar una visita</button>
      <a class="cl-btn linea" href="${wa(`Hola, soy ${cl.nombre || ""}. Quiero cambiar mi membresía ${m.plan.nombre}.`)}" target="_blank" rel="noopener" title="Escribe a la barbería por WhatsApp para cambiar de plan">Cambiar de plan</a>
      <a class="cl-btn linea" href="${wa(`Hola, soy ${cl.nombre || ""}. Tengo una pregunta sobre mi membresía ${m.plan.nombre}.`)}" target="_blank" rel="noopener" title="Escribe a la barbería por WhatsApp">Preguntar por WhatsApp</a>
    </div>
  </div>`, sh=>{ $("#mmUsar", sh).onclick = ()=> pvMemReservar(m); });
  sh.classList.add("sh-mm");
}
document.addEventListener("click", e=>{
  const v = e.target.closest("[data-mmver]"), r = e.target.closest("[data-mmres]");
  if(!v && !r) return;
  const m = S.membresiaCliente, cl = S.cliente; if(!m || !cl) return;
  if(v) pvMemHoja(m, cl); else pvMemReservar(m);
});

function pvQrZoom(img){
  if(document.querySelector(".pvqz")) return;
  const EO = "cubic-bezier(.23,1,.32,1)";
  const r0 = img.getBoundingClientRect();
  const grande = img.src.replace(/size=\d+x\d+/, "size=640x640");
  const capa = document.createElement("div");
  capa.className = "pvqz"; capa.setAttribute("role", "dialog"); capa.setAttribute("aria-modal", "true"); capa.setAttribute("aria-label", img.alt || "Código QR");
  capa.innerHTML = `<div class="pvqz-f"></div><figure class="pvqz-p"><img src="${grande}" alt="${esc(img.alt || "Código QR")}"></figure>${img.alt ? `<p class="pvqz-t">${esc(img.alt)}</p>` : ""}<button type="button" class="circ pvqz-x" aria-label="Cerrar" title="Cierra el código (Esc)">${IC.x}</button>`;
  const prevOv = document.body.style.overflow;
  document.body.appendChild(capa); document.body.style.overflow = "hidden";
  const plato = capa.querySelector(".pvqz-p"), fondo = capa.querySelector(".pvqz-f"), resto = capa.querySelectorAll(".pvqz-t,.pvqz-x");
  const r1 = plato.getBoundingClientRect();
  const desde = `translate(${(r0.left + r0.width / 2) - (r1.left + r1.width / 2)}px,${(r0.top + r0.height / 2) - (r1.top + r1.height / 2)}px) scale(${Math.max(.05, r0.width / r1.width)})`;
  const anima = !REDUCED && plato.animate;
  if(anima){
    plato.animate([{transform:desde, opacity:.6}, {transform:"none", opacity:1}], {duration:360, easing:EO});
    fondo.animate([{opacity:0}, {opacity:1}], {duration:260, easing:EO});
    resto.forEach(x=> x.animate([{opacity:0, transform:"translateY(6px)"}, {opacity:1, transform:"none"}], {duration:260, delay:140, easing:EO, fill:"backwards"}));
  } else if(plato.animate){ capa.animate([{opacity:0}, {opacity:1}], {duration:200}); }
  let cerrando = false;
  const cerrar = ()=>{
    if(cerrando) return; cerrando = true;
    document.removeEventListener("keydown", tecla, true);
    const fin = ()=>{ capa.remove(); document.body.style.overflow = prevOv; try{ img.focus({preventScroll:true}); }catch(_){} };
    if(!anima){ if(capa.animate){ capa.animate([{opacity:1}, {opacity:0}], {duration:150}).onfinish = fin; } else fin(); return; }
    const r2 = img.getBoundingClientRect(), r3 = plato.getBoundingClientRect();
    const hacia = `translate(${(r2.left + r2.width / 2) - (r3.left + r3.width / 2)}px,${(r2.top + r2.height / 2) - (r3.top + r3.height / 2)}px) scale(${Math.max(.05, r2.width / r3.width)})`;
    resto.forEach(x=> x.animate([{opacity:1}, {opacity:0}], {duration:140, easing:EO, fill:"forwards"}));
    fondo.animate([{opacity:1}, {opacity:0}], {duration:240, easing:EO, fill:"forwards"});
    plato.animate([{transform:"none", opacity:1}, {transform:hacia, opacity:.6}], {duration:270, easing:EO, fill:"forwards"}).onfinish = fin;
  };
  const tecla = e=>{ if(e.key === "Escape"){ e.stopPropagation(); e.preventDefault(); cerrar(); } };
  document.addEventListener("keydown", tecla, true);
  capa.addEventListener("click", cerrar);
  setTimeout(()=> capa.querySelector(".pvqz-x").focus({preventScroll:true}), 50);
}
document.addEventListener("click", e=>{
  const img = e.target.closest && e.target.closest("img[src*='qrserver.com']");
  if(!img || img.closest(".pvqz")) return;
  e.preventDefault(); e.stopPropagation(); pvQrZoom(img);
}, true);
document.addEventListener("keydown", e=>{
  if(e.key !== "Enter" && e.key !== " ") return;
  const img = e.target.closest && e.target.closest("img[src*='qrserver.com']");
  if(!img || img.closest(".pvqz")) return;
  e.preventDefault(); pvQrZoom(img);
});

(function(){
  const fino = matchMedia("(hover:hover) and (pointer:fine)");
  const voltear = w=>{ const v = !w.classList.contains("volteada"); w.classList.toggle("volteada", v); w.setAttribute("aria-pressed", String(v)); const f = w.querySelector(".pvmm-frente"), r = w.querySelector(".pvmm-reverso"); if(f) f.setAttribute("aria-hidden", String(v)); if(r) r.setAttribute("aria-hidden", String(!v)); w.title = v ? "Toca para ver el frente" : "Toca para voltear la tarjeta"; const p = w.nextElementSibling; if(p && p.classList.contains("pvmm-pista")) p.querySelector("span").textContent = v ? "Toca la tarjeta para ver el frente" : "Toca la tarjeta para ver el reverso"; };
  document.addEventListener("click", e=>{
    const w = e.target.closest && e.target.closest(".pvmm-wrap"); if(!w) return;
    voltear(w);
  });
  document.addEventListener("keydown", e=>{
    if(e.key !== "Enter" && e.key !== " ") return;
    const w = e.target.closest && e.target.closest(".pvmm-wrap"); if(!w || e.target !== w) return;
    e.preventDefault(); voltear(w);
  });
  document.addEventListener("pointermove", e=>{
    if(!fino.matches || REDUCED || e.pointerType !== "mouse") return;
    const w = e.target.closest && e.target.closest(".pvmm-wrap"); if(!w) return;
    const r = w.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    w.style.setProperty("--rx", ((.5 - y) * 10).toFixed(2) + "deg");
    w.style.setProperty("--ry", ((x - .5) * 14).toFixed(2) + "deg");
    w.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
    w.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
    w.style.setProperty("--sx", ((.5 - x) * 18).toFixed(1) + "px");
    w.style.setProperty("--sy", (10 + (.5 - y) * 12).toFixed(1) + "px");
    w.classList.add("mira");
  }, {passive:true});
  document.addEventListener("pointerout", e=>{
    const w = e.target.closest && e.target.closest(".pvmm-wrap"); if(!w || (e.relatedTarget && w.contains(e.relatedTarget))) return;
    w.classList.remove("mira"); w.style.setProperty("--rx", "0deg"); w.style.setProperty("--ry", "0deg"); w.style.setProperty("--sx", "0px"); w.style.setProperty("--sy", "10px");
  });
})();

(function(){
  if(!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("vista"); io.unobserve(e.target); } }); }, {threshold:.45});
  const mirar = ()=> document.querySelectorAll(".pvmm-wrap:not([data-io])").forEach(w=>{ w.dataset.io = "1"; w.classList.add("espera"); io.observe(w); });
  new MutationObserver(()=> requestAnimationFrame(mirar)).observe(document.documentElement, {childList:true, subtree:true});
  mirar();
})();

(function(){
  let pend = false;
  const mover = ()=>{ pend = false; const H = innerHeight; document.querySelectorAll(".pvmm-wrap:not(.mira)").forEach(w=>{ const r = w.getBoundingClientRect(); if(r.bottom < 0 || r.top > H) return; const p = Math.min(1, Math.max(0, (r.top + r.height / 2) / H)); w.style.setProperty("--gx", (p * 100).toFixed(1) + "%"); w.style.setProperty("--gy", (100 - p * 100).toFixed(1) + "%"); }); };
  addEventListener("scroll", ()=>{ if(!pend){ pend = true; requestAnimationFrame(mover); } }, {passive:true, capture:true});
})();

(function(){
  const sel = ".pvs-fila,.pvs-x,.cl-fila";
  const soltar = el=> setTimeout(()=> el.classList.remove("toca"), 140);
  document.addEventListener("pointerdown", e=>{
    const el = e.target.closest && e.target.closest(sel); if(!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--tx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
    el.style.setProperty("--ty", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    el.classList.add("toca");
    const fin = ()=>{ soltar(el); removeEventListener("pointerup", fin, true); removeEventListener("pointercancel", fin, true); };
    addEventListener("pointerup", fin, true); addEventListener("pointercancel", fin, true);
  }, {passive:true});
})();
