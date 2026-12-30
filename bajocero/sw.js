/* Bajo Cero: abre al instante y funciona sin internet. Lo genera solo.py */
const C='bajocero-a1f97607c8',F=["datos.js", "fonts/instrument-sans.woff2", "fonts/newsreader.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/logo.svg", "index.html", "manifest.json", "packs.js", "platos.js", "recetas.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('bajocero-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true});return g||fetch(r)})())});
