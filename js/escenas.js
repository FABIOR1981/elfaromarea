/* Escenas propias para los momentos que repetían el faro visto de afuera (viewBox 880x260, lo importante al centro) */
const lienzo=(alt,dibujo)=>`<svg viewBox="0 0 880 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt}">
  <defs>${DEFS}
    <linearGradient id="n-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050c20"/><stop offset="1" stop-color="#24527c"/></linearGradient>
    <linearGradient id="n-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17557a"/><stop offset="1" stop-color="#05152a"/></linearGradient>
    <linearGradient id="n-roca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#42506a"/><stop offset="1" stop-color="#161f31"/></linearGradient>
    <radialGradient id="n-halo"><stop offset="0" stop-color="#ffd98a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  </defs>
  ${dibujo}
  <rect width="880" height="260" fill="url(#g-vineta)"/></svg>`;

const nocheAlMar=horizonte=>`<rect width="880" height="260" fill="url(#n-cielo)"/>
  <g fill="#fff" opacity=".7">${Array.from({length:44},(_,i)=>`<circle cx="${(i*197)%880}" cy="${(i*61)%(horizonte-16)}" r="${(.6+(i%3)*.4).toFixed(1)}"/>`).join("")}</g>
  <circle cx="505" cy="52" r="50" fill="url(#n-halo)" opacity=".6"/><circle cx="505" cy="52" r="19" fill="#fff4d2"/>
  <rect y="${horizonte}" width="880" height="${260-horizonte}" fill="url(#n-mar)"/>
  <g fill="none" stroke="#8fd0ee" stroke-width="2" stroke-linecap="round" opacity=".35">${Array.from({length:12},(_,i)=>`<path d="M${(i*149)%840} ${horizonte+14+(i*23)%(240-horizonte)}q14 -6 28 0t28 0"/>`).join("")}</g>`;

const bote=(x,y,s=1,farol=true)=>`<g transform="translate(${x} ${y}) scale(${s})">
  ${farol?'<circle cy="-46" r="24" fill="url(#n-halo)"/><circle cy="-46" r="3.5" fill="#ffe9a8"/>':""}
  <path d="M-34 0H34L24 14H-24Z" fill="${farol?"#6d4a30":"#0b0d16"}"/><path d="M0 0V-44" stroke="${farol?"#cdbf9f":"#0b0d16"}" stroke-width="3"/>
  <path d="M3 -40L28 -7H3Z" fill="${farol?"#eadfc4":"#171b2a"}"/></g>`;

