importScripts("js/version.js");
const VERSION=`faro-v${VERSION_JUEGO}`;
const BASE=["./","index.html","css/estilos.css","css/pintado.css","css/fuentes.css","js/faro3d.js","js/version.js","js/pintado.js","img/anselmo-cueva.webp","img/anselmo-puerta.webp","img/biblioteca.webp","img/bote-luz.webp","img/bruma-bote.webp","img/camarote.webp","img/canal.webp","img/cueva-mar.webp","img/cueva-perla.webp","img/deposito.webp","img/dos-faros.webp","img/entrada-cueva.webp","img/escuela.webp","img/faro-apagado.webp","img/faro-tormenta.webp","img/foto-anselmo.webp","img/frasco.webp","img/gaviota-amanecer.webp","img/gaviota-gris.webp","img/isla-perla.webp","img/linterna.webp","img/mapa.webp","img/mapa-isla.webp","img/mirador.webp","img/pasadizo.webp","img/pergamino.webp","img/pesquero-puerto.webp","img/pizarra.webp","img/puerta-faro.webp","img/puerta-taller.webp","img/puerta-torre.webp","img/reloj.webp","img/retrato-anselmo.webp","img/retrato-brujula.webp","img/retrato-bruma.webp","img/retrato-pepa.webp","img/sala-lampara.webp","img/sala-maquinas.webp","img/sala-senales.webp","img/taller.webp","img/tormenta.webp","img/trepada.webp","js/arte.js","js/escenas.js","js/sonido.js","js/personajes.js","js/datos.js","js/capitulos2.js","js/extras.js","js/mejoras.js","js/mapa.js","js/mecanismos.js","js/minijuegos.js","js/juego.js","manifest.webmanifest","iconos/faro-192.png","iconos/faro-512.png"];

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
