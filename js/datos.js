const aliados={
  pepa:{emo:"🐦",nom:"Pepa"},
  brujula:{emo:"🐈‍⬛",nom:"Brújula"}
};

const objetosMochila={
  perla:{nom:"Perla de marea",emo:"🫧"},
  bitacora:{nom:"Bitácora de Bruma",emo:"📖"},
  llave:{nom:"Llave de bronce",emo:"🗝️"},
  lente:{nom:"Lente del faro",emo:"💠"},
  farol:{nom:"Farol",emo:"🏮"},
  cuerda:{nom:"Cuerda",emo:"🪢"}
};

const historia={
  inicio:{
    arte:"faroApagado",cap:"Capítulo 1 · La luz se apagó",
    txt:"{n}, aprendiz de {farero} en la Isla Marea, hace tres noches que la lámpara del faro no enciende. Los barcos pescan a ciegas y el farero Anselmo desapareció dejando todo bajo llave. En la puerta te esperan dos amigos: la gaviota Pepa, que ve todo desde arriba, y Brújula, un gato que siempre encuentra el camino. ¿Con quién vas?",
    ops:[{ret:"pepa",t:"Ir con la gaviota Pepa",aliado:"pepa",ir:"taller_intro"},{ret:"brujula",t:"Ir con el gato Brújula",aliado:"brujula",ir:"taller_intro"}]
  },
  taller_intro:{habla:"aliado",animo:"feliz",
    arte:"puertaTaller",cap:"En la puerta del taller",
    txt:"{al} te guía hasta el taller. Todo está cerrado con un candado de tres números. «El farero siempre dejaba las pistas a la vista», dice {al}. En la puerta cuelgan dos cosas de Anselmo, pero sólo podés llevarte una. ¿Cuál elegís?",
    ops:[
      {t:"Llevar el farol: alumbra los rincones oscuros",lleva:"farol",pon:"farol",ir:"sala:taller"},
      {t:"Llevar la cuerda: sirve para trepar",lleva:"cuerda",pon:"cuerda",ir:"sala:taller"}
    ]
  },
  cap2:{
    arte:"biblioteca",cap:"Capítulo 2 · El mensaje en clave",
    nota:"Anselmo: hay huellas recientes de sus botas. No anda lejos.",
    txt:"La llave de bronce abre la puerta de la biblioteca del faro. En el piso ves huellas de botas todavía mojadas: son las de Anselmo, y son de hoy. Sobre la pizarra dejó un mensaje en clave: «Para que sólo lo lea quien merece el faro». Al fondo, entre las estanterías, hay un arco de piedra que parece un pasadizo. ¿Qué hacés primero?",
    ops:[
      {t:"Ir directo a la pizarra",ir:"sala:biblioteca"},
      {t:"Explorar el pasadizo secreto",ir:"pasadizo"}
    ]
  },
  pasadizo:{habla:"anselmo",
    arte:"pasadizo",cap:"El pasadizo secreto",
    pon:"diario",nota:"Diario de Anselmo: Bruma quiere la lente. Su bote sólo puede salir por el canal de las rocas.",
    txt:"El pasadizo es estrecho y huele a sal. Al fondo hay una caja con un diario de Anselmo. Una de las últimas páginas dice: «El Capitán Bruma quiere la lente del faro. Si me sigue, la esconderé donde sólo un buen lector pueda encontrarla.» En el margen agregó: «Su bote sólo puede salir por el canal de las rocas.» {al} te mira en silencio. Guardás el diario y volvés a la biblioteca.",
    ops:[
      {t:"Volver a la pizarra",ir:"sala:biblioteca"},
      {t:"Seguir el túnel hasta la cueva del mar",si:"!perla",ir:"cueva_ent"}
    ]
  },
  cap3:{
    arte:"mirador",cap:"Capítulo 5 · La lámpara",
    txt:"La puerta de la torre quedó abierta y llevás la lente y el aceite. Los barcos se mueven despacio en la oscuridad y el viento empieza a cambiar. Queda poco tiempo. ¿Cómo subís?",
    ops:[
      {t:"Subir por la escalera interior",ir:"sala:lampara"},
      {t:"Mandar a {al} a explorar la sala primero",ir:"explora"},
      {t:"Trepar con la cuerda por fuera de la torre",si:"cuerda",ir:"cuerda_cap3"}
    ]
  },
  explora:{habla:"aliado",animo:"feliz",
    arte:"mirador",cap:"{al} se adelanta",
    nota:"{al} exploró: hay un cofre con candado, un vitral de colores y la lámpara sin lente.",
    txt:"{al} sube primero y vuelve enseguida: «Arriba hay un cofre con candado y un vitral de cuatro colores. Y el centro de la lámpara está vacío, esperando la lente.» Tomás nota y subís con esa ventaja.",
    ops:[{t:"Subir a la sala de la lámpara",ir:"sala:lampara"}]
  },
  cuerda_cap3:{habla:"aliado",animo:"feliz",
    arte:"trepada",cap:"Por fuera de la torre",
    nota:"Visto desde la torre: se acercan nubes de tormenta.",
    txt:"Atás la cuerda a la baranda y trepás por fuera. Desde arriba ves nubes negras que avanzan hacia la isla y los pesqueros todavía mar adentro. «Se viene tormenta», susurra {al}. Seguís subiendo hasta la ventana de la sala de la lámpara.",
    ops:[{t:"Entrar por la ventana",ir:"sala:lampara"}]
  },
  luz:{habla:"anselmo",animo:"feliz",
    arte:"carta",cap:"La carta de Anselmo",
    txt:"La lámpara sigue girando y, uno por uno, los barcos llegan a salvo. Abrís la carta que Anselmo dejó en la torre: «El faro ya tiene quien lo cuide. Decidí qué hacer con la luz y vas a saber dónde estuve.»",
    ops:[
      {t:"Cuidar el faro",ir:"luz_quedar"},
      {t:"Salir al mar",ir:"luz_mar"},
      {t:"Seguir la pista del diario hasta la cueva secreta",si:"diario",ir:"f_secreto"},
      {t:"Descifrar la señal de luces del faro vecino",si:"!rumbo",ir:"sala:senales"}
    ]
  },
  luz_quedar:{habla:"aliado",animo:"feliz",
    arte:"faroEncendido",cap:"Cuidar la luz",
    txt:"«Un faro se puede cuidar de muchas maneras», dice {al}. ¿Cómo querés cuidar éste?",
    ops:[
      {t:"Quedarte como {farero} de la isla",ir:"f_farera"},
      {t:"Convertir el faro en una escuela de navegantes",ir:"f_escuela"}
    ]
  },
  luz_mar:{habla:"aliado",animo:"sorpresa",
    arte:"viaje",cap:"Salir al mar",
    txt:"El bote está listo y {al} ya se acomodó en la proa. ¿Hacia dónde ponemos rumbo?",
    ops:[
      {t:"Salir a buscar a Anselmo",ir:"f_viaje"},
      {t:"Zarpar con Bruma a buscar el Gaviota Gris",si:"bitacora",ir:"f_alianza"},
      {t:"Seguir el rumbo de la perla hasta la isla del tesoro",si:"perla&rumbo",ir:"f_tesoro"},
      {t:"Navegar hasta el faro gemelo con el bote de Bruma",si:"rumbo&bitacora",ir:"f_otrofaro"}
    ]
  },
  f_farera:{arte:"faroEncendido",cap:"Final 1 · {La} {farero} de Isla Marea",fin:1,
    txt:"A la mañana siguiente Anselmo sube la escalera: estuvo escondido en la cueva bajo el faro, esperando ver la luz. Te entrega su manojo de llaves y se jubila feliz. Cada noche encendés la lámpara, y con los años el puerto te llama «{elque} nunca falla»."},
  f_escuela:{arte:"escuela",cap:"Final 2 · La escuela del faro",fin:2,
    txt:"Convertís la biblioteca en un aula. El primer día golpea la puerta Anselmo, que había estado escondido en la cueva bajo el faro, y pide ser el primer maestro. Chicos de toda la costa vienen a aprender, bajo un cartel: «Aquí se aprende mirando con cuidado»."},
  f_viaje:{arte:"bocaCueva",cap:"Final 3 · Rumbo a lo desconocido",fin:3,
    txt:"Subís al bote con {al}. Entre la niebla, a la entrada de una cueva bajo el faro, titila un farol dos veces. Es Anselmo, sano y salvo: «Me escondí para cuidar la lente. Ahora sé que está en buenas manos.» Vuelven remando juntos."},
  f_secreto:{arte:"escondite",cap:"Final 4 · El secreto de Anselmo",fin:4,
    txt:"Seguís las pistas del diario hasta una cueva escondida bajo el faro. Allí está Anselmo, sano y salvo: se escondió porque creyó que el Capitán Bruma quería robar la lente. «Sabía que sólo alguien que mirara con cuidado la encontraría», dice sonriendo. Esa noche suben los tres a la torre y miran juntos cómo la luz barre el mar."},
  f_captura:{arte:"canal",cap:"Final 5 · La cuerda justa",fin:5,
    txt:"Por el diario sabés que el bote del Capitán Bruma sólo puede salir por el canal de las rocas. Esperás ahí y lo enganchás de la proa con la cuerda. Anselmo sale de su escondite en la cueva: «Bien hecho. Ahora vamos a escuchar qué quería.» Bruma cuenta que sólo busca su barco hundido, y Anselmo le pide perdón. Después suben los tres a la torre, colocás la lente y el faro vuelve a brillar."}
};

