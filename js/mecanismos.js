/* El faro desarmado: aceite, engranajes y espejos antes de llegar a la lámpara */
Object.assign(historia,{
  desarmado:{habla:"aliado",animo:"sorpresa",
    arte:"faroApagado",cap:"Capítulo 4 · El faro desarmado",
    nota:"Anselmo desarmó el faro: falta aceite, el mecanismo está suelto y la puerta de la torre está trabada.",
    txt:"Con la lente a salvo, vas hacia la torre. La puerta no se mueve y en ella hay una nota: «Desarmé el faro para que nadie lo use sin saber cuidarlo. Primero el aceite, después la máquina y al final la luz de la luna.» {al} ya está olfateando la escalera del depósito.",
    ops:[{t:"Bajar al depósito de aceite",ir:"sala:deposito"}]
  },
  aceite_listo:{habla:"aliado",animo:"feliz",
    arte:"puertaFaro",cap:"El aceite justo",
    txt:"Con el farol de reserva cargado, {al} señala una trampilla. Abajo está la máquina que hace girar la lámpara, con las piezas sueltas y fuera de lugar.",
    ops:[{t:"Bajar a la sala de máquinas",ir:"sala:maquinas"}]
  },
  maquinas_listas:{habla:"aliado",animo:"feliz",
    arte:"puertaFaro",cap:"La máquina responde",
    txt:"La manivela gira suave y arriba algo hace clac. Queda la puerta de la torre: tiene una cerradura de cristal y, al lado, una ventanita por donde entra la luna.",
    ops:[{t:"Probar con los espejos",ir:"sala:espejos"}]
  }
});

const SVGNS="http://www.w3.org/2000/svg";
const fondoSala=(pared,piso,extra="")=>`<rect width="640" height="360" fill="${pared}"/>
<path d="M80 0V292M160 0V292M240 0V292M320 0V292M400 0V292M480 0V292M560 0V292" stroke="#000" stroke-width="2" opacity=".3"/>
<rect y="292" width="640" height="68" fill="${piso}"/><rect y="288" width="640" height="6" fill="#7a5638"/>${extra}<g id="juego"></g>`;

/* Las piezas del dibujo se tocan o se eligen con el teclado */
function tocable(el,nombre,accion){
  el.setAttribute("class","pieza");el.setAttribute("tabindex","0");el.setAttribute("role","button");el.setAttribute("aria-label",nombre);
  el.onclick=accion;
  el.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();accion()}};
}
function grupo(padre,html){
  const g=document.createElementNS(SVGNS,"g");g.innerHTML=html;padre.append(g);return g;
}
function botonera(a,botones){
  a.innerHTML=botones.map(([id,t])=>`<button class="boton" data-j="${id}">${t}</button>`).join("");
}

