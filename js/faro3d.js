/* Ilustraciones en 3D real con Three.js. Si WebGL o los módulos fallan, queda la ilustración vectorial. */
let _three=null,_r=null,_c=null,_ficha=0,_actual=null,_glow=null;
const cargaThree=()=>_three||(_three=import("../vendor/three.module.js"));

const PAL={
  noche:{fog:0x0b2a4a,dens:.028,hemi:[0x7fa3e0,0x12233a,1],luz:[0xcfe0ff,2.6,[-9,10,-12]],mar:0x185f82,emi:0x06243a,fondo:["#02050d","#0a1d3c","#1b4468"],estrellas:true},
  mar:{fog:0x0a2540,dens:.032,hemi:[0x6f93d0,0x0e1c30,.9],luz:[0xbcd2ff,2.2,[-9,10,-12]],mar:0x154c66,emi:0x05202f,fondo:["#040813","#0d2547","#25527a"],estrellas:true},
  amanecer:{fog:0xc07a80,dens:.02,hemi:[0xffd2a8,0x2a3b5a,1.15],luz:[0xffc58a,3.2,[-12,4,-10]],mar:0x3a7a9a,emi:0x1a2f48,fondo:["#221d52","#b34f7b","#ffb877"],estrellas:false}
};
/* Suma de luz sin tocar el alfa: sobre el cielo transparente no oscurece el fondo */
const SUMA=T=>({blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
const mundoX=x=>(x-440)/48;
const lejosX=x=>(x-440)/440*22;
const lejosY=y=>(212-(y+40))/212*18+2;

function textoBrillo(T){
  if(_glow)return _glow;
  const k=document.createElement("canvas");k.width=k.height=128;
  const x=k.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,"rgba(255,236,170,.95)");g.addColorStop(.35,"rgba(255,214,130,.35)");g.addColorStop(1,"rgba(255,214,130,0)");
  x.fillStyle=g;x.fillRect(0,0,128,128);
  return _glow=new T.CanvasTexture(k);
}
function libera(esc){
  esc.traverse(o=>{
    o.geometry?.dispose();
    const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.dispose());
  });
}

