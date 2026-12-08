const PR_SOL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
const PR_LUNA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
const PR_POSTE = '<svg viewBox="0 0 40 80" aria-hidden="true"><defs><clipPath id="prPo"><rect x="11" y="14" width="18" height="52" rx="4"/></clipPath></defs><rect x="8" y="8" width="24" height="7" rx="2" fill="#E5E5E5"/><circle cx="20" cy="6" r="5" fill="#E5E5E5"/><rect x="11" y="14" width="18" height="52" rx="4" fill="#f4efe6"/><g clip-path="url(#prPo)"><g class="pr-rayas"><path d="M0 0l40 -20v10L0 10z" fill="#B3262B"/><path d="M0 14l40 -20v8L0 22z" fill="#25408F"/><path d="M0 28l40 -20v10L0 38z" fill="#B3262B"/><path d="M0 42l40 -20v8L0 50z" fill="#25408F"/><path d="M0 56l40 -20v10L0 66z" fill="#B3262B"/><path d="M0 70l40 -20v8L0 78z" fill="#25408F"/><path d="M0 84l40 -20v10L0 94z" fill="#B3262B"/><path d="M0 98l40 -20v8L0 106z" fill="#25408F"/></g></g><rect x="8" y="65" width="24" height="7" rx="2" fill="#E5E5E5"/></svg>';

function iniciarTema(){
  const b = document.getElementById("temaBtn"); if(!b) return;
  const pintar = ()=>{ const t = document.documentElement.dataset.tema; b.innerHTML = t === "claro" ? PR_LUNA : PR_SOL; b.setAttribute("aria-label", t === "claro" ? "Cambiar a modo oscuro" : "Cambiar a modo claro"); };
  pintar();
  b.onclick = ()=>{
    const t = document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = t;
    try{ localStorage.setItem("prestige_tema2", t); }catch(e){}
    pintar();
  };
}

function escucharDemo(){
  window.addEventListener("prestige-cambio", e=>{
    const p = e.detail || {};
    if(p.eventType === "RESET"){ location.reload(); return; }
    if(p.table === "citas" && S.route !== "admin"){
      S.citasAt = 0;
      cargarCitasRango(true).then(()=>{
        if(S.route === "espacios") renderEspacios($("#app"));
        else if(S.route === "inicio") refrescarEspaciosInicio();
      }).catch(()=>{});
    }
  });
  document.addEventListener("click", e=>{
    const a = e.target.closest('a[href*="wa.me/"],a[href*="api.whatsapp.com"]'); if(!a) return;
    e.preventDefault(); e.stopPropagation();
    let txt = "";
    try{ txt = new URL(a.href).searchParams.get("text") || ""; }catch(err){}
    const num = (a.href.match(/wa\.me\/(\d+)/) || [])[1] || "";
    openSheet(`<h3>${IC.wa} Así se abriría WhatsApp</h3>
      <p class="sub">En la página real este botón abre WhatsApp${num ? " con el +" + esc(num.replace(/^502/, "502 ")) : ""} y el mensaje ya escrito. En esta demo no se envía nada.</p>
      ${txt ? `<div class="wa-sim"><span>${esc(txt).replace(/\n/g, "<br>")}</span><i>${ahoraHHMM()} ✓✓</i></div>` : ""}
      <div class="sh-actions"><button class="pill pill-white" id="waOk">Entendido</button></div>`, sh=> $("#waOk", sh).onclick = closeSheet);
  }, true);
}

function chocaCitas(citas, m, f, barberoId){
  const bs = S.barberos || [];
  const ocupa = id => citas.some(c=> c.estado !== "cancelada" && (id == null || c.barbero_id == null || c.barbero_id === id) && m < toMin(c.hora_fin) && f > toMin(c.hora_inicio));
  if(!bs.length) return ocupa(null);
  if(barberoId) return ocupa(barberoId);
  return bs.every(b=> ocupa(b.id));
}