/* Se arrastra una jarra hasta el destino, o se toca la jarra y después el destino */
function montaDeposito(a){
  const JARRAS=[{max:5,x:178,alto:170},{max:3,x:362,alto:102}],BASE_Y=286,ANCHO=96;
  const zona=$("#juego"),svg=zona.ownerSVGElement,litros=[0,0];
  let elegida=null,arrastre=null,hecho=false;
  zona.setAttribute("data-arrastre","");

  const barril=(x,titulo,dentro)=>grupo(zona,`<g transform="translate(${x} 232)"><ellipse cy="55" rx="56" ry="7" fill="#000" opacity=".4"/>
    <ellipse rx="48" ry="54" fill="url(#g-madera)" stroke="#2a190e" stroke-width="3"/><path d="M-46 -18h92M-46 20h92" stroke="#3a2a14" stroke-width="7"/>${dentro}
    <text y="82" text-anchor="middle" font-size="17" fill="#fff4d2">${titulo}</text></g>`);
  const fuente=barril(80,"Llenar",`<ellipse cy="-46" rx="32" ry="10" fill="url(#g-bronce)"/>`);
  const desague=barril(560,"Vaciar",`<ellipse cy="-46" rx="32" ry="10" fill="#0d0805"/>`);

  const jarras=JARRAS.map(j=>{
    const y=BASE_Y-j.alto,marcas=Array.from({length:j.max-1},(_,i)=>`<path d="M${j.x} ${BASE_Y-34*(i+1)}h18" stroke="#d3eef8" stroke-width="2" opacity=".7"/>`).join("");
    return grupo(zona,`<rect class="marco" x="${j.x}" y="${y-8}" width="${ANCHO}" height="${j.alto+8}" rx="14" fill="#d6f0fa" fill-opacity=".14" stroke="#d3eef8" stroke-width="3"/>
      <rect class="nivel" x="${j.x+4}" y="${BASE_Y-4}" width="${ANCHO-8}" height="0" rx="8" fill="url(#g-bronce)"/>${marcas}
      <text class="cuanto" x="${j.x+ANCHO/2}" y="${y-18}" text-anchor="middle" font-family="Special Elite,monospace" font-size="24" fill="#fff4d2"></text>`);
  });

  const mueve=(i,x,y)=>jarras[i].setAttribute("transform",`translate(${x} ${y})`);
  function pinta(){
    jarras.forEach((g,i)=>{
      const h=Math.max(0,litros[i]*34-4),n=g.querySelector(".nivel");
      n.setAttribute("y",BASE_Y-4-h);n.setAttribute("height",h);
      g.querySelector(".cuanto").textContent=`${litros[i]} de ${JARRAS[i].max} L`;
      g.querySelector(".marco").setAttribute("stroke",elegida===i?"#ffd25e":"#d3eef8");
      mueve(i,0,elegida===i?-16:0);
    });
  }
  function usa(i,destino){
    if(destino==="fuente")litros[i]=JARRAS[i].max;
    else if(destino==="desague")litros[i]=0;
    else{
      const q=Math.min(litros[i],JARRAS[destino].max-litros[destino]);
      litros[i]-=q;litros[destino]+=q;
    }
    elegida=null;sonido.clic();pinta();
    decir(`Jarra grande: ${litros[0]} litros. Jarra chica: ${litros[1]}.`);
    if(litros[0]===4){hecho=true;gana()}
  }
  function toca(destino){
    if(hecho)return;
    if(elegida!==null&&destino!==elegida)return usa(elegida,destino);
    if(typeof destino!=="number")return decir("Primero elegí una jarra.");
    elegida=elegida===destino?null:destino;sonido.clic();pinta();
    if(elegida!==null)decir("Ahora tocá el destino: un barril para llenar o vaciar, o la otra jarra.");
  }

  const punto=ev=>new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const destinoEn=(x,i)=>x<150?"fuente":x>490?"desague":JARRAS.findIndex((j,k)=>k!==i&&x>j.x-30&&x<j.x+ANCHO+30);

  tocable(fuente,"Barril para llenar",()=>toca("fuente"));
  tocable(desague,"Barril para vaciar",()=>toca("desague"));
  jarras.forEach((g,i)=>{
    tocable(g,`Jarra de ${JARRAS[i].max} litros`,()=>toca(i));
    g.onclick=null;
    g.onpointerdown=ev=>{
      if(hecho)return;
      g.setPointerCapture(ev.pointerId);
      arrastre={i,desde:punto(ev),movio:false};
    };
    g.onpointermove=ev=>{
      if(arrastre?.i!==i)return;
      const p=punto(ev),dx=p.x-arrastre.desde.x,dy=p.y-arrastre.desde.y;
      arrastre.movio||=Math.hypot(dx,dy)>8;
      if(arrastre.movio)mueve(i,dx,dy);
    };
    g.onpointerup=ev=>{
      if(arrastre?.i!==i)return;
      const{movio}=arrastre;arrastre=null;
      if(!movio)return toca(i);
      const destino=destinoEn(punto(ev).x,i);
      if(destino===-1){elegida=null;pinta()}else usa(i,destino);
    };
    g.onpointercancel=()=>{arrastre=null;pinta()};
  });

  botonera(a,[["reset","Reiniciar"]]);
  $("[data-j]",a).onclick=()=>{if(hecho)return;sonido.clic();litros.fill(0);elegida=null;pinta()};
  pinta();
}

