const PUB_COL = {cafe:{f:"#6B2B14", f2:"#5E2410", t:"#F3E7D3", n:"Café"}, negro:{f:"#0E0E0E", f2:"#050505", t:"#F3E7D3", n:"Negro"}};
const PUB_FMT = {post:{w:1080, h:1350, n:"Publicación"}, historia:{w:1080, h:1920, n:"Historia"}};
const PUB_FOTOS = ["salon", "sillas", "srv-corte", "srv-corte-barba", "srv-barba", "srv-disenos", "diego", "kevin", "andres", "herramientas", "portada", "prod-roja"].map(n=> `img/muestra/${n}.jpg`);
const PUB_TIPOS = {
  aviso:{n:"Aviso", d:"Cerrado, horario o noticia", campos:[["arriba", "Línea de arriba", "Martes 8 de diciembre"], ["grande", "Palabra grande", "CERRADA"], ["abajo", "Línea de abajo", "Por nuestro convivio"]]},
  frase:{n:"Frase", d:"Con el poste y las navajas", campos:[["grande", "Frase grande", "NO QUEREMOS"], ["abajo", "Línea de abajo", "Que vengas solo por un corte"]]},
  experiencia:{n:"Frase con foto", d:"Texto al centro sobre la foto", foto:1, campos:[["arriba", "Cita pequeña", "“Es solo una barbería”"], ["grande", "Frase grande", "NO, ES LA\nEXPERIENCIA\nPRESTIGE"]]},
  dos:{n:"Dos fotos", d:"Lo que dijo y la respuesta", foto:2, campos:[["arriba", "Arriba", "“NUNCA ME HABÍA\nHECHO ESE CORTE”"], ["grande", "Abajo", "ESA ES LA IDEA"]]},
  corte:{n:"Foto del corte", d:"Frase corta en la esquina", foto:1, campos:[["grande", "Frase", "Un buen\ncorte"]]},
  precios:{n:"Precios", d:"Sale de sus servicios", campos:[["grande", "Título", "PRECIOS"], ["abajo", "Línea de abajo", "Todo incluye bebida de cortesía"]]},
  espacios:{n:"Espacios libres", d:"Con las horas de verdad", campos:[["grande", "Frase grande", "HAY ESPACIO"], ["abajo", "Línea de abajo", "Agenda en línea o por WhatsApp"]]}
};
let PUB_LOGO = null, PUB_EMB = null;
function pubEstado(){
  if(!S.pub){
    const c = {}; Object.entries(PUB_TIPOS).forEach(([k, t])=>{ c[k] = {}; t.campos.forEach(([id, , v])=> c[k][id] = v); });
    S.pub = {tipo:"aviso", fmt:"post", col:"cafe", c, foto1:PUB_FOTOS[0], foto2:PUB_FOTOS[2], dia:""};
  }
  return S.pub;
}
async function pubRecursos(){
  if(!PUB_LOGO) PUB_LOGO = await cargarImg("img/logo-hd.png");
  if(!PUB_EMB && PUB_LOGO){
    const c = document.createElement("canvas"); c.width = 560; c.height = 350;
    c.getContext("2d").drawImage(PUB_LOGO, 97, 0, 560, 350, 0, 0, 560, 350); PUB_EMB = c;
  }
  try{ await Promise.all(["300 40px Montserrat", "400 40px Montserrat", "500 40px Montserrat", "700 40px Montserrat", "800 40px Montserrat"].map(f=> document.fonts.load(f))); }catch(e){}
}
function pubFuente(ctx, peso, tam){ ctx.font = `${peso} ${tam}px Montserrat, 'Plus Jakarta Sans', sans-serif`; }
function pubEsp(ctx, v){ if("letterSpacing" in ctx) ctx.letterSpacing = v + "px"; }
function pubAjustar(ctx, lineas, peso, max, min, ancho, esp = 0){
  let t = max;
  for(; t > min; t -= 4){ pubFuente(ctx, peso, t); pubEsp(ctx, esp * t / 100); if(lineas.every(l=> ctx.measureText(l).width <= ancho)) break; }
  pubFuente(ctx, peso, t); pubEsp(ctx, esp * t / 100); return t;
}
function pubFondo(ctx, W, H, col){
  const c = PUB_COL[col] || PUB_COL.cafe;
  ctx.fillStyle = c.f; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H * .42, 0, W / 2, H * .42, H * .8); g.addColorStop(0, "rgba(255,255,255,.05)"); g.addColorStop(1, "rgba(0,0,0,.18)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function pubLogo(ctx, W, H, ancho = 230){
  if(!PUB_LOGO) return;
  const h = ancho * PUB_LOGO.height / PUB_LOGO.width; ctx.drawImage(PUB_LOGO, (W - ancho) / 2, H - h - (H > 1500 ? 150 : 90), ancho, h);
}
function pubCubrir(ctx, img, x, y, w, h){
  if(!img){ ctx.fillStyle = "#1A1A1A"; ctx.fillRect(x, y, w, h); return; }
  const k = Math.max(w / img.width, h / img.height), iw = img.width * k, ih = img.height * k;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); ctx.restore();
}
function pubSombra(ctx, on){ ctx.shadowColor = on ? "rgba(0,0,0,.55)" : "transparent"; ctx.shadowBlur = on ? 24 : 0; ctx.shadowOffsetY = on ? 4 : 0; }
function pubLineas(t){ return String(t || "").split("\n").map(s=> s.trim()).filter(Boolean); }
function pubCentro(ctx, lineas, x, y, alto){ lineas.forEach((l, i)=> ctx.fillText(l, x, y + i * alto)); return y + (lineas.length - 1) * alto; }
async function pubDibujar(cv, st, escala = 1){
  await pubRecursos();
  const F = PUB_FMT[st.fmt] || PUB_FMT.post, W = F.w, H = F.h, c = st.c[st.tipo] || {}, col = PUB_COL[st.col] || PUB_COL.cafe, hist = st.fmt === "historia";
  cv.width = Math.round(W * escala); cv.height = Math.round(H * escala);
  const ctx = cv.getContext("2d"); ctx.setTransform(escala, 0, 0, escala, 0, 0);
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; pubEsp(ctx, 0); pubSombra(ctx, false);
  const cx = W / 2, ancho = W - 180, crema = col.t;
  const tipo = st.tipo;
  if(tipo === "aviso"){
    pubFondo(ctx, W, H, st.col);
    const g = pubLineas(c.grande), yc = H * (hist ? .44 : .42);
    ctx.fillStyle = crema; pubAjustar(ctx, [c.arriba || ""], 400, 58, 30, ancho); ctx.fillText(c.arriba || "", cx, yc - 120);
    const t = pubAjustar(ctx, g, 700, 170, 60, ancho, 1);
    const fin = pubCentro(ctx, g, cx, yc + t * .38, t * 1.02);
    pubEsp(ctx, 0); pubFuente(ctx, 600, 44); ctx.fillText(c.abajo || "", cx, fin + 110);
    pubLogo(ctx, W, H);
  } else if(tipo === "frase"){
    pubFondo(ctx, W, H, st.col);
    const ew = 330, eh = ew * 350 / 560, g = pubLineas(c.grande), t = pubAjustar(ctx, g, 800, 140, 56, ancho, 1);
    const total = eh + 40 + 4 + 40 + t * .82 + (g.length - 1) * t * 1.04 + 40 + 4 + 120, top = (H - total) / 2 - 20;
    if(PUB_EMB) ctx.drawImage(PUB_EMB, cx - ew / 2, top, ew, eh);
    const y1 = top + eh + 40;
    ctx.fillStyle = crema; ctx.fillRect(cx - 330, y1, 660, 4);
    const fin = pubCentro(ctx, g, cx, y1 + 40 + t * .82, t * 1.04);
    ctx.fillRect(cx - 330, fin + 40, 660, 4);
    pubEsp(ctx, 0); pubFuente(ctx, 500, 46); ctx.fillText(c.abajo || "", cx, fin + 120);
  } else if(tipo === "experiencia"){
    pubCubrir(ctx, await cargarImg(st.foto1), 0, 0, W, H);
    const g0 = ctx.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, "rgba(0,0,0,.25)"); g0.addColorStop(.5, "rgba(0,0,0,.5)"); g0.addColorStop(1, "rgba(0,0,0,.3)"); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    pubSombra(ctx, true); ctx.fillStyle = "#FFFFFF";
    const g = pubLineas(c.grande), t = pubAjustar(ctx, g, 800, 150, 60, ancho), alto = t * 1.0, bloque = (g.length - 1) * alto, y0 = H / 2 - bloque / 2 + t * .35;
    pubEsp(ctx, 0); pubFuente(ctx, 400, 44); ctx.fillText(c.arriba || "", cx, y0 - t - 20);
    pubAjustar(ctx, g, 800, 150, 60, ancho); pubCentro(ctx, g, cx, y0, alto);
    pubSombra(ctx, false);
  } else if(tipo === "dos"){
    const [a, b] = await Promise.all([cargarImg(st.foto1), cargarImg(st.foto2)]), m = H / 2;
    pubCubrir(ctx, a, 0, 0, W, m); pubCubrir(ctx, b, 0, m, W, H - m);
    ctx.fillStyle = "rgba(0,0,0,.32)"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, m - 2, W, 4);
    pubSombra(ctx, true);
    const g1 = pubLineas(c.arriba), t1 = pubAjustar(ctx, g1, 800, 110, 50, ancho);
    pubCentro(ctx, g1, cx, m / 2 - ((g1.length - 1) * t1) / 2 + t1 * .35, t1 * 1.02);
    const g2 = pubLineas(c.grande), t2 = pubAjustar(ctx, g2, 800, 110, 50, ancho);
    pubCentro(ctx, g2, cx, m + (H - m) / 2 - ((g2.length - 1) * t2) / 2 + t2 * .35, t2 * 1.02);
    pubSombra(ctx, false);
  } else if(tipo === "corte"){
    pubCubrir(ctx, await cargarImg(st.foto1), 0, 0, W, H);
    const g0 = ctx.createLinearGradient(0, H * .5, 0, H); g0.addColorStop(0, "rgba(0,0,0,0)"); g0.addColorStop(1, "rgba(0,0,0,.6)"); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    pubSombra(ctx, true); ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "left";
    const g = pubLineas(c.grande), t = pubAjustar(ctx, g, 600, 104, 50, W - 160), alto = t * 1.02;
    pubCentro(ctx, g, 80, H - (hist ? 300 : 120) - (g.length - 1) * alto, alto);
    pubSombra(ctx, false); ctx.textAlign = "center";
  } else if(tipo === "precios"){
    pubFondo(ctx, W, H, st.col); ctx.fillStyle = crema;
    const y0 = hist ? 360 : 190;
    pubAjustar(ctx, [c.grande || ""], 800, 120, 60, ancho, 4); ctx.fillText(c.grande || "", cx, y0);
    pubEsp(ctx, 0); ctx.fillRect(cx - 60, y0 + 40, 120, 4);
    const sv = (S.servicios || []).filter(s=> s.activo !== false).slice(0, hist ? 10 : 7), paso = hist ? 104 : 96, x1 = 110, x2 = W - 110;
    sv.forEach((s, i)=>{
      const y = y0 + 150 + i * paso;
      ctx.textAlign = "left"; pubFuente(ctx, 500, 42); let nom = s.nombre; while(ctx.measureText(nom).width > 640 && nom.length > 4) nom = nom.slice(0, -2);
      if(nom !== s.nombre) nom = nom.trim() + "…";
      ctx.fillText(nom, x1, y);
      const wN = ctx.measureText(nom).width;
      ctx.textAlign = "right"; pubFuente(ctx, 700, 46); const pr = "Q" + Number(s.precio || 0).toLocaleString("en-US"); ctx.fillText(pr, x2, y);
      const wP = ctx.measureText(pr).width;
      ctx.globalAlpha = .45; for(let x = x1 + wN + 20; x < x2 - wP - 20; x += 16){ ctx.beginPath(); ctx.arc(x, y - 10, 2.4, 0, Math.PI * 2); ctx.fill(); } ctx.globalAlpha = 1;
    });
    ctx.textAlign = "center"; pubFuente(ctx, 500, 38); ctx.globalAlpha = .85; ctx.fillText(c.abajo || "", cx, y0 + 150 + sv.length * paso + 30); ctx.globalAlpha = 1;
    pubLogo(ctx, W, H, 200);
  } else if(tipo === "espacios"){
    pubFondo(ctx, W, H, st.col); ctx.fillStyle = crema;
    const iso = st.dia || diaConEspacios() || isoDate(new Date());
    const todas = [...new Set(libresDelDia(iso, 45).flatMap(x=> x.horas))].sort(), max = hist ? 12 : 9;
    const horas = todas.length <= max ? todas : Array.from({length:max}, (_, i)=> todas[Math.round(i * (todas.length - 1) / (max - 1))]);
    const filasE = Math.max(1, Math.ceil(horas.length / 3)), altoE = 52 + 40 + 140 + 90 + filasE * 128 + 70;
    const y0 = Math.max(hist ? 420 : 200, (H - (hist ? 420 : 200) - altoE) / 2 + 100), d = parseIso(iso);
    pubFuente(ctx, 400, 52); ctx.fillText(pubDiaTxt(iso), cx, y0);
    const g = pubLineas(c.grande), t = pubAjustar(ctx, g, 800, 140, 60, ancho, 1);
    const fin = pubCentro(ctx, g, cx, y0 + 40 + t * .85, t * 1.02);
    pubEsp(ctx, 0);
    const cols = 3, gap = 24, cw = (W - 180 - gap * 2) / cols, ch = 104, yh = fin + 90;
    pubFuente(ctx, 700, 44);
    if(horas.length) horas.forEach((h, i)=>{
      const x = 90 + (i % cols) * (cw + gap), y = yh + Math.floor(i / cols) * (ch + gap);
      ctx.strokeStyle = crema; ctx.lineWidth = 3; trazoRect(ctx, x, y, cw, ch, ch / 2); ctx.stroke();
      ctx.fillText(horaBonita(h), x + cw / 2, y + ch / 2 + 15);
    });
    else { pubFuente(ctx, 500, 44); ctx.fillText("Ese día ya está lleno", cx, yh + 60); }
    const filas = Math.max(1, Math.ceil(horas.length / cols));
    pubFuente(ctx, 500, 40); ctx.globalAlpha = .85; ctx.fillText(c.abajo || "", cx, yh + filas * (ch + gap) + 70); ctx.globalAlpha = 1;
    pubLogo(ctx, W, H, 200);
  }
  pubEsp(ctx, 0);
}
function pubDiaTxt(iso){
  const d = parseIso(iso), n = nombreDia(iso), base = DIAS[d.getDay()] + " " + d.getDate();
  return /^(hoy|mañana)$/i.test(n) ? mayus(n) + ", " + base.toLowerCase() : base + " de " + MESES[d.getMonth()];
}
function pubTextoCompartir(st){
  const c = st.c[st.tipo] || {};
  return [c.arriba, c.grande, c.abajo].filter(Boolean).join(" ").replace(/\s+/g, " ").trim() + `\n\nAgenda tu cita: ${urlBase()}#agendar`;
}
async function tabPublicaciones(box){
  const st = pubEstado();
  const tipo = PUB_TIPOS[st.tipo];
  const dias = diasVentana(8).filter(d=> d.disponible).slice(0, 5);
  if(st.tipo === "espacios" && !st.dia) st.dia = diaConEspacios() || (dias[0] || {}).iso || isoDate(new Date());
  box.innerHTML = `<div class="pub">
    <p class="pub-intro">Las mismas publicaciones que suben a Instagram, con su café, su letra y su logo. Escojan una, cambien el texto y la descargan o la comparten.</p>
    <div class="pub-tipos" role="tablist" aria-label="Tipo de publicación">${Object.entries(PUB_TIPOS).map(([k, t], i)=> `<button type="button" role="tab" aria-selected="${k === st.tipo}" class="pub-t${k === st.tipo ? " on" : ""}" data-pt="${k}" style="--i:${i}" title="Usar la plantilla ${esc(t.n)}"><span class="pub-mini"><canvas data-mini="${k}" aria-hidden="true"></canvas></span><b>${esc(t.n)}</b><small>${esc(t.d)}</small></button>`).join("")}</div>
    <div class="pub-cuerpo">
      <div class="pub-prev"><canvas id="pubCv" aria-label="Vista previa de la publicación" role="img"></canvas></div>
      <div class="pub-form">
        <div class="pub-fila"><span class="pub-lbl">Tamaño</span><div class="pub-seg" id="pubFmt">${Object.entries(PUB_FMT).map(([k, f])=> `<button type="button" data-fmt="${k}" class="${st.fmt === k ? "on" : ""}" aria-pressed="${st.fmt === k}" title="${f.w} × ${f.h}">${f.n}</button>`).join("")}</div></div>
        ${tipo.foto ? "" : `<div class="pub-fila"><span class="pub-lbl">Fondo</span><div class="pub-seg" id="pubCol">${Object.entries(PUB_COL).map(([k, c])=> `<button type="button" data-col="${k}" class="${st.col === k ? "on" : ""}" aria-pressed="${st.col === k}" title="Fondo ${c.n.toLowerCase()}"><i style="--c:${c.f}"></i>${c.n}</button>`).join("")}</div></div>`}
        ${st.tipo === "espacios" ? `<div class="pub-fila"><span class="pub-lbl">Día</span><div class="pub-seg pub-dias" id="pubDia">${dias.map(d=> `<button type="button" data-dia="${d.iso}" class="${st.dia === d.iso ? "on" : ""}" aria-pressed="${st.dia === d.iso}" title="Horas libres del ${esc(fmtFechaLarga(d.iso))}">${esc(/^(hoy|mañana)$/i.test(nombreDia(d.iso)) ? mayus(nombreDia(d.iso)) : DIAS_C[parseIso(d.iso).getDay()] + " " + parseIso(d.iso).getDate())}</button>`).join("")}</div></div>` : ""}
        ${tipo.campos.map(([id, l])=> `<div class="field"><label for="pub_${id}">${esc(l)}</label>${/\n/.test(st.c[st.tipo][id] || "") || id === "grande" ? `<textarea id="pub_${id}" data-campo="${id}" rows="${Math.max(1, (st.c[st.tipo][id] || "").split("\n").length)}">${esc(st.c[st.tipo][id] || "")}</textarea>` : `<input id="pub_${id}" data-campo="${id}" value="${esc(st.c[st.tipo][id] || "")}">`}</div>`).join("")}
        ${tipo.foto ? [1, 2].slice(0, tipo.foto).map(n=> `<div class="pub-fila pub-fotos"><span class="pub-lbl">${tipo.foto > 1 ? (n === 1 ? "Foto de arriba" : "Foto de abajo") : "Foto"}</span><div class="pub-fg" data-fn="${n}">${PUB_FOTOS.map(u=> `<button type="button" data-foto="${u}" class="${st["foto" + n] === u ? "on" : ""}" aria-pressed="${st["foto" + n] === u}" title="Usar esta foto"><img src="${u}" alt="" loading="lazy"></button>`).join("")}<label class="pub-subir" title="Usar una foto del celular o la computadora">${IC.upload}<span>Subir</span><input type="file" accept="image/*" data-subir="${n}" hidden></label></div></div>`).join("") : ""}
        <div class="pub-acc">
          <button type="button" class="pill pill-white" id="pubComp" title="Comparte la imagen por WhatsApp, Instagram u otra app">${IC.wa} Compartir</button>
          <button type="button" class="pill pill-ghost" id="pubDesc" title="Guarda la imagen en el dispositivo">${IC.download} Descargar</button>
        </div>
        ${st.tipo === "precios" ? `<p class="pub-nota">Los precios salen de Servicios. Si cambian un precio allá, aquí cambia solo.</p>` : st.tipo === "espacios" ? `<p class="pub-nota">Las horas salen de la agenda: solo aparecen las que de verdad están libres.</p>` : ""}
      </div>
    </div>
  </div>`;
  const cv = $("#pubCv", box), raiz = $(".pub", box);
  let t = 0;
  const pintar = ()=>{ clearTimeout(t); t = setTimeout(()=> pubDibujar(cv, st), 60); };
  await pubDibujar(cv, st);
  box.querySelectorAll("[data-mini]").forEach(async m=>{ const k = m.dataset.mini; await pubDibujar(m, Object.assign({}, st, {tipo:k, fmt:"post", dia:k === "espacios" ? (st.dia || diaConEspacios()) : st.dia}), .22); });
  raiz.addEventListener("click", e=>{
    const b = e.target.closest("button"); if(!b) return;
    if(b.dataset.pt){ st.tipo = b.dataset.pt; return tabPublicaciones(box); }
    if(b.dataset.fmt){ st.fmt = b.dataset.fmt; }
    else if(b.dataset.col){ st.col = b.dataset.col; }
    else if(b.dataset.dia){ st.dia = b.dataset.dia; }
    else if(b.dataset.foto){ const n = b.closest("[data-fn]").dataset.fn; st["foto" + n] = b.dataset.foto; }
    else if(b.id === "pubDesc"){ blobCanvas(cv).then(bl=> descargarBlob(bl, `prestige-${st.tipo}.png`)); return; }
    else if(b.id === "pubComp"){ compartirImagen(cv, `prestige-${st.tipo}.png`, pubTextoCompartir(st)); return; }
    else return;
    const grupo = b.parentElement; grupo.querySelectorAll("button").forEach(x=>{ const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    pintar();
  });
  raiz.addEventListener("input", e=>{
    const f = e.target.closest("[data-campo]"); if(!f) return;
    st.c[st.tipo][f.dataset.campo] = f.value;
    if(f.tagName === "TEXTAREA") f.rows = Math.max(1, f.value.split("\n").length);
    pintar();
  });
  raiz.addEventListener("change", e=>{
    const f = e.target.closest("[data-subir]"); if(!f || !f.files[0]) return;
    const n = f.dataset.subir; st["foto" + n] = URL.createObjectURL(f.files[0]);
    f.closest(".pub-fg").querySelectorAll("button").forEach(x=>{ x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
    pintar();
  });
}
async function pubSugerencias(box){
  if(pmEsBarbero() || box.querySelector(".pub-hoy")) return;
  const st = pubEstado(), dia = diaConEspacios(), libres = dia ? [...new Set(libresDelDia(dia, 45).flatMap(x=> x.horas))].sort() : [];
  const ideas = [];
  if(dia && libres.length) ideas.push({k:"espacios", t:`Hay espacio ${/^(hoy|mañana)$/i.test(nombreDia(dia)) ? nombreDia(dia) : "el " + DIAS[parseIso(dia).getDay()].toLowerCase()}`, d:`Desde las ${horaBonita(libres[0])}. Súbanlo a historias`, dia});
  ideas.push({k:"precios", t:"Sus precios al día", d:"Salen de Servicios, sin escribir nada"});
  ideas.push({k:"experiencia", t:"Una frase con foto", d:"Como «Es solo una barbería»"});
  const sec = document.createElement("section");
  sec.className = "grp pub-hoy";
  sec.innerHTML = grpHd("¿Qué subir a Instagram hoy?", `<button type="button" class="pmd-ver" data-pub-ir="" title="Abre todas las plantillas de publicaciones">Ver todas</button>`) + `<div class="pub-hoy-l">${ideas.map((x, i)=> `<button type="button" class="pub-hoy-t" data-pub-ir="${x.k}" style="--i:${i}" title="Abre esta publicación lista para compartir"><span class="pub-hoy-m"><canvas data-hmini="${x.k}" aria-hidden="true"></canvas></span><span class="pub-hoy-x"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><i class="pvhoy-ir" aria-hidden="true">${IC.chevR}</i></button>`).join("")}</div>`;
  const qh = box.querySelector("#qkHist");
  if(qh){ qh.onclick = e=>{ e.stopImmediatePropagation(); st.tipo = "espacios"; st.fmt = "historia"; if(dia) st.dia = dia; irTab("publicaciones"); }; qh.title = "Crea la historia de espacios libres con el estilo de su Instagram"; }
  const ref = box.querySelector(".pvhoy-q") || box.lastElementChild;
  if(ref) ref.after(sec); else box.append(sec);
  ideas.forEach(x=>{ const m = sec.querySelector(`[data-hmini="${x.k}"]`); if(m) pubDibujar(m, Object.assign({}, st, {tipo:x.k, fmt:"post", dia:x.dia || st.dia}), .2); });
  sec.addEventListener("click", e=>{
    const b = e.target.closest("[data-pub-ir]"); if(!b) return;
    const k = b.dataset.pubIr, x = ideas.find(i=> i.k === k);
    if(k){ st.tipo = k; st.fmt = k === "espacios" ? "historia" : "post"; if(x && x.dia) st.dia = x.dia; }
    irTab("publicaciones");
  });
}
function pubInstalar(){
  if(!TABS.some(t=> t[0] === "publicaciones")) TABS.push(["publicaciones", "Publicaciones"]);
  const neg = PV_GRUPOS.find(g=> g[0] === "Negocio");
  if(neg && !neg[1].some(i=> i[0] === "publicaciones")) neg[1].splice(1, 0, ["publicaciones", "Publicaciones", "ig"]);
  if(typeof PM_DESC === "object"){ PM_DESC.publicaciones = "Con el estilo de su Instagram"; PM_DESC.promos = "Diseños libres de promoción"; }
  const hoyAntes = tabHoy;
  tabHoy = async function(box){
    await hoyAntes.apply(this, arguments);
    if(S.adminTab === "hoy") try{ await pubSugerencias(box); }catch(e){ console.error(e); }
  };
  const antes = pintarTab;
  pintarTab = async function(){
    const box = $("#admBody");
    if(box && S.adminTab === "publicaciones" && !pmEsBarbero()){
      box.style.animation = "none"; void box.offsetWidth; box.style.animation = "";
      try{ await tabPublicaciones(box); }catch(e){ console.error(e); box.innerHTML = `<div class="adm-empty">No se pudo cargar esta sección.</div>`; }
      return;
    }
    return antes.apply(this, arguments);
  };
}
document.addEventListener("DOMContentLoaded", pubInstalar);
