const C="tatami-v99",SHELL=["./","index.html","three.min.js","manifest.json","icon-192.png","icon-512.png","icon-180.png"],LAZY=["xbot.glb","prices.json","gear.json","bajocero/recetas.js?v=75c7315d","bajocero/datos.js?v=75c7315d","bajocero/platos.js?v=75c7315d","bajocero/packs.js?v=75c7315d","bajocero/nexo.js?v=75c7315d"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(async c=>{await c.addAll(SHELL);c.addAll(LAZY).catch(()=>{})}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{const k=await caches.keys();await Promise.all(k.filter(x=>x.startsWith("tatami-")&&x!==C).map(x=>caches.delete(x)));if(self.registration.navigationPreload)try{await self.registration.navigationPreload.enable()}catch(_){}await self.clients.claim()})())});
const put=(req,res)=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(req,cp))}return res};
const timeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),ms))]);
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
const same=u.origin===self.location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;const nx=same&&/\/bajocero\/(recetas|datos|platos|packs|nexo)\.js$/.test(u.pathname);if(nx){e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(_){return(await caches.match(r,{ignoreSearch:true}))||Response.error()}}));return}
if(same&&(u.pathname.includes("/examen/")||u.pathname.includes("/rayen/")||u.pathname.includes("/biblioteca/")||u.pathname.includes("/bajocero/")))return;
if(r.mode==="navigate"){e.respondWith((async()=>{const cached=()=>caches.match("index.html").then(x=>x||caches.match("./"));
try{const pre=await e.preloadResponse;const net=pre||fetch(r.url,{cache:"no-store"});const res=await timeout(Promise.resolve(net),3500);if(res&&res.ok){put("index.html",res.clone());return res}return(await cached())||res}
catch(_){return(await cached())||Response.error()}})());return}
if(same&&/\/(prices|gear)\.json$/.test(u.pathname)){e.respondWith(timeout(fetch(r),3000).then(res=>put(r,res)).catch(()=>caches.match(r,{ignoreSearch:true})));return}
e.respondWith(caches.match(r,{ignoreSearch:same}).then(hit=>{const net=fetch(r).then(res=>put(r,res)).catch(()=>hit);if(hit){e.waitUntil(net.then(()=>{},()=>{}));return hit}return net}))});