/* Lados de cada pieza: arriba 1, derecha 2, abajo 4, izquierda 8 */
const gira=m=>((m<<1)|(m>>3))&15;
function montaMaquinas(a){
  const COLS=4,LADO=76,X0=168,Y0=52;
  const INICIO=[3,3,10,6, 3,10,12,5, 6,6,6,3];
  const zona=$("#juego");
  let piezas=[...INICIO],hecho=false;
  grupo(zona,`<rect x="${X0-8}" y="${Y0-8}" width="${COLS*LADO+16}" height="${3*LADO+16}" rx="12" fill="#111b2c" stroke="url(#g-bronce)" stroke-width="5"/>
    <path d="M${X0-70} ${Y0+LADO*1.5}H${X0-8}" stroke="url(#g-bronce)" stroke-width="12"/>
    <g transform="translate(${X0-82} ${Y0+LADO*1.5})"><circle r="26" fill="none" stroke="url(#g-bronce)" stroke-width="7"/><path d="M-26 0H26M0 -26V26" stroke="#c8913a" stroke-width="4"/><circle cx="26" r="7" fill="#ffe6a8"/></g>
    <path d="M${X0+COLS*LADO+8} ${Y0+LADO*1.5}h56" stroke="url(#g-bronce)" stroke-width="12"/>
    <circle id="salida" cx="${X0+COLS*LADO+78}" cy="${Y0+LADO*1.5}" r="20" fill="#26344a" stroke="#c8913a" stroke-width="4"/>
    <text x="${X0-82}" y="${Y0+LADO*1.5+52}" text-anchor="middle" font-size="14" fill="#fff4d2">Manivela</text>
    <text x="${X0+COLS*LADO+78}" y="${Y0+LADO*1.5+46}" text-anchor="middle" font-size="14" fill="#fff4d2">Lámpara</text>`);
  const celdas=piezas.map((_,i)=>{
    const cx=X0+(i%COLS)*LADO+LADO/2,cy=Y0+Math.floor(i/COLS)*LADO+LADO/2;
    const g=grupo(zona,"");
    tocable(g,`Engranaje ${i+1}`,()=>{
      if(hecho)return;
      sonido.clic();piezas[i]=gira(piezas[i]);pinta();
      if(conectadas().llega){hecho=true;gana()}
    });
    return{g,cx,cy};
  });
  function conectadas(){
    const luz=new Set(),cola=piezas[COLS]&8?[COLS]:[];
    while(cola.length){
      const i=cola.pop();if(luz.has(i))continue;luz.add(i);
      const c=i%COLS,m=piezas[i];
      [[1,i-COLS,4,i>=COLS],[2,i+1,8,c<COLS-1],[4,i+COLS,1,i+COLS<piezas.length],[8,i-1,2,c>0]]
        .forEach(([lado,v,opuesto,existe])=>{if(existe&&m&lado&&piezas[v]&opuesto)cola.push(v)});
    }
    return{luz,llega:luz.has(2*COLS-1)&&!!(piezas[2*COLS-1]&2)};
  }
  function pinta(){
    const{luz,llega}=conectadas();
    celdas.forEach(({g,cx,cy},i)=>{
      const on=luz.has(i),col=on?"#ffd25e":"#8a9bb5";
      const brazos=[[1,0,-34],[2,34,0],[4,0,34],[8,-34,0]].filter(([l])=>piezas[i]&l).map(([,x,y])=>`M0 0L${x} ${y}`).join("");
      g.innerHTML=`<g transform="translate(${cx} ${cy})"><rect x="-36" y="-36" width="72" height="72" rx="8" fill="${on?"#3a3420":"#1e2c44"}"/>
        <path d="${brazos}" stroke="${col}" stroke-width="11" stroke-linecap="round" fill="none"/>
        <circle r="16" fill="none" stroke="${col}" stroke-width="7" stroke-dasharray="6 4"/><circle r="10" fill="${col}"/><circle r="3" fill="#1a1206"/></g>`;
    });
    $("#salida").setAttribute("fill",llega?"#fff0b5":"#26344a");
  }
  botonera(a,[["reset","Reiniciar"]]);
  $("[data-j]",a).onclick=()=>{if(hecho)return;sonido.clic();piezas=[...INICIO];pinta()};
  pinta();
}

