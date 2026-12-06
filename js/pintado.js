/* Ilustraciones pintadas. En las salas, las zonas están en el sistema 640x360 de la escena */
/* Movimiento suave sobre las pinturas, solo con CSS: mar [x0,y0,x1,y1], cielo [y0,y1], luces y luna [x,y,radio] */
const VIDA={
  "faro-tormenta":{w:1376,h:768,mar:[[0,395,720,520],[0,520,470,600],[210,600,600,690]],cielo:[60,330],luces:[[921,123,95]],luna:[464,152,60]},
  "faro-apagado":{w:1376,h:768,mar:[[0,395,720,520],[0,520,470,600],[210,600,600,690]],cielo:[60,330],luces:[],luna:[464,152,60]},
  "mapa-isla":{w:600,h:600,mar:[[0,290,200,395],[0,395,35,600],[395,305,520,335]],cielo:[30,230],luces:[[300,97,42],[81,442,26],[521,291,20]],luna:[127,97,34],estrellas:[[218,39],[446,88],[381,76],[545,35],[188,34]]}
};
let contadorVida=0;
const vida=nombre=>{
  const v=VIDA[nombre];if(!v)return "";
  const id=`vida${++contadorVida}`,u=v.w/1376,[c0,c1]=v.cielo;
  const olas=v.mar.flatMap(([x0,y0,x1,y1],r)=>Array.from({length:Math.max(2,Math.round((x1-x0)*(y1-y0)/(9000*u*u)))},(_,i)=>{
    const x=x0+(i*137+r*53)%(x1-x0),y=y0+(i*71+r*29)%(y1-y0),n=i+r;
    return `<path class="v-ola" style="--a:${((n%2?-1:1)*(20+n%3*14)*u).toFixed(1)}px;--t:${6+n%4*1.7}s;--d:${-n*1.3}s" d="M${x} ${y}q${20*u} ${-9*u} ${40*u} 0t${40*u} 0" fill="none" stroke="#cfe6f5" stroke-width="${Math.max(1.2,2.4*u).toFixed(1)}" stroke-linecap="round" opacity=".3"/>`;
  })).join("");
  const nubes=[0,1,2].map(k=>{
    const rx=v.w*.28;
    return `<ellipse class="v-niebla" style="--a:${(v.w*.22).toFixed(0)}px;--t:${55+k*18}s;--d:${-k*17}s" cx="${v.w*(.25+k*.25)}" cy="${c0+(k+.5)*(c1-c0)/3}" rx="${rx}" ry="${rx*.2}" fill="url(#${id}n)" opacity=".35"/>`;
  }).join("");
  const luces=v.luces.map(([x,y,r],i)=>`<circle class="v-luz" style="animation-delay:${-i*1.1}s" cx="${x}" cy="${y}" r="${r}" fill="url(#${id}l)" opacity=".7"/>`).join("");
  const luna=`<circle class="v-luna" cx="${v.luna[0]}" cy="${v.luna[1]}" r="${v.luna[2]*1.6}" fill="url(#${id}m)" opacity=".5"/>`;
  const estrellas=(v.estrellas||[]).map(([x,y],i)=>`<circle class="v-estrella" style="--d:${-i*.8}s" cx="${x}" cy="${y}" r="${(2.4*u*2).toFixed(1)}" fill="#fff6d8" opacity=".6"/>`).join("");
  const grad=(g,color,a)=>`<radialGradient id="${id}${g}"><stop offset="0" stop-color="${color}" stop-opacity="${a}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  return `<g class="vida"><defs>${grad("n","#b9c8e0",.6)}${grad("l","#ffd27a",.9)}${grad("m","#fff1c4",.6)}<clipPath id="${id}c">${v.mar.map(([x0,y0,x1,y1])=>`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}"/>`).join("")}</clipPath></defs>
    <g clip-path="url(#${id}c)">${olas}</g>${nubes}${luna}${estrellas}${luces}</g>`;
};
const pintura=(nombre,alt,encuadre="xMidYMid")=>()=>`<svg viewBox="0 0 1376 768" preserveAspectRatio="${encuadre} slice" role="img" aria-label="${alt}"><image href="img/${nombre}.webp" width="1376" height="768" preserveAspectRatio="xMidYMid slice"/>${vida(nombre)}</svg>`;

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
    toque(biblioteca,"pizarra",[312,160,122,124],'<text x="373" y="216" text-anchor="middle" transform="rotate(-1.5 373 216)" font-family="Special Elite,monospace" font-size="18" letter-spacing="2" fill="#f2f2de" opacity=".92">ODPSDUD</text>'),
    toque(biblioteca,"foto",[26,38,50,80]),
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

/* Mapa del recorrido: la isla pintada; x, y marcan el lugar en la pintura, cartel dónde va su nombre
   y niebla [cx,cy,rx,ry] la zona que se tapa hasta visitarlo */
(()=>{
  const PUNTOS={
    lampara:{x:300,y:97,cartel:[84,0],niebla:[302,135,82,116]},
    biblioteca:{x:303,y:285,cartel:[104,0],niebla:[304,282,66,52]},
    taller:{x:303,y:381,cartel:[88,0],niebla:[316,378,68,50]},
    puerta:{x:237,y:401,cartel:[-76,0],niebla:[232,398,38,48]},
    muelle:{x:105,y:500,cartel:[0,-30],niebla:[108,500,115,85]},
    pasadizo:{x:319,y:522,cartel:[0,36],niebla:[330,532,64,68]},
    cueva:{x:500,y:515,cartel:[0,-36],niebla:[506,524,82,72]},
    vecino:{x:522,y:292,cartel:[0,34],niebla:[532,292,66,42]}
  };
  Object.entries(PUNTOS).forEach(([id,{x,y}])=>Object.assign(LUGARES[id],{x,y}));

  const base=islaSVG;
  const nube=([x,y,rx,ry])=>`<g transform="translate(${x} ${y})"><ellipse rx="${rx}" ry="${ry}"/><ellipse cx="${-rx*.45}" cy="${-ry*.35}" rx="${rx*.6}" ry="${ry*.55}" class="clara"/><ellipse cx="${rx*.4}" cy="${ry*.3}" rx="${rx*.65}" ry="${ry*.5}" class="clara"/></g>`;
  islaSVG=visitas=>base(visitas).replace(ISLA,()=>`<filter id="m-bruma" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
    <image href="img/mapa-isla.webp" width="600" height="600"/>${vida("mapa-isla")}
    <g class="m-niebla" filter="url(#m-bruma)">${Object.entries(PUNTOS).filter(([id])=>!visitas[id]).map(([,p])=>nube(p.niebla)).join("")}</g>`);

  lugarSVG=(id,{visto,actual,pendiente})=>{
    const L=LUGARES[id],[cx,cy]=PUNTOS[id].cartel,ancho=L.nom.length*10+22;
    if(!visto)return `<g class="lugar oculto" transform="translate(${L.x} ${L.y})" aria-hidden="true"><circle class="m-velo" r="13"/><text y="6" text-anchor="middle" class="m-duda">?</text></g>`;
    return `<g class="lugar${actual?" aqui":""}" data-lugar="${id}" transform="translate(${L.x} ${L.y})" tabindex="0" role="button" aria-label="${L.nom}${actual?", estás acá":""}${pendiente?", quedan caminos por probar":""}">
      <circle r="32" fill="transparent"/>
      ${actual?'<circle class="m-aqui" r="20"/>':""}
      <circle class="m-disco" r="9"/>
      <rect x="${cx-ancho/2}" y="${cy-13}" width="${ancho}" height="26" rx="13" class="m-cartel"/><text x="${cx}" y="${cy+6}" text-anchor="middle" class="m-nom">${L.nom}</text>
      ${pendiente?'<g transform="translate(12 -14) scale(.8)"><circle r="12" class="m-aviso"/><text y="6" text-anchor="middle" class="m-signo">!</text></g>':""}
    </g>`;
  };
})();
