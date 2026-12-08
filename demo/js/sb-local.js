(function(){
const KEY = "prestige_demo_v1";
const VERSION = 2;
const pad = n => String(n).padStart(2, "0");
const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const hoyD = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const masDias = (n) => { const d = hoyD(); d.setDate(d.getDate() + n); return d; };
const mins = t => { if(!t) return 0; const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
const hora = m => pad(Math.floor(m / 60)) + ":" + pad(m % 60) + ":00";
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }));
const tel = p => String(p || "").replace(/\D/g, "").replace(/^502(?=\d{8}$)/, "");
const ahoraIso = () => new Date().toISOString();

const SERIAL = ["horarios", "bloqueos", "servicios", "estilos_corte", "productos", "descansos", "trabajos", "promos", "barberos", "membresia_planes"];
const FK = {clientes:"cliente_id", servicios:"servicio_id", estilos_corte:"estilo_id", barberos:"barbero_id", productos:"producto_id", visitas:"visita_id", membresia_planes:"plan_id", citas:"cita_id"};

function lata(c1, c2, txt){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='#efe6d6'/><ellipse cx='200' cy='300' rx='150' ry='34' fill='rgba(0,0,0,.12)'/><rect x='60' y='150' width='280' height='140' rx='18' fill='${c1}'/><ellipse cx='200' cy='290' rx='140' ry='30' fill='${c1}'/><ellipse cx='200' cy='150' rx='140' ry='30' fill='${c2}'/><ellipse cx='200' cy='146' rx='118' ry='22' fill='rgba(255,255,255,.18)'/><text x='200' y='232' font-family='Georgia,serif' font-size='40' font-weight='700' fill='#fff' text-anchor='middle'>${txt}</text><text x='200' y='262' font-family='Arial' font-size='14' letter-spacing='4' fill='rgba(255,255,255,.8)' text-anchor='middle'>POMADE</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
function frasco(c1, txt, sub){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='#efe6d6'/><ellipse cx='200' cy='340' rx='90' ry='16' fill='rgba(0,0,0,.12)'/><rect x='176' y='70' width='48' height='40' rx='6' fill='#1b1713'/><rect x='140' y='108' width='120' height='232' rx='26' fill='${c1}'/><rect x='156' y='170' width='88' height='110' rx='8' fill='rgba(255,255,255,.88)'/><text x='200' y='218' font-family='Georgia,serif' font-size='22' font-weight='700' fill='#1b1713' text-anchor='middle'>${txt}</text><text x='200' y='246' font-family='Arial' font-size='11' letter-spacing='3' fill='#6b5a48' text-anchor='middle'>${sub}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function semilla(){
  const db = {_v: VERSION, _seq:{}};
  SERIAL.forEach(t => db._seq[t] = 0);
  ["config_negocio","horarios","bloqueos","servicios","estilos_corte","clientes","visitas","citas","waitlist","resenas","productos","ventas_producto","gastos","descansos","trabajos","promos","cita_fotos","push_subs","barberos","membresia_planes","membresias"].forEach(t => db[t] = []);
  const nid = t => ++db._seq[t];

  db.config_negocio.push({
    id:1, nombre:"Prestige Barbershop", direccion:"2.º nivel, NovaPlaza · Retalhuleu", maps_link:"https://www.google.com/maps/search/NovaPlaza+Retalhuleu",
    whatsapp:"50239760284", instagram:"https://www.instagram.com/prestigereu/", facebook:"", tiktok:"",
    fidelidad_activa:true, puntos_por_visita:1, puntos_para_premio:10, referidos_activo:true, referido_puntos:1, referido_recompensa_activa:false,
    hero_eyebrow:"Barbería premium · Retalhuleu", hero_titulo:"No es solo\n*una barbería*", hero_subtitulo:"Es la Experiencia Prestige: corte, barba y un rato para ti en el 2.º nivel de NovaPlaza. Escoge a tu barbero y aparta tu hora en un minuto. La bebida va por la casa.",
    hero_imagen_url:"", hero_recorte:false, barbero_nombre:"", barbero_titulo:"", barbero_frase:"Detrás de cada buen corte *hay un gran equipo*", barbero_bio:"",
    anios_experiencia:"", clientes_atendidos:"", maps_embed_url:"", mostrar_galeria:true, mostrar_resenas:true,
    frase_cierre:"No queremos que vengas\n*solo por un corte*", premio_texto:"Tu corte número 11 va por la casa",
    msg_recordatorio:"", msg_espera:"", msg_reactivar:"", mostrar_paso_productos:false, texto_paso_productos:"", horas_cambio:2,
    promo_apertura:25
  });
  for(let d = 0; d < 7; d++) db.horarios.push({id:nid("horarios"), dia_semana:d, activo:d !== 0, hora_inicio:d === 6 ? "08:00" : "09:00", hora_fin:d === 6 ? "18:00" : "19:00", intervalo_minutos:15});

  const dic8 = new Date(hoyD().getFullYear(), 11, 8);
  if(dic8 >= hoyD()) db.bloqueos.push({id:nid("bloqueos"), fecha:iso(dic8), hora_inicio:null, hora_fin:null, todo_el_dia:true, motivo:"Cerrado por nuestro convivio"});

  const S = (nombre, descripcion, precio, dur, categoria) => { const s = {id:nid("servicios"), nombre, descripcion, precio, duracion_minutos:dur, foto_url:"", activo:true, orden:db._seq.servicios, categoria, precio_desde:false, es_combo:false, incluye:""}; db.servicios.push(s); return s; };
  const corte = S("Corte Prestige", "Corte personalizado, lavado de cabello, definición de cejas (opcional), masaje express y peinado final con productos premium.", 65, 45, "Servicios");
  const cyb = S("Corte & Barba Prestige", "Corte personalizado, lavado de cabello y ritual de barba con toalla caliente y fría, masaje y peinado final con productos premium.", 85, 60, "Servicios");
  const barba = S("Ritual de barba", "Perfilado y cuidado de barba con toalla caliente y fría, acompañado de masaje express.", 50, 30, "Servicios");
  const barbaM = S("Ritual de barba + mascarilla", "Perfilado, toalla caliente y fría, masaje y mascarilla facial: barba y rostro en una sola visita.", 65, 45, "Servicios");
  const expe = S("Experiencia Prestige", "La más completa de la casa: corte personalizado, lavado, retoque de cejas (opcional), ritual de barba, masaje, cuidado facial y peinado final.", 100, 90, "Servicios");
  S("Líneas o diseños personalizados", "Líneas, figuras o diseños a tu gusto. Se suma a tu corte.", 25, 15, "Extras");
  S("Mascarilla de carbón activado", "Limpieza profunda para el rostro. Se suma a cualquier servicio.", 15, 15, "Extras");
  S("Bebida premium", "Todos los servicios incluyen bebida de cortesía. Esta es la premium.", 30, 0, "Extras");

  const B = (nombre, titulo, color, bio, foto) => { const b = {id:nid("barberos"), nombre, titulo, color, bio, foto_url:foto || "", activo:true, orden:db._seq.barberos}; db.barberos.push(b); return b; };
  const b1 = B("Diego", "Fades y texturas", "#B8935A", "Fades limpios y cortes con textura. Te pregunta qué quieres antes de tocar la máquina.", "img/muestra/diego.jpg");
  const b2 = B("Kevin", "Barba y toalla caliente", "#A8674A", "El del ritual de barba. Perfilado a navaja y toalla caliente sin prisa.", "img/muestra/kevin.jpg");
  const b3 = B("Andrés", "Diseños y niños", "#8E8A82", "Líneas y diseños a mano alzada. Paciencia de sobra para los más pequeños.", "img/muestra/andres.jpg");

  const P = (nombre, precio, foto, stock) => db.productos.push({id:nid("productos"), nombre, precio, foto_url:foto, stock, activo:true, orden:db._seq.productos});
  P("Reuzel Pomade Roja · brillo alto", 165, lata("#C8202F", "#A3141F", "REUZEL"), 8);
  P("Reuzel Pomade Azul · fijación fuerte", 165, lata("#2F5C9E", "#1F4580", "REUZEL"), 6);
  P("Reuzel Matte · acabado mate", 175, lata("#E7E3DA", "#CFC9BC", "MATTE").replace("%23fff", "%23333"), 5);
  P("Aceite para barba", 140, frasco("#3B2A1E", "BEARD", "OIL · 30 ML"), 10);
  P("Shampoo diario", 120, frasco("#5B6B4E", "DAILY", "SHAMPOO"), 2);

  db.membresia_planes.push(
    {id:nid("membresia_planes"), nombre:"Corte del mes", precio:220, servicio_id:corte.id, usos_mes:4, extra:"Bebida premium en cada visita", activo:true, destacado:false},
    {id:nid("membresia_planes"), nombre:"Corte & Barba", precio:299, servicio_id:cyb.id, usos_mes:4, extra:"Prioridad para escoger hora", activo:true, destacado:true},
    {id:nid("membresia_planes"), nombre:"Experiencia VIP", precio:360, servicio_id:expe.id, usos_mes:4, extra:"Producto Reuzel de regalo al mes", activo:true, destacado:false}
  );

  const NOMBRES = ["Daniel Ochoa","Carlos Méndez","José Barrios","Luis Fernando Pérez","Mateo Ramírez","Sebastián Cifuentes","Ángel Morales","Bryan López","Diego Santizo","Pablo Juárez","Fernando Gómez","Rodrigo Escobar","Javier Monzón","Cristian Ruiz","Emilio de León","Alejandro Fuentes"];
  const clientes = NOMBRES.map((nombre, i) => {
    const c = {id:uuid(), nombre, telefono:String(30000000 + i * 1234567).slice(0, 8), estilo_preferido_id:null, notas:"", puntos_actuales:0, codigo_referido:nombre.split(" ")[0].toUpperCase().slice(0, 5) + (100 + i), referido_por:null,
      creado_en:new Date(Date.now() - (70 - i * 3) * 864e5).toISOString(), cumple_dia:null, cumple_mes:null, preferencias:"", temas_conversacion:"", forma_trabajo:"", premios_referido:0, referido_recompensado:false, cumple_promo_anio:null};
    db.clientes.push(c); return c;
  });
  clientes[0].telefono = "55551234"; clientes[0].preferencias = "Fade bajo, arriba con textura. Cejas sí."; clientes[0].temas_conversacion = "Fútbol, Xelajú";
  clientes[3].cumple_dia = hoyD().getDate(); clientes[3].cumple_mes = hoyD().getMonth() + 1;
  clientes[5].cumple_dia = masDias(4).getDate(); clientes[5].cumple_mes = masDias(4).getMonth() + 1;

  const servs = [corte, corte, corte, cyb, cyb, barba, barbaM, expe];
  const barbs = [b1, b2, b3];
  const ocupado = {};
  const libre = (f, b, ini, dur) => !(ocupado[f + b] || []).some(([a, z]) => ini < z && ini + dur > a);
  const marca = (f, b, ini, dur) => (ocupado[f + b] = ocupado[f + b] || []).push([ini, ini + dur]);
  function cita(cliente, s, barbero, fecha, ini, estado){
    if(!libre(fecha, barbero.id, ini, s.duracion_minutos)) return null;
    marca(fecha, barbero.id, ini, s.duracion_minutos);
    const v = {id:uuid(), cliente_id:cliente.id, fecha, anticipo_monto:0, anticipo_recibido:false, recibo_enviado:false, creado_en:ahoraIso(), descuento_pct:0};
    db.visitas.push(v);
    const c = {id:uuid(), cliente_id:cliente.id, servicio_id:s.id, estilo_id:null, visita_id:v.id, etiqueta:"", fecha, hora_inicio:hora(ini), hora_fin:hora(ini + s.duracion_minutos), estado, notas:"", creado_en:ahoraIso(), asistencia_confirmada:estado === "completada", confirmada_en:null, barbero_id:barbero.id};
    db.citas.push(c);
    if(estado === "completada") cliente.puntos_actuales = (cliente.puntos_actuales || 0) + 1;
    return c;
  }
  let semillaRnd = 7;
  const rnd = n => { semillaRnd = (semillaRnd * 9301 + 49297) % 233280; return Math.floor(semillaRnd / 233280 * n); };
  for(let d = -45; d <= 6; d++){
    const f = masDias(d), dow = f.getDay();
    if(dow === 0 || iso(f) === iso(dic8)) continue;
    const fi = iso(f);
    const cuantas = d < 0 ? 5 + rnd(5) : d === 0 ? 7 : Math.max(1, 6 - d);
    for(let k = 0; k < cuantas; k++){
      const cl = clientes[rnd(clientes.length)], s = servs[rnd(servs.length)], b = barbs[rnd(3)];
      const ini = 9 * 60 + rnd(18) * 30;
      if(ini + s.duracion_minutos > 19 * 60) continue;
      let estado = "confirmada";
      if(d < 0) estado = rnd(14) === 0 ? "no_asistio" : rnd(12) === 0 ? "cancelada" : "completada";
      if(d === 0){ const ahora = new Date(); if(ini + s.duracion_minutos <= ahora.getHours() * 60 + ahora.getMinutes()) estado = "completada"; }
      cita(cl, s, b, fi, ini, estado);
    }
  }
  for(let d = 2; d <= 8; d++){ const f = masDias(d); if(f.getDay() === 0 || iso(f) === iso(dic8)) continue; cita(clientes[0], servs.find(x => x.nombre === "Corte & Barba Prestige") || servs[0], barbs[0], iso(f), 16 * 60, "confirmada"); break; }
  const hoyI = iso(hoyD());
  db.citas.filter(c => c.fecha >= hoyI && c.estado === "confirmada").slice(0, 3).forEach(c => { c.asistencia_confirmada = true; c.confirmada_en = ahoraIso(); });
  db.citas.filter(c => c.estado === "completada").forEach(c => {
    if(rnd(4) === 0){ const p = db.productos[rnd(db.productos.length)]; db.ventas_producto.push({id:uuid(), producto_id:p.id, visita_id:c.visita_id, cliente_id:c.cliente_id, cantidad:1, precio_unit:p.precio, fecha:c.fecha, creado_en:ahoraIso()}); }
  });
  [["Renta del local", "Local", 3500, -30], ["Toallas y lavandería", "Insumos", 280, -12], ["Navajas y cuchillas", "Insumos", 190, -8], ["Luz", "Servicios", 640, -5], ["Café y bebidas de cortesía", "Insumos", 310, -3]]
    .forEach(([concepto, categoria, monto, d]) => db.gastos.push({id:uuid(), concepto, categoria, monto, fecha:iso(masDias(d)), notas:"", creado_en:ahoraIso()}));
  [[5, "Nunca me había hecho ese corte y quedé feliz. El lugar está bien bonito.", "Mateo"], [5, "Llevé a mi hijo y tuvieron toda la paciencia. Ya tenemos barbero.", "Carlos"], [5, "El ritual de barba con toalla caliente vale cada quetzal.", "José"], [4, "Muy buen ambiente, la bebida de cortesía es un detalle.", "Fernando"]]
    .forEach(([calificacion, comentario, nombre], i) => db.resenas.push({id:uuid(), cita_id:null, calificacion, comentario, nombre, creado_en:new Date(Date.now() - i * 4 * 864e5).toISOString()}));
  db.membresias.push({id:uuid(), cliente_id:clientes[0].id, plan_id:2, desde:iso(masDias(-10)), hasta:iso(masDias(20)), usados:1, activa:true, creado_en:ahoraIso()});
  db.membresias.push({id:uuid(), cliente_id:clientes[6].id, plan_id:1, desde:iso(masDias(-3)), hasta:iso(masDias(27)), usados:0, activa:true, creado_en:ahoraIso()});
  db.membresias.push({id:uuid(), cliente_id:clientes[3].id, plan_id:3, desde:iso(masDias(-26)), hasta:iso(masDias(4)), usados:3, activa:true, creado_en:ahoraIso()});
  db.membresias.push({id:uuid(), cliente_id:clientes[11].id, plan_id:2, desde:null, hasta:null, usados:0, activa:false, estado:"solicitada", barbero_id:b2.id, creado_en:new Date(Date.now() - 864e5).toISOString()});
  db.waitlist.push({id:uuid(), cliente_id:clientes[9].id, fecha_deseada:iso(masDias(1)), hora_desde:null, hora_hasta:null, estado:"esperando", creado_en:ahoraIso()});
  return db;
}

let DB;
function cargar(){ try{ const d = JSON.parse(localStorage.getItem(KEY) || "null"); if(d && d._v === VERSION) return d; }catch(e){} return null; }
function guardar(){ try{ localStorage.setItem(KEY, JSON.stringify(DB)); }catch(e){} }
const FOTOS_SRV = {"Corte Prestige":"img/muestra/srv-corte.jpg", "Corte & Barba Prestige":"img/muestra/srv-corte-barba.jpg", "Ritual de barba":"img/muestra/srv-barba.jpg", "Ritual de barba + mascarilla":"img/muestra/srv-barba-mascarilla.jpg", "Experiencia Prestige":"img/muestra/herramientas.jpg", "Líneas o diseños personalizados":"img/muestra/srv-disenos.jpg", "Mascarilla de carbón activado":"img/muestra/srv-carbon.jpg", "Bebida premium":"img/muestra/srv-bebida.jpg"};
DB = cargar() || semilla();
(DB.servicios || []).forEach(s=>{ if(!s.foto_url && FOTOS_SRV[s.nombre]) s.foto_url = FOTOS_SRV[s.nombre]; });
const FOTOS_PROD = {"Reuzel Pomade Roja · brillo alto":"img/muestra/prod-roja.jpg", "Reuzel Pomade Azul · fijación fuerte":"img/muestra/prod-azul.jpg", "Reuzel Matte · acabado mate":"img/muestra/prod-matte.jpg", "Aceite para barba":"img/muestra/prod-aceite.jpg", "Shampoo diario":"img/muestra/prod-shampoo.jpg"};
(DB.productos || []).forEach(p=>{ if(FOTOS_PROD[p.nombre] && (!p.foto_url || String(p.foto_url).startsWith("data:"))) p.foto_url = FOTOS_PROD[p.nombre]; });
guardar();

const canal = ("BroadcastChannel" in window) ? new BroadcastChannel("prestige-demo") : null;
const oyentes = [];
function avisar(tabla, eventType, nuevo, viejo){
  const p = {eventType, new:nuevo || {}, old:viejo || {}, table:tabla};
  if(canal) canal.postMessage(p);
}
if(canal) canal.onmessage = e => {
  DB = cargar() || DB;
  const p = e.data;
  oyentes.filter(o => o.table === p.table || o.table === "*").forEach(o => { try{ o.cb(p); }catch(err){ console.error(err); } });
  window.dispatchEvent(new CustomEvent("prestige-cambio", {detail:p}));
};
window.addEventListener("storage", e => { if(e.key === KEY) DB = cargar() || DB; });

const copia = o => JSON.parse(JSON.stringify(o));
function nuevaFila(t, o){
  const r = {...o};
  if(r.id == null) r.id = SERIAL.includes(t) ? ++DB._seq[t] : uuid();
  if(t !== "config_negocio" && r.creado_en == null && !SERIAL.includes(t)) r.creado_en = ahoraIso();
  if(t === "citas"){ r.estado = r.estado || "confirmada"; r.asistencia_confirmada = !!r.asistencia_confirmada; }
  if(t === "clientes"){ r.puntos_actuales = r.puntos_actuales || 0; r.telefono = tel(r.telefono); }
  if((t === "servicios" || t === "productos" || t === "barberos") && r.activo == null) r.activo = true;
  return r;
}

function como(v, patron){
  const re = new RegExp("^" + String(patron).replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".") + "$", "i");
  return re.test(String(v == null ? "" : v));
}
function cmp(v, op, val){
  const n = x => (x === null || x === undefined) ? x : (typeof x === "boolean" ? x : (isNaN(x) || x === "" ? String(x) : Number(x)));
  switch(op){
    case "eq": return v == val || (v === true && val === "true") || (v === false && val === "false");
    case "neq": return !(v == val);
    case "gt": return v != null && n(v) > n(val);
    case "gte": return v != null && n(v) >= n(val);
    case "lt": return v != null && n(v) < n(val);
    case "lte": return v != null && n(v) <= n(val);
    case "in": return (Array.isArray(val) ? val : String(val).replace(/^\(|\)$/g, "").split(",")).some(x => x == v);
    case "is": return val === null || val === "null" ? v == null : v === val || String(v) === String(val);
    case "ilike": return como(v, val);
    case "like": return como(v, val);
    case "cs": case "contains": return Array.isArray(v) && (Array.isArray(val) ? val : [val]).every(x => v.includes(x));
  }
  return true;
}
function partirOr(s){
  return s.split(",").map(p => { const [col, op, ...resto] = p.split("."); return {col, op, val:resto.join(".")}; });
}

class Q {
  constructor(t){ this.t = t; this.op = "select"; this.fs = []; this.ord = []; this.lim = null; this.uno = null; this.cols = "*"; this.opts = {}; this.ret = false; this.payload = null; }
  select(cols = "*", opts = {}){ if(this.op === "select"){ this.cols = cols; this.opts = opts || {}; } else { this.ret = true; this.cols = cols; } return this; }
  insert(o){ this.op = "insert"; this.payload = o; return this; }
  upsert(o, opts = {}){ this.op = "upsert"; this.payload = o; this.conflict = opts.onConflict || "id"; return this; }
  update(o){ this.op = "update"; this.payload = o; return this; }
  delete(){ this.op = "delete"; return this; }
  _f(fn){ this.fs.push(fn); return this; }
  eq(c, v){ return this._f(r => cmp(r[c], "eq", v)); }
  neq(c, v){ return this._f(r => cmp(r[c], "neq", v)); }
  gt(c, v){ return this._f(r => cmp(r[c], "gt", v)); }
  gte(c, v){ return this._f(r => cmp(r[c], "gte", v)); }
  lt(c, v){ return this._f(r => cmp(r[c], "lt", v)); }
  lte(c, v){ return this._f(r => cmp(r[c], "lte", v)); }
  in(c, v){ return this._f(r => cmp(r[c], "in", v)); }
  is(c, v){ return this._f(r => cmp(r[c], "is", v)); }
  ilike(c, v){ return this._f(r => como(r[c], v)); }
  like(c, v){ return this._f(r => como(r[c], v)); }
  contains(c, v){ return this._f(r => cmp(r[c], "cs", v)); }
  match(o){ Object.entries(o).forEach(([c, v]) => this.eq(c, v)); return this; }
  filter(c, op, v){ return this._f(r => cmp(r[c], op, v)); }
  not(c, op, v){ return this._f(r => !cmp(r[c], op, v)); }
  or(s){ const ps = partirOr(s); return this._f(r => ps.some(p => cmp(r[p.col], p.op, p.val))); }
  order(c, o = {}){ this.ord.push([c, o.ascending !== false, o.nullsFirst]); return this; }
  limit(n){ this.lim = n; return this; }
  range(a, b){ this.rng = [a, b]; return this; }
  single(){ this.uno = "single"; return this; }
  maybeSingle(){ this.uno = "maybe"; return this; }
  then(ok, mal){ return new Promise(r => setTimeout(r, 40 + Math.random() * 60)).then(() => this._run()).then(ok, mal); }
  _filas(){ return (DB[this.t] || []).filter(r => this.fs.every(f => f(r))); }
  _forma(rows){
    const rel = [...String(this.cols).matchAll(/(\w+)\(([^)]*)\)/g)].map(m => [m[1], m[2].split(",").map(s => s.trim()).filter(Boolean)]);
    return rows.map(r => {
      const o = copia(r);
      rel.forEach(([tabla, campos]) => {
        const fk = FK[tabla], fila = fk && (DB[tabla] || []).find(x => x.id === r[fk]);
        if(!fila){ o[tabla] = null; return; }
        const sub = {}; (campos.includes("*") ? Object.keys(fila) : campos).forEach(k => sub[k] = fila[k]);
        o[tabla] = copia(sub);
      });
      return o;
    });
  }
  _run(){
    try{
      DB = cargar() || DB;
      if(!DB[this.t]) DB[this.t] = [];
      const tabla = DB[this.t];
      if(this.op === "select"){
        let rows = this._filas();
        if(this.opts.head) return {data:null, count:rows.length, error:null};
        this.ord.slice().reverse().forEach(([c, asc]) => rows.sort((a, b) => { const x = a[c], y = b[c]; if(x == y) return 0; if(x == null) return 1; if(y == null) return -1; return (x > y ? 1 : -1) * (asc ? 1 : -1); }));
        const total = rows.length;
        if(this.rng) rows = rows.slice(this.rng[0], this.rng[1] + 1);
        if(this.lim != null) rows = rows.slice(0, this.lim);
        rows = this._forma(rows);
        return this._fin(rows, total);
      }
      let afectadas = [];
      if(this.op === "insert" || this.op === "upsert"){
        const lista = Array.isArray(this.payload) ? this.payload : [this.payload];
        for(const o of lista){
          if(this.op === "upsert"){
            const ex = tabla.find(r => String(this.conflict).split(",").every(k => r[k] != null && r[k] == o[k]));
            if(ex){ const viejo = copia(ex); Object.assign(ex, o); afectadas.push(ex); avisar(this.t, "UPDATE", copia(ex), viejo); continue; }
          }
          if(this.t === "clientes" && o.telefono && tabla.some(r => r.telefono === tel(o.telefono))) return {data:null, error:{message:"duplicate key value violates unique constraint", code:"23505"}};
          const r = nuevaFila(this.t, o);
          if(this.t === "citas" && choque(r)) return {data:null, error:{message:"conflicting key value violates exclusion constraint", code:"23P01"}};
          tabla.push(r); afectadas.push(r); avisar(this.t, "INSERT", copia(r));
        }
      } else if(this.op === "update"){
        for(const r of this._filas()){
          const viejo = copia(r);
          const prueba = {...r, ...this.payload};
          if(this.t === "citas" && choque(prueba)) return {data:null, error:{message:"conflicting key value violates exclusion constraint", code:"23P01"}};
          Object.assign(r, this.payload); afectadas.push(r); avisar(this.t, "UPDATE", copia(r), viejo);
        }
      } else if(this.op === "delete"){
        const borrar = this._filas();
        DB[this.t] = tabla.filter(r => !borrar.includes(r));
        afectadas = borrar; borrar.forEach(r => avisar(this.t, "DELETE", {}, copia(r)));
      }
      guardar();
      if(!this.ret) return {data:null, error:null};
      return this._fin(this._forma(afectadas), afectadas.length);
    }catch(e){ console.error(e); return {data:null, error:{message:String(e.message || e)}}; }
  }
  _fin(rows, total){
    if(this.uno === "single") return rows.length === 1 ? {data:rows[0], error:null} : {data:null, error:{message:"JSON object requested, multiple (or no) rows returned", code:"PGRST116"}};
    if(this.uno === "maybe") return {data:rows[0] || null, error:null};
    return {data:rows, error:null, count:total};
  }
}