function montaEspejos(a){
  const COLS=5,FILAS=4,LADO=66,X0=148,Y0=40;
  const INICIO={"1,3":"\\","1,0":"\\","3,0":"/","3,2":"/","2,2":"/","4,0":"\\"};
  const ROCAS=["2,3","2,1","4,3"];
  const centro=(c,f)=>[X0+c*LADO+LADO/2,Y0+f*LADO+LADO/2];
  const zona=$("#juego");
  let espejos={...INICIO},hecho=false;
  const [,yEntra]=centro(0,3),[,ySale]=centro(0,2),xSale=X0+COLS*LADO;
  let rejilla="";
  for(let c=0;c<=COLS;c++)rejilla+=`M${X0+c*LADO} ${Y0}v${FILAS*LADO}`;
  for(let f=0;f<=FILAS;f++)rejilla+=`M${X0} ${Y0+f*LADO}h${COLS*LADO}`;
  grupo(zona,`<rect x="${X0}" y="${Y0}" width="${COLS*LADO}" height="${FILAS*LADO}" fill="#0c1424" opacity=".85"/>
    <path d="${rejilla}" stroke="#6f8ca8" stroke-width="1" opacity=".35"/>
    <circle cx="${X0-62}" cy="${yEntra}" r="24" fill="#fff4d2"/><circle cx="${X0-53}" cy="${yEntra-6}" r="21" fill="#17253c"/>
    <g transform="translate(${xSale+40} ${ySale})"><rect x="-24" y="-34" width="48" height="68" rx="8" fill="url(#g-madera)" stroke="#2a190e" stroke-width="3"/><circle id="cerradura" r="12" fill="#26344a" stroke="#d3eef8" stroke-width="3"/></g>
    ${ROCAS.map(k=>{const[x,y]=centro(...k.split(",").map(Number));return `<path d="M${x-24} ${y+20}L${x-18} ${y-10}L${x-2} ${y-22}L${x+18} ${y-12}L${x+25} ${y+20}Z" fill="#4a5a72" stroke="#1a2230" stroke-width="2"/>`}).join("")}`);
  const rayo=grupo(zona,"");
  const dibujos=Object.keys(INICIO).map((k,i)=>{
    const g=grupo(zona,"");
    tocable(g,`Espejo ${i+1}`,()=>{
      if(hecho)return;
      sonido.clic();espejos[k]=espejos[k]==="/"?"\\":"/";
      if(pinta()){hecho=true;gana()}
    });
    return{k,g};
  });
  function pinta(){
    let c=0,f=3,dx=1,dy=0,llega=false;
    const puntos=[[X0-38,yEntra]];
    for(let i=0;i<40;i++){
      if(c<0||c>=COLS||f<0||f>=FILAS){
        llega=c===COLS&&f===2;
        puntos.push(llega?[xSale+40,ySale]:centro(c-dx*.5,f-dy*.5));break;
      }
      const k=`${c},${f}`;
      if(ROCAS.includes(k)){puntos.push(centro(c-dx*.3,f-dy*.3));break}
      if(espejos[k]){
        puntos.push(centro(c,f));
        [dx,dy]=espejos[k]==="/"?[-dy,-dx]:[dy,dx];
      }
      c+=dx;f+=dy;
    }
    const linea=puntos.map(p=>p.join(",")).join(" ");
    rayo.innerHTML=`<polyline points="${linea}" fill="none" stroke="#bfe3ff" stroke-width="12" opacity=".3" stroke-linejoin="round"/><polyline points="${linea}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;
    dibujos.forEach(({k,g})=>{
      const[x,y]=centro(...k.split(",").map(Number)),d=espejos[k]==="/"?-45:45;
      g.innerHTML=`<g transform="translate(${x} ${y})"><rect x="-30" y="-30" width="60" height="60" rx="10" fill="#fff" fill-opacity=".07" stroke="#c8913a" stroke-width="2"/><g transform="rotate(${d})"><rect x="-28" y="-5" width="56" height="10" rx="4" fill="url(#g-vidrio)" stroke="url(#g-bronce)" stroke-width="3"/></g></g>`;
    });
    $("#cerradura").setAttribute("fill",llega?"#fff0b5":"#26344a");
    return llega;
  }
  botonera(a,[["reset","Reiniciar"]]);
  $("[data-j]",a).onclick=()=>{if(hecho)return;sonido.clic();espejos={...INICIO};pinta()};
  pinta();
}

Object.assign(salas,{
  deposito:{
    meta:"Medí 4 litros de aceite",
    nombre:"El depósito de aceite",tipo:"jarras",monta:montaDeposito,sig:"aceite_listo",objetos:{},
    intro:"Dejá 4 litros justos en la jarra grande. Arrastrá una jarra al barril para llenarla, a la otra jarra para pasar aceite o al otro barril para vaciarla.",
    victoria:"¡Cuatro litros justos! El aceite queda listo para la lámpara.",
    ayudas:[
      "Si pasás de la jarra grande a la chica, en la grande queda la diferencia. Probá empezar llenando la de 5.",
      "Llená la de 5 y pasá a la de 3: quedan 2. Vaciá la chica y guardá esos 2 en ella.",
      "Con 2 litros en la chica, llená otra vez la grande y pasá de 5 a 3. Sólo entra 1: quedan 4."
    ],
    svg:fondoSala("#2b2118","#1c120b")
  },
  maquinas:{
    meta:"Conectá la manivela con la lámpara",
    nombre:"La sala de máquinas",tipo:"engranajes",monta:montaMaquinas,sig:"maquinas_listas",objetos:{},
    intro:"Tocá una pieza para girarla. Las que reciben movimiento de la manivela se ven doradas.",
    victoria:"¡El movimiento llega hasta arriba! La máquina de la lámpara vuelve a andar.",
    ayudas:[
      "Empezá por la pieza que está al lado de la manivela y avanzá de a una, siguiendo el dorado.",
      "El camino no va derecho: desde la manivela sube, avanza una pieza y baja hasta la fila de abajo.",
      "Desde abajo, avanzá una pieza, volvé a subir a la fila del medio y seguí hacia la derecha. No todas las piezas se usan."
    ],
    svg:fondoSala("#1f2a3a","#141a26")
  },
  espejos:{
    meta:"Llevá la luz de la luna a la cerradura",
    nombre:"La puerta de la torre",tipo:"espejos",monta:montaEspejos,sig:"cap3",objetos:{},
    intro:"Tocá un espejo para darlo vuelta. El rayo de luna tiene que llegar a la cerradura de cristal.",
    victoria:"La luz de la luna toca el cristal y la puerta de la torre se abre despacio.",
    ayudas:[
      "Seguí el rayo desde la luna y acomodá el primer espejo que encuentra.",
      "Las rocas frenan la luz: hay que subir hasta la fila de arriba y cruzar por ahí.",
      "El rayo sube, va a la derecha dos casillas, baja dos y sale hacia la puerta. Sobran dos espejos."
    ],
    svg:fondoSala("#17253c","#0f1624")
  }
});

Object.entries({deposito:{t:"#2b2118",b:"#1c120b"},maquinas:{t:"#1f2a3a",b:"#141a26"},espejos:{t:"#17253c",b:"#0f1624"}}).forEach(([k,v])=>{salas[k].ext=v});
LUGARES.taller.en.push("desarmado","sala:deposito","aceite_listo","sala:maquinas","maquinas_listas");
LUGARES.biblioteca.en.push("sala:espejos");
