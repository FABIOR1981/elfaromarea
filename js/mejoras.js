/* Logros, pref, clima de las escenas, minijuego del haz y tarjeta para compartir */
const LOGROS=[
  {id:"primero",emo:"🌅",nom:"Primer final",txt:"Llegaste a un final de la historia.",ok:()=>meta.finales.length>=1},
  {id:"cinco",emo:"🧭",nom:"Cinco rumbos",txt:"Descubriste 5 finales distintos.",ok:()=>meta.finales.length>=5},
  {id:"todos",emo:"👑",nom:"Todos los finales",txt:"Descubriste cada final de la historia.",ok:()=>meta.finales.length>=TOTAL_FINALES},
  {id:"sinpistas",emo:"🧠",nom:"Mente brillante",txt:"Terminaste una historia sin pedir pistas extra.",ok:fin=>fin&&E.penal===0},
  {id:"bruma",emo:"⚓",nom:"Amistad con Bruma",txt:"Escuchaste al Capitán Bruma.",ok:()=>E.flags.bruma_amigo},
  {id:"tormenta",emo:"⛈️",nom:"Pulso firme",txt:"Guiaste al barco con el haz en la tormenta.",ok:()=>E.flags.salvado},
  {id:"mapa",emo:"🗺️",nom:"Cartografía",txt:"Usaste el mapa para volver a una decisión.",ok:()=>meta.visto.includes("mapa")},
  {id:"diario",emo:"📓",nom:"Diario completo",txt:"Anotaste 10 descubrimientos en una partida.",ok:()=>E.diario.length>=10}
];
function chequeaLogros(fin){
  let n=0;
  for(const l of LOGROS){
    if(meta.logros.includes(l.id)||!l.ok(fin))continue;
    meta.logros.push(l.id);guardaMeta();
    setTimeout(()=>aviso(`${l.emo} Logro: ${l.nom}`),n++*3300);
  }
}
function aviso(t){
  const d=document.createElement("div");d.className="aviso";d.setAttribute("role","status");d.textContent=t;
  document.body.append(d);sonido.logro();setTimeout(()=>d.remove(),3200);
}

function dialogo(html,clase=""){
  const d=document.createElement("dialog");d.className=`mapa ${clase}`;
  d.innerHTML=`${html}<button class="boton" data-cerrar>Cerrar</button>`;
  document.body.append(d);d.showModal();
  d.addEventListener("close",()=>d.remove());
  $("[data-cerrar]",d).onclick=()=>d.close();
  d.onclick=ev=>{if(ev.target===d)d.close()};
  return d;
}
const nombreFinal=n=>texto(n.cap).replace(/^Final \d+ · /,"");
function abreLogros(){
  sonido.clic();
  const finales=Object.values(historia).filter(n=>n.fin).sort((a,b)=>a.fin-b.fin);
  dialogo(`<h2>Logros y finales</h2>
    <h3>Finales <small>${meta.finales.length}/${TOTAL_FINALES}</small></h3>
    <ul class="coleccion">${finales.map(n=>{const ok=meta.finales.includes(n.fin);return `<li class="${ok?"ok":""}"><b>${ok?"⭐":"🔒"} Final ${n.fin}</b><span>${ok?nombreFinal(n):"Todavía no lo descubriste"}</span></li>`}).join("")}</ul>
    <h3>Logros <small>${meta.logros.length}/${LOGROS.length}</small></h3>
    <ul class="coleccion">${LOGROS.map(l=>{const ok=meta.logros.includes(l.id);return `<li class="${ok?"ok":""}"><b>${ok?l.emo:"🔒"} ${l.nom}</b><span>${l.txt}</span></li>`}).join("")}</ul>
    ${meta.finales.length>=4?'<p class="secreto">✨ Modo secretos desbloqueado: en tus nuevas partidas el faro tiene recuerdos escondidos.</p>':'<p class="secreto">Descubrí 4 finales para desbloquear los secretos del faro.</p>'}`,"logros");
}
function abreAjustes(){
  sonido.clic();
  const d=dialogo(`<h2>Ajustes</h2>
    <label class="ajuste"><input type="checkbox" data-a="grande"><span>Texto más grande</span></label>
    <label class="ajuste"><input type="checkbox" data-a="contraste"><span>Alto contraste</span></label>
    <label class="ajuste"><input type="checkbox" data-a="calma"><span>Menos movimiento (sin efectos ni parallax)</span></label>`);
  $$("[data-a]",d).forEach(c=>{c.checked=!!pref[c.dataset.a];c.onchange=()=>{pref[c.dataset.a]=c.checked;aplicaAjustes()}});
}