function choque(c){
  if(!["confirmada","completada"].includes(c.estado)) return false;
  const a = mins(c.hora_inicio), z = mins(c.hora_fin);
  if(z <= a) return false;
  return DB.citas.some(x => x.id !== c.id && x.fecha === c.fecha && (x.barbero_id || null) === (c.barbero_id || null) && ["confirmada","completada"].includes(x.estado) && a < mins(x.hora_fin) && z > mins(x.hora_inicio));
}

function ahoraGT(){ const d = new Date(); return {fecha:iso(d), min:d.getHours() * 60 + d.getMinutes()}; }
function validarSlot(fecha, ini, dur, barberoId){
  const a = ahoraGT();
  const lim = iso(masDias(60));
  if(fecha < a.fecha || fecha > lim) return "fecha_invalida";
  const [y, m, d] = fecha.split("-").map(Number), dow = new Date(y, m - 1, d).getDay();
  const h = DB.horarios.find(x => x.dia_semana === dow);
  if(!h || !h.activo) return "cerrado";
  if(fecha === a.fecha && ini < a.min) return "hora_pasada";
  if(ini < mins(h.hora_inicio) || ini + dur > mins(h.hora_fin)) return "fuera_de_horario";
  if(DB.bloqueos.some(b => b.fecha === fecha && (b.todo_el_dia || (b.hora_inicio && b.hora_fin && ini < mins(b.hora_fin) && ini + dur > mins(b.hora_inicio))) && (!b.barbero_id || b.barbero_id === barberoId))) return "bloqueado";
  if(DB.descansos.some(x => x.activo && (x.dias || []).includes(dow) && ini < mins(x.hora_fin) && ini + dur > mins(x.hora_inicio) && (!x.barbero_id || x.barbero_id === barberoId))) return "descanso";
  return null;
}
function barberoLibre(fecha, ini, dur, excluirVisita){
  const activos = DB.barberos.filter(b => b.activo).sort((a, b) => a.orden - b.orden);
  const carga = b => DB.citas.filter(c => c.fecha === fecha && c.barbero_id === b.id && c.estado !== "cancelada").length;
  return activos.filter(b => !validarSlot(fecha, ini, dur, b.id) && !DB.citas.some(c => c.barbero_id === b.id && c.fecha === fecha && c.estado !== "cancelada" && c.visita_id !== excluirVisita && ini < mins(c.hora_fin) && ini + dur > mins(c.hora_inicio)))
    .sort((a, b) => carga(a) - carga(b))[0] || null;
}
function membresiaDe(clienteId){
  const hoy = iso(hoyD());
  const m = DB.membresias.find(x => x.cliente_id === clienteId && x.activa && x.desde <= hoy && x.hasta >= hoy);
  if(!m) return null;
  const plan = DB.membresia_planes.find(p => p.id === m.plan_id);
  return plan ? {...copia(m), plan:copia(plan), quedan:Math.max(0, plan.usos_mes - (m.usados || 0))} : null;
}