function barberoDe(id){ return (S.barberos || []).find(b=> b.id === id) || null; }
function monograma(b, cls=""){
  return `<span class="mono ${cls}" style="--bc:${esc(b.color || "#E5E5E5")}">${b.foto_url ? `<img src="${esc(b.foto_url)}" alt="">` : esc((b.nombre || "?")[0])}</span>`;
}
function selectorBarbero(selId, attr){
  const bs = S.barberos || []; if(!bs.length) return "";
  return `<div class="barb-sel" role="radiogroup" aria-label="Barbero">
    <button class="bs-op ${selId ? "" : "on"}" data-${attr}="" role="radio" aria-checked="${selId ? "false" : "true"}"><span class="mono any">${IC.users}</span><span><b>Cualquiera</b><small>El primero libre</small></span></button>
    ${bs.map(b=>`<button class="bs-op ${selId === b.id ? "on" : ""}" data-${attr}="${b.id}" role="radio" aria-checked="${selId === b.id}">${monograma(b)}<span><b>${esc(b.nombre)}</b><small>${esc(b.titulo || "")}</small></span></button>`).join("")}
  </div>`;
}
function barberoBadge(id){
  const b = barberoDe(id); if(!b) return "";
  return `<span class="badge barb" style="--bc:${esc(b.color)}"><i></i>${esc(b.nombre)}</span>`;
}
function filtrarPorBarbero(grupos){ return S.admBarb ? grupos.filter(g=> g.barbero_id === S.admBarb) : grupos; }
function filtroBarberosHtml(){
  const bs = S.barberos || []; if(!bs.length) return "";
  return `<div class="fchips barb-f" id="barbF"><button class="chip ${S.admBarb ? "" : "on"}" data-fb="">Todo el equipo</button>${bs.map(b=>`<button class="chip ${S.admBarb === b.id ? "on" : ""}" data-fb="${b.id}"><i class="dotb" style="--bc:${esc(b.color)}"></i>${esc(b.nombre)}</button>`).join("")}</div>`;
}
function cablearFiltroBarberos(box){
  const f = $("#barbF", box); if(!f) return;
  f.onclick = e=>{ const b = e.target.closest("[data-fb]"); if(!b) return; S.admBarb = b.dataset.fb ? Number(b.dataset.fb) : null; pintarTab(); };
}

function proximoLibreDe(barberoId, dur){
  for(const d of diasVentana(7)){
    if(!d.disponible) continue;
    const s = calcularSlots(d.iso, dur, null, barberoId).find(x=> !x.ocupado);
    if(s) return {iso:d.iso, hora:s.hora};
  }
  return null;
}
function cuandoTxt(p){
  if(!p) return "Sin espacios esta semana";
  const hoy = isoDate(new Date()), m = new Date(); m.setDate(m.getDate() + 1);
  if(p.iso === hoy) return "Libre hoy · " + p.hora;
  if(p.iso === isoDate(m)) return "Libre mañana · " + p.hora;
  return "Libre el " + fmtFecha(p.iso).toLowerCase() + " · " + p.hora;
}

document.addEventListener("click", e=>{
  const b = e.target.closest("[data-conbarb]"); if(!b) return;
  S.booking = nuevaReserva(); S.booking.barbero = barberoDe(Number(b.dataset.conbarb)); S.wizardStep = 1; S.lastStep = 0; go("agendar");
});

function libresDelDia(iso, dur){
  return (S.barberos || []).map(b=> ({barbero:b, horas: calcularSlots(iso, dur, null, b.id).filter(s=> !s.ocupado).map(s=> s.hora)}));
}
function diaConEspacios(desde=0){
  const dur = 45;
  for(const d of diasVentana(8).slice(desde)){
    if(!d.disponible) continue;
    if(libresDelDia(d.iso, dur).some(x=> x.horas.length)) return d.iso;
  }
  return null;
}
function nombreDia(iso){
  const hoy = isoDate(new Date()), m = new Date(); m.setDate(m.getDate() + 1);
  if(iso === hoy) return "hoy";
  if(iso === isoDate(m)) return "mañana";
  return fmtFecha(iso).toLowerCase();
}
document.addEventListener("click", e=>{
  const t = e.target.closest("[data-espacio]"); if(!t) return;
  const [iso, bid, h] = t.dataset.espacio.split("|");
  hojaServicioEspacio(iso, Number(bid), h);
});
function hojaServicioEspacio(iso, bid, h){
  const b = barberoDe(bid);
  const caben = S.servicios.filter(s=> s.categoria !== "Extras" && calcularSlots(iso, s.duracion_minutos, null, bid).some(x=> x.hora === h && !x.ocupado));
  openSheet(`<h3>${esc(nombreDia(iso).replace(/^./, c=> c.toUpperCase()))} a las ${h} con ${esc(b ? b.nombre : "el equipo")}</h3><p class="sub">¿Qué te vas a hacer?</p>
    <div class="esp-servs">${caben.map(s=>`<button class="svc-row" data-espserv="${s.id}"><span class="nm">${esc(s.nombre)}<small>${durTxt(s.duracion_minutos)} · termina ${addMin(h, s.duracion_minutos)}</small></span><span class="rt"><span class="pr">${precioHtml(s)}</span></span></button>`).join("") || `<div class="empty-note">Ese espacio ya no alcanza. Elige otra hora.</div>`}</div>`, sh=>{
    sh.onclick = e=>{
      const x = e.target.closest("[data-espserv]"); if(!x) return;
      const s = S.servicios.find(v=> String(v.id) === x.dataset.espserv);
      S.booking = nuevaReserva(); S.booking.items = [{clave:uid(), servicio:s, etiqueta:""}]; S.booking.barbero = b; S.booking.fecha = iso; S.booking.hora = h; S.booking.sorprende = true;
      closeSheet(); S.wizardStep = pasosReserva().indexOf("datos") + 1; S.lastStep = 0; go("agendar");
    };
  });
}

