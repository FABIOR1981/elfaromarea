/* Ilustraciones pintadas. En las salas, las zonas están en el sistema 640x360 de la escena */
const pintura=(nombre,alt,encuadre="xMidYMid")=>()=>`<svg viewBox="0 0 1376 768" preserveAspectRatio="${encuadre} slice" role="img" aria-label="${alt}"><image href="img/${nombre}.webp" width="1376" height="768" preserveAspectRatio="xMidYMid slice"/></svg>`;

Object.entries({
  titulo:["faro-tormenta","Un faro encendido sobre las rocas, de noche","xMidYMin"],
  faroEncendido:["faro-tormenta","El faro encendido sobre el mar","xMidYMin"],
  faroEstrella:["faro-tormenta","El faro encendido bajo la luna","xMidYMin"],
  faroApagado:["faro-apagado","El faro apagado entre la niebla","xMidYMin"],
  puertaTaller:["puerta-taller","La puerta del taller, con un farol y una cuerda colgados"],
  biblioteca:["biblioteca","La biblioteca del faro, con una ventana al mar de noche"],
  pasadizo:["pasadizo","Un pasadizo de piedra con un cofre al fondo"],
  cuevaMar:["entrada-cueva","La entrada de una cueva inundada por la marea"],
  cuevaPerla:["cueva-perla","Una perla brilla dentro de una concha en la cueva del mar"],
  brumaLlega:["bruma-bote","Bruma llega remando entre las rocas"],
  puertaFaro:["puerta-faro","La puerta del faro, cerrada"],
  camarote:["camarote","El camarote de Bruma"],
  mirador:["mirador","Desde la torre se ven barcos perdidos"],
  trepada:["trepada","Una cuerda cuelga por fuera de la torre"],
  tormenta:["tormenta","El faro en medio de la tormenta"],
  faroBote:["pesquero-puerto","El pesquero entra al puerto a salvo"],
  carta:["sala-senales","La mesa de la torre con una carta, frente al faro encendido"],
  viaje:["bote-luz","Un bote rumbo a una luz lejana"],
  escuela:["escuela","La escuela de navegantes al amanecer"],
  bocaCueva:["anselmo-cueva","Anselmo espera con su farol en la cueva"],
  escondite:["anselmo-cueva","Anselmo en su escondite bajo el faro"],
  canal:["canal","Una cuerda atrapa el bote de Bruma entre las rocas"],
  alianza:["gaviota-amanecer","El Gaviota Gris vuelve a navegar al amanecer"],
  tesoro:["isla-perla","Un cofre con una perla en una isla"],
  otroFaro:["dos-faros","Dos faros iguales entre la niebla"],
  anselmoPuerta:["anselmo-puerta","Anselmo en la puerta del faro, con un farol en la mano"]
}).forEach(([clave,datos])=>{escenas[clave]=pintura(...datos)});
historia.cueva_sal.arte="cuevaPerla";
historia.f_farera.arte="anselmoPuerta";

Object.keys(retratos).forEach(k=>{retratos[k]=()=>`<image href="img/retrato-${k}.webp" width="100" height="100"/>`});