function construye(T,o,pal){
  const esc=new T.Scene(),glow=textoBrillo(T),vivos=[];
  const brillo=(color,tam,x,y,z,op=1)=>{
    const s=new T.Sprite(new T.SpriteMaterial({map:glow,color,...SUMA(T),depthWrite:false,transparent:true,opacity:op,fog:false}));
    s.scale.set(tam,tam,1);s.position.set(x,y,z);return s;
  };
  esc.fog=new T.FogExp2(pal.fog,pal.dens*(o.niebla?1.7:1));
  const hemi=new T.HemisphereLight(pal.hemi[0],pal.hemi[1],pal.hemi[2]);esc.add(hemi);
  if(o.tormenta){esc.fog.color.set(0x07121f);esc.fog.density*=1.5;hemi.intensity*=.55}
  const luz=new T.DirectionalLight(pal.luz[0],pal.luz[1]);luz.position.set(...pal.luz[2]);esc.add(luz);

  /* Mar con olas animadas */
  const mar=new T.Mesh(new T.PlaneGeometry(90,70,90,70),new T.MeshStandardMaterial({color:pal.mar,emissive:pal.emi,roughness:.22,metalness:.35,flatShading:true}));
  mar.rotation.x=-Math.PI/2;mar.position.set(0,0,-18);esc.add(mar);
  const pos=mar.geometry.attributes.position,base=Float32Array.from(pos.array);

  const roca=new T.MeshStandardMaterial({color:0x1b2636,roughness:.9,flatShading:true});
  const nuevaIsla=(x,z,s)=>{
    const m=new T.Mesh(new T.IcosahedronGeometry(2.7,2),roca);
    m.scale.set(1.5*s,.7*s,1.2*s);m.position.set(x,.1,z);
    const ip=m.geometry.attributes.position;
    for(let i=0;i<ip.count;i++){const px=ip.getX(i),py=ip.getY(i),pz=ip.getZ(i),k=1+Math.sin(px*2.3+py*1.7)*Math.cos(pz*2.1+px)*.07;ip.setXYZ(i,px*k,py*k,pz*k)}
    m.geometry.computeVertexNormals();esc.add(m);return m;
  };

  /* Faro: cuerpo cónico con franjas, galería, linterna y techo */
  const construyeFaro=(x,z,esca,lit)=>{
    const g=new T.Group();g.position.set(x,1.55*esca,z);g.scale.setScalar(esca);esc.add(g);
    const h=1.25,n=5;
    for(let i=0;i<n;i++){
      const rb=1.05-i*.09,rt=1.05-(i+1)*.09;
      const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,40),new T.MeshStandardMaterial({color:i%2?0xd8453a:0xf4ecd8,roughness:.55,metalness:.05}));
      m.position.y=h/2+i*h;g.add(m);
    }
    const alto=n*h,hierro=new T.MeshStandardMaterial({color:0x2a2f3a,roughness:.5,metalness:.5});
    const gal=new T.Mesh(new T.CylinderGeometry(.95,.95,.16,40),hierro);gal.position.y=alto+.05;g.add(gal);
    const bar=new T.Mesh(new T.TorusGeometry(.9,.03,8,48),hierro);bar.rotation.x=Math.PI/2;bar.position.y=alto+.45;g.add(bar);
    const cristal=new T.Mesh(new T.CylinderGeometry(.5,.5,.9,32),new T.MeshStandardMaterial(lit?{color:0xfff0b5,emissive:0xffd68a,emissiveIntensity:2.6,roughness:.2}:{color:0x16263c,roughness:.25,metalness:.4}));
    cristal.position.y=alto+.58;g.add(cristal);
    const techo=new T.Mesh(new T.ConeGeometry(.66,.6,32),hierro);techo.position.y=alto+1.33;g.add(techo);
    const punta=new T.Mesh(new T.SphereGeometry(.07,12,12),hierro);punta.position.y=alto+1.7;g.add(punta);
    const f={g,alto,esca,haz:null,lampara:null};
    if(lit){
      f.lampara=new T.PointLight(0xffd68a,60,26,1.6);f.lampara.position.set(x,(1.55+alto+.6)*esca,z+.3);esc.add(f.lampara);
      f.haz=new T.Group();f.haz.position.set(0,alto+.58,0);g.add(f.haz);
      const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.3,...SUMA(T),depthWrite:false,side:T.DoubleSide,fog:false});
      /* Rayo como abanico cruzado: sin borde ni tapa visibles al girar */
      const L=34,W=3.2,v=[0,0,0,L,W,0,L,-W,0,0,0,0,L,0,W,L,0,-W],col=[];
      for(let i=0;i<6;i++)col.push(...(i%3===0?[1,.92,.68]:[0,0,0]));
      const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(v,3));geo.setAttribute("color",new T.Float32BufferAttribute(col,3));
      [0,Math.PI].forEach(a=>{const m=new T.Mesh(geo,mat);m.rotation.y=a;f.haz.add(m)});
      g.add(brillo(0xffffff,7,0,alto+.58,0));
    }
    return f;
  };

  let faro=null,faroX=0;
  if(o.faro){
    faroX=mundoX(o.faro.x);const esca=(o.faro.s||1.2)/1.2;
    nuevaIsla(faroX,0,esca);
    [[1.2,.2,2.4,.8],[6.6,.1,1.2,.9],[5.4,.1,2.8,.5],[.6,.1,-.8,.6]].forEach(([x,y,z,s])=>{
      const m=new T.Mesh(new T.DodecahedronGeometry(s*esca,0),roca);m.position.set(faroX+(x-3.6)*esca,y,z*esca);m.rotation.set(x,z,y);esc.add(m);
    });
    faro=construyeFaro(faroX,0,esca,!!o.faro.lit);
    if(o.faro.puerta){
      const p=new T.Mesh(new T.BoxGeometry(.5,.9,.1),new T.MeshStandardMaterial({color:0x2a1d12,emissive:0xffb347,emissiveIntensity:.8}));
      p.position.set(faroX,1.55*esca+.45*esca,1.05*esca);p.scale.setScalar(esca);esc.add(p);
      esc.add(brillo(0xffc36a,2.4,faroX,1.55*esca+.5*esca,1.3*esca,.8));
    }
  }

  /* Astros */
  const dia=o.sol;
  if(o.luna){
    const r=Math.max(.9,o.luna[2]*.07),p=[lejosX(o.luna[0]),lejosY(o.luna[1]),-34];
    const m=new T.Mesh(new T.SphereGeometry(r,32,32),new T.MeshBasicMaterial({color:0xfff4d2,fog:false}));m.position.set(...p);esc.add(m);
    esc.add(brillo(0xffffff,r*8.5,...p,.7));
  }
  if(dia){
    const r=Math.max(1.2,dia[2]*.07),p=[lejosX(dia[0]),lejosY(dia[1]),-42];
    const m=new T.Mesh(new T.SphereGeometry(r,32,32),new T.MeshBasicMaterial({color:0xfff0c4,fog:false}));m.position.set(...p);esc.add(m);
    esc.add(brillo(0xffb870,r*10,...p,.9));
  }
  let estrellas=null;
  if(pal.estrellas){
    const ep=new Float32Array(900);
    for(let i=0;i<300;i++){const a=Math.random()*Math.PI*2,b=Math.random()*1.1+.12,R=90;ep[i*3]=Math.cos(a)*Math.cos(b)*R;ep[i*3+1]=Math.sin(b)*R;ep[i*3+2]=-Math.abs(Math.sin(a)*Math.cos(b)*R)-10}
    const eg=new T.BufferGeometry();eg.setAttribute("position",new T.BufferAttribute(ep,3));
    estrellas=new T.Points(eg,new T.PointsMaterial({color:0xfff4d8,size:.55,sizeAttenuation:true,fog:false,transparent:true,opacity:.9}));esc.add(estrellas);
  }

  /* Barcos que se mecen */
  const barco=(x,z,esca,color=0x3a2a1c,vela=0xeadfc4,luzOn=true)=>{
    const b=new T.Group();b.position.set(x,.12,z);b.scale.setScalar(esca);esc.add(b);
    const casco=new T.Mesh(new T.BoxGeometry(1.5,.28,.5),new T.MeshStandardMaterial({color,roughness:.7}));casco.geometry.translate(0,.14,0);b.add(casco);
    const mastil=new T.Mesh(new T.CylinderGeometry(.02,.02,1.5,6),new T.MeshStandardMaterial({color:0xcdbf9f}));mastil.position.y=.95;b.add(mastil);
    const v=new T.Shape();v.moveTo(0,0);v.lineTo(.62,0);v.lineTo(0,1.25);
    const vm=new T.Mesh(new T.ShapeGeometry(v),new T.MeshStandardMaterial({color:vela,side:T.DoubleSide,roughness:.8}));vm.position.set(.03,.25,0);b.add(vm);
    if(luzOn)b.add(brillo(0xffd68a,.9,0,1.7,0));
    vivos.push({b,x,z,fase:Math.random()*6});return b;
  };
  const zDe=y=>-3+(y-190)/5;
  (o.barcos||[]).forEach(([x,y,s,ap])=>ap?barco(mundoX(x),zDe(y),.85+s*.6,0x0b0810,0x1a1520,false):barco(mundoX(x),zDe(y),.85+s*.6));
  const e=o.e3||[];

  if(e.includes("bruma")){
    barco(mundoX(320),zDe(214)+1.5,1.5,0x0b0810,0x1a1520,false);
    const fig=new T.Group();fig.position.set(faroX-2.2,1.2,1.4);esc.add(fig);
    const negro=new T.MeshStandardMaterial({color:0x07080e,roughness:.9});
    const cuerpo=new T.Mesh(new T.CapsuleGeometry(.28,.9,6,12),negro);cuerpo.position.y=.7;fig.add(cuerpo);
    const sombrero=new T.Mesh(new T.ConeGeometry(.38,.34,16),negro);sombrero.position.y=1.5;fig.add(sombrero);
    fig.add(brillo(0xffb347,.7,.3,.75,.25,.9));
  }
  if(e.includes("fantasma")){
    const g=barco(-6.5,-9,1.9,0x9fe8ff,0xbff3ff,false);
    g.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.28;m.material.emissive=new T.Color(0x6fd6f0);m.material.emissiveIntensity=.6}});
    esc.add(brillo(0x8fe8ff,9,-6.5,2,-9,.35));
  }
  if(e.includes("cuerda")&&o.barcos.length>1){
    const [A,B]=o.barcos.map(([x,y])=>new T.Vector3(mundoX(x),1.0,zDe(y)));
    const M=A.clone().lerp(B,.5);M.y-=.35;
    const soga=new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(A,M,B),24,.025,6),new T.MeshStandardMaterial({color:0xd8b878,roughness:.9}));esc.add(soga);
  }
  if(e.includes("isla")){
    nuevaIsla(3.4,-1,.8);
    const cofre=new T.Mesh(new T.BoxGeometry(.8,.5,.55),new T.MeshStandardMaterial({color:0x6b4423,roughness:.7}));cofre.position.set(3.4,1.05,-.4);esc.add(cofre);
    const perla=new T.Mesh(new T.SphereGeometry(.17,16,16),new T.MeshStandardMaterial({color:0xe6ffff,emissive:0x8ff3ff,emissiveIntensity:2.5}));perla.position.set(3.4,1.55,-.4);esc.add(perla);
    const pl=new T.PointLight(0x8ff3ff,14,9,1.6);pl.position.set(3.4,1.8,.2);esc.add(pl);
    esc.add(brillo(0x8ff3ff,3.6,3.4,1.55,-.4));
  }
  if(e.includes("faro2")){
    nuevaIsla(-4.8,-3,.45);const f=construyeFaro(-4.8,-3,.45,true);if(f.haz)f.haz.rotation.y=2;
    vivos.push({faro2:f});
    const chico=new T.Mesh(new T.CapsuleGeometry(.07,.2,4,8),new T.MeshStandardMaterial({color:0x2e9bd6,roughness:.8}));chico.position.set(-4.35,1.78,-2.7);esc.add(chico);
    const farolito=brillo(0xffd27a,.9,-4.25,1.8,-2.6,1);esc.add(farolito);
  }
  if(e.includes("luz")){
    esc.add(brillo(0x8ff3ff,7,mundoX(790),1.6,-14,.9));esc.add(brillo(0xe6ffff,.9,mundoX(790),1.6,-14));
  }
  if(e.includes("chicos")&&faro){
    const cols=[0xe0483c,0xffc857,0x2e9bd6,0x7bd88f];
    [-1.5,-1.1,-.7,-.3].forEach((dx,i)=>{
      const m=new T.MeshStandardMaterial({color:cols[i],roughness:.8});
      const c=new T.Mesh(new T.CapsuleGeometry(.1,.3,4,8),m);c.position.set(faroX+dx-1.3,1.15+(i%2)*.04,1.6);esc.add(c);
      const cab=new T.Mesh(new T.SphereGeometry(.085,10,8),new T.MeshStandardMaterial({color:0xf1c9a0,roughness:.8}));cab.position.set(c.position.x,c.position.y+.3,1.6);esc.add(cab);
    });
    const cv=document.createElement("canvas");cv.width=512;cv.height=128;const g=cv.getContext("2d");
    g.fillStyle="#a67c52";g.fillRect(0,0,512,128);g.strokeStyle="#3a2412";g.lineWidth=10;g.strokeRect(5,5,502,118);
    g.fillStyle="#2a1608";g.font="700 40px 'Special Elite',monospace";g.textAlign="center";g.textBaseline="middle";g.fillText("ESCUELA",256,40);g.fillText("DE NAVEGANTES",256,90);
    const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
    const tablero=new T.Mesh(new T.BoxGeometry(1.9,.5,.06),[0,1,2,3].map(()=>new T.MeshStandardMaterial({color:0x7a5638})).concat([new T.MeshStandardMaterial({map:tx,roughness:.85}),new T.MeshStandardMaterial({color:0x7a5638})]));
    tablero.position.set(faroX-3.7,1.95,1.5);esc.add(tablero);
    [-.6,.6].forEach(dx=>{const p=new T.Mesh(new T.CylinderGeometry(.04,.04,1.1,6),new T.MeshStandardMaterial({color:0x4a2f1b}));p.position.set(faroX-3.6+dx,1.2,1.5);esc.add(p)});
  }

  /* Niebla: velos blandos que derivan */
  const velos=[];
  if(o.niebla)[[-4,1.4,2],[3,1.9,0],[0,1.1,5]].forEach(([x,y,z],i)=>{
    const v=brillo(0xcfe3f5,16,x,y,z,.16);v.scale.set(18,3.4,1);esc.add(v);velos.push({v,x,i});
  });

  let lluvia=null,fogonazo=null;
  if(o.tormenta){
    const n=900,p=new Float32Array(n*6);
    for(let i=0;i<n;i++){const x=Math.random()*40-20,y=Math.random()*12,z=Math.random()*-20+5;p.set([x,y,z,x-.12,y-.7,z],i*6)}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(p,3));
    lluvia=new T.LineSegments(g,new T.LineBasicMaterial({color:0xaac4e0,transparent:true,opacity:.45,fog:false}));lluvia.frustumCulled=false;esc.add(lluvia);
    fogonazo=brillo(0xdbe8ff,46,-5,6,-12,0);esc.add(fogonazo);
  }
  return{
    esc,faroX,tieneFaro:!!faro,
    actualiza(t){
      for(let i=0;i<pos.count;i++){
        const x=base[i*3],y=base[i*3+1];
        pos.setZ(i,Math.sin(x*.55+t*.9)*.16+Math.cos(y*.7+t*.7)*.14+Math.sin((x+y)*1.3+t*1.6)*.05);
      }
      pos.needsUpdate=true;mar.geometry.computeVertexNormals();
      if(faro?.haz)faro.haz.rotation.y=Math.sin(t*.55)*.9;
      if(faro?.lampara)faro.lampara.intensity=60+Math.sin(t*3.1)*4+Math.sin(t*7.3)*2;
      vivos.forEach(v=>{
        if(v.faro2){if(v.faro2.haz)v.faro2.haz.rotation.y=Math.sin(t*.45+2)*.9;return}
        v.b.position.set(v.x+Math.sin(t*.12+v.fase)*.3,.12+Math.sin(t*1.3+v.fase)*.07,v.z);
        v.b.rotation.z=Math.sin(t*1.1+v.fase)*.05;v.b.rotation.x=Math.sin(t*.9+v.fase)*.03;
      });
      if(lluvia){
        const a=lluvia.geometry.attributes.position.array;
        for(let i=0;i<a.length;i+=6){a[i+1]-=.28;a[i+4]-=.28;if(a[i+1]<0){a[i+1]+=12;a[i+4]+=12}}
        lluvia.geometry.attributes.position.needsUpdate=true;
        const c=t%6.5,r=c<.12||(c>.28&&c<.36)?1:0;
        fogonazo.material.opacity=r*.9;hemi.intensity=(pal.hemi[2]*.55)+r*2.2;
      }
      velos.forEach(({v,x,i})=>{v.position.x=x+Math.sin(t*.08+i*2)*3});
      if(estrellas)estrellas.material.opacity=.75+Math.sin(t*1.7)*.15;
    }
  };
}

