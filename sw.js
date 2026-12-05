importScripts("js/version.js");
const VERSION=`faro-v${VERSION_JUEGO}`;
const BASE=["./","index.html","css/estilos.css","css/pintado.css","css/fuentes.css","js/faro3d.js","js/version.js","js/pintado.js","img/faro-tormenta.webp","img/biblioteca.webp","img/anselmo-puerta.webp","img/cueva-perla.webp","img/sala-senales.webp","img/taller.webp","js/arte.js","js/escenas.js","js/sonido.js","js/personajes.js","js/datos.js","js/capitulos2.js","js/extras.js","js/mejoras.js","js/mapa.js","js/mecanismos.js","js/minijuegos.js","js/juego.js","manifest.webmanifest","iconos/faro-192.png","iconos/faro-512.png"];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
// Muestra lo guardado al instante y actualiza en segundo plano, así los cambios nuevos llegan en la próxima apertura
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(VERSION).then(async c=>{
    const guardado=await c.match(e.request);
    const red=fetch(e.request).then(r=>{if(r.ok&&(r.type==="basic"||r.type==="cors"))c.put(e.request,r.clone());return r}).catch(()=>guardado);
    return guardado||red;
  }));
});
