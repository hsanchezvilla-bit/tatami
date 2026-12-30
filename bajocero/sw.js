/* Bajo Cero: funciona sin internet y siempre abre la última versión. Lo genera pack.py */
const V='632ace72',C='bajocero-'+V,F=["datos.js", "fonts/ancha.woff2", "fonts/grotesk.woff2", "fonts/inter.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/logo.svg", "index.html", "manifest.json", "nexo.js", "packs.js", "platos.js", "recetas.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f+(f.endsWith('.js')?'?v='+V:''),{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('bajocero-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);
if(r.mode==='navigate'){const g=()=>c.match('index.html');try{const n=await Promise.race([fetch(u.pathname,{cache:'no-store'}),new Promise((_,x)=>setTimeout(x,3000))]);if(n&&n.ok){c.put('index.html',n.clone());return n}return(await g())||n}catch(_){return(await g())||Response.error()}}
const h=await c.match(r);if(h)return h;try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(_){return(await c.match(r,{ignoreSearch:true}))||Response.error()}})())});
