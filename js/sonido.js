const sonido=(()=>{
  let ctx=null,maestro=null,bus=null,olasOn=false,activo=true,pedido="calma",modo=null,timer=0,paso=0;
  // El almacenamiento puede no existir en vistas embebidas; el sonido sigue activo por defecto
  try{activo=localStorage.getItem("faro_sonido")!=="0"}catch(_){}

  const CLIMAS={
    calma:{base:220,esc:[0,2,4,7,9],cada:1.8,tipo:"sine",vol:.05,pad:[0,7]},
    misterio:{base:196,esc:[0,3,5,7,10],cada:2.2,tipo:"sine",vol:.05,pad:[0,7]},
    cueva:{base:146.8,esc:[0,3,7,10],cada:2.8,tipo:"triangle",vol:.05,pad:[0,3]},
    tension:{base:130.8,esc:[0,1,5,6,7],cada:1.3,tipo:"triangle",vol:.04,pad:[0,6]},
    triunfo:{base:261.6,esc:[0,4,7,12,16],cada:.55,tipo:"triangle",vol:.05,pad:[0,7]}
  };

  function audio(){
    if(!ctx){
      const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
      ctx=new A();
      maestro=ctx.createGain();maestro.gain.value=activo?1:0;maestro.connect(ctx.destination);
      bus=ctx.createGain();bus.gain.value=.9;
      const eco=ctx.createDelay(1),fb=ctx.createGain();eco.delayTime.value=.42;fb.gain.value=.38;
      bus.connect(maestro);bus.connect(eco);eco.connect(fb).connect(eco);eco.connect(maestro);
    }
    if(ctx.state==="suspended")ctx.resume();
    return ctx;
  }
  function tono(f,t0,dur,tipo="sine",vol=.1,destino){
    const c=audio();if(!c||!activo)return;
    const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;
    o.type=tipo;o.frequency.value=f;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.02,dur/3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g).connect(destino||maestro);o.start(t);o.stop(t+dur+.05);
  }
  function suave(f,dur,tipo,vol){
    const c=ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
    o.type=tipo;o.frequency.value=f;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.35);g.gain.linearRampToValueAtTime(0,t+dur);
    o.connect(g).connect(bus);o.start(t);o.stop(t+dur+.05);
  }
  function olas(){
    const c=audio();if(!c||olasOn)return;olasOn=true;
    const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
    let u=0;for(let i=0;i<n;i++){u=(u+.02*(Math.random()*2-1))/1.02;d[i]=u*3.5}
    const fuente=c.createBufferSource();fuente.buffer=b;fuente.loop=true;
    const filtro=c.createBiquadFilter();filtro.type="lowpass";filtro.frequency.value=500;
    const g=c.createGain();g.gain.value=.12;
    const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.1;lg.gain.value=.06;lfo.connect(lg).connect(g.gain);
    fuente.connect(filtro).connect(g).connect(maestro);fuente.start();lfo.start();
  }
  function arranca(m){
    clearTimeout(timer);modo=m;paso=0;
    const k=CLIMAS[m]||CLIMAS.calma;
    const siguiente=()=>{
      if(modo!==m)return;
      if(activo&&ctx){
        const f=k.base*2**(k.esc[Math.floor(Math.random()*k.esc.length)]/12)*(Math.random()<.35?2:1);
        suave(f,k.cada*2.4,k.tipo,k.vol);
        if(paso%6===0)k.pad.forEach(s=>suave(k.base/2*2**(s/12),k.cada*7,"sine",k.vol*.9));
      }
      paso++;timer=setTimeout(siguiente,k.cada*1000*(.8+Math.random()*.5));
    };
    siguiente();
  }
  return{
    get activo(){return activo},
    iniciar(){if(!audio())return;olas();if(!modo)arranca(pedido)},
    musica(m){pedido=m;if(ctx&&m!==modo)arranca(m)},
    alternar(){
      activo=!activo;
      try{localStorage.setItem("faro_sonido",activo?"1":"0")}catch(_){}
      if(activo)this.iniciar();
      if(maestro)maestro.gain.value=activo?1:0;
      return activo;
    },
    tono(f){tono(f,0,.4,"triangle",.1)},
    clic(){tono(660,0,.09,"triangle",.07)},
    pista(){tono(880,0,.12);tono(1175,.1,.25)},
    error(){tono(150,0,.28,"sawtooth",.05)},
    exito(){[523,659,784,1047].forEach((f,i)=>tono(f,i*.12,.4,"triangle",.09))},
    logro(){[784,988,1319].forEach((f,i)=>tono(f,i*.1,.5,"triangle",.08))},
    luz(){[262,330,392,523,659,784,1047].forEach((f,i)=>tono(f,i*.14,.9,"sine",.08))},
    trueno(){
      const c=audio();if(!c||!activo)return;
      const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
      for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;
      const f=c.createBufferSource();f.buffer=b;
      const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=260;
      const g=c.createGain();g.gain.value=.5;
      f.connect(lp).connect(g).connect(maestro);f.start();
    }
  };
})();
