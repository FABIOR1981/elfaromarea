/* Mapa: la isla es siempre la misma y cada lugar se destapa al visitarlo */
const LUGARES={
  lampara:{nom:"Lámpara",x:300,y:150,ico:"💡",en:["cap3","explora","cuerda_cap3","sala:lampara","alerta","sala:haz","salvado","luz","luz_quedar","luz_mar","recuerdos","f_farera","f_recuerdos"]},
  biblioteca:{nom:"Biblioteca",x:300,y:253,ico:"📚",en:["cap2","sala:biblioteca","f_escuela"]},
  taller:{nom:"Taller",x:300,y:356,ico:"🔧",en:["taller_intro","sala:taller"]},
  puerta:{nom:"Entrada",x:182,y:395,ico:"🚪",en:["inicio"]},
  muelle:{nom:"Muelle",x:68,y:468,ico:"⚓",en:["bruma","bruma_habla","bruma_puerta","sala:camarote","camarote_fin","f_captura","f_alianza"]},
  pasadizo:{nom:"Pasadizo",x:262,y:486,ico:"🕯️",en:["pasadizo"]},
  cueva:{nom:"Cueva del mar",x:432,y:522,ico:"🐚",en:["cueva_ent","sala:cueva","cueva_sal","f_secreto"]},
  vecino:{nom:"Faro vecino",x:515,y:215,ico:"🔭",en:["sala:senales","senales_fin","f_viaje","f_tesoro","f_otrofaro"]}
};
const claveNodo=n=>n.p==="sala"?`sala:${n.id}`:n.id;
const lugarDe=n=>Object.keys(LUGARES).find(k=>LUGARES[k].en.includes(claveNodo(n)));
const etiqueta=n=>n.p==="sala"?salas[n.id].nombre:texto(historia[n.id].cap);
const corto=t=>t.includes("·")?t.split("·").slice(1).join("·").trim():t;

function sinExplorar(n){
  const h=n.p==="historia"&&historia[n.id];
  if(!h||h.fin||!h.ops)return 0;
  const fl={...n.foto.flags};if(h.pon)fl[h.pon]=true;
  const hechos=E.arbol.nodos.filter(x=>x.padre===n.k).map(claveNodo);
  return h.ops.filter(o=>cumple(o,fl)&&!hechos.includes(o.ir)).length;
}
function recorrido(){
  const r=[];
  for(let k=E.arbol.actual;k>=0;k=E.arbol.nodos[k].padre)r.unshift(E.arbol.nodos[k]);
  return r;
}