async function faro3D(marco){
  const mia=++_ficha;
  const svg=marco?.querySelector("svg[data-esc]");if(!svg)return;
  let o;try{o=JSON.parse(svg.dataset.esc)}catch(_){return}
  let T;try{T=await cargaThree()}catch(_){return}
  if(mia!==_ficha||!marco.isConnected)return;
  if(!_r){
    _c=document.createElement("canvas");_c.className="faro3d";_c.setAttribute("aria-hidden","true");
    try{_r=new T.WebGLRenderer({canvas:_c,antialias:true,alpha:true})}catch(_){_r=null;return}
    _r.setPixelRatio(Math.min(devicePixelRatio||1,2));
    _r.outputColorSpace=T.SRGBColorSpace;_r.toneMapping=T.ACESFilmicToneMapping;_r.toneMappingExposure=1.05;
  }
  const pal=PAL[o.clave]||PAL.noche;
  if(_actual)libera(_actual);
  const mundo=construye(T,o,pal);_actual=mundo.esc;
  const cam=new T.PerspectiveCamera(42,2.2,.1,200);
  const [c0,c1,c2]=pal.fondo;
  marco.style.setProperty("--fondo3d",`linear-gradient(180deg,${c0} 0%,${c1} 55%,${c2} 74%,${c2} 100%)`);
  const ajusta=()=>{
    const w=marco.clientWidth,h=marco.clientHeight;if(!w||!h)return;
    _r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.6?58:42;cam.updateProjectionMatrix();
  };
  const obs=new ResizeObserver(ajusta);obs.observe(marco);ajusta();
  marco.prepend(_c);_c.style.opacity=0;
  const raiz=document.documentElement.style,t0=performance.now(),mueve=!sinMovimiento();
  const mirax=mundo.tieneFaro?mundo.faroX*.72:0,mira=mundo.tieneFaro?5.2:3.6,altura=mundo.tieneFaro?4.2:3.2;
  let listo=false,par=0;
  const lento=matchMedia("(pointer:coarse)").matches;
  function cuadro(){
    if(mia!==_ficha||!_c.isConnected){obs.disconnect();return}
    par^=1;
    if(!document.hidden&&(!mueve||!(lento&&par))){
      const t=(performance.now()-t0)/1000;
      const px=parseFloat(raiz.getPropertyValue("--px"))||0,py=parseFloat(raiz.getPropertyValue("--py"))||0;
      cam.position.set(mirax-3.8+px*1.1,altura-py*.5,15.5);cam.lookAt(mirax+px*.3,mira,0);
      mundo.actualiza(t);
      _r.render(mundo.esc,cam);
      if(!listo){listo=true;_c.style.opacity=1;marco.classList.add("con3d")}
    }
    if(mueve)requestAnimationFrame(cuadro);
  }
  cuadro();
}
