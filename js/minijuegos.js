/* Juegos cortos entre diálogos (foto rota y carta mojada), textos y cierre de la historia */

/* Piezas que se cambian de lugar arrastrando una sobre otra, o tocando las dos */
function intercambio(dibujos,casillas,inicio,nombre){
  const zona=$("#juego"),svg=zona.ownerSVGElement;
  let orden=[...inicio],elegida=null,arrastre=null,hecho=false;
  zona.setAttribute("data-arrastre","");
  const punto=ev=>new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const casillaEn=p=>casillas.findIndex(c=>p.x>=c.x&&p.x<c.x+c.w&&p.y>=c.y&&p.y<c.y+c.h);
  const piezas=dibujos.map((d,id)=>grupo(zona,`${d}<rect class="marco" width="${casillas[0].w}" height="${casillas[0].h}" rx="4" fill="none"/>`));

  function pinta(){
    orden.forEach((id,i)=>{
      const g=piezas[id],m=g.querySelector(".marco");
      g.setAttribute("transform",`translate(${casillas[i].x} ${casillas[i].y})`);
      g.setAttribute("aria-label",`${nombre} ${id+1}, lugar ${i+1}`);
      m.setAttribute("stroke",elegida===i?"#ffd25e":"#2a1d10");
      m.setAttribute("stroke-width",elegida===i?5:1.5);
    });
  }
  function cambia(a,b){
    [orden[a],orden[b]]=[orden[b],orden[a]];
    elegida=null;sonido.clic();pinta();
    if(orden.every((id,i)=>id===i)){hecho=true;gana()}
  }
  function toca(i){
    if(hecho)return;
    if(elegida!==null&&elegida!==i)return cambia(elegida,i);
    elegida=elegida===i?null:i;sonido.clic();pinta();
  }
  piezas.forEach((g,id)=>{
    tocable(g,nombre,()=>{});
    g.onclick=null;
    g.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();toca(orden.indexOf(id))}};
    g.onpointerdown=ev=>{
      if(hecho)return;
      zona.append(g);
      g.setPointerCapture(ev.pointerId);
      arrastre={id,desde:punto(ev),movio:false};
    };
    g.onpointermove=ev=>{
      if(arrastre?.id!==id)return;
      const p=punto(ev),dx=p.x-arrastre.desde.x,dy=p.y-arrastre.desde.y,c=casillas[orden.indexOf(id)];
      arrastre.movio||=Math.hypot(dx,dy)>8;
      if(arrastre.movio)g.setAttribute("transform",`translate(${c.x+dx} ${c.y+dy})`);
    };
    g.onpointerup=ev=>{
      if(arrastre?.id!==id)return;
      const{movio}=arrastre,i=orden.indexOf(id);arrastre=null;
      if(!movio)return toca(i);
      const j=casillaEn(punto(ev));
      if(j<0||j===i){elegida=null;pinta()}else cambia(i,j);
    };
    g.onpointercancel=()=>{arrastre=null;pinta()};
  });
  const reinicia=()=>{if(hecho)return;sonido.clic();orden=[...inicio];elegida=null;pinta()};
  botonera($("#accion"),[["reset","Reiniciar"]]);
  $("#accion [data-j]").onclick=reinicia;
  pinta();
}

const FOTO=`<rect width="360" height="240" fill="#e8c98f"/><rect y="150" width="360" height="90" fill="#2f6f8f"/>
<circle cx="52" cy="48" r="26" fill="#fff4d2"/><path d="M285 40q10 -10 20 0q10 -10 20 0M250 72q8 -8 16 0q8 -8 16 0" stroke="#3a2a1c" stroke-width="3" fill="none"/>
<path d="M60 148H306L270 196H98Z" fill="#6f7782" stroke="#2a2f38" stroke-width="4"/><path d="M140 148V26M236 148V54" stroke="#4a2f1b" stroke-width="7"/>
<path d="M145 34L214 134H145Z" fill="#f4ead2"/><path d="M134 48L80 134H134Z" fill="#d9cfb4"/><path d="M241 62L296 134H241Z" fill="#f4ead2"/>
<path d="M140 26h34l-8 9l8 9h-34Z" fill="#b9453c"/><circle cx="120" cy="170" r="7" fill="#ffd25e"/><circle cx="248" cy="170" r="7" fill="#ffd25e"/>
<text x="184" y="177" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">GAVIOTA GRIS</text>
<path d="M0 214q30 -12 60 0t60 0t60 0t60 0t60 0t60 0" stroke="#bfe3f2" stroke-width="4" fill="none"/>
<g transform="translate(318 206)"><circle r="16" fill="none" stroke="#e0483c" stroke-width="7"/></g>`;

