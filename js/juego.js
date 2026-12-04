const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$("#app");

/* Tres ranuras de partida; los finales y logros son de la jugadora y valen para todas */
const claveDe=n=>n===1?"faro_marea_v1":`faro_marea_v1_${n}`;
let ranura=1;
// El almacenamiento puede no existir en vistas embebidas; el juego sigue sin él
try{ranura=+localStorage.getItem("faro_ranura")||1}catch(_){}
function eligeRanura(n){ranura=n;try{localStorage.setItem("faro_ranura",n)}catch(_){}}
function cargar(n=ranura){
  try{return JSON.parse(localStorage.getItem(claveDe(n)))}catch(_){return null}
}
const leeJson=(k,def)=>{try{return JSON.parse(localStorage.getItem(k))||def}catch(_){return def}};
const meta=leeJson("faro_meta",{finales:[...new Set(cargar(1)?.finales||[])],logros:[],visto:[]});
const guardaMeta=()=>{try{localStorage.setItem("faro_meta",JSON.stringify(meta))}catch(_){}};
const pref=leeJson("faro_ajustes",{grande:false,contraste:false,calma:false});
const aplicaAjustes=()=>{for(const k of["grande","contraste","calma"])document.documentElement.classList.toggle(k,!!pref[k]);try{localStorage.setItem("faro_ajustes",JSON.stringify(pref))}catch(_){}};
aplicaAjustes();

const nuevoEstado=()=>({pantalla:"titulo",nombre:"",genero:"a",arbol:{nodos:[],actual:-1},aliado:"",nodo:"",sala:"",mochila:[],diario:[],penal:0,pistasSala:{},flags:{plus:meta.finales.length>=4},finales:[...meta.finales]});
let E=nuevoEstado();
let sel=null;

function guardar(){
  try{localStorage.setItem(claveDe(ranura),JSON.stringify(E))}catch(_){}
}

const al=()=>aliados[E.aliado]||{emo:"🐦",nom:"tu amigo"};
const texto=s=>s.replaceAll("{farero}",E.genero==="o"?"farero":"farera").replaceAll("{La}",E.genero==="o"?"El":"La").replaceAll("{elque}",E.genero==="o"?"el que":"la que").replaceAll("{n}",E.nombre||"Aprendiz").replaceAll("{al}",al().nom);
const TOTAL_FINALES=Object.values(historia).filter(n=>n.fin).length;
const cumple=(o,fl=E.flags)=>!o.si||o.si.split("&").every(f=>f[0]==="!"?!fl[f.slice(1)]:fl[f]);

function ir(pantalla,id){
  registra(pantalla,id);
  E.pantalla=pantalla;
  if(pantalla==="historia")E.nodo=id;
  if(pantalla==="sala"){E.sala=id;sel=null}
  guardar();
  muestra();
}
function muestra(){
  const cambia=()=>{pinta();window.scrollTo({top:0})};
  if(document.startViewTransition&&!sinMovimiento())document.startViewTransition(cambia);else cambia();
}

/* Árbol del camino: cada etapa guarda una foto del estado para poder volver y elegir distinto */
const foto=()=>structuredClone({aliado:E.aliado,mochila:E.mochila,diario:E.diario,penal:E.penal,pistasSala:E.pistasSala,flags:E.flags});
function registra(pantalla,id){
  const A=E.arbol;
  let n=A.nodos.find(x=>x.padre===A.actual&&x.p===pantalla&&x.id===id);
  if(n)n.foto=foto();else{n={k:A.nodos.length,p:pantalla,id,padre:A.actual,foto:foto()};A.nodos.push(n)}
  A.actual=n.k;
}
function volverA(k){
  const n=E.arbol.nodos[k];
  if(k===E.arbol.actual)return;
  Object.assign(E,structuredClone(n.foto));
  E.arbol.actual=k;E.pantalla=n.p;sel=null;
  if(n.p==="historia")E.nodo=n.id;else E.sala=n.id;
  meta.visto.includes("mapa")||meta.visto.push("mapa");guardaMeta();chequeaLogros();
  sonido.clic();guardar();muestra();
}
const sinMovimiento=()=>pref.calma||matchMedia("(prefers-reduced-motion:reduce)").matches;

