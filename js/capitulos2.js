/* Segunda parte: la cueva del mar, el Capitán Bruma, la sala de señales y tres finales nuevos */
Object.assign(historia,{
  cueva_ent:{habla:"anselmo",
    arte:"cuevaMar",cap:"El túnel se bifurca",
    txt:"Seguís el túnel hasta que huele a mar de verdad. Se abre una cueva inundada por la marea, con piedras redondas en el suelo y tallas en las paredes. En la entrada, un cartel de Anselmo: «Lo que se enciende en orden, se abre.»",
    ops:[{t:"Entrar a la cueva",ir:"sala:cueva"}]
  },
  cueva_sal:{habla:"aliado",animo:"sorpresa",
    arte:"cuevaMar",cap:"La perla de la marea",
    nota:"La perla de la marea brilla como una luna chiquita.",
    txt:"La perla late con una luz tibia en tu mano. {al} la mira sin pestañear: «Eso no es una piedra cualquiera. Apunta a algún lugar.» Volvés por el túnel.",
    ops:[
      {t:"Volver a la pizarra",si:"!escondida",ir:"sala:biblioteca"},
      {t:"Volver al faro",si:"escondida",ir:"luz"}
    ]
  },
  bruma:{habla:"bruma",animo:"enojo",
    arte:"brumaLlega",cap:"Capítulo 4 · Una visita de noche",
    txt:"El haz de luz barre el mar y los barcos giran hacia el puerto. Pero un bote sin luces atraca en las rocas y un hombre alto sube la escalera del faro. Lleva sombrero de capitán y un pañuelo rojo. «Buenas noches. Soy el Capitán Bruma. Vengo por la lente de Anselmo.» {al} se queda muy quieto.",
    ops:[
      {t:"Escuchar lo que tiene para decir",ir:"bruma_habla"},
      {t:"Cerrarle la puerta y esconder la lente",ir:"bruma_puerta"}
    ]
  },
  bruma_habla:{habla:"bruma",animo:"triste",
    arte:"brumaLlega",cap:"La historia de Bruma",
    pon:"bruma_amigo",nota:"Bruma busca su barco, el Gaviota Gris, hundido una noche sin luz.",
    txt:"Bruma se saca el sombrero. «Hace años mi barco, el Gaviota Gris, se hundió una noche en que este faro estaba apagado. Mi tripulación se salvó, pero el barco no. La lente de Anselmo junta tanta luz que podría mostrarme dónde quedó.» No parece un villano: parece alguien que perdió algo. Te invita a ver su camarote.",
    ops:[
      {t:"Subir a su bote a ver el camarote",ir:"sala:camarote"},
      {t:"Decirle que lo vas a pensar",ir:"luz"}
    ]
  },
  bruma_puerta:{habla:"aliado",animo:"miedo",
    arte:"puertaFaro",cap:"La puerta cerrada",
    pon:"escondida",nota:"Escondiste la lente. Bruma se fue a su bote, pero no se fue lejos.",
    txt:"Cerrás la puerta con llave y escondés la lente. Desde la ventana ves a Bruma bajar hasta su bote, mirar hacia arriba un rato largo y quedarse anclado en la oscuridad. «Va a volver», susurra {al}. ¿Qué hacés?",
    ops:[
      {t:"Bajar a la cueva del mar a pensar",si:"!perla",ir:"cueva_ent"},
      {t:"Esperarlo en las rocas con la cuerda",si:"diario&cuerda",ir:"f_captura"},
      {t:"Subir a la lámpara y descansar",ir:"luz"}
    ]
  },
  camarote_fin:{habla:"bruma",animo:"triste",
    arte:"camarote",cap:"La bitácora",
    nota:"Bitácora de Bruma: la última posición del Gaviota Gris está marcada con una cruz.",
    txt:"La bitácora cuenta todo: el temporal, la noche sin luz y una cruz dibujada en el mar. «Nunca quise robar la lente», dice Bruma. «Sólo quería volver a ver mi barco. ¿Me ayudás?» Volvés al faro con la bitácora bajo el brazo.",
    ops:[{t:"Volver al faro",ir:"luz"}]
  },
  senales_fin:{habla:"aliado",animo:"sorpresa",
    arte:"viaje",cap:"La señal tiene respuesta",
    nota:"Señal del faro vecino: MAREA. Después marca un rumbo en el mapa.",
    txt:"Las luces de la ventana se detienen y la palabra queda flotando en el aire: MAREA. Después, el faro vecino apunta su haz hacia un punto del mapa. «Alguien nos está llamando», dice {al}. Volvés a la sala principal con el rumbo anotado.",
    ops:[{t:"Volver a decidir",ir:"luz"}]
  },
  f_alianza:{arte:"alianza",cap:"Final 6 · El nuevo capitán",fin:6,
    txt:"Al amanecer, el faro apunta su luz al mar y la lente muestra, bajo el agua, la silueta del Gaviota Gris. Bruma llora sin vergüenza. Con la bitácora y tu ayuda, el barco vuelve a flotar. Desde ese día Bruma cuida las rutas del norte y te escribe cada semana: «Gracias por escuchar antes de cerrar la puerta»."},
  f_tesoro:{arte:"tesoro",cap:"Final 7 · La perla de la marea",fin:7,
    txt:"Seguís el rumbo del faro vecino con la perla brillando en el bote. En una isla sin nombre, la perla se enciende más fuerte y la arena se abre: hay un cofre con mapas, caracoles y una carta de Anselmo: «Lo más valioso del mar es que lo compartas». Volvés al puerto y repartís los mapas entre todos los pescadores."},
  f_otrofaro:{arte:"otroFaro",cap:"Final 8 · El faro gemelo",fin:8,
    txt:"El bote de Bruma te lleva hasta un faro idéntico al tuyo, escondido tras la niebla. En lo alto, un chico de tu edad te saluda con una linterna: «¡Por fin! Hace meses que mando señales». Es otro aprendiz, y hoy se arma el primer equipo de fareros y fareras de la costa."}
});

