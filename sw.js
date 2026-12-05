const CACHE_NAME = 'saenes-quest-v7.2.1';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('saenes-quest-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;e.respondWith((async()=>{const c=await caches.open(CACHE_NAME);try{const res=await fetch(r);if(res.ok&& (r.mode==='navigate'||FILES.some(f=>new URL(f,self.registration.scope).href===r.url)))await c.put(r,res.clone());return res}catch{return await c.match(r)||(r.mode==='navigate'&&await c.match('./index.html'))||new Response('Indisponible hors connexion',{status:503})}})())});