function maquina(el){
  const palabras=el.textContent.split(" ");
  el.setAttribute("aria-label",el.textContent);
  el.textContent="";
  const sp=palabras.map((p,i)=>{
    const s=document.createElement("span");s.className="pal";s.textContent=p;
    el.append(s,i<palabras.length-1?" ":"");return s;
  });
  const paso=Math.min(38,2400/palabras.length);
  let i=0;
  const boca=el.closest(".tarjeta").querySelector(".dialogo .retrato");boca?.classList.add("habla");
  const fin=()=>{boca?.classList.remove("habla");clearInterval(t);sp.forEach(s=>s.classList.add("on"));$(".opciones")?.classList.remove("espera")};
  const t=setInterval(()=>{sp[i++]?.classList.add("on");if(i>=sp.length){clearInterval(t);setTimeout(fin,250)}},paso);
  el.closest(".tarjeta").addEventListener("click",fin,{once:true});
}

function confeti(n=38){
  if(sinMovimiento())return;
  const col=["#ffc857","#e0483c","#2fb37a","#4a8ec0","#b693ff","#fff4d2"],c=document.createElement("div");
  c.className="confeti";c.setAttribute("aria-hidden","true");
  c.innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;background:${col[i%col.length]};animation-delay:${(Math.random()*.5).toFixed(2)}s;animation-duration:${(1.5+Math.random()*1.2).toFixed(2)}s;--d:${Math.round(Math.random()*160-80)}px;--g:${Math.round(Math.random()*720)}deg"></i>`).join("");
  document.body.append(c);setTimeout(()=>c.remove(),3200);
}
function destello(){
  const d=document.createElement("div");d.className="destello";
  document.body.append(d);setTimeout(()=>d.remove(),1000);
}
function chispas(nodo,n=9){
  const svg=nodo.ownerSVGElement,fx=$("#fx",svg);
  if(!fx||sinMovimiento())return;
  const r=nodo.getBoundingClientRect(),p=new DOMPoint(r.left+r.width/2,r.top+r.height/2).matrixTransform(svg.getScreenCTM().inverse());
  for(let i=0;i<n;i++){
    const c=document.createElementNS("http://www.w3.org/2000/svg","circle"),a=i/n*6.283;
    c.setAttribute("cx",p.x);c.setAttribute("cy",p.y);c.setAttribute("r",2.6);c.setAttribute("class","chispa");
    c.style.setProperty("--dx",`${Math.cos(a)*36}px`);c.style.setProperty("--dy",`${Math.sin(a)*36}px`);
    fx.append(c);setTimeout(()=>c.remove(),750);
  }
}

function hud(izq){
  const extra=E.penal?` · pistas extra <b>${E.penal}</b>`:"";
  return `<div class="hud"><span>${izq}</span><span class="hud-der">${E.aliado?`<span class="chip">${al().emo} ${al().nom}</span>`:""}${extra}<button class="chip" id="btnMapa" aria-label="Mapa de tu camino">🗺️ Mapa</button><button class="chip" id="btnAjustes" aria-label="Ajustes">⚙️</button><button class="chip sonido" id="btnSonido" aria-label="Sonido" aria-pressed="${sonido.activo}">${sonido.activo?"🔊":"🔇"}</button></span></div>`;
}
function enlazaHud(){
  const m=$("#btnMapa");if(m)m.onclick=abreMapa;
  const aj=$("#btnAjustes");if(aj)aj.onclick=abreAjustes;
  const b=$("#btnSonido");
  if(b)b.onclick=()=>{const on=sonido.alternar();b.textContent=on?"🔊":"🔇";b.setAttribute("aria-pressed",on)};
}

