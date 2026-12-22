const CACHE='academia-mcb-shell-v48';
const SHELL=['./','./index.html','./manifest.webmanifest','./assets/icon-mcb-v48-192.png','./assets/icon-mcb-v48-512.png','./assets/icon-mcb-v48-maskable-512.png','./assets/apple-touch-icon-mcb-v48.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('academia-mcb-shell-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return; const url=new URL(req.url); if(url.origin!==location.origin)return; if(req.mode==='navigate'){event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));}return response;}).catch(()=>caches.match('./index.html')));} });
