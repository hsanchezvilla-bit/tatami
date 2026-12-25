/* App del examen de título: abre al instante y funciona sin internet. Muestra la copia guardada y revisa por detrás si hay una versión nueva; la cambia completa, nunca a medias. */
const C='examen-app-2',N='examen-app-nueva';
const lista=h=>[...h.matchAll(/<script src="(data\/[^"]+)"/g)].map(m=>m[1]).concat(['manifest.json','icons/icon-32.png','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png']);
const trae=async(u)=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw new Error(u+' '+r.status);return r};
/* baja index y todos sus archivos a una caché aparte; solo si llegan todos reemplaza a la anterior */
async function baja(r,h){await caches.delete(N);const n=await caches.open(N),u=lista(h);await Promise.all(u.map(async x=>n.put(x,await trae(x))));await n.put('./index.html',r);const c=await caches.open(C),nu=new Set();for(const k of await n.keys()){await c.put(k,await n.match(k));nu.add(k.url)}for(const k of await c.keys())if(!nu.has(k.url)&&new URL(k.url).origin===location.origin)await c.delete(k);await caches.delete(N)}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const r=await trae('./index.html');await baja(r.clone(),await r.text())})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('examen-app-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
let en=null;const revisa=()=>en||(en=(async()=>{try{const r=await trae('./index.html'),h=await r.clone().text(),c=await caches.open(C),v=await c.match('./index.html');if(v&&await v.text()===h)return;await baja(r,h);if(v)for(const w of await self.clients.matchAll())w.postMessage('nueva')}catch(_){}finally{en=null}})());
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
  if(/\/voz\//.test(u.pathname))return; /* el motor y los audios los guarda la propia app */
  if(font){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok||n.type==='opaque'){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n})));return}
  const nav=r.mode==='navigate';if(nav&&!/\/(index\.html)?$/.test(u.pathname))return;
  e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(nav?'./index.html':r,{ignoreSearch:true});if(nav)e.waitUntil(revisa());if(g)return g;const n=await fetch(nav?r.url:r,{cache:'no-cache'});if(n.ok&&!nav){const x=n.clone();e.waitUntil(c.put(r,x).catch(()=>{}))}return n})())});