const morse={".":'<circle r="4.2"/>',"-":'<rect x="-9" y="-3.4" width="18" height="6.8" rx="3.4"/>'};
function morseSVG(codigo,x,y,paso=22,fill="#3a2410"){
  let cx=x,o="";
  for(const c of codigo){
    if(c===" "){cx+=paso*.6;continue}
    const ancho=c==="-"?18:8.4;
    o+=`<g transform="translate(${cx+ancho/2} ${y})" fill="${fill}">${morse[c]}</g>`;
    cx+=ancho+8;
  }
  return o;
}

Object.assign(salas,{
  cueva:{
    nombre:"La cueva del mar",luz:[322,296],luzColor:"#bfefff",tipo:"orden",faroAyuda:true,sig:"cueva_sal",pon:"perla",premio:["perla"],
    secuencia:["sol","luna","estrella","ola"],unidad:"Piedra",estado:"activada",
    errorSec:"Las piedras se apagaron: ése no es el orden. Volvé a empezar.",
    piezas:[{id:"sol",c:"#f0a830",e:"☀️",n:523},{id:"luna",c:"#cfd8ea",e:"🌙",n:659},{id:"estrella",c:"#ffe27a",e:"⭐",n:784},{id:"ola",c:"#3c8fe0",e:"🌊",n:1047}],
    victoria:"Las cuatro piedras se encienden una tras otra y el agua del fondo se abre: dentro de una concha aparece una perla que brilla como una luna chiquita.",
    ayudas:[
      "Las paredes de la cueva guardan pistas sobre el orden de las piedras. Tocá todo.",
      "El sol va primero y la ola va última. Te falta saber cuál sigue.",
      "La pista que falta está en la grieta: con un farol se alumbra el fondo; con una cuerda se baja."
    ],
    objetos:{
      sol:{nom:"Pared del sol",txt:"Una talla de sol con rayos en la pared izquierda. Debajo dice: «Al empezar el día, el sol abre el camino.»",nota:"Pared del sol: el sol va primero."},
      ola:{nom:"Pared de la ola",txt:"Una talla de olas en la pared derecha. Debajo dice: «Al final, siempre llega la ola.»",nota:"Pared de la ola: la ola va última."},
      grieta:{nom:"Grieta",flagLuz:"grieta",txt:"Una grieta oscura y profunda. Algo brilla allá abajo, pero no llegás a ver qué es. Hace falta alumbrar el fondo con un farol o bajar con una cuerda.",
        txtFarol:"Alumbrás el fondo de la grieta y ves una piedra grabada: «La luna va antes que la estrella.»",
        txtCuerda:"Atás la cuerda a una roca y bajás despacio. En el fondo hay una piedra grabada: «La luna va antes que la estrella.»",
        notaFarol:"Grieta: la luna va antes que la estrella.",usa:{item:"cuerda",fx:"bajarGrieta"}},
      charco:{nom:"Charco",txt:"Un charco de agua clara con pececitos de colores. No tiene nada que ver con el acertijo, pero es muy lindo."}
    },
    svg:`
<defs>
  <radialGradient id="c-fondo" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#1c4a68"/><stop offset="1" stop-color="#06101c"/></radialGradient>
  <linearGradient id="c-roca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a6a80"/><stop offset="1" stop-color="#232d3f"/></linearGradient>
  <linearGradient id="c-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7aa8" stop-opacity=".9"/><stop offset="1" stop-color="#0a2a4a"/></linearGradient>
  <radialGradient id="c-brillo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
  <radialGradient id="c-bio"><stop offset="0" stop-color="#7ff3ff" stop-opacity=".8"/><stop offset="1" stop-color="#7ff3ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="360" fill="url(#c-fondo)"/>
<path d="M0 0H640V60Q600 90 560 50Q520 110 470 70Q430 130 380 80Q340 140 300 90Q250 150 200 90Q150 150 100 80Q50 120 0 70Z" fill="url(#c-roca)"/>
<path d="M60 70L72 120L84 70Z M170 82L180 130L192 82Z M300 90L310 150L322 90Z M440 74L450 126L462 74Z M540 62L552 112L564 62Z" fill="#3a4658"/>
<path d="M0 70Q40 140 30 260L0 300Z M640 70Q600 130 616 260L640 300Z" fill="#1a2434"/>
<rect y="268" width="640" height="92" fill="url(#c-agua)"/>
<g stroke="#bfefff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"><path d="M60 290Q90 284 120 290"/><path d="M220 310Q260 302 300 310"/><path d="M400 292Q440 286 480 292"/><path d="M500 326Q540 320 580 326"/></g>
<circle cx="110" cy="300" r="26" fill="url(#c-bio)"/><circle cx="560" cy="304" r="30" fill="url(#c-bio)"/><circle cx="330" cy="330" r="22" fill="url(#c-bio)"/>
<g class="obj" data-id="sol" tabindex="0" role="button" aria-label="Pared del sol">
  <rect x="40" y="96" width="150" height="150" rx="10" fill="url(#c-roca)" stroke="#0c121c" stroke-width="3" filter="url(#sombra)"/>
  <circle cx="115" cy="170" r="24" fill="#e3a63a" stroke="#7a4f1b" stroke-width="3"/>
  <g stroke="#e3a63a" stroke-width="5" stroke-linecap="round"><path d="M115 128V114M115 212V226M73 170H59M157 170H171M85 140L75 130M145 200L155 210M145 140L155 130M85 200L75 210"/></g>
  <rect class="halo" x="32" y="88" width="166" height="166" rx="14"/>
</g>
<g class="obj" data-id="ola" tabindex="0" role="button" aria-label="Pared de la ola">
  <rect x="450" y="96" width="150" height="150" rx="10" fill="url(#c-roca)" stroke="#0c121c" stroke-width="3" filter="url(#sombra)"/>
  <g fill="none" stroke="#6fb2ff" stroke-width="5" stroke-linecap="round"><path d="M470 150q16 -22 32 0t32 0t32 0"/><path d="M470 180q16 -22 32 0t32 0t32 0"/><path d="M470 210q16 -22 32 0t32 0t32 0"/></g>
  <rect class="halo" x="442" y="88" width="166" height="166" rx="14"/>
</g>
<g class="obj" data-id="grieta" tabindex="0" role="button" aria-label="Grieta oscura">
  <path d="M296 262L316 252L326 272L340 266L334 292L352 312L322 338L306 314L314 296L292 284Z" fill="#02060c" stroke="#0c121c" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="322" cy="296" r="22" fill="url(#c-brillo)"/><circle cx="322" cy="296" r="4" fill="#fff4d2"/>
  <path class="halo" d="M286 262L316 244L326 262L346 256L342 290L362 314L322 350L298 318L304 296L282 288Z"/>
</g>
<g class="obj" data-id="charco" tabindex="0" role="button" aria-label="Charco con peces">
  <ellipse cx="520" cy="338" rx="58" ry="14" fill="#0a2a4a" stroke="#6fb2ff" stroke-width="2" opacity=".9"/>
  <path d="M500 338q10 -8 20 0q-10 8 -20 0z M538 334q9 -7 18 0q-9 7 -18 0z" fill="#ff9a6b"/>
  <ellipse class="halo" cx="520" cy="338" rx="68" ry="20"/>
</g>`
  },

  camarote:{
    nombre:"El camarote de Bruma",luz:[540,254],luzColor:"#ffcf7a",tipo:"codigo",clave:"5372",sig:"camarote_fin",pon:"bitacora",premio:["bitacora"],
    victoria:"¡Clic! El baúl se abre y adentro hay una bitácora vieja con una cruz dibujada en el mar.",
    ayudas:[
      "Cada objeto del camarote esconde un número. Tocá todo.",
      "Los números son 5, 3, 7 y 2, pero no están en ese orden.",
      "El baúl dice el orden: luz, vista, rumbo y defensa. O sea: candelabro, catalejo, mapa y cañones."
    ],
    objetos:{
      candelabro:{nom:"Candelabro",txt:"Un candelabro de bronce con 5 velas.",nota:"Candelabro: 5 velas."},
      catalejo:{nom:"Catalejo",txt:"Un catalejo extendido en 3 tramos, apoyado en la pared.",nota:"Catalejo: 3 tramos."},
      mapa:{nom:"Mapa",txt:"Un mapa del mar con islas marcadas. Contás 7 islas.",nota:"Mapa: 7 islas."},
      canones:{nom:"Cañones",txt:"Por la ventana asoman 2 cañones de adorno, ya oxidados.",nota:"Cañones: 2."},
      baul:{nom:"Baúl",txt:"Un baúl con candado de cuatro números. En la tapa hay una nota: «Mi suerte se cuenta como se hace guardia: luz, vista, rumbo y defensa.»",nota:"Baúl: el orden es candelabro, catalejo, mapa, cañones."}
    },
    svg:`
<defs>
  <linearGradient id="b-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a1c"/><stop offset="1" stop-color="#241209"/></linearGradient>
  <linearGradient id="b-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1c3a"/><stop offset="1" stop-color="#1e4f7a"/></linearGradient>
  <linearGradient id="b-papel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1dfae"/><stop offset="1" stop-color="#cdb078"/></linearGradient>
  <radialGradient id="b-luz"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".7"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
  <clipPath id="b-ojo"><circle cx="320" cy="116" r="54"/></clipPath>
</defs>
<rect width="640" height="360" fill="url(#b-pared)"/>
<g stroke="#120805" stroke-width="3" opacity=".7"><path d="M0 60H640M0 120H640M0 180H640M0 240H640M0 296H640"/></g>
<rect y="296" width="640" height="64" fill="url(#g-madera-osc)"/><rect y="292" width="640" height="6" fill="#7a5638"/>
<circle cx="320" cy="124" r="68" fill="#000" opacity=".4" filter="url(#suave)"/>
<circle cx="320" cy="116" r="62" fill="url(#g-bronce)"/><circle cx="320" cy="116" r="54" fill="#2a1a0a"/>
<g clip-path="url(#b-ojo)"><rect x="266" y="62" width="108" height="108" fill="url(#b-mar)"/>
  <circle cx="350" cy="96" r="30" fill="url(#g-calido)"/><circle cx="350" cy="96" r="9" fill="#fff6d8"/>
  <path d="M266 130Q292 122 320 130T374 130V170H266Z" fill="#0d3556"/><path d="M266 148Q294 140 322 148T374 148V170H266Z" fill="#082642"/>
  <circle cx="320" cy="116" r="54" fill="url(#g-vidrio)"/></g>
<g class="obj" data-id="canones" tabindex="0" role="button" aria-label="Cañones">
  <g fill="#232a36" stroke="#0a0e16" stroke-width="2"><rect x="240" y="176" width="56" height="20" rx="8"/><rect x="344" y="176" width="56" height="20" rx="8"/><circle cx="296" cy="186" r="9"/><circle cx="344" cy="186" r="9"/></g>
  <g fill="#0a0e16"><circle cx="246" cy="186" r="5"/><circle cx="394" cy="186" r="5"/></g>
  <rect class="halo" x="232" y="168" width="176" height="36" rx="10"/>
</g>
<g class="obj" data-id="mapa" tabindex="0" role="button" aria-label="Mapa del mar">
  <rect x="40" y="76" width="150" height="110" rx="4" fill="url(#b-papel)" stroke="#6f4616" stroke-width="3" filter="url(#sombra)"/>
  <g fill="#7a4f1b" opacity=".85"><circle cx="70" cy="110" r="6"/><circle cx="104" cy="96" r="5"/><circle cx="142" cy="116" r="7"/><circle cx="168" cy="98" r="4"/><circle cx="88" cy="150" r="6"/><circle cx="126" cy="162" r="5"/><circle cx="164" cy="152" r="6"/></g>
  <g stroke="#c63a2b" stroke-width="3" stroke-linecap="round"><path d="M66 106l8 8M74 106l-8 8M100 92l8 8M108 92l-8 8"/></g>
  <path d="M52 134q12 -8 24 0t24 0" fill="none" stroke="#4a8ab5" stroke-width="2" opacity=".7"/>
  <rect class="halo" x="32" y="68" width="166" height="126" rx="8"/>
</g>
<g class="obj" data-id="catalejo" tabindex="0" role="button" aria-label="Catalejo">
  <g transform="rotate(-18 520 150)"><rect x="440" y="140" width="64" height="22" rx="5" fill="url(#g-bronce)" stroke="#6f4616" stroke-width="2"/><rect x="496" y="144" width="52" height="14" rx="4" fill="url(#g-bronce)" stroke="#6f4616" stroke-width="2"/><rect x="540" y="147" width="44" height="8" rx="3" fill="url(#g-bronce)" stroke="#6f4616" stroke-width="2"/><circle cx="440" cy="151" r="12" fill="#14243a" stroke="#6f4616" stroke-width="3"/></g>
  <rect class="halo" x="424" y="96" width="176" height="110" rx="12"/>
</g>
<g class="obj" data-id="candelabro" tabindex="0" role="button" aria-label="Candelabro">
  <circle cx="540" cy="254" r="70" fill="url(#b-luz)"/>
  <rect x="518" y="262" width="44" height="30" rx="4" fill="url(#g-bronce)"/><rect x="536" y="240" width="8" height="26" fill="url(#g-bronce)"/>
  <path d="M498 240Q540 270 582 240" fill="none" stroke="#c8913a" stroke-width="6" stroke-linecap="round"/>
  <g fill="#fff0d0"><rect x="494" y="214" width="8" height="26"/><rect x="516" y="206" width="8" height="34"/><rect x="536" y="200" width="8" height="40"/><rect x="556" y="206" width="8" height="34"/><rect x="578" y="214" width="8" height="26"/></g>
  <g fill="#ffcf5a" class="llama"><circle cx="498" cy="208" r="4.5"/><circle cx="520" cy="200" r="4.5"/><circle cx="540" cy="194" r="4.5"/><circle cx="560" cy="200" r="4.5"/><circle cx="582" cy="208" r="4.5"/></g>
  <rect class="halo" x="484" y="186" width="116" height="110" rx="10"/>
</g>
<g class="obj" data-id="baul" tabindex="0" role="button" aria-label="Baúl con candado">
  <rect x="190" y="262" width="150" height="46" rx="4" fill="url(#g-madera)" stroke="#2a190e" stroke-width="3" filter="url(#sombra)"/>
  <path d="M190 264Q190 230 265 230Q340 230 340 264Z" fill="url(#g-madera)" stroke="#2a190e" stroke-width="3"/>
  <rect x="208" y="234" width="12" height="74" fill="url(#g-bronce)"/><rect x="310" y="234" width="12" height="74" fill="url(#g-bronce)"/><rect x="190" y="258" width="150" height="8" fill="url(#g-bronce)"/>
  <rect x="248" y="246" width="34" height="30" rx="5" fill="url(#g-bronce)" stroke="#6f4616" stroke-width="2"/><circle cx="265" cy="260" r="3" fill="#3a230c"/>
  <rect class="halo" x="182" y="222" width="166" height="94" rx="8"/>
</g>`
  },

  senales:{
    nombre:"La sala de señales",luz:[519,265],luzColor:"#ffe27a",tipo:"palabra",clave:"MAREA",sig:"senales_fin",pon:"rumbo",
    victoria:"Las luces de la ventana se detienen. La palabra era MAREA, y debajo el faro vecino marca un rumbo en el mapa.",
    ayudas:[
      "Cada grupo de rayas y puntos del libro es una letra.",
      "Buscá cada grupo en la tabla de la pared. El primero, dos rayas, es la M.",
      "La palabra empieza con M y termina con A: es algo que sube y baja en el mar."
    ],
    objetos:{
      ventana:{nom:"Ventana",txt:"Por la ventana ves un faro lejano que repite siempre la misma señal de luces largas y cortas. Alguien quiere decirte algo."},
      libro:{nom:"Libro de señales",txt:"El libro está abierto en la señal que llega desde el faro vecino: -- .- .-. . .-  Cada grupo es una letra. La raya es una luz larga y el punto es una luz corta.",nota:"Libro de señales: -- .- .-. . .-"},
      tabla:{nom:"Tabla de códigos",txt:"Una tabla de códigos colgada en la pared: A .-   E .   M --   N -.   O ---   R .-.   S ...   T -",nota:"Tabla: A .-, E ., M --, N -., O ---, R .-., S ..., T -"},
      linterna:{nom:"Linterna",txt:"Una linterna con persiana para mandar señales a los barcos. Hoy no hace falta usarla."}
    },
    svg:`
<defs>
  <linearGradient id="s-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20324e"/><stop offset="1" stop-color="#0d1626"/></linearGradient>
  <linearGradient id="s-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030816"/><stop offset="1" stop-color="#17386a"/></linearGradient>
  <linearGradient id="s-papel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ebc2"/><stop offset="1" stop-color="#d6c088"/></linearGradient>
  <radialGradient id="s-halo"><stop offset="0" stop-color="#9ff0ff" stop-opacity=".95"/><stop offset="1" stop-color="#9ff0ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="360" fill="url(#s-pared)"/>
<g stroke="#08101d" stroke-width="2" opacity=".5"><path d="M0 60H640M0 120H640M0 180H640M0 240H640"/></g>
<rect y="296" width="640" height="64" fill="url(#g-madera-osc)"/><rect y="292" width="640" height="6" fill="#4a5d77"/>
<g class="obj" data-id="ventana" tabindex="0" role="button" aria-label="Ventana con luz lejana">
  <path d="M60 292V120Q60 52 130 52Q200 52 200 120V292Z" fill="url(#s-cielo)"/>
  <g fill="#fff"><circle cx="90" cy="90" r="1.4"/><circle cx="170" cy="100" r="1"/><circle cx="110" cy="150" r="1.2"/><circle cx="182" cy="170" r="1"/></g>
  <path d="M64 264Q96 252 130 264T196 264V292H64Z" fill="#0b2f56"/>
  <circle class="senal" cx="150" cy="210" r="20" fill="url(#s-halo)"/><circle class="senal" cx="150" cy="210" r="4" fill="#effdff"/>
  <path d="M130 52V292M60 170H200" stroke="#4a5d77" stroke-width="4"/>
  <path d="M60 292V120Q60 52 130 52Q200 52 200 120V292Z" fill="none" stroke="#5a6c86" stroke-width="12"/>
  <path d="M68 292V122Q68 62 130 62Q192 62 192 122V292Z" fill="url(#g-vidrio)" opacity=".5"/>
  <path class="halo" d="M52 296V120Q52 44 130 44Q208 44 208 120V296Z"/>
</g>
<g class="obj" data-id="tabla" tabindex="0" role="button" aria-label="Tabla de códigos">
  <rect x="240" y="60" width="170" height="170" rx="6" fill="url(#s-papel)" stroke="#6f4616" stroke-width="3" filter="url(#sombra)"/>
  <g fill="#3a2410" font-family="Special Elite,monospace" font-size="13" font-weight="700"><text x="254" y="86">A</text><text x="254" y="108">E</text><text x="254" y="130">M</text><text x="254" y="152">N</text><text x="254" y="174">O</text><text x="254" y="196">R</text><text x="254" y="218">S</text></g>
  ${morseSVG(".-",276,82,22)}${morseSVG(".",276,104,22)}${morseSVG("--",276,126,22)}${morseSVG("-.",276,148,22)}${morseSVG("---",276,170,22)}${morseSVG(".-.",276,192,22)}${morseSVG("...",276,214,22)}
  <rect class="halo" x="232" y="52" width="186" height="186" rx="10"/>
</g>
<g class="obj" data-id="libro" tabindex="0" role="button" aria-label="Libro de señales">
  <path d="M260 300L330 286L400 300V328L330 314L260 328Z" fill="#6e3a2a" stroke="#2a190e" stroke-width="2"/>
  <path d="M264 296Q297 280 330 290Q363 280 396 296V318Q363 306 330 316Q297 306 264 318Z" fill="url(#s-papel)"/>
  <g transform="translate(270 296) scale(.55)">${morseSVG("-- .- .-.",0,0,18)}</g><g transform="translate(270 308) scale(.55)">${morseSVG(". .-",0,0,18)}</g>
  <path class="halo" d="M252 300L330 280L408 300V334L330 318L252 334Z"/>
</g>
<g class="obj" data-id="linterna" tabindex="0" role="button" aria-label="Linterna de señales">
  <rect x="474" y="238" width="90" height="54" rx="6" fill="#2d3a50" stroke="#0a111c" stroke-width="3" filter="url(#sombra)"/>
  <circle cx="519" cy="265" r="20" fill="#ffe27a" stroke="#8a6a1a" stroke-width="3"/><circle cx="519" cy="265" r="12" fill="#fff6c8"/>
  <path d="M474 250H564M474 280H564" stroke="#0a111c" stroke-width="3"/>
  <rect class="halo" x="466" y="230" width="106" height="70" rx="10"/>
</g>`
  }
});
