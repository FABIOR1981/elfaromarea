/* Ilustraciones pintadas. En las salas, las zonas están en el sistema 640x360 de la escena */
const pintura=(nombre,alt,encuadre="xMidYMid")=>()=>`<svg viewBox="0 0 1376 768" preserveAspectRatio="${encuadre} slice" role="img" aria-label="${alt}"><image href="img/${nombre}.webp" width="1376" height="768"/></svg>`;

Object.assign(escenas,{
  titulo:pintura("faro-tormenta","Un faro encendido sobre las rocas, de noche","xMidYMin"),
  faroEncendido:pintura("faro-tormenta","El faro encendido sobre el mar","xMidYMin"),
  biblioteca:pintura("biblioteca","La biblioteca del faro, con una ventana al mar de noche"),
  cuevaPerla:pintura("cueva-perla","Una perla brilla dentro de una concha en la cueva del mar"),
  carta:pintura("sala-senales","La mesa de la torre con una carta, frente al faro encendido"),
  faroEstrella:pintura("faro-tormenta","El faro encendido bajo la luna","xMidYMin"),
  anselmoPuerta:pintura("anselmo-puerta","Anselmo en la puerta del faro, con un farol en la mano")
});
historia.cueva_sal.arte="cuevaPerla";
historia.f_farera.arte="anselmoPuerta";

(()=>{
  // Toma un objeto del dibujo vectorial y lo ubica sobre la pintura
  const pieza=(sala,id,[x,y,w],[X,Y,W])=>{
    const el=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${sala.svg}</svg>`,"image/svg+xml").querySelector(`[data-id="${id}"]`);
    const k=W/w;
    return `<g class="sobre" transform="translate(${X-x*k} ${Y-y*k}) scale(${k})">${new XMLSerializer().serializeToString(el)}</g>`;
  };
  const zona=(sala,id,[x,y,w,h])=>`<g class="obj zona" data-id="${id}" tabindex="0" role="button" aria-label="${sala.objetos[id].nom}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/><rect class="halo" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></g>`;
  const pinta=(sala,nombre,capas)=>{
    const defs=(sala.svg.match(/<defs>[\s\S]*?<\/defs>/g)||[]).join("");
    const img=`href="img/${nombre}.webp" preserveAspectRatio="none"`;
    sala.svg=`${defs}<image ${img} x="-320" y="-180" width="1280" height="720" opacity=".3"/><image ${img} x="0" y="0" width="640" height="360"/>${capas.join("")}`;
    delete sala.ext;
  };

  const {taller,biblioteca,senales}=salas;

  taller.meta="Abrí el baúl del farero";
  taller.victoria="¡Clic! El candado se abre y dentro del baúl aparece una llave de bronce.";
  Object.assign(taller.objetos.cajon,{
    nom:"Baúl",
    txt:"El baúl está trabado con un candado de tres números. Pegada en la tapa hay una nota: «Primero lo que muestra por dónde ir, después lo que dice cuándo salir, y al final lo que trae el mar.»",
    nota:"Baúl: por dónde ir, cuándo salir, lo que trae el mar."
  });
  pinta(taller,"taller",[
    pieza(taller,"mapa",[44,46,162],[285,14,108]),
    pieza(taller,"reloj",[442,46,116],[418,18,66]),
    pieza(taller,"caracoles",[454,158,94],[290,126,48]),
    zona(taller,"cajon",[2,184,178,140])
  ]);

  pinta(biblioteca,"biblioteca",[
    pieza(biblioteca,"pizarra",[168,32,238],[10,8,134]),
    pieza(biblioteca,"foto",[402,52,78],[261,44,40]),
    zona(biblioteca,"libro",[76,262,124,48]),
    zona(biblioteca,"disco",[206,288,48,36])
  ]);

  pinta(senales,"sala-senales",[
    zona(senales,"ventana",[10,6,276,190]),
    pieza(senales,"tabla",[232,52,186],[346,76,84]),
    zona(senales,"libro",[232,224,74,46]),
    pieza(senales,"linterna",[466,230,106],[556,296,62])
  ]);
})();
