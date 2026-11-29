/* Retratos de los personajes (viewBox 100x100) con expresión, parpadeo y boca animada */
const ajustes={
  pepa:{ojos:[[58,42]],r:4.6,iris:"#10131c",cejas:[[50,35,65,34]],ceja:"#8a96a8",grosor:2.2},
  brujula:{ojos:[[38,52],[62,52]],r:7.5,iris:"#ffd23f",gato:true},
  anselmo:{ojos:[[42,48],[58,48]],r:2.4,iris:"#2a1d15",cejas:[[36,43,47,42],[64,43,53,42]],ceja:"#f3f1ec",grosor:2.8},
  bruma:{ojos:[[44,50],[58,50]],r:2.4,iris:"#2a1d15",cejas:[[40,44,48,43],[62,44,54,43]],ceja:"#2a1d15",grosor:2.6}
};
const desvioCejas={normal:[0,0],feliz:[-2,-3],sorpresa:[-5,-6],miedo:[-4,-8],triste:[2,-4],enojo:[-3,3]};

function rostro(clave,animo){
  const c=ajustes[clave];let o="";
  c.ojos.forEach(([x,y])=>{
    if(animo==="feliz")o+=`<path d="M${x-c.r*1.4} ${y+1}Q${x} ${y-c.r*1.6} ${x+c.r*1.4} ${y+1}" fill="none" stroke="${c.gato?"#10131c":c.iris}" stroke-width="2.6" stroke-linecap="round"/>`;
    else if(animo==="miedo"||animo==="sorpresa")o+=c.gato
      ?`<ellipse cx="${x}" cy="${y}" rx="${c.r+1.2}" ry="${c.r+2.6}" fill="${c.iris}"/><circle cx="${x}" cy="${y}" r="4.2" fill="#10131c"/><circle cx="${x+1.4}" cy="${y-1.6}" r="1.6" fill="#fff"/>`
      :`<circle cx="${x}" cy="${y}" r="${c.r*1.9}" fill="#fff" stroke="#10131c" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${c.r*.8}" fill="${c.iris}"/>`;
    else o+=`<g class="parp" style="transform-origin:${x}px ${y}px">`+(c.gato
      ?`<ellipse cx="${x}" cy="${y}" rx="${c.r}" ry="8.5" fill="${c.iris}"/><ellipse cx="${x}" cy="${y}" rx="2.2" ry="7" fill="#10131c"/><circle cx="${x+2}" cy="${y-4}" r="1.6" fill="#fff"/>`
      :`<circle cx="${x}" cy="${y}" r="${c.r}" fill="${c.iris}"/>${clave==="pepa"?`<circle cx="${x+1.6}" cy="${y-1.6}" r="1.5" fill="#fff"/>`:""}`)+`</g>`;
  });
  if(c.gato&&(animo==="enojo"||animo==="triste")){
    const [[x1,y1],[x2,y2]]=c.ojos,e=animo==="enojo";
    o+=`<path d="M${x1-9} ${y1-10}L${x1+9} ${y1-10}L${e?x1+9:x1-9} ${y1+(e?1:3)}Z" fill="#1d2130"/><path d="M${x2+9} ${y2-10}L${x2-9} ${y2-10}L${e?x2-9:x2+9} ${y2+(e?1:3)}Z" fill="#1d2130"/>`;
  }
  const [dOut,dIn]=desvioCejas[animo]||[0,0];
  (c.cejas||[]).forEach(([xo,yo,xi,yi])=>{o+=`<path d="M${xo} ${yo+dOut}L${xi} ${yi+dIn}" stroke="${c.ceja}" stroke-width="${c.grosor}" stroke-linecap="round" fill="none"/>`});
  return o;
}
function bocaBruma(animo){
  const trazo=d=>`<path class="boca" style="transform-origin:51px 62px" d="${d}" stroke="#2a1d15" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if(animo==="feliz")return trazo("M43 61Q51 68 59 61");
  if(animo==="triste"||animo==="enojo")return trazo("M44 65Q51 59 58 65");
  if(animo==="miedo"||animo==="sorpresa")return `<ellipse class="boca" style="transform-origin:51px 63px" cx="51" cy="63" rx="3.4" ry="4.4" fill="#4a1d1d"/>`;
  return trazo("M44 62Q51 65 58 62");
}

const retratos={
  pepa:a=>`<circle cx="50" cy="50" r="50" fill="#9fd0ee"/>
    <path d="M0 78Q30 66 50 76T100 74V100H0Z" fill="#2a7aa8"/>
    <path d="M22 54Q26 86 56 88Q82 84 84 60Q68 70 50 64Z" fill="#a9b9cd"/>
    <path d="M28 60Q40 80 62 80" fill="none" stroke="#7d90a8" stroke-width="2" stroke-linecap="round"/>
    <circle cx="48" cy="46" r="26" fill="#f7f9fc"/>
    <path d="M26 36Q34 20 54 22Q40 28 36 40Z" fill="#dfe7f1"/>
    <path d="M70 44L94 52L70 52Z" fill="#ffb347"/><path class="boca" style="transform-origin:70px 52px" d="M70 52L94 52L70 58Z" fill="#f08a24"/><circle cx="86" cy="54" r="1.8" fill="#d8453a"/>
    ${rostro("pepa",a)}
    <circle cx="46" cy="52" r="5" fill="#ffb8a8" opacity="${a==="feliz"?.8:.5}"/>`,
  brujula:a=>`<circle cx="50" cy="50" r="50" fill="#5c4a86"/>
    <circle cx="80" cy="22" r="9" fill="#fff4d2"/><circle cx="76" cy="19" r="9" fill="#5c4a86"/>
    <path d="M24 42L26 12L46 28Z" fill="#171a26"/><path d="M76 42L74 12L54 28Z" fill="#171a26"/>
    <path d="M29 34L30 20L40 29Z" fill="#a8586d"/><path d="M71 34L70 20L60 29Z" fill="#a8586d"/>
    <path d="M18 100Q18 78 50 76Q82 78 82 100Z" fill="#171a26"/>
    <ellipse cx="50" cy="56" rx="30" ry="27" fill="#1d2130"/>
    ${rostro("brujula",a)}
    <path d="M46 63L54 63L50 68Z" fill="#e88aa0"/><path class="boca" style="transform-origin:50px 68px" d="M50 68Q46 73 42 70M50 68Q54 73 58 70" fill="none" stroke="#c9d4e4" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M30 64L10 60M30 68L11 70M70 64L90 60M70 68L89 70" stroke="#c9d4e4" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="50" cy="88" r="6.5" fill="#ffc857" stroke="#a9741a" stroke-width="1.5"/><path d="M50 83L52 88L50 93L48 88Z" fill="#a9741a"/>`,
  bruma:a=>`<circle cx="50" cy="50" r="50" fill="#3a3f52"/>
    <path d="M8 100Q12 78 50 76Q88 78 92 100Z" fill="#1a1d29"/>
    <path d="M38 80L50 92L62 80L56 76H44Z" fill="#c8382d"/>
    <circle cx="50" cy="52" r="22" fill="#d9a888"/>
    <path d="M30 60Q32 78 50 80Q68 78 70 60Q62 68 50 66Q38 68 30 60Z" fill="#4a4036" opacity=".85"/>
    ${rostro("bruma",a)}${bocaBruma(a)}
    <path d="M18 38Q50 4 82 38Q50 30 18 38Z" fill="#23283a"/><rect x="26" y="34" width="48" height="8" rx="2" fill="#12151f"/>
    <circle cx="50" cy="26" r="5" fill="#c8a24a"/>`,
  anselmo:a=>`<circle cx="50" cy="50" r="50" fill="#2d5d86"/>
    <path d="M10 100Q14 78 50 76Q86 78 90 100Z" fill="#1c3558"/>
    <circle cx="50" cy="50" r="22" fill="#e8b894"/>
    <path d="M26 54Q28 86 50 92Q72 86 74 54Q62 70 50 66Q38 70 26 54Z" fill="#f3f1ec"/>
    <path class="boca" style="transform-origin:50px 60px" d="M38 58Q50 54 62 58Q56 64 50 62Q44 64 38 58Z" fill="#fff"/>
    ${rostro("anselmo",a)}
    <circle cx="50" cy="53" r="3.4" fill="#d89a78"/>
    <path d="M24 40Q50 6 76 40Z" fill="#14233d"/><rect x="24" y="36" width="52" height="7" rx="2" fill="#0b1626"/>
    <circle cx="50" cy="26" r="6" fill="#ffc857"/><path d="M50 21V31M46 24H54" stroke="#a9741a" stroke-width="1.6" stroke-linecap="round"/>`
};
const retrato=(clave,animo="normal")=>retratos[clave]?`<span class="retrato"><svg viewBox="0 0 100 100" role="img" aria-label="${clave}">${retratos[clave](animo)}</svg></span>`:"";
