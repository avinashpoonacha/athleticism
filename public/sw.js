/* VERSION is injected by scripts/build.mjs from version.js. */
const CACHE='athleticism-v1.5.2';
const ASSETS=['./','./index.html','./style.css','./app.js','./plan.js','./db.js','./health.js','./coach.js','./updates.js','./version.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('athleticism-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;e.respondWith((async()=>{const cache=await caches.open(CACHE);if(e.request.mode==='navigate')return await cache.match('./index.html')||fetch(e.request);return await cache.match(e.request)||fetch(e.request)})())});
