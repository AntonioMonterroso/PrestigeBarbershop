const PM_BARB_KEY = "prestige_panel_barbero";
const PM_PREF_KEY = "prestige_panel_menu";
const PM_EASE = "cubic-bezier(.23,1,.32,1)";
const PM_BARB_GRUPOS = [
  ["Mi día", [["hoy", "Mi día", "home"], ["agenda", "Mi agenda", "cal"]]],
  ["Mis números", [["misclientes", "Mis clientes", "users"], ["mimes", "Mi mes", "chart"]]]
];
const PM_BARB_TABS = ["hoy", "agenda", "misclientes", "mimes"];
const PM_BARB_TIT = {hoy:"Mi día", agenda:"Mi agenda", misclientes:"Mis clientes", mimes:"Mi mes"};

function pmSlug(t){ return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function pmLeerHash(){
  const m = location.hash.match(/^#admin\?(?:.*&)?barbero=([^&]*)/);
  if(!m) return;
  const v = decodeURIComponent(m[1] || "");
  try{
    if(v && v !== "salir"){
      sessionStorage.setItem(PM_BARB_KEY, v);
      if(!localStorage.getItem("prestige_demo_sesion")) localStorage.setItem("prestige_demo_sesion", v + "@prestige.gt");
    } else sessionStorage.removeItem(PM_BARB_KEY);
  }catch(e){}
}
pmLeerHash();
(function(){
  const h = location.hash;
  if(!/[?&]demo=1\b/.test(h)) return;
  try{
    if(/^#admin\b/.test(h) && !localStorage.getItem("prestige_demo_sesion")) localStorage.setItem("prestige_demo_sesion", "demo@prestige.gt");
    if(/^#mis-citas\b/.test(h)){ const c = JSON.parse(localStorage.getItem("prestige_cliente") || "{}"); if(!c.sesion) localStorage.setItem("prestige_cliente", JSON.stringify({...c, telefono:"55551234", sesion:"55551234", nombre:c.nombre || "Daniel Ochoa"})); }
  }catch(e){}
})();
window.addEventListener("hashchange", pmLeerHash);

function pmBarbero(){
  let v = ""; try{ v = sessionStorage.getItem(PM_BARB_KEY) || ""; }catch(e){}
  if(!v) return null;
  return (S.barberos || []).find(b=> pmSlug(b.nombre) === v || String(b.id) === v) || null;
}
function pmEsBarbero(){ return !!pmBarbero(); }
function pmPref(){ try{ return JSON.parse(localStorage.getItem(PM_PREF_KEY) || "{}"); }catch(e){ return {}; } }
function pmGuardarPref(p){ try{ localStorage.setItem(PM_PREF_KEY, JSON.stringify(Object.assign(pmPref(), p))); }catch(e){} }
function pmGrupos(){ return pmEsBarbero() ? PM_BARB_GRUPOS : PV_GRUPOS; }
function pmIcono(ic){ return ic === "rec" ? PV_IC_REC : IC[ic] || ""; }
function pmTitulo(k){ if(pmEsBarbero() && PM_BARB_TIT[k]) return PM_BARB_TIT[k]; for(const [, it] of PV_GRUPOS){ const x = it.find(i=> i[0] === k); if(x) return x[1]; } return (TABS.find(x=> x[0] === k) || ["", ""])[1]; }
function pmLinkBarbero(b){ return location.pathname + "#admin?barbero=" + pmSlug(b.nombre); }
function pmEntrarBarbero(b){
  try{ sessionStorage.setItem(PM_BARB_KEY, pmSlug(b.nombre)); }catch(e){}
  S.adminTab = "hoy"; history.replaceState(null, "", "#admin?barbero=" + pmSlug(b.nombre));
  document.getElementById("pvSb")?.remove(); render(); window.scrollTo({top:0, behavior:"instant"});
}
function pmSalirBarbero(){
  try{ sessionStorage.removeItem(PM_BARB_KEY); }catch(e){}
  S.admBarb = null; S.adminTab = "equipo"; history.replaceState(null, "", "#admin");
  document.getElementById("pvSb")?.remove(); render(); window.scrollTo({top:0, behavior:"instant"});
}

const PM_DESC = {hoy:"Resumen y citas del día", recepcion:"Quién llegó y quién sigue", agenda:"Citas por día y por semana", espera:"Clientes esperando un espacio", clientes:"Fichas, visitas y sellos", club:"Tarjetas de sellos y premios", resenas:"Lo que dicen los clientes", finanzas:"Ingresos, gastos y ganancia", productos:"Inventario y ventas", promos:"Descuentos y cupones", servicios:"Precios y duración", equipo:"Barberos y comisiones", estilos:"Galería de cortes", trabajos:"Fotos de antes y después", horario:"Días y horas de atención", pagina:"Textos y fotos de la página", ajustes:"Datos del negocio"};
function pmBarra(){
  const top = $(".adm-top"), der = top && top.querySelector(".adm-top-r");
  if(!der) return;
  const barb = pmBarbero(), clave = barb ? "b" + barb.id : "d";
  let n = $("#pvSb");
  if(n && n.dataset.modo === clave && top.contains(n)) return;
  if(n) n.remove();
  n = document.createElement("nav");
  n.id = "pvSb"; n.className = "pmt"; n.dataset.modo = clave;
  n.setAttribute("aria-label", "Secciones del panel");
  const grupos = barb ? PM_BARB_GRUPOS.flatMap(g=> g[1]).map(it=> [it[1], [it]]) : PV_GRUPOS;
  n.innerHTML = `<div class="pmt-fila"><span class="pmt-pill" aria-hidden="true"></span>${grupos.map(([g, items], gi)=> items.length === 1
      ? `<button type="button" class="pmt-g" data-tab="${items[0][0]}" title="Abre ${esc(items[0][1])}"><span>${esc(items[0][1])}</span><i class="pvsb-n" data-n="${items[0][0]}" hidden></i></button>`
      : `<div class="pmt-w"><button type="button" class="pmt-g" data-menu="${gi}" aria-haspopup="true" aria-expanded="false" aria-controls="pmtM${gi}" title="Muestra las secciones de ${esc(g)}"><span>${esc(g)}</span><i class="pmt-dot" aria-hidden="true" hidden></i><i class="pmt-ch" aria-hidden="true">${IC.chevR}</i></button>
        <div class="pmt-m" id="pmtM${gi}" role="menu" aria-label="${esc(g)}" hidden>${items.map(([k, l, ic], i)=> `<button type="button" role="menuitem" class="pmt-it" data-tab="${k}" title="Abre ${esc(l)}" style="--i:${i}"><span class="pmt-ic">${pmIcono(ic)}</span><span class="pmt-tx"><b>${esc(l)}</b><small>${esc(PM_DESC[k] || "")}</small></span><i class="pvsb-n" data-n="${k}" hidden></i></button>`).join("")}</div></div>`).join("")}</div>
    ${barb ? `<button type="button" class="pmt-salir" data-pmsalir title="Sale del panel de ${esc(barb.nombre)} y vuelve al del dueño">${IC.arrowL}<span>Panel del dueño</span></button>` : ""}
    <button type="button" class="pmt-buscar" data-pmbuscar title="Busca una sección (tecla /)">${IC.search}<span>Buscar</span><kbd>/</kbd></button>`;
  der.before(n);
  n.addEventListener("click", e=>{
    const t = e.target.closest("button"); if(!t) return;
    if(t.dataset.tab){ pmCerrarMenus(); return irTab(t.dataset.tab); }
    if(t.dataset.menu){ const w = t.closest(".pmt-w"), abierto = t.getAttribute("aria-expanded") === "true"; pmCerrarMenus(); if(!abierto) pmAbrirMenu(w); return; }
    if(t.hasAttribute("data-pmbuscar")){ pmCerrarMenus(); return pmPaleta(); }
    if(t.hasAttribute("data-pmsalir")) return pmSalirBarbero();
  });
  n.addEventListener("keydown", e=>{
    const m = e.target.closest(".pmt-m"), w = e.target.closest(".pmt-w");
    if(e.key === "Escape" && w){ e.preventDefault(); pmCerrarMenus(); w.querySelector(".pmt-g").focus(); return; }
    if(e.key === "ArrowDown" && w && !m){ e.preventDefault(); pmAbrirMenu(w); w.querySelector(".pmt-it")?.focus(); return; }
    if(m && (e.key === "ArrowDown" || e.key === "ArrowUp")){
      e.preventDefault();
      const its = [...m.querySelectorAll(".pmt-it")], i = its.indexOf(e.target);
      its[(i + (e.key === "ArrowDown" ? 1 : -1) + its.length) % its.length].focus();
    }
  });
  pvSbCuentas();
}
function pmAbrirMenu(w){
  const b = w.querySelector(".pmt-g"), m = w.querySelector(".pmt-m");
  clearTimeout(m._t);
  m.hidden = false; m.classList.remove("der");
  b.setAttribute("aria-expanded", "true"); w.classList.add("abierto");
  const r = m.getBoundingClientRect(); if(r.right > window.innerWidth - 12) m.classList.add("der");
  requestAnimationFrame(()=> m.classList.add("abre"));
}
function pmCerrarMenus(){
  $$("#pvSb .pmt-w.abierto").forEach(w=>{
    const b = w.querySelector(".pmt-g"), m = w.querySelector(".pmt-m");
    w.classList.remove("abierto"); b.setAttribute("aria-expanded", "false"); m.classList.remove("abre");
    m._t = setTimeout(()=>{ if(!m.classList.contains("abre")) m.hidden = true; }, 160);
  });
}
document.addEventListener("pointerdown", e=>{ if(!e.target.closest || !e.target.closest("#pvSb .pmt-w")) pmCerrarMenus(); });
function pmMarcar(){
  if(S.adminTab === "membresias") S.adminTab = "club";
  $$("#pvSb [data-tab]").forEach(b=>{ const on = b.dataset.tab === S.adminTab; b.classList.toggle("on", on); if(on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  $$("#pvSb .pmt-w").forEach(w=> w.querySelector(".pmt-g").classList.toggle("on", !!w.querySelector(".pmt-it.on")));
  pmPill();
}
function pmPill(){
  const n = $("#pvSb"); if(!n) return;
  const pill = n.querySelector(".pmt-pill"), fila = n.querySelector(".pmt-fila"), on = n.querySelector(".pmt-fila > .pmt-g.on, .pmt-w > .pmt-g.on");
  if(!pill) return;
  if(!on || !on.offsetWidth){ pill.style.opacity = "0"; return; }
  let x = 0, el = on;
  while(el && el !== fila){ x += el.offsetLeft; el = el.offsetParent; }
  pill.style.width = on.offsetWidth + "px"; pill.style.height = on.offsetHeight + "px";
  pill.style.transform = `translate3d(${x}px,${on.offsetTop}px,0)`; pill.style.opacity = "1";
  if(!pill.classList.contains("listo")) requestAnimationFrame(()=> pill.classList.add("listo"));
}
function pmBarraMovil(){
  const bar = $("#admBottom"); if(!bar) return;
  const barb = pmBarbero(), clave = barb ? "b" + barb.id : "d";
  if(bar.dataset.modo !== clave){
    bar.dataset.modo = clave;
    bar.classList.add("pm-bar");
    const items = barb ? PM_BARB_GRUPOS.flatMap(g=> g[1]) : NAV_MOVIL.map(([k, l, ic])=> [k, l, ic]);
    bar.innerHTML = `<span class="pm-burbuja" aria-hidden="true"></span>${items.map(([k, l, ic])=> `<button type="button" data-tab="${k}" title="Abre ${esc(l)}">${pmIcono(ic)}<span>${esc(barb ? mayus(l.replace(/^Mi |^Mis /, "")) : l)}</span></button>`).join("")}${barb ? "" : `<button type="button" data-mas title="Muestra todas las secciones">${IC.grid}<span>Más</span></button>`}`;
    bar.style.gridTemplateColumns = `repeat(${bar.querySelectorAll("button").length},1fr)`;
    if(!barb) badgeEspera();
  }
  const k = S.adminTab, fuera = !barb && !NAV_MOVIL.some(x=> x[0] === k);
  bar.querySelectorAll("button").forEach(b=>{ const on = b.hasAttribute("data-mas") ? fuera : b.dataset.tab === k; b.classList.toggle("on", on); if(on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  const mas = bar.querySelector("[data-mas] span"); if(mas) mas.textContent = fuera ? pmTitulo(k) : "Más";
  const on = bar.querySelector("button.on"), bu = bar.querySelector(".pm-burbuja");
  if(on && bu){
    if(!on.offsetWidth){ bu.style.opacity = "0"; return; }
    bu.style.width = on.offsetWidth + "px"; bu.style.height = on.offsetHeight + "px";
    bu.style.transform = `translate3d(${on.offsetLeft}px,${on.offsetTop}px,0)`; bu.style.opacity = "1";
    if(!bu.classList.contains("listo")) requestAnimationFrame(()=> bu.classList.add("listo"));
    on.classList.remove("pm-salta"); void on.offsetWidth; on.classList.add("pm-salta");
  }
}

function pmSecciones(){
  const out = [];
  pmGrupos().forEach(([g, items])=> items.forEach(([k, l, ic])=> out.push({tipo:"tab", k, l, ic, g})));
  if(!pmEsBarbero()){
    (S.barberos || []).filter(b=> b.activo !== false).forEach(b=> out.push({tipo:"barb", k:"b" + b.id, l:"Panel de " + b.nombre, ic:"user", g:"Paneles del equipo", b}));
    out.push({tipo:"go", k:"inicio", l:"Ver la página", ic:"eye", g:"Atajos"});
    out.push({tipo:"notif", k:"notif", l:"Notificaciones y app", ic:"bell", g:"Atajos"});
  } else out.push({tipo:"salir", k:"salir", l:"Volver al panel del dueño", ic:"arrowL", g:"Atajos"});
  return out;
}
function pmEjecutar(x){
  closeSheet();
  if(x.tipo === "tab") return irTab(x.k);
  if(x.tipo === "barb") return setTimeout(()=> pmEntrarBarbero(x.b), 200);
  if(x.tipo === "go") return go("inicio");
  if(x.tipo === "notif") return setTimeout(hojaNotificaciones, 380);
  if(x.tipo === "salir") return setTimeout(pmSalirBarbero, 200);
}
function pmNorm(t){ return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
function pmPaleta(modo){
  const todo = pmSecciones(), mas = modo === "mas";
  openSheet(`<div class="pmp${mas ? " pmp-mas" : ""}">
      <p class="cl-mini">${mas ? "Todas las secciones" : "Ir a"}</p>
      <h3>${mas ? (pmEsBarbero() ? "Tu panel" : "Panel de Prestige") : "¿A dónde vas?"}</h3>
      <label class="pmp-campo"><span class="pmp-lupa" aria-hidden="true">${IC.search}</span><input id="pmpQ" type="search" autocomplete="off" placeholder="Busca una sección" aria-label="Busca una sección"><kbd>Esc</kbd></label>
      <div class="pmp-res" id="pmpRes" role="listbox" aria-label="Secciones"></div>
    </div>`, sh=>{
    const q = $("#pmpQ", sh), res = $("#pmpRes", sh);
    let act = 0, vis = [];
    const pintar = ()=>{
      const t = pmNorm(q.value.trim());
      vis = todo.filter(x=> !t || pmNorm(x.l).includes(t) || pmNorm(x.g).includes(t));
      act = Math.min(act, Math.max(0, vis.length - 1));
      const grupos = [];
      vis.forEach((x, i)=>{ let g = grupos.find(y=> y.g === x.g); if(!g){ g = {g:x.g, l:[]}; grupos.push(g); } g.l.push([x, i]); });
      let n = 0;
      res.innerHTML = vis.length ? grupos.map(g=> `<section class="pmp-g"><p>${esc(g.g)}</p><div class="pmp-tiles">${g.l.map(([x, i])=> `<button type="button" class="pmp-t${x.k === S.adminTab && x.tipo === "tab" ? " aqui" : ""}${i === act ? " act" : ""}" role="option" aria-selected="${i === act}" data-i="${i}" style="--i:${n++}" title="${x.tipo === "tab" ? "Abre " + esc(x.l) : esc(x.l)}"><span class="pmp-ic">${x.tipo === "barb" && x.b.foto_url ? `<img src="${esc(x.b.foto_url)}" alt="">` : pmIcono(x.ic)}</span><span class="pmp-tx">${esc(x.l)}</span>${x.k === S.adminTab && x.tipo === "tab" ? `<small>Aquí estás</small>` : ""}<i class="pmp-n" data-n="${x.k}" hidden></i></button>`).join("")}</div></section>`).join("")
        : `<p class="pmp-vacio">No hay ninguna sección que se llame así.</p>`;
      pmPaletaCuentas(res);
    };
    const mover = d=>{ if(!vis.length) return; act = (act + d + vis.length) % vis.length; res.querySelectorAll(".pmp-t").forEach(b=>{ const on = Number(b.dataset.i) === act; b.classList.toggle("act", on); b.setAttribute("aria-selected", on); if(on) b.scrollIntoView({block:"nearest"}); }); };
    q.addEventListener("input", ()=>{ act = 0; pintar(); });
    q.addEventListener("keydown", e=>{
      if(e.key.startsWith("Arrow")) sh.querySelector(".pmp").classList.add("teclado");
      if(e.key === "ArrowDown" || e.key === "ArrowRight"){ e.preventDefault(); mover(1); }
      else if(e.key === "ArrowUp" || e.key === "ArrowLeft"){ e.preventDefault(); mover(-1); }
      else if(e.key === "Enter"){ e.preventDefault(); if(vis[act]) pmEjecutar(vis[act]); }
    });
    res.addEventListener("click", e=>{ const b = e.target.closest("[data-i]"); if(b) pmEjecutar(vis[Number(b.dataset.i)]); });
    pintar();
    if(matchMedia("(hover:hover) and (pointer:fine)").matches) setTimeout(()=> q.focus({preventScroll:true}), 60);
  });
}
async function pmPaletaCuentas(res){
  const fuente = $$("#pvSb .pvsb-n:not([hidden])");
  fuente.forEach(f=>{ const i = res.querySelector(`.pmp-n[data-n="${f.dataset.n}"]`); if(i){ i.hidden = false; i.textContent = f.textContent; } });
}
document.addEventListener("keydown", e=>{
  if(S.route !== "admin" || e.defaultPrevented) return;
  const k = e.key, enCampo = e.target.closest && e.target.closest("input,textarea,select,[contenteditable]");
  if((k === "/" && !enCampo) || ((e.metaKey || e.ctrlKey) && k.toLowerCase() === "k")){
    if(document.querySelector("#sheetRoot.show")) return;
    e.preventDefault(); pmPaleta();
  }
});

function pmCabecera(){
  const barb = pmBarbero(), top = $(".adm-top"); if(!top) return;
  top.classList.toggle("pm-top-b", !!barb);
  const br = top.querySelector(".adm-brand");
  if(br && barb && br.dataset.b !== String(barb.id)){
    br.dataset.b = barb.id;
    br.innerHTML = `${barb.foto_url ? `<img class="pm-hfoto" src="${esc(barb.foto_url)}" alt="">` : `<img src="${LOGO}" alt="">`}<div><b>Panel de ${esc(barb.nombre)}</b><span><i class="pm-dot" style="--bc:${esc(barb.color || "#D1A93F")}"></i>${esc(barb.titulo || "Barbero")} · ${fmtFechaLarga(isoDate(new Date()))}</span></div>`;
  }
  const out = $("#admOut");
  if(out){
    if(barb){ out.title = "Sale del panel de " + barb.nombre; out.setAttribute("aria-label", out.title); out.onclick = pmSalirBarbero; }
  }
}

async function pmMiMes(box){
  const barb = pmBarbero(); if(!barb) return;
  const hoyD = new Date(), ini = new Date(hoyD.getFullYear(), hoyD.getMonth(), 1), fin = new Date(hoyD.getFullYear(), hoyD.getMonth() + 1, 0);
  const desde = isoDate(ini), hasta = isoDate(fin), hoy = isoDate(hoyD);
  const {data} = await sb.from("citas").select("fecha,hora_inicio,estado,visita_id,servicios(nombre,precio),clientes(nombre)").eq("barbero_id", barb.id).gte("fecha", desde).lte("fecha", hasta);
  const c = data || [], hechas = c.filter(x=> x.estado === "completada"), faltas = c.filter(x=> x.estado === "no_asistio").length;
  const prox = c.filter(x=> x.estado === "confirmada" && x.fecha >= hoy).length;
  const q = hechas.reduce((a, x)=> a + (Number((x.servicios || {}).precio) || 0), 0), com = Number(barb.comision) || 50, le = Math.round(q * com) / 100;
  const dias = fin.getDate(), porDia = Array.from({length:dias}, ()=> 0);
  hechas.forEach(x=>{ const d = Number(x.fecha.slice(8, 10)); porDia[d - 1] += Number((x.servicios || {}).precio) || 0; });
  const max = Math.max(1, ...porDia);
  const serv = {}; hechas.forEach(x=>{ const n = (x.servicios || {}).nombre || "Servicio"; serv[n] = (serv[n] || 0) + 1; });
  const top = Object.entries(serv).sort((a, b)=> b[1] - a[1]).slice(0, 5), topMax = Math.max(1, ...top.map(t=> t[1]));
  const mes = MESES[hoyD.getMonth()];
  box.innerHTML = `<div class="pmm">
    <section class="pmm-heroe">
      <div><small>Te toca este mes · ${com} %</small><b class="pmm-q" data-cuenta="${le}" data-dinero="1">${money(le)}</b><span>De ${money(q)} en servicios terminados en ${esc(mes)}</span></div>
      <div class="pmm-cif">
        <div><small>Cortes</small><b>${hechas.length}</b></div>
        <div><small>Por venir</small><b>${prox}</b></div>
        <div><small>No vinieron</small><b>${faltas}</b></div>
      </div>
    </section>
    <section class="grp pmm-graf">${grpHd("Día por día", `<span class="side-sub">${esc(mayus(mes))}</span>`)}
      <div class="pmm-barras" role="img" aria-label="Lo que generaste cada día de ${esc(mes)}">${porDia.map((v, i)=> `<span class="${i + 1 === hoyD.getDate() ? "hoy" : ""}${i + 1 > hoyD.getDate() ? " fut" : ""}" style="--h:${(v / max).toFixed(3)};--i:${i}" title="${i + 1} de ${esc(mes)}: ${money(v)}"><i></i></span>`).join("")}</div>
      <div class="pmm-eje"><span>1</span><span>${Math.ceil(dias / 2)}</span><span>${dias}</span></div>
    </section>
    <section class="grp">${grpHd("Lo que más hiciste")}
      ${top.length ? `<ul class="pmm-top">${top.map(([n, v], i)=> `<li style="--i:${i}"><span>${esc(n)}</span><b>${v}</b><i style="--w:${(v / topMax).toFixed(3)}"></i></li>`).join("")}</ul>` : `<div class="adm-empty">Todavía no hay cortes terminados este mes.</div>`}
    </section>
    <p class="side-sub">Cuenta solo los servicios marcados como «Listo» desde el 1 de ${esc(mes)}.</p>
  </div>`;
  box.querySelectorAll("[data-cuenta]").forEach(el=>{ if(typeof pvContar === "function") pvContar(el); });
}
async function pmMisClientes(box){
  const barb = pmBarbero(); if(!barb) return;
  const hoy = isoDate(new Date());
  const {data} = await sb.from("citas").select("fecha,hora_inicio,estado,cliente_id,clientes(id,nombre,telefono,puntos_actuales)").eq("barbero_id", barb.id);
  const m = new Map();
  (data || []).forEach(x=>{
    const cl = x.clientes; if(!cl) return;
    const o = m.get(cl.id) || {cl, n:0, ult:"", prox:""};
    if(x.estado === "completada"){ o.n++; if(x.fecha > o.ult) o.ult = x.fecha; }
    if(x.estado === "confirmada" && x.fecha >= hoy && (!o.prox || x.fecha + x.hora_inicio < o.prox)) o.prox = x.fecha + x.hora_inicio;
    m.set(cl.id, o);
  });
  const lista = [...m.values()].sort((a, b)=> (b.prox ? 1 : 0) - (a.prox ? 1 : 0) || b.n - a.n || a.cl.nombre.localeCompare(b.cl.nombre));
  const hace = iso=>{ if(!iso) return "Sin visitas aún"; const d = Math.round((new Date(hoy) - new Date(iso)) / 86400000); return d <= 0 ? "Vino hoy" : d === 1 ? "Vino ayer" : `Vino hace ${d} días`; };
  const fila = (o, i)=>{
    const wa = waLink(o.cl.telefono, `Hola ${primerNombre(o.cl.nombre)}, te saluda ${barb.nombre} de Prestige.`);
    const p = o.prox ? parseIso(o.prox.slice(0, 10)) : null;
    return `<div class="pmc-f" style="--i:${Math.min(i, 14)}" data-q="${esc(pmNorm(o.cl.nombre + " " + (o.cl.telefono || "")))}">
      <span class="pmc-av" aria-hidden="true">${esc((o.cl.nombre || "?")[0])}</span>
      <div class="pmc-t"><b>${esc(o.cl.nombre)}</b><span>${o.n} ${o.n === 1 ? "visita" : "visitas"} contigo · ${hace(o.ult)}</span></div>
      ${p ? `<span class="badge c pmc-prox">${IC.cal} ${DIAS_C[p.getDay()]} ${p.getDate()} · ${h12(o.prox.slice(10))}</span>` : ""}
      ${wa ? `<a class="circ pmc-wa" href="${wa}" target="_blank" rel="noopener" title="Escribe a ${esc(primerNombre(o.cl.nombre))} por WhatsApp" aria-label="WhatsApp a ${esc(o.cl.nombre)}">${IC.wa}</a>` : ""}
    </div>`;
  };
  box.innerHTML = `<div class="pmc">
    ${tsum("Tus clientes", String(lista.length), `${lista.filter(o=> o.prox).length} con cita por venir`)}
    <label class="pmp-campo pmc-buscar"><span class="pmp-lupa" aria-hidden="true">${IC.search}</span><input id="pmcQ" type="search" autocomplete="off" placeholder="Busca por nombre o teléfono" aria-label="Busca un cliente"></label>
    <div class="pmc-lista" id="pmcL">${lista.length ? lista.map(fila).join("") : `<div class="adm-empty">Todavía no tienes clientes en el sistema.</div>`}</div>
    <p class="pmp-vacio" id="pmcV" hidden>Nadie se llama así.</p>
  </div>`;
  $("#pmcQ", box).addEventListener("input", e=>{
    const t = pmNorm(e.target.value.trim()); let n = 0;
    box.querySelectorAll(".pmc-f").forEach(f=>{ const ok = !t || f.dataset.q.includes(t); f.hidden = !ok; if(ok) n++; });
    $("#pmcV", box).hidden = !!n || !lista.length;
  });
}

function pmOrdenarHoy(box){
  const dc = box.querySelector(".day-card"), dia = box.querySelector("#miDia");
  if(dia){
    dia.classList.add("pmh-dia");
    const h = dia.querySelector(".side-h"); if(h) h.textContent = pmBarbero() ? "Tus citas de hoy" : "Citas de hoy";
    if(dc && dc.nextElementSibling !== dia) dc.after(dia);
  }
  const at = box.querySelector(".pvhoy-at"), cu = [...box.querySelectorAll(":scope > .grp")].find(g=> /cumplea/i.test(g.querySelector("h3")?.textContent || ""));
  if(at || cu){
    const dos = document.createElement("div"); dos.className = "pmh-dos";
    (at || cu).before(dos);
    if(at) dos.append(at);
    if(cu) dos.append(cu);
    const q = box.querySelector(".pvhoy-q"); if(q) dos.after(q);
  }
}
async function pmMiDia(box, barb){
  box.querySelectorAll(".pvhoy-fil,.pvhoy-at,.pvhoy-q,#barbF").forEach(e=> e.remove());
  box.querySelectorAll(".grp").forEach(g=>{ const h = g.querySelector("h3"); if(h && /cumplea/i.test(h.textContent)) g.remove(); });
  box.querySelectorAll(".pmh-dos").forEach(d=>{ if(!d.children.length) d.remove(); });
  const dc = box.querySelector(".day-card"), com = Number(barb.comision) || 50;
  if(dc){
    const sal = dc.querySelector(".dc-top small"); if(sal && !sal.dataset.pm){ sal.dataset.pm = 1; sal.textContent = sal.textContent + ", " + primerNombre(barb.nombre); }
    const est = dc.querySelector(".dc-money b"), pie = dc.querySelectorAll(".dc-foot span")[1];
    if(est && pie){ const v = Number(String(est.textContent).replace(/[^0-9.]/g, "")) || 0; pie.textContent = `${money(Math.round(v * com) / 100)} para ti (${com} %)`; }
  }
  const hoy = isoDate(new Date());
  const {data} = await sb.from("citas").select("id,fecha,hora_inicio,estado,clientes(nombre),servicios(nombre)").eq("barbero_id", barb.id).eq("estado", "confirmada").gt("fecha", hoy).order("fecha").order("hora_inicio").limit(6);
  const l = data || [];
  if(!$("#admBody") || S.adminTab !== "hoy") return;
  const sec = document.createElement("section");
  sec.className = "grp pmd";
  sec.innerHTML = grpHd("Lo que viene", `<button type="button" class="pmd-ver" title="Abre tu agenda">Ver mi agenda</button>`) + (l.length ? `<div class="pmd-l">${l.map((c, i)=>{ const d = parseIso(c.fecha); return `<div class="pmd-f" style="--i:${i}"><div class="pmd-d"><small>${DIAS_C[d.getDay()]}</small><b>${d.getDate()}</b></div><div class="pmd-t"><b>${esc((c.clientes || {}).nombre || "Cliente")}</b><span>${esc((c.servicios || {}).nombre || "Servicio")}</span></div><span class="pmd-h">${h12(c.hora_inicio)}</span></div>`; }).join("")}</div>` : `<div class="adm-empty">No tienes más citas apartadas por ahora.</div>`);
  const dcx = box.querySelector(".day-card");
  const ancla = box.querySelector("#miDia") || dcx;
  if(ancla) ancla.after(sec); else box.prepend(sec);
  sec.querySelector(".pmd-ver").onclick = ()=> irTab("agenda");
}
function pmInstalar(){
  if(!TABS.some(t=> t[0] === "misclientes")) TABS.push(["misclientes", "Mis clientes"], ["mimes", "Mi mes"]);
  pvSbArmar = pmBarra;
  const cuentasAntes = pvSbCuentas;
  pvSbCuentas = async function(){ await cuentasAntes.apply(this, arguments); $$("#pvSb .pmt-w").forEach(w=> w.querySelector(".pmt-dot").hidden = !w.querySelector(".pvsb-n:not([hidden])")); pmPill(); };
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(()=> pmPill());
  pvSbMarcar = pmMarcar;
  const marcarAntes = marcarNav;
  marcarNav = function(){
    const barb = pmBarbero();
    if(barb){ if(!PM_BARB_TABS.includes(S.adminTab)) S.adminTab = "hoy"; S.admBarb = barb.id; }
    marcarAntes.apply(this, arguments);
    $(".adm")?.classList.toggle("pm-modo-b", !!barb);
    const tabs = $("#admTabs");
    if(barb && tabs && tabs.dataset.modo !== "b"){
      tabs.dataset.modo = "b";
      tabs.innerHTML = PM_BARB_GRUPOS.flatMap(g=> g[1]).map(([k, l, ic])=> `<button type="button" data-tab="${k}" title="Abre ${esc(l)}">${pmIcono(ic)}<span>${esc(l)}</span></button>`).join("");
    }
    if(tabs) tabs.querySelectorAll("[data-tab]").forEach(b=> b.classList.toggle("on", b.dataset.tab === S.adminTab));
    const t = $("#admTitle"); if(t) t.textContent = pmTitulo(S.adminTab);
    pmCabecera(); pmBarraMovil(); pmPill();
  };
  const pintarAntes = pintarTab;
  pintarTab = async function(){
    const barb = pmBarbero();
    if(barb){
      if(!PM_BARB_TABS.includes(S.adminTab)) S.adminTab = "hoy";
      S.admBarb = barb.id;
      const box = $("#admBody");
      if(box && (S.adminTab === "mimes" || S.adminTab === "misclientes")){
        box.style.animation = "none"; void box.offsetWidth; box.style.animation = "";
        try{ await (S.adminTab === "mimes" ? pmMiMes : pmMisClientes)(box); }catch(e){ console.error(e); box.innerHTML = `<div class="adm-empty">No se pudo cargar esta sección.</div>`; }
        return;
      }
      const r = await pintarAntes.apply(this, arguments);
      if(S.adminTab === "hoy" && box) await pmMiDia(box, barb);
      return r;
    }
    return pintarAntes.apply(this, arguments);
  };
  pintarLateral = async function(){};
  const hoyAntes = tabHoy;
  tabHoy = async function(box){
    await hoyAntes.apply(this, arguments);
    pmOrdenarHoy(box);
  };
  const agendaAntes = tabAgenda;
  tabAgenda = async function(box){
    await agendaAntes.apply(this, arguments);
    const f = box.querySelector("#barbF"), sem = box.querySelector(".pvag-semw");
    if(f && sem && f.nextElementSibling !== sem) sem.before(f);
  };
  const clientesAntes = tabClientes;
  tabClientes = async function(box){
    await clientesAntes.apply(this, arguments);
    const bus = box.querySelector(":scope > label.search"), ver = box.querySelector(":scope > .pvk-btn-ver");
    if(bus && ver){ const fila = document.createElement("div"); fila.className = "pmcl-fila"; bus.before(fila); fila.append(bus, ver); }
  };
  hojaMas = ()=> pmPaleta("mas");
  const equipoAntes = tabEquipo;
  tabEquipo = async function(box){
    await equipoAntes.apply(this, arguments);
    box.querySelectorAll(".eq-row").forEach(r=>{
      const ed = r.querySelector("[data-eqedit]"); if(!ed) return;
      const b = (S.barberos || []).find(x=> String(x.id) === ed.dataset.eqedit); if(!b) return;
      const a = document.createElement("button");
      a.type = "button"; a.className = "pill pill-ghost pill-sm pm-su"; a.title = `Abre el panel que ve ${b.nombre}: su día, su agenda, sus clientes y su comisión`;
      a.innerHTML = `${IC.eye}<span>Su panel</span>`;
      a.onclick = ()=> pmEntrarBarbero(b);
      const acc = document.createElement("div"); acc.className = "pm-eq-acc";
      ed.before(acc); acc.append(a, ed);
    });
  };
  window.addEventListener("resize", ()=> requestAnimationFrame(()=>{ pmPill(); pmBarraMovil(); }), {passive:true});
}
document.addEventListener("DOMContentLoaded", pmInstalar);