function montaFoto(){
  const COLS=4,FILAS=3,ANCHO=101,ALTO=90,X0=118,Y0=44;
  const casillas=Array.from({length:COLS*FILAS},(_,i)=>({x:X0+(i%COLS)*ANCHO,y:Y0+Math.floor(i/COLS)*ALTO,w:ANCHO,h:ALTO}));
  // Sin <svg> anidados: los estilos de la escena los estirarían
  const trozos=casillas.map((_,i)=>`<clipPath id="foto-${i}"><rect width="${ANCHO}" height="${ALTO}"/></clipPath>
    <g clip-path="url(#foto-${i})"><g transform="translate(${-(i%COLS)*ANCHO} ${-Math.floor(i/COLS)*ALTO}) scale(${COLS*ANCHO/360} ${FILAS*ALTO/240})">${FOTO}</g></g>`);
  intercambio(trozos,casillas,[7,2,11,4,0,9,5,10,1,3,8,6],"Pedazo de foto");
}

const RENGLONES=["{Querido} aprendiz: esta noche","el faro volvió a brillar, y yo","lo vi todo desde mi escondite.","Ya tiene quien lo cuide. Ahora","te toca decidir.  — Anselmo"];
function montaCarta(){
  const casillas=RENGLONES.map((_,i)=>({x:130,y:48+i*54,w:380,h:50}));
  const querido=E.genero==="o"?"Querido":"Querida";
  const tiras=RENGLONES.map(t=>t.replace("{Querido}",querido)).map(t=>`<rect width="380" height="50" rx="4" fill="#efe0b0"/><circle cx="342" cy="14" r="9" fill="#8fb8d0" opacity=".35"/>
    <text x="190" y="32" text-anchor="middle" font-family="Special Elite,monospace" font-size="20" fill="#3a2410">${t}</text>`);
  intercambio(tiras,casillas,[3,0,4,2,1],"Tira de la carta");
}

const salaFoto=(sig,intro)=>({
  meta:"Armá la foto rota",nombre:"La foto rota",tipo:"foto",monta:montaFoto,sig,objetos:{},intro,
  victoria:"Es un barco gris con velas claras. Debajo se lee: «Gaviota Gris».",
  ayudas:[
    "Arrastrá un pedazo sobre otro para cambiarlos de lugar.",
    "Empezá por las esquinas: la luna va arriba a la izquierda y el salvavidas abajo a la derecha.",
    "Los pájaros van arriba, a la derecha. El nombre del barco, en la fila de abajo."
  ],
  svg:fondoSala("#2c2038","#1a100b")
});

Object.assign(salas,{
  foto:salaFoto("bruma_habla","Al sacarse el sombrero, a Bruma se le cae una foto en pedazos. Armala para entender qué busca."),
  foto_puerta:salaFoto("bruma_puerta","Cerrás la puerta, pero por debajo se desliza una foto en pedazos. Armala."),
  carta:{
    meta:"Ordená la carta mojada",nombre:"La carta mojada",tipo:"carta",monta:montaCarta,sig:"luz",objetos:{},pausa:4000,
    intro:"El sobre se mojó y la carta se deshizo en tiras. Ordenalas de arriba abajo.",
    victoria:"Ahora se lee entera. Anselmo estuvo mirando todo el tiempo.",
    ayudas:[
      "Las cartas empiezan saludando y terminan con la firma.",
      "Después del saludo viene la tira que habla del faro brillando.",
      "Orden: el saludo, «el faro», «lo vi», «Ya tiene», «te toca»."
    ],
    svg:fondoSala("#15233a","#191826")
  }
});

Object.entries({foto:["#2c2038","#1a100b"],foto_puerta:["#2c2038","#1a100b"],carta:["#15233a","#191826"]})
  .forEach(([k,[t,b]])=>{salas[k].ext={t,b}});
LUGARES.muelle.en.push("sala:foto","sala:foto_puerta");
LUGARES.taller.en.push("nota_anselmo");
LUGARES.lampara.en.push("sala:carta");