(()=>{
  const imagen=(nombre,[x,y,w,h],extra="")=>`<image href="img/${nombre}.webp" x="${x}" y="${y}" width="${w}" height="${h}"${extra}/>`;
  const fondo=(nombre,velo=0)=>`${imagen(nombre,[-320,-180,1280,720],' preserveAspectRatio="none" opacity=".3"')}${imagen(nombre,[0,0,640,360],' preserveAspectRatio="none"')}${velo?`<rect x="0" y="0" width="640" height="360" fill="#050b16" opacity="${velo}"/>`:""}`;
  const toque=(sala,id,[x,y,w,h],dibujo="")=>`<g class="obj zona" data-id="${id}" tabindex="0" role="button" aria-label="${sala.objetos[id].nom}">${dibujo}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/><rect class="halo" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></g>`;
  const objeto=(sala,id,nombre,caja,extra="")=>toque(sala,id,caja,`<g class="sobre">${imagen(nombre,caja)}${extra}</g>`);
  const arma=(sala,nombre,capas,defs="")=>{
    sala.svg=defs+fondo(nombre)+capas.join("");
    delete sala.ext;
  };

  const {taller,biblioteca,senales,lampara,cueva,camarote,haz}=salas;

  taller.meta="Abrí el baúl del farero";
  taller.victoria="¡Clic! El candado se abre y dentro del baúl aparece una llave de bronce.";
  Object.assign(taller.objetos.cajon,{
    nom:"Baúl",
    txt:"El baúl está trabado con un candado de tres números. Pegada en la tapa hay una nota: «Primero lo que muestra por dónde ir, después lo que dice cuándo salir, y al final lo que trae el mar.»",
    nota:"Baúl: por dónde ir, cuándo salir, lo que trae el mar."
  });
  arma(taller,"taller",[
    objeto(taller,"mapa","mapa",[284,12,112,101]),
    objeto(taller,"reloj","reloj",[416,16,70,70]),
    objeto(taller,"caracoles","frasco",[292,116,38,56]),
    toque(taller,"cajon",[2,184,178,140])
  ]);

  arma(biblioteca,"biblioteca",[
    objeto(biblioteca,"pizarra","pizarra",[8,6,116,116],'<text x="66" y="70" text-anchor="middle" font-family="Special Elite,monospace" font-size="17" letter-spacing="1.5" fill="#f2f2de">ODPSDUD</text>'),
    objeto(biblioteca,"foto","foto-anselmo",[256,34,66,66]),
    toque(biblioteca,"libro",[76,262,124,48]),
    toque(biblioteca,"disco",[206,288,48,36])
  ]);

  const tabla=[["A",".-"],["E","."],["M","--"],["N","-."],["O","---"],["R",".-."],["S","..."]]
    .map(([letra,codigo],i)=>`<text x="362" y="${83+i*13}" font-family="Special Elite,monospace" font-size="11" font-weight="700" fill="#3a2410">${letra}</text><g transform="translate(380 ${79+i*13}) scale(.62)">${morseSVG(codigo,0,0,18)}</g>`).join("");
  arma(senales,"sala-senales",[
    toque(senales,"ventana",[10,6,276,190]),
    objeto(senales,"tabla","pergamino",[342,56,104,113],tabla),
    toque(senales,"libro",[232,224,74,46]),
    objeto(senales,"linterna","linterna",[566,262,52,82])
  ]);

  // La pintura trae la lámpara encendida: se oscurece hasta resolver la sala
  const farol=([x,color])=>`<circle cx="${x}" cy="164" r="7" fill="${color}" opacity=".45"/><circle cx="${x}" cy="164" r="2.6" fill="${color}"/>`;
  arma(lampara,"sala-lampara",[
    toque(lampara,"vitral",[52,48,118,130]),
    toque(lampara,"ventana",[400,36,216,200],[[481,"#ffd23f"],[527,"#ff4a3a"],[563,"#3ee07a"]].map(farol).join("")),
    toque(lampara,"cofre",[48,200,180,136],'<circle id="candado" cx="179" cy="287" r="9" fill="none" opacity=".8"/>'),
    toque(lampara,"lampara",[282,36,96,294],`<ellipse id="apagada" cx="330" cy="116" rx="40" ry="50" fill="url(#p-sombra)"/>
      <g id="lenteLista" display="none"><circle cx="330" cy="118" r="26" fill="#cfeaff" opacity=".55" stroke="#fff" stroke-width="2"/></g>`),
    '<g id="luz" display="none"><circle cx="330" cy="116" r="220" fill="url(#p-halo)"/></g>'
  ],`<defs><radialGradient id="p-sombra"><stop offset=".55" stop-color="#0a1220" stop-opacity=".88"/><stop offset="1" stop-color="#0a1220" stop-opacity="0"/></radialGradient>
    <radialGradient id="p-halo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>`);

  cueva.luz=[262,300];
  arma(cueva,"cueva-mar",[
    toque(cueva,"sol",[50,66,128,150]),
    toque(cueva,"ola",[448,60,146,170]),
    toque(cueva,"grieta",[206,216,108,126]),
    toque(cueva,"charco",[330,238,160,68])
  ]);

  camarote.luz=[214,130];
  arma(camarote,"camarote",[
    toque(camarote,"canones",[40,128,124,116]),
    toque(camarote,"canones",[500,128,124,116]),
    toque(camarote,"candelabro",[172,96,80,138]),
    toque(camarote,"baul",[258,118,134,82]),
    toque(camarote,"mapa",[212,206,176,76]),
    toque(camarote,"catalejo",[390,196,116,80])
  ]);

  haz.svg=`${fondo("tormenta")}<g id="hazG"></g>`;
  HAZ.lampara.splice(0,2,101,41);

  [["deposito","deposito"],["maquinas","sala-maquinas"],["espejos","puerta-torre"],["foto","biblioteca",.55],["foto_puerta","puerta-faro",.45],["carta","sala-senales",.55]]
    .forEach(([clave,nombre,velo])=>{
      salas[clave].svg=`${fondo(nombre,velo)}<g id="juego"></g>`;
      delete salas[clave].ext;
    });

  const montaBarco=()=>{
    const ANCHO=101,ALTO=90,casillas=Array.from({length:12},(_,i)=>({x:118+(i%4)*ANCHO,y:44+Math.floor(i/4)*ALTO,w:ANCHO,h:ALTO}));
    const trozos=casillas.map((c,i)=>`<clipPath id="foto-${i}"><rect width="${ANCHO}" height="${ALTO}"/></clipPath>
      <g clip-path="url(#foto-${i})"><g transform="translate(${118-c.x} ${44-c.y})">${imagen("gaviota-gris",[0,0,404,270],' preserveAspectRatio="none"')}
      <text x="214" y="254" text-anchor="middle" font-size="19" font-weight="700" fill="#fff4d2" stroke="#10131c" stroke-width="4" paint-order="stroke">GAVIOTA GRIS</text></g></g>`);
    intercambio(trozos,casillas,[7,2,11,4,0,9,5,10,1,3,8,6],"Pedazo de foto");
  };
  [salas.foto,salas.foto_puerta].forEach(s=>{
    s.monta=montaBarco;
    s.ayudas=[
      "Arrastrá un pedazo sobre otro para cambiarlos de lugar.",
      "Arriba va el cielo: la luna queda en el segundo lugar de la primera fila.",
      "El faro lejano va a la izquierda, en la fila del medio. El nombre del barco, abajo."
    ];
  });
})();

