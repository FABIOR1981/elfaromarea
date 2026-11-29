const aliados={
  pepa:{emo:"🐦",nom:"Pepa"},
  brujula:{emo:"🐈‍⬛",nom:"Brújula"}
};

const objetosMochila={
  llave:{nom:"Llave de bronce",emo:"🗝️"},
  lente:{nom:"Lente del faro",emo:"💠"}
};

const historia={
  inicio:{
    fondo:"linear-gradient(#050a16,#10284a 70%,#0d3a3f)",arte:["🌑","🗼","🌊"],faro:true,cap:"Capítulo 1 · La luz se apagó",
    txt:"{n}, aprendiz de farera en la Isla Marea, hace tres noches que la lámpara del faro no enciende. Los barcos pescan a ciegas y el farero Anselmo desapareció dejando todo bajo llave. En la puerta te esperan dos amigos: la gaviota Pepa, que ve todo desde arriba, y Brújula, un gato que siempre encuentra el camino. ¿Con quién vas?",
    ops:[{t:"Ir con la gaviota Pepa",aliado:"pepa",ir:"taller_intro"},{t:"Ir con el gato Brújula",aliado:"brujula",ir:"taller_intro"}]
  },
  taller_intro:{
    fondo:"linear-gradient(#0a1424,#2a3a4a)",arte:["🗝️","⚙️","🕯️"],cap:"El taller del farero",
    txt:"{al} te guía hasta el taller. Todo está cerrado con un candado de tres números. «El farero siempre dejaba las pistas a la vista», dice {al}. Va a hacer falta mirar con cuidado.",
    ops:[{t:"Entrar al taller",ir:"sala:taller"}]
  },
  cap2:{
    fondo:"linear-gradient(#150f24,#3a2a40)",arte:["📚","🌙","🔍"],cap:"Capítulo 2 · El mensaje en clave",
    txt:"La llave de bronce abre la puerta de la biblioteca del faro. Sobre la pizarra hay un mensaje de Anselmo, pero está escrito en clave: «Para que sólo lo lea quien merece el faro», escribió. Afuera, el viento empieza a silbar.",
    ops:[{t:"Entrar a la biblioteca",ir:"sala:biblioteca"}]
  },
  cap3:{
    fondo:"linear-gradient(#050a16,#1b2a6b)",arte:["🔭","💠","🚢"],cap:"Capítulo 3 · La lámpara",
    txt:"La lente brilla en tus manos. Arriba, en la sala de la lámpara, el mecanismo espera. Por la ventana ves luces de barcos moviéndose despacio en la oscuridad. Queda poco tiempo.",
    ops:[{t:"Subir a la sala de la lámpara",ir:"sala:lampara"}]
  },
  luz:{
    fondo:"linear-gradient(#050a16,#3a2f10)",arte:["🗼","✨","🚢"],faro:true,cap:"La luz vuelve",
    txt:"El haz de luz barre el mar y los barcos giran hacia el puerto, uno por uno. Sobre la mesa encontrás una última carta de Anselmo: «Si estás leyendo esto, el faro ya tiene quien lo cuide. Ahora decidí qué hacer con él.»",
    ops:[
      {t:"Quedarte como farera de la isla",ir:"f_farera"},
      {t:"Convertir el faro en una escuela de navegantes",ir:"f_escuela"},
      {t:"Salir en bote a buscar a Anselmo",ir:"f_viaje"}
    ]
  },
  f_farera:{fondo:"linear-gradient(#0b1030,#4a3a14)",arte:["🗼","🌙","⭐"],faro:true,cap:"Final 1 · La farera de Isla Marea",fin:1,
    txt:"Te quedás en la isla. Cada noche subís la escalera, encendés la lámpara y saludás a los barcos que pasan. Con los años, el puerto te llama «la que nunca falla». Seguís guardando la carta de Anselmo, por si algún día vuelve."},
  f_escuela:{fondo:"linear-gradient(#150f24,#3a2a40)",arte:["📚","🧭","🗼"],cap:"Final 2 · La escuela del faro",fin:2,
    txt:"Convertís la biblioteca en un aula. Los cifrados, los candados y las lámparas se vuelven clases, y chicos de toda la costa vienen a aprender a navegar. En la entrada hay un cartel: «Aquí se aprende mirando con cuidado»."},
  f_viaje:{fondo:"linear-gradient(#050a16,#0d3a3f)",arte:["⛵","🌫️","💡"],cap:"Final 3 · Rumbo a lo desconocido",fin:3,
    txt:"Subís a un bote con {al}. En el horizonte, entre la niebla, titila una luz que no es de ningún faro. Alguien allá también deja pistas. Esto recién empieza."}
};