function pinta(){
  E.arbol||=nuevoEstado().arbol;
  if(E.pantalla!=="titulo"&&E.arbol.actual<0)registra(E.pantalla,E.pantalla==="historia"?E.nodo:E.sala);
  if(E.pantalla==="titulo")vistaTitulo();
  else if(E.pantalla==="historia")vistaHistoria(E.nodo);
  else vistaSala(E.sala);
  enlazaHud();
  sonido.musica(musicaDe());
  iniciaClima(E.pantalla==="sala"?salas[E.sala].clima:E.pantalla==="historia"?historia[E.nodo].clima:"");
}

function vistaTitulo(){
  const previo=cargar();
  // Una partida guardada puede apuntar a una parte que ya no existe
  const hay=previo&&previo.pantalla!=="titulo"&&previo.nombre&&previo.arbol.nodos.every(n=>(n.p==="sala"?salas:historia)[n.id]);
  const chips=[1,2,3].map(n=>{const g=cargar(n);return `<button class="chip ranura" data-r="${n}" aria-pressed="${n===ranura}">${n} · ${g&&g.nombre?g.nombre:"vacía"}</button>`}).join("");
  app.innerHTML=`
    <div class="arte">${escenas.titulo()}</div>
    <div class="tarjeta">
      <p class="cap">Una aventura con acertijos</p>
      <h1>El Faro de Isla Marea</h1>
      <p class="relato">El faro se apagó y el farero desapareció. Sólo vos podés descubrir qué pasó: resolvé salas llenas de acertijos, descifrá mensajes y decidí cómo termina la historia.</p>
      <div class="ranuras" role="group" aria-label="Partida">${chips}</div>
      <label class="campo">¿Cómo te llamás?<input id="nombre" maxlength="16" autocomplete="off" value="${hay?previo.nombre:E.nombre}"></label>
      <fieldset class="genero"><legend>Soy</legend><label><input type="radio" name="genero" value="a" ${hay&&previo.genero==="o"?"":"checked"}><span>Niña</span></label><label><input type="radio" name="genero" value="o" ${hay&&previo.genero==="o"?"checked":""}><span>Niño</span></label></fieldset>
      <button class="boton primario" id="empezar">${hay?"Empezar de nuevo en esta partida":"Empezar aventura"}</button>
      ${hay?`<button class="boton" id="seguir">Continuar como ${previo.nombre}</button>`:""}
      ${meta.finales.length>=4?'<p class="secreto">✨ Secretos del faro desbloqueados</p>':""}
      <div class="pie"><span>Finales descubiertos: <b>${meta.finales.length}/${TOTAL_FINALES}</b></span><span class="hud-der"><button class="chip" id="btnLogros">🏅 Logros</button><button class="chip" id="btnAjustes" aria-label="Ajustes">⚙️</button><button class="chip sonido" id="btnSonido" aria-label="Sonido" aria-pressed="${sonido.activo}">${sonido.activo?"🔊":"🔇"}</button></span></div>
      <p class="version">Versión ${VERSION_JUEGO}</p>
    </div>`;
  faro3D($(".arte"));
  $$(".ranura").forEach(b=>b.onclick=()=>{sonido.clic();eligeRanura(+b.dataset.r);const n=$("#nombre").value;vistaTitulo();if(!cargar())$("#nombre").value=n});
  $("#btnLogros").onclick=abreLogros;
  $("#empezar").onclick=()=>{
    const n=$("#nombre").value.trim();
    if(!n){$("#nombre").focus();return}
    if(hay&&!confirm("Esto borra lo que llevás en esta partida. ¿Empezar de nuevo?"))return;
    sonido.iniciar();sonido.clic();
    E=nuevoEstado();E.nombre=n;E.genero=$("input[name=genero]:checked").value;ir("historia","inicio");
  };
  if(hay)$("#seguir").onclick=()=>{sonido.iniciar();sonido.clic();E=previo;E.finales=[...new Set([...(E.finales||[]),...meta.finales])];E.flags.plus=E.flags.plus||meta.finales.length>=4;pinta()};
}