const farolDeMano=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="60" fill="url(#n-halo)"/>
  <path d="M-8 -14Q0 -26 8 -14" fill="none" stroke="#6f4616" stroke-width="3"/><rect x="-10" y="-14" width="20" height="26" rx="4" fill="#ffe9a8" stroke="#6f4616" stroke-width="3"/><rect x="-13" y="12" width="26" height="6" rx="2" fill="url(#g-bronce)"/></g>`;

const anselmo=(x,y)=>`<g transform="translate(${x} ${y})">
  <ellipse cy="2" rx="42" ry="7" fill="#000" opacity=".4"/>
  <path d="M-28 0L-18 -66Q0 -80 18 -66L28 0Z" fill="#2f5d7c"/><path d="M0 -70V0" stroke="#1d3c52" stroke-width="2"/>
  <circle cy="-88" r="18" fill="#eebd96"/><path d="M-17 -86Q-14 -58 0 -60Q14 -58 17 -86Q8 -74 0 -78Q-8 -74 -17 -86Z" fill="#eef0f2"/>
  <path d="M-19 -96Q0 -118 19 -96Z" fill="#17324a"/><rect x="-20" y="-98" width="40" height="5" rx="2" fill="url(#g-bronce)"/>
  <g fill="#17202c"><circle cx="-6" cy="-89" r="2"/><circle cx="6" cy="-89" r="2"/></g></g>`;

const pared=(fondo,junta)=>`<rect width="880" height="260" fill="${fondo}"/>
  <g stroke="${junta}" stroke-width="3" opacity=".7">${Array.from({length:7},(_,f)=>`<path d="M0 ${f*38}H880"/>`+Array.from({length:12},(_,c)=>`<path d="M${c*80+(f%2)*40} ${f*38}v38"/>`).join("")).join("")}</g>`;

Object.assign(escenas,{
  puertaTaller:()=>lienzo("La puerta del taller, con un farol y una cuerda colgados",`
    ${pared("#34405a","#1d2538")}
    <path d="M398 260V104Q398 56 440 56Q482 56 482 104V260Z" fill="url(#g-madera)" stroke="#2a190e" stroke-width="7"/>
    <path d="M419 62V260M440 57V260M461 62V260" stroke="#3a2412" stroke-width="2.5"/>
    <path d="M400 122H480M400 214H480" stroke="#262c3a" stroke-width="10"/>
    <rect x="450" y="160" width="26" height="28" rx="5" fill="url(#g-bronce)"/><path d="M455 160v-7a8 8 0 0 1 16 0v7" fill="none" stroke="#d9dde4" stroke-width="4"/>
    <path d="M365 84v14" stroke="#6f4616" stroke-width="5"/>${farolDeMano(365,134,1.3)}
    <circle cx="516" cy="92" r="6" fill="url(#g-bronce)"/>
    <g fill="none" stroke="#d8b878" stroke-width="6"><ellipse cx="516" cy="130" rx="21" ry="36"/><ellipse cx="516" cy="133" rx="13" ry="30"/><path d="M523 160q9 20 -2 44"/></g>
    <rect y="244" width="880" height="16" fill="#1a2030"/>`),

  mirador:()=>lienzo("La sala alta del faro: por el ventanal se ven barcos perdidos",`
    ${nocheAlMar(150)}
    ${bote(386,188,.7)}${bote(446,170,.45)}${bote(500,208,.85)}
    <path fill-rule="evenodd" fill="#232c42" d="M0 0H880V260H0ZM336 234V82Q336 20 440 20Q544 20 544 82V234Z"/>
    <path d="M336 234V82Q336 20 440 20Q544 20 544 82V234Z" fill="none" stroke="url(#g-bronce)" stroke-width="9"/>
    <path d="M405 24V234M475 24V234" stroke="#8a6a2a" stroke-width="4"/>
    <rect y="230" width="880" height="30" fill="url(#g-madera-osc)"/>
    <g transform="translate(244 150)"><rect x="-34" y="52" width="68" height="30" fill="url(#g-bronce)"/><circle r="54" fill="url(#g-bronce)"/><circle r="42" fill="#0c1626"/><circle r="34" fill="none" stroke="#8fa6c0" stroke-width="3" stroke-dasharray="7 7"/></g>
    <g fill="url(#g-madera)">${[0,1,2,3,4].map(i=>`<rect x="${572+i*34}" y="${208-i*34}" width="96" height="14" rx="3"/>`).join("")}</g>`),

  trepada:()=>lienzo("Una cuerda cuelga de la torre y abajo un bote sin luces rodea la isla",`
    ${nocheAlMar(168)}
    ${bote(300,190,.5)}${bote(362,182,.4)}${bote(392,226,1.1,false)}
    <path d="M462 260L478 0H880V260Z" fill="#e9e0c8"/>
    <path d="M470 120H880M465 200H880" stroke="#b9453c" stroke-width="34"/>
    <path d="M462 260L478 0" stroke="#8a8068" stroke-width="5"/>
    <rect x="509" y="36" width="40" height="62" rx="20" fill="#ffe9a8" stroke="#262f40" stroke-width="7"/><path d="M529 36V98" stroke="#262f40" stroke-width="4"/>
    <path d="M458 22H880" stroke="#262f40" stroke-width="12"/>
    <path d="M492 24Q506 130 484 262" fill="none" stroke="#d8b878" stroke-width="7" stroke-linecap="round"/>
    <g fill="#c9a766">${[[497,60],[499,106],[496,152],[492,198]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g>`),

  bocaCueva:()=>lienzo("Un bote se acerca a una cueva bajo el faro, donde titila un farol",`
    ${nocheAlMar(176)}
    <path d="M380 214Q390 112 470 100L486 60H566L590 104Q720 112 880 150V214Z" fill="url(#n-roca)"/>
    <g transform="translate(526 64)"><path d="M-16 0L-11 -52H11L16 0Z" fill="#cfc6ae"/><path d="M-14 -16H14M-12 -38H12" stroke="#a83f38" stroke-width="9"/><circle cy="-60" r="26" fill="url(#n-halo)"/><rect x="-9" y="-66" width="18" height="14" fill="#ffe9a8"/></g>
    <path d="M456 214V176Q456 132 500 132T544 176V214Z" fill="#070b15"/>
    ${farolDeMano(500,184,.9)}
    ${bote(382,220,1.2)}`),

  escondite:()=>lienzo("La cueva secreta bajo el faro: Anselmo espera junto a su farol",`
    <rect width="880" height="260" fill="#0c1220"/>
    <path d="M150 260Q160 40 440 30T730 260Z" fill="url(#n-roca)" filter="url(#rugoso)"/>
    <g fill="#1b2437">${[[250,66],[320,40],[520,36],[610,60]].map(([x,y])=>`<path d="M${x} ${y}l14 52l14 -52Z"/>`).join("")}</g>
    <rect y="226" width="880" height="34" fill="#1a1410"/>
    ${anselmo(412,232)}
    <rect x="466" y="204" width="62" height="30" fill="url(#g-madera)" stroke="#2a190e" stroke-width="3"/>${farolDeMano(497,186,1.1)}
    <rect x="278" y="202" width="74" height="32" rx="3" fill="url(#g-madera-osc)"/><path d="M290 202Q315 190 340 202" fill="#f3e8cb"/>`),

  canal:()=>lienzo("En el canal de las rocas, la cuerda engancha el bote de Bruma",`
    ${nocheAlMar(150)}
    <path d="M0 260V50L200 90L300 70L352 150L376 196L394 260Z" fill="url(#n-roca)" filter="url(#rugoso)"/>
    <path d="M880 260V50L690 92L590 70L536 158L514 196L494 260Z" fill="url(#n-roca)" filter="url(#rugoso)"/>
    ${bote(460,214,1.2,false)}
    <path d="M360 148Q390 230 438 208" fill="none" stroke="#d8b878" stroke-width="5" stroke-linecap="round"/><circle cx="440" cy="208" r="7" fill="none" stroke="#d8b878" stroke-width="4"/>
    ${farolDeMano(354,130,.9)}`),

  carta:()=>lienzo("Una carta de Anselmo sobre la mesa de la torre, con la lámpara encendida",`
    ${nocheAlMar(150)}
    ${bote(300,180,.5)}${bote(640,176,.45)}
    <path d="M440 70L0 10V130ZM440 70L880 10V130Z" fill="#ffe9a8" opacity=".16"/>
    <circle cx="440" cy="70" r="96" fill="url(#n-halo)"/><circle cx="440" cy="70" r="30" fill="#fff4d2" stroke="url(#g-bronce)" stroke-width="9"/>
    <rect x="426" y="102" width="28" height="70" fill="url(#g-bronce)"/>
    <path d="M200 176H680L760 260H120Z" fill="url(#g-madera)" filter="url(#sombra)"/>
    <g transform="translate(432 212) rotate(-5)"><rect x="-84" y="-30" width="168" height="60" rx="3" fill="#f6ebc2"/><path d="M-66 -14H60M-66 0H66M-66 14H20" stroke="#6a5230" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="15" r="9" fill="#b3261c"/></g>
    ${farolDeMano(530,196,.8)}`)
});