const FARO_VECINO=`<g transform="translate(515 188)"><ellipse cy="6" rx="52" ry="13" fill="#1d2b40"/><path d="M-11 2L-7 -58H7L11 2Z" fill="#cfc6ae"/><path d="M-10 -14H10M-8 -38H8" stroke="#a83f38" stroke-width="9"/><rect x="-6" y="-72" width="12" height="14" fill="#ffe9a8"/><path d="M-9 -72H9L0 -84Z" fill="#202938"/></g>`;
const ISLA=`
  <defs>
    <linearGradient id="m-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071230"/><stop offset="1" stop-color="#24527c"/></linearGradient>
    <linearGradient id="m-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19608a"/><stop offset="1" stop-color="#06182c"/></linearGradient>
    <linearGradient id="m-roca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6a7c"/><stop offset="1" stop-color="#252f3f"/></linearGradient>
    <radialGradient id="m-halo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="m-niebla"><stop offset=".3" stop-color="#b9cbe0" stop-opacity=".97"/><stop offset="1" stop-color="#b9cbe0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="600" height="600" fill="url(#m-cielo)"/>
  <g fill="#fff" opacity=".7"><circle cx="40" cy="50" r="1.6"/><circle cx="130" cy="110" r="1.2"/><circle cx="190" cy="40" r="1.5"/><circle cx="420" cy="70" r="1.3"/><circle cx="560" cy="40" r="1.6"/><circle cx="70" cy="200" r="1.1"/><circle cx="400" cy="160" r="1"/></g>
  <circle cx="96" cy="86" r="52" fill="url(#m-halo)" opacity=".6"/><circle cx="96" cy="86" r="24" fill="#fff4d2"/>
  <rect y="440" width="600" height="160" fill="url(#m-mar)"/>
  <rect x="440" y="188" width="160" height="9" rx="4" fill="url(#m-mar)" opacity=".7"/>
  ${FARO_VECINO}
  <path d="M110 600L128 470Q140 420 205 408L238 388H368L405 420Q490 430 510 492L540 600Z" fill="url(#m-roca)"/>
  <path d="M110 600L128 470Q140 420 205 408L238 388H368L405 420Q490 430 510 492" fill="none" stroke="#7fa06a" stroke-width="9" stroke-linecap="round"/>
  <path d="M214 478Q232 452 286 462Q318 470 340 496L380 504Q420 468 476 496Q500 528 486 560H382Q352 538 330 522Q260 520 214 508Z" fill="#101a2b"/>
  <path d="M390 548Q430 536 478 548V560H390Z" fill="#1c6a92"/>
  <path d="M237 392L262 104H338L363 392Z" fill="#e9e0c8"/>
  <path d="M241 350H359M250 250H350M259 150H341" stroke="#b9453c" stroke-width="26" opacity=".85"/>
  <path d="M260 392L276 118H324L340 392Z" fill="#3a2a22"/>
  <path d="M272 200H328M267 303H333" stroke="#8a6440" stroke-width="7"/>
  <rect x="250" y="96" width="100" height="10" rx="3" fill="#262f40"/>
  <rect x="274" y="54" width="52" height="42" fill="#ffe9a8"/><path d="M291 54V96M309 54V96" stroke="#262f40" stroke-width="3"/>
  <path d="M262 56H338L300 24Z" fill="#262f40"/>
  <path d="M0 492H132" stroke="#8a6440" stroke-width="12"/><path d="M20 492V540M62 492V540M104 492V540" stroke="#5a3f28" stroke-width="8"/>
  <g transform="translate(60 548)"><path d="M-44 0H44L30 20H-30Z" fill="#6d4a30"/><path d="M0 0V-46" stroke="#d6c9a8" stroke-width="3"/><path d="M3 -44L34 -10H3Z" fill="#b9453c"/></g>
  <g fill="none" stroke="#8fd0ee" stroke-width="2.5" stroke-linecap="round" opacity=".45"><path d="M20 580q20 -9 40 0t40 0M200 576q20 -9 40 0t40 0M480 470q20 -9 40 0t40 0M500 584q18 -8 36 0t36 0"/></g>`;

function lugarSVG(id,{visto,actual,pendiente}){
  const L=LUGARES[id],ancho=Math.max(112,L.nom.length*13.5+26);
  if(!visto)return `<g class="lugar oculto" transform="translate(${L.x} ${L.y})" aria-hidden="true"><ellipse rx="58" ry="40" fill="url(#m-niebla)"/><text y="11" text-anchor="middle" class="m-duda">?</text></g>`;
  return `<g class="lugar${actual?" aqui":""}" data-lugar="${id}" transform="translate(${L.x} ${L.y})" tabindex="0" role="button" aria-label="${L.nom}${actual?", estás acá":""}${pendiente?", quedan caminos por probar":""}">
    ${actual?'<circle class="m-aqui" r="36"/>':""}
    <circle class="m-disco" r="27"/><text y="10" text-anchor="middle" class="m-ico">${L.ico}</text>
    <rect x="${-ancho/2}" y="31" width="${ancho}" height="30" rx="15" class="m-cartel"/><text y="53" text-anchor="middle" class="m-nom">${L.nom}</text>
    ${pendiente?'<g transform="translate(25 -22)"><circle r="12" class="m-aviso"/><text y="6" text-anchor="middle" class="m-signo">!</text></g>':""}
  </g>`;
}
function islaSVG(visitas){
  const aqui=lugarDe(E.arbol.nodos[E.arbol.actual]);
  const paso=recorrido().map(lugarDe).filter((l,i,a)=>l&&l!==a[i-1]);
  const tramos=[...new Set(paso.slice(1).map((l,i)=>[paso[i],l].sort().join("|")))];
  const ruta=tramos.map(t=>{const[a,b]=t.split("|").map(k=>LUGARES[k]);return `<path class="m-ruta" d="M${a.x} ${a.y}L${b.x} ${b.y}"/>`}).join("");
  return `<svg class="isla-mapa" viewBox="0 0 600 600" role="group" aria-label="Mapa de Isla Marea">${ISLA}${ruta}${
    Object.keys(LUGARES).map(id=>lugarSVG(id,{visto:!!visitas[id],actual:id===aqui,pendiente:visitas[id]?.some(sinExplorar)})).join("")}</svg>`;
}

