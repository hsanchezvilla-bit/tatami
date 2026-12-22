/* App del examen de título: funciona sin internet. Primero intenta la versión nueva; si no hay red, usa la guardada. */
const C='examen-app-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(C),r=await fetch('./index.html',{cache:'no-store'}),h=await r.clone().text();await c.put('./index.html',r);
  const u=[...h.matchAll(/<script src="(data\/[^"]+)"/g)].map(m=>m[1]).concat(['manifest.json','icons/icon-32.png','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png']);await Promise.all(u.map(x=>c.add(new Request(x,{cache:'no-cache'})).catch(()=>{})))})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('examen-app-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
const plazo=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(new Error('lento')),ms))]);
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
  if(/\/voz\//.test(u.pathname))return; // el motor y los audios los guarda la propia app
  if(font){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok||n.type==='opaque'){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n})));return}
  const k=r.mode==='navigate'?'./index.html':u.pathname;
  e.respondWith((async()=>{const c=await caches.open(C);const red=fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}).then(n=>{if(n.ok){const x=n.clone();e.waitUntil(c.put(k,x).catch(()=>{}))}return n});
    try{const n=await plazo(red,4000);if(n.ok)return n;return(await c.match(k,{ignoreSearch:true}))||n}catch(_){return(await c.match(k,{ignoreSearch:true}))||red}})())});
