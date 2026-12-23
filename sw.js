const C='strecke-v1',F=['./','index.html','manifest.webmanifest','icon.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Sofort aus dem Speicher anzeigen, im Hintergrund erneuern
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||net));
  e.waitUntil(net.catch(()=>{}));
});
