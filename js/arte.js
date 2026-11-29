/* Ilustraciones de los capítulos (viewBox 880x260) hechas con capas: cielo, estrellas, luna, mar, faro, barcos y niebla */
const paletas={
  noche:{cielo:["#03060f","#0b2042","#1d466e"],mar:["#10465f","#05172b"]},
  amanecer:{cielo:["#221d52","#b34f7b","#ffb877"],mar:["#2f6a85","#103149"]},
  mar:{cielo:["#040813","#0d2547","#25527a"],mar:["#154c66","#06182c"]}
};

function azar(s){return()=>(s=s*16807%2147483647)/2147483647}

function estrellasSVG(n,alto,sem,y0=0){
  const r=azar(sem);let o="";
  for(let i=0;i<n;i++)o+=`<circle class="estrella" cx="${Math.round(r()*880)}" cy="${Math.round(y0+r()*(alto-y0))}" r="${(r()*1.3+.5).toFixed(1)}" fill="#fff" style="animation-delay:${(r()*4).toFixed(1)}s"/>`;
  return o;
}

function olasSVG(y,color,op,seg,amp){
  let d=`M0 ${y}`;
  for(let i=0;i<22;i++)d+=`q20 ${-amp} 40 0 t40 0`;
  return `<g class="ola" style="animation-duration:${seg}s"><path d="${d}V340H0z" fill="${color}" opacity="${op}"/></g>`;
}