/* Clima: lluvia y relámpagos, o niebla, sobre la ilustración */
const climaHTML=c=>c==="tormenta"?'<div class="clima tormenta" aria-hidden="true"><div class="lluvia"></div><div class="relampago"></div></div>':c==="niebla"?'<div class="clima niebla" aria-hidden="true"><i></i><i></i><i></i></div>':"";
let tClima=0;
function iniciaClima(c){
  clearTimeout(tClima);
  if(c!=="tormenta"||sinMovimiento())return;
  const rayo=()=>{
    const el=$(".relampago");if(!el)return;
    el.classList.remove("on");void el.offsetWidth;el.classList.add("on");
    setTimeout(()=>sonido.trueno(),350);
    tClima=setTimeout(rayo,5000+Math.random()*5000);
  };
  tClima=setTimeout(rayo,1200);
}
const musicaDe=()=>E.pantalla==="titulo"?"calma":E.pantalla==="sala"?salas[E.sala].musica||"misterio":historia[E.nodo].fin?"triunfo":MUSICA[E.nodo]||"calma";

/* Minijuego: mantener el haz del faro sobre el barco */
const HAZ={lampara:[78,60],largo:900,ancho:.13,seg:6};
const hazAjuste=()=>E.flags.facil?{ancho:.2,seg:4}:{ancho:HAZ.ancho,seg:HAZ.seg};
const hazCtl={ang:.7,barco:0};
function juegoHaz(a){
  const g=$("#hazG"),svg=g.ownerSVGElement,[lx,ly]=HAZ.lampara;
  a.innerHTML=`<div class="hazUI"><button class="boton" id="hazIzq" aria-label="Acercar el haz a la costa">◀ Cerca</button><div class="medidor" role="progressbar" aria-label="Barco guiado" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="hazBarra"></i></div><button class="boton" id="hazDer" aria-label="Alejar el haz hacia el mar">Lejos ▶</button></div>`;
  g.innerHTML=`<polygon id="hazRayo" fill="#fff0b5" opacity=".42"/><g id="hazBarco"><ellipse cy="14" rx="40" ry="6" fill="#000" opacity=".3"/><path d="M-30 0H30L22 12H-22Z" fill="#8a6a4a"/><path d="M0 -4V-46" stroke="#cdbf9f" stroke-width="2"/><path d="M2 -44V-8H26Z" fill="#eadfc4"/><path d="M-2 -40V-8H-20Z" fill="#cdbf9f"/></g>`;
  const rayo=$("#hazRayo"),barco=$("#hazBarco"),barra=$("#hazBarra"),medidor=barra.parentNode;
  const aj=hazAjuste();
  let t=0,prog=0,ultimo=performance.now(),mueve=0,fin=false;
  const limita=v=>Math.max(.12,Math.min(1.3,v));
  const punto=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());hazCtl.ang=limita(Math.atan2(p.y-ly,p.x-lx))};
  svg.addEventListener("pointermove",punto);svg.addEventListener("pointerdown",punto);
  const empuja=(b,v)=>{b.onpointerdown=()=>{mueve=v};b.onpointerup=b.onpointerleave=()=>{if(mueve===v)mueve=0}};
  empuja($("#hazIzq"),1);empuja($("#hazDer"),-1);
  const tecla=ev=>{
    if(!g.isConnected){document.removeEventListener("keydown",tecla);document.removeEventListener("keyup",suelta);return}
    if(ev.key==="ArrowLeft"||ev.key==="ArrowDown"){mueve=1;ev.preventDefault()}
    if(ev.key==="ArrowRight"||ev.key==="ArrowUp"){mueve=-1;ev.preventDefault()}
  };
  const suelta=()=>{mueve=0};
  document.addEventListener("keydown",tecla);document.addEventListener("keyup",suelta);
  function marco(ahora){
    if(!g.isConnected||fin)return;
    const dt=Math.min(.05,(ahora-ultimo)/1000);ultimo=ahora;
    t+=dt*(1+prog*.7);
    if(mueve)hazCtl.ang=limita(hazCtl.ang+mueve*dt*1.2);
    const bx=370+170*Math.sin(.55*t)+(prog>.4?45*Math.sin(1.6*t):0),by=252+5*Math.sin(2.1*t);
    hazCtl.barco=Math.atan2(by-ly,bx-lx);
    const dentro=Math.abs(hazCtl.ang-hazCtl.barco)<aj.ancho;
    prog=Math.max(0,Math.min(1,prog+(dentro?dt/aj.seg:-dt/(aj.seg*1.6))));
    const p=d=>`${lx+HAZ.largo*Math.cos(hazCtl.ang+d)},${ly+HAZ.largo*Math.sin(hazCtl.ang+d)}`;
    rayo.setAttribute("points",`${lx},${ly} ${p(-aj.ancho)} ${p(aj.ancho)}`);
    barco.setAttribute("transform",`translate(${bx} ${by}) rotate(${3*Math.sin(2.1*t)})`);
    barco.style.filter=dentro?"drop-shadow(0 0 8px #fff0b5)":"";
    barra.style.width=`${prog*100}%`;medidor.setAttribute("aria-valuenow",Math.round(prog*100));
    if(prog>=1){fin=true;gana();return}
    requestAnimationFrame(marco);
  }
  requestAnimationFrame(marco);
}

