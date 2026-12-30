import re,os,shutil,json,hashlib,sys
A='/home/claude/app/';U='/home/claude/uni/';T='/home/claude/tatami/';O=T+'bajocero'
shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'/icons');shutil.copytree(U+'fonts',O+'/fonts')
s=open(U+'bc.html').read();nx=open(U+'nexo.js').read()
rd=lambda f:open(f,'rb').read()
VER=hashlib.sha1(s.encode()+nx.encode()+b''.join(rd(A+f) for f in('recetas.js','datos.js','platos.js','packs.js'))+rd(U+'app.html')).hexdigest()[:8]
def q(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
s=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="robots" content="noindex, nofollow"><meta name="description" content="Cocina, congela y come toda la semana">',s,count=1)
q('<link rel="apple-touch-icon" href="icon-180.png">','<link rel="apple-touch-icon" sizes="180x180" href="icons/icon-180.png"><link rel="manifest" href="manifest.json"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">')
for f in('recetas','datos','platos','packs','nexo'): q(f'src="{f}.js"',f'src="{f}.js?v={VER}"')
q('</body>','<script>if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{})}</script>\n</body>')
open(O+'/index.html','w').write(s);open(O+'/nexo.js','w').write(nx.replace('__VER__',VER))
for f in('recetas.js','datos.js','platos.js','packs.js'): shutil.copy(A+f,O)
for z in(180,192,512): shutil.copy(A+f'logo/icon-{z}.png',O+'/icons/')
shutil.copy(A+'logo/favicon.svg',O+'/icons/logo.svg')
ic=[{"src":f"icons/icon-{z}.png","sizes":f"{z}x{z}","type":"image/png","purpose":p} for z in(192,512) for p in('any','maskable')]
json.dump({"name":"Bajo Cero","short_name":"Bajo Cero","description":"Cocina, congela y come toda la semana","id":"./","start_url":"./","scope":"./","display":"standalone","orientation":"portrait","lang":"es-CL","background_color":"#101013","theme_color":"#101013","icons":ic},open(O+'/manifest.json','w'),ensure_ascii=False,indent=1)
F=sorted(os.path.relpath(os.path.join(d,f),O) for d,_,x in os.walk(O) for f in x);JS=[f for f in F if f.endswith('.js')]
open(O+'/sw.js','w').write("/* Bajo Cero: funciona sin internet y siempre abre la última versión. Lo genera pack.py */\nconst V='"+VER+"',C='bajocero-'+V,F="+json.dumps(F)+""";
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f+(f.endsWith('.js')?'?v='+V:''),{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('bajocero-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);
if(r.mode==='navigate'){const g=()=>c.match('index.html');try{const n=await Promise.race([fetch(u.pathname,{cache:'no-store'}),new Promise((_,x)=>setTimeout(x,3000))]);if(n&&n.ok){c.put('index.html',n.clone());return n}return(await g())||n}catch(_){return(await g())||Response.error()}}
const h=await c.match(r);if(h)return h;try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(_){return(await c.match(r,{ignoreSearch:true}))||Response.error()}})())});
""")
a=open(U+'app.html').read().replace('__VER__',VER);open(T+'index.html','w').write(a)
w=open(U+'base_sw.js').read()
def r(x,y):
    global w
    assert w.count(x)==1,x;w=w.replace(x,y)
r('tatami-v94',sys.argv[1] if len(sys.argv)>1 else 'tatami-v95')
r('"gear.json"]','"gear.json",'+','.join(f'"bajocero/{f}.js?v={VER}"' for f in('recetas','datos','platos','packs','nexo'))+']')
r('if(same&&(u.pathname.includes("/examen/")','const nx=same&&/\\/bajocero\\/(recetas|datos|platos|packs|nexo)\\.js$/.test(u.pathname);if(nx){e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(_){return(await caches.match(r,{ignoreSearch:true}))||Response.error()}}));return}\nif(same&&(u.pathname.includes("/examen/")')
open(T+'sw.js','w').write(w)
m=json.load(open(T+'manifest.json'));m['shortcuts']=[{"name":"Entrenar hoy","short_name":"Entrenar","url":"./#semana","icons":[{"src":"icon-192.png","sizes":"192x192"}]},{"name":"Tu comida de hoy","short_name":"Comer","url":"./#comida"},{"name":"Recetas","url":"./#cocina"},{"name":"Progreso","url":"./#progreso"}];json.dump(m,open(T+'manifest.json','w'),ensure_ascii=False)
print(VER)
