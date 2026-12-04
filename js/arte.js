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
  return `<g class="relieve" transform="translate(${x} ${y}) scale(${s})">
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

function barcoSVG(x,y,s,apagado){
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="bota">
    ${apagado?"":`<circle cy="-48" r="20" fill="url(#a-halo)"/>`}
    <path d="M-30 0H30L22 12H-22Z" fill="#150f1c"/><path d="M0 -4V-46" stroke="#150f1c" stroke-width="2"/>
    <path d="M2 -44V-8H26Z" fill="#eadfc4" opacity=".92"/><path d="M-2 -40V-8H-20Z" fill="#cdbf9f" opacity=".92"/>
    ${apagado?"":`<circle cy="-48" r="3" fill="#ffd27a"/>`}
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
const lomas=`<g class="lomas"><path d="M-20 174Q70 140 150 166T300 174Z" fill="#071326" opacity=".85"/><path d="M640 174Q740 150 820 168T900 172V176H640Z" fill="#071326" opacity=".8"/></g>`;

function cuadro(clave,o={}){
  const p=paletas[clave];
  const luna=o.luna?`<circle cx="${o.luna[0]}" cy="${o.luna[1]}" r="${o.luna[2]*2.6}" fill="url(#a-halo)" opacity=".55"/><circle cx="${o.luna[0]}" cy="${o.luna[1]}" r="${o.luna[2]}" fill="#fff4d2"/><circle cx="${o.luna[0]-7}" cy="${o.luna[1]+5}" r="${o.luna[2]*.22}" fill="#e6d9b4"/><circle cx="${o.luna[0]+9}" cy="${o.luna[1]-8}" r="${o.luna[2]*.15}" fill="#e6d9b4"/>`:"";
  const reflejo=o.luna?`<g stroke="#fff4d2" stroke-linecap="round" opacity=".35"><path d="M${o.luna[0]-14} 184h28M${o.luna[0]-22} 196h44M${o.luna[0]-10} 208h20"/></g>`:"";
  const sol=o.sol?`<circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.sol[2]*3}" fill="url(#a-halo)" opacity=".8"/><circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.sol[2]}" fill="#fff0c4"/>`:"";
  const datos3d=JSON.stringify({clave,luna:o.luna,sol:o.sol,faro:o.faro&&{x:o.faro.x,s:o.faro.s,lit:o.faro.lit,puerta:o.faro.puerta},barcos:o.barcos,niebla:o.niebla,e3:o.e3,tormenta:o.tormenta}).replace(/"/g,"&quot;");
  return `<svg viewBox="0 0 880 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${o.alt||"Ilustración"}" data-esc="${datos3d}">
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
  ${(o.barcos||[]).map(b=>barcoSVG(b[0],b[1],b[2],b[3])).join("")}
  ${olasSVG(216,"#071b30",.95,9,7)}${olasSVG(238,"#040f1d",1,7,8)}
  ${o.niebla?`<g class="niebla"><ellipse cx="200" cy="200" rx="260" ry="26" fill="url(#a-niebla)"/><ellipse cx="640" cy="214" rx="300" ry="30" fill="url(#a-niebla)"/></g>`:""}
  ${o.extra||""}
  </g>
  <g class="primerPlano" aria-hidden="true">
    <path d="M-60 330V262Q-20 238 34 250Q70 258 96 280Q122 296 160 330Z" fill="#050a12"/>
    <path d="M-60 262Q-20 238 34 250Q70 258 96 280" fill="none" stroke="#5f86ad" stroke-width="1.6" opacity=".45"/>
    <path d="M760 330Q790 292 828 280Q864 262 900 266Q930 270 950 290V330Z" fill="#050a12"/>
    <path d="M828 280Q864 262 900 266Q930 270 950 290" fill="none" stroke="#5f86ad" stroke-width="1.6" opacity=".45"/>
  </g>
  <rect width="880" height="320" fill="url(#a-vineta)"/>
  </svg>`;
}

const chicos=[500,524,552,580].map((x,i)=>`<g transform="translate(${x} 224)" fill="#0a111c"><circle cy="-14" r="4.5"/><path d="M-5 -9H5L7 8H-7Z"/></g>`).join("");
const escuelaExtra=`<g aria-hidden="true">
  <path d="M396 228V196M486 228V196" stroke="#4a2f1b" stroke-width="4"/><rect x="388" y="180" width="106" height="26" rx="3" fill="#7a5638" stroke="#3a2412" stroke-width="2"/><rect x="391" y="183" width="100" height="20" rx="2" fill="#a67c52"/>
  <text x="441" y="197" text-anchor="middle" font-family="Special Elite,monospace" font-size="9" font-weight="700" fill="#2a1608">ESCUELA DE NAVEGANTES</text>
  <path d="M388 160Q441 176 494 160" stroke="#3a2412" stroke-width="1.4" fill="none"/>
  ${["#e0483c","#ffc857","#2e9bd6","#7bd88f","#e0483c","#ffc857"].map((c,i)=>`<path d="M${396+i*17} ${163+Math.sin(i*1.05)*7}l7 0l-3.5 9z" fill="${c}"/>`).join("")}
  ${[[500,"#e0483c"],[524,"#ffc857"],[552,"#2e9bd6"],[580,"#7bd88f"]].map(([x,c])=>`<g transform="translate(${x} 224)"><path d="M-5 -9H5L7 8H-7Z" fill="${c}"/><circle cy="-14" r="4.5" fill="#f1c9a0"/><path d="M-4.6 -16.5Q0 -21 4.6 -16.5" fill="#3a2412"/></g>`).join("")}
  <g transform="translate(528 192)"><rect x="-16" y="-10" width="32" height="22" rx="2" fill="#2f5d45" stroke="#7a5638" stroke-width="2"/><path d="M-9 -2H9M-9 4H3" stroke="#e8f2e8" stroke-width="1.4" stroke-linecap="round"/><path d="M-6 12L-9 24M6 12L9 24" stroke="#4a2f1b" stroke-width="2"/></g>
</g>`;
const estrellaNueva=`<g aria-hidden="true"><circle cx="520" cy="20" r="34" fill="url(#a-halo)"/><path d="M520 -2V42M498 20H542" stroke="#fff4d2" stroke-width="2" stroke-linecap="round"/><circle cx="520" cy="20" r="5" fill="#fffbe8"/></g>`;
const cuerdaLanzada=`<path d="M352 190Q470 168 590 192" stroke="#d8b878" stroke-width="2.4" fill="none" stroke-linecap="round" aria-hidden="true"/>`;
const lluviaTormenta=`<rect x="-40" y="-40" width="960" height="320" fill="#050c18" opacity=".4" aria-hidden="true"/>`;
const luzLejana=`<circle cx="790" cy="172" r="46" fill="url(#a-halo2)"/><circle cx="790" cy="172" r="4" fill="#e6ffff"/>`;

function bibliotecaVentana(){
  const polvo=Array.from({length:26},(_,i)=>`<circle cx="${(300+(i*53)%300)}" cy="${(30+(i*37)%200)}" r="${(1+(i%3)*.6).toFixed(1)}" fill="#ffe9a8" opacity="${(.25+(i%4)*.12).toFixed(2)}"/>`).join("");
  return `<svg viewBox="0 0 880 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Una biblioteca con una ventana al mar de noche">
  <defs>
    ${DEFS}
    <radialGradient id="a-halo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <linearGradient id="v-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a18"/><stop offset="1" stop-color="#1d466e"/></linearGradient>
    <radialGradient id="v-luz" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#ffc857" stop-opacity=".5"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></radialGradient>
    <linearGradient id="v-haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8ff" stop-opacity=".32"/><stop offset="1" stop-color="#bcd8ff" stop-opacity="0"/></linearGradient>
    <clipPath id="v-arco"><path d="M372 270V96Q372 28 440 28Q508 28 508 96V270Z"/></clipPath>
  </defs>
  <rect width="880" height="260" fill="#1d1428"/>
  <g stroke="#fff" stroke-width="1" opacity=".04"><path d="M310 0V230M350 0V230M390 0V230M430 0V230M470 0V230M510 0V230M550 0V230"/></g>
  ${estante(36,10,270,226,4,3)}${estante(574,10,270,226,4,8)}
  <g class="relieve"><path d="M364 270V96Q364 20 440 20Q516 20 516 96V270Z" fill="url(#g-madera)"/></g>
  <g clip-path="url(#v-arco)"><rect x="360" y="20" width="160" height="250" fill="url(#v-cielo)"/>${estrellasSVG(26,140,12).replace(/cx="(\d+)"/g,(m,v)=>`cx="${360+v%160}"`)}
    <circle cx="470" cy="80" r="40" fill="url(#a-halo)" opacity=".5"/><circle cx="470" cy="80" r="16" fill="#fff4d2"/>
    <path d="M360 200Q400 190 440 200T520 200V270H360Z" fill="#0f3a5a"/><path d="M360 224Q400 214 440 224T520 224V270H360Z" fill="#082340"/>
    <path d="M404 212l26-1M418 222l34-1" stroke="#9fd0ff" stroke-width="1.5" opacity=".45"/></g>
  <path d="M440 20V236M364 150H516" stroke="#5a3a22" stroke-width="5"/><path d="M364 150H516" stroke="#e0a870" stroke-width="1.2" opacity=".4" transform="translate(0 -2)"/>
  <path d="M376 236L300 262H640L516 236Z" fill="url(#v-haz)"/>
  <rect y="232" width="880" height="28" fill="url(#g-madera-osc)"/><path d="M0 246H880" stroke="#160b05" stroke-width="2" opacity=".7"/><rect y="230" width="880" height="4" fill="#7a5638"/>
  <g transform="translate(0 0)">
    <polygon points="352,258 528,258 560,240 320,240" fill="#6a1f2b"/><polygon points="360,255 520,255 544,243 336,243" fill="#1f2f55"/><polygon points="372,252 508,252 524,246 356,246" fill="#8e2c39"/>
  </g>
  <rect x="332" y="206" width="216" height="9" rx="3" fill="url(#g-madera)" filter="url(#sombra)"/><rect x="346" y="214" width="8" height="30" fill="url(#g-madera-osc)"/><rect x="526" y="214" width="8" height="30" fill="url(#g-madera-osc)"/>
  <path d="M470 206q18-10 36-3v9q-18-6-36 3zM506 203q16-6 30 3v9q-14-5-30-3z" fill="#f3e8cb" stroke="#8a5a2a" stroke-width="1.4"/>
  <path d="M372 206v-12" stroke="#8a6a2a" stroke-width="3"/><rect x="360" y="203" width="26" height="5" rx="2" fill="url(#g-bronce)"/><path d="M352 196Q372 176 392 196Z" fill="#3aa078"/>
  <circle cx="372" cy="196" r="64" fill="url(#g-calido)" opacity=".6"/>
  <rect x="420" y="198" width="34" height="8" fill="#7b2a3a"/><rect x="424" y="191" width="30" height="7" fill="#2e6fb0"/>
  ${polvo}
  <rect width="880" height="260" fill="url(#v-luz)"/>
  <rect width="880" height="260" fill="url(#g-vineta)"/>
  </svg>`;
}

function pasadizoSVG(){
  const V=[440,130];let juntas="",lajas="",bloques="";
  for(let k=1;k<7;k++){const y=70*(1-k/7)+0,yy=130-60*(1-k/7)*1;}
  [-40,10,60,110,160,210,260,310].forEach(y=>{juntas+=`<path d="M0 ${y}L330 ${130+(y-130)*.45}M880 ${y}L550 ${130+(y-130)*.45}"/>`});
  [30,80,130,180,230,280].forEach(x=>{const t=x/330;bloques+=`<path d="M${x} ${-5+t*75}V${260-t*70}"/>`;bloques+=`<path d="M${880-x} ${-5+t*75}V${260-t*70}"/>`});
  [150,215,280,345,410,475,540,605,670,735].forEach(x=>{lajas+=`<path d="M${x} 262L${440+(x-440)*.38} 190"/>`});
  [196,206,222,244].forEach(y=>{lajas+=`<path d="M${330-(y-190)*4.7} ${y}H${550+(y-190)*4.7}"/>`});
  const antorcha=(x,s)=>`<g transform="translate(${x} 128) scale(.85)"><circle cy="-6" r="86" fill="url(#p-llama)"/><path d="M-14 38L-6 8H6L14 38Z" fill="#3a2a1c"/><rect x="-9" y="2" width="18" height="10" rx="2" fill="url(#g-bronce)"/><rect x="-3" y="10" width="6" height="40" fill="#5a3a22"/><path d="M-22 44H22" stroke="#2a1a10" stroke-width="5"/><path class="llama" d="M0 8Q-14 -12 0 -36Q14 -12 0 8Z" fill="#ffd25e"/><path d="M0 4Q-6 -8 0 -20Q6 -8 0 4Z" fill="#fff4c2"/></g>`;
  return `<svg viewBox="0 0 880 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un pasadizo de piedra iluminado por antorchas">
  <defs>
    ${DEFS}
    <radialGradient id="p-fondo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff0c0"/><stop offset=".45" stop-color="#d89a48"/><stop offset="1" stop-color="#3a2410"/></radialGradient>
    <radialGradient id="p-llama"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".85"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
    <linearGradient id="p-muro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#232d44"/><stop offset="1" stop-color="#3a3f58"/></linearGradient>
    <linearGradient id="p-muro2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#1c2438"/><stop offset="1" stop-color="#383a52"/></linearGradient>
    <linearGradient id="p-suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3f2a"/><stop offset="1" stop-color="#1a110b"/></linearGradient>
    <radialGradient id="p-charco" cx="50%" cy="50%"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    <radialGradient id="p-vineta" cx="50%" cy="50%" r="75%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
  </defs>
  <rect width="880" height="260" fill="#0a0e1a"/>
  <rect x="330" y="70" width="220" height="120" fill="#232a40"/>
  <path d="M385 190V128Q385 90 440 90Q495 90 495 128V190Z" fill="url(#p-fondo)"/><path d="M385 190V128Q385 90 440 90Q495 90 495 128V190" fill="none" stroke="#0a0e1a" stroke-width="9"/><path d="M400 190L418 168H462L480 190M410 178H470" fill="none" stroke="#3a2410" stroke-width="3"/>
  <polygon points="0,0 330,70 330,190 0,260" fill="url(#p-muro)" filter="url(#rugoso)"/><polygon points="880,0 550,70 550,190 880,260" fill="url(#p-muro2)" filter="url(#rugoso)"/>
  <polygon points="0,0 880,0 550,70 330,70" fill="#0f1522" filter="url(#rugoso)"/><polygon points="0,260 330,190 550,190 880,260" fill="url(#p-suelo)" filter="url(#rugoso)"/>
  <g stroke="#05080f" stroke-width="2.4" opacity=".7" fill="none">${juntas}${bloques}</g>
  <g stroke="#0c0704" stroke-width="2" opacity=".6" fill="none">${lajas}</g>
  <g fill="#000" opacity=".55"><polygon points="0,0 60,0 330,70 330,190 0,120" opacity=".5"/></g>
  <ellipse cx="440" cy="226" rx="190" ry="26" fill="url(#p-charco)"/>
  ${antorcha(300)}${antorcha(580)}
  <path d="M0 0Q16 40 4 90M880 0Q864 40 876 90" stroke="#fff" stroke-width="1" opacity=".18" fill="none"/>
  <g transform="translate(440 222)"><ellipse cy="12" rx="38" ry="5" fill="#000" opacity=".4"/><path d="M-28 0Q-14 -10 0 -6V10Q-14 4 -28 14Z" fill="#6b4a2a"/><path d="M0 -6Q14 -10 28 0V14Q14 4 0 10Z" fill="#5a3d22"/><path d="M-22 2Q-12 -4 -2 -1M-22 7Q-12 1 -2 4M4 -1Q14 -4 22 2M4 4Q14 1 22 7" stroke="#e8d4a0" stroke-width="1.2" opacity=".6" fill="none"/></g>
  <g fill="#ffe9a8" opacity=".5">${Array.from({length:16},(_,n)=>`<circle cx="${250+(n*47)%380}" cy="${60+(n*29)%150}" r="${(1+(n%3)*.5).toFixed(1)}"/>`).join("")}</g>
  <rect width="880" height="260" fill="url(#p-vineta)"/></svg>`;
}
const cueva=`<path d="M690 262V190Q690 144 744 144T808 190V262Z" fill="#06101c"/><ellipse cx="750" cy="218" rx="28" ry="34" fill="#ffcf7a" opacity=".55"/>`;


function botaBruma(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="bota">
    <circle cx="26" cy="-30" r="18" fill="url(#a-halo)" opacity=".5"/>
    <path d="M-40 0H44L34 14H-30Z" fill="#0c0f18"/><path d="M0 -4V-58" stroke="#0c0f18" stroke-width="2.4"/>
    <path d="M2 -56V-8H34Z" fill="#161a28"/><path d="M-2 -50V-8H-26Z" fill="#11141f"/>
    <circle cx="26" cy="-30" r="3.4" fill="#ff6a4d"/>
  </g></g>`;
}
const figuraBruma=`<g transform="translate(470 214)" fill="#0a0d16"><ellipse cy="10" rx="40" ry="8" opacity=".5"/><path d="M-9 8L-7 -26H7L9 8Z"/><circle cy="-32" r="6"/><path d="M-12 -36Q0 -52 12 -36Z"/><rect x="-14" y="-37" width="28" height="3.5"/><path d="M-6 -20L0 -14L6 -20Z" fill="#c8382d"/></g>`;
const barcoFantasma=`<g opacity=".5" aria-hidden="true"><path d="M360 232H452L440 248H372Z" fill="#9fe0ff"/><path d="M404 232V190L440 230Z" fill="#cfefff"/><path d="M400 230V196L370 230Z" fill="#b8e4fb"/></g>`;
const isla=`<path d="M470 190Q540 150 620 186Q680 176 740 196V212H470Z" fill="#0a1626"/><circle cx="580" cy="190" r="46" fill="url(#a-halo)"/><circle cx="580" cy="190" r="7" fill="#fff4d2"/><rect x="560" y="196" width="40" height="18" rx="3" fill="#6b4a2a"/><path d="M560 200Q580 186 600 200Z" fill="#8a5e34"/>`;

function cuevaMarSVG(){
  const r=azar(8);let gotas="";
  for(let i=0;i<5;i++)gotas+=`<circle class="gota" cx="${120+i*150}" cy="${96+Math.round(r()*30)}" r="2.2" fill="#bfefff" style="animation-delay:-${(r()*3).toFixed(1)}s"/>`;
  return `<svg viewBox="0 0 880 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Una cueva junto al mar iluminada por la luna">
  <defs>
    <linearGradient id="u-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a4c"/><stop offset="1" stop-color="#050f20"/></linearGradient>
    <radialGradient id="u-halo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="u-bio"><stop offset="0" stop-color="#7ff3ff" stop-opacity=".85"/><stop offset="1" stop-color="#7ff3ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="u-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a18"/><stop offset="1" stop-color="#25527a"/></linearGradient>
    <radialGradient id="u-vineta" cx="50%" cy="50%" r="75%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  </defs>
  <rect width="880" height="320" fill="#06101c"/>
  <path d="M250 320V150Q250 60 440 60Q630 60 630 150V320Z" fill="url(#u-cielo)"/>
  ${estrellasSVG(30,170,15,70).replace(/cx="(\d+)"/g,(m,v)=>`cx="${270+v%340}"`)}
  <circle cx="500" cy="130" r="60" fill="url(#u-halo)"/><circle cx="500" cy="130" r="20" fill="#fff4d2"/>
  <rect x="250" y="196" width="380" height="130" fill="url(#u-mar)"/>
  ${olasSVG(204,"#1a5a78",.5,14,4)}
  <path d="M500 214h26M490 226h46M498 238h30" stroke="#fff4d2" stroke-width="2" stroke-linecap="round" opacity=".4"/>
  <path d="M0 0H880V46Q820 86 770 40Q720 110 660 50Q620 40 600 90Q560 40 440 52Q320 40 280 90Q240 40 220 50Q160 110 110 40Q60 86 0 46Z" fill="#1d2840" filter="url(#rugoso)"/>
  <path d="M0 0H300Q240 140 270 320H0Z M880 0H580Q640 140 610 320H880Z" fill="#101827"/>
  <path d="M120 40L132 100L144 40Z M330 62L340 120L352 62Z M540 62L550 116L562 62Z M720 40L732 94L744 40Z" fill="#232e42"/>
  
  <g aria-hidden="true">${gotas}</g>
  <path d="M276 232Q330 224 372 232M520 244Q570 236 612 244" stroke="#a8e4ff" stroke-width="1.5" fill="none" opacity=".35"/>
  <path d="M0 300Q220 280 440 300T880 300V320H0Z" fill="#0a1a30"/>
  <path d="M0 320V282Q40 262 84 284Q120 300 150 320Z M880 320V276Q840 256 796 280Q760 296 730 320Z" fill="#0e1830" filter="url(#rugoso)"/>
  <path d="M30 292Q60 284 84 290M810 288Q790 280 770 286" stroke="#bfefff" stroke-width="1.6" fill="none" opacity=".45"/>
  <circle cx="110" cy="290" r="38" fill="url(#u-bio)"/><circle cx="770" cy="296" r="44" fill="url(#u-bio)"/><circle cx="430" cy="306" r="26" fill="url(#u-bio)"/>
  <rect width="880" height="320" fill="url(#u-vineta)"/></svg>`;
}

function camaroteSVG(){
  const tablas=[0,1,2,3,4,5].map(n=>`<rect y="${n*54}" width="880" height="52" fill="${n%2?"#5a3420":"#68402a"}"/>`).join("");
  const remaches=Array.from({length:12},(_,n)=>{const a=n*Math.PI/6;return `<circle cx="${(440+Math.cos(a)*88).toFixed(1)}" cy="${(140+Math.sin(a)*88).toFixed(1)}" r="3.4" fill="url(#g-bronce)"/>`}).join("");
  return `<svg viewBox="0 0 880 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un camarote de barco con una ventana al mar">
  <defs>
    ${DEFS}
    <linearGradient id="k-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a1c"/><stop offset="1" stop-color="#1c0e07"/></linearGradient>
    <linearGradient id="k-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1c3a"/><stop offset="1" stop-color="#1e4f7a"/></linearGradient>
    <radialGradient id="k-luz" cx="50%" cy="50%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
    <radialGradient id="k-vineta" cx="50%" cy="50%" r="75%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></radialGradient>
    <linearGradient id="k-haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8ff" stop-opacity=".3"/><stop offset="1" stop-color="#bcd8ff" stop-opacity="0"/></linearGradient>
    <clipPath id="k-ojo"><circle cx="440" cy="140" r="82"/></clipPath>
  </defs>
  <g filter="url(#madera)">${tablas}</g>
  <g stroke="#120805" stroke-width="3" opacity=".75"><path d="M0 54H880M0 108H880M0 162H880M0 216H880M0 270H880"/></g>
  <g fill="url(#g-bronce)" opacity=".9"><circle cx="30" cy="54" r="2.6"/><circle cx="30" cy="162" r="2.6"/><circle cx="850" cy="108" r="2.6"/><circle cx="850" cy="216" r="2.6"/></g>
  <path d="M410 0V34" stroke="#2a1a10" stroke-width="3"/><g transform="translate(410 34)"><circle cy="26" r="62" fill="url(#k-luz)"/><path d="M-12 8H12L16 44H-16Z" fill="#2a1a10" stroke="url(#g-bronce)" stroke-width="3"/><path d="M-9 14H9L12 40H-12Z" fill="#ffd25e" opacity=".85"/><path d="M-16 8Q0 -8 16 8" fill="none" stroke="url(#g-bronce)" stroke-width="3"/></g>
  <g class="relieve"><circle cx="440" cy="140" r="96" fill="url(#g-bronce)"/></g><circle cx="440" cy="140" r="82" fill="#2a1a0a"/>
  <g clip-path="url(#k-ojo)"><rect x="350" y="50" width="180" height="180" fill="url(#k-mar)"/>
    <circle cx="490" cy="110" r="40" fill="url(#k-luz)"/><circle cx="490" cy="110" r="12" fill="#fff6d8"/>
    <path d="M350 160Q390 150 440 160T530 160V230H350Z" fill="#0d3556"/><path d="M350 186Q392 176 442 186T530 186V230H350Z" fill="#082642"/>
    <path d="M488 166h20M482 176h32" stroke="#fff3cf" stroke-width="2" opacity=".5" stroke-linecap="round"/>
    <path d="M360 60L460 230L395 230Z" fill="#fff" opacity=".07"/></g>
  <circle cx="440" cy="140" r="82" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>${remaches}
  <path d="M370 222L300 300H620L520 222Z" fill="url(#k-haz)"/>
  <circle cx="150" cy="150" r="130" fill="url(#k-luz)"/><circle cx="740" cy="170" r="130" fill="url(#k-luz)"/>
  <g transform="translate(92 0)"><ellipse cx="108" cy="190" rx="30" ry="5" fill="#000" opacity=".35"/><rect x="100" y="120" width="16" height="70" rx="3" fill="url(#g-bronce)"/><rect x="90" y="186" width="36" height="8" rx="2" fill="url(#g-bronce)"/>
  <g fill="#fff0d0"><rect x="86" y="96" width="6" height="24"/><rect x="104" y="90" width="6" height="30"/><rect x="122" y="96" width="6" height="24"/></g>
  <g class="llama" fill="#ffcf5a"><circle cx="89" cy="92" r="4"/><circle cx="107" cy="86" r="4"/><circle cx="125" cy="92" r="4"/></g></g>
  <g transform="translate(-84 0)"><g class="relieve"><rect x="640" y="130" width="160" height="110" rx="4" fill="#e8d4a0" stroke="#6f4616" stroke-width="5"/></g>
  <g fill="#7a4f1b" opacity=".85"><circle cx="680" cy="170" r="6"/><circle cx="720" cy="160" r="5"/><circle cx="760" cy="190" r="6"/><circle cx="700" cy="210" r="5"/></g>
  <path d="M668 176Q690 150 716 166T758 192" stroke="#b5522a" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
  <circle cx="650" cy="138" r="3" fill="#c0392b"/><circle cx="790" cy="138" r="3" fill="#2e6fb0"/></g>
  <rect y="270" width="880" height="50" fill="url(#g-madera-osc)" filter="url(#madera)"/><rect y="266" width="880" height="6" fill="#7a5638"/>
  <polygon points="300,296 580,296 620,318 260,318" fill="#6a1f2b"/><polygon points="316,299 564,299 596,314 284,314" fill="#1f2f55"/><polygon points="340,302 540,302 560,311 320,311" fill="#8e2c39"/>
  <g transform="translate(790 262)"><ellipse cy="14" rx="40" ry="6" fill="#000" opacity=".4"/><ellipse rx="30" ry="9" fill="#d8c08a"/><ellipse rx="22" ry="6" fill="#c0a56a"/><ellipse cy="-8" rx="30" ry="9" fill="#e8d4a0"/><ellipse cy="-8" rx="20" ry="5" fill="#c0a56a"/></g>
  <rect width="880" height="320" fill="url(#k-vineta)"/></svg>`;
}

const escenas={
  pasadizo:pasadizoSVG,
  secreto:()=>cuadro("amanecer",{alt:"Un bote al amanecer frente a una cueva escondida bajo el faro",sol:[300,176,30],faro:{x:110,y:212,s:.8,lit:true},barcos:[[500,204,1.5]],extra:cueva,sem:14}),
  captura:()=>cuadro("mar",{alt:"Dos botes en la noche: una cuerda une el bote de Bruma con el tuyo",barcos:[[330,206,1.2],[600,200,1.6,1]],luna:[760,60,20],e3:["cuerda"],extra:cuerdaLanzada,sem:27}),
  titulo:()=>cuadro("noche",{alt:"Un faro encendido en una isla, de noche",luna:[170,66,26],faro:{x:640,y:212,s:1.15,lit:true},barcos:[[300,196,.55],[420,192,.4]],niebla:true,sem:3}),
  faroApagado:()=>cuadro("noche",{alt:"El faro apagado entre la niebla",luna:[150,74,24],faro:{x:620,y:212,s:1.2,lit:false},barcos:[[320,194,.5]],niebla:true,sem:9}),
  puertaFaro:()=>cuadro("noche",{alt:"La puerta iluminada del faro",faro:{x:440,y:238,s:1.1,lit:false,puerta:true},niebla:true,sem:11}),
  biblioteca:bibliotecaVentana,
  torre:()=>cuadro("mar",{alt:"Barcos perdidos en la oscuridad vistos desde la torre",barcos:[[160,196,.7],[390,190,.5],[700,200,.8],[800,188,.45]],luna:[560,60,20],sem:21}),
  faroEncendido:()=>cuadro("noche",{alt:"El faro encendido guía a los barcos",luna:[120,60,22],faro:{x:660,y:212,s:1.2,lit:true},barcos:[[300,196,.65],[440,192,.5],[520,200,.8]],sem:4}),
  faroEstrella:()=>cuadro("noche",{alt:"El faro guarda un nombre y una estrella nueva se enciende",luna:[120,60,22],faro:{x:660,y:212,s:1.2,lit:true},barcos:[[330,198,.6]],extra:estrellaNueva,sem:9}),
  tormenta:()=>cuadro("mar",{alt:"Tormenta de noche: un pesquero se acerca a las rocas bajo la lluvia, con el faro encendido",faro:{x:690,y:212,s:1.1,lit:true},barcos:[[470,208,1.2]],tormenta:true,extra:lluviaTormenta,sem:61}),
  torreBote:()=>cuadro("mar",{alt:"Desde la torre: barcos con luz y, rodeando la isla, un bote desconocido con las luces apagadas",barcos:[[160,196,.7],[390,190,.5],[800,188,.45],[560,214,1.1,1]],luna:[560,60,20],sem:21}),
  faroBote:()=>cuadro("noche",{alt:"El faro encendido y un bote sin luces atracando en las rocas",luna:[120,60,22],faro:{x:660,y:212,s:1.2,lit:true},barcos:[[300,196,.65],[470,206,1.1,1]],sem:4}),
  faroAmanecer:()=>cuadro("amanecer",{alt:"El faro al amanecer",sol:[190,170,34],faro:{x:640,y:212,s:1.2,lit:true},barcos:[[390,196,.6]],sem:6}),
  escuela:()=>cuadro("amanecer",{e3:["chicos"],alt:"Chicos aprendiendo a navegar frente al faro encendido, con botes de práctica en el mar",sol:[200,170,36],faro:{x:660,y:212,s:1.2,lit:true},barcos:[[150,190,.7],[290,200,.85],[372,192,.6]],extra:escuelaExtra,sem:8}),
  cuevaMar:cuevaMarSVG,
  camarote:camaroteSVG,
  brumaLlega:()=>cuadro("noche",{e3:["bruma"],alt:"Un bote oscuro llega a las rocas del faro",luna:[150,70,22],faro:{x:690,y:212,s:1.1,lit:false},barcos:[],extra:botaBruma(320,214,1.5)+figuraBruma,niebla:true,sem:41}),
  alianza:()=>cuadro("amanecer",{e3:["fantasma"],alt:"Dos botes al amanecer sobre un barco que vuelve a flotar",sol:[200,170,34],faro:{x:690,y:212,s:1.1,lit:true},barcos:[[330,198,1.2],[500,200,.9]],extra:barcoFantasma,sem:44}),
  tesoro:()=>cuadro("mar",{e3:["isla"],alt:"Una isla con un cofre iluminado por una perla",luna:[160,60,24],barcos:[[360,204,1.3]],extra:isla,sem:47}),
  otroFaro:()=>cuadro("mar",{e3:["faro2"],alt:"Dos faros iguales se saludan entre la niebla",luna:[420,60,20],faro:{x:690,y:212,s:1,lit:true},extra:faroSVG(210,206,.55,{lit:true}),barcos:[[450,200,.9]],niebla:true,sem:50}),
  viaje:()=>cuadro("mar",{e3:["luz"],alt:"Un bote rumbo a una luz misteriosa",barcos:[[380,206,2.2]],luna:[120,64,20],niebla:true,extra:luzLejana,sem:31})
};

/* Partículas de polvo que flotan en las salas */
function polvoSVG(){
  const r=azar(17);let o="";
  for(let i=0;i<16;i++)o+=`<circle class="polvo" cx="${Math.round(r()*640)}" cy="${Math.round(120+r()*220)}" r="${(r()*1.4+.7).toFixed(1)}" fill="#ffe3a8" style="animation-duration:${(9+r()*8).toFixed(1)}s;animation-delay:-${(r()*12).toFixed(1)}s"/>`;
  return `<g aria-hidden="true">${o}</g>`;
}

/* Estante con libros de colores variados */
function estante(x,y,w,h,filas,sem){
  const r=azar(sem),cols=["#9b2d2d","#2e6fb0","#2f7f7a","#c79a3a","#5b4fb0","#7a3b6e","#3b7a4a","#b5622e","#7b2a3a","#34506e"];
  const fh=(h-12)/filas;
  let o=`<g class="relieve"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#g-madera)"/></g><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" fill="#140b07"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" fill="url(#g-hondo)"/>`;
  for(let f=0;f<filas;f++){
    const base=y+6+(f+1)*fh;let cx=x+10;
    while(cx<x+w-22){
      if(r()<.07){o+=`<ellipse cx="${(cx+7).toFixed(1)}" cy="${(base-5).toFixed(1)}" rx="8" ry="2" fill="#000" opacity=".4"/><path d="M${(cx+1).toFixed(1)} ${(base-4).toFixed(1)}h12l-2-9h-8z" fill="#c79a3a"/><ellipse cx="${(cx+7).toFixed(1)}" cy="${(base-13).toFixed(1)}" rx="6" ry="2" fill="#ffe6a8"/>`;cx+=18;continue}
      const bw=8+Math.floor(r()*10),bh=fh*(.55+r()*.35),c=cols[Math.floor(r()*cols.length)],top=(base-bh-4);
      const inc=r()<.08?(r()<.5?-9:9):0,t=inc?`transform="rotate(${inc} ${(cx+bw/2).toFixed(1)} ${(base-4).toFixed(1)})"`:"";
      o+=`<g ${t}><rect x="${cx}" y="${top.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" fill="${c}"/><rect x="${cx+bw-3}" y="${top.toFixed(1)}" width="3" height="${bh.toFixed(1)}" fill="#000" opacity=".28"/><rect x="${cx}" y="${top.toFixed(1)}" width="2" height="${bh.toFixed(1)}" fill="#fff" opacity=".16"/><rect x="${cx}" y="${top.toFixed(1)}" width="${bw}" height="3" fill="#fff" opacity=".18"/><rect x="${cx}" y="${(base-bh*.78-4).toFixed(1)}" width="${bw}" height="2" fill="#e8c46a" opacity=".85"/><rect x="${cx}" y="${(base-bh*.3-4).toFixed(1)}" width="${bw}" height="1.6" fill="#e8c46a" opacity=".6"/><rect x="${(cx+bw*.25).toFixed(1)}" y="${(base-bh*.6-4).toFixed(1)}" width="${(bw*.5).toFixed(1)}" height="4" rx="1" fill="#f3e8cb" opacity=".55"/></g>`;
      cx+=bw+1;
    }
    o+=`<rect x="${x+6}" y="${(base-4).toFixed(1)}" width="${w-12}" height="7" fill="url(#g-madera)"/><rect x="${x+6}" y="${(base-4).toFixed(1)}" width="${w-12}" height="1.6" fill="#ffd9a0" opacity=".5"/><rect x="${x+6}" y="${(base+3).toFixed(1)}" width="${w-12}" height="5" fill="#000" opacity=".35"/>`;
  }
  return o+`<rect x="${x+6}" y="${y+6}" width="9" height="${h-12}" fill="#000" opacity=".3"/>`;
}

/* Rueda de letras del disco de cifrado */
function ruedaLetras(cx,cy,r){
  return [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((l,i)=>`<text transform="translate(${cx} ${cy}) rotate(${i*360/26}) translate(0 ${-r})" text-anchor="middle" font-family="Josefin Sans,sans-serif" font-size="6.5" font-weight="700" fill="#4a2f0d">${l}</text>`).join("");
}