function pasoHTML(n){
  const aqui=n.k===E.arbol.actual,quedan=sinExplorar(n);
  const tipo=n.p==="sala"?"🗝️":historia[n.id].fin?"⭐":"📖";
  const nota=aqui?"estás acá":quedan?`${quedan} sin probar`:"";
  return `<li><button data-k="${n.k}"${aqui?' disabled aria-current="step"':""}><span aria-hidden="true">${tipo}</span><b>${corto(etiqueta(n))}</b>${nota?`<small>${nota}</small>`:""}</button></li>`;
}
const listaHTML=nodos=>`<ul class="pasos">${nodos.map(pasoHTML).join("")}</ul>`;

function abreMapa(){
  sonido.clic();
  const N=E.arbol.nodos,visitas={};
  for(const n of N){
    const l=lugarDe(n);if(!l)continue;
    const v=visitas[l]||=[],i=v.findIndex(x=>claveNodo(x)===claveNodo(n));
    if(i<0)v.push(n);else v[i]=n;
  }
  const camino=recorrido(),enCamino=new Set(camino.map(n=>n.k));
  const otros=N.filter(n=>!enCamino.has(n.k)&&!N.some(x=>x.padre===n.k));
  const d=dialogo(`<h2>Isla Marea</h2>
    <div class="vistas" role="group" aria-label="Vista"><button class="chip" data-vista="isla" aria-pressed="true">🗺️ La isla</button><button class="chip" data-vista="camino" aria-pressed="false">🧭 Mi camino</button></div>
    <div class="cuerpo">
      <div data-panel="isla">${islaSVG(visitas)}<div class="detalle" aria-live="polite"></div></div>
      <div data-panel="camino" hidden><p>Tocá un paso para volver ahí y elegir distinto.</p>${listaHTML(camino)}${otros.length?`<h3>Otros caminos que probaste</h3>${listaHTML(otros)}`:""}</div>
    </div>`,"camino");

  const enlazaPasos=zona=>$$("[data-k]",zona).forEach(b=>b.onclick=()=>{d.close();volverA(+b.dataset.k)});
  const elige=id=>{
    const det=$(".detalle",d);
    $$(".lugar",d).forEach(g=>g.classList.toggle("elegido",g.dataset.lugar===id));
    det.innerHTML=`<h3>${LUGARES[id].nom}</h3>${listaHTML(visitas[id])}`;
    enlazaPasos(det);
  };
  enlazaPasos($('[data-panel="camino"]',d));
  $$(".lugar[data-lugar]",d).forEach(g=>{
    g.onclick=()=>{sonido.clic();elige(g.dataset.lugar)};
    g.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();elige(g.dataset.lugar)}};
  });
  $$("[data-vista]",d).forEach(b=>b.onclick=()=>{
    sonido.clic();
    $$("[data-vista]",d).forEach(x=>x.setAttribute("aria-pressed",x===b));
    $$("[data-panel]",d).forEach(p=>p.hidden=p.dataset.panel!==b.dataset.vista);
  });
  const aqui=lugarDe(N[E.arbol.actual]);
  if(aqui)elige(aqui);
}
