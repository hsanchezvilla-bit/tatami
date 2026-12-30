import re
s=open('/home/claude/uni/base_bjj.html').read();U='/home/claude/uni/src/'
def q(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
# --- barra: Inicio, Entrenar, Comer, Progreso, Aprender
i=s.index('<nav aria-label="Secciones">');j=s.index('</nav>',i);n=s[i:j]
B=re.findall(r'<button data-v="(\w+)">.*?</button>',n,re.S);bt={k:re.search(r'<button data-v="'+k+r'">.*?</button>',n,re.S)[0] for k in B}
bt['ejercicios']=bt['ejercicios'].replace('Ejercicios','Entrenar')
bt['comida']='<button data-v="comida"><svg viewBox="0 0 24 24"><path d="M3 12h18a9 9 0 0 1-5 8H8a9 9 0 0 1-5-8zM8 8c-1-1.500 1-2.500 0-4M12 8c-1-1.500 1-2.500 0-4M16 8c-1-1.500 1-2.500 0-4"/></svg>Comer</button>'
s=s[:i]+'<nav aria-label="Secciones">\n'+'\n'.join(bt[k] for k in('semana','ejercicios','comida','progreso','aprender'))+'\n'+s[j:]
q("ORDER=['semana','ejercicios','progreso','comida','aprender']","ORDER=['semana','ejercicios','comida','progreso','aprender']")
q('const views=["semana","ejercicios","progreso","comida","aprender","cocina"];','const views=["semana","ejercicios","comida","progreso","aprender"];')
q("ejercicios:'Ejercicios',progreso:'Progreso',comida:'Nutrición',cocina:'Cocina'","ejercicios:'Entrenar',progreso:'Progreso',comida:'Comer'")
q('function go(v,fromH){if(!views.includes(v))v="semana";','function go(v,fromH){if(v==="cocina"){v="comida";window.SUB0="rec"}if(!views.includes(v))v="semana";')
q("b.classList.toggle('on',b.dataset.v===(v==='cocina'?'comida':v))","b.classList.toggle('on',b.dataset.v===v)")
q("document.body.classList.toggle('cocina',v==='cocina');if(v==='cocina')abreCocina();","")
i=s.index("/* Cocina (Bajo Cero) vive en la misma dirección");j=s.index("\nfunction go(v,fromH)",i);s=s[:i]+"/* Cocina vive en la misma dirección y comparte los datos de este teléfono: ver COMER más abajo */"+s[j:]
# --- la vista Cocina aparte desaparece; Nutrición pasa a ser Comer
i=s.index('<section class="view" id="v-cocina"');j=s.index('<section class="view" id="v-comida"',i);s=s[:i]+s[j:]
i=s.index('<section class="view" id="v-comida"');j=s.index('</section>',i)+10;V=s[i:j]
inner=V[V.index('<div class="wrap">')+18:V.rindex('</div></section>')]
inner=re.sub(r'<h1>Nutrición para el tatami</h1>\n<div class="belt" aria-hidden="true"></div>\n<div class="seg" id="nseg".*?</div>\n','',inner,flags=re.S)
def take(a,b):
    global inner
    i=inner.index(a);j=inner.index(b,i);x=inner[i:j];inner=inner[:i]+inner[j:];return x
for k in('guiaCong','bloquesCard','polloCard','arrozCard','bolsasCard','taperCard'): assert f'id="{k}"' in inner
G=take('<div class="card" id="guiaCong">','</div>\n<div class="sub" id="s-shop">')
G=G.replace('>Organiza tu congelador · guía completa<','>Organiza tu congelador<').replace('Todo lo que venden en esos cursos, gratis y adaptado a tu plan.','El sistema completo, adaptado a tu plan.')
inner=inner.replace('<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h3>Tu meta</h3>','<div class="card" id="metaC"><div class="row" style="justify-content:space-between;align-items:center"><h3>Objetivo</h3>',1).replace('<p class="sm mut" style="margin:10px 0 6px">¿Qué día es hoy?</p><div class="seg" id="dtypes"','<div class="seg dtq" id="dtypes"',1)
assert 'id="metaC"' in inner and 'dtq' in inner
inner=re.sub(r'<div class="sub( on)?" id="s-\w+">','<div>',inner);inner=re.sub(r'<div class="card cmHoy" id="cmHoy"></div>','',inner)
NV='<section class="view" id="v-comida" aria-label="Comer"><div class="seg" id="nseg" role="group" aria-label="Partes de Comer"><button data-s="hoy" class="on">Hoy</button><button data-s="rec">Recetas</button><button data-s="sem">Semana</button><button data-s="frz">Freezer</button><button data-s="shop">Compras</button></div>\n'+'\n'.join(f'<div class="sub{" on" if k=="hoy" else ""}" id="s-{k}"></div>' for k in('hoy','rec','sem','frz','shop'))+'</section>\n<div id="viejo" hidden>'+inner+'</div>\n<div id="gCong" hidden>'+G+'</div>'
s=s[:i]+NV+s[j:]
i=s.index("$('#ckBack').onclick");j=s.index('\n',s.index("$('#nseg').onclick=",i));s=s[:i]+s[j+1:]
# --- calendario antiguo fuera; entra COMER dentro del bloque principal
i=s.rindex('<script>\n(function(){\nconst W0=new Date(2027,0,4),X=window.BFIT;');j=s.index('</script>',i)+9;s=s[:i]+s[j:]
k=s.rindex('\n}\n</script>');s=s[:k]+'\n'+open(U+'comer.js').read()+s[k:]
q("window.BFIT={go:(v,r)=>{ckRec=r||'';go(v)},","window.BFIT={go,")
i=s.index("addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||!e.data.bajocero)");j=s.index('\n',i);s=s[:i]+s[j+1:]
q("function openRec(id){const r=R.find(x=>x.id===id);if(!r)return;","function openRec(id){const r=R.find(x=>x.id===id);if(!r)return;if(window.COMER&&COMER.deVieja(id))return;")
q("dtype=wk==='bjj'?'bjj':SES[wk]?'fuerza':'descanso';","dtype=todayIdx===6&&st.get('bjj_plan','patio')==='patio'?'descanso':wk==='bjj'?'bjj':SES[wk]?'fuerza':'descanso';")
# --- inicio: tu día junta comida y entrenamiento
q("q.d.slice(0,2):q.d}</button>`).join('')}</div>\n","q.d.slice(0,2):q.d}</button>`).join('')}</div>\n<div data-tudia><div class=\"tdsk\"></div></div>\n")
q('<div class="card hcom" id="hcom"></div>','<div id="hcom" data-tudia><div class="tdsk"></div></div>')
q("const hoyT=new Date().toLocaleDateString('es-CL'","{const p0=PAT.find(x=>x.k===tk),f0=qfOf(p0.q);window.HOYENT={k:tk,n:p0.n.replace(/ \\((.*?)\\)/,''),q:p0.q.toLowerCase(),c:f0.c,i:f0.i,mins:k===tk?mins:Math.round(p0.ids.reduce((a,id)=>{const e=LX(id),q=etParse(e);return a+(q.work?q.sets*q.work*(q.sides||1):q.sets*40*(q.sides||1))+q.sets*(q.rest||45)},0)/60)};setTimeout(()=>window.COMER&&COMER.pinta())}\nconst hoyT=new Date().toLocaleDateString('es-CL'")
q("""<button data-fa="diary"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/>""","""<button data-cx="comi" class="fa-cy"><svg viewBox="0 0 24 24"><path d="M3 12h18a9 9 0 0 1-5 8H8a9 9 0 0 1-5-8zM8 8c-1-1.500 1-2.500 0-4M12 8c-1-1.500 1-2.500 0-4M16 8c-1-1.500 1-2.500 0-4"/></svg><b>Comí algo</b><span>suma a tu día</span></button>
<button data-fa="diary"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/>""")
# --- al terminar de entrenar: qué comer
q("return `<div class=\"cday\"><b>Cierra el día</b>","return `${window.COMER?COMER.tras():''}<div class=\"cday\"><b>Cierra el día</b>")
q('<p class="trlab">Estira 5 min y toma agua.</p>','<p class="trlab">Estira 5 min y toma agua.</p>')
# --- progreso y aprender
q("P.hist.push(det);","P.hist.push(det);{const f=document.createElement('div');f.id='foodP';P.comida=[f]}",1)
q('<button data-pt="bjj">BJJ</button><button data-pt="hist">Historial</button>','<button data-pt="comida">Comida</button><button data-pt="bjj">BJJ</button><button data-pt="hist">Historial</button>')
q("[h1,kp,ps,tb,pn.hoy,pn.cuerpo,pn.bjj,pn.hist]","[h1,kp,ps,tb,pn.hoy,pn.cuerpo,pn.comida,pn.bjj,pn.hist]")
q('<button data-at="acad">Academia</button>','<button data-at="coc">Cocina</button><button data-at="acad">Academia</button>')
q("const guide=$q('#v-semana details.guide');","{const d=document.createElement('div'),c=document.createElement('div'),g=$q('#gCong');d.className='apane';d.dataset.ap='coc';c.id='ckAp';d.append(c);if(g){[...g.children].forEach((x,i)=>{if(!i){x.querySelectorAll('details').forEach(z=>z.open=false);d.append(x);return}const t=document.createElement('details'),h=x.querySelector('h3');t.className='card cfd';t.id=x.id;x.removeAttribute('id');t.innerHTML='<summary></summary>';t.firstChild.textContent=h.textContent;h.remove();x.classList.remove('card');t.append(x);d.append(t)});g.remove()}panes.coc=d}\nconst guide=$q('#v-semana details.guide');")
q("[ch[0],ch[1],intro,tabs,panes.curso,panes.pos,panes.emp,panes.acad]","[ch[0],ch[1],intro,tabs,panes.curso,panes.pos,panes.emp,panes.coc,panes.acad]")
q('data-at="emp">Primeros pasos<','data-at="emp">Primeros pasos<')
q('<h1>Jiu-jitsu desde cero</h1>','<h1>Aprender</h1>')
q('Lo que necesitas saber antes de tu primera clase y durante los primeros 3 meses. Esto no reemplaza a tu profesor','Jiu-jitsu desde cero y cocina para sostenerlo. Esto no reemplaza a tu profesor')
# --- respaldo completo: entrenamiento y comida
q("if(k&&k.startsWith('bjj_'))o[k]","if(k&&(k.startsWith('bjj_')||k==='bajocero1'))o[k]")
q("for(const k in o)if(k.startsWith('bjj_')){","for(const k in o)if(k.startsWith('bjj_')||k==='bajocero1'){")
q("'Nutrición','","'Comida','",s.count("'Nutrición','"))
i=s.index('</style>',s.index('.rlbar i{animation:rlt linear forwards!important}}'));s=s[:i]+'\n'+open(U+'comer.css').read()+s[i:]
open('/home/claude/uni/app.html','w').write(s);print(len(s))
