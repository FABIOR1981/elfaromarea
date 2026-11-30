/* Portada en 3D real con Three.js. Si WebGL o los módulos fallan, queda la ilustración vectorial. */
let _three=null;
const cargaThree=()=>_three||(_three=import("../vendor/three.module.js"));

async function faro3D(marco){
  let T;
  try{T=await cargaThree()}catch(_){return}
  if(!marco.isConnected)return;
  const c=document.createElement("canvas");c.className="faro3d";c.setAttribute("aria-hidden","true");
  let r;
  try{r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true})}catch(_){return}
  r.setPixelRatio(Math.min(devicePixelRatio||1,2));
  r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
  const esc=new T.Scene();
  esc.fog=new T.FogExp2(0x0b2a4a,.028);
  const cam=new T.PerspectiveCamera(42,2.2,.1,200);

  /* Luces: luna fría, relleno tenue y la lámpara cálida del faro */
  esc.add(new T.HemisphereLight(0x7fa3e0,0x12233a,1));
  const luna=new T.DirectionalLight(0xcfe0ff,2.6);luna.position.set(-9,10,-12);esc.add(luna);
  const lampara=new T.PointLight(0xffd68a,60,26,1.6);lampara.position.set(3.6,8.6,0);esc.add(lampara);

  /* Mar con olas animadas */
  const mar=new T.Mesh(new T.PlaneGeometry(90,70,110,90),new T.MeshStandardMaterial({color:0x185f82,emissive:0x06243a,roughness:.22,metalness:.35,flatShading:true}));
  mar.rotation.x=-Math.PI/2;mar.position.set(0,0,-18);esc.add(mar);
  const pos=mar.geometry.attributes.position,base=Float32Array.from(pos.array);

  /* Isla y rocas */
  const roca=new T.MeshStandardMaterial({color:0x1b2636,roughness:.9,flatShading:true});
  const isla=new T.Mesh(new T.IcosahedronGeometry(2.7,2),roca);
  isla.scale.set(1.5,.7,1.2);isla.position.set(3.6,.1,0);
  const ip=isla.geometry.attributes.position;
  for(let i=0;i<ip.count;i++){const x=ip.getX(i),y=ip.getY(i),z=ip.getZ(i),k=1+Math.sin(x*2.3+y*1.7)*Math.cos(z*2.1+x)*.07;ip.setXYZ(i,x*k,y*k,z*k)}
  isla.geometry.computeVertexNormals();
  esc.add(isla);
  [[1.2,.2,2.4,.8],[6.6,.1,1.2,.9],[5.4,.1,2.8,.5],[.6,.1,-.8,.6]].forEach(([x,y,z,s])=>{const m=new T.Mesh(new T.DodecahedronGeometry(s,0),roca);m.position.set(x,y,z);m.rotation.set(x,z,y);esc.add(m)});

  /* Faro: cuerpo cónico con franjas, galería, linterna y techo */
  const faro=new T.Group();faro.position.set(3.6,1.55,0);esc.add(faro);
  const h=1.25,n=5;
  for(let i=0;i<n;i++){
    const rb=1.05-i*.09,rt=1.05-(i+1)*.09;
    const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,40),new T.MeshStandardMaterial({color:i%2?0xd8453a:0xf4ecd8,roughness:.55,metalness:.05}));
    m.position.y=h/2+i*h;faro.add(m);
  }
  const alto=n*h;
  const galeria=new T.Mesh(new T.CylinderGeometry(.95,.95,.16,40),new T.MeshStandardMaterial({color:0x2a2f3a,roughness:.5,metalness:.5}));galeria.position.y=alto+.05;faro.add(galeria);
  const baranda=new T.Mesh(new T.TorusGeometry(.9,.03,8,48),galeria.material);baranda.rotation.x=Math.PI/2;baranda.position.y=alto+.45;faro.add(baranda);
  const cristal=new T.Mesh(new T.CylinderGeometry(.5,.5,.9,32),new T.MeshStandardMaterial({color:0xfff0b5,emissive:0xffd68a,emissiveIntensity:2.6,roughness:.2}));cristal.position.y=alto+.58;faro.add(cristal);
  const techo=new T.Mesh(new T.ConeGeometry(.66,.6,32),galeria.material);techo.position.y=alto+1.33;faro.add(techo);
  const punta=new T.Mesh(new T.SphereGeometry(.07,12,12),galeria.material);punta.position.y=alto+1.7;faro.add(punta);
  /* Rayos giratorios y resplandor */
  const haz=new T.Group();haz.position.set(0,alto+.58,0);faro.add(haz);
  const matHaz=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
  [0,Math.PI].forEach(a=>{
    const g=new T.ConeGeometry(3,34,32,1,true);g.translate(0,-17,0);g.rotateZ(Math.PI/2);
    const col=[];const pp=g.attributes.position;for(let i=0;i<pp.count;i++){const f=Math.max(0,1-pp.getX(i)/34);col.push(f*f,f*f*.92,f*f*.68)}g.setAttribute('color',new T.Float32BufferAttribute(col,3));
    const m=new T.Mesh(g,matHaz);m.rotation.y=a;haz.add(m);
  });
  const glow=(()=>{const k=document.createElement("canvas");k.width=k.height=128;const x=k.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,236,170,.95)");g.addColorStop(.35,"rgba(255,214,130,.35)");g.addColorStop(1,"rgba(255,214,130,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(k)})();
  const resplandor=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));
  resplandor.scale.set(7,7,1);resplandor.position.y=alto+.58;faro.add(resplandor);

  /* Luna con halo y estrellas */
  const lunaMesh=new T.Mesh(new T.SphereGeometry(1.5,32,32),new T.MeshBasicMaterial({color:0xfff4d2,fog:false}));lunaMesh.position.set(-11,11.5,-34);esc.add(lunaMesh);
  const halo=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.7,fog:false}));halo.scale.set(13,13,1);halo.position.copy(lunaMesh.position);esc.add(halo);
  const ep=new Float32Array(900);
  for(let i=0;i<300;i++){const a=Math.random()*Math.PI*2,b=Math.random()*1.1+.12,R=90;ep[i*3]=Math.cos(a)*Math.cos(b)*R;ep[i*3+1]=Math.sin(b)*R;ep[i*3+2]=-Math.abs(Math.sin(a)*Math.cos(b)*R)-10}
  const eg=new T.BufferGeometry();eg.setAttribute("position",new T.BufferAttribute(ep,3));
  const estrellas=new T.Points(eg,new T.PointsMaterial({color:0xfff4d8,size:.55,sizeAttenuation:true,fog:false,transparent:true,opacity:.9}));esc.add(estrellas);

  /* Barquito que se mece */
  const bote=new T.Group();esc.add(bote);
  const casco=new T.Mesh(new T.BoxGeometry(1.5,.28,.5),new T.MeshStandardMaterial({color:0x3a2a1c,roughness:.7}));
  casco.geometry.translate(0,.14,0);bote.add(casco);
  const mastil=new T.Mesh(new T.CylinderGeometry(.02,.02,1.5,6),new T.MeshStandardMaterial({color:0xcdbf9f}));mastil.position.y=.95;bote.add(mastil);
  const vela=new T.Shape();vela.moveTo(0,0);vela.lineTo(.62,0);vela.lineTo(0,1.25);
  const velaM=new T.Mesh(new T.ShapeGeometry(vela),new T.MeshStandardMaterial({color:0xeadfc4,side:T.DoubleSide,roughness:.8}));velaM.position.set(.03,.25,0);bote.add(velaM);
  const farol=new T.PointLight(0xffd68a,4,5);farol.position.set(0,1.7,0);bote.add(farol);
  const chispa=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));chispa.scale.set(.9,.9,1);chispa.position.y=1.7;bote.add(chispa);

  const mueve=!sinMovimiento();
  const ajusta=()=>{
    const w=marco.clientWidth,hh=marco.clientHeight;if(!w||!hh)return;
    r.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<1.6?58:42;cam.updateProjectionMatrix();
  };
  new ResizeObserver(ajusta).observe(marco);ajusta();
  marco.prepend(c);
  const raiz=document.documentElement.style;
  const t0=performance.now();
  let listo=false;
  function cuadro(){
    if(!c.isConnected){r.dispose();return}
    const t=(performance.now()-t0)/1000;
    if(!document.hidden){
      const px=parseFloat(raiz.getPropertyValue("--px"))||0,py=parseFloat(raiz.getPropertyValue("--py"))||0;
      cam.position.set(-1.2+px*1.1,4.2-py*.5,15.5);cam.lookAt(2.6+px*.3,5.2,0);
      for(let i=0;i<pos.count;i++){
        const x=base[i*3],y=base[i*3+1];
        pos.setZ(i,Math.sin(x*.55+t*.9)*.16+Math.cos(y*.7+t*.7)*.14+Math.sin((x+y)*1.3+t*1.6)*.05);
      }
      pos.needsUpdate=true;mar.geometry.computeVertexNormals();
      haz.rotation.y=t*.7;
      lampara.intensity=60+Math.sin(t*3.1)*4+Math.sin(t*7.3)*2;
      bote.position.set(-1.4+Math.sin(t*.12)*.4,.12+Math.sin(t*1.3)*.07,5.2);bote.rotation.z=Math.sin(t*1.1)*.05;bote.rotation.x=Math.sin(t*.9)*.03;
      estrellas.material.opacity=.75+Math.sin(t*1.7)*.15;
      r.render(esc,cam);
      if(!listo){listo=true;marco.classList.add("con3d")}
    }
    if(mueve)requestAnimationFrame(cuadro);
  }
  cuadro();
}