async function revisarBeneficios(b){
  const t = soloDigitos(b.telefono);
  const prev = JSON.stringify(b.benef || null);
  if(t.length < 8){ b.benef = (Number(S.config.promo_apertura) > 0) ? {tipo:"promo", pct:Number(S.config.promo_apertura), provisional:true} : null; }
  else{
    if(S._benefTel === t && S._benef !== undefined) b.benef = S._benef;
    else{
      let benef = null;
      try{
        const {data} = await sb.rpc("mis_datos", {p_telefono: t});
        if(data && data.membresia && data.membresia.quedan > 0) benef = {tipo:"membresia", nombre:data.membresia.plan.nombre, servicio_id:data.membresia.plan.servicio_id, quedan:data.membresia.quedan};
        else if(!data || !(data.citas || []).some(c=> c.estado === "completada")) benef = Number(S.config.promo_apertura) > 0 ? {tipo:"promo", pct:Number(S.config.promo_apertura)} : null;
      }catch(e){}
      S._benefTel = t; S._benef = benef; b.benef = benef;
    }
  }
  if(JSON.stringify(b.benef || null) === prev) return;
  const caja = $("#benefLineas"), tot = $(".sum-card .sum-row.total b");
  const precioServ = sumaPrecio(b.items), precio = precioServ + sumaProductos(b.productos);
  if(caja) caja.outerHTML = lineasBeneficio(b, precioServ);
  if(tot) tot.textContent = money(precio - beneficioMonto(b, precioServ));
}
function beneficioMonto(b, precioServ){
  const x = b.benef; if(!x) return 0;
  if(x.tipo === "membresia"){ const it = b.items.find(i=> i.servicio.id === x.servicio_id); return it ? Number(it.servicio.precio) || 0 : 0; }
  if(x.tipo === "promo"){ const base = b.items.filter(i=> i.servicio.categoria !== "Extras").reduce((a,i)=> a + (Number(i.servicio.precio) || 0), 0); return Math.round(base * x.pct) / 100; }
  return 0;
}
function lineasBeneficio(b, precioServ){
  const x = b.benef, m = beneficioMonto(b, precioServ);
  if(!x || !m) return `<div id="benefLineas"></div>`;
  const txt = x.tipo === "membresia" ? `Membresía «${esc(x.nombre)}» · te quedan ${x.quedan}` : `Promo de apertura · ${x.pct}% en tu primer corte${x.provisional ? " (si es tu primera vez)" : ""}`;
  return `<div id="benefLineas"><div class="sum-row benef"><span>${IC.gift} ${txt}</span><b>−${money(m)}</b></div></div>`;
}

async function usarMembresia(g){
  try{
    const {data:v} = await sb.from("visitas").select("*").eq("id", g.key).maybeSingle();
    if(!v || !v.membresia_id) return;
    const {data:m} = await sb.from("membresias").select("*").eq("id", v.membresia_id).maybeSingle();
    if(m) await sb.from("membresias").update({usados:(Number(m.usados) || 0) + 1}).eq("id", m.id);
  }catch(e){ console.error(e); }
}