/* Tarjeta para compartir el final como imagen */
function compartir(n){
  const c=document.createElement("canvas");c.width=1080;c.height=1350;
  const x=c.getContext("2d");
  const f=x.createLinearGradient(0,0,0,1350);f.addColorStop(0,"#0a1830");f.addColorStop(.6,"#14365c");f.addColorStop(1,"#071322");
  x.fillStyle=f;x.fillRect(0,0,1080,1350);
  for(let i=0;i<90;i++){x.fillStyle=`rgba(255,244,210,${.25+Math.random()*.6})`;x.beginPath();x.arc(Math.random()*1080,Math.random()*760,Math.random()*2.4+.6,0,7);x.fill()}
  const h=x.createRadialGradient(540,560,10,540,560,360);h.addColorStop(0,"rgba(255,226,150,.55)");h.addColorStop(1,"rgba(255,226,150,0)");x.fillStyle=h;x.fillRect(0,200,1080,700);
  x.fillStyle="#eadfc4";x.beginPath();x.moveTo(470,1010);x.lineTo(610,1010);x.lineTo(580,600);x.lineTo(500,600);x.fill();
  x.fillStyle="#c4413a";[[740,810],[880,930]].forEach(([a,b])=>x.fillRect(470+(1010-b)*.07,a>800?b-70:b-70,140-(1010-b)*.14,60));
  x.fillStyle="#fff0b5";x.fillRect(500,540,80,60);x.fillStyle="#2a2f3a";x.beginPath();x.moveTo(485,540);x.lineTo(595,540);x.lineTo(540,490);x.fill();
  x.fillStyle="#0d2a44";x.fillRect(0,1010,1080,340);x.fillStyle="#06101c";x.beginPath();x.ellipse(540,1015,420,60,0,0,7);x.fill();
  x.textAlign="center";x.fillStyle="#ffd68a";x.font="700 64px Cinzel, serif";x.fillText("El Faro de Isla Marea",540,170);
  x.fillStyle="#f3ead4";x.font="600 46px Cinzel, serif";
  const ls=[];let l="";for(const w of`Final ${n.fin} · ${nombreFinal(n)}`.split(" ")){if((l+" "+w).length>26){ls.push(l);l=w}else l=(l+" "+w).trim()}ls.push(l);
  ls.forEach((t,i)=>x.fillText(t,540,1130+i*58));
  x.font="400 36px Lora, serif";x.fillStyle="#cfe3f5";x.fillText(`${E.nombre} · ${E.penal===0?"sin pistas extra ★★★":E.penal<=3?"★★":"★"}`,540,1130+ls.length*58+30);
  c.toBlob(async b=>{
    const archivo=new File([b],`faro-final-${n.fin}.png`,{type:"image/png"});
    if(navigator.canShare?.({files:[archivo]})){try{await navigator.share({files:[archivo],title:"El Faro de Isla Marea"});return}catch(_){return}}
    const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=archivo.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  });
}

/* En pantallas táctiles no hay mouse: un vaivén lento da la misma sensación de profundidad */
if(matchMedia("(pointer:coarse)").matches){
  const raiz=document.documentElement.style;
  const vaiven=t=>{
    if(!sinMovimiento()){
      raiz.setProperty("--px",(Math.sin(t/2600)*.7).toFixed(3));
      raiz.setProperty("--py",(Math.cos(t/3400)*.5).toFixed(3));
    }
    requestAnimationFrame(vaiven);
  };
  requestAnimationFrame(vaiven);
}