/* Textos cortos: cada pantalla entra de una sola vez */
const BREVES={
  inicio:"{n}, hace tres noches que el faro no enciende y el farero Anselmo desapareció. En la puerta te esperan la gaviota Pepa y el gato Brújula. ¿Con quién vas?",
  taller_intro:"El taller tiene un candado de tres números. En la puerta cuelgan un farol y una cuerda, y sólo podés llevar una cosa. ¿Cuál elegís?",
  cap2:"La llave abre la biblioteca. Hay huellas mojadas de Anselmo, un mensaje en la pizarra y un arco de piedra al fondo, entre las estanterías. ¿Qué hacés primero?",
  pasadizo:"En una caja está el diario de Anselmo: «Bruma quiere la lente. Su bote sólo sale por el canal de las rocas.» El túnel sigue hacia el mar.",
  cueva_ent:"El túnel termina en una cueva con piedras talladas. Un cartel dice: «Lo que se enciende en orden, se abre.»",
  cueva_sal:"La perla late en tu mano. {al} susurra: «No es una piedra cualquiera. Apunta a algún lugar.»",
  bruma:"Bajo la lente hay un papel: «Primero la luz.» Un bote sin luces atraca. «Soy el Capitán Bruma. Vengo por la lente de Anselmo.»",
  bruma_habla:"«Ése era mi barco. Se hundió una noche sin faro y con la lente podría hallarlo. Anselmo creyó que venía a robar. Subí a mi bote y te muestro.»",
  bruma_puerta:"Al dorso de la foto dice: «Mi barco. Bruma.» Escondés la lente y él grita: «¡Anselmo! ¡Sólo quiero encontrarlo!» «Va a volver», susurra {al}.",
  camarote_fin:"En la bitácora hay una cruz en el mar. «Sólo quiero volver a ver mi barco», dice Bruma. Pero primero hay que encender la luz.",
  desarmado:"La puerta de la torre no se mueve y no queda aceite: alguien desarmó el faro. «Empecemos por el depósito», dice {al}.",
  cap3:"La torre está abierta y tenés la lente y el aceite. El viento empieza a cambiar. ¿Cómo subís?",
  explora:"{al} vuelve enseguida: «Arriba hay un cofre con candado, un vitral de colores y la lámpara sin lente.»",
  cuerda_cap3:"Trepás por fuera y ves nubes negras sobre los pesqueros. «Se viene tormenta», susurra {al}.",
  alerta:"La lámpara gira, pero llega la tormenta y un pesquero va hacia las rocas. «¡Guialo con el haz!», grita {al}.",
  salvado:"¡El barco entra al puerto! Un farol parpadea dos veces: es el saludo de Anselmo. En la mesa hay un sobre mojado.",
  recuerdos:"En la lente aparecen Anselmo, Bruma y los chicos que cuidarán el faro. «La luz recuerda a quien la cuida», susurra una voz.",
  senales_fin:"La señal dice MAREA y el faro vecino apunta a un lugar del mapa. «Alguien nos llama», dice {al}.",
  luz:"Los barcos llegan a salvo, uno por uno. El faro ya tiene quien lo cuide: ¿qué vas a hacer con la luz?"
};
Object.entries(BREVES).forEach(([k,t])=>{historia[k].txt=t});
historia.bruma.ops=[{t:"Escuchar lo que tiene para decir",ir:"sala:foto"},{t:"Cerrarle la puerta y esconder la lente",ir:"sala:foto_puerta"}];
historia.salvado.ops=[{t:"Abrir el sobre",ir:"sala:carta"},{t:"Saludar a los pescadores antes de abrirlo",pon:"pescadores",ir:"sala:carta"}];

historia.nota_anselmo={habla:"anselmo",
  arte:"puertaFaro",cap:"La nota de la manivela",
  nota:"Anselmo desarmó el faro para que nadie se llevara la luz, y avisó a los barcos que no salieran.",
  txt:"«Tuve miedo de que se llevaran la luz y desarmé el faro. Avisé a los barcos que no salieran, pero se acerca una tormenta. Terminá vos.»",
  ops:[{t:"Ir a la puerta de la torre",ir:"sala:espejos"}]
};
salas.maquinas.sig="nota_anselmo";
salas.maquinas.victoria="¡La máquina anda! Al lado de la manivela aparece una nota.";
salas.maquinas.intro="Bajo una trampilla está la máquina de la lámpara. Tocá las piezas para girarlas: las que reciben movimiento se ven doradas.";

/* Cada final cuenta qué pasó con Bruma, según si la jugadora lo escuchó */
const CIERRE_AMIGO="Esa semana Anselmo le pide perdón a Bruma, y salen juntos a buscar el Gaviota Gris.";
const CIERRE_PUERTA="Esa semana Anselmo escucha a Bruma y entiende que nunca quiso robar: sólo buscaba su barco.";
["f_farera","f_escuela","f_viaje","f_secreto","f_tesoro","f_otrofaro","f_recuerdos"]
  .forEach(k=>{historia[k].cierre=flags=>flags.bruma_amigo?CIERRE_AMIGO:CIERRE_PUERTA});