function claveDe(c){ return c.clave !== undefined && c.clave !== null && c.clave !== "" ? String(c.clave) : (c.telefono === "55551234" && c.clave === undefined ? "demo1234" : null); }
const RPC = {
  horarios_ocupados({p_desde, p_hasta, p_excluir_visita}){
    return DB.citas.filter(c => c.fecha >= p_desde && c.fecha <= p_hasta && c.estado !== "cancelada" && (!p_excluir_visita || c.visita_id !== p_excluir_visita))
      .map(c => ({fecha:c.fecha, hora_inicio:c.hora_inicio, hora_fin:c.hora_fin, estado:c.estado, barbero_id:c.barbero_id || null}));
  },
  resenas_publicas(){
    return DB.resenas.slice().sort((a, b) => a.creado_en < b.creado_en ? 1 : -1).map(r => {
      const c = r.cita_id && DB.citas.find(x => x.id === r.cita_id), cl = c && DB.clientes.find(x => x.id === c.cliente_id);
      return {calificacion:r.calificacion, comentario:r.comentario, nombre:(r.nombre || "").trim() || (cl ? cl.nombre.split(" ")[0] : ""), creado_en:r.creado_en};
    });
  },
  enviar_resena({p_calificacion, p_comentario, p_nombre}){
    if(!(p_calificacion >= 1 && p_calificacion <= 5)) throw new Error("datos_invalidos");
    DB.resenas.push({id:uuid(), cita_id:null, calificacion:p_calificacion, comentario:String(p_comentario || "").trim().slice(0, 600), nombre:String(p_nombre || "").trim().slice(0, 40), creado_en:ahoraIso()});
    return null;
  },
  tiene_cumple({p_telefono}){ return DB.clientes.some(c => c.telefono === tel(p_telefono) && c.cumple_mes != null); },
  guardar_cumple({p_telefono, p_dia, p_mes}){
    const c = DB.clientes.find(x => x.telefono === tel(p_telefono) && x.cumple_mes == null);
    if(!c || !p_dia || !p_mes) return false; c.cumple_dia = p_dia; c.cumple_mes = p_mes; return true;
  },
  reservar(a){
    const t = tel(a.p_telefono), nom = String(a.p_nombre || "").trim().slice(0, 80);
    if(nom.length < 2 || t.length < 8) return {error:"datos_invalidos"};
    if(!a.p_fecha || !a.p_hora || !Array.isArray(a.p_items) || !a.p_items.length || a.p_items.length > 8) return {error:"datos_invalidos"};
    let dur = 0; const servs = [];
    for(const it of a.p_items){ const s = DB.servicios.find(x => x.id == it.servicio_id && x.activo); if(!s) return {error:"servicio_invalido"}; servs.push([s, it]); dur += s.duracion_minutos; }
    const ini = mins(a.p_hora);
    let barbero = a.p_barbero_id ? DB.barberos.find(b => b.id == a.p_barbero_id && b.activo) : null;
    if(a.p_barbero_id && !barbero) return {error:"datos_invalidos"};
    if(!barbero){ barbero = barberoLibre(a.p_fecha, ini, dur); if(!barbero) return {error:"ocupado"}; }
    const err = validarSlot(a.p_fecha, ini, dur, barbero.id); if(err) return {error:err};
    let cli = DB.clientes.find(c => c.telefono === t), nuevo = false;
    if(!cli){
      let ref = null;
      if(String(a.p_codigo_ref || "").trim()) ref = (DB.clientes.find(c => c.codigo_referido === String(a.p_codigo_ref).trim().toUpperCase()) || {}).id || null;
      cli = nuevaFila("clientes", {nombre:nom, telefono:t, codigo_referido:nom.split(" ")[0].toUpperCase().slice(0, 5) + Math.floor(100 + Math.random() * 900), referido_por:ref, notas:"", preferencias:"", temas_conversacion:"", forma_trabajo:""});
      DB.clientes.push(cli); nuevo = true;
    }
    if(cli.cumple_mes == null && a.p_cumple_dia && a.p_cumple_mes){ cli.cumple_dia = a.p_cumple_dia; cli.cumple_mes = a.p_cumple_mes; }
    const hoy = iso(hoyD());
    if(DB.citas.filter(c => c.cliente_id === cli.id && c.estado === "confirmada" && c.fecha >= hoy).length >= 10) return {error:"limite_citas"};
    if(!a.p_forzar){
      const mismas = DB.citas.filter(c => c.cliente_id === cli.id && c.fecha === a.p_fecha && c.estado === "confirmada").sort((x, y) => x.hora_inicio < y.hora_inicio ? -1 : 1);
      if(mismas.length){ const s = DB.servicios.find(x => x.id === mismas[0].servicio_id); return {conflicto:{hora_inicio:mismas[0].hora_inicio, servicio:s ? s.nombre : "", cantidad:mismas.length}}; }
    }
    const previas = DB.citas.filter(c => c.cliente_id === cli.id && c.estado === "completada").length;
    const promo = Number((DB.config_negocio[0] || {}).promo_apertura) || 0;
    const descuento = (nuevo || previas === 0) && promo > 0 && !DB.visitas.some(v => v.cliente_id === cli.id && v.descuento_pct) ? promo : 0;
    const memb = membresiaDe(cli.id);
    const visita = {id:uuid(), cliente_id:cli.id, fecha:a.p_fecha, anticipo_monto:0, anticipo_recibido:false, recibo_enviado:false, creado_en:ahoraIso(), descuento_pct:descuento, membresia_id:null};
    const nuevas = []; let cursor = ini;
    for(const [s, it] of servs){
      const c = nuevaFila("citas", {cliente_id:cli.id, servicio_id:s.id, estilo_id:a.p_estilo_id || null, visita_id:visita.id, etiqueta:String(it.etiqueta || "").trim().slice(0, 30), fecha:a.p_fecha, hora_inicio:hora(cursor), hora_fin:hora(cursor + s.duracion_minutos), estado:"confirmada", barbero_id:barbero.id, notas:""});
      if(choque(c) && s.duracion_minutos > 0) return {error:"ocupado"};
      if(memb && memb.quedan > 0 && s.id === memb.plan.servicio_id && !visita.membresia_id) visita.membresia_id = memb.id;
      nuevas.push(c); cursor += s.duracion_minutos;
    }
    const prods = [];
    for(const it of (a.p_productos || [])){
      const n = Number(it.cantidad) || 0; if(n < 1) continue;
      const p = DB.productos.find(x => x.id == it.producto_id && x.activo); if(!p) return {error:"producto_invalido"};
      if(p.stock != null && p.stock < n) return {error:"sin_stock"};
      prods.push([p, n]);
    }
    DB.visitas.push(visita);
    nuevas.forEach(c => { DB.citas.push(c); avisar("citas", "INSERT", copia(c)); });
    prods.forEach(([p, n]) => { if(p.stock != null) p.stock -= n; DB.ventas_producto.push({id:uuid(), producto_id:p.id, visita_id:visita.id, cliente_id:cli.id, cantidad:n, precio_unit:p.precio, fecha:a.p_fecha, creado_en:ahoraIso()}); });
    return {ok:true, cliente:{id:cli.id, nombre:cli.nombre, codigo_referido:cli.codigo_referido}, visita_id:visita.id, cita_id:nuevas[0].id, citas:nuevas.map(c => c.id),
      hora_fin:hora(cursor), productos:prods.map(([p, n]) => ({producto_id:p.id, cantidad:n, precio_unit:p.precio})), barbero:{id:barbero.id, nombre:barbero.nombre}, descuento_pct:descuento, membresia:visita.membresia_id ? memb.plan.nombre : null};
  },
  cliente_clave_estado({p_telefono}){
    const c = DB.clientes.find(x => x.telefono === tel(p_telefono));
    if(!c) return {existe:false};
    return {existe:true, tiene_clave:!!claveDe(c), nombre:c.nombre};
  },
  cliente_entrar({p_telefono, p_clave}){
    const c = DB.clientes.find(x => x.telefono === tel(p_telefono));
    if(!c) return false;
    const v = String(p_clave || "").trim();
    if(c.codigo_entrada && v.replace(/\D/g, "") === c.codigo_entrada && Number(c.codigo_vence) > Date.now()){ c.codigo_entrada = null; c.codigo_vence = null; return {codigo:true}; }
    const k = claveDe(c);
    if(!k) return true;
    return k === v;
  },
  cliente_guardar_clave({p_telefono, p_clave, p_actual}){
    const c = DB.clientes.find(x => x.telefono === tel(p_telefono));
    const n = String(p_clave || "");
    if(!c || n.length < 6) return false;
    const k = claveDe(c);
    if(k && k !== p_actual) return false;
    c.clave = n; return true;
  },
  cliente_mi_clave({p_telefono}){
    const c = DB.clientes.find(x => x.telefono === tel(p_telefono));
    return c ? claveDe(c) : null;
  },
  cliente_ver_clave({p_buscar}){
    if(!localStorage.getItem("prestige_demo_sesion")) return null;
    const q = String(p_buscar || "").trim(), t = tel(q), cod = q.toUpperCase();
    const c = DB.clientes.find(x => (t.length >= 8 && x.telefono === t) || (cod && String(x.codigo_referido || "").toUpperCase() === cod));
    if(!c) return null;
    return {id:c.id, nombre:c.nombre, telefono:c.telefono, codigo:c.codigo_referido || "", clave:claveDe(c) || null};
  },
  cliente_codigo_entrada({p_telefono}){
    if(!localStorage.getItem("prestige_demo_sesion")) return null;
    const c = DB.clientes.find(x => x.telefono === tel(p_telefono));
    if(!c) return null;
    const cod = String(100000 + Math.floor(Math.random() * 900000));
    c.codigo_entrada = cod; c.codigo_vence = Date.now() + 30 * 60000;
    return cod;
  },
  mis_datos({p_telefono}){
    const t = tel(p_telefono); if(t.length < 8) return null;
    const cli = DB.clientes.find(c => c.telefono === t); if(!cli) return null;
    const desde = iso(masDias(-180)), hoy = iso(hoyD());
    const citas = DB.citas.filter(c => c.cliente_id === cli.id && c.fecha >= desde).map(c => {
      const s = DB.servicios.find(x => x.id === c.servicio_id) || {}, e = DB.estilos_corte.find(x => x.id === c.estilo_id), b = DB.barberos.find(x => x.id === c.barbero_id);
      return {id:c.id, visita_id:c.visita_id, cliente_id:c.cliente_id, servicio_id:c.servicio_id, estilo_id:c.estilo_id, etiqueta:c.etiqueta, fecha:c.fecha, hora_inicio:c.hora_inicio, hora_fin:c.hora_fin, estado:c.estado, asistencia_confirmada:c.asistencia_confirmada,
        servicios:{nombre:s.nombre, precio:s.precio}, estilos_corte:e ? {nombre:e.nombre} : null, barbero_id:c.barbero_id, barberos:b ? {nombre:b.nombre} : null};
    }).sort((a, b) => a.fecha === b.fecha ? (a.hora_inicio < b.hora_inicio ? -1 : 1) : (a.fecha < b.fecha ? 1 : -1));
    return {cliente:{id:cli.id, nombre:cli.nombre, telefono:cli.telefono, tiene_clave:!!claveDe(cli), puntos_actuales:cli.puntos_actuales, codigo_referido:cli.codigo_referido, estilo_preferido_id:cli.estilo_preferido_id, tiene_cumple:cli.cumple_mes != null, premios:cli.premios_canjeados || 0},
      citas, espera:DB.waitlist.filter(w => w.cliente_id === cli.id && w.estado === "esperando" && w.fecha_deseada >= hoy).map(w => ({id:w.id, fecha_deseada:w.fecha_deseada, estado:w.estado})),
      membresia:membresiaDe(cli.id)};
  },
  cita_accion({p_telefono, p_visita, p_accion, p_fecha, p_hora}){
    const cli = DB.clientes.find(c => c.telefono === tel(p_telefono));
    if(!cli || !p_visita) return {error:"no_encontrada"};
    const filas = DB.citas.filter(c => c.visita_id === p_visita && c.cliente_id === cli.id && c.estado === "confirmada").sort((a, b) => a.hora_inicio < b.hora_inicio ? -1 : 1);
    if(!filas.length) return {error:"no_encontrada"};
    if(p_accion === "confirmar"){ filas.forEach(c => { const v = copia(c); c.asistencia_confirmada = true; c.confirmada_en = ahoraIso(); avisar("citas", "UPDATE", copia(c), v); }); return {ok:true}; }
    const horas = Number((DB.config_negocio[0] || {}).horas_cambio) || 2;
    const [y, m, d] = filas[0].fecha.split("-").map(Number), ini = mins(filas[0].hora_inicio);
    if(new Date(y, m - 1, d, Math.floor(ini / 60), ini % 60) - new Date() < horas * 3600e3) return {error:"muy_tarde"};
    if(p_accion === "cancelar"){ filas.forEach(c => { const v = copia(c); c.estado = "cancelada"; avisar("citas", "UPDATE", copia(c), v); }); return {ok:true}; }
    if(p_accion === "reprogramar"){
      if(!p_fecha || !p_hora) return {error:"datos_invalidos"};
      const dur = filas.reduce((a, c) => a + mins(c.hora_fin) - mins(c.hora_inicio), 0), nIni = mins(p_hora), delta = nIni - ini;
      let bId = filas[0].barbero_id;
      if(validarSlot(p_fecha, nIni, dur, bId)) return {error:validarSlot(p_fecha, nIni, dur, bId)};
      const ocup = DB.citas.some(c => c.barbero_id === bId && c.fecha === p_fecha && c.estado !== "cancelada" && c.visita_id !== p_visita && nIni < mins(c.hora_fin) && nIni + dur > mins(c.hora_inicio));
      if(ocup){ const otro = barberoLibre(p_fecha, nIni, dur, p_visita); if(!otro) return {error:"ocupado"}; bId = otro.id; }
      filas.forEach(c => { const v = copia(c); c.fecha = p_fecha; c.hora_inicio = hora(mins(c.hora_inicio) + delta); c.hora_fin = hora(mins(c.hora_fin) + delta); c.barbero_id = bId; c.asistencia_confirmada = true; c.confirmada_en = ahoraIso(); avisar("citas", "UPDATE", copia(c), v); });
      return {ok:true};
    }
    return {error:"accion_invalida"};
  },
  anotar_espera({p_nombre, p_telefono, p_fecha}){
    const t = tel(p_telefono), nom = String(p_nombre || "").trim();
    if(nom.length < 2 || t.length < 8 || !p_fecha || p_fecha < iso(hoyD())) return {error:"datos_invalidos"};
    let cli = DB.clientes.find(c => c.telefono === t);
    if(!cli){ cli = nuevaFila("clientes", {nombre:nom, telefono:t, codigo_referido:nom.split(" ")[0].toUpperCase().slice(0, 5) + Math.floor(100 + Math.random() * 900)}); DB.clientes.push(cli); }
    if(DB.waitlist.some(w => w.cliente_id === cli.id && w.fecha_deseada === p_fecha && w.estado === "esperando")) return {ok:true, ya:true};
    DB.waitlist.push({id:uuid(), cliente_id:cli.id, fecha_deseada:p_fecha, hora_desde:null, hora_hasta:null, estado:"esperando", creado_en:ahoraIso()});
    return {ok:true, ya:false};
  },
  registrar_foto({p_visita, p_telefono, p_ruta}){
    const cli = DB.clientes.find(c => c.telefono === tel(p_telefono));
    const ok = cli && DB.citas.some(c => c.visita_id === p_visita && c.cliente_id === cli.id && c.estado === "confirmada");
    if(!ok) return {error:"no_permitido"};
    DB.cita_fotos.push({id:uuid(), visita_id:p_visita, cliente_id:cli.id, ruta:p_ruta, creado_en:ahoraIso()});
    return {ok:true};
  },
  eliminar_cliente({p_id}){
    const visitas = DB.visitas.filter(v => v.cliente_id === p_id).map(v => v.id);
    DB.citas = DB.citas.filter(c => c.cliente_id !== p_id); DB.visitas = DB.visitas.filter(v => v.cliente_id !== p_id);
    DB.waitlist = DB.waitlist.filter(w => w.cliente_id !== p_id); DB.ventas_producto = DB.ventas_producto.filter(v => v.cliente_id !== p_id && !visitas.includes(v.visita_id));
    DB.membresias = DB.membresias.filter(m => m.cliente_id !== p_id); DB.clientes = DB.clientes.filter(c => c.id !== p_id);
    return null;
  },
  unir_clientes({p_origen, p_destino}){
    const o = DB.clientes.find(c => c.id === p_origen), d = DB.clientes.find(c => c.id === p_destino);
    if(!o || !d) throw new Error("no_encontrada");
    ["citas","visitas","waitlist","ventas_producto","membresias","cita_fotos"].forEach(t => DB[t].forEach(r => { if(r.cliente_id === p_origen) r.cliente_id = p_destino; }));
    d.puntos_actuales = (d.puntos_actuales || 0) + (o.puntos_actuales || 0);
    d.notas = [d.notas, o.notas].filter(Boolean).join("\n");
    DB.clientes = DB.clientes.filter(c => c.id !== p_origen);
    return null;
  },
};

