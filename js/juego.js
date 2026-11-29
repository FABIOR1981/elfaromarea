const CLAVE_GUARDADO="faro_marea_v1";
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$("#app");

const nuevoEstado=finales=>({pantalla:"titulo",nombre:"",genero:"a",aliado:"",nodo:"",sala:"",mochila:[],diario:[],penal:0,pistasSala:{},flags:{},finales:finales||[]});
let E=nuevoEstado();
let sel=null;

function guardar(){
  // El almacenamiento puede no existir en vistas embebidas; el juego sigue sin él
  try{localStorage.setItem(CLAVE_GUARDADO,JSON.stringify(E))}catch(_){}
}
function cargar(){
  try{return JSON.parse(localStorage.getItem(CLAVE_GUARDADO))}catch(_){return null}
}

const al=()=>aliados[E.aliado]||{emo:"🐦",nom:"tu amigo"};
const texto=s=>s.replaceAll("{farero}",E.genero==="o"?"farero":"farera").replaceAll("{La}",E.genero==="o"?"El":"La").replaceAll("{elque}",E.genero==="o"?"el que":"la que").replaceAll("{n}",E.nombre||"Aprendiz").replaceAll("{al}",al().nom);
const TOTAL_FINALES=Object.values(historia).filter(n=>n.fin).length;
const cumple=o=>!o.si||o.si.split("&").every(f=>f[0]==="!"?!E.flags[f.slice(1)]:E.flags[f]);

function ir(pantalla,id){
  E.pantalla=pantalla;
  if(pantalla==="historia")E.nodo=id;
  if(pantalla==="sala"){E.sala=id;sel=null}
  guardar();
  const cambia=()=>{pinta();window.scrollTo({top:0})};
  if(document.startViewTransition&&!sinMovimiento())document.startViewTransition(cambia);else cambia();
}
const sinMovimiento=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;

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
  const fin=()=>{clearInterval(t);sp.forEach(s=>s.classList.add("on"));$(".opciones")?.classList.remove("espera")};
  const t=setInterval(()=>{sp[i++]?.classList.add("on");if(i>=sp.length){clearInterval(t);setTimeout(fin,250)}},paso);
  el.closest(".tarjeta").addEventListener("click",fin,{once:true});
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
  return `<div class="hud"><span>${izq}</span><span class="hud-der">${E.aliado?`<span class="chip">${al().emo} ${al().nom}</span>`:""}${extra}<button class="chip sonido" id="btnSonido" aria-label="Sonido" aria-pressed="${sonido.activo}">${sonido.activo?"🔊":"🔇"}</button></span></div>`;
}
function enlazaHud(){
  const b=$("#btnSonido");
  if(b)b.onclick=()=>{const on=sonido.alternar();b.textContent=on?"🔊":"🔇";b.setAttribute("aria-pressed",on)};
}

function pinta(){
  if(E.pantalla==="titulo")vistaTitulo();
  else if(E.pantalla==="historia")vistaHistoria(E.nodo);
  else vistaSala(E.sala);
  enlazaHud();
}

function vistaTitulo(){
  const previo=cargar();
  const hay=previo&&previo.pantalla!=="titulo"&&previo.nombre;
  app.innerHTML=`
    <div class="arte">${escenas.titulo()}</div>
    <div class="tarjeta">
      <p class="cap">Una aventura con acertijos</p>
      <h1>El Faro de Isla Marea</h1>
      <p class="relato">El faro se apagó y el farero desapareció. Sólo vos podés descubrir qué pasó: resolvé salas llenas de acertijos, descifrá mensajes y decidí cómo termina la historia.</p>
      <label class="campo">¿Cómo te llamás?<input id="nombre" maxlength="16" autocomplete="off" value="${hay?previo.nombre:E.nombre}"></label>
      <fieldset class="genero"><legend>Soy</legend><label><input type="radio" name="genero" value="a" checked><span>Niña</span></label><label><input type="radio" name="genero" value="o"><span>Niño</span></label></fieldset>
      <button class="boton primario" id="empezar">Empezar aventura</button>
      ${hay?`<button class="boton" id="seguir">Continuar como ${previo.nombre}</button>`:""}
      <div class="pie"><span>Finales descubiertos: <b>${(previo?.finales||E.finales).length}/${TOTAL_FINALES}</b></span><button class="chip sonido" id="btnSonido" aria-label="Sonido" aria-pressed="${sonido.activo}">${sonido.activo?"🔊":"🔇"}</button></div>
    </div>`;
  $("#empezar").onclick=()=>{
    const n=$("#nombre").value.trim();
    if(!n){$("#nombre").focus();return}
    sonido.iniciar();sonido.clic();
    E=nuevoEstado(previo?.finales);E.nombre=n;E.genero=$("input[name=genero]:checked").value;ir("historia","inicio");
  };
  if(hay)$("#seguir").onclick=()=>{sonido.iniciar();sonido.clic();E=previo;pinta()};
}

