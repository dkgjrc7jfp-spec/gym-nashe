// Guarda la app en el celu: abre siempre desde la copia y la actualiza cuando hay internet.
const C='mi-rutina-app',F=['./index.html','./manifest.json','./icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const k=q.mode==='navigate'?'./index.html':q;
 const net=fetch(q.mode==='navigate'?'./index.html':q.url,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(C)).put(k,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(k).then(r=>r||net))});
