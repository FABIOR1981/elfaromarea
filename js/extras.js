/* Tercera parte: alerta de tormenta con minijuego del haz, y secretos de "nueva partida+" */
Object.assign(historia,{
  alerta:{habla:"aliado",animo:"miedo",
    arte:"torre",cap:"Tormenta sobre el mar",clima:"tormenta",
    txt:"La lámpara gira, pero el viento trae una tormenta. Un barco pesquero se acerca a las rocas sin ver el peligro. «¡Hay que guiarlo con el haz!», grita {al}. «¡Movelo vos, rápido!»",
    ops:[{t:"Tomar el mando de la lámpara",ir:"sala:haz"},{t:"Pedirle a {al} que te ayude a apuntar (más fácil)",pon:"facil",ir:"sala:haz"}]
  },
  salvado:{habla:"aliado",animo:"feliz",
    arte:"faroEncendido",cap:"El barco está a salvo",
    nota:"El barco pesquero llegó a puerto gracias a tu haz de luz.",
    txt:"El barco esquiva las rocas y entra al puerto entre aplausos. Pero en la oscuridad, un bote sin luces atraca en la isla y alguien alto sube la escalera.",
    ops:[{t:"Ir a ver quién es",ir:"bruma"},{t:"Saludar a los pescadores antes de ir",pon:"pescadores",ir:"bruma"}]
  },
  recuerdos:{habla:"anselmo",animo:"feliz",
    arte:"faroEncendido",cap:"Los recuerdos del faro",
    txt:"Apoyás la mano en la lente y el faro te muestra imágenes: Anselmo de joven, Bruma remando bajo la lluvia, y todos los chicos que van a ser faroleros después de vos. «Cada luz recuerda a quien la cuidó», susurra una voz.",
    ops:[{t:"Dejar que el faro te recuerde",ir:"f_recuerdos"},{t:"Guardar el secreto y volver",ir:"luz"}]
  },
  f_recuerdos:{arte:"faroAmanecer",cap:"Final 9 · La memoria del faro",fin:9,
    txt:"Desde esa noche, el faro guarda tu nombre junto al de Anselmo, el de Bruma y el de todos los que cuidaron la luz. Cada vez que alguien lo enciende, una estrella nueva aparece en el cielo: la tuya."}
});
historia.luz.ops.push({t:"✨ Pedirle al faro que te muestre sus recuerdos",si:"plus",ir:"recuerdos"});
salas.lampara.sig="alerta";
Object.assign(salas,{
  haz:{
    nombre:"La lámpara en la tormenta",tipo:"haz",intro:"Apuntá el haz hacia el barco y mantenelo encima hasta que la barra se llene.",sig:"salvado",musica:"tension",
    victoria:"¡El barco pasó entre las rocas y llegó al puerto! Tu pulso fue firme.",
    pon:"salvado",clima:"tormenta",ayudas:[
      "Mové el mouse o el dedo para apuntar el haz del faro. Mantenelo sobre el barco.",
      "Con el teclado podés usar las flechas ← →. En el celular, usá los botones de abajo.",
      "No hace falta apurarse: seguí al barco con calma y la barra se llena sola."
    ],
    objetos:{},
    svg:`<rect width="640" height="360" fill="#0a1426"/><rect y="215" width="640" height="145" fill="#0d2a44"/>
      <g class="olasHaz" opacity=".6" fill="none" stroke="#5aa9d6" stroke-width="2" stroke-linecap="round"><path d="M0 240q40-14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0"/><path d="M0 280q40-14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0"/></g>
      <path d="M440 216l44-30 40 28 50-24 66 26V230H440Z" fill="#06101c"/>
      <g id="hazG"></g>
      <g transform="translate(78 215)"><path d="M-26 0H26L17 -140H-17Z" fill="#eadfc4"/><path d="M-22 -40H22M-19 -90H19" stroke="#c4413a" stroke-width="22" opacity=".9"/><rect x="-16" y="-170" width="32" height="30" fill="#fff0b5" stroke="#2a2f3a" stroke-width="3"/><path d="M-22 -170H22L0 -192Z" fill="#2a2f3a"/></g>`
  }
});

historia.bruma.clima=historia.bruma_puerta.clima=historia.bruma_habla.clima="niebla";
salas.cueva.musica="cueva";
const MUSICA={bruma:"tension",bruma_habla:"tension",bruma_puerta:"tension",alerta:"tension",cueva_ent:"cueva",cueva_sal:"cueva",luz:"triunfo",camarote_fin:"misterio",senales_fin:"misterio"};