function vistaHistoria(id){
  const n=historia[id];
  const ops=(n.fin?[{t:"Jugar de nuevo",reinicio:true}]:n.ops).filter(cumple);
  if(n.fin&&!E.finales.includes(n.fin))E.finales.push(n.fin);
  if(n.pon)E.flags[n.pon]=true;
  if(n.nota&&!E.diario.includes(texto(n.nota)))E.diario.push(texto(n.nota));
  guardar();
  const estrellas=E.penal===0?3:E.penal<=3?2:1;
  const rango=["","Equipo del faro","Aprendiz brillante",E.genero==="o"?"Maestro del faro":"Maestra del faro"][estrellas];
  app.innerHTML=`
    ${hud(texto(n.cap))}
    <div class="arte">${escenas[n.arte]()}</div>
    <div class="tarjeta">
      <p class="cap">${n.fin?"Fin de la historia":"Historia"}</p>
      <div class="dialogo">${n.habla==="aliado"?retrato(E.aliado):n.habla?retrato(n.habla):""}<p class="relato" id="relato">${texto(n.txt)}</p></div>
      ${n.fin?`<div class="estrellas" aria-label="${estrellas} estrellas">${"★".repeat(estrellas)}<span>${"★".repeat(3-estrellas)}</span></div><p class="relato">${rango}. Usaste ${E.penal} pistas extra.</p>`:""}
      <div class="opciones espera">${ops.map((o,i)=>`<button data-i="${i}">${o.ret?retrato(o.ret):""}<span>${texto(o.t)}</span></button>`).join("")}</div>
      ${n.fin?`<div class="pie"><span>Finales descubiertos: <b>${E.finales.length}/${TOTAL_FINALES}</b></span></div>`:""}
    </div>`;
  if(n.fin){sonido.exito();destello()}
  if(sinMovimiento())$(".opciones").classList.remove("espera");else maquina($("#relato"));
  $$(".opciones button").forEach(b=>b.onclick=()=>{
    const o=ops[b.dataset.i];
    sonido.clic();
    if(o.reinicio){E=nuevoEstado(E.finales);guardar();pinta();return}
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
    <div class="escena"><svg viewBox="0 0 640 360" role="img" aria-label="${S.nombre}"><defs>${DEFS}<linearGradient id="g-rayo-sala" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3a8" stop-opacity=".22"/><stop offset="1" stop-color="#ffe3a8" stop-opacity="0"/></linearGradient></defs>${S.svg}<g class="rayosSala" aria-hidden="true"><polygon points="430,0 520,0 300,360 170,360" fill="url(#g-rayo-sala)"/><polygon points="540,0 600,0 460,360 380,360" fill="url(#g-rayo-sala)"/></g>${polvoSVG()}<rect width="640" height="360" fill="url(#g-vineta)"/><g id="fx"></g></svg></div>
    <p class="msg" id="msg">${S.faroAyuda&&E.flags.farol?"Tu farol alumbra los rincones oscuros: tenés una pista extra gratis en esta sala.":"Tocá los objetos para investigar. Lo que encuentres queda anotado en el diario."}</p>
    <div class="mochila" id="mochila"></div>
    <div class="accion" id="accion"></div>
    <div class="barra">
      <button class="boton" id="btnPista">💡 Pedir pista</button>
      <details class="diario"><summary>Diario (<span id="nDiario">${E.diario.length}</span>)</summary><ul id="diario"></ul></details>
    </div>`;
  pintaDiario();pintaMochila();pintaAccion();restauraSala(id);
  $$(".obj").forEach(o=>{
    const toca=()=>tocaObjeto(o.dataset.id,o);
    o.onclick=toca;
    o.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();toca()}};
    if(E.diario.some(d=>d.startsWith(S.objetos[o.dataset.id].nom+":")))o.classList.add("vista");
  });
  $("#btnPista").onclick=pedirPista;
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

const NOTA_COFRE="Cofre: orden de los cristales en espiral, desde arriba a la izquierda, siguiendo las agujas del reloj.";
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
  destello();
  if(E.sala==="lampara"){$("#luz").setAttribute("display","inline");sonido.luz()}else sonido.exito();
  if(S.pon)E.flags[S.pon]=true;
  (S.premio||[]).forEach(p=>{if(!E.mochila.includes(p))E.mochila.push(p)});
  pintaMochila();
  setTimeout(()=>ir("historia",S.sig),E.sala==="lampara"?3600:2600);
}

pinta();