/* Parte un texto largo en tandas, sin cortar dentro de una cita */
function partes(t,max=190){
  const frases=t.split(/(?<=[.!?]»?)\s+(?=[A-ZÁÉÍÓÚ¿¡«])/).reduce((a,f)=>{
    const p=a.at(-1);
    if(p&&p.split("«").length>p.split("»").length)a[a.length-1]=`${p} ${f}`;else a.push(f);
    return a;
  },[]);
  const r=frases.reduce((a,f)=>{
    if(a.length&&a.at(-1).length+f.length<max)a[a.length-1]+=` ${f}`;else a.push(f);
    return a;
  },[]);
  if(r.length>1&&r.at(-1).length<60)r.splice(-2,2,r.slice(-2).join(" "));
  return r;
}

function narra(tandas){
  const relato=$("#relato"),tarjeta=relato.closest(".tarjeta"),opciones=$(".opciones"),resumen=$(".resumen"),seguir=$("#btnSeguir");
  let i=0;
  const muestraTanda=()=>{
    const ultima=i===tandas.length-1;
    relato.textContent=tandas[i];
    seguir.hidden=ultima;opciones.hidden=!ultima;if(resumen)resumen.hidden=!ultima;
    if(sinMovimiento())opciones.classList.remove("espera");else maquina(relato);
  };
  seguir.onclick=ev=>{ev.stopPropagation();sonido.clic();i++;muestraTanda();tarjeta.scrollTop=0};
  muestraTanda();
}

function vistaHistoria(id){
  const n=historia[id];
  const ops=(n.fin?[{t:"Jugar de nuevo",reinicio:true}]:n.ops).filter(o=>cumple(o));
  if(n.fin){
    if(!E.finales.includes(n.fin))E.finales.push(n.fin);
    if(!meta.finales.includes(n.fin))meta.finales.push(n.fin);
    guardaMeta();
  }
  if(n.pon)E.flags[n.pon]=true;
  if(n.nota&&!E.diario.includes(texto(n.nota)))E.diario.push(texto(n.nota));
  guardar();
  const estrellas=E.penal===0?3:E.penal<=3?2:1;
  const rango=["","Equipo del faro","Aprendiz brillante",E.genero==="o"?"Maestro del faro":"Maestra del faro"][estrellas];
  app.innerHTML=`
    ${hud(texto(n.cap))}
    <div class="arte">${escenas[n.arte]()}${climaHTML(n.clima)}</div>
    <div class="tarjeta">
      <p class="cap">${n.fin?"Fin de la historia":"Historia"}</p>
      <div class="dialogo">${n.habla==="aliado"?retrato(E.aliado,n.animo):n.habla?retrato(n.habla,n.animo):""}<p class="relato" id="relato"></p></div>
      <button class="boton seguir" id="btnSeguir">Seguir ▸</button>
      ${n.fin?`<div class="resumen"><div class="estrellas" aria-label="${estrellas} estrellas">${"★".repeat(estrellas)}<span>${"★".repeat(3-estrellas)}</span></div><p class="relato">${rango}. Usaste ${E.penal} pistas extra.</p></div>`:""}
      <div class="opciones espera">${ops.map((o,i)=>`<button data-i="${i}">${o.ret?retrato(o.ret):""}<span>${texto(o.t)}</span></button>`).join("")}</div>
      ${n.fin?`<div class="pie"><span>Finales descubiertos: <b>${meta.finales.length}/${TOTAL_FINALES}</b></span><span class="hud-der"><button class="chip" id="btnLogros">🏅 Logros</button><button class="chip" id="btnCompartir">📸 Compartir</button></span></div>`:""}
    </div>`;
  if(n.fin){
    sonido.exito();destello();confeti();
    $("#btnLogros").onclick=abreLogros;$("#btnCompartir").onclick=()=>compartir(n);
  }
  chequeaLogros(!!n.fin);
  faro3D($(".arte"));
  narra(partes(texto(n.cierre?`${n.txt} ${n.cierre(E.flags)}`:n.txt)));
  $$(".opciones button").forEach(b=>b.onclick=()=>{
    const o=ops[b.dataset.i];
    sonido.clic();
    if(o.reinicio){E=nuevoEstado();guardar();pinta();return}
    if(o.aliado)E.aliado=o.aliado;
    if(o.pon)E.flags[o.pon]=true;
    if(o.lleva&&!E.mochila.includes(o.lleva))E.mochila.push(o.lleva);
    if(o.ir.startsWith("sala:"))ir("sala",o.ir.slice(5));else ir("historia",o.ir);
  });
}

