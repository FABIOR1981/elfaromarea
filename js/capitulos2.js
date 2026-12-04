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
      {t:"Volver al faro y subir con la lente",si:"escondida",ir:"desarmado"}
    ]
  },
  bruma:{habla:"bruma",animo:"enojo",
    arte:"brumaLlega",cap:"Capítulo 3 · Una visita de noche",
    nota:"Anselmo dejó un papel junto a la lente: «No me busques todavía. Primero la luz.»",
    txt:"La lente brilla en tus manos. Debajo hay un papel con la letra de Anselmo: «No me busques todavía. Primero la luz.» Antes de que llegues a la torre, un bote sin luces atraca en las rocas y un hombre alto sube la escalera del faro. Lleva sombrero de capitán y un pañuelo rojo. «Buenas noches. Soy el Capitán Bruma. Vengo por la lente de Anselmo.» {al} no mueve ni un músculo.",
    ops:[
      {t:"Escuchar lo que tiene para decir",ir:"bruma_habla"},
      {t:"Cerrarle la puerta y esconder la lente",ir:"bruma_puerta"}
    ]
  },
  bruma_habla:{habla:"bruma",animo:"triste",
    arte:"brumaLlega",cap:"La historia de Bruma",
    pon:"bruma_amigo",nota:"Bruma busca su barco, el Gaviota Gris. Anselmo lo vio llegar, creyó que venía a robar la lente y se escondió.",
    txt:"Bruma se saca el sombrero. «Hace años mi barco, el Gaviota Gris, se hundió una noche en que este faro estaba apagado. La lente de Anselmo junta tanta luz que podría mostrarme dónde quedó. Hace tres noches vine a pedírsela, pero me vio llegar, creyó que venía a robarla y se escondió.» No parece un villano: parece alguien que perdió algo. Te invita a ver su camarote.",
    ops:[
      {t:"Subir a su bote a ver el camarote",ir:"sala:camarote"},
      {t:"Decirle que primero vas a encender el faro",ir:"desarmado"}
    ]
  },
  bruma_puerta:{habla:"aliado",animo:"miedo",
    arte:"puertaFaro",cap:"La puerta cerrada",
    pon:"escondida",nota:"Bruma le grita a Anselmo como si supiera que está cerca.",
    txt:"Cerrás la puerta con llave y escondés la lente. Bruma baja hasta su bote y grita hacia las rocas: «¡Anselmo! ¡Sé que me estás escuchando!» Después se queda anclado en la oscuridad. «Va a volver», susurra {al}. ¿Qué hacés?",
    ops:[
      {t:"Bajar a la cueva del mar a pensar",si:"!perla",ir:"cueva_ent"},
      {t:"Esperarlo en las rocas con la cuerda",si:"diario&cuerda",ir:"f_captura"},
      {t:"Esperar a que se aleje y subir con la lente",ir:"desarmado"}
    ]
  },
  camarote_fin:{habla:"bruma",animo:"triste",
    arte:"camarote",cap:"La bitácora",
    nota:"Bitácora de Bruma: la última posición del Gaviota Gris está marcada con una cruz.",
    txt:"La bitácora cuenta todo: el temporal, la noche sin luz y una cruz dibujada en el mar. «Nunca quise robar la lente», dice Bruma. «Sólo quería volver a ver mi barco. ¿Me ayudás?» Volvés al faro con la bitácora bajo el brazo: antes que nada, hay que encender la luz.",
    ops:[{t:"Volver al faro",ir:"desarmado"}]
  },
  senales_fin:{habla:"aliado",animo:"sorpresa",
    arte:"viaje",cap:"La señal tiene respuesta",
    nota:"Señal del faro vecino: MAREA. Después marca un rumbo en el mapa.",
    txt:"Las luces de la ventana se detienen y la palabra queda flotando en el aire: MAREA. Después, el faro vecino apunta su haz hacia un punto del mapa. «Alguien nos está llamando», dice {al}. Volvés a la sala principal con el rumbo anotado.",
    ops:[{t:"Volver a decidir",ir:"luz"}]
  },
  f_alianza:{arte:"alianza",cap:"Final 6 · El nuevo capitán",fin:6,
    txt:"Al amanecer, la lente muestra bajo el agua la silueta del Gaviota Gris. Anselmo sale de su escondite y le pide perdón a Bruma por haberlo creído un ladrón. Entre los tres hacen que el barco vuelva a flotar. Desde ese día Bruma cuida las rutas del norte y te escribe: «Gracias por escuchar antes de cerrar la puerta»."},
  f_tesoro:{arte:"tesoro",cap:"Final 7 · La perla de la marea",fin:7,
    txt:"En una isla sin nombre, la perla se enciende más fuerte y la arena se abre: hay un cofre con mapas y caracoles. Sentado al lado está Anselmo: «Me vine a cuidar esto hasta que llegara alguien capaz de seguir la luz. Lo más valioso del mar es compartirlo.» Vuelven y reparten los mapas entre los pescadores."},
  f_otrofaro:{arte:"otroFaro",cap:"Final 8 · El faro gemelo",fin:8,
    txt:"El bote de Bruma te lleva hasta un faro idéntico al tuyo, escondido tras la niebla. En la puerta está Anselmo, que remó hasta ahí para pedir ayuda, junto a un chico de tu edad con una linterna: «¡Por fin! Hace días que mandamos señales». Hoy nace el primer equipo del faro de toda la costa."}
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
    meta:"Encendé las piedras en orden",
    nombre:"La cueva del mar",luz:[322,296],luzColor:"#bfefff",tipo:"orden",faroAyuda:true,sig:"cueva_sal",pon:"perla",premio:["perla"],
    secuencia:["sol","luna","estrella","concha","ola"],unidad:"Piedra",estado:"activada",
    errorSec:"Las piedras se apagaron: ése no es el orden. Volvé a empezar.",
    piezas:[{id:"sol",c:"#f0a830",e:"☀️",n:523},{id:"luna",c:"#cfd8ea",e:"🌙",n:659},{id:"estrella",c:"#ffe27a",e:"⭐",n:784},{id:"concha",c:"#f4b6c2",e:"🐚",n:880},{id:"ola",c:"#3c8fe0",e:"🌊",n:1047}],
    victoria:"Las cinco piedras se encienden una tras otra y el agua del fondo se abre: dentro de una concha aparece una perla que brilla como una luna chiquita.",
    ayudas:[
      "Hay cuatro pistas en la cueva y ninguna dice todo el orden. Tocá todo, hasta lo que parece decoración.",
      "El sol va primero y la ola va última. La luna va antes que la estrella. Falta ubicar la concha.",
      "La pista de la concha está en el charco. La de la luna y la estrella, en la grieta: se alumbra con un farol o se baja con una cuerda."
    ],
    objetos:{
      sol:{nom:"Pared del sol",txt:"Una talla de sol con rayos en la pared izquierda. Debajo dice: «Antes de que nadie despierte, el sol ya abrió el camino.»",nota:"Pared del sol: el sol va primero."},
      ola:{nom:"Pared de la ola",txt:"Una talla de olas en la pared derecha. Debajo dice: «Al final, siempre llega la ola.»",nota:"Pared de la ola: la ola va última."},
      grieta:{nom:"Grieta",flagLuz:"grieta",txt:"Una grieta oscura y profunda. Algo brilla allá abajo, pero no llegás a ver qué es. Hace falta alumbrar el fondo con un farol o bajar con una cuerda.",
        txtFarol:"Alumbrás el fondo de la grieta y ves una piedra grabada: «La luna va antes que la estrella.»",
        txtCuerda:"Atás la cuerda a una roca y bajás despacio. En el fondo hay una piedra grabada: «La luna va antes que la estrella.»",
        notaFarol:"Grieta: la luna va antes que la estrella.",usa:{item:"cuerda",fx:"bajarGrieta"}},
      charco:{nom:"Charco",txt:"Los pececitos nadan en fila y se detienen frente a una concha vacía. En el borde hay una marca: «La concha duerme justo después de la estrella.»",nota:"Charco: la concha va justo después de la estrella."}
    },
    svg:`
<defs>
  <radialGradient id="c-fondo" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="#255b7c"/><stop offset=".6" stop-color="#0d2236"/><stop offset="1" stop-color="#040a14"/></radialGradient>
  <linearGradient id="c-roca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a8aa0"/><stop offset="1" stop-color="#2c374a"/></linearGradient>
  <linearGradient id="c-roca-osc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3446"/><stop offset="1" stop-color="#121a28"/></linearGradient>
  <linearGradient id="c-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f86b4" stop-opacity=".95"/><stop offset=".5" stop-color="#14527a"/><stop offset="1" stop-color="#071c34"/></linearGradient>
  <linearGradient id="c-rayo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff3ff" stop-opacity=".34"/><stop offset="1" stop-color="#dff3ff" stop-opacity="0"/></linearGradient>
  <linearGradient id="c-cristal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8ffff"/><stop offset=".45" stop-color="#6fe3f2"/><stop offset="1" stop-color="#1b7fa8"/></linearGradient>
  <radialGradient id="c-brillo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
  <radialGradient id="c-bio"><stop offset="0" stop-color="#7ff3ff" stop-opacity=".8"/><stop offset="1" stop-color="#7ff3ff" stop-opacity="0"/></radialGradient>
  <filter id="c-rugoso" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".035 .07" numOctaves="4" seed="7" result="r"/>
    <feDiffuseLighting in="r" surfaceScale="3" diffuseConstant="1.15" lighting-color="#fff" result="d"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting>
    <feComposite in="d" in2="SourceAlpha" operator="in" result="d2"/>
    <feBlend in="SourceGraphic" in2="d2" mode="multiply"/>
  </filter>
</defs>
<rect width="640" height="360" fill="url(#c-fondo)"/>
<path d="M0 90Q90 60 170 110T330 80T500 105T640 70V300H0Z" fill="#0f2033" opacity=".9"/>
<path d="M250 0H400L470 300H180Z" fill="url(#c-rayo)" style="mix-blend-mode:screen"/>
<path d="M290 0H360L420 300H230Z" fill="url(#c-rayo)" opacity=".7" style="mix-blend-mode:screen"/>
<g fill="#eaf6ff" opacity=".6"><circle cx="300" cy="120" r="1.4"/><circle cx="352" cy="160" r="1.1"/><circle cx="322" cy="205" r="1.3"/><circle cx="276" cy="238" r="1"/><circle cx="380" cy="228" r="1.2"/></g>
<path d="M0 0H640V58Q604 92 566 52Q526 112 474 72Q434 132 384 82Q344 142 304 92Q254 152 204 92Q154 152 104 82Q54 122 0 72Z" fill="url(#c-roca-osc)" filter="url(#c-rugoso)"/>
<ellipse cx="325" cy="4" rx="84" ry="24" fill="#dff3ff" opacity=".8" filter="url(#suave)"/>
<g fill="#3b485d" stroke="#1a2230" stroke-width="1.2" stroke-linejoin="round">
  <path d="M52 76L66 148L82 76Z"/><path d="M162 90L176 158L192 90Z"/><path d="M296 96L310 176L326 96Z"/><path d="M432 80L446 150L462 80Z"/><path d="M536 66L548 124L562 66Z"/><path d="M110 82L120 118L130 82Z"/><path d="M486 84L494 112L502 84Z"/>
</g>
<g stroke="#9fb4cc" stroke-width="1.2" opacity=".5" stroke-linecap="round" fill="none"><path d="M64 80L66 140"/><path d="M174 94L176 150"/><path d="M308 100L310 168"/><path d="M444 84L446 142"/><path d="M546 70L548 118"/></g>
<g fill="#7fe8ff" opacity=".75"><circle cx="66" cy="150" r="1.6"/><circle cx="176" cy="160" r="1.6"/><circle cx="310" cy="178" r="1.6"/></g>
<path d="M0 70Q44 140 30 262L0 304Z" fill="#162030" filter="url(#c-rugoso)"/>
<path d="M640 70Q596 130 614 262L640 304Z" fill="#162030" filter="url(#c-rugoso)"/>
<rect y="268" width="640" height="92" fill="url(#c-agua)"/>
<path d="M200 268H440L400 360H240Z" fill="#dff3ff" opacity=".16" style="mix-blend-mode:screen"/>
<g stroke="#bfefff" stroke-width="2" fill="none" opacity=".4" stroke-linecap="round"><path d="M60 290Q90 284 120 290"/><path d="M220 310Q260 302 300 310"/><path d="M400 292Q440 286 480 292"/><path d="M500 326Q540 320 580 326"/><path d="M150 330Q190 324 230 330"/></g>
<g stroke="#e6fbff" stroke-width="1" fill="none" opacity=".28"><path d="M80 300q10 -6 20 0t20 0"/><path d="M360 318q12 -6 24 0t24 0"/><path d="M270 286q10 -5 20 0t20 0"/></g>
<circle cx="110" cy="300" r="26" fill="url(#c-bio)"/><circle cx="560" cy="304" r="30" fill="url(#c-bio)"/><circle cx="330" cy="330" r="22" fill="url(#c-bio)"/>
<g aria-hidden="true">
  <g transform="translate(34 288)"><circle r="30" fill="url(#c-bio)"/><path d="M-10 0L-6 -30L0 -34L5 -26L9 0Z" fill="url(#c-cristal)" stroke="#0f4a66" stroke-width="1"/><path d="M-22 2L-18 -16L-13 -20L-9 -10L-8 2Z" fill="url(#c-cristal)" stroke="#0f4a66" stroke-width="1"/><path d="M8 2L13 -12L19 -14L22 2Z" fill="url(#c-cristal)" stroke="#0f4a66" stroke-width="1"/><path d="M-6 -4L-4 -26" stroke="#fff" stroke-width="1.5" opacity=".8" stroke-linecap="round"/></g>
  <g transform="translate(606 290)"><circle r="30" fill="url(#c-bio)"/><path d="M-9 0L-5 -26L1 -30L6 -22L9 0Z" fill="url(#c-cristal)" stroke="#0f4a66" stroke-width="1"/><path d="M-20 2L-16 -14L-11 -17L-7 -8L-6 2Z" fill="url(#c-cristal)" stroke="#0f4a66" stroke-width="1"/><path d="M9 2L13 -10L18 -12L21 2Z" fill="url(#c-cristal)" stroke="#0f4a66" stroke-width="1"/><path d="M-5 -4L-3 -22" stroke="#fff" stroke-width="1.5" opacity=".8" stroke-linecap="round"/></g>
</g>
<g fill="#0a1220" filter="url(#c-rugoso)"><path d="M120 360L140 322L152 340L168 312L184 360Z"/><path d="M458 360L474 326L490 344L506 318L526 360Z"/></g>
<g class="obj" data-id="sol" tabindex="0" role="button" aria-label="Pared del sol">
  <g filter="url(#sombra)"><path d="M48 96H182L190 108V238L180 246H50L40 236V106Z" fill="url(#c-roca)" filter="url(#c-rugoso)"/></g>
  <path d="M48 96H182L190 108V238L180 246H50L40 236V106Z" fill="none" stroke="#0c121c" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52 104H180M52 104V236" stroke="#c6d4e6" stroke-width="1.5" opacity=".45" fill="none"/><path d="M182 108V238H52" stroke="#05080e" stroke-width="2" opacity=".55" fill="none"/>
  <g fill="#4f7a3a" opacity=".7"><path d="M42 232Q52 226 60 236Q50 246 42 242Z"/><path d="M168 98Q180 96 186 104L176 108Z"/></g>
  <circle cx="116" cy="172" r="26" fill="#6b4a14" opacity=".55"/><circle cx="115" cy="170" r="24" fill="#e3a63a" stroke="#7a4f1b" stroke-width="3"/><circle cx="108" cy="162" r="8" fill="#fff0b8" opacity=".35"/>
  <g stroke="#6b4a14" stroke-width="6" stroke-linecap="round" opacity=".55" transform="translate(1.5 2)"><path d="M115 128V114M115 212V226M73 170H59M157 170H171M85 140L75 130M145 200L155 210M145 140L155 130M85 200L75 210"/></g>
  <g stroke="#e3a63a" stroke-width="5" stroke-linecap="round"><path d="M115 128V114M115 212V226M73 170H59M157 170H171M85 140L75 130M145 200L155 210M145 140L155 130M85 200L75 210"/></g>
  <rect class="halo" x="32" y="88" width="166" height="166" rx="14"/>
</g>
<g class="obj" data-id="ola" tabindex="0" role="button" aria-label="Pared de la ola">
  <g filter="url(#sombra)"><path d="M458 96H592L600 108V238L590 246H460L450 236V106Z" fill="url(#c-roca)" filter="url(#c-rugoso)"/></g>
  <path d="M458 96H592L600 108V238L590 246H460L450 236V106Z" fill="none" stroke="#0c121c" stroke-width="3" stroke-linejoin="round"/>
  <path d="M462 104H590M462 104V236" stroke="#c6d4e6" stroke-width="1.5" opacity=".45" fill="none"/><path d="M592 108V238H462" stroke="#05080e" stroke-width="2" opacity=".55" fill="none"/>
  <g fill="#4f7a3a" opacity=".7"><path d="M452 232Q462 226 470 236Q460 246 452 242Z"/><path d="M578 98Q590 96 596 104L586 108Z"/></g>
  <g fill="none" stroke="#06101c" stroke-width="7" stroke-linecap="round" opacity=".5" transform="translate(1.5 2)"><path d="M470 150q16 -22 32 0t32 0t32 0"/><path d="M470 180q16 -22 32 0t32 0t32 0"/><path d="M470 210q16 -22 32 0t32 0t32 0"/></g>
  <g fill="none" stroke="#6fb2ff" stroke-width="5" stroke-linecap="round"><path d="M470 150q16 -22 32 0t32 0t32 0"/><path d="M470 180q16 -22 32 0t32 0t32 0"/><path d="M470 210q16 -22 32 0t32 0t32 0"/></g>
  <rect class="halo" x="442" y="88" width="166" height="166" rx="14"/>
</g>
<g class="obj" data-id="grieta" tabindex="0" role="button" aria-label="Grieta oscura">
  <path d="M296 262L316 252L326 272L340 266L334 292L352 312L322 338L306 314L314 296L292 284Z" fill="#02060c" stroke="#0c121c" stroke-width="3" stroke-linejoin="round"/>
  <path d="M296 262L316 252L326 272" stroke="#9fb4cc" stroke-width="1.4" fill="none" opacity=".55" stroke-linecap="round"/>
  <circle cx="322" cy="296" r="22" fill="url(#c-brillo)"/><circle cx="322" cy="296" r="4" fill="#fff4d2"/>
  <path class="halo" d="M286 262L316 244L326 262L346 256L342 290L362 314L322 350L298 318L304 296L282 288Z"/>
</g>
<g class="obj" data-id="charco" tabindex="0" role="button" aria-label="Charco con peces">
  <ellipse cx="520" cy="340" rx="62" ry="16" fill="#1a2434" filter="url(#c-rugoso)"/>
  <ellipse cx="520" cy="338" rx="56" ry="13" fill="#0c3a5c" stroke="#8fc8ee" stroke-width="1.6"/>
  <ellipse cx="506" cy="334" rx="22" ry="4" fill="#fff" opacity=".18"/>
  <g transform="translate(504 340)"><path d="M-10 0Q-4 -6 4 -3Q10 0 4 3Q-4 6 -10 0Z" fill="#ff8a4a"/><path d="M-10 0L-17 -5L-16 5Z" fill="#ff6a2a"/><path d="M-3 -4Q0 -8 4 -4" fill="#ffb27a"/><circle cx="2" cy="-1" r="1" fill="#1a1a1a"/></g>
  <g transform="translate(540 336) rotate(10)"><path d="M-9 0Q-3 -5 4 -3Q9 0 4 3Q-3 5 -9 0Z" fill="#ffd27a"/><path d="M-9 0L-15 -4L-14 4Z" fill="#f0a830"/><circle cx="2" cy="-1" r="1" fill="#1a1a1a"/></g>
  <g fill="none" stroke="#bfefff" stroke-width="1" opacity=".5"><ellipse cx="520" cy="338" rx="34" ry="7"/><ellipse cx="520" cy="338" rx="46" ry="10"/></g>
  <ellipse class="halo" cx="520" cy="338" rx="68" ry="20"/>
</g>`
  },

  camarote:{
    meta:"Abrí el baúl de Bruma",
    nombre:"El camarote de Bruma",luz:[540,254],luzColor:"#ffcf7a",tipo:"orden",sig:"camarote_fin",pon:"bitacora",premio:["bitacora"],
    intro:"El baúl no tiene números: tiene un timón que gira hacia N, S, E u O. Investigá el camarote y marcá la travesía.",
    secuencia:["este","norte","este","sur"],unidad:"Tramo",estado:"marcado",
    errorSec:"El timón vuelve a su lugar: así no fue la travesía. Empezá de nuevo.",
    piezas:[{id:"norte",c:"#f3e3b4",e:"N",n:523},{id:"sur",c:"#f3e3b4",e:"S",n:587},{id:"este",c:"#f3e3b4",e:"E",n:659},{id:"oeste",c:"#f3e3b4",e:"O",n:784}],
    victoria:"¡Clac! El timón traba en su lugar, el baúl se abre y adentro hay una bitácora vieja con una cruz dibujada en el mar.",
    ayudas:[
      "Cada objeto cuenta un tramo del viaje. Fijate cuál fue primero, cuál último y cuáles van en el medio.",
      "El sol nace en el Este. La estrella polar marca el Norte: darle la espalda es ir al Sur.",
      "Son cuatro tramos: empieza al Este, sigue al Norte, vuelve al Este y termina al Sur."
    ],
    objetos:{
      mapa:{nom:"Mapa",txt:"Un mapa con una línea marcada desde el puerto. Al lado, a tinta: «Zarpamos rumbo a donde nace el sol.»",nota:"Mapa: primero, rumbo a donde nace el sol."},
      canones:{nom:"Cañones",txt:"Entre los cañones hay un papel enrollado: «Apenas salimos, pusimos proa a la estrella polar.»",nota:"Cañones: el segundo tramo, hacia la estrella polar."},
      candelabro:{nom:"Candelabro",txt:"Grabado en la base: «Antes del último tramo volvimos a buscar el amanecer.»",nota:"Candelabro: el tercer tramo, otra vez hacia el amanecer."},
      catalejo:{nom:"Catalejo",txt:"Rayado en el bronce: «Al final le dimos la espalda a la estrella polar.»",nota:"Catalejo: al final, de espaldas a la estrella polar."},
      baul:{nom:"Baúl",txt:"Un baúl con un timón en la tapa y una nota: «Se abre repitiendo la última travesía del Gaviota Gris, tramo por tramo.»",nota:"Baúl: repetir la travesía, tramo por tramo."}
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
    meta:"Descifrá la señal del faro vecino",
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
  <linearGradient id="s-cortina" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a1f2c"/><stop offset=".5" stop-color="#8e3347"/><stop offset="1" stop-color="#4a1824"/></linearGradient>
  <radialGradient id="c-halo-luna"><stop offset="0" stop-color="#fff4d2" stop-opacity=".7"/><stop offset="1" stop-color="#fff4d2" stop-opacity="0"/></radialGradient>
  <filter id="s-madera" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".006 .22" numOctaves="3" seed="3" result="r"/>
    <feDiffuseLighting in="r" surfaceScale="1.8" diffuseConstant="1.15" lighting-color="#fff" result="d"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting>
    <feComposite in="d" in2="SourceAlpha" operator="in" result="d2"/>
    <feBlend in="SourceGraphic" in2="d2" mode="multiply"/>
  </filter>
  <radialGradient id="s-halo"><stop offset="0" stop-color="#9ff0ff" stop-opacity=".95"/><stop offset="1" stop-color="#9ff0ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="360" fill="url(#s-pared)" filter="url(#s-madera)"/>
<g stroke="#08101d" stroke-width="2.5" opacity=".55"><path d="M0 60H640M0 120H640M0 180H640M0 240H640"/></g>
<g stroke="#6f8ca8" stroke-width="1" opacity=".16"><path d="M0 62H640M0 122H640M0 182H640M0 242H640"/></g>
<rect y="296" width="640" height="64" fill="url(#g-madera-osc)"/><rect y="292" width="640" height="6" fill="#4a5d77"/>
<g class="obj" data-id="ventana" tabindex="0" role="button" aria-label="Ventana con luz lejana">
  <path d="M60 292V120Q60 52 130 52Q200 52 200 120V292Z" fill="url(#s-cielo)"/>
  <g fill="#fff"><circle cx="90" cy="90" r="1.4"/><circle cx="170" cy="100" r="1"/><circle cx="110" cy="150" r="1.2"/><circle cx="182" cy="170" r="1"/><circle cx="76" cy="130" r="1"/></g>
  <circle cx="92" cy="118" r="26" fill="url(#c-halo-luna)"/><circle cx="92" cy="118" r="10" fill="#fff4d2"/><circle cx="88" cy="115" r="2.2" fill="#e8dcb4" opacity=".7"/>
  <path d="M64 236Q96 228 130 236T196 236V292H64Z" fill="#0f3d6a"/><path d="M64 258Q96 250 130 258T196 258V292H64Z" fill="#0b2f56"/><path d="M64 276Q96 270 130 276T196 276V292H64Z" fill="#082444"/>
  <g stroke="#fff4d2" stroke-width="2" stroke-linecap="round" opacity=".45"><path d="M84 244h16M80 254h24M86 264h12M82 274h20"/></g>
  <circle class="senal" cx="150" cy="210" r="20" fill="url(#s-halo)"/><circle class="senal" cx="150" cy="210" r="4" fill="#effdff"/>
  <path d="M130 52V292M60 170H200" stroke="#3d4e66" stroke-width="5"/><path d="M131 52V292M60 171H200" stroke="#8aa0bc" stroke-width="1" opacity=".5"/>
  <path d="M60 292V120Q60 52 130 52Q200 52 200 120V292Z" fill="none" stroke="#2a3a52" stroke-width="16"/>
  <path d="M60 292V120Q60 52 130 52Q200 52 200 120V292Z" fill="none" stroke="#5a6c86" stroke-width="10"/>
  <path d="M55 292V120Q55 46 130 46" fill="none" stroke="#9fb4cc" stroke-width="1.5" opacity=".5"/>
  <path d="M68 292V122Q68 62 130 62Q192 62 192 122V292Z" fill="url(#g-vidrio)" opacity=".5"/>
  <path d="M74 150Q80 100 108 76" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>
  <rect x="44" y="290" width="172" height="10" rx="2" fill="url(#g-madera)" filter="url(#sombra)"/>
  <path d="M44 120Q52 200 40 296H58Q64 200 60 118Z" fill="url(#s-cortina)" opacity=".95"/>
  <path d="M216 120Q208 200 220 296H202Q196 200 200 118Z" fill="url(#s-cortina)" opacity=".95"/>
  <g stroke="#1a0f1c" stroke-width="1.2" opacity=".5"><path d="M50 130Q54 210 48 290M54 128Q58 210 53 290M210 130Q206 210 212 290M206 128Q202 210 207 290"/></g>
  <path class="halo" d="M36 300V120Q36 36 130 36Q224 36 224 120V300Z"/>
</g>
<g class="obj" data-id="tabla" tabindex="0" role="button" aria-label="Tabla de códigos">
  <g filter="url(#sombra)"><path d="M240 60H410V222L396 232H240Z" fill="url(#s-papel)"/></g>
  <path d="M410 222L396 232V222Z" fill="#b9a46c"/><path d="M240 60H410V222L396 232H240Z" fill="none" stroke="#7a5a2a" stroke-width="1.5"/>
  <g stroke="#b99b5a" stroke-width=".8" opacity=".35"><path d="M244 96H404M244 118H404M244 140H404M244 162H404M244 184H404M244 206H404"/></g>
  <g><circle cx="250" cy="68" r="4.5" fill="#c0392b" stroke="#6a1a12"/><circle cx="249" cy="67" r="1.4" fill="#fff" opacity=".7"/><circle cx="400" cy="68" r="4.5" fill="#2e7fc0" stroke="#123a5c"/><circle cx="399" cy="67" r="1.4" fill="#fff" opacity=".7"/></g>
  <g fill="#3a2410" font-family="Special Elite,monospace" font-size="13" font-weight="700"><text x="254" y="86">A</text><text x="254" y="108">E</text><text x="254" y="130">M</text><text x="254" y="152">N</text><text x="254" y="174">O</text><text x="254" y="196">R</text><text x="254" y="218">S</text></g>
  ${morseSVG(".-",276,82,22)}${morseSVG(".",276,104,22)}${morseSVG("--",276,126,22)}${morseSVG("-.",276,148,22)}${morseSVG("---",276,170,22)}${morseSVG(".-.",276,192,22)}${morseSVG("...",276,214,22)}
  <rect class="halo" x="232" y="52" width="186" height="186" rx="10"/>
</g>
<g class="obj" data-id="libro" tabindex="0" role="button" aria-label="Libro de señales">
  <ellipse cx="330" cy="326" rx="82" ry="8" fill="#000" opacity=".4" filter="url(#suave)"/>
  <path d="M258 302L330 288L402 302V334L330 320L258 334Z" fill="#5a2c20" stroke="#2a190e" stroke-width="2"/>
  <path d="M262 326L330 312L398 326" stroke="#f3e5b6" stroke-width="3" fill="none" opacity=".8"/><path d="M262 330L330 316L398 330" stroke="#d6c088" stroke-width="2" fill="none" opacity=".7"/>
  <path d="M264 296Q297 280 330 290Q363 280 396 296V318Q363 306 330 316Q297 306 264 318Z" fill="url(#s-papel)"/>
  <path d="M330 290V316" stroke="#8a6a30" stroke-width="1.6" opacity=".6"/><path d="M326 316V334" stroke="#c0392b" stroke-width="3"/>
  <g transform="translate(270 296) scale(.55)">${morseSVG("-- .- .-.",0,0,18)}</g><g transform="translate(270 308) scale(.55)">${morseSVG(". .-",0,0,18)}</g>
  <path class="halo" d="M252 300L330 280L408 300V334L330 318L252 334Z"/>
</g>
<g class="obj" data-id="linterna" tabindex="0" role="button" aria-label="Linterna de señales">
  <ellipse cx="519" cy="294" rx="50" ry="6" fill="#000" opacity=".45" filter="url(#suave)"/>
  <path d="M500 292L519 262L538 292Z" fill="#3a2a1a" stroke="#1a100a" stroke-width="2"/>
  <rect x="474" y="236" width="90" height="56" rx="10" fill="#8a6a2a" stroke="#2a1d08" stroke-width="3" filter="url(#sombra)"/>
  <rect x="476" y="238" width="86" height="12" rx="6" fill="#d9b25a" opacity=".6"/>
  <circle cx="519" cy="266" r="25" fill="#3a2a10" stroke="#1a1204" stroke-width="3"/>
  <circle cx="519" cy="266" r="22" fill="#ffe27a"/>
  <g fill="none" stroke="#c9a23a" stroke-width="1.4" opacity=".85"><circle cx="519" cy="266" r="19"/><circle cx="519" cy="266" r="15"/><circle cx="519" cy="266" r="11"/><circle cx="519" cy="266" r="7"/></g>
  <circle cx="519" cy="266" r="5" fill="#fffbe0"/><circle cx="511" cy="258" r="6" fill="#fff" opacity=".5"/>
  <g fill="#2a1d08" stroke="#0e0904" stroke-width="1"><path d="M494 244H544V250H494Z"/><path d="M494 282H544V288H494Z"/></g>
  <path d="M562 250q12 -8 8 6" stroke="#b08a3a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g fill="#e6c86a"><circle cx="482" cy="244" r="2"/><circle cx="556" cy="244" r="2"/><circle cx="482" cy="284" r="2"/><circle cx="556" cy="284" r="2"/></g>
  <rect class="halo" x="466" y="230" width="106" height="70" rx="10"/>
</g>`
  }
});