document.addEventListener("click", e=>{
  const b = e.target.closest("[data-quieroplan]"); if(!b) return;
  const p = (S.planes || []).find(x=> String(x.id) === b.dataset.quieroplan); if(!p) return;
  const l = leerLocal();
  openSheet(`<h3>Membresía «${esc(p.nombre)}»</h3><p class="sub">${money(p.precio)} al mes. Déjanos tus datos y en la barbería te la activan en tu próxima visita.</p>
    <div class="field"><label for="mbNom">Nombre completo</label><input id="mbNom" autocomplete="name" value="${esc(l.nombre || "")}"></div>
    <div class="field"><label for="mbTel">WhatsApp</label><input id="mbTel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(l.telefono || "")}"></div>
    <button class="pill pill-white pill-block" id="mbOk">Pedir mi membresía</button>`, sh=>{
    $("#mbOk", sh).onclick = async ()=>{
      const nom = $("#mbNom", sh).value.trim(), tel = soloDigitos($("#mbTel", sh).value);
      if(nom.length < 2) return toast("Escribe tu nombre");
      if(tel.length < 8) return toast("Revisa tu WhatsApp");
      $("#mbOk", sh).disabled = true;
      let {data:cl} = await sb.from("clientes").select("*").eq("telefono", tel).maybeSingle();
      if(!cl){ const r = await sb.from("clientes").insert({nombre:nom, telefono:tel, codigo_referido:genCodigo(nom)}).select().single(); cl = r.data; }
      await sb.from("membresias").insert({cliente_id:cl.id, plan_id:p.id, desde:null, hasta:null, usados:0, activa:false, estado:"solicitada"});
      guardarLocal({nombre:nom, telefono:tel});
      closeSheet(); toast("¡Listo! Te la activan en la barbería");
    };
  });
});

function tarjetaSellos(cl, pts, meta){
  const n = Math.min(pts, meta), premios = Math.floor(pts / meta);
  const enCiclo = pts >= meta ? meta : pts % meta;
  const link = urlBase() + "#mis-citas";
  return `<div class="tarjeta-pr" aria-label="Tarjeta de sellos: ${enCiclo} de ${meta}">
    <div class="tp-top"><img src="${LOGO}" alt="Prestige Barbershop"></div>
    <div class="tp-sellos">${Array.from({length:meta}, (_,i)=>`<span class="${i < enCiclo ? "on" : ""}" style="--i:${i}">${i < enCiclo ? `<img src="${LOGO}" alt="">` : ""}</span>`).join("")}</div>
    <div class="tp-datos"><div><small>NOMBRE</small><b>${esc(primerNombre(cl.nombre))}</b></div><div><small>PREMIOS</small><b>${premios} ${premios === 1 ? "premio" : "premios"}</b></div></div>
    <div class="tp-qr"><img src="${qrUrl(link + "?c=" + encodeURIComponent(cl.codigo_referido || cl.telefono || ""), 220)}" alt="Código QR de tu tarjeta" loading="lazy"></div>
  </div>
  <p class="tp-txt">${pts >= meta ? `¡Tienes un premio! ${esc(S.config.premio_texto || "")}. Pídelo en tu próxima visita.` : `Te faltan ${meta - enCiclo} ${meta - enCiclo === 1 ? "sello" : "sellos"}: ${esc(S.config.premio_texto || "tu premio")}.`}</p>
  <div class="tp-wallet"><button class="wal" data-wallet="apple">${IC.apple}<span><small>Agregar a</small>Apple Wallet</span></button><button class="wal" data-wallet="google"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M21 7H3V5h18v2zm0 4H3V9h18v2zm-6 4H3v-2h12v2zm6 4H3v-2h18v2z"/></svg><span><small>Agregar a</small>Google Wallet</span></button></div>`;
}
document.addEventListener("click", e=>{
  const w = e.target.closest("[data-wallet]"); if(!w) return;
  openSheet(`<h3>Tu tarjeta en el celular</h3><p class="sub">En la versión real, la tarjeta se guarda en ${w.dataset.wallet === "apple" ? "Apple Wallet" : "Google Wallet"} y los sellos se suman solos cuando el barbero marca tu corte como listo. En esta demo es una vista de muestra.</p><div class="sh-actions"><button class="pill pill-white" id="wOk">Entendido</button></div>`, sh=> $("#wOk", sh).onclick = closeSheet);
});