const salas={
  taller:{
    nombre:"El taller del farero",tipo:"codigo",clave:"592",sig:"cap2",premio:["llave"],
    victoria:"¡Clic! El candado se abre y dentro del cajón aparece una llave de bronce.",
    ayudas:[
      "Cada objeto de la habitación esconde un número. Tocá todo.",
      "Los números son 5, 9 y 2, pero no están en ese orden.",
      "El cajón dice en qué orden van: mapa, reloj y caracoles."
    ],
    objetos:{
      mapa:{nom:"Mapa",txt:"Un mapa de la costa con banderitas rojas clavadas en los faros. Contás 5 banderitas.",nota:"Mapa: 5 banderitas rojas."},
      reloj:{nom:"Reloj",txt:"Un reloj de pared. La aguja corta señala el 9 y la larga está arriba: son las 9 en punto.",nota:"Reloj: marca las 9."},
      caracoles:{nom:"Frasco",txt:"Un frasco de vidrio con arena y 2 caracoles grandes.",nota:"Frasco: 2 caracoles."},
      cajon:{nom:"Cajón",txt:"El cajón está trabado con un candado de tres números. Pegada en la tapa hay una nota: «Como la costa, se lee de norte a sur: mapa, reloj, caracoles.»",nota:"Cajón: el orden es mapa, reloj, caracoles."}
    },
    svg:`
<defs>
  <linearGradient id="t-noche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1c3a"/><stop offset="1" stop-color="#1c3f63"/></linearGradient>
  <radialGradient id="t-luz" cx="50%" cy="0%" r="85%"><stop offset="0" stop-color="#ffc857" stop-opacity=".42"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="360" fill="#28394b"/>
<path d="M80 0V292M160 0V292M240 0V292M320 0V292M400 0V292M480 0V292M560 0V292" stroke="#223244" stroke-width="3"/>
<rect y="292" width="640" height="68" fill="#3a2b22"/><path d="M0 322H640M0 346H640M130 292V360M330 292V360M520 292V360" stroke="#2a1d16" stroke-width="3"/>
<rect y="286" width="640" height="8" fill="#56402f"/>
<circle cx="320" cy="108" r="64" fill="url(#t-noche)" stroke="#b5813a" stroke-width="9"/>
<circle cx="344" cy="86" r="14" fill="#fff3c4"/><path d="M262 132 Q290 120 320 132 T380 132" stroke="#3b6b94" stroke-width="3" fill="none"/><path d="M266 148 Q294 138 322 148 T376 148" stroke="#3b6b94" stroke-width="3" fill="none"/>
<rect width="640" height="360" fill="url(#t-luz)"/>
<g class="obj" data-id="mapa" tabindex="0" role="button" aria-label="Mapa">
  <rect x="50" y="52" width="150" height="104" rx="4" fill="#e9d9a6"/><path d="M62 130 Q90 70 120 100 T190 80 L190 146 L62 146Z" fill="#a9c79a"/><path d="M62 120 Q100 150 190 120" stroke="#5b8fb0" stroke-width="3" fill="none"/>
  <g stroke="#7a4a2a" stroke-width="2"><path d="M80 96V74M110 112V90M140 96V74M164 108V86M96 132V110"/></g>
  <g fill="#e0483c"><path d="M80 74h14l-14 6zM110 90h14l-14 6zM140 74h14l-14 6zM164 86h14l-14 6zM96 110h14l-14 6z"/></g>
  <rect class="halo" x="44" y="46" width="162" height="116" rx="8"/>
</g>
<g class="obj" data-id="reloj" tabindex="0" role="button" aria-label="Reloj">
  <circle cx="500" cy="104" r="44" fill="#f4ead2" stroke="#8a5a2a" stroke-width="7"/>
  <path d="M500 68V76M500 132V140M464 104H472M528 104H536" stroke="#3b2a1a" stroke-width="3"/>
  <path d="M500 104H474" stroke="#3b2a1a" stroke-width="6" stroke-linecap="round"/><path d="M500 104V72" stroke="#3b2a1a" stroke-width="4" stroke-linecap="round"/><circle cx="500" cy="104" r="4" fill="#c0392b"/>
  <circle class="halo" cx="500" cy="104" r="54"/>
</g>
<g class="obj" data-id="caracoles" tabindex="0" role="button" aria-label="Frasco con caracoles">
  <rect x="420" y="214" width="170" height="10" fill="#56402f"/>
  <rect x="470" y="160" width="62" height="54" rx="10" fill="rgba(180,220,240,.28)" stroke="#9bc7dd" stroke-width="3"/><rect x="478" y="196" width="46" height="16" rx="4" fill="#d9c28a"/>
  <g fill="#f0a98a" stroke="#b86a4a" stroke-width="2"><circle cx="490" cy="192" r="10"/><circle cx="514" cy="192" r="10"/></g>
  <path d="M490 192 m-5 0 a5 5 0 1 1 5 5M514 192 m-5 0 a5 5 0 1 1 5 5" stroke="#b86a4a" stroke-width="2" fill="none"/>
  <rect class="halo" x="462" y="154" width="78" height="70" rx="8"/>
</g>
<g class="obj" data-id="cajon" tabindex="0" role="button" aria-label="Cajón con candado">
  <rect x="50" y="224" width="240" height="68" rx="4" fill="#6b4328"/><rect x="62" y="234" width="216" height="48" rx="3" fill="#85542f"/>
  <circle cx="170" cy="258" r="7" fill="#ffc857"/><rect x="156" y="262" width="28" height="22" rx="4" fill="#2a2a2a" stroke="#ffc857" stroke-width="2"/>
  <rect class="halo" x="44" y="218" width="252" height="80" rx="6"/>
</g>`
  },

  biblioteca:{
    nombre:"La biblioteca del faro",tipo:"palabra",clave:"LAMPARA",sig:"cap3",premio:["lente"],
    victoria:"¡Eso es! Un panel del estante se abre y aparece una lente de cristal: la que le falta al faro.",
    ayudas:[
      "Mirá el disco, la foto y la pizarra: cada uno aporta una parte del código.",
      "Es un cifrado César: hay que retroceder letras. El disco no dice cuántas, pero la foto sí.",
      "Retrocedé 3 letras cada una: O pasa a L, D pasa a A, P pasa a M... Seguí con el resto."
    ],
    objetos:{
      disco:{nom:"Disco",txt:"Un disco de bronce con dos ruedas de letras y esta inscripción: «Para leer, retrocedé tantas letras como mi número favorito.» El alfabeto es: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z (sin Ñ).",nota:"Disco: para leer hay que retroceder letras (el número favorito de Anselmo)."},
      foto:{nom:"Foto",txt:"Una foto de Anselmo con su perro Trébol, que tiene 3 patas. Detrás del marco, escrito a lápiz: «Mi número favorito».",nota:"Foto: el número favorito de Anselmo es 3."},
      pizarra:{nom:"Pizarra",txt:"En la pizarra hay una sola palabra escrita con tiza: ODPSDUD.",nota:"Pizarra: ODPSDUD."},
      libro:{nom:"Libro",txt:"Un libro sobre faros famosos. Una frase subrayada: «Un faro sin lente sólo es una torre.»",nota:""}
    },
    svg:`
<defs>
  <radialGradient id="b-luz" cx="50%" cy="100%" r="90%"><stop offset="0" stop-color="#ffc857" stop-opacity=".35"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="360" fill="#2b2233"/><rect y="292" width="640" height="68" fill="#3a2b22"/><rect y="286" width="640" height="8" fill="#56402f"/>
<g>
  <rect x="10" y="30" width="150" height="262" fill="#4a3022"/><rect x="480" y="30" width="150" height="262" fill="#4a3022"/>
  <g fill="#2a1a12"><rect x="18" y="38" width="134" height="56"/><rect x="18" y="102" width="134" height="56"/><rect x="18" y="166" width="134" height="56"/><rect x="18" y="230" width="134" height="54"/><rect x="488" y="38" width="134" height="56"/><rect x="488" y="102" width="134" height="56"/><rect x="488" y="166" width="134" height="56"/><rect x="488" y="230" width="134" height="54"/></g>
  <g>
    <rect x="24" y="48" width="14" height="46" fill="#c0392b"/><rect x="40" y="56" width="14" height="38" fill="#2e6fb0"/><rect x="56" y="44" width="14" height="50" fill="#3a8f8f"/><rect x="72" y="52" width="14" height="42" fill="#d9a441"/><rect x="88" y="46" width="14" height="48" fill="#5b5fc7"/><rect x="104" y="56" width="14" height="38" fill="#c0392b"/><rect x="120" y="48" width="14" height="46" fill="#2e6fb0"/>
    <rect x="24" y="112" width="14" height="46" fill="#3a8f8f"/><rect x="40" y="120" width="14" height="38" fill="#d9a441"/><rect x="56" y="108" width="14" height="50" fill="#c0392b"/><rect x="72" y="116" width="14" height="42" fill="#2e6fb0"/><rect x="88" y="110" width="14" height="48" fill="#5b5fc7"/><rect x="104" y="120" width="14" height="38" fill="#3a8f8f"/>
    <rect x="24" y="176" width="14" height="46" fill="#5b5fc7"/><rect x="40" y="184" width="14" height="38" fill="#c0392b"/><rect x="56" y="172" width="14" height="50" fill="#d9a441"/><rect x="72" y="180" width="14" height="42" fill="#3a8f8f"/><rect x="88" y="174" width="14" height="48" fill="#2e6fb0"/>
    <rect x="496" y="48" width="14" height="46" fill="#2e6fb0"/><rect x="512" y="56" width="14" height="38" fill="#d9a441"/><rect x="528" y="44" width="14" height="50" fill="#c0392b"/><rect x="544" y="52" width="14" height="42" fill="#5b5fc7"/><rect x="560" y="46" width="14" height="48" fill="#3a8f8f"/><rect x="576" y="56" width="14" height="38" fill="#2e6fb0"/>
    <rect x="496" y="112" width="14" height="46" fill="#c0392b"/><rect x="512" y="120" width="14" height="38" fill="#3a8f8f"/><rect x="528" y="108" width="14" height="50" fill="#5b5fc7"/><rect x="544" y="116" width="14" height="42" fill="#d9a441"/><rect x="560" y="110" width="14" height="48" fill="#c0392b"/>
  </g>
</g>
<rect width="640" height="360" fill="url(#b-luz)"/>
<g class="obj" data-id="pizarra" tabindex="0" role="button" aria-label="Pizarra">
  <rect x="184" y="44" width="206" height="96" rx="4" fill="#1f3a30" stroke="#8a5a2a" stroke-width="7"/>
  <text x="287" y="104" text-anchor="middle" font-family="Special Elite, monospace" font-size="36" letter-spacing="6" fill="#f0f0dc">ODPSDUD</text>
  <rect class="halo" x="176" y="36" width="222" height="112" rx="8"/>
</g>
<g class="obj" data-id="foto" tabindex="0" role="button" aria-label="Foto de Anselmo">
  <rect x="406" y="60" width="64" height="76" rx="3" fill="#c9893a"/><rect x="412" y="66" width="52" height="64" fill="#9bc7dd"/>
  <circle cx="430" cy="92" r="7" fill="#ffd3b0"/><rect x="424" y="99" width="12" height="22" rx="4" fill="#d9a441"/>
  <ellipse cx="451" cy="116" rx="9" ry="6" fill="#6b4a32"/><path d="M445 120v6M452 120v6M458 120v6" stroke="#6b4a32" stroke-width="3"/>
  <rect class="halo" x="400" y="54" width="76" height="88" rx="6"/>
</g>
<g class="obj" data-id="disco" tabindex="0" role="button" aria-label="Disco de cifrado">
  <rect x="190" y="226" width="260" height="66" rx="4" fill="#6b4328"/>
  <circle cx="262" cy="232" r="42" fill="#b5813a" stroke="#6b4a1f" stroke-width="3"/><circle cx="262" cy="232" r="28" fill="#d9a441" stroke="#6b4a1f" stroke-width="3"/><circle cx="262" cy="232" r="6" fill="#6b4a1f"/>
  <g stroke="#6b4a1f" stroke-width="2"><path d="M262 192V200M262 264V272M222 232H230M294 232H302M234 204l5 5M290 260l5 5M234 260l5-5M290 204l5-5"/></g>
  <rect class="halo" x="212" y="182" width="100" height="100" rx="14"/>
</g>
<g class="obj" data-id="libro" tabindex="0" role="button" aria-label="Libro">
  <path d="M344 250 L388 238 L432 250 L432 276 L388 264 L344 276Z" fill="#f4ead2" stroke="#8a5a2a" stroke-width="3"/><path d="M388 238V264" stroke="#8a5a2a" stroke-width="2"/>
  <rect class="halo" x="336" y="230" width="104" height="52" rx="8"/>
</g>`
  },

  lampara:{
    nombre:"La sala de la lámpara",tipo:"lampara",sig:"luz",secuencia:["rojo","azul","verde","amarillo"],
    victoria:"¡Los cuatro cristales se encienden uno tras otro y la lámpara estalla en luz!",
    ayudas:[
      "Hay un cofre con candado en la esquina. Seleccioná la llave en tu mochila y tocá el cofre.",
      "La lente va en el centro de la lámpara. Seleccionala en la mochila y tocá la lámpara.",
      "El vitral tiene 4 colores. La nota del cofre dice cómo leerlos: en espiral, desde arriba a la izquierda, siguiendo las agujas del reloj."
    ],
    objetos:{
      ventana:{nom:"Ventana",txt:"Por la ventana se ven las luces de varios barcos que dan vueltas, perdidos en la oscuridad."},
      vitral:{nom:"Vitral",txt:"Un vitral de cuatro cristales: rojo arriba a la izquierda, azul arriba a la derecha, verde abajo a la derecha y amarillo abajo a la izquierda.",nota:"Vitral: rojo (arriba izq.), azul (arriba der.), verde (abajo der.), amarillo (abajo izq.)."},
      cofre:{nom:"Cofre",txt:"Un cofre con un candado de bronce. Necesitás una llave.",txtAbierto:"El cofre está abierto. Dentro hay una nota: «Encendé los cristales en espiral, desde arriba a la izquierda y siguiendo las agujas del reloj.»",nota:"",usa:{item:"llave",fx:"abrirCofre"}},
      lampara:{nom:"Lámpara",txt:"El centro de la lámpara está vacío: falta la lente.",txtLente:"La lente está en su lugar. Ahora falta encender los cristales en el orden correcto.",usa:{item:"lente",fx:"ponerLente"}}
    },
    svg:`
<defs>
  <linearGradient id="l-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a16"/><stop offset="1" stop-color="#14305a"/></linearGradient>
  <radialGradient id="l-halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="360" fill="#16243a"/>
<rect y="296" width="640" height="64" fill="#2b2230"/><rect y="290" width="640" height="8" fill="#463a52"/>
<g class="obj" data-id="ventana" tabindex="0" role="button" aria-label="Ventana">
  <path d="M40 290V120Q40 60 100 60Q160 60 160 120V290Z" fill="url(#l-cielo)" stroke="#6b5a3a" stroke-width="8"/>
  <g fill="#ffd27a"><circle cx="76" cy="206" r="4"/><circle cx="124" cy="170" r="4"/><circle cx="96" cy="250" r="4"/></g>
  <path d="M44 270Q70 258 100 270T156 270" stroke="#2f5f8f" stroke-width="3" fill="none"/>
  <path class="halo" d="M32 296V120Q32 52 100 52Q168 52 168 120V296Z"/>
</g>
<g class="obj" data-id="vitral" tabindex="0" role="button" aria-label="Vitral de colores">
  <rect x="470" y="56" width="130" height="130" rx="4" fill="#2a1d00" stroke="#6b5a3a" stroke-width="7"/>
  <rect x="478" y="64" width="56" height="56" fill="#e0483c"/><rect x="540" y="64" width="52" height="56" fill="#2a7de1"/><rect x="540" y="126" width="52" height="52" fill="#2fb37a"/><rect x="478" y="126" width="56" height="52" fill="#f0c230"/>
  <rect class="halo" x="462" y="48" width="146" height="146" rx="8"/>
</g>
<g class="obj" data-id="cofre" tabindex="0" role="button" aria-label="Cofre con candado">
  <rect x="470" y="232" width="130" height="62" rx="6" fill="#7a4a2d" stroke="#4f2f1b" stroke-width="4"/><path d="M470 250H600" stroke="#4f2f1b" stroke-width="4"/>
  <rect id="candado" x="526" y="244" width="18" height="22" rx="3" fill="#ffc857"/>
  <rect class="halo" x="462" y="224" width="146" height="78" rx="8"/>
</g>
<g class="obj" data-id="lampara" tabindex="0" role="button" aria-label="Lámpara del faro">
  <rect x="250" y="236" width="140" height="58" rx="4" fill="#3b4a5e"/><rect x="278" y="196" width="84" height="44" fill="#4b5d75"/>
  <circle cx="320" cy="160" r="58" fill="#1a2a40" stroke="#b5813a" stroke-width="8"/><circle cx="320" cy="160" r="44" fill="none" stroke="#6b7f99" stroke-width="3" stroke-dasharray="6 6"/>
  <g id="lenteLista" display="none"><circle cx="320" cy="160" r="40" fill="#dff3ff" opacity=".85"/><circle cx="320" cy="160" r="26" fill="none" stroke="#fff" stroke-width="3"/><path d="M300 146 Q310 134 324 136" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <g id="luz" display="none"><circle cx="320" cy="160" r="150" fill="url(#l-halo)"/><g class="rayos"><path d="M320 160 L640 70 L640 120Z M320 160 L0 70 L0 120Z" fill="#ffe9a8" opacity=".45"/></g></g>
  <circle class="halo" cx="320" cy="160" r="70"/>
</g>`
  }
};