/* Materiales compartidos por las salas: bronce, madera, vidrio, luz cálida, viñeta y sombra */
const DEFS=`
  <linearGradient id="g-bronce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe6a8"/><stop offset=".5" stop-color="#c8913a"/><stop offset="1" stop-color="#6f4616"/></linearGradient>
  <linearGradient id="g-madera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6540"/><stop offset="1" stop-color="#52321d"/></linearGradient>
  <linearGradient id="g-madera-osc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d3b24"/><stop offset="1" stop-color="#2a190e"/></linearGradient>
  <linearGradient id="g-vidrio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".4" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient>
  <radialGradient id="g-calido"><stop offset="0" stop-color="#ffb84d" stop-opacity=".5"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
  <radialGradient id="g-vineta" cx="50%" cy="48%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
  <filter id="sombra" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter>
  <linearGradient id="g-hondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".5" stop-color="#000" stop-opacity="0"/></linearGradient>
  <filter id="suave"><feGaussianBlur stdDeviation="6"/></filter>`;

/* Alfombra en perspectiva con borde, medallón y flecos; se calcula sobre un trapecio del piso */
const alfombra=(A,B,C,D,k=["#6a1f2b","#1f2f55","#8e2c39","#c0392b","#d6a24a"])=>{
  const P=(u,v)=>{const x0=A[0]+(D[0]-A[0])*v,x1=B[0]+(C[0]-B[0])*v,y=A[1]+(D[1]-A[1])*v;return[x0+(x1-x0)*u,y]};
  const f=p=>p[0].toFixed(1)+","+p[1].toFixed(1);
  const poly=(u0,v0,u1,v1)=>[P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)].map(f).join(" ");
  const rombo=(u,v,du,dv)=>[P(u,v-dv),P(u+du,v),P(u,v+dv),P(u-du,v)].map(f).join(" ");
  let flecos="",puntos="",tejido="";
  for(let i=0;i<=16;i++){const v=.05+i*.055;[0,1].forEach(l=>{const p=P(l,v),q=[p[0]+(l?7:-7)*(.8+v*.3),p[1]+.6];flecos+=`<path d="M${f(p)}L${f(q)}"/>`})}
  for(let i=0;i<16;i++){const u=.07+i*.0575;[.135,.865].forEach(v=>{const p=P(u,v);puntos+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.5"/>`})}
  for(let i=1;i<22;i++){const v=i/22;tejido+=`<path d="M${f(P(0,v))}L${f(P(1,v))}"/>`}
  return `<g aria-hidden="true">
  <polygon points="${poly(-.02,.02,1.02,1.12)}" fill="#000" opacity=".4" filter="url(#suave)"/>
  <g stroke="#e8d9b0" stroke-width="1.3" stroke-linecap="round" opacity=".9">${flecos}</g>
  <polygon points="${poly(0,0,1,1)}" fill="#6a1f2b"/>
  <polygon points="${poly(.025,.07,.975,.93)}" fill="${k[1]}"/>
  <g fill="${k[4]}" opacity=".95">${puntos}</g>
  <polygon points="${poly(.07,.2,.93,.8)}" fill="${k[2]}"/>
  <polygon points="${poly(.085,.25,.915,.75)}" fill="none" stroke="${k[4]}" stroke-width="1.2"/>
  <polygon points="${rombo(.5,.5,.17,.3)}" fill="${k[4]}"/>
  <polygon points="${rombo(.5,.5,.12,.22)}" fill="${k[1]}"/>
  <polygon points="${rombo(.5,.5,.065,.12)}" fill="${k[3]}"/>
  <polygon points="${rombo(.24,.5,.06,.12)}" fill="${k[4]}"/><polygon points="${rombo(.76,.5,.06,.12)}" fill="${k[4]}"/>
  <polygon points="${rombo(.34,.5,.035,.07)}" fill="${k[1]}"/><polygon points="${rombo(.66,.5,.035,.07)}" fill="${k[1]}"/>
  <g stroke="#000" stroke-width=".6" opacity=".16">${tejido}</g>
  <polygon points="${poly(0,0,1,1)}" fill="url(#t-luzalf)"/>
  <polygon points="${poly(0,0,1,1)}" fill="none" stroke="#2a0d12" stroke-width="1.4"/>
</g>`;
};
const ALFOMBRA=alfombra([150,304],[490,304],[548,354],[92,354]);

/* Una concha de caracol en espiral: tres vueltas, estrías y boca */
const concha=(x,y,r,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})">
  <ellipse cx="0" cy="11" rx="12" ry="2.4" fill="#000" opacity=".25"/>
  <path d="M-3.5 -15.5Q-2.8 -19 -1.5 -15.5Z" fill="#c97352" stroke="#8a4328" stroke-width=".8"/>
  <ellipse cx="-3" cy="-11" rx="5.6" ry="4.6" fill="url(#t-concha2)" stroke="#9a4e30" stroke-width="1"/>
  <ellipse cx="-2" cy="-4" rx="8.4" ry="6.6" fill="url(#t-concha2)" stroke="#9a4e30" stroke-width="1"/>
  <ellipse cx="0" cy="3.5" rx="11.5" ry="8.4" fill="url(#t-concha2)" stroke="#9a4e30" stroke-width="1.1"/>
  <g fill="none" stroke="#a85a3a" stroke-width="1" opacity=".75" stroke-linecap="round"><path d="M-10 1Q0 -3 10.5 2"/><path d="M-8 6Q0 3 9 7"/><path d="M-7 -4Q-2 -7 5 -4"/><path d="M-5.5 -10Q-3 -12 -.5 -10"/></g>
  <path d="M3 4.5Q9 4 9.5 9Q5 12 1.5 10Q1 6.5 3 4.5Z" fill="#7a3a22"/><path d="M3 4.5Q9 4 9.5 9" fill="none" stroke="#ffd9c2" stroke-width="1.4" stroke-linecap="round"/>
  <ellipse cx="-4.5" cy="-1" rx="3" ry="1.6" fill="#fff" opacity=".4" transform="rotate(-25 -4.5 -1)"/>
</g>`;

/* Frasco de vidrio con tapón de corcho, arena en capas y dos caracoles */
const FRASCO=`<g class="obj" data-id="caracoles" tabindex="0" role="button" aria-label="Frasco con caracoles" transform="translate(0 32)">
  <rect x="420" y="214" width="170" height="11" fill="url(#g-madera)" filter="url(#sombra)"/>
  <path d="M440 225v14M570 225v14" stroke="#6f4616" stroke-width="4"/>
  <ellipse cx="502" cy="215" rx="40" ry="4.5" fill="#000" opacity=".4" filter="url(#suave)"/>
  <path d="M480 158Q464 162 464 178V204Q464 215 475 215H529Q540 215 540 204V178Q540 162 524 158Z" fill="#0b1a26" opacity=".35"/>
  <clipPath id="t-frasco"><path d="M480 158Q464 162 464 178V204Q464 215 475 215H529Q540 215 540 204V178Q540 162 524 158Z"/></clipPath>
  <g clip-path="url(#t-frasco)">
    <path d="M462 192Q476 186 490 191T520 190T542 191V218H462Z" fill="url(#t-arena)"/>
    <path d="M462 203Q484 199 502 204T542 202V218H462Z" fill="#d1b985" opacity=".7"/>
    <g fill="#8c7440" opacity=".65"><circle cx="472" cy="198" r="1"/><circle cx="498" cy="206" r="1.1"/><circle cx="526" cy="200" r="1"/><circle cx="510" cy="210" r="1"/><circle cx="480" cy="209" r="1.2"/><circle cx="534" cy="208" r="1"/></g>
    <ellipse cx="505" cy="209" rx="5" ry="3" fill="#9a8c7a"/><ellipse cx="505" cy="208" rx="3" ry="1.6" fill="#b8ab9a"/>
  </g>
  ${concha(485,186,18,1)}${concha(520,185,-24,.95)}
  <path d="M480 158Q464 162 464 178V204Q464 215 475 215H529Q540 215 540 204V178Q540 162 524 158Z" fill="url(#t-vidrio2)" stroke="#d3eef8" stroke-width="1.8" stroke-opacity=".85"/>
  <path d="M480 158V146H524V158" fill="url(#t-vidrio2)" stroke="#d3eef8" stroke-width="1.6" stroke-opacity=".85"/>
  <path d="M481 146h42" stroke="#d3eef8" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <path d="M482 134H522L524 148H480Z" fill="url(#t-corcho)" stroke="#6a4a26" stroke-width="1.2"/>
  <ellipse cx="502" cy="134" rx="20" ry="3.4" fill="#c99a62" stroke="#6a4a26" stroke-width="1"/>
  <g stroke="#7d5a30" stroke-width="1" opacity=".6" fill="none"><path d="M488 138q3 2 6 0M500 141q4 2 7 0M510 137q3 2 6 0M492 144q3 1 5 0"/></g>
  <path d="M472 170Q470 166 476 164" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/><path d="M470 174V198" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>
  <path d="M533 176V190" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/>
  <rect class="halo" x="454" y="126" width="94" height="96" rx="8"/>
</g>`;

const salas={
  taller:{
    meta:"Abrí el cajón del farero",
    nombre:"El taller del farero",tipo:"codigo",clave:"592",sig:"cap2",premio:["llave"],
    victoria:"¡Clic! El candado se abre y dentro del cajón aparece una llave de bronce.",
    ayudas:[
      "Cada objeto de la habitación esconde un número. Tocá todo.",
      "Los números son 5, 9 y 2, pero no están en ese orden.",
      "Por dónde ir es el mapa, cuándo salir es el reloj y lo que trae el mar son los caracoles."
    ],
    objetos:{
      mapa:{nom:"Mapa",txt:"Un mapa de la costa con banderitas rojas clavadas en los faros. Contás 5 banderitas.",nota:"Mapa: 5 banderitas rojas."},
      reloj:{nom:"Reloj",txt:"Un reloj de pared. La aguja corta señala el 9 y la larga está arriba: son las 9 en punto.",nota:"Reloj: marca las 9."},
      caracoles:{nom:"Frasco",txt:"Un frasco de vidrio con arena y 2 caracoles grandes.",nota:"Frasco: 2 caracoles."},
      cajon:{nom:"Cajón",txt:"El cajón está trabado con un candado de tres números. Pegada en la tapa hay una nota: «Primero lo que muestra por dónde ir, después lo que dice cuándo salir, y al final lo que trae el mar.»",nota:"Cajón: por dónde ir, cuándo salir, lo que trae el mar."}
    },
    svg:`
<defs>
  <linearGradient id="t-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#35506a"/><stop offset="1" stop-color="#1a2a3b"/></linearGradient>
  <linearGradient id="t-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050f26"/><stop offset="1" stop-color="#1e4f7a"/></linearGradient>
  <linearGradient id="t-papel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e5b6"/><stop offset="1" stop-color="#d4bb7c"/></linearGradient>
  <radialGradient id="t-cara"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e3d3ae"/></radialGradient>
  <radialGradient id="t-concha" cx="35%" cy="35%"><stop offset="0" stop-color="#ffd9c2"/><stop offset="1" stop-color="#d6805c"/></radialGradient>
  <linearGradient id="t-vidrio2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d6f0fa" stop-opacity=".42"/><stop offset=".25" stop-color="#bfe3f2" stop-opacity=".1"/><stop offset=".75" stop-color="#bfe3f2" stop-opacity=".08"/><stop offset="1" stop-color="#d6f0fa" stop-opacity=".34"/></linearGradient>
  <linearGradient id="t-arena" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecdcaa"/><stop offset="1" stop-color="#bda26a"/></linearGradient>
  <linearGradient id="t-corcho" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d1a56e"/><stop offset=".5" stop-color="#b98a55"/><stop offset="1" stop-color="#8f6738"/></linearGradient>
  <linearGradient id="t-luzalf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
  <radialGradient id="t-concha2" cx="35%" cy="30%"><stop offset="0" stop-color="#fff0e0"/><stop offset=".55" stop-color="#e9a07c"/><stop offset="1" stop-color="#b8603e"/></radialGradient>
  <clipPath id="t-ojo"><circle cx="320" cy="104" r="56"/></clipPath>
</defs>
<rect width="640" height="360" fill="url(#t-pared)"/>
<g stroke="#0f1a26" stroke-width="2.5" opacity=".7"><path d="M80 0V292M160 0V292M240 0V292M320 0V292M400 0V292M480 0V292M560 0V292"/></g>
<g stroke="#6f8ca8" stroke-width="1" opacity=".22"><path d="M83 0V292M163 0V292M243 0V292M323 0V292M403 0V292M483 0V292M563 0V292"/></g>
<rect y="216" width="640" height="76" fill="#14213a" opacity=".55"/><rect y="212" width="640" height="6" fill="#4a6a8a"/>
<rect y="292" width="640" height="68" fill="url(#g-madera-osc)"/>
<path d="M0 318H640M0 342H640M120 292V360M300 292V360M470 292V360M600 292V360" stroke="#160b05" stroke-width="2.5" opacity=".8"/>
<rect y="288" width="640" height="6" fill="#7a5638"/>
${ALFOMBRA}

<circle cx="320" cy="112" r="72" fill="#000" opacity=".4" filter="url(#suave)"/>
<circle cx="320" cy="104" r="67" fill="url(#g-bronce)"/><circle cx="320" cy="104" r="58" fill="#3d2a10"/>
<g clip-path="url(#t-ojo)"><rect x="262" y="46" width="116" height="116" fill="url(#t-cielo)"/>
  <circle cx="348" cy="84" r="34" fill="url(#g-calido)" opacity=".9"/><circle cx="348" cy="84" r="12" fill="#fff6d8"/>
  <g fill="#fff"><circle cx="288" cy="68" r="1.5"/><circle cx="304" cy="82" r="1"/><circle cx="372" cy="62" r="1.2"/><circle cx="296" cy="96" r="1"/></g>
  <path d="M262 122Q290 112 320 122T380 122V162H262Z" fill="#0d3556"/><path d="M262 140Q292 130 322 140T380 140V162H262Z" fill="#082642"/>
  <path d="M342 126h14M338 134h22M341 142h16" stroke="#fff3cf" stroke-width="2" opacity=".5" stroke-linecap="round"/>
  <circle cx="320" cy="104" r="56" fill="url(#g-vidrio)"/></g>
<g transform="translate(320 104)" fill="#6f4616"><circle cy="-62" r="3"/><circle cy="-62" r="3" transform="rotate(45)"/><circle cy="-62" r="3" transform="rotate(90)"/><circle cy="-62" r="3" transform="rotate(135)"/><circle cy="-62" r="3" transform="rotate(180)"/><circle cy="-62" r="3" transform="rotate(225)"/><circle cy="-62" r="3" transform="rotate(270)"/><circle cy="-62" r="3" transform="rotate(315)"/></g>

<circle cx="92" cy="198" r="170" fill="url(#g-calido)"/>

<g class="obj" data-id="mapa" tabindex="0" role="button" aria-label="Mapa">
  <g filter="url(#sombra)"><rect x="50" y="52" width="150" height="104" rx="3" fill="url(#t-papel)"/></g>
  <path d="M62 132Q90 72 120 100T190 82V148H62Z" fill="#a9c79a" opacity=".9"/><path d="M62 124Q100 152 190 124" stroke="#5b8fb0" stroke-width="3" fill="none"/>
  <g stroke="#5b8fb0" stroke-width="1" opacity=".55"><path d="M70 140h24M104 144h30M146 140h30"/></g>
  <g transform="translate(176 132)"><circle r="12" fill="none" stroke="#7a4a2a" stroke-width="1.5"/><path d="M0 -12L3 0L0 12L-3 0Z" fill="#c0392b"/><path d="M-12 0L0 -3L12 0L0 3Z" fill="#7a4a2a"/></g>
  <g stroke="#5a3a1a" stroke-width="2"><path d="M80 96V74M110 112V90M140 96V74M164 108V86M96 132V110"/></g>
  <g fill="#e0483c"><path d="M80 74h14l-14 6zM110 90h14l-14 6zM140 74h14l-14 6zM164 86h14l-14 6zM96 110h14l-14 6z"/></g>
  <g fill="#8a1f16"><circle cx="56" cy="58" r="3"/><circle cx="194" cy="58" r="3"/><circle cx="56" cy="150" r="3"/><circle cx="194" cy="150" r="3"/></g>
  <rect class="halo" x="44" y="46" width="162" height="116" rx="8"/>
</g>
<g class="obj" data-id="reloj" tabindex="0" role="button" aria-label="Reloj">
  <circle cx="500" cy="112" r="48" fill="#000" opacity=".4" filter="url(#suave)"/>
  <circle cx="500" cy="104" r="48" fill="url(#g-bronce)"/><circle cx="500" cy="104" r="40" fill="url(#t-cara)"/>
  <g transform="translate(500 104)" stroke="#3b2a1a" stroke-width="2.5" stroke-linecap="round"><path d="M0 -36V-30"/><path d="M0 -36V-30" transform="rotate(30)"/><path d="M0 -36V-30" transform="rotate(60)"/><path d="M0 -36V-30" transform="rotate(90)"/><path d="M0 -36V-30" transform="rotate(120)"/><path d="M0 -36V-30" transform="rotate(150)"/><path d="M0 -36V-30" transform="rotate(180)"/><path d="M0 -36V-30" transform="rotate(210)"/><path d="M0 -36V-30" transform="rotate(240)"/><path d="M0 -36V-30" transform="rotate(270)"/><path d="M0 -36V-30" transform="rotate(300)"/><path d="M0 -36V-30" transform="rotate(330)"/></g>
  <g font-family="Cinzel,serif" font-size="9" font-weight="700" fill="#3b2a1a" text-anchor="middle"><text x="500" y="82">XII</text><text x="526" y="107">III</text><text x="500" y="132">VI</text><text x="474" y="107">IX</text></g>
  <path d="M500 104H478" stroke="#2a1d10" stroke-width="5" stroke-linecap="round"/><path d="M500 104V74" stroke="#2a1d10" stroke-width="3.5" stroke-linecap="round"/><circle cx="500" cy="104" r="4" fill="#c0392b"/>
  <circle cx="500" cy="104" r="40" fill="url(#g-vidrio)"/>
  <circle class="halo" cx="500" cy="104" r="58"/>
</g>
${FRASCO}
<g class="obj" data-id="cajon" tabindex="0" role="button" aria-label="Cajón con candado">
  <rect x="44" y="224" width="252" height="12" rx="3" fill="url(#g-madera)" filter="url(#sombra)"/>
  <rect x="52" y="236" width="236" height="56" fill="url(#g-madera-osc)"/>
  <rect x="64" y="244" width="212" height="40" rx="3" fill="url(#g-madera)" stroke="#2a190e" stroke-width="2"/>
  <rect x="150" y="256" width="40" height="8" rx="4" fill="url(#g-bronce)"/>
  <path d="M164 270v-4a6 6 0 0 1 12 0v4" stroke="#d9dde4" stroke-width="3" fill="none"/><rect x="158" y="268" width="24" height="16" rx="3" fill="url(#g-bronce)" stroke="#6f4616" stroke-width="1.5"/><circle cx="170" cy="275" r="2" fill="#3a230c"/>
  <g transform="translate(88 224)"><rect x="-12" y="-6" width="24" height="6" rx="2" fill="url(#g-bronce)"/><path d="M-9 -6Q-14 -26 0 -26T9 -6Z" fill="#bfe3f2" fill-opacity=".35" stroke="#d9e8f0" stroke-width="1.5"/><path class="llama" d="M0 -8Q-6 -16 0 -24Q6 -16 0 -8Z" fill="#ffd25e"/></g>
  <g fill="#f3e5b6"><rect x="220" y="216" width="40" height="8" rx="1"/><rect x="224" y="211" width="34" height="6" rx="1" fill="#e3d3a0"/></g>
  <rect class="halo" x="44" y="198" width="252" height="100" rx="6"/>
</g>`
  },

  biblioteca:{
    meta:"Descifrá el mensaje de la pizarra",
    nombre:"La biblioteca del faro",tipo:"palabra",clave:"LAMPARA",sig:"bruma",premio:["lente"],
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
  <linearGradient id="b-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#412e4f"/><stop offset="1" stop-color="#1f1629"/></linearGradient>
  <radialGradient id="b-luz" cx="68%" cy="62%" r="55%"><stop offset="0" stop-color="#ffc857" stop-opacity=".42"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></radialGradient>
  <linearGradient id="b-tiza" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b4f41"/><stop offset="1" stop-color="#173126"/></linearGradient>
  <linearGradient id="b-pantalla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3aa078"/><stop offset="1" stop-color="#14523b"/></linearGradient>
  <linearGradient id="b-cono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></linearGradient>
  <radialGradient id="b-cristal"><stop offset="0" stop-color="#e6c06a"/><stop offset="1" stop-color="#a8742a"/></radialGradient>
</defs>
<rect width="640" height="360" fill="url(#b-pared)"/>
<g stroke="#fff" stroke-width="1" opacity=".05"><path d="M170 0V290M210 0V290M250 0V290M290 0V290M330 0V290M370 0V290M410 0V290M450 0V290"/></g>
<rect y="292" width="640" height="68" fill="url(#g-madera-osc)"/><path d="M0 320H640M0 344H640M110 292V360M290 292V360M470 292V360" stroke="#160b05" stroke-width="2.5" opacity=".8"/><rect y="288" width="640" height="6" fill="#7a5638"/>
${estante(10,24,150,268,4,3)}${estante(480,24,150,268,4,8)}
<path d="M412 214L346 236H486L440 214Z" fill="url(#b-cono)"/>
<g class="obj" data-id="pizarra" tabindex="0" role="button" aria-label="Pizarra">
  <rect x="176" y="40" width="222" height="108" rx="5" fill="url(#g-madera)" filter="url(#sombra)"/>
  <rect x="186" y="50" width="202" height="88" fill="url(#b-tiza)"/>
  <text x="289" y="108" text-anchor="middle" font-family="Special Elite, monospace" font-size="36" letter-spacing="6" fill="#f2f2de" opacity=".28" transform="translate(2 2)">ODPSDUD</text>
  <text x="289" y="108" text-anchor="middle" font-family="Special Elite, monospace" font-size="36" letter-spacing="6" fill="#f2f2de">ODPSDUD</text>
  <rect x="196" y="140" width="184" height="6" rx="2" fill="url(#g-madera-osc)"/><rect x="330" y="137" width="22" height="4" rx="1" fill="#f2f2de" opacity=".8"/>
  <rect class="halo" x="168" y="32" width="238" height="124" rx="8"/>
</g>
<g class="obj" data-id="foto" tabindex="0" role="button" aria-label="Foto de Anselmo">
  <rect x="408" y="58" width="66" height="78" rx="3" fill="url(#g-bronce)" filter="url(#sombra)"/><rect x="415" y="65" width="52" height="64" fill="#a9d3e6"/>
  <path d="M415 108Q430 100 441 108T467 106V129H415Z" fill="#4f9a76"/>
  <circle cx="431" cy="92" r="6" fill="#f2c9a4"/><path d="M425 98H437L439 120H423Z" fill="#d9a441"/><path d="M425 86Q431 80 437 86Z" fill="#6a4a2a"/>
  <ellipse cx="452" cy="116" rx="9" ry="6" fill="#6b4a32"/><circle cx="460" cy="112" r="4" fill="#6b4a32"/><path d="M446 120v6M452 120v6M458 120v6" stroke="#6b4a32" stroke-width="3" stroke-linecap="round"/>
  <rect x="415" y="65" width="52" height="64" fill="url(#g-vidrio)"/>
  <rect class="halo" x="402" y="52" width="78" height="90" rx="6"/>
</g>
${alfombra([176,304],[484,304],[548,356],[112,356],["#1f4a3a","#3a2a14","#2a6a52","#c0392b","#e0b24a"])}
<g class="relieve"><path d="M498 34L512 292M522 34L536 292" stroke="url(#g-madera)" stroke-width="7" stroke-linecap="round" fill="none"/></g>
<g stroke="#5a3a22" stroke-width="5" stroke-linecap="round">${[70,110,150,190,230,268].map(y=>`<path d="M${498+(y-34)*.055} ${y}H${522+(y-34)*.055}"/>`).join("")}</g>
<path d="M470 34H560" stroke="url(#g-bronce)" stroke-width="4"/>
<g aria-hidden="true"><ellipse cx="84" cy="299" rx="34" ry="5" fill="#000" opacity=".4"/>
<rect x="58" y="286" width="52" height="12" rx="2" fill="#7b2a3a"/><rect x="58" y="287" width="52" height="2" fill="#fff" opacity=".2"/><rect x="64" y="275" width="42" height="11" rx="2" fill="#34506e"/><rect x="64" y="276" width="42" height="2" fill="#fff" opacity=".2"/><rect x="70" y="265" width="34" height="10" rx="2" fill="#c79a3a"/><rect x="70" y="266" width="34" height="2" fill="#fff" opacity=".25"/>
<path d="M58 292h52M64 280h42M70 270h34" stroke="#f3e8cb" stroke-width="1.4" opacity=".6"/></g>
<rect x="190" y="236" width="270" height="56" fill="url(#g-madera-osc)"/>
<rect x="184" y="230" width="282" height="12" rx="3" fill="url(#g-madera)" filter="url(#sombra)"/>
<g class="obj" data-id="disco" tabindex="0" role="button" aria-label="Disco de cifrado">
  <path d="M246 232H278L270 218H254Z" fill="url(#g-bronce)"/>
  <circle cx="262" cy="190" r="46" fill="url(#g-bronce)" stroke="#6f4616" stroke-width="3" filter="url(#sombra)"/>
  ${ruedaLetras(262,190,38)}
  <circle cx="262" cy="190" r="30" fill="url(#b-cristal)" stroke="#6f4616" stroke-width="2.5"/>
  <g stroke="#6f4616" stroke-width="2"><path d="M262 164V176M262 204V216M236 190H248M276 190H288M244 172l8 8M272 200l8 8M244 208l8-8M272 180l8-8"/></g>
  <circle cx="262" cy="190" r="6" fill="#6f4616"/><circle cx="262" cy="190" r="2.5" fill="#ffe6a8"/>
  <rect class="halo" x="206" y="134" width="112" height="112" rx="16"/>
</g>
<g class="obj" data-id="libro" tabindex="0" role="button" aria-label="Libro">
  <path d="M312 242Q332 232 352 237V251Q332 245 312 256Z" fill="#f3e8cb" stroke="#8a5a2a" stroke-width="2"/>
  <path d="M352 237Q372 232 392 242V256Q372 245 352 251Z" fill="#e8dcb8" stroke="#8a5a2a" stroke-width="2"/>
  <g stroke="#8a7a58" stroke-width="1.2"><path d="M320 244Q334 238 346 241M320 249Q334 243 346 246M358 241Q370 238 384 244M358 246Q370 243 384 249"/></g>
  <rect class="halo" x="304" y="224" width="96" height="42" rx="8"/>
</g>
<g>
  <path d="M424 232V212" stroke="#8a6a2a" stroke-width="3"/><rect x="410" y="230" width="28" height="6" rx="2" fill="url(#g-bronce)"/>
  <path d="M404 214Q424 192 444 214Z" fill="url(#b-pantalla)"/>
</g>
<circle cx="430" cy="214" r="90" fill="url(#g-calido)" opacity=".7"/>`
  },

  lampara:{
    meta:"Volvé a encender la lámpara",
    nombre:"La sala de la lámpara",tipo:"lampara",faroAyuda:true,sig:"bruma",secuencia:["azul","amarillo","rojo","verde"],
    victoria:"¡Los cuatro cristales se encienden uno tras otro y la lámpara estalla en luz!",
    ayudas:[
      "Hay un cofre con candado en la esquina. Seleccioná la llave en tu mochila y tocá el cofre.",
      "La lente va en el centro de la lámpara. Seleccionala en la mochila y tocá la lámpara.",
      "Ninguna pista dice el orden completo: juntá lo que dicen el cofre y la ventana. Uno marca cuál va primero, el otro cuál va último y cuáles van en el medio."
    ],
    objetos:{
      ventana:{nom:"Ventana",txt:"Tres barcos dan vueltas, perdidos. Sus faroles son de colores. Alguien dejó escrito en el vidrio: «El barco dorado entra antes que el rojo, y el verde entra último, pegado a las rocas.»",nota:"Ventana: el dorado (amarillo) va antes que el rojo; el verde va último."},
      vitral:{nom:"Vitral",txt:"Un vitral de cuatro cristales: rojo, azul, verde y amarillo. Parece esperar un orden, pero el vitral no dice cuál."},
      cofre:{nom:"Cofre",txt:"Un cofre con un candado de bronce. Necesitás una llave.",txtAbierto:"El cofre está abierto. Dentro hay una nota: «La lámpara despierta primero con el color del mar.»",nota:"",usa:{item:"llave",fx:"abrirCofre"}},
      lampara:{nom:"Lámpara",txt:"El centro de la lámpara está vacío: falta la lente.",txtLente:"La lente está en su lugar. Ahora falta encender los cristales en el orden correcto.",usa:{item:"lente",fx:"ponerLente"}}
    },
    svg:`
<defs>
  <linearGradient id="l-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040815"/><stop offset="1" stop-color="#17386a"/></linearGradient>
  <radialGradient id="l-pared" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#1f3a5e"/><stop offset="1" stop-color="#0a1322"/></radialGradient>
  <radialGradient id="l-halo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
  <radialGradient id="l-lente" cx="40%" cy="38%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#cfeaff" stop-opacity=".7"/><stop offset="1" stop-color="#6fb0e8" stop-opacity=".55"/></radialGradient>
  <linearGradient id="l-piedra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6c86"/><stop offset="1" stop-color="#2d3a50"/></linearGradient>
  <pattern id="l-sillar" width="80" height="36" patternUnits="userSpaceOnUse"><path d="M0 0H80M0 18H80M0 0V18M40 18V36M0 36H80" stroke="#08101d" stroke-width="2" fill="none" opacity=".5"/></pattern>
  <pattern id="l-baldosa" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" fill="#262538"/><rect width="24" height="12" fill="#323149"/><rect x="24" y="12" width="24" height="12" fill="#323149"/></pattern>
  <linearGradient id="l-rojo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a6b"/><stop offset="1" stop-color="#b3261c"/></linearGradient>
  <linearGradient id="l-azul" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fb2ff"/><stop offset="1" stop-color="#1f56b0"/></linearGradient>
  <linearGradient id="l-verde" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fe0a8"/><stop offset="1" stop-color="#1b7d52"/></linearGradient>
  <linearGradient id="l-amarillo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#c78f12"/></linearGradient>
</defs>
<rect width="640" height="360" fill="url(#l-pared)"/><rect width="640" height="292" fill="#5a6c86" opacity=".22" filter="url(#rugoso)"/><rect width="640" height="292" fill="url(#l-sillar)"/>
<g stroke="#2a3a52" stroke-width="7" fill="none" stroke-linecap="round"><path d="M180 0V70H236M640 22H560"/></g><g fill="url(#g-bronce)"><circle cx="180" cy="70" r="6"/><circle cx="236" cy="70" r="5"/><circle cx="560" cy="22" r="5"/></g>
<rect y="292" width="640" height="68" fill="url(#l-baldosa)"/><rect y="288" width="640" height="6" fill="#4a5d77"/>
${alfombra([196,304],[452,304],[512,356],[136,356],["#1f3a5e","#14233a","#2a5a8a","#c0392b","#d6a24a"])}
<path d="M470 292L424 340H560L600 292Z" fill="#e0483c" opacity=".12"/><path d="M510 292L486 330H640L640 292Z" fill="#2a7de1" opacity=".1"/>
<g class="obj" data-id="ventana" tabindex="0" role="button" aria-label="Ventana">
  <path d="M40 292V122Q40 56 104 56Q168 56 168 122V292Z" fill="url(#l-cielo)"/>
  <circle cx="132" cy="110" r="26" fill="url(#l-halo)" opacity=".5"/><circle cx="132" cy="110" r="9" fill="#fff4d2"/>
  <g fill="#fff"><circle cx="70" cy="90" r="1.4"/><circle cx="92" cy="130" r="1"/><circle cx="150" cy="150" r="1.2"/><circle cx="64" cy="170" r="1"/></g>
  <circle cx="76" cy="214" r="3" fill="#ffd27a"/><circle cx="126" cy="188" r="3" fill="#ff6b5e"/><circle cx="98" cy="252" r="3" fill="#7fe0a8"/>
  <circle cx="76" cy="214" r="12" fill="#ffd27a" opacity=".3"/><circle cx="126" cy="188" r="12" fill="#ff6b5e" opacity=".3"/><circle cx="98" cy="252" r="12" fill="#7fe0a8" opacity=".3"/>
  <path d="M44 264Q72 252 104 264T164 264V292H44Z" fill="#0b2f56"/>
  <path d="M104 56V292M40 160H168" stroke="#4a5d77" stroke-width="4"/>
  <path d="M40 292V122Q40 56 104 56Q168 56 168 122V292Z" fill="none" stroke="url(#l-piedra)" stroke-width="12"/>
  <path d="M48 292V124Q48 66 104 66Q160 66 160 124V292Z" fill="url(#g-vidrio)" opacity=".5"/>
  <path class="halo" d="M32 296V122Q32 48 104 48Q176 48 176 122V296Z"/>
</g>
<g class="obj" data-id="vitral" tabindex="0" role="button" aria-label="Vitral de colores">
  <rect x="466" y="52" width="138" height="138" rx="5" fill="url(#l-piedra)" filter="url(#sombra)"/>
  <rect x="476" y="62" width="58" height="58" fill="url(#l-rojo)"/><rect x="540" y="62" width="54" height="58" fill="url(#l-azul)"/><rect x="540" y="126" width="54" height="54" fill="url(#l-verde)"/><rect x="476" y="126" width="58" height="54" fill="url(#l-amarillo)"/>
  <path d="M537 62V180M476 123H594" stroke="#1a1208" stroke-width="5"/>
  <rect x="476" y="62" width="118" height="118" fill="url(#g-vidrio)"/>
  <rect class="halo" x="458" y="44" width="154" height="154" rx="9"/>
</g>
<g class="obj" data-id="cofre" tabindex="0" role="button" aria-label="Cofre con candado">
  <rect x="470" y="254" width="130" height="40" rx="4" fill="url(#g-madera)" stroke="#2a190e" stroke-width="3" filter="url(#sombra)"/>
  <path d="M470 256Q470 222 535 222Q600 222 600 256Z" fill="url(#g-madera)" stroke="#2a190e" stroke-width="3"/>
  <rect x="486" y="226" width="12" height="68" fill="url(#g-bronce)"/><rect x="572" y="226" width="12" height="68" fill="url(#g-bronce)"/><rect x="470" y="250" width="130" height="8" fill="url(#g-bronce)"/>
  <rect x="518" y="240" width="34" height="30" rx="5" fill="url(#g-bronce)" stroke="#6f4616" stroke-width="2"/>
  <rect id="candado" x="527" y="246" width="16" height="16" rx="3" fill="#ffc857" stroke="#7a4f1b" stroke-width="2"/><circle cx="535" cy="253" r="2" fill="#3a230c"/>
  <rect class="halo" x="462" y="214" width="146" height="86" rx="8"/>
</g>
<g class="obj" data-id="lampara" tabindex="0" role="button" aria-label="Lámpara del faro">
  <rect x="244" y="272" width="152" height="22" rx="3" fill="url(#l-piedra)"/><rect x="262" y="250" width="116" height="24" rx="3" fill="url(#l-piedra)"/>
  <rect x="294" y="206" width="52" height="46" fill="url(#g-bronce)"/><rect x="288" y="200" width="64" height="10" rx="3" fill="url(#g-bronce)"/>
  <circle cx="320" cy="160" r="64" fill="url(#g-bronce)" filter="url(#sombra)"/><circle cx="320" cy="160" r="52" fill="#0c1626"/>
  <circle cx="320" cy="160" r="46" fill="none" stroke="#8fa6c0" stroke-width="2" stroke-dasharray="6 6"/>
  <g id="lenteLista" display="none">
    <circle cx="320" cy="160" r="48" fill="url(#l-lente)"/>
    <g fill="none" stroke="#fff" stroke-width="2" opacity=".7"><circle cx="320" cy="160" r="36"/><circle cx="320" cy="160" r="24"/><circle cx="320" cy="160" r="12"/></g>
    <path d="M320 112V208M272 160H368M286 126L354 194M354 126L286 194" stroke="#fff" stroke-width="1" opacity=".4"/>
    <path d="M292 140Q302 124 320 122" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
  </g>
  <g id="luz" display="none"><circle cx="320" cy="160" r="220" fill="url(#l-halo)"/><g class="rayos"><path d="M320 160L640 60V120Z M320 160L0 60V120Z" fill="#ffe9a8" opacity=".5"/></g></g>
  <circle class="halo" cx="320" cy="160" r="76"/>
</g>`
  }
};