async function tabEquipo(box){
  const ini = new Date(); ini.setDate(1);
  const desde = isoDate(ini), hasta = isoDate(new Date());
  const {data:citas} = await sb.from("citas").select("barbero_id,estado,servicios(precio)").gte("fecha", desde).lte("fecha", hasta);
  const {data:todos} = await sb.from("barberos").select("*").order("orden");
  const st = {};
  (citas || []).forEach(c=>{ const k = c.barbero_id; st[k] = st[k] || {n:0, q:0, falta:0}; if(c.estado === "completada"){ st[k].n++; st[k].q += Number((c.servicios || {}).precio) || 0; } if(c.estado === "no_asistio") st[k].falta++; });
  const totalQ = Object.values(st).reduce((a,x)=> a + x.q, 0);
  box.innerHTML = `${tsum("Servicios del equipo este mes", money(totalQ), `${(todos||[]).filter(b=> b.activo).length} barberos activos`)}
    <section class="grp">${grpHd("Barberos", `<button class="pill pill-white pill-sm" id="eqNuevo">${IC.plus} Agregar</button>`)}
    ${(todos || []).map((b,i)=>{ const x = st[b.id] || {n:0, q:0, falta:0}, com = Number(b.comision) || 50;
      return `<div class="eq-row" style="--i:${i}">
        ${monograma(b)}
        <div class="eq-b"><b>${esc(b.nombre)}${b.activo ? "" : ` <span class="badge bad">Inactivo</span>`}</b><span>${esc(b.titulo || "")}</span></div>
        <div class="eq-n"><small>Cortes</small><b>${x.n}</b></div>
        <div class="eq-n"><small>Generó</small><b>${money(x.q)}</b></div>
        <div class="eq-n"><small>Le toca (${com}%)</small><b>${money(Math.round(x.q * com) / 100)}</b></div>
        <button class="circ" data-eqedit="${b.id}" aria-label="Editar a ${esc(b.nombre)}" title="Editar">${IC.gear}</button>
      </div>`; }).join("")}</section>
    <p class="side-sub" style="margin-top:12px">Cuenta solo los servicios marcados como «Listo» desde el 1 de este mes.</p>`;
  $("#eqNuevo", box).onclick = ()=> hojaBarbero(null);
  box.querySelectorAll("[data-eqedit]").forEach(b=> b.onclick = ()=> hojaBarbero((todos || []).find(x=> String(x.id) === b.dataset.eqedit)));
}
function hojaBarbero(b){
  const v = b || {nombre:"", titulo:"", bio:"", color:"#E5E5E5", activo:true, comision:50};
  openSheet(`<h3>${b ? "Editar a " + esc(b.nombre) : "Nuevo barbero"}</h3>
    <div class="grid2"><div class="field"><label>Nombre</label><input id="bNom" value="${esc(v.nombre)}"></div><div class="field"><label>Especialidad</label><input id="bTit" value="${esc(v.titulo || "")}" placeholder="Ej. Fades y texturas"></div></div>
    <div class="field"><label>Presentación corta</label><textarea id="bBio">${esc(v.bio || "")}</textarea></div>
    <div class="grid2"><div class="field"><label>Color en la agenda</label><input id="bCol" type="color" value="${esc(v.color || "#E5E5E5")}"></div><div class="field"><label>Comisión (%)</label><input id="bCom" type="number" min="0" max="100" value="${Number(v.comision) || 50}"></div></div>
    <label class="sw-row"><span>Recibe citas</span><input type="checkbox" id="bAct" ${v.activo ? "checked" : ""}></label>
    <button class="pill pill-white pill-block" id="bOk">Guardar</button>`, sh=>{
    $("#bOk", sh).onclick = async ()=>{
      const o = {nombre:$("#bNom", sh).value.trim(), titulo:$("#bTit", sh).value.trim(), bio:$("#bBio", sh).value.trim(), color:$("#bCol", sh).value, comision:Number($("#bCom", sh).value) || 0, activo:$("#bAct", sh).checked};
      if(o.nombre.length < 2) return toast("Escribe el nombre");
      if(b) await sb.from("barberos").update(o).eq("id", b.id); else await sb.from("barberos").insert({...o, orden:(S.barberos || []).length + 1});
      closeSheet(); toast("Guardado"); await cargarDatosBase(); pintarTab();
    };
  });
}