function vistaSala(id){
  const S=salas[id];
  app.innerHTML=`
    ${hud(S.nombre)}
    <div class="escena">${climaHTML(S.clima)}<svg viewBox="0 0 640 360" role="img" aria-label="${S.nombre}"><defs>${DEFS}<filter id="g-grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/></filter><radialGradient id="g-luzsala"><stop offset="0" stop-color="${S.luzColor||"#ffd68a"}" stop-opacity=".34"/><stop offset="1" stop-color="${S.luzColor||"#ffd68a"}" stop-opacity="0"/></radialGradient><linearGradient id="g-rayo-sala" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3a8" stop-opacity=".22"/><stop offset="1" stop-color="#ffe3a8" stop-opacity="0"/></linearGradient></defs>${S.svg}<g class="rayosSala" aria-hidden="true"><polygon points="430,0 520,0 300,360 170,360" fill="url(#g-rayo-sala)"/><polygon points="540,0 600,0 460,360 380,360" fill="url(#g-rayo-sala)"/></g><rect width="640" height="360" filter="url(#g-grano)" opacity=".13" style="mix-blend-mode:multiply" aria-hidden="true"/><circle class="luzSala" cx="${(S.luz||[320,80])[0]}" cy="${(S.luz||[320,80])[1]}" r="260" fill="url(#g-luzsala)" style="mix-blend-mode:screen" aria-hidden="true"/>${polvoSVG()}<rect width="640" height="360" fill="url(#g-vineta)"/><g id="fx"></g></svg></div>
    <div class="lado"><h2 class="objetivo">${S.meta}</h2><p class="msg" id="msg">${S.intro?S.intro:S.faroAyuda&&E.flags.farol?"Tu farol alumbra los rincones oscuros: tenés una pista extra gratis en esta sala.":"Tocá los objetos para investigar. Lo que encuentres queda anotado en el diario."}</p>
    <div class="mochila" id="mochila"></div>
    <div class="accion" id="accion"></div>
    <div class="barra">
      <button class="boton" id="btnPista">💡 Pedir pista</button>
      ${MODO_DESARROLLO?'<button class="boton" id="btnSaltar">⏭ Siguiente (desarrollo)</button>':""}
      <details class="diario"${matchMedia("(min-width:820px) and (min-aspect-ratio:17/10)").matches?" open":""}><summary>Diario (<span id="nDiario">${E.diario.length}</span>)</summary><ul id="diario"></ul></details>
    </div></div>`;
  pintaDiario();pintaMochila();pintaAccion();restauraSala(id);
  $$(".obj").forEach(o=>{
    const toca=()=>tocaObjeto(o.dataset.id,o);
    o.onclick=toca;
    o.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();toca()}};
    if(E.diario.some(d=>d.startsWith(S.objetos[o.dataset.id].nom+":")))o.classList.add("vista");
  });
  $("#btnPista").onclick=pedirPista;
  if(MODO_DESARROLLO)$("#btnSaltar").onclick=saltaSala;
  ajustaEscena($(".escena"),S);
}

