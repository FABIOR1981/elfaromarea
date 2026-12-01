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
const etiqueta=n=>n.p==="sala"?salas[n.id].nombre:texto(historia[n.id].cap);
function sinExplorar(n){
  const h=n.p==="historia"&&historia[n.id];
  if(!h||h.fin||!h.ops)return 0;
  const fl={...n.foto.flags};if(h.pon)fl[h.pon]=true;
  const destinos=E.arbol.nodos.filter(x=>x.padre===n.k).map(x=>x.p==="sala"?`sala:${x.id}`:x.id);
  return h.ops.filter(o=>cumple(o,fl)&&!destinos.includes(o.ir)).length;
}
const corto=t=>t.includes("·")?t.split("·").slice(1).join("·").trim():t;
function lineas(t,max=15){
  const L=[""];
  for(const w of t.split(" ")){
    const probar=`${L.at(-1)} ${w}`.trim();
    if(probar.length<=max||!L.at(-1))L[L.length-1]=probar;else L.push(w);
  }
  if(L.length>2){L.length=2;L[1]=`${L[1].slice(0,max-1)}…`}
  return L.map(l=>l.length>max?`${l.slice(0,max-1)}…`:l);
}

/* Carta náutica: cada etapa es una isla; los caminos sin explorar son burbujas con "?".
   Los pasos de transición se omiten y el árbol se parte en bandas para aprovechar todo el pergamino. */