async function tabMembresias(box){
  const [{data:planes}, {data:mems}] = await Promise.all([sb.from("membresia_planes").select("*").order("precio"), sb.from("membresias").select("*, clientes(id,nombre,telefono)").order("creado_en", {ascending:false})]);
  const hoy = isoDate(new Date());
  const activas = (mems || []).filter(m=> m.activa && m.hasta >= hoy), pend = (mems || []).filter(m=> !m.activa && m.estado === "solicitada");
  const plan = id => (planes || []).find(p=> p.id === id) || {};
  const mensual = activas.reduce((a,m)=> a + (Number(plan(m.plan_id).precio) || 0), 0);
  box.innerHTML = `${tsum("Ingreso fijo por membresías", money(mensual) + " / mes", `${activas.length} ${activas.length === 1 ? "socio activo" : "socios activos"}`)}
    ${pend.length ? `<section class="grp">${grpHd("Pidieron membresía")}${pend.map((m,i)=>`<div class="rc" style="--i:${i}"><span class="av">${esc(iniciales((m.clientes || {}).nombre))}</span><div class="rc-b"><b>${esc((m.clientes || {}).nombre || "Cliente")}</b><span>${esc(plan(m.plan_id).nombre || "")} · ${money(plan(m.plan_id).precio)}</span></div><button class="pill pill-white pill-sm" data-mbact="${m.id}">Cobrar y activar</button></div>`).join("")}</section>` : ""}
    <section class="grp">${grpHd("Socios", `<button class="pill pill-ghost pill-sm" id="mbNuevo">${IC.plus} Nuevo socio</button>`)}
      ${activas.length ? activas.map((m,i)=>{ const p = plan(m.plan_id), q = Math.max(0, p.usos_mes - (m.usados || 0)); return `<div class="rc" style="--i:${i}"><span class="av">${esc(iniciales((m.clientes || {}).nombre))}</span><div class="rc-b"><b>${esc((m.clientes || {}).nombre || "Cliente")}</b><span>${esc(p.nombre)} · le quedan ${q} de ${p.usos_mes} · vence ${fmtFecha(m.hasta)}</span></div>${m.hasta <= isoDate(new Date(Date.now() + 5 * 864e5)) ? `<button class="pill pill-ghost pill-sm" data-mbren="${m.id}">Renovar</button>` : `<span class="badge ok">Activa</span>`}</div>`; }).join("") : `<div class="adm-empty">Aún no hay socios.</div>`}
    </section>
    <section class="grp">${grpHd("Planes")}
      ${(planes || []).map((p,i)=>`<div class="rc" style="--i:${i}"><span class="av">${IC.gift}</span><div class="rc-b"><b>${esc(p.nombre)}</b><span>${money(p.precio)} al mes · ${p.usos_mes} visitas · ${esc((S.servicios.find(s=> s.id === p.servicio_id) || {}).nombre || "")}</span></div><button class="circ" data-plan="${p.id}" aria-label="Editar plan">${IC.gear}</button></div>`).join("")}
    </section>`;
  const activar = async (id)=>{ const d = new Date(); d.setDate(d.getDate() + 30); await sb.from("membresias").update({activa:true, estado:"activa", desde:hoy, hasta:isoDate(d), usados:0}).eq("id", id); toast("Membresía activa por 30 días"); pintarTab(); };
  box.querySelectorAll("[data-mbact]").forEach(b=> b.onclick = ()=> activar(b.dataset.mbact));
  box.querySelectorAll("[data-mbren]").forEach(b=> b.onclick = ()=> activar(b.dataset.mbren));
  box.querySelectorAll("[data-plan]").forEach(b=> b.onclick = ()=> hojaPlan((planes || []).find(p=> String(p.id) === b.dataset.plan)));
  $("#mbNuevo", box).onclick = ()=> hojaNuevoSocio(planes || []);
}
function hojaPlan(p){
  openSheet(`<h3>Plan «${esc(p.nombre)}»</h3>
    <div class="field"><label>Nombre</label><input id="plNom" value="${esc(p.nombre)}"></div>
    <div class="grid2"><div class="field"><label>Precio al mes (Q)</label><input id="plPre" type="number" min="0" value="${p.precio}"></div><div class="field"><label>Visitas al mes</label><input id="plUso" type="number" min="1" value="${p.usos_mes}"></div></div>
    <div class="field"><label>Servicio incluido</label><select id="plSer">${S.servicios.filter(s=> s.categoria !== "Extras").map(s=>`<option value="${s.id}" ${s.id === p.servicio_id ? "selected" : ""}>${esc(s.nombre)} · ${money(s.precio)}</option>`).join("")}</select></div>
    <div class="field"><label>Algo extra</label><input id="plExt" value="${esc(p.extra || "")}"></div>
    <button class="pill pill-white pill-block" id="plOk">Guardar</button>`, sh=>{
    $("#plOk", sh).onclick = async ()=>{
      await sb.from("membresia_planes").update({nombre:$("#plNom", sh).value.trim() || p.nombre, precio:Number($("#plPre", sh).value) || p.precio, usos_mes:Number($("#plUso", sh).value) || p.usos_mes, servicio_id:Number($("#plSer", sh).value), extra:$("#plExt", sh).value.trim()}).eq("id", p.id);
      closeSheet(); toast("Plan guardado"); await cargarDatosBase(); pintarTab();
    };
  });
}
function hojaNuevoSocio(planes){
  openSheet(`<h3>Nuevo socio</h3>
    <div class="field"><label for="nsQ">Busca al cliente</label><input id="nsQ" placeholder="Nombre o teléfono" autocomplete="off"></div>
    <div id="nsRes" class="ns-res"></div>
    <div class="field"><label>Plan</label><select id="nsPlan">${planes.map(p=>`<option value="${p.id}">${esc(p.nombre)} · ${money(p.precio)}</option>`).join("")}</select></div>
    <button class="pill pill-white pill-block" id="nsOk" disabled>Cobrar y activar</button>`, sh=>{
    let elegido = null;
    const buscar = async ()=>{
      const q = $("#nsQ", sh).value.trim(); if(q.length < 2){ $("#nsRes", sh).innerHTML = ""; return; }
      const dig = soloDigitos(q), safe = q.replace(/[,%()]/g, "");
      const {data} = await sb.from("clientes").select("id,nombre,telefono").or(`nombre.ilike.%${safe}%${dig ? `,telefono.ilike.%${dig}%` : ""}`).limit(6);
      $("#nsRes", sh).innerHTML = (data || []).map(c=>`<button class="rc ${elegido && elegido.id === c.id ? "on" : ""}" data-ns="${c.id}"><span class="av">${esc(iniciales(c.nombre))}</span><div class="rc-b"><b>${esc(c.nombre)}</b><span>${esc(c.telefono)}</span></div></button>`).join("") || `<p class="side-sub">Sin resultados.</p>`;
      $("#nsRes", sh).onclick = e=>{ const b = e.target.closest("[data-ns]"); if(!b) return; elegido = (data || []).find(c=> c.id === b.dataset.ns); $("#nsOk", sh).disabled = false; buscar(); };
    };
    $("#nsQ", sh).oninput = buscar;
    $("#nsOk", sh).onclick = async ()=>{
      if(!elegido) return;
      const d = new Date(); d.setDate(d.getDate() + 30);
      await sb.from("membresias").insert({cliente_id:elegido.id, plan_id:Number($("#nsPlan", sh).value), desde:isoDate(new Date()), hasta:isoDate(d), usados:0, activa:true, estado:"activa"});
      closeSheet(); toast(`${primerNombre(elegido.nombre)} ya es socio`); pintarTab();
    };
  });
}