const archivos = {};
const client = {
  from: t => new Q(t),
  rpc(nombre, args = {}){
    return new Promise(r => setTimeout(r, 60 + Math.random() * 80)).then(() => {
      DB = cargar() || DB;
      const fn = RPC[nombre];
      if(!fn) return {data:null, error:{message:"funcion_no_existe"}};
      try{ const data = fn(args); guardar(); return {data, error:null}; }
      catch(e){ return {data:null, error:{message:String(e.message || e)}}; }
    });
  },
  storage:{
    from(bucket){
      return {
        upload: async (ruta, blob) => { archivos[bucket + "/" + ruta] = URL.createObjectURL(blob); return {data:{path:ruta}, error:null}; },
        getPublicUrl: ruta => ({data:{publicUrl:archivos[bucket + "/" + ruta] || ""}}),
        createSignedUrls: async (rutas) => ({data:rutas.map(r => ({path:r, signedUrl:archivos[bucket + "/" + r] || ""})), error:null}),
        remove: async () => ({data:null, error:null}),
      };
    }
  },
  auth:{
    async getSession(){ return {data:{session: localStorage.getItem("prestige_demo_sesion") ? {user:{email:localStorage.getItem("prestige_demo_sesion")}} : null}}; },
    async signInWithPassword({email, password}){
      if(!email || !password) return {data:null, error:{message:"Invalid login credentials"}};
      localStorage.setItem("prestige_demo_sesion", email); return {data:{session:{user:{email}}}, error:null};
    },
    async signOut(){ localStorage.removeItem("prestige_demo_sesion"); return {error:null}; },
    onAuthStateChange(){ return {data:{subscription:{unsubscribe(){}}}}; },
  },
  channel(){
    const ch = {
      on(tipo, filtro, cb){ oyentes.push({table:(filtro && filtro.table) || "*", cb}); return ch; },
      subscribe(){ return ch; },
    };
    return ch;
  },
  removeChannel(){ oyentes.length = 0; },
  functions:{ invoke: async () => ({data:null, error:null}) },
};

window.supabase = {createClient: () => client};
window.PRESTIGE = {
  db: () => DB,
  guardar,
  membresiaDe,
  barberoLibre,
  reiniciar(){ localStorage.removeItem(KEY); DB = semilla(); guardar(); if(canal) canal.postMessage({eventType:"RESET", table:"*", new:{}, old:{}}); },
};
})();
