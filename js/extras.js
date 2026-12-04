/* Tercera parte: alerta de tormenta con minijuego del haz, y secretos de "nueva partida+" */
Object.assign(historia,{
  alerta:{habla:"aliado",animo:"miedo",
    arte:"tormenta",cap:"Tormenta sobre el mar",clima:"tormenta",
    txt:"La lámpara gira, pero el viento trae una tormenta. Un barco pesquero se acerca a las rocas sin ver el peligro. «¡Hay que guiarlo con el haz!», grita {al}. «¡Movelo vos, rápido!»",
    ops:[{t:"Tomar el mando de la lámpara",ir:"sala:haz"},{t:"Pedirle a {al} que te ayude a apuntar (más fácil)",pon:"facil",ir:"sala:haz"}]
  },
  salvado:{habla:"aliado",animo:"feliz",
    arte:"faroBote",cap:"El barco está a salvo",
    nota:"Dos destellos desde las rocas: es el saludo de Anselmo.",
    txt:"El barco esquiva las rocas y entra al puerto entre aplausos. Abajo, junto al agua, un farol parpadea dos veces: es el saludo de Anselmo. Antes de que puedas contestar, un bote sin luces atraca en la isla y alguien alto sube la escalera.",
    ops:[{t:"Ir a ver quién es",ir:"bruma"},{t:"Saludar a los pescadores antes de ir",pon:"pescadores",ir:"bruma"}]
  },
  recuerdos:{habla:"anselmo",animo:"feliz",
    arte:"faroEncendido",cap:"Los recuerdos del faro",
    txt:"Apoyás la mano en la lente y el faro te muestra imágenes: Anselmo de joven, Bruma remando bajo la lluvia, y todos los chicos que van a cuidar el faro después de vos. «Cada luz recuerda a quien la cuidó», susurra una voz.",
    ops:[{t:"Dejar que el faro te recuerde",ir:"f_recuerdos"},{t:"Guardar el secreto y volver",ir:"luz"}]
  },
  f_recuerdos:{arte:"faroEstrella",cap:"Final 9 · La memoria del faro",fin:9,
    txt:"El faro guarda tu nombre junto al de Anselmo y al de todos los que cuidaron la luz. Entonces escuchás pasos en la escalera: es Anselmo, que sale de su escondite sonriendo. «Ahora el faro también te recuerda a vos», dice, y juntos miran aparecer una estrella nueva."}
});
historia.luz_quedar.ops.push({t:"✨ Pedirle al faro que te muestre sus recuerdos",si:"plus",ir:"recuerdos"});
salas.lampara.sig="alerta";
Object.assign(salas,{
  haz:{
    meta:"Guiá el barco hasta el puerto",
    nombre:"La lámpara en la tormenta",tipo:"haz",intro:"Apuntá el haz hacia el barco y mantenelo encima hasta que la barra se llene.",sig:"salvado",musica:"tension",
    victoria:"¡El barco pasó entre las rocas y llegó al puerto! Tu pulso fue firme.",
    pon:"salvado",clima:"tormenta",ayudas:[
      "Mové el mouse o el dedo para apuntar el haz del faro. Mantenelo sobre el barco.",
      "Con el teclado podés usar las flechas ← →. En el celular, usá los botones de abajo.",
      "No hace falta apurarse: seguí al barco con calma y la barra se llena sola."
    ],
    objetos:{},
    svg:`<defs>
        <linearGradient id="h-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05091a"/><stop offset="1" stop-color="#1c2f52"/></linearGradient>
        <linearGradient id="h-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16406a"/><stop offset="1" stop-color="#050f20"/></linearGradient>
        <radialGradient id="h-reflejo" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".35"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></radialGradient>
        <linearGradient id="h-torre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4ead2"/><stop offset=".6" stop-color="#cfc3a6"/><stop offset="1" stop-color="#8a8068"/></linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#h-cielo)"/>
      <g filter="url(#suave)"><g fill="#0b1426" opacity=".9"><ellipse cx="120" cy="40" rx="150" ry="30"/><ellipse cx="420" cy="26" rx="190" ry="34"/><ellipse cx="600" cy="70" rx="120" ry="26"/></g>
      <g fill="#243a5e" opacity=".55"><ellipse cx="260" cy="70" rx="130" ry="20"/><ellipse cx="520" cy="110" rx="110" ry="16"/></g></g>
      <rect y="215" width="640" height="145" fill="url(#h-mar)"/>
      <path d="M300 215H640V360H260Z" fill="url(#h-reflejo)"/>
      <g class="olasHaz" opacity=".6" fill="none" stroke="#5aa9d6" stroke-width="2" stroke-linecap="round"><path d="M0 240q40-14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0"/><path d="M0 280q40-14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0"/></g>
      <g class="olasHaz" opacity=".35" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M0 258q30-10 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/><path d="M0 318q30-10 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/></g>
      <path d="M440 216l44-30 40 28 50-24 66 26V232H440Z" fill="#0a1626" filter="url(#rugoso)"/><path d="M0 232Q40 220 80 230T170 228V250H0Z" fill="#0a1626" filter="url(#rugoso)"/>
      <path d="M440 232h200" stroke="#cfe6ff" stroke-width="3" stroke-dasharray="14 10" opacity=".45"/>
      <g id="hazG"></g>
      <g transform="translate(78 215)" class="relieve"><path d="M-26 0H26L17 -140H-17Z" fill="url(#h-torre)"/><path d="M-22 -40H22M-19 -90H19" stroke="#c4413a" stroke-width="22" opacity=".9"/><rect x="-16" y="-170" width="32" height="30" fill="#fff0b5" stroke="#2a2f3a" stroke-width="3"/><path d="M-22 -170H22L0 -192Z" fill="#2a2f3a"/></g>`
  }
});

historia.bruma.clima=historia.bruma_puerta.clima=historia.bruma_habla.clima="niebla";
salas.cueva.musica="cueva";
const MUSICA={luz_quedar:"triunfo",bruma:"tension",bruma_habla:"tension",bruma_puerta:"tension",alerta:"tension",cueva_ent:"cueva",cueva_sal:"cueva",luz:"triunfo",camarote_fin:"misterio",senales_fin:"misterio"};

/* Colores base de pared/techo (t) y piso/agua (b) de cada sala: sirven para extender la escena cuando la caja es más alta o ancha que 16:9 */
const EXT_SALAS={taller:{t:"#1a2a40",b:"#1a0f0b"},biblioteca:{t:"#2c2038",b:"#1a100b"},lampara:{t:"#15233a",b:"#191826"},cueva:{t:"#131c2b",b:"#07131f"},camarote:{t:"#2e1b11",b:"#1a0e08"},senales:{t:"#101b2e",b:"#1a110b"},haz:{t:"#060a1b",b:"#061326"}};
Object.entries(EXT_SALAS).forEach(([k,v])=>{salas[k].ext=v});