async function hojaHistoriaEspacios(){
  await cargarCitasRango(true);
  const hoy = isoDate(new Date());
  const opciones = diasVentana(4).filter(d=> d.disponible).slice(0, 3);
  let iso = diaConEspacios() || (opciones[0] || {}).iso || hoy;
  openSheet(`<h3>Historia de espacios</h3><p class="sub">La misma historia que suben en Instagram, pero con las horas libres de verdad. Se arma sola.</p>
    <div class="chips-scroll" id="hiDias">${opciones.map(d=>`<button class="chip ${d.iso === iso ? "on" : ""}" data-hid="${d.iso}">${d.iso === hoy ? "Hoy" : nombreDia(d.iso).replace(/^./, c=> c.toUpperCase())}</button>`).join("")}</div>
    <div class="hi-prev"><canvas id="hiCv" width="1080" height="1920"></canvas></div>
    <div class="sh-actions"><button class="pill pill-ghost" id="hiDesc">${IC.download} Descargar</button><button class="pill pill-white" id="hiComp">Compartir</button></div>`, async sh=>{
    const cv = $("#hiCv", sh);
    const pintar = async ()=>{ await dibujarHistoria(cv, iso); };
    await pintar();
    $("#hiDias", sh).onclick = async e=>{ const b = e.target.closest("[data-hid]"); if(!b) return; iso = b.dataset.hid; $$("#hiDias .chip", sh).forEach(x=> x.classList.toggle("on", x === b)); await pintar(); };
    $("#hiDesc", sh).onclick = async ()=> descargarBlob(await blobCanvas(cv), `espacios-${iso}.png`);
    $("#hiComp", sh).onclick = async ()=>{ const ok = await compartirImagen(cv, `espacios-${iso}.png`, "Espacios disponibles · Agenda tu cita"); if(!ok) descargarBlob(await blobCanvas(cv), `espacios-${iso}.png`); };
  });
}
async function dibujarHistoria(cv, iso){
  const ctx = cv.getContext("2d"), W = 1080, H = 1920;
  const esp = v=>{ if("letterSpacing" in ctx) ctx.letterSpacing = v; };
  await document.fonts.ready;
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
  const luz = (x, y, r, a)=>{ const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  luz(240, 380, 620, .09); luz(860, 1500, 700, .07); luz(540, 120, 420, .06);
  ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 2; ctx.strokeRect(48, 48, W - 96, H - 96);
  const logo = await cargarImg(LOGO);
  if(logo){ const lw = 380, lh = lw * logo.height / logo.width; ctx.drawImage(logo, (W - lw) / 2, 150, lw, lh); }
  ctx.textAlign = "center"; ctx.fillStyle = "#D1A93F"; esp("22px"); ctx.font = "500 30px 'Plus Jakarta Sans', sans-serif"; ctx.fillText("PRESTIGE BARBERSHOP", W / 2, 610);
  ctx.fillStyle = "#F5F5F5"; esp("14px"); ctx.font = "400 104px Anton, serif"; ctx.fillText("ESPACIOS", W / 2, 740);
  esp("6px"); ctx.font = "400 104px Anton, serif"; ctx.fillText("DISPONIBLES", W / 2, 850);
  ctx.fillStyle = "#B5B5B5"; esp("16px"); ctx.font = "400 46px 'Plus Jakarta Sans', sans-serif"; ctx.fillText(("PARA " + nombreDia(iso)).toUpperCase(), W / 2, 930);
  ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.fillRect(W / 2 - 120, 975, 240, 2);
  const lista = libresDelDia(iso, 45).filter(x=> x.horas.length);
  let y = 1070;
  ctx.textAlign = "left";
  for(const x of lista.slice(0, 3)){
    ctx.fillStyle = "#F5F5F5"; esp("10px"); ctx.font = "600 36px 'Plus Jakarta Sans', sans-serif"; ctx.fillText(x.barbero.nombre.toUpperCase(), 84, y);
    y += 30;
    let px = 84;
    const horas = x.horas.filter((h,i)=> i % 2 === 0).slice(0, 5);
    esp("2px");
    for(const h of horas){
      ctx.fillStyle = "rgba(255,255,255,.05)"; trazoRect(ctx, px, y, 168, 76, 6); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2; trazoRect(ctx, px, y, 168, 76, 6); ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.font = "400 40px 'Plus Jakarta Sans', sans-serif"; ctx.textAlign = "center"; ctx.fillText(h, px + 84, y + 52); ctx.textAlign = "left";
      px += 184;
    }
    y += 150;
  }
  if(!lista.length){ ctx.textAlign = "center"; ctx.fillStyle = "#F5F5F5"; esp("4px"); ctx.font = "400 46px 'Plus Jakarta Sans', sans-serif"; ctx.fillText("Agenda llena. Gracias.", W / 2, 1180); }
  const by = 1580; ctx.fillStyle = "#FFFFFF"; trazoRect(ctx, 180, by, 720, 120, 4); ctx.fill();
  ctx.fillStyle = "#000"; ctx.textAlign = "center"; esp("14px"); ctx.font = "600 44px 'Plus Jakarta Sans', sans-serif"; ctx.fillText("AGENDA TU CITA", W / 2, by + 76);
  ctx.fillStyle = "#8A8A8A"; esp("4px"); ctx.font = "400 32px 'Plus Jakarta Sans', sans-serif"; ctx.fillText("Toca el enlace · 2.º nivel NovaPlaza", W / 2, by + 200);
  esp("0px");
}