/* Mapa del recorrido: pergamino con trazos de tinta y cada lugar como una miniatura pintada */
(()=>{
  const MINIATURAS={lampara:"sala-lampara",biblioteca:"biblioteca",taller:"taller",puerta:"puerta-faro",muelle:"bruma-bote",pasadizo:"pasadizo",cueva:"cueva-mar",vecino:"dos-faros"};
  const olas=[[40,540],[130,566],[470,420],[505,470],[60,420],[480,330]].map(([x,y])=>`M${x} ${y}q14 -10 28 0t28 0`).join("");
  const PAPEL=`<rect width="600" height="600" fill="#2b1b10"/>
    <image href="img/pergamino.webp" x="-18" y="-34" width="636" height="660" preserveAspectRatio="none"/>
    <g fill="none" stroke="#6b4722" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".55">
      <path d="M236 405L260 105H340L364 405M250 101H350M274 101V62H326V101M262 62L300 30L338 62M246 304H354M254 202H346"/>
      <path d="M52 505Q90 455 150 438T236 405H364Q440 420 470 478T555 530"/>
      <path d="M462 262Q515 238 570 262"/><path d="${olas}"/>
    </g>
    <g transform="translate(84 112)" fill="none" stroke="#6b4722" stroke-width="2.5" opacity=".7"><circle r="34"/><path d="M0 -46L8 -8L46 0L8 8L0 46L-8 8L-46 0L-8 -8Z"/><text y="-52" text-anchor="middle" fill="#6b4722" stroke="none" font-size="20" font-weight="700">N</text></g>`;

  const base=islaSVG;
  islaSVG=visitas=>base(visitas).replace(ISLA,PAPEL);

  lugarSVG=(id,{visto,actual,pendiente})=>{
    const L=LUGARES[id],ancho=Math.max(104,L.nom.length*12.5+24);
    if(!visto)return `<g class="lugar oculto" transform="translate(${L.x} ${L.y})" aria-hidden="true"><circle r="30" fill="#c9ad73" stroke="#6b4722" stroke-width="2" stroke-dasharray="5 5"/><text y="11" text-anchor="middle" class="m-duda">?</text></g>`;
    return `<g class="lugar${actual?" aqui":""}" data-lugar="${id}" transform="translate(${L.x} ${L.y})" tabindex="0" role="button" aria-label="${L.nom}${actual?", estás acá":""}${pendiente?", quedan caminos por probar":""}">
      ${actual?'<circle class="m-aqui" r="42"/>':""}
      <clipPath id="mini-${id}"><circle r="33"/></clipPath>
      <image href="img/${MINIATURAS[id]}.webp" x="-59" y="-33" width="118" height="66" preserveAspectRatio="xMidYMid slice" clip-path="url(#mini-${id})"/>
      <circle class="m-disco" r="33"/>
      <rect x="${-ancho/2}" y="35" width="${ancho}" height="28" rx="6" class="m-cartel"/><text y="55" text-anchor="middle" class="m-nom">${L.nom}</text>
      ${pendiente?'<g transform="translate(28 -26)"><circle r="12" class="m-aviso"/><text y="6" text-anchor="middle" class="m-signo">!</text></g>':""}
    </g>`;
  };
})();
