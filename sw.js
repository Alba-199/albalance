// Albalance: funciona sin conexión. Busca primero la versión nueva y, si no hay internet, usa la guardada.
const C='albalance-v5';
const BASE=['./','index.html','manifest.json','icon-192-v3.png','icon-512-v3.png','icon-maskable-v3.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const nav=e.request.mode==='navigate'||e.request.url.endsWith('index.html')||e.request.url.endsWith('manifest.json');
  e.respondWith(fetch(e.request,nav?{cache:'no-store'}:{}).then(r=>{const cp=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(c=>c.put(e.request,cp));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