function cartaSVG(){
  const N=E.arbol.nodos,DX=108,DY=84;
  const cw=Math.min(760,innerWidth*.96)-60,ch=Math.min(innerHeight*.66,680)-20;
  const hijosReales=k=>N.filter(x=>x.padre===k);
  const clave=n=>n.padre<0||n.p==="sala"||n.k===E.arbol.actual||(n.p==="historia"&&historia[n.id].fin)||hijosReales(n.k).length!==1||sinExplorar(n)>0;
  const kept=N.filter(clave).map(n=>n.k),esK=new Set(kept);
  const abuelo=k=>{let p=N[k].padre;while(p>=0&&!esK.has(p))p=N[p].padre;return p};
  const padreK={};kept.forEach(k=>padreK[k]=abuelo(k));
  const hijosK=k=>kept.filter(x=>padreK[x]===k);
  const pos={},dudosos={};let col=0,prof=0;
  const rec=(k,d)=>{
    prof=Math.max(prof,d);
    const xs=hijosK(k).map(h=>rec(h,d+1));
    dudosos[k]=sinExplorar(N[k]);
    const x=xs.length?xs.reduce((a,b)=>a+b)/xs.length:col++;
    pos[k]={x,d};return x;
  };
  kept.filter(k=>padreK[k]<0).forEach(k=>rec(k,0));
  const items=[...kept.map(k=>pos[k]),...kept.filter(k=>dudosos[k]).map(k=>({x:pos[k].x+.75,d:pos[k].d}))];
  const probar=K=>{
    const bandas=Math.ceil((prof+1)/K),off=[];let acc=0;
    for(let b=0;b<bandas;b++){
      const xs=items.filter(i=>Math.floor(i.d/K)===b).map(i=>i.x);
      const mn=xs.length?Math.min(...xs):0,mx=xs.length?Math.max(...xs):0;
      off[b]=acc-mn;acc+=mx-mn+1.5;
    }
    const W=Math.max(acc-.5,2)*DX+30,H=Math.min(K,prof+1)*DY+90;
    return {K,off,W,H,esc:Math.min(cw/W,ch/H)};
  };
  let mejor=probar(prof+1);
  for(let K=3;K<=prof;K++){const c=probar(K);if(c.esc>mejor.esc*1.02)mejor=c}
  const {K,off,W,H,esc}=mejor;
  const fs=Math.min(16,Math.max(12.5,11/Math.min(esc,1))),maxc=Math.max(9,Math.floor(DX*.95/(fs*.56)));
  const px=(x,d)=>30+DX/2+(x+off[Math.floor(d/K)])*DX+(d%K?Math.sin(d*1.4)*12:0),py=d=>60+(d%K)*DY;
  const P=k=>({x:px(pos[k].x,pos[k].d),y:py(pos[k].d)});
  const curva=(a,b)=>`M${a.x} ${a.y}C${a.x} ${a.y+DY*.5} ${b.x} ${b.y-DY*.5} ${b.x} ${b.y}`;
  const ghost=k=>({x:P(k).x+DX*.72,y:P(k).y+DY*.42});
  const caminos=kept.filter(k=>padreK[k]>=0).map(k=>`<path class="sendero" d="${curva(P(padreK[k]),P(k))}"/>`).join("")
    +kept.filter(k=>dudosos[k]).map(k=>`<path class="sendero dudoso" d="M${P(k).x} ${P(k).y}L${ghost(k).x} ${ghost(k).y}"/>`).join("");
  const dudas=kept.filter(k=>dudosos[k]).map(k=>`<g transform="translate(${ghost(k).x} ${ghost(k).y})" aria-hidden="true"><circle r="16" class="duda"/><text class="signo" y="7" text-anchor="middle">${dudosos[k]>1?dudosos[k]+"?":"?"}</text></g>`).join("");
  const islas=kept.map(k=>{
    const n=N[k],{x,y}=P(k),fin=n.p==="historia"&&historia[n.id].fin,aqui=k===E.arbol.actual;
    const tipo=n.p==="sala"?"sala":fin?"final":"historia",ico={sala:"🗝️",final:"⭐",historia:"📖"}[tipo];
    const et=etiqueta(n),ls=lineas(corto(et),maxc);
    return `<g class="isla ${tipo}${aqui?" aqui":""}" data-k="${k}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${et}"${aqui?' aria-current="step"':""}>
      <title>${et}</title>
      ${aqui?'<circle class="ola-aqui" r="31"/>':""}
      <ellipse cy="22" rx="24" ry="6" fill="#000" opacity=".18"/>
      <circle r="23" fill="url(#c-${tipo})" stroke="#4a2f0d" stroke-width="3"/>
      <circle r="17" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
      <text class="icono" y="7" text-anchor="middle">${ico}</text>
      ${aqui?'<text class="barco" y="-30" text-anchor="middle">⛵</text>':""}
      <text class="et" y="42" text-anchor="middle" style="font-size:${fs.toFixed(1)}px">${ls.map((l,i)=>`<tspan x="0" dy="${i?fs*1.1:0}">${l}</tspan>`).join("")}</text>
    </g>`;
  }).join("");
  const rosa=`<g transform="translate(${W-40} 40)" opacity=".5" fill="#6f4a1f"><circle r="17" fill="none" stroke="#6f4a1f" stroke-width="1.5"/><path d="M0 -26L5 -5L26 0L5 5L0 26L-5 5L-26 0L-5 -5Z"/><text y="-30" text-anchor="middle" font-size="10" font-family="Cinzel,serif" font-weight="700">N</text></g>`;
  return `<svg class="carta" style="max-width:${Math.round(W*1.7)}px;max-height:${Math.round(H*1.7)}px" viewBox="0 0 ${W} ${H}" role="group" aria-label="Mapa de tu camino">
    <defs>
      <radialGradient id="c-historia" cx="35%" cy="30%"><stop offset="0" stop-color="#cfeaff"/><stop offset="1" stop-color="#4a8ec0"/></radialGradient>
      <radialGradient id="c-sala" cx="35%" cy="30%"><stop offset="0" stop-color="#ffe6a8"/><stop offset="1" stop-color="#c8913a"/></radialGradient>
      <radialGradient id="c-final" cx="35%" cy="30%"><stop offset="0" stop-color="#e3d4ff"/><stop offset="1" stop-color="#7a5ad0"/></radialGradient>
    </defs>${rosa}${caminos}${dudas}${islas}</svg>`;
}
function abreMapa(){
  sonido.clic();
  const d=document.createElement("dialog");d.className="mapa";
  d.innerHTML=`<h2>Tu camino</h2><p>Tocá una isla para volver ahí y elegir distinto. Lo que hiciste después se deshace.</p><div class="pergamino">${cartaSVG()}</div>
    <p class="leyenda"><span>📖 historia</span><span>🗝️ sala</span><span>⭐ final</span><span>⛵ estás acá</span><span>? sin explorar</span></p>
    <button class="boton" id="cerrarMapa">Cerrar</button>`;
  document.body.append(d);d.showModal();
  d.addEventListener("close",()=>d.remove());
  $("#cerrarMapa",d).onclick=()=>d.close();
  d.onclick=ev=>{if(ev.target===d)d.close()};
  $$(".isla",d).forEach(g=>{
    const va=()=>{d.close();volverA(+g.dataset.k)};
    g.onclick=va;g.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();va()}};
  });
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
  const hay=previo&&previo.pantalla!=="titulo"&&previo.nombre;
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
      <div class="dialogo">${n.habla==="aliado"?retrato(E.aliado,n.animo):n.habla?retrato(n.habla,n.animo):""}<p class="relato" id="relato">${texto(n.txt)}</p></div>
      ${n.fin?`<div class="estrellas" aria-label="${estrellas} estrellas">${"★".repeat(estrellas)}<span>${"★".repeat(3-estrellas)}</span></div><p class="relato">${rango}. Usaste ${E.penal} pistas extra.</p>`:""}
      <div class="opciones espera">${ops.map((o,i)=>`<button data-i="${i}">${o.ret?retrato(o.ret):""}<span>${texto(o.t)}</span></button>`).join("")}</div>
      ${n.fin?`<div class="pie"><span>Finales descubiertos: <b>${meta.finales.length}/${TOTAL_FINALES}</b></span><span class="hud-der"><button class="chip" id="btnLogros">🏅 Logros</button><button class="chip" id="btnCompartir">📸 Compartir</button></span></div>`:""}
    </div>`;
  if(n.fin){
    sonido.exito();destello();confeti();
    $("#btnLogros").onclick=abreLogros;$("#btnCompartir").onclick=()=>compartir(n);
  }
  chequeaLogros(!!n.fin);
  faro3D($(".arte"));
  if(sinMovimiento())$(".opciones").classList.remove("espera");else maquina($("#relato"));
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
    <div class="lado"><p class="msg" id="msg">${S.intro?S.intro:S.faroAyuda&&E.flags.farol?"Tu farol alumbra los rincones oscuros: tenés una pista extra gratis en esta sala.":"Tocá los objetos para investigar. Lo que encuentres queda anotado en el diario."}</p>
    <div class="mochila" id="mochila"></div>
    <div class="accion" id="accion"></div>
    <div class="barra">
      <button class="boton" id="btnPista">💡 Pedir pista</button>
      <details class="diario"><summary>Diario (<span id="nDiario">${E.diario.length}</span>)</summary><ul id="diario"></ul></details>
    </div></div>`;
  pintaDiario();pintaMochila();pintaAccion();restauraSala(id);
  $$(".obj").forEach(o=>{
    const toca=()=>tocaObjeto(o.dataset.id,o);
    o.onclick=toca;
    o.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();toca()}};
    if(E.diario.some(d=>d.startsWith(S.objetos[o.dataset.id].nom+":")))o.classList.add("vista");
  });
  $("#btnPista").onclick=pedirPista;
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

function pedirPista(){
  const S=salas[E.sala],n=E.pistasSala[E.sala]||0;
  if(n>=S.ayudas.length){decir("Ya no quedan más pistas para esta sala.");return}
  sonido.pista();
  decir(`${al().emo} ${al().nom}: «${S.ayudas[n]}»`);
  E.pistasSala[E.sala]=n+1;
  const libres=1+(S.faroAyuda&&E.flags.farol?1:0);
  if(n>=libres){E.penal++;$(".hud").outerHTML=hud(S.nombre);enlazaHud()}
  guardar();
}

function pintaAccion(){
  const S=salas[E.sala],a=$("#accion");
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
  setTimeout(()=>{if(E.arbol.actual===k)ir("historia",S.sig)},E.sala==="lampara"?3600:2600);
}

pinta();

addEventListener("pointermove",e=>{
  if(sinMovimiento())return;
  const r=document.documentElement.style;
  r.setProperty("--px",((e.clientX/innerWidth-.5)*2).toFixed(3));
  r.setProperty("--py",((e.clientY/innerHeight-.5)*2).toFixed(3));
},{passive:true});
