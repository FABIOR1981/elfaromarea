const sonido=(()=>{
  let ctx=null,mudo=null,activo=true;
  // El almacenamiento puede no existir en vistas embebidas; el sonido sigue activo por defecto
  try{activo=localStorage.getItem("faro_sonido")!=="0"}catch(_){}

  function audio(){
    if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A()}
    if(ctx.state==="suspended")ctx.resume();
    return ctx;
  }
  function tono(f,t0,dur,tipo="sine",vol=.1){
    const c=audio();if(!c||!activo)return;
    const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;
    o.type=tipo;o.frequency.value=f;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.05);
  }
  function olas(){
    const c=audio();if(!c||mudo)return;
    const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
    let u=0;for(let i=0;i<n;i++){u=(u+.02*(Math.random()*2-1))/1.02;d[i]=u*3.5}
    const fuente=c.createBufferSource();fuente.buffer=b;fuente.loop=true;
    const filtro=c.createBiquadFilter();filtro.type="lowpass";filtro.frequency.value=500;
    const g=c.createGain();g.gain.value=.12;
    const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.1;lg.gain.value=.06;lfo.connect(lg).connect(g.gain);
    mudo=c.createGain();mudo.gain.value=activo?1:0;
    fuente.connect(filtro).connect(g).connect(mudo).connect(c.destination);fuente.start();lfo.start();
  }
  return{
    get activo(){return activo},
    iniciar(){olas()},
    alternar(){
      activo=!activo;
      try{localStorage.setItem("faro_sonido",activo?"1":"0")}catch(_){}
      if(activo)olas();
      if(mudo)mudo.gain.value=activo?1:0;
      return activo;
    },
    tono(f){tono(f,0,.4,"triangle",.1)},
    clic(){tono(660,0,.09,"triangle",.07)},
    pista(){tono(880,0,.12);tono(1175,.1,.25)},
    error(){tono(150,0,.28,"sawtooth",.05)},
    exito(){[523,659,784,1047].forEach((f,i)=>tono(f,i*.12,.4,"triangle",.09))},
    luz(){[262,330,392,523,659,784,1047].forEach((f,i)=>tono(f,i*.14,.9,"sine",.08))}
  };
})();