/* La sala se re-encuadra a la caja disponible: la pared y el piso se extienden, sin franjas ni rellenos */
function ajustaEscena(esc,S){
  const sv=esc.querySelector("svg[role=img]");if(!sv)return;
  sv.querySelectorAll("rect").forEach(r=>{
    if(r.closest(".obj")||r.getAttribute("width")!=="640"||r.getAttribute("x"))return;
    r.setAttribute("x","-1200");r.setAttribute("width","3040");
  });
  sv.querySelectorAll("path:not(.halo)").forEach(p=>{
    if(p.closest(".obj"))return;
    const d=p.getAttribute("d");if(!d||!/H640|V292|V360|M\d+ 0V/.test(d))return;
    p.setAttribute("d",d.replace(/M0 (\d+)H640/g,"M-1200 $1H1840").replace(/M(\d+) 0V(\d+)/g,"M$1 -800V$2").replace(/M(\d+) 292V360/g,"M$1 292V1200"));
  });
  const ext=S.ext;
  if(ext&&!sv.querySelector(".ext")){
    const oscuro=(c,f)=>"#"+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(c.slice(i,i+2),16)*f)).toString(16).padStart(2,"0")).join("");
    const grad=(id,base)=>{const c=[.7,.95,1.12,.95,.7].map(f=>oscuro(base,f));return `<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0">${c.map((k,i)=>`<stop offset="${i/4}" stop-color="${k}"/>`).join("")}</linearGradient>`};
    const fade=(id,a,b)=>`<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${a}"/><stop offset="1" stop-color="#fff" stop-opacity="${b}"/></linearGradient>`;
    const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.setAttribute("class","ext");g.setAttribute("pointer-events","none");
    g.innerHTML=`<defs>${grad("ext-t",ext.t)}${grad("ext-b",ext.b)}
      <linearGradient id="ext-ft" x1="0" x2="0" y1="0" y2="1"><stop offset=".973" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <linearGradient id="ext-fb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".028" stop-color="#fff"/></linearGradient>
      <mask id="ext-mt" maskUnits="userSpaceOnUse" x="-2400" y="-1000" width="5440" height="1024"><rect x="-2400" y="-1000" width="5440" height="1024" fill="url(#ext-ft)"/></mask>
      <mask id="ext-mb" maskUnits="userSpaceOnUse" x="-2400" y="336" width="5440" height="1000"><rect x="-2400" y="336" width="5440" height="1000" fill="url(#ext-fb)"/></mask></defs>
      <path d="M-1200 372H1840M-1200 392H1840M-1200 416H1840M-1200 444H1840M-1200 476H1840M-1200 512H1840M-1200 552H1840M-1200 600H1840M-1200 660H1840M-1200 730H1840M-1200 810H1840M-1200 900H1840" stroke="#0d0604" stroke-width="2.4" opacity=".55"/><path d="M-1200 372H1840M-1200 392H1840M-1200 416H1840M-1200 444H1840M-1200 476H1840M-1200 512H1840M-1200 552H1840M-1200 600H1840M-1200 660H1840M-1200 730H1840M-1200 810H1840M-1200 900H1840" stroke="#a87a4a" stroke-width="1.2" opacity=".14" transform="translate(0 2)"/><path d="M-1200 -46H1840M-1200 -130H1840M-1200 -240H1840" stroke="#05080f" stroke-width="16" opacity=".5"/><path d="M-1200 -38H1840M-1200 -122H1840M-1200 -232H1840" stroke="#9ab4d0" stroke-width="1.2" opacity=".12"/><rect x="-2400" y="0" width="2401" height="360" fill="${oscuro(ext.t,.7)}"/><rect x="639" y="0" width="2401" height="360" fill="${oscuro(ext.t,.7)}"/>
      <rect x="-2400" y="-1000" width="5440" height="1024" fill="url(#ext-t)" mask="url(#ext-mt)"/><rect x="-2400" y="336" width="5440" height="1000" fill="url(#ext-b)" mask="url(#ext-mb)"/>`;
    sv.appendChild(g);
  }
  const encuadra=()=>{
    const cw=esc.clientWidth,ch=esc.clientHeight;if(!cw||!ch)return;
    const a=cw/ch;let x=0,y=0,w=640,h=360;
    if(a<16/9){w=Math.max(612,360*a);h=w/a;x=(640-w)/2;if(h>360)y=-(h-360)*.4}else{w=360*a;x=-(w-640)/2}
    sv.setAttribute("viewBox",`${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  };
  encuadra();
  if(window.ResizeObserver){if(esc._ro)esc._ro.disconnect();esc._ro=new ResizeObserver(encuadra);esc._ro.observe(esc)}
}

const decir=t=>{$("#msg").textContent=t};
function anota(t){
  if(!t||E.diario.includes(t))return;
  E.diario.push(t);guardar();pintaDiario();
}
function pintaDiario(){
  $("#diario").innerHTML=E.diario.map(d=>`<li>${d}</li>`).join("")||"<li>Todavía no anotaste nada.</li>";
  $("#nDiario").textContent=E.diario.length;
}
function pintaMochila(){
  const m=$("#mochila");
  m.innerHTML=E.mochila.length?"Mochila: ":"Mochila vacía";
  E.mochila.forEach(id=>{
    const it=objetosMochila[id],b=document.createElement("button");
    b.textContent=`${it.emo} ${it.nom}`;b.setAttribute("aria-pressed",sel===id);
    b.onclick=()=>{sonido.clic();sel=sel===id?null:id;if(sel)decir(`Elegiste: ${it.nom}. Tocá un objeto para usarlo.`);pintaMochila()};
    m.append(b);
  });
}

function tocaObjeto(id,nodo){
  const S=salas[E.sala],o=S.objetos[id];
  sonido.clic();chispas(nodo);
  if(sel){
    if(o.usa&&o.usa.item===sel){efectos[o.usa.fx](nodo)}else{sonido.error();decir("Eso no sirve acá.")}
    sel=null;pintaMochila();return;
  }
  let t=o.txt;
  if(id==="cofre"&&E.flags.cofre){t=o.txtAbierto;anota(NOTA_COFRE)}
  if(id==="lampara"&&E.flags.lente)t=o.txtLente;
  if(o.txtFarol&&(E.flags.farol||E.flags[o.flagLuz])){t=o.txtFarol;anota(o.notaFarol)}
  decir(t);
  if(o.nota)anota(o.nota);
  nodo.classList.add("vista");
}

const NOTA_COFRE="Cofre: el primer cristal es el color del mar.";
const efectos={
  abrirCofre(nodo){
    E.flags.cofre=true;quita("llave");nodo.classList.add("vista");$("#candado").setAttribute("fill","#6fe0b5");
    sonido.exito();destello();
    decir(salas.lampara.objetos.cofre.txtAbierto);anota(NOTA_COFRE);guardar();
  },
  bajarGrieta(nodo){
    E.flags.grieta=true;nodo.classList.add("vista");sonido.pista();destello();
    const o=salas.cueva.objetos.grieta;
    decir(o.txtCuerda);anota(o.notaFarol);guardar();
  },
  ponerLente(){
    E.flags.lente=true;quita("lente");$("#lenteLista").setAttribute("display","inline");
    sonido.pista();destello();
    decir(salas.lampara.objetos.lampara.txtLente);pintaAccion();guardar();
  }
};
function quita(item){E.mochila=E.mochila.filter(i=>i!==item)}
function restauraSala(id){
  if(id!=="lampara")return;
  if(E.flags.cofre)$("#candado").setAttribute("fill","#6fe0b5");
  if(E.flags.lente)$("#lenteLista").setAttribute("display","inline");
}

function senalaObjetos(){
  const e=$(".escena");
  e.classList.remove("senalar");void e.offsetWidth;e.classList.add("senalar");
}

function saltaSala(){
  $("#btnSaltar").disabled=true;
  if(E.sala==="lampara"){
    E.flags.cofre=E.flags.lente=true;
    quita("llave");quita("lente");
  }
  gana();
}

function pedirPista(){
  const S=salas[E.sala],n=E.pistasSala[E.sala]||0;
  if(n>=S.ayudas.length){decir("Ya no quedan más pistas para esta sala.");return}
  sonido.pista();senalaObjetos();
  decir(`${al().emo} ${al().nom}: «${S.ayudas[n]}»`);
  E.pistasSala[E.sala]=n+1;
  const libres=1+(S.faroAyuda&&E.flags.farol?1:0);
  if(n>=libres){E.penal++;$(".hud").outerHTML=hud(S.nombre);enlazaHud()}
  guardar();
}

function pintaAccion(){
  const S=salas[E.sala],a=$("#accion");
  if(S.monta)return S.monta(a);
  if(S.tipo==="codigo"){
    a.innerHTML=`${[...S.clave].map((_,i)=>`<button class="rueda" aria-label="Número ${i+1}">0</button>`).join("")}<button class="boton primario" id="probar">Abrir candado</button>`;
    $$(".rueda",a).forEach(r=>r.onclick=()=>{sonido.clic();r.textContent=(+r.textContent+1)%10});
    $("#probar").onclick=()=>comprueba($$(".rueda",a).map(r=>r.textContent).join(""));
  }else if(S.tipo==="palabra"){
    a.innerHTML=`<input id="palabra" maxlength="12" autocomplete="off" aria-label="Palabra descifrada" placeholder="PALABRA"><button class="boton primario" id="probar">Descifrar</button>`;
    const enviar=()=>comprueba($("#palabra").value.normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().trim());
    $("#probar").onclick=enviar;
    $("#palabra").onkeydown=ev=>{if(ev.key==="Enter")enviar()};
  }else if(S.tipo==="haz"){
    juegoHaz(a);
  }else{
    if(S.tipo==="lampara"&&!E.flags.lente){a.innerHTML="";return}
    const piezas=S.piezas||[{id:"rojo",c:"#e0483c",n:523},{id:"azul",c:"#2a7de1",n:659},{id:"verde",c:"#2fb37a",n:784},{id:"amarillo",c:"#f0c230",n:1047}];
    const unidad=S.unidad||"Cristal",estado=S.estado||"encendido";
    a.innerHTML=`<div class="cristales">${piezas.map(p=>`<button class="cristal" data-c="${p.id}" style="--c:${p.c}" aria-label="${unidad} ${p.id}">${p.e||""}</button>`).join("")}</div><button class="boton" id="reiniciar">Reiniciar</button>`;
    const notas=Object.fromEntries(piezas.map(p=>[p.id,p.n]));
    let pasos=[];
    $$(".cristal",a).forEach(b=>b.onclick=()=>{
      pasos.push(b.dataset.c);
      const i=pasos.length-1;
      if(pasos[i]!==S.secuencia[i]){
        a.classList.remove("tiembla");void a.offsetWidth;a.classList.add("tiembla");
        sonido.error();pasos=[];decir(S.errorSec||"Ese no era el orden. Los cristales se apagaron: volvé a empezar.");return;
      }
      sonido.tono(notas[b.dataset.c]);
      decir(`${unidad} ${pasos.length} de ${S.secuencia.length} ${estado}.`);
      if(pasos.length===S.secuencia.length)gana();
    });
    $("#reiniciar").onclick=()=>{pasos=[];decir("Empezás la secuencia de nuevo.")};
  }
}

function comprueba(intento){
  const S=salas[E.sala];
  if(intento===S.clave)return gana();
  const a=$("#accion");a.classList.remove("tiembla");void a.offsetWidth;a.classList.add("tiembla");
  sonido.error();
  decir(S.tipo==="codigo"?"El candado no se mueve. Revisá las pistas y probá de nuevo.":"Esa no parece ser la palabra. Probá otra vez.");
}

function gana(){
  const S=salas[E.sala];
  decir(S.victoria);
  $$("#accion button,#accion input").forEach(x=>x.disabled=true);
  $("#btnPista").disabled=true;
  destello();confeti();
  if(E.sala==="lampara"){$("#luz").setAttribute("display","inline");sonido.luz()}else sonido.exito();
  if(S.pon)E.flags[S.pon]=true;
  (S.premio||[]).forEach(p=>{if(!E.mochila.includes(p))E.mochila.push(p)});
  pintaMochila();chequeaLogros(false);
  const k=E.arbol.actual;
  const[destino,sala]=S.sig.split(":");
  setTimeout(()=>{if(E.arbol.actual===k)ir(sala?"sala":"historia",sala||destino)},S.pausa||(E.sala==="lampara"?3600:2600));
}

pinta();

addEventListener("pointermove",e=>{
  if(sinMovimiento())return;
  const r=document.documentElement.style;
  r.setProperty("--px",((e.clientX/innerWidth-.5)*2).toFixed(3));
  r.setProperty("--py",((e.clientY/innerHeight-.5)*2).toFixed(3));
},{passive:true});
