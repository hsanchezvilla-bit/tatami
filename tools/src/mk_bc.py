import re
s=open('/home/claude/uni/base_bc.html').read()
def q(a,b,n=1):
    global s
    c=s.count(a);assert c>=1 and (n is None or c==n),(c,a[:90]);s=s.replace(a,b)
def cut(a,b,new=''):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
L=lambda p:next(l for l in s.split('\n') if l.startswith(p))
# --- estilo
cut('<style>','</style>','<style>\n'+open('/home/claude/uni/src/bc.css').read())
s=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n?','',s,1)
q('content="#171412"','content="#101013"');q('Look editorial blanco y negro con platos ilustrados desde arriba. También: recetario de congelados, meal prep.','Look oscuro con verde y amarillo y platos ilustrados desde arriba. También: recetario de congelados, meal prep.')
q('<script src="packs.js"></script>','<script src="packs.js"></script><script src="nexo.js"></script>')
# --- lo común sale de nexo.js
q(L('const norm=')+'\n','const{norm,slug,R,by,bn,num,ingr,suma,mac,cabe,MOM,pun,principal,BP,BD}=NX;\n')
for p in('const slug=','const R=RECETAS','{const g={};R.forEach','const FR=','const plw=','const CON=','const MOM=','const pun=','const principal=','const suma='): q(L(p)+'\n','')
q(L('const by=')+'\n','')
cut('const ingr=(s,k)=>','/* --- fotos de platos')
q(L('const mac=')+'\n','');q("const bn=Object.fromEntries(R.map(r=>[r.n,r])),GR=","const GR=")
i=s.index('const BP=[["Semana 1"');j=s.index("BT=['1 yogur proteico y 30 g de maní'",i);s=s[:i]+'const '+s[j:]
# --- semana compartida, con platos propios
q(L('const W0=')+'\n',"const W0=new Date(2027,0,4),dn=NX.dn,wkn=d=>NX.par(NX.sem(d))+1,sum=NX.mas,lunes=d=>sum(d,-((d.getDay()+6)%7)),sem=NX.sem,bpar=d=>NX.semana(sem(d)).i,WORK=NX.WORK;\n")
q(L('const WORK=')+'\n','')
q("const w=wkn(d),S=BP[bpar(d)],g=d.getDay(),n=dn(d),x=g?(g%2?S[1]:S[2]):null;return{w,g,x,S,","const w=wkn(d),W=NX.semana(sem(d)),S=[W.n,[W.a.n,W.a.s],[W.b.n,W.b.s]],g=d.getDay(),n=dn(d),xx=g?(g%2?W.a:W.b):null,x=xx&&[xx.n,xx.s];if(x)x.m=xx.m;return{w,g,x,S,")
q("l.push(BN[x.x[0]].map(v=>v*1.5))","l.push(x.x.m.map(v=>v*1.5))");q("big=x.r&&BN[x.x[0]]","big=x.r&&x.x.m")
q("w=wkn(c),S=BP[bpar(c)],B=BD[w];return{s,c,w,S,B,lun:lunes(c),L:[[bn[S[1][0]],4.5],[bn[S[2][0]],4.5],[bn[B[0]],4]]}","w=wkn(c),W=NX.semana(sem(c)),S=[W.n,[W.a.n,W.a.s],[W.b.n,W.b.s]],B=BD[w];return{s,c,w,W,S,B,lun:lunes(c),L:[[W.a.r,W.a.por],[W.b.r,W.b.por],[W.des.r,4]]}")
q("const bcomp=()=>[...suma(bctx().L).map(x=>(z=>z[0].toUpperCase()+z.slice(1))(x.b)+', '+x.a),'Yogur proteico para comer, 11 potes de 155 g con unos 16 g de proteína','Avena para los frascos, 140 g','Maní, 200 g','Plátanos, 2','Manzanas, 4'];","const bcomp=()=>NX.compras([sem(bctx().c)]).map(x=>x.b+', '+x.a);")
q("const{s,c,w,S,B,lun}=bctx()","const{s,c,w,W,S,B,lun}=bctx()")
q("[S[1][0],'4½ porciones: 3 bolsas grandes y 3 chicas',4.5],[S[2][0],'4½ porciones: 3 bolsas grandes y 3 chicas',4.5]","[S[1][0],num(W.a.por)+' porciones: 3 bolsas grandes y 3 chicas',W.a.por],[S[2][0],num(W.b.por)+' porciones: 3 bolsas grandes y 3 chicas',W.b.por]")
cut("binv:()=>{const{S,B,w}=bctx()","air:()=>","binv:()=>{NX.guardaSemana(sem(bctx().c));buzz();toast('Anotado lo que va al freezer')},\n")
q("w[sem(bctx().c)]=+e.i;lsw('bjj_mpweek',w);put(k,+e.i);buzz()","w[sem(bctx().c)]=+e.i;NX.ponMenu(sem(bctx().c),+e.i);put(k,+e.i);buzz()")
# --- escribir sin pisar lo que anotó la otra mitad de la app
q("const put=(k,v)=>{D[k]={k,v,t:Date.now()};","const junta=()=>{let ch=0;const n=NX.lee();for(const k in n)if(!D[k]||D[k].t<n[k].t){D[k]=n[k];ch=1;if(!Q.includes(k))Q.push(k)}if(ch)pump();return ch},put=(k,v)=>{junta();D[k]={k,v,t:Date.now()};")
q("const saveL=()=>{try{localStorage.setItem(LS,JSON.stringify(D))}catch(e){}},Q=[];","const saveL=()=>{try{localStorage.setItem(LS,JSON.stringify(D))}catch(e){}},Q=[];addEventListener('comida',()=>junta());")
# --- una sola navegación cuando vive dentro de BJJ Fit
q("const EMB=/[?&]bjj=1/.test(location.search);if(EMB)","if(EMB)")
q("let tab=/[?&]bjj=1/.test(location.search)?'dia':'cocina'","const EMB=/[?&]bjj=1/.test(location.search)&&parent!=window,P=()=>{try{return EMB?parent.COMER:null}catch(e){return null}},FUERA={dia:'hoy',cocina:'hoy',recetas:'rec',freezer:'frz',bjj:'sem'};let pila=[];const irA=h=>{if(EMB){if(pila[pila.length-1]!=h)pila.push(h);history.replaceState(null,'','#'+h);route()}else location.hash=h},atras=()=>{if($('#sh').classList.contains('on')){shut();return true}if(ck!=null){A.cx();return true}tts&&tts.stop();pila.pop();if(pila.length){history.replaceState(null,'','#'+pila[pila.length-1]);route();return true}sl=null;cur=null;$('#lay').innerHTML='';const p=P();p&&p.cierra();return false};\nlet tab=EMB?'escuela':'cocina'")
q("const TABS=/[?&]bjj=1/.test(location.search)?[['dia','Para ti','home'],['recetas','Recetas','book'],['menu','Armar semana','tray'],['freezer','Freezer','snow'],['escuela','Aprende','cap']]:","const TABS=")
q("tab:e=>{mision=null;go(e.c)}","tab:e=>{mision=null;go(e.c)},fuera:()=>atras()")
q("open:e=>{location.hash=e.id},close:()=>{","open:e=>irA(e.id),close:()=>{if(EMB){atras();return}")
q("bopen:e=>{nextPor=+e.p;location.hash=e.id}","bopen:e=>{nextPor=+e.p;irA(e.id)}");q("pview:()=>{location.hash='plan'}","pview:()=>irA('plan')")
q("sell:()=>{location.hash='selladora'},sx:()=>{tts&&tts.stop();sl=null;","sell:()=>irA('selladora'),sx:()=>{tts&&tts.stop();sl=null;if(EMB){atras();return}")
q("if(sl<SELL.length-1){sl++;drawS()}else{put('les-sell',1);A.sx();toast('Clase terminada')}","if(sl<SELL.length-1){sl++;drawS()}else{put('les-sell',1);toast('Clase terminada');A.sx()}")
q("const go=t=>{if(location.hash","const go=t=>{if(EMB){const p=P();if(FUERA[t]&&p){pila=[];$('#lay').innerHTML='';cur=null;p.va(FUERA[t],t=='recetas'?{f:flt,q}:fsub=='shop'&&t=='freezer'?{shop:1}:{});return}irA(t);return}if(location.hash")
q("$('#v').innerHTML=V[tab]();nav();","$('#v').innerHTML=(EMB?`<div class=\"emt\"><button data-a=\"fuera\">${ic('back')} Volver</button></div>`:'')+V[tab]();nav();")
q("tab=V[h]?h:EMB?'dia':'cocina';draw(1)","tab=V[h]?h:EMB?'escuela':'cocina';draw(1)")
q("const start=s=>{s=s||{};","window.BC={VER:NX.VER,ir(h,o={}){junta();if(o.por)nextPor=o.por;pila=[];sl=null;ck=null;cur=null;$('#lay').innerHTML='';if(h=='air'||h=='ali'||h=='met'){esub=h;h='escuela'}else if(h=='escuela')esub='lec';irA(h);if(o.cocina&&cur){ck=0;drawC()}},atras,relojes:()=>T,pill:()=>A.pill(),marco(t,b){const e=document.documentElement.style;e.setProperty('--t',t+'px');e.setProperty('--b',b+'px')}};\nconst start=s=>{s=s||{};")
q("if((e.key==LS||","if(cur&&$('#mcv')&&ck==null)$('#mcv').outerHTML=macv(cur);if((e.key==LS||")
q("bjj_(meta|dtype|mpweek)","bjj_(meta|dtype|mpweek|mpcust)")
# --- receta: misma ficha para todo
q("const drawR=()=>{const r=cur,o=$('#lay .sc'),y=o?o.scrollTop:0,h=recal(r);","const drawR=()=>{const r=cur,o=$('#lay .sc'),y=o?o.scrollTop:0,N=r.f=='N',h=N?[]:recal(r),k9=[0,1].map(i=>NX.semana(sem(new Date())+i)).flatMap(S=>[S.a,S.b]).find(x=>x.r==r&&Math.abs(x.por-por)<.01);")
q("${pic(r,1)}<h1>${r.n}</h1><p>${CATS[r.c]}${r.ch?', cocina chilena':''}${r.veg?', vegetariana':''}${r.af?', en air fryer':''}</p>${ORIGEN[r.n]?`<p class=\"sm\">Plato visto en ${ORIGEN[r.n]}. Receta propia de Bajo Cero.</p>`:''}</div>","<h1>${r.n}</h1><p>${CATS[r.c]}${r.ch?', cocina chilena':''}${r.veg?', vegetariana':''}${r.af?', en air fryer':''}</p>${ORIGEN[r.n]?`<p class=\"sm\">Plato visto en ${ORIGEN[r.n]}. Receta propia.</p>`:''}${pic(r,1)}</div>")
q("<div class=\"facts\"><span><b>${tmin(r.m)}</b><span class=\"mut sm\">en total</span></span><span><b>${LV[r.lv]}</b><span class=\"mut sm\">nivel</span></span><span><b>${meses(r)} meses</b><span class=\"mut sm\">en el freezer</span></span></div>","<div class=\"facts\"><span>${tmin(r.m)}</span><span>${LV[r.lv]}</span><span>${N?'Se come al momento':meses(r)+' meses en el freezer'}</span>${(n=>n?`<span>Tienes ${n} ${n==1?'bolsa':'bolsas'}</span>`:'')(NX.cuantas(r))}</div>")
q("style=\"padding-top:22px;padding-bottom:24px\">${macv(r)}","style=\"padding-bottom:24px\">${macv(r)}")
q("const x=ingr(s,por/4);return`<li><button class=\"${chk[i]","const x=ingr(s,por/r.b);return`<li><button class=\"${chk[i]");q("ingr(s,por/4)","ingr(s,por/cur.b)",None)
q("Sal y pimienta, a tu gusto.</p>","Sal y pimienta, a tu gusto.</p>${k9?`<p class=\"box sm\"><b>Para tu semana.</b> Con la olla lista, pésala y divídela en 9 partes: 2 por bolsa grande y 1 por chica. Salen 3 y 3.</p>`:''}")
i=s.index("<section><h2>A la bolsa</h2>");j=s.index("</section></div></div>\n<div class=\"foot\"><button class=\"btn s\" data-a=\"keep\">",i)
s=s[:i]+"${N?'':`"+s[i:j]+"</section>`}</div></div>\n<div class=\"foot\">${N?'':`<button class=\"btn s\" data-a=\"keep\">"+s[j+len("</section></div></div>\n<div class=\"foot\"><button class=\"btn s\" data-a=\"keep\">"):]
q("${ic('snow')} Guardar</button><button class=\"btn\" style=\"flex:1\" data-a=\"cook\">","${ic('snow')} Guardar</button>`}<button class=\"btn\" style=\"flex:1\" data-a=\"cook\">")
q("por=nextPor;nextPor=4;","por=nextPor||cur.b;nextPor=0;");q("let nextPor=4,","let nextPor=0,")
q("por:e=>{por=Math.min(24,","por:e=>{por=Math.min(24,")
q("...conge(r).map((t,i)=>","...(r.f=='N'?[]:conge(r)).map((t,i)=>")
q("Ten a mano una bandeja baja para enfriar y tus envases rotulados.'","'+(r.f=='N'?'Ten todo a mano: esto es rápido.':'Ten a mano una bandeja baja para enfriar y tus envases rotulados.')")
q("ck=null;drawR();keep('Listo. Guárdalo en tu freezer')}","ck=null;drawR();if(cur.f=='N')toast('Listo. Marca “Comí esto” para sumarlo a tu día');else keep('Listo. Guárdalo en tu freezer')}")
q("${r.f=='S'?'<div class=\"box\"><h3>Para cocinar","${r.f=='S'?'<div class=\"box\"><h3>Para cocinar")
q("const meses=r=>","const meses=r=>r.f=='N'?0:")
# --- aporte: come desde el freezer y entra a la semana
q("<button class=\"btn s w\" data-a=\"eatr\">${ic('ok')} ${ya?'Comí otra vez':'Comí esto'}</button></section>`","<div class=\"row\"><button class=\"btn s\" style=\"flex:1\" data-a=\"eatr\">${ic('ok')} ${ya?'Comí otra vez':'Comí esto'}</button>${NX.paraSemana(r)?`<button class=\"btn s\" style=\"flex:1\" data-a=\"asem\">${ic('cal')} A mi semana</button>`:''}</div></section>`")
q("clock:'<circle","cal:'<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"3\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>',clock:'<circle")
i=s.index("eatr:()=>{const m=mac(cur)");j=s.index("\nlogx:",i)
s=s[:i]+"""eatr:()=>{const r=cur,f=NX.come(r,lq),n=NX.cuantas(r);buzz();$('#mcv').outerHTML=macv(cur);toast('Anotado en tu día'+(f?`. ${n?'Quedan '+n:'No quedan'} en el freezer`:''),()=>{const l=NX.log();NX.quitaLog(l.length-1);cur&&$('#mcv')&&($('#mcv').outerHTML=macv(cur))})},
asem:()=>{const r=cur,h=new Date(),k0=sem(h)+(h.getDay()?0:1);asK=asK??(h.getDay()==0||h.getDay()>3?k0+(h.getDay()?1:0):k0);const S=NX.semana(asK),x=NX.ajuste(r),l=NX.lun(asK);sheet(`<h2>Poner en mi semana</h2><div class="seg sg2">${[k0,k0+1].map((k,i)=>`<button class="${asK==k?'on':''}" data-a="ask1" data-k="${k}">${(z=>z.getDate()+' '+MESN[z.getMonth()].toLowerCase().slice(0,3))(NX.lun(k))}</button>`).join('')}</div><p class="sm mut">${x<.98?`Tus bolsas serán ${Math.round((1-x)*100)}% más chicas que la porción normal, para no pasar tu meta.`:x>1.02?`Es un plato liviano: tus bolsas serán ${Math.round((x-1)*100)}% más grandes.`:'Cabe completo en tu meta.'} La lista de compras cambia sola.</p><div class="opt"><button data-a="asp" data-s="a"><b>Lunes, miércoles y viernes</b><br><span class="sm mut">Ahora: ${S.a.n}</span></button><button data-a="asp" data-s="b"><b>Martes, jueves y sábado</b><br><span class="sm mut">Ahora: ${S.b.n}</span></button></div><button class="btn s w" data-a="shut">Ahora no</button>`)},ask1:e=>{asK=+e.k;A.asem()},
asp:e=>{const c=ls('bjj_mpcust',{})[asK]||{},o=c[e.s]||null,k=asK;NX.ponPlato(k,e.s,cur.id);asK=null;shut();buzz();toast(cur.n+' quedó en tu semana',()=>NX.ponPlato(k,e.s,o))},"""+s[j+1:]
q("let lab='';","let lab='',asK=null;")
q("logx:e=>{const o=logH(),k='log-'+day(),n=o.slice();n.splice(+e.i,1);put(k,n);papa({log:1});draw();toast('Comida quitada',()=>{put(k,o);papa({log:1})})}","logx:e=>{const o=logH(),k='log-'+day();NX.quitaLog(+e.i);draw();toast('Comida quitada',()=>{put(k,o)})}")
q("const logH=()=>get('log-'+day())||[],","const logH=()=>NX.log(),")
q('<h1>Aprende</h1>','<h1>Clases de cocina</h1>')
q("<section>${bent()}<button class=\"lnk\" data-a=\"tab\" data-c=\"dia\">","<section>${bent()}<a class=\"lnk\" style=\"text-decoration:none;grid-template-columns:1fr 22px;background:#2b50ff;color:#fff\" href=\"${/github\\.io$|localhost/.test(location.hostname)?'../':'https://hsanchezvilla-bit.github.io/tatami/'}\"><span><h3>Entrena y come en BJJ Fit</h3><span class=\"sm\">Esta cocina, tu entrenamiento y tus metas en una sola app</span></span>${ic('go')}</a><button class=\"lnk\" data-a=\"tab\" data-c=\"dia\">")
q("const toast=(m,u)=>{undo=u;","const toast=(m,u)=>{undo=u;if(EMB&&!parent.document.body.classList.contains('capa')){P().aviso(m);return}")
q("T.push({n:cur.n+(ck?', paso '+ck:''),end:","T.push({id:cur.id,ck,por,n:cur.n+(ck?', paso '+ck:''),end:")
q("if(o.cocina&&cur){ck=0;drawC()}","if(o.paso!=null&&cur){ck=o.paso;drawC()}")
q("ir(h,o={}){junta();","ir(h,o={}){junta();$('#toast').classList.remove('on');")
q("<h1>Arma tu semana</h1>","<h1>${EMB?'Semana libre':'Arma tu semana'}</h1>")
# --- voz única
q("Se guarda en tu cuenta","Se guarda en tu cuenta")
q("<h2>${R.length} recetas para congelar</h2>","<h2>${R.length} recetas</h2>")
q("['af','Air fryer'],['ch','Chilenas']","['rap','Rápidas'],['af','Air fryer'],['ch','Chilenas']")
q("...Object.entries(CATS)].map(([k,n])=>`<button class=\"chip ${flt==k","...Object.entries(CATS).filter(x=>x[0]!='rap')].map(([k,n])=>`<button class=\"chip ${flt==k")
q("Dieta BJJ Fit, hoy","Tu plan de hoy");q("<h1>Dieta BJJ Fit</h1>","<h1>Tu semana</h1>")
# --- colores que venían escritos a mano
s=s.replace('style="background:#4a423d"','').replace('background:#171412;border-radius:12px;padding:8px','background:var(--card2);border-radius:16px;padding:8px').replace('style="background:var(--card);color:var(--ink)"','style="background:var(--card2)"')
s=s.replace('color:#d6cec6','color:inherit').replace('style="background:#fff;color:#171412"','').replace('font-size:17px;color:#e4ddd6','font-size:17px')
i=s.index('<div class="hero">${pic(HOY,1)}');s=s.replace('<div class="hero">${pic(HOY,1)}','<div class="hero">')
i=s.index('<div><span style="color:inherit">Hoy en la cocina');j=s.index('Ver receta</button></div></div>',i);s=s[:i]+'<div><p>Hoy en la cocina: ${tmin(HOY.m)}, ${LV[HOY.lv].toLowerCase()}</p><h1>${HOY.n}</h1>${pic(HOY,1)}<button class="btn w" style="background:#111;color:var(--ve);min-height:62px;font-size:19px;border-radius:18px" data-a="open" data-id="${HOY.id}">'+s[j:]
q('${mpic(m,760)}<h1>${m.n}</h1><p>${m.lab}, ${GR[g].toLowerCase()}</p>','<h1>${m.n}</h1><p>${m.lab}, ${GR[g].toLowerCase()}</p>${mpic(m,760)}')
q("${m[4]?`. La receta","${m[4]>1?`. La receta")
q("Si no hay, cómelo dentro de 4 horas y solo si sigue frío.","Sin refrigerador, cómelo dentro de 2 horas.")
for x in('#ee3a2a',):s=s.replace(x,'#dc3022')
# la pantalla no se apaga mientras cocinas o sellas
q("let sl=null,qi=0,ck=null,","let wl=null;const pantalla=async()=>{const on=(ck!=null||sl!=null)&&!document.hidden;try{if(on&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}else if(!on&&wl){const w=wl;wl=null;w.release()}}catch(_){}};setInterval(pantalla,3000);document.addEventListener('visibilitychange',pantalla);\nlet sl=null,qi=0,ck=null,")
# la Cocina suelta usa el mismo menú completo y las mismas metas que BJJ Fit
def line(p,new):
    global s
    i=s.index(p);assert s.count(p)==1,p;j=s.index('\n',i);s=s[:i]+new+s[j:]
q("btd=k=>get('btd-'+k)||'d';","TY={d:'descanso',f:'fuerza',b:'bjj'},btd=k=>get('btd-'+k)||{descanso:'d',fuerza:'f',bjj:'b'}[NX.tdia(NX.pd(k))];")
line("const bmac=d=>{","const bmac=d=>{const x=bdia(d),k=TY[btd(day(d))],P=NX.partes(d,k);return{s:NX.suma4(P.filter(p=>p.m)),L:NX.meta(k,d).slice(0,3),t:TD[btd(day(d))],x,P}};")
q("q>250?`Dentro del tope. Te quedan ${q} kcal: no es obligación llenarlas, pero si tienes hambre suma ¼ de palta, unas 80 kcal.`:`Dentro del tope. Te quedan ${q} kcal para el aliño de la ensalada o la leche del café.`","q>60?`Te faltan ${q} kcal para tu meta: suma una fruta o ½ taza de arroz.`:'Con este menú llegas a tu meta del día.'")
i=s.index("<div>${[...(TD[btd(day(d))][3]?[['Extra por entrenar'");j=s.index("].map(y=>`<div class=\"eat\">",i);s=s[:i]+"<div>${bmac(d).P.map(p=>[p.t,p.id=='ult'&&p.r?'Bolsa chica de lo mismo':p.n,[p.mas?'Con '+p.mas+'.':'',p.h].filter(Boolean).join(' ')])"+s[j+1:]
open('/home/claude/uni/bc.html','w').write(s);print(len(s))