function faroSVG(x,y,s,o){
  const id="f"+Math.round(x);
  const franjas=[0,1,2,3,4].map(i=>`<rect x="-30" y="${-130+i*26}" width="60" height="26" fill="${i%2?"#d8453a":"#f4ecd8"}"/>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-70 8Q-50 -14 -34 -10H34Q56 -14 78 8V30H-70Z" fill="#0a111c"/>
    <clipPath id="${id}"><path d="M-26 0H26L17 -130H-17Z"/></clipPath>
    <g clip-path="url(#${id})">${franjas}<rect x="-30" y="-130" width="60" height="130" fill="url(#a-torre)"/></g>
    <rect x="-24" y="-138" width="48" height="8" fill="#2a2f3a"/>
    <rect x="-13" y="-168" width="26" height="30" fill="${o.lit?"#fff0b5":"#16263c"}" stroke="#2a2f3a" stroke-width="3"/>
    <path d="M0 -168V-138M-6.5 -168V-138M6.5 -168V-138" stroke="#2a2f3a" stroke-width="1.5"/>
    <path d="M-19 -168H19L0 -188Z" fill="#2a2f3a"/><circle cy="-192" r="3.5" fill="#2a2f3a"/>
    ${o.puerta?`<path d="M-9 0V-16Q0 -28 9 -16V0Z" fill="#ffcf7a"/><circle cy="-10" r="30" fill="url(#a-halo)" opacity=".7"/>`:""}
    ${o.lit?`<circle cy="-153" r="70" fill="url(#a-halo)"/><g class="haz" style="transform-origin:0 -153px"><path d="M0 -158L900 -235V-75L0 -148Z" fill="url(#a-rayo)"/><path d="M0 -158L-900 -235V-75L0 -148Z" fill="url(#a-rayoI)"/></g>`:""}
  </g>`;
}

function barcoSVG(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="bota">
    <circle cy="-48" r="20" fill="url(#a-halo)"/>
    <path d="M-30 0H30L22 12H-22Z" fill="#150f1c"/><path d="M0 -4V-46" stroke="#150f1c" stroke-width="2"/>
    <path d="M2 -44V-8H26Z" fill="#eadfc4" opacity=".92"/><path d="M-2 -40V-8H-20Z" fill="#cdbf9f" opacity=".92"/>
    <circle cy="-48" r="3" fill="#ffd27a"/>
  </g></g>`;
}

function nubesSVG(){
  return `<g class="nubes" aria-hidden="true" fill="#cfe3f5"><ellipse class="nube" cx="150" cy="60" rx="110" ry="9" opacity=".09"/><ellipse class="nube lenta" cx="560" cy="34" rx="150" ry="11" opacity=".08"/><ellipse class="nube" cx="760" cy="96" rx="90" ry="7" opacity=".1"/></g>`;
}
function gaviotasSVG(){
  return [[44,22,0],[70,26,-7],[98,19,-13]].map(([y,d,r])=>`<g class="gaviota" style="--y:${y}px;animation-duration:${d}s;animation-delay:${r}s"><path class="aleteo" d="M-9 0Q-4.5 -6 0 0Q4.5 -6 9 0" fill="none" stroke="#2a2438" stroke-width="1.6" stroke-linecap="round"/></g>`).join("");
}
function brillosSVG(sem){
  const r=azar(sem);let o="";
  for(let i=0;i<22;i++)o+=`<rect class="brillo" x="${Math.round(r()*860)}" y="${Math.round(178+r()*70)}" width="${Math.round(8+r()*14)}" height="1.6" rx=".8" fill="#fff" style="animation-delay:-${(r()*5).toFixed(1)}s;animation-duration:${(2.4+r()*2.4).toFixed(1)}s"/>`;
  return `<g aria-hidden="true">${o}</g>`;
}
const fugaz=`<g class="fugaz" aria-hidden="true"><path d="M0 0L-46 -18" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>`;
const lomas=`<path d="M0 174Q70 140 150 166T300 174Z" fill="#071326" opacity=".85"/><path d="M640 174Q740 150 820 168T880 172V176H640Z" fill="#071326" opacity=".8"/>`;

function cuadro(clave,o={}){
  const p=paletas[clave];
  const luna=o.luna?`<circle cx="${o.luna[0]}" cy="${o.luna[1]}" r="${o.luna[2]*2.6}" fill="url(#a-halo)" opacity=".55"/><circle cx="${o.luna[0]}" cy="${o.luna[1]}" r="${o.luna[2]}" fill="#fff4d2"/><circle cx="${o.luna[0]-7}" cy="${o.luna[1]+5}" r="${o.luna[2]*.22}" fill="#e6d9b4"/><circle cx="${o.luna[0]+9}" cy="${o.luna[1]-8}" r="${o.luna[2]*.15}" fill="#e6d9b4"/>`:"";
  const reflejo=o.luna?`<g stroke="#fff4d2" stroke-linecap="round" opacity=".35"><path d="M${o.luna[0]-14} 184h28M${o.luna[0]-22} 196h44M${o.luna[0]-10} 208h20"/></g>`:"";
  const sol=o.sol?`<circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.sol[2]*3}" fill="url(#a-halo)" opacity=".8"/><circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.sol[2]}" fill="#fff0c4"/>`:"";
  return `<svg viewBox="0 0 880 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${o.alt||"Ilustración"}">
  <defs>
    <linearGradient id="a-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.cielo[0]}"/><stop offset=".6" stop-color="${p.cielo[1]}"/><stop offset="1" stop-color="${p.cielo[2]}"/></linearGradient>
    <linearGradient id="a-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.mar[0]}"/><stop offset="1" stop-color="${p.mar[1]}"/></linearGradient>
    <radialGradient id="a-halo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="a-halo2"><stop offset="0" stop-color="#8ff3ff" stop-opacity=".9"/><stop offset="1" stop-color="#8ff3ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="a-torre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
    <linearGradient id="a-rayo" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="900" y2="0"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient>
    <linearGradient id="a-rayoI" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-900" y2="0"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient>
    <radialGradient id="a-vineta" cx="50%" cy="50%" r="75%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <linearGradient id="a-niebla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3f5" stop-opacity="0"/><stop offset="1" stop-color="#cfe3f5" stop-opacity=".22"/></linearGradient>
  </defs>
  <g transform="translate(0 40)">
  <rect y="-40" width="880" height="300" fill="url(#a-cielo)"/>
  ${clave==="amanecer"?"":`<g class="cielo">${estrellasSVG(90,150,o.sem||5,-36)}</g>${nubesSVG()}${fugaz}`}${luna}${sol}
  ${clave==="amanecer"?`<g aria-hidden="true">${gaviotasSVG()}</g>`:""}${lomas}
  <rect y="172" width="880" height="160" fill="url(#a-mar)"/><g class="reflejo">${reflejo}</g>${brillosSVG(o.sem||5)}
  ${olasSVG(174,"#1a5a78",.5,16,5)}${olasSVG(188,"#0e3a55",.7,11,6)}
  ${o.faro?faroSVG(o.faro.x,o.faro.y,o.faro.s,o.faro):""}
  ${(o.barcos||[]).map(b=>barcoSVG(b[0],b[1],b[2])).join("")}
  ${olasSVG(216,"#071b30",.95,9,7)}${olasSVG(238,"#040f1d",1,7,8)}
  ${o.niebla?`<g class="niebla"><ellipse cx="200" cy="200" rx="260" ry="26" fill="url(#a-niebla)"/><ellipse cx="640" cy="214" rx="300" ry="30" fill="url(#a-niebla)"/></g>`:""}
  ${o.extra||""}
  </g>
  <rect width="880" height="320" fill="url(#a-vineta)"/>
  </svg>`;
}

const chicos=[500,524,552,580].map((x,i)=>`<g transform="translate(${x} 224)" fill="#0a111c"><circle cy="-14" r="4.5"/><path d="M-5 -9H5L7 8H-7Z"/></g>`).join("");
const luzLejana=`<circle cx="790" cy="172" r="46" fill="url(#a-halo2)"/><circle cx="790" cy="172" r="4" fill="#e6ffff"/>`;

function bibliotecaVentana(){
  return `<svg viewBox="0 0 880 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Una biblioteca con una ventana al mar de noche">
  <defs>
    ${DEFS}
    <radialGradient id="a-halo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <linearGradient id="v-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a18"/><stop offset="1" stop-color="#1d466e"/></linearGradient>
    <radialGradient id="v-luz" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#ffc857" stop-opacity=".55"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></radialGradient>
    <clipPath id="v-arco"><path d="M372 270V96Q372 28 440 28Q508 28 508 96V270Z"/></clipPath>
  </defs>
  <rect width="880" height="260" fill="#1d1428"/>
  ${estante(36,10,270,260,4,3)}${estante(574,10,270,260,4,8)}
  <path d="M364 270V96Q364 20 440 20Q516 20 516 96V270Z" fill="url(#g-madera)"/>
  <g clip-path="url(#v-arco)"><rect x="360" y="20" width="160" height="250" fill="url(#v-cielo)"/>${estrellasSVG(26,140,12).replace(/cx="(\d+)"/g,(m,v)=>`cx="${360+v%160}"`)}
    <circle cx="470" cy="80" r="40" fill="url(#a-halo)" opacity=".5"/><circle cx="470" cy="80" r="16" fill="#fff4d2"/>
    <path d="M360 200Q400 190 440 200T520 200V270H360Z" fill="#0f3a5a"/><path d="M360 224Q400 214 440 224T520 224V270H360Z" fill="#082340"/></g>
  <path d="M440 20V270M364 150H516" stroke="#5a3a22" stroke-width="5"/>
  <rect width="880" height="260" fill="url(#v-luz)"/>
  <rect width="880" height="260" fill="url(#g-vineta)"/>
  </svg>`;
}

function pasadizoSVG(){
  return `<svg viewBox="0 0 880 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un pasadizo de piedra iluminado por antorchas">
  <defs>
    <radialGradient id="p-fondo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd98a"/><stop offset=".5" stop-color="#b0742f"/><stop offset="1" stop-color="#2a1a10"/></radialGradient>
    <radialGradient id="p-llama"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".8"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
    <radialGradient id="p-vineta" cx="50%" cy="50%" r="75%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  </defs>
  <rect width="880" height="260" fill="#0a0e1a"/>
  <polygon points="0,0 330,70 330,190 0,260" fill="#1b2438"/><polygon points="880,0 550,70 550,190 880,260" fill="#161e30"/>
  <polygon points="0,0 880,0 550,70 330,70" fill="#0f1522"/><polygon points="0,260 330,190 550,190 880,260" fill="#2a1d15"/>
  <rect x="330" y="70" width="220" height="120" fill="url(#p-fondo)"/>
  <g stroke="#070b14" stroke-width="2" opacity=".6"><path d="M0 70L330 100M0 130L330 130M0 190L330 160M880 70L550 100M880 130L550 130M880 190L550 160M120 0V220M240 0V200"/></g>
  <g><circle cx="140" cy="120" r="70" fill="url(#p-llama)"/><rect x="134" y="120" width="12" height="40" fill="#5a3a22"/><path class="llama" d="M140 120Q128 102 140 82Q152 102 140 120Z" fill="#ffd25e"/></g>
  <g><circle cx="740" cy="120" r="70" fill="url(#p-llama)"/><rect x="734" y="120" width="12" height="40" fill="#5a3a22"/><path class="llama" d="M740 120Q728 102 740 82Q752 102 740 120Z" fill="#ffd25e"/></g>
  <g transform="translate(440 214)"><path d="M-28 0Q-14 -10 0 -6V10Q-14 4 -28 14Z" fill="#6b4a2a"/><path d="M0 -6Q14 -10 28 0V14Q14 4 0 10Z" fill="#5a3d22"/></g>
  <rect width="880" height="260" fill="url(#p-vineta)"/></svg>`;
}
const cueva=`<path d="M690 262V190Q690 144 744 144T808 190V262Z" fill="#06101c"/><ellipse cx="750" cy="218" rx="28" ry="34" fill="#ffcf7a" opacity=".55"/>`;

const escenas={
  pasadizo:pasadizoSVG,
  secreto:()=>cuadro("amanecer",{alt:"Un bote al amanecer frente a una cueva escondida",sol:[300,176,30],barcos:[[500,204,1.5]],extra:cueva,sem:14}),
  captura:()=>cuadro("mar",{alt:"Dos botes en la noche frente a las rocas",barcos:[[330,206,1.2],[600,200,1.6]],luna:[760,60,20],sem:27}),
  titulo:()=>cuadro("noche",{alt:"Un faro encendido en una isla, de noche",luna:[170,66,26],faro:{x:640,y:212,s:1.15,lit:true},barcos:[[300,196,.55],[420,192,.4]],niebla:true,sem:3}),
  faroApagado:()=>cuadro("noche",{alt:"El faro apagado entre la niebla",luna:[150,74,24],faro:{x:620,y:212,s:1.2,lit:false},barcos:[[320,194,.5]],niebla:true,sem:9}),
  puertaFaro:()=>cuadro("noche",{alt:"La puerta iluminada del faro",faro:{x:440,y:238,s:1.1,lit:false,puerta:true},niebla:true,sem:11}),
  biblioteca:bibliotecaVentana,
  torre:()=>cuadro("mar",{alt:"Barcos perdidos en la oscuridad vistos desde la torre",barcos:[[160,196,.7],[390,190,.5],[700,200,.8],[800,188,.45]],luna:[560,60,20],sem:21}),
  faroEncendido:()=>cuadro("noche",{alt:"El faro encendido guía a los barcos",luna:[120,60,22],faro:{x:660,y:212,s:1.2,lit:true},barcos:[[300,196,.65],[440,192,.5],[520,200,.8]],sem:4}),
  faroAmanecer:()=>cuadro("amanecer",{alt:"El faro al amanecer",sol:[190,170,34],faro:{x:640,y:212,s:1.2,lit:true},barcos:[[390,196,.6]],sem:6}),
  escuela:()=>cuadro("amanecer",{alt:"Chicos aprendiendo frente al faro",sol:[200,170,36],faro:{x:660,y:212,s:1.2,lit:false},extra:chicos,sem:8}),
  viaje:()=>cuadro("mar",{alt:"Un bote rumbo a una luz misteriosa",barcos:[[380,206,2.2]],luna:[120,64,20],extra:luzLejana,sem:31})
};

/* Partículas de polvo que flotan en las salas */
function polvoSVG(){
  const r=azar(17);let o="";
  for(let i=0;i<16;i++)o+=`<circle class="polvo" cx="${Math.round(r()*640)}" cy="${Math.round(120+r()*220)}" r="${(r()*1.4+.7).toFixed(1)}" fill="#ffe3a8" style="animation-duration:${(9+r()*8).toFixed(1)}s;animation-delay:-${(r()*12).toFixed(1)}s"/>`;
  return `<g aria-hidden="true">${o}</g>`;
}

/* Estante con libros de colores variados */
function estante(x,y,w,h,filas,sem){
  const r=azar(sem),cols=["#9b2d2d","#2e6fb0","#2f7f7a","#c79a3a","#5b4fb0","#7a3b6e","#3b7a4a","#b5622e"];
  const fh=(h-12)/filas;
  let o=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#g-madera)"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" fill="#1c110b"/>`;
  for(let f=0;f<filas;f++){
    const base=y+6+(f+1)*fh;let cx=x+10;
    while(cx<x+w-22){
      const bw=9+Math.floor(r()*9),bh=fh*(.6+r()*.3),c=cols[Math.floor(r()*cols.length)],top=(base-bh-4).toFixed(1);
      o+=`<rect x="${cx}" y="${top}" width="${bw}" height="${bh.toFixed(1)}" fill="${c}"/><rect x="${cx}" y="${top}" width="${bw}" height="3" fill="#fff" opacity=".18"/><rect x="${cx}" y="${(base-bh*.7-4).toFixed(1)}" width="${bw}" height="2" fill="#e8c46a" opacity=".8"/>`;
      cx+=bw+1;
    }
    o+=`<rect x="${x+6}" y="${(base-4).toFixed(1)}" width="${w-12}" height="6" fill="url(#g-madera)"/>`;
  }
  return o;
}

/* Rueda de letras del disco de cifrado */
function ruedaLetras(cx,cy,r){
  return [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((l,i)=>`<text transform="translate(${cx} ${cy}) rotate(${i*360/26}) translate(0 ${-r})" text-anchor="middle" font-family="Josefin Sans,sans-serif" font-size="6.5" font-weight="700" fill="#4a2f0d">${l}</text>`).join("");
}
