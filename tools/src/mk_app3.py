# tercera pasada: errores encontrados en la revisión completa
import re
F='/home/claude/uni/app.html';s=open(F).read()
def q(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
# --- decimales con coma en todas partes
q("const imc=kg=>(kg/(H_M*H_M)).toFixed(1);","const imc=kg=>(kg/(H_M*H_M)).toFixed(1).replace('.',','),dC=x=>String(x).replace('.',',');")
q("${x.kg?x.kg+' kg':''}${x.cm?'<br>'+x.cm+' cm':''}","${x.kg?dC(x.kg)+' kg':''}${x.cm?'<br>'+dC(x.cm)+' cm':''}")
q("<div><b>${l.cm}</b><span>cm cintura</span></div>","<div><b>${dC(Math.round(l.cm*10)/10)}</b><span>cm de cintura</span></div>")
# --- la proyección sigue las etapas del déficit
q("function macroBar(","""/* peso esperado semana a semana según tu objetivo y sus etapas; k ajusta al ritmo real */
function proyec(n,k=1){const W=weights(),h=new Date(dk(new Date())+'T12:00:00'),rp=prof.goal==='rapido',i0=rp?new Date(rapInfo().s0+'T12:00:00'):h,o=[W.length?W[W.length-1].kg:START.kg];for(let i=1;i<=n;i++){const kg=o[i-1],g=(10*kg+6.25*prof.cm-5*prof.age+5)*1.45+215;let f='';if(rp){const w=Math.floor((+h+((i-1)*7+3)*864e5-i0)/6048e5);f=w<0?'r':SEMF[w]||'d';if(f==='r'&&kg<=GOAL)f='m'}const d=rp?{r:Math.min(.28*g,750),m:Math.min(.2*g,500),d:0}[f]:{grasa:Math.min(.2*g,500),recompo:Math.min(.1*g,250),rend:0}[prof.goal]||0;o.push(kg-d*7/7700*.85*k)}return o}
/* ritmo real de las últimas 4 semanas contra lo esperado */
const ritK=()=>{const W=weights(),h=Date.now(),B=[{k:START.date,kg:START.kg},...W.filter(w=>w.k>START.date)].filter(w=>(h-new Date(w.k+'T12:00'))/864e5<=28),a=B[0],b=B[B.length-1];if(B.length<4)return 1;const d=(new Date(b.k)-new Date(a.k))/864e5,r=(a.kg-b.kg)/d*7;return d>=10&&r>.1?Math.max(.5,Math.min(1.5,r/.58)):1};
const enSem=(kg,k)=>{const P=proyec(40,k),i=P.findIndex(x=>x<=kg+.05);return i<0?null:i},feSem=i=>new Date(Date.now()+i*6048e5).toLocaleDateString('es-CL',{day:'numeric',month:'long'});
function macroBar(""")
i=s.index("const wl=Math.max(0,(last-GOAL)/rate),eta=");j=s.index("const H=Object.keys(days).sort().reverse()",i)
s=s[:i]+"""const iG=enSem(GOAL,ritK());$('#proj').textContent=last<=GOAL?'Ya estás bajo IMC 25. Ahora toca mantener y ganar fuerza.':iG==null?'Con tu objetivo actual el peso se mantiene. Cámbialo en Comer, Tu meta.':`Si sigues el plan, llegas a IMC 25 cerca del ${feSem(iG)}.`;
{const P=proyec(17,ritK());$('#ptab').innerHTML=[0,4,8,12,17].map(w=>`<tr><td>${w?'En '+w+' semanas':'Hoy'}</td><td class="n">${dC(P[w].toFixed(1))} kg</td><td class="n">${imc(P[w])}</td></tr>`).join('')}
"""+s[j:]
q("<h3>Proyección realista</h3>","<h3>Si sigues el plan</h3>");q('byT(/Proyección/)','byT(/Si sigues el plan/)')
q("A ~0,5 kg por semana, que es lo esperable con la dieta + entrenamiento. Las fiestas, los turnos y algunos medicamentos pueden hacerlo más lento.","Calculado con las etapas de tu déficit. Las fiestas, los turnos y algunos medicamentos pueden hacerlo más lento.")
i=s.index("if(!done&&last>m.kg){const wks=(last-m.kg)/rate;");j=s.index("const row=`<div class=\"meta",i);s=s[:i]+"if(!done&&last>m.kg){const w=enSem(m.kg,kR);eta=w==null?(prof.goal==='rapido'?'Después del plan':''):`Cerca del ${fD(new Date(Date.now()+w*6048e5))}`}\n"+s[j:]
q("<p class=\"mut imcT\">Fechas ${real?'según tu ritmo real':'estimadas a un ritmo'} de ${nK(rate)} kg por semana.</p>`","<p class=\"mut imcT\">${real?`Fechas según tu plan y tu ritmo real, ${nK(rate)} kg por semana.`:'Fechas según las etapas de tu plan.'}</p>`")
q("if(!real)rate=0.5;rate=Math.min(rate,1.2);","if(!real)rate=0.5;rate=Math.min(rate,1.2);const kR=ritK();")
# --- historial
q("${a||'Descanso'}${x.bjjlog","${a||(k===dk(new Date())?'Aún sin entrenar':'Descanso')}${x.bjjlog");q("x.bjjlog.tec?' · '+x.bjjlog.tec:''}${x.note?' · '+x.note:''}","x.bjjlog.tec?'. '+x.bjjlog.tec:''}${x.note?'. '+x.note:''}")
q("`${ses} de 6 sesiones planificadas · ${habs} hábitos cumplidos · racha: ${streak()} ${streak()===1?'día':'días'}`","`${ses} de 6 sesiones, ${habs} ${habs===1?'hábito cumplido':'hábitos cumplidos'} y ${streak()} ${streak()===1?'día':'días'} de racha. La racha aguanta 1 día de descanso por semana.`")
# la racha respeta el descanso: solo se corta con 2 días sin entrenar dentro de 7
i=s.index("function streak(){");j=s.index("\n",i);s=s[:i]+"function streak(){let n=0,f=99,i=0;const h=new Date(),ok=d=>{const x=days[dk(d)];return !!x&&ACTS.some(a=>x[a[0]])};for(;i<400;i++){const d=new Date(h.getFullYear(),h.getMonth(),h.getDate()-i);if(ok(d)){n++;f++}else if(i){if(f<6)break;f=0}}return n}"+s[j:]
# --- logros: se ganan una vez y quedan
i=s.index("function renderBadges(){");j=s.index("$('#badges').innerHTML=",i);s=s[:i]+"""function renderBadges(){const W=weights(),mn=Math.min(...W.filter(w=>w.k>=START.date).map(w=>w.kg),START.kg),t=totals(),G=st.get('bjj_logros',{});let mp=false;try{mp=Object.keys(JSON.parse(localStorage.getItem('bajocero1')||'{}')).some(k=>/^coc-/.test(k))}catch(_){}
const B=[['1','Primer paso',t>=1],['3','Racha de 3 días',streak()>=3],['6','Semana completa',weekSes()>=6],['10','10 sesiones',t>=10],['25','25 sesiones',t>=25],['−1','Primer kilo menos',mn<=START.kg-1],['12','Semana cocinada',mp],['25','IMC bajo 25',mn<=GOAL]];let nu=0;B.forEach(b=>{if(b[2]&&!G[b[1]]){G[b[1]]=dk(new Date());nu=1}b[2]=!!G[b[1]]});if(nu)st.set('bjj_logros',G);
"""+s[j:]
# --- textos
q("si completas todas las series con buena técnica, toca el ${level+2}.".replace('si','Si',1),"Si completas todas las series con buena técnica, pasa a ${nx.n}.")
q("Precios revisados el ${(GEARD.updated||'').split('-').reverse().join('-')}. Se actualizan solos cada semana; toca cada producto para ver el precio de hoy.","Precios vistos el ${GEARD.updated?new Date(GEARD.updated+'T12:00').toLocaleDateString('es-CL',{day:'numeric',month:'long'}):''}. Toca un producto para ver el precio de hoy.")
q("(GEARD.deals||[]).length?","(GEARD.deals||[]).length&&(Date.now()-new Date(GEARD.updated+'T12:00'))/864e5<15?")
q("${i.p?$$(i.p):'ver'","${i.p?$$(i.p):'Ver'")
# --- compras: no comparar yogur proteico con yogur común ni pan de molde con marraqueta
q("const PKEY=t=>{","const PKEY=t=>{if(/proteico|pan de molde/i.test(t))return 'otro';")
# --- domingo libre: pasar o anotar también avanza el día
q("n:'Almuerzo libre, sin contar',q:1,m:[0,0,0,0]}]})","n:'Almuerzo libre, sin contar',q:1,m:[0,0,0,0]}]});if(on('semana'))avanza()")
q("o=P.map(p=>({...p,ok:ya.has('plan-'+p.id)}));","o=P.map(p=>({...p,ok:ya.has('plan-'+p.id)||p.id=='big'&&!p.m&&L.some(x=>!/^plan-/.test(x.id)&&x.m[0]>=350)}));")
# --- reloj de rounds: cuenta con la hora real, aunque el teléfono se duerma un rato
q("function tmTick(){if(!TM.run)return;TM.left--;","function tmTick(){if(!TM.run)return;const n=Date.now();let k=Math.max(1,Math.round((n-TM.t)/1000));TM.t+=k*1000;TM.mudo=k>2;while(k-->0&&TM.run)tmPaso();TM.mudo=false}\nfunction tmPaso(){TM.left--;")
q("if(TM.run){beep(700,60);clearInterval(TM.iv);","if(TM.run){beep(700,60);TM.t=Date.now();clearInterval(TM.iv);")
q("function beep(f,ms,n){try{","function beep(f,ms,n){if(TM.mudo)return;try{")
q("'¡A ROLEAR!'","'A rolear'");q("'DESCANSO':TM.ph==='done'?'TERMINADO':'PREPÁRATE'","'Descanso':TM.ph==='done'?'Terminado':'Prepárate'")
# --- al volver a la app, la pantalla sigue encendida en entreno y reloj
q("function tmReset(){","document.addEventListener('visibilitychange',async()=>{if(document.hidden)return;if(TR.on)etWake(true);if(TM.run){try{TM.wl=await navigator.wakeLock.request('screen')}catch(_){}}});\nfunction tmReset(){")
# --- Cocina en Aprender: la misma lista en todo el bloque
i=s.index('id="guiaCong"');j=s.index('</section>',i);s=s[:i]+re.sub(r'(<summary>(?:<b>)?)\d · ',r'\1',s[i:j])+s[j:]
s=s.replace('#ee3a2a','#dc3022')
i=s.index('</style>',s.index('.imcB{'));s=s[:i]+"""
/* revisión: zonas de toque, letras y aire */
#detail summary,#v-aprender summary,.cfd>summary,.ptx summary{min-height:46px!important;align-items:center}#sheetBody .rpe{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:6px}#sheetBody .rpe button{min-height:46px}.seg button{min-height:44px}.sw{width:46px!important;height:46px!important}
#tr{--trb:var(--bg)}#tr[data-run="1"]{--trb:#ffd21f}#tr[data-ph=rest]{--trb:var(--az)}#tr[data-ph=swap]{--trb:var(--li)}#tr .trgo{box-shadow:0 44px 0 22px var(--trb)!important}@media (orientation:landscape) and (max-height:500px){#tr .trgo{box-shadow:none!important}}
.csr label{padding-right:10px}.lsn em{font-size:13px!important}.cmg i{font-size:11.5px!important}
"""+s[i:]
open(F,'w').write(s);print('app3',len(s))
