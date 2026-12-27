// Modo Clase: convierte cada lección en pantallas animadas con voz, música, efectos y actividades.
// GUION arma las pantallas (sin tocar la página, para poder probarlo aparte); CLASE las muestra.
const GUION=(()=>{
const pl=t=>String(t).replace(/\*\*?/g,''),nor=t=>pl(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const lar=f=>f.cel?f.cel.join(' ').length:pl((f.a||'')+(f.t||'')).length;
// frases de un párrafo, sin cortar abreviaturas ni dejar un ** abierto
function frases(t){const o=[];let b='';for(const x of String(t).split(/(?<=[.?!»”"])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«“*])/)){b=b?b+' '+x:x;const ab=(b.match(/\*\*/g)||[]).length%2;if(!ab&&b.length>=38&&!/(\b[A-Z]{1,2}\.|N\.º|\bDr\.|\bDra\.|\bp\.|\bart\.|\baprox\.|\bmáx\.|\bmín\.)$/.test(b)){o.push(b);b=''}}if(b){if(o.length&&b.length<38)o[o.length-1]+=' '+b;else o.push(b)}return o}
const parte=(fr,max,n)=>{const o=[];let g=[],s=0;for(const f of fr){const k=lar(f);if(g.length&&(s+k>max||g.length>=n)){o.push(g);g=[];s=0}g.push(f);s+=k}if(g.length)o.push(g);if(o.length>1&&o[o.length-1].length===1&&o[o.length-2].length>2&&s<90)o[o.length-1].unshift(o[o.length-2].pop());return o};
const corto=x=>{const t=pl(x).replace(/\s*\([^)]*\)/g,'').replace(/^\d+\.\s*/,'').trim();if(t.length<=58)return t.replace(/[.:;]$/,'');const m=/^(.{6,58}?)[.:;(](\s|$)/.exec(t)||/^(.{12,58}?),\s/.exec(t);return m?m[1].trim():null};
// listas numeradas donde el orden no importa: no se piden ordenar
const SINOR=new Set(['Escalar una preocupación','Ritmo cardíaco monitorizado','Transfusión en pabellón','Paciente alérgico','Comunicación sin voz','Material y precauciones','Protección cutánea periestomal','Prevención de infecciones','Monitorización de tolerancia','Hemorragia y lesión','Valoración de la vía aérea','Carro de paro','Lista de verificación previa','Prevención de eventos adversos','El recién nacido','Insuficiencia cardíaca descompensada','Entrevista preoperatoria esencial','Cultura de seguridad y confianza','Entorno anestésico seguro','Despertar intraoperatorio','Planificar cargas y recursos','Carga de trabajo sostenible','Riesgo cardiovascular y sistémico']);
const PASO=/paso|orden|secuencia|tecnica|como |algoritmo|procedimiento|ciclo|abcde|minuto|revision|verific|comprob|preparar|preparacion|cargar|lavado|medicion|respuesta|instal|retir|al llegar|al ingres|cierre|valoracion|escalada/,NOP=/factor|tipos|bloques|criterios|impacto|causas|signos|derechos|preguntas|objetivos|indicaciones|contraindic/;
function guion(l,qs=[],cs=[]){
  const G=[];let h='',sub='',sec=0,une=0,ord=0;
  const pon=(k,fr,x={})=>{if(!fr.length)return;const u=G[G.length-1];
    if(k==='txt'&&!x.cita&&u&&u.k==='txt'&&!u.cita&&u.sec===sec&&u.box===(x.box||'')&&u.bt===(x.bt||'')&&u.sub===sub&&u.frs.length+fr.length<=4&&[...u.frs,...fr].reduce((a,f)=>a+lar(f),0)<=330){u.frs.push(...fr);return}
    G.push({k,frs:fr,h,sub,sec,box:'',bt:'',...x})};
  const pares=(f,x)=>{if(une>1)return;const v=new Set(),w=new Set(),o=[];for(const[a,b]of f){const A=pl(a).replace(/[.:]$/,''),B=pl(b||'');if(!A||!B||A.length>60||B.length>112||v.has(nor(A))||w.has(nor(B)))continue;v.add(nor(A));w.add(nor(B));o.push([A,B])}if(o.length>=3){une++;G.push({k:'une',act:1,par:o.slice(0,4),frs:[],h,sub,sec,box:'',bt:x.bt||'',lab:x.lab})}};
  const voltea=(f,x)=>{const lg=f.some(([a,b])=>pl(a).length>74||pl(b||'').length>190);
    if(lg||f.length<2||f.some(r=>!pl(r[1]||'').trim()))parte(f.map(([a,b])=>({a,t:b||''})),420,4).forEach(g=>pon('def',g,x));
    else parte(f.map(([a,b])=>({a,t:b})),520,6).forEach(g=>pon('vol',g,x));
    if(f.length>=3)pares(f,x)};
  const anda=(bs,x={})=>{for(const b of bs){const[k,v]=b;
    if(k==='h3'){if(!x.box){h=v;sub='';sec++}else sub=v}
    else if(k==='h4')sub=v;
    else if(k==='p'||k==='lead')parte(frases(v).map(t=>({t})),k==='lead'?260:300,3).forEach(g=>pon('txt',g,{...x,...(k==='lead'?{lead:1}:{})}));
    else if(k==='q')pon('txt',frases(v).map(t=>({t})),{...x,cita:1});
    else if(k==='ul')parte(v.map(t=>({t})),440,5).forEach(g=>pon('lis',g,x));
    else if(k==='ol'){let n=0;parte(v.map(t=>({t,n:++n})),480,5).forEach(g=>pon('num',g,x));
      const ti=nor([sub,x.bt,h,l.t].find(Boolean)||'');if(!ord&&!SINOR.has(l.t)&&v.length>=3&&!NOP.test(ti)&&(PASO.test(ti)||v.filter(t=>/^[a-z]+(ar|er|ir|arse|erse|irse|alo|ala|elo)?\b/.test(nor(t))&&/^[a-z]+(ar|er|ir|arse)\b/.test(nor(t))).length>=v.length*.6)){const c=v.slice(0,5).map(corto);if(c.every(Boolean)&&new Set(c.map(nor)).size===c.length){ord=1;G.push({k:'ord',act:1,it:c,mas:v.length>5,frs:[],h,sub,sec,box:'',bt:x.bt||''})}}}
    else if(k==='dl')voltea(v,x);
    else if(k==='t'){const[c,...f]=v;if(!f.length)continue;const vac=c.slice(1).every(z=>!z);
      if(c.length===1)parte(f.map(r=>({t:r[0]})),440,5).forEach(g=>pon('lis',g,{...x,cab:c[0]}));
      else if(c.length===2)voltea(f,{...x,...(vac?{}:{lab:c})});
      else parte(f.map(r=>({cel:r,lab:vac?[]:c})),340,3).forEach(g=>pon('fil',g,x))}
    else if(k==='b'){const s0=sub;sub='';anda(b[3],{box:v,bt:b[2]});if(!b[3].length)pon('txt',[{t:b[2]}],{box:v,bt:''});sub=s0}}};
  anda(l.b);
  // actividades con las preguntas de la lección, cada una después de lo que la responde
  const T=t=>new Set(nor(t).match(/[a-zñ]{5,}|\d+(,\d+)?/g)||[]),tx=G.map(g=>T(g.frs.map(f=>f.cel?f.cel.join(' '):(f.a||'')+' '+(f.t||'')).join(' ')+' '+g.bt));
  const pos=qs.map(q=>{const s=T(q.o.filter(o=>o[1]).map(o=>o[0]).join(' ')+' '+q.w+' '+q.q);let m=-1,j=G.length-1;tx.forEach((t,i)=>{if(G[i].act)return;let n=0;for(const w of s)if(t.has(w))n++;n/=Math.sqrt(t.size+12);if(n>m){m=n;j=i}});return[j,q]}).sort((a,b)=>b[0]-a[0]);
  for(const[j,q]of pos){let i=j+1;while(i<G.length&&(G[i].act||(G[i-1].k==='vol'&&G[i].k==='vol')))i++;const g=G[j];G.splice(i,0,{k:'pre',act:1,q,frs:[],h:g.h,sub:'',sec:g.sec,box:'',bt:''})}
  if(!qs.length&&!une)for(const c of cs.filter(c=>c.f.length<=96&&c.b.reduce((a,b)=>a+b.join(' ').length,0)<=240).slice(0,2)){const u=G[G.length-1];G.push({k:'mem',act:1,c,frs:[],h:u?.h||'',sub:'',sec:u?.sec||0,box:'',bt:''})}
  return G}
return{guion,pl,nor,frases}})();

/* ---------- voz ---------- */
const VOZ=(()=>{
const sy=window.speechSynthesis;let v=null,mal=0,ref=null;
const elige=()=>{if(!sy)return;const p=x=>{const l=x.lang.replace('_','-').toLowerCase();if(!l.startsWith('es'))return-1;return({'es-cl':50,'es-mx':46,'es-us':44,'es-419':44,'es-co':42,'es-ar':38,'es-es':34}[l]||30)+(/premium|mejorad|enhanced|natural|neural|online/i.test(x.name)?30:0)+(x.localService?4:0)-(/eloquence|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|abuel|espeak/i.test(x.name)?40:0)};v=[...sy.getVoices()].filter(x=>p(x)>-40&&x.lang.toLowerCase().startsWith('es')).sort((a,b)=>p(b)-p(a))[0]||null};
if(sy){elige();sy.addEventListener?.('voiceschanged',elige)}
const U={ml:'mililitros',mg:'miligramos',mcg:'microgramos','µg':'microgramos','μg':'microgramos',kg:'kilos',cm:'centímetros',mm:'milímetros',mmhg:'milímetros de mercurio',cmh2o:'centímetros de agua','cmh₂o':'centímetros de agua',lpm:'latidos por minuto',rpm:'respiraciones por minuto',ui:'unidades',meq:'miliequivalentes','°c':'grados','ºc':'grados','°':'grados',im:'intramuscular',ev:'endovenosa',sc:'subcutánea',vo:'vía oral','spo₂':'saturación',spo2:'saturación','co₂':'ce o dos',co2:'ce o dos','o₂':'oxígeno','etco₂':'e te ce o dos',etco2:'e te ce o dos','fio₂':'fracción inspirada','pao₂':'presión de oxígeno','n.º':'número','nº':'número','n°':'número',vs:'versus',ej:'ejemplo',etc:'etcétera',hrs:'horas'},NU={g:'gramos',l:'litros',h:'horas',m:'metros',s:'segundos',min:'minutos',j:'joules',d:'días'};
const una=(w,num)=>{let k=w.toLowerCase();if(U[k])return U[k];if(num&&NU[k])return NU[k];return w};
// cómo se dice una palabra escrita; ant = palabra anterior
function dicho(w,ant=''){let t=w.replace(/[«»“”"()*[\]]/g,''),f=/[.,;:?!…]+$/.exec(t)?.[0]||'';if(/^n\.?º$/i.test(t))return'número';if(f)t=t.slice(0,-f.length);const num=/\d[.,\d]*$/.test(ant)||/^(por|cada)$/i.test(ant);
  if(/^[→➜⇒]$/.test(t))return',';if(/^[–—-]$/.test(t))return',';if(t==='+')return'más';if(t==='=')return'igual a';if(t==='×')return'por';
  let pre='';t=t.replace(/^([≥≤<>±≈+])(?=\d)/,(_,s)=>{pre={'≥':'mayor o igual a ','≤':'menor o igual a ','<':'menor que ','>':'mayor que ','±':'más menos ','≈':'cerca de ','+':'más '}[s];return''});
  if({'≥':1,'≤':1,'<':1,'>':1,'±':1,'≈':1}[t])return{'≥':'mayor o igual a','≤':'menor o igual a','<':'menor que','>':'mayor que','±':'más menos','≈':'cerca de'}[t];
  let m=/^(\d[\d.,]*)(%|°C|ºC|°|mL|ml|mg|kg|mcg|cm|mm|h|L|g|min)$/.exec(t);if(m)return pre+m[1]+' '+(m[2]==='%'?'por ciento':una(m[2],1))+f;
  if(t==='%')return'por ciento'+f;
  if((m=/^(\d+)[:](\d+)$/.exec(t))&&+m[2]<10&&m[2].length===1)return m[1]+' a '+m[2]+f;
  if((m=/^(\d+)[–-](\d[\d,.]*)$/.exec(t)))return m[1]+' a '+m[2]+f;
  if(/^[A-Za-zµμ°º₂]+(\/[A-Za-zµμ°ºáéíóúñ]+)+$/.test(t)){const p=t.split('/');if(U[p[0].toLowerCase()]||NU[p[0].toLowerCase()])return pre+una(p[0],1)+' por '+p.slice(1).map(z=>({h:'hora',kg:'kilo',min:'minuto',l:'litro',d:'día',ml:'mililitro',g:'gramo',dl:'decilitro',dosis:'dosis'}[z.toLowerCase()]||una(z,1))).join(' por ')+f}
  return pre+una(t,num).replace(/\//g,' o ')+f}
let tk=0;
// palabras: elementos <span class="wd">; las va encendiendo mientras habla
async function habla(ws,vel=1){const yo=++tk;if(!sy||!v||mal>1){for(const w of ws)w.classList.add('di');await new Promise(r=>setTimeout(r,Math.min(5200,300+ws.length*230/vel)));return yo===tk}
  sy.cancel();let i=0;while(i<ws.length){const g=[];let s='',n=0;while(i<ws.length){const w=ws[i],d=dicho(w.textContent,ws[i-1]?.textContent||'');g.push([s.length,w]);s+=d+' ';n+=d.length;i++;if((/[.?!;:]»?$/.test(w.textContent)&&n>70)||n>210)break}
    if(!await frase(s,g,vel,yo))return false}
  return yo===tk}
const frase=(s,g,vel,yo)=>new Promise(res=>{const u=ref=new SpeechSynthesisUtterance(s);u.voice=v;u.lang=v.lang;u.rate=vel;let ini=0,b=0,fin=0,j=0,ti=0;const pr=n=>{for(;j<=n&&j<g.length;j++)g[j][1].classList.add('di')},ya=o=>{if(fin)return;fin=1;clearInterval(ti);clearTimeout(lim);if(yo===tk)pr(g.length-1);res(o&&yo===tk)};
  u.onstart=()=>{ini=performance.now();mal=0;const T=s.length*68/vel;ti=setInterval(()=>{if(yo!==tk)return ya(false);if(b)return;const f=(performance.now()-ini)/T;if(performance.now()-ini>500)pr(Math.floor(f*g.length))},110)};
  u.onboundary=e=>{if(yo!==tk)return;b=1;let n=0;while(n+1<g.length&&g[n+1][0]<=e.charIndex)n++;pr(n)};
  u.onend=()=>ya(true);u.onerror=()=>{if(yo===tk&&!ini){mal++;pr(g.length-1);setTimeout(()=>ya(true),Math.min(4200,s.length*55/vel))}else ya(true)};
  const lim=setTimeout(()=>{if(!ini)mal++;try{sy.cancel()}catch(e){}ya(true)},ini?0:3200+s.length*125/vel);
  try{sy.speak(u);if(sy.paused)sy.resume()}catch(e){mal++;ya(true)}});
return{habla,calla:()=>{tk++;try{sy?.cancel()}catch(e){}},hay:()=>!!(sy&&v),dicho,busca:elige}})();

const CLASE=X=>{const{V,$,$$,esc,fm,ic,I,n1,sc,mez,orden,D,cur,anota,mas,mis,rec,dia,premio,save,nowm,xp,confeti}=X,{pl,nor}=GUION;
let PF={voz:1,auto:0,vel:1,modo:'clase'};try{Object.assign(PF,JSON.parse(localStorage.getItem('bib-clase')||'{}'))}catch(e){}
const pg=()=>{try{localStorage.setItem('bib-clase',JSON.stringify(PF))}catch(e){}};
let A=null,una=0,TK=0; // TK no se reinicia: así una pantalla vieja nunca escribe en una clase nueva
const IC={voz:'<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8.500 8.500 0 0 1 0 11"/>',vno:'<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>',mus:'<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',pau:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',txt:'<path d="M5 6h14M5 10.500h14M5 15h9M5 19.500h11"/>',mano:'<path d="M9 11V5.500a1.700 1.700 0 0 1 3.400 0V11l5.100 1.200a2.500 2.500 0 0 1 1.900 2.900L18.600 19a3 3 0 0 1-3 2.500h-3.200a4 4 0 0 1-3.100-1.500L5 14.800a1.700 1.700 0 0 1 2.600-2.200L9 14z"/>'};
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const esp=ms=>new Promise(r=>setTimeout(r,ms));
const GL={'!':'¡Ojo con esto!','x':'Error frecuente','+':'Esto cambió','@':'Mira este caso','>':'Un dato más','%':'Para no olvidar'};
const HAY=()=>VOZ.hay(),MU=()=>SON.on()&&SON.hayMus(),est1=z=>!!(z==='voz'?PF.voz&&HAY():z==='mus'?MU():PF[z]);
/* ---------- piezas ---------- */
const lamina=(t,ult)=>{const p={},sum=(x,w)=>{for(const[k,n]of Object.entries(VIVA.puntos(x)))p[k]=(p[k]||0)+n*w};sum(t.tx,1);sum(t.ti,.9);sum(A.l.t,.25);if(/temperatura|term[oó]metr/i.test(t.tx+t.ti)){const k=A.frio?'refri':'fiebre';p[k]=(p[k]||0)+1.800}for(const k in p)p[k]*=Math.pow(.6,ult.filter(u=>u===k).length);const m=Object.entries(p).sort((a,b)=>b[1]-a[1])[0];return m&&m[1]>.6?m[0]:null};
const TX=g=>g.k==='pre'?g.q.q+' '+g.q.o.filter(o=>o[1]).map(o=>o[0]).join(' '):g.k==='une'?g.par.flat().join(' '):g.k==='ord'?g.it.join(' '):g.k==='mem'?g.c.f+' '+g.c.b.flat().join(' '):g.frs.map(f=>f.cel?f.cel.join(' '):(f.a||'')+' '+(f.t||'')).join(' ');
const elige=()=>{const ult=[];for(const g of A.G){let k=lamina({tx:TX(g),ti:[g.bt,g.sub,g.h].join(' ')},ult);if(!k&&A.bases.length)k=[...A.bases].sort((a,b)=>ult.lastIndexOf(a)-ult.lastIndexOf(b))[0];g.lam=k||null;ult.push(k||'');if(ult.length>4)ult.shift()}};
const dib=k=>k&&VIVA.hay(k)?VIVA.dib(k):ESC[A.id]||ESC.otro;
const dato=t=>{const s=pl(t),b=[...String(t).matchAll(/\*\*(.+?)\*\*/g)].map(m=>m[1]).find(x=>/\d/.test(x)&&x.length<=16);const m=b||/(?:[<>≥≤]\s?)?\d+(?:[.,]\d+)?(?: ?(?:a|–|-|y) ?\d+(?:[.,]\d+)?)? ?(?:%|°C|mL\/h|mL|mg|mcg|mmHg|lpm|rpm|cm|mm|UI|minutos|horas|días|semanas|meses|años|dosis|segundos|veces|L\/min)(?![\wáéíóú])/.exec(s)?.[0];return m?m.replace(/[.,;:]$/,''):''};
const frh=(g,f,n)=>{const w=x=>`<span class="tz">${fm(x)}</span>`;
  if(g.k==='txt')return`<p class="frg" data-n="${n}">${w(f.t)}</p>`;
  if(g.k==='lis')return`<li class="frg" data-n="${n}" style="--c:${n%5}"><i></i>${w(f.t)}</li>`;
  if(g.k==='num')return`<li class="frg" data-n="${n}"><i class="nu">${f.n}</i>${w(f.t)}</li>`;
  if(g.k==='def')return`<li class="frg df" data-n="${n}"><b class="tz">${fm(f.a)}</b>${f.t?w(f.t):''}</li>`;
  if(g.k==='fil')return`<li class="frg fi" data-n="${n}"><b class="tz">${fm(f.cel[0])}</b><dl>${f.cel.slice(1).map((c,i)=>c&&pl(c).trim()?`<div>${f.lab[i+1]?`<dt>${fm(f.lab[i+1])}</dt>`:''}<dd class="tz">${fm(c)}</dd></div>`:'').join('')}</dl></li>`;
  if(g.k==='vol')return`<button class="frg vo" data-n="${n}" data-z="vol" data-j="${n}" aria-label="Voltear: ${esc(pl(f.a))}"><span><span class="fa">${fm(f.a)}<em>${ic(IC.mano,2,17)}Toca</em></span><span class="de"><b class="tz">${fm(f.a)}</b><span class="tz">${fm(f.t)}</span></span></span></button>`};
const cuerpo=g=>{const n=g.frs.reduce((a,f)=>a+(f.cel?f.cel.join(' '):(f.a||'')+(f.t||'')).length,0),z=g.k==='txt'?(n<95?'g4':n<190?'g3':n<310?'g2':'g1'):'';
  const ti=g.bt?`<h2 class="ct">${ic(I[{'!':'avi','x':'x','+':'ok','@':'cas','>':'inf','%':'tar'}[g.box]]||I.inf,2.4,24)}<span class="tz">${fm(g.bt)}</span></h2>`:g.h&&g.h!==A.l.t?`<h2 class="ct"><span>${fm(g.h)}</span></h2>`:'',su=(g.sub?`<p class="cs">${fm(g.sub)}</p>`:'')+(g.cab?`<p class="cs">${fm(g.cab)}</p>`:'')+(g.lab&&g.k!=='une'?`<p class="cs cl2"><span>${fm(g.lab[0])}</span>${ic(I.de,2.6,16)}<span>${fm(g.lab[1])}</span></p>`:'');
  const L=g.frs.map((f,i)=>frh(g,f,i)).join('');
  if(g.k==='txt')return ti+su+`<div class="px ${z}${g.cita?' cit':''}${g.lead?' le':''}">${L}</div>`;
  if(g.k==='vol')return ti+su+`<div class="vs">${L}</div>`;
  if(g.k==='num')return ti+su+`<ol class="lif nn">${L}</ol>`;
  if(['lis','def','fil'].includes(g.k))return ti+su+`<ul class="lif${g.k==='lis'?'':' tj'}">${L}</ul>`;
  const tt=(a,b)=>`<p class="tu">${a}</p><h2 class="cq tz">${b}</h2>`;
  if(g.k==='pre'){g.or=orden([A.id,'q',g.q.id]);return tt('Tu turno',esc(g.q.q))+`<div class="op">${g.or.map((j,n)=>`<button data-z="res" data-j="${j}"><i>${'ABCDEFGH'[n]}</i><span>${esc(g.q.o[j][0].replace(/\.$/,''))}</span></button>`).join('')}</div>`}
  if(g.k==='une'){g.R=mez(g.par.map((_,i)=>i));return tt('Une los pares',g.lab&&g.lab[0]&&g.lab[1]&&!/^(dato|detalle|aspecto|item|campo|elemento|punto|tema|concepto|que|para que|por que)$/.test(nor(g.lab[0]))?`${fm(g.lab[0])} con ${fm(g.lab[1])}`:fm(g.bt||g.sub||(g.h!==A.l.t&&g.h)||'Cada concepto con lo suyo'))+`<div class="unp"><div>${mez(g.par.map((_,i)=>i)).map(i=>`<button data-z="une" data-l="a" data-j="${i}">${esc(g.par[i][0])}</button>`).join('')}</div><div>${g.R.map(i=>`<button data-z="une" data-l="b" data-j="${i}">${esc(g.par[i][1])}</button>`).join('')}</div></div>`}
  if(g.k==='ord'){let m=mez(g.it.map((_,i)=>i));if(m.every((x,i)=>x===i))m.reverse();return tt('Ordena los pasos',`${g.mas?'Los primeros cinco. ':''}Toca cuál va primero`)+`<ol class="od">${g.it.map((_,i)=>`<li><i class="nu">${i+1}</i><span></span></li>`).join('')}</ol><div class="oc2">${m.map(i=>`<button data-z="ord" data-j="${i}">${esc(g.it[i])}</button>`).join('')}</div>`}
  if(g.k==='mem')return tt('¿Te acuerdas?',esc(g.c.f.replace(/[,;:]$/,'')))+`<button class="me" data-z="mem"><span>${ic(IC.mano,2,22)}Piénsalo y toca para ver</span></button>`;
  return''};
const palabras=e=>{const o=[];for(const z of e.matches('.tz')?[e]:e.querySelectorAll('.tz')){if(!z.dataset.w){z.dataset.w=1;const tw=document.createTreeWalker(z,4),ns=[];while(tw.nextNode())ns.push(tw.currentNode);for(const n of ns){const f=document.createDocumentFragment();for(const x of n.data.split(/(\s+)/)){if(!x)continue;if(/^\s+$/.test(x))f.append(x);else{const s=document.createElement('span');s.className='wd';s.textContent=x;f.append(s)}}n.replaceWith(f)}}o.push(...z.querySelectorAll('.wd'))}return o};
const flo=h=>{const f=$('#cflo');if(f&&f.dataset.h!==h){f.dataset.h=h;f.innerHTML=FLO(h,78)}};
const globo=t=>{const b=$('#cglo');if(!b)return;b.textContent=t||'';b.classList.remove('vi');if(t){void b.offsetWidth;b.classList.add('vi')}};
const pega=t=>{const e=$('#cda');if(!e)return;if(!t){e.className='da';return}if(e.textContent===t&&e.classList.contains('vi'))return;e.textContent=t;e.className='da';e.style.setProperty('--z',t.length>11?'22px':t.length>7?'27px':'35px');void e.offsetWidth;e.classList.add('vi')};
const botones=()=>{const q=$('.cl');if(!q)return;q.querySelector('[data-z=voz]').innerHTML=ic(PF.voz&&HAY()?IC.voz:IC.vno,2.2,23);q.querySelector('[data-z=voz]').setAttribute('aria-pressed',!!(PF.voz&&HAY()));const m=q.querySelector('[data-z=mus]');m.classList.toggle('no',!MU());m.setAttribute('aria-pressed',MU());const a=q.querySelector('[data-z=auto]');a.innerHTML=ic(PF.auto?IC.pau:IC.play,2.4,24);a.classList.toggle('on',!!PF.auto);a.setAttribute('aria-pressed',!!PF.auto);a.setAttribute('aria-label',PF.auto?'Pausar el modo automático':'Que avance sola')};
/* ---------- marcha ---------- */
function abre(id,l,sig){para();const d=D[id],vis=q=>S().q[id+':'+q.id];const qs=d.q.filter(q=>q.l===l.id),nq=[...qs.filter(q=>!vis(q)),...qs.filter(q=>vis(q)).sort((a,b)=>vis(a)[0]-vis(b)[0])].slice(0,3),cs=mez(d.c.filter(c=>c.l===l.id));
  A={id,l,sig,G:GUION.guion(l,nq,cs),i:-1,tk:++TK,ok:0,no:0,cb:0,x0:xp(),resto:qs.length-nq.length};
  const p=VIVA.puntos(l.t+' '+l.t+' '+l.s.t+' '+A.G.map(TX).join(' '));A.bases=Object.entries(p).sort((a,b)=>b[1]-a[1]).slice(0,4).map(e=>e[0]);A.frio=(p.refri||0)>3;elige();
  const act=A.G.filter(g=>g.act).length,car=A.G.reduce((a,g)=>a+TX(g).length,0),min=Math.max(1,Math.round((car/14+act*18)/60)),po=S().p[id+':'+l.id],vu=po&&po[0]>1&&po[0]<A.G.length?po[0]:0;
  const secs=[];A.G.forEach((g,i)=>{if(!secs.length||secs[secs.length-1].s!==g.sec)secs.push({s:g.sec,a:i,n:0});secs[secs.length-1].n++});A.secs=secs;
  V.innerHTML=`<div class="cl" role="region" aria-label="Clase: ${esc(l.t)}"><div class="ch0"><a href="#c-${id}" aria-label="Salir de la clase">${ic(I.x,2.6,24)}</a><div class="sg0" aria-hidden="true">${secs.map(s=>`<i style="flex:${s.n}"><b></b></i>`).join('')}</div><button data-z="voz" aria-label="Voz que lee"></button><button data-z="mus" aria-label="Música">${ic(IC.mus,2.2,23)}</button><button data-z="txt" aria-label="Ver como texto">${ic(IC.txt,2.4,23)}</button></div>
  <div class="esn"><div class="fon" aria-hidden="true"><i></i><i></i><i></i></div><div class="cvi"><button class="lam" id="clam" data-z="viv" aria-label="Dibujo animado"></button><span class="da" id="cda" aria-hidden="true"></span><span class="cfl"><span id="cflo"></span><span class="glb" id="cglo" role="status"></span></span></div><div class="cco" id="cco"></div></div>
  <div class="cp0"><button data-z="ant" aria-label="Pantalla anterior">${ic(I.iz,2.8,24)}</button><button data-z="auto"></button><button class="big" data-z="sig" id="csig">Seguir</button></div></div>`;
  document.body.classList.add('foco');botones();$('.cl').classList.add('por');SON.mus('clase',id);
  $('#clam').innerHTML=sc(id,100);flo('feliz');
  const est=(k,t,x)=>`<button class="opc${k==='voz'&&!HAY()?' nod':''}" data-z="${k}2" aria-pressed="${est1(k)}">${ic(k==='voz'?IC.voz:k==='mus'?IC.mus:IC.play,2.2,22)}<span>${t}<small>${x}</small></span></button>`;
  $('#cco').innerHTML=`<div class="prt"><p class="tu">${esc(l.s.t)}</p><h1>${esc(l.t)}</h1><p class="mu nu">${n1(A.G.length,'pantalla','pantallas')}${act?`, ${n1(act,'actividad','actividades')}`:''}, unos ${n1(min,'minuto','minutos')}</p><div class="ops">${est('voz','Voz',HAY()?'Te lee cada pantalla':'Sin voz en español aquí')}${est('mus','Música','Suave, de fondo')}${est('auto','Sola','Avanza como un video')}</div>${vu?`<button class="lk" data-z="ini0">Empezar desde el principio</button>`:''}</div>`;
  $('#csig').textContent=vu?'Seguir donde quedaste':'Empezar';A.vu=vu;
  if(una){una=0;A.vu=0;const y=A;setTimeout(()=>{if(A===y&&A.i<0)va(0)},calmo()?200:1500)}}
function para(){if(A){if(A.i===A.G.length-1&&!A.fin&&A.listo){const k=A.id+':'+A.l.id;if(!S().r[k]?.[0]){S().r[k]=[1,nowm()];dia();mis('lec',1);X.album([...new Set(A.G.map(g=>g.lam).filter(Boolean))]);save(A.id);premio()}} // salió en la última pantalla: ya la vio entera
    A.tk=++TK;A=null}VOZ.calla();SON.baja(false);if(X.libre())document.body.classList.remove('foco')}
const barra=()=>{$$('.sg0 i').forEach((e,n)=>{const s=A.secs[n];e.firstChild.style.width=100*Math.max(0,Math.min(1,(A.i-s.a+1)/s.n))+'%'})};
const queda=i=>{const k=A.id+':'+A.l.id;if(i||S().p[k]){S().p[k]=[i,A.G.length,nowm()];save(A.id,1)}}; // dónde vas en esta clase
async function va(i,dir=1){if(!A)return;const tk=A.tk=++TK;VOZ.calla();if(i<0)return;if(i>=A.G.length)return fin();
  const g=A.G[i],an=A.i,c0=A.G[an];A.i=i;A.g=g;A.n=-1;A.listo=false;queda(i);
  const q=$('.cl');q.classList.remove('por','fini');q.className='cl b-'+({'!':'av','x':'er','+':'nu','@':'ca','>':'da','%':'re'}[g.box]||'no')+(g.act?' act':'')+' k-'+g.k;
  barra();botones();SON.baja(!!PF.voz&&HAY());$('#csig').className='big';$('#csig').textContent=g.act?'Saltar':'Seguir';if(g.act)$('#csig').classList.add('s');
  const nuevo=dir>0&&!calmo()&&g.h&&(!c0||c0.sec!==g.sec)&&A.secs.length>1&&g.h!==A.l.t&&(!A.cor||i-A.cor>=3||i<A.cor);
  if(nuevo){A.cor=i;const k=document.createElement('div');k.className='crt';k.innerHTML=`<div><small class="nu">Parte ${A.secs.findIndex(s=>s.s===g.sec)+1} de ${A.secs.length}</small><b>${fm(g.h)}</b></div>`;q.append(k);SON.cort();setTimeout(()=>k.remove(),1500);await esp(640);if(!A||tk!==A.tk)return}else if(dir)SON.hoja2();
  if(A.lk!==g.lam||an<0){A.lk=g.lam;const m=$('#clam');m.innerHTML=dib(g.lam);m.classList.remove('en');void m.offsetWidth;m.classList.add('en');const y=A.tk;if(!g.act&&g.lam)setTimeout(()=>{if(A&&A.tk===y&&(!PF.voz||!HAY()))SON.fx(VIVA.son(g.lam),.5)},500)}
  pega('');flo(g.box==='!'||g.box==='x'?'wow':g.act?'normal':'normal');globo(g.act?'':g.box&&(!c0||c0.bt!==g.bt)?GL[g.box]:'');
  if(g.box&&(!c0||c0.bt!==g.bt))SON[{'!':'ojo','x':'sello','+':'medalla','%':'racha'}[g.box]]?.();
  const co=$('#cco');co.innerHTML=`<div class="pan ${dir<0?'piz':'pde'}">${cuerpo(g)}</div>`;co.scrollTop=0;
  if(g.act)return actua(g,tk);corre(g,tk)}
const muestra=(n,mudo)=>{const e=$(`#cco .frg[data-n="${n}"]`);if(!e||e.classList.contains('vi'))return e;e.classList.add('vi');if(!mudo)SON.sube(n);const f=A.g.frs[n],d=dato(f.cel?f.cel.join(' · '):(f.t||''));if(d&&A.g.k!=='vol')pega(d);
  const c=$('#cco'),r=e.getBoundingClientRect(),R=c.getBoundingClientRect();if(A.g.k!=='vol'&&r.bottom>R.bottom-14)c.scrollBy({top:Math.min(r.bottom-R.bottom+26,r.top-R.top-14),behavior:calmo()?'auto':'smooth'});return e};
const lista=()=>{if(!A)return;A.listo=true;const b=$('#csig');b?.classList.add('lis');flo(A.g.act?'feliz':'feliz')};
async function corre(g,tk){const viva=()=>A&&A.tk===tk;await esp(calmo()?60:260);if(!viva())return;const vz=PF.voz&&HAY(),co=$('#cco');
  if(vz){const c0=A.G[A.i-1],t=co.querySelector('.ct .tz');if(t&&g.bt&&(!c0||c0.bt!==g.bt)){hab(true);await VOZ.habla(palabras(t),PF.vel);if(!viva())return}}
  if(g.k==='vol'){for(let n=0;n<g.frs.length;n++){muestra(n);await esp(130);if(!viva())return}
    if(PF.auto)for(let n=0;n<g.frs.length;n++){await gira(n,1);if(!viva())return}
    else{hab(false);globo('Adivina y toca cada tarjeta');return}}
  else for(let n=0;n<g.frs.length;n++){const e=muestra(n);if(vz){hab(true);await VOZ.habla(palabras(e),PF.vel)}else await esp(PF.auto?Math.max(1100,e.textContent.length*52/PF.vel):n<g.frs.length-1?Math.min(900,260+e.textContent.length*4):150);if(!viva())return}
  hab(false);lista();if(PF.auto){await esp(vz?700:500);if(viva()&&PF.auto)va(A.i+1)}}
const hab=b=>{$('#cflo')?.classList.toggle('hb',!!b)};
async function gira(n,au){const e=$(`#cco .vo[data-n="${n}"]`);if(!e)return;const g=A.g,tk=A.tk;const ya=e.classList.contains('v');e.classList.add('v');if(!ya){SON.gira();SON.sube(n+1)}const d=dato(g.frs[n].t);pega(d);
  const to=()=>{if(A&&A.tk===tk&&!A.listo&&$$('#cco .vo:not(.v)').length===0){globo('');lista()}};
  if(PF.voz&&HAY()){hab(true);const ws=palabras(e.querySelector('.de'));ws.forEach(w=>w.classList.remove('di'));const o=await VOZ.habla(ws,PF.vel);if(o&&A&&A.tk===tk){hab(false);to()}}else{if(au)await esp(Math.max(1400,e.textContent.length*50));to()}}
/* ---------- actividades ---------- */
async function actua(g,tk){if(PF.auto){A.pa=1}const t=$('#cco .cq');globo('');flo('normal');if(PF.voz&&HAY()&&t){hab(true);await VOZ.habla(palabras(t),PF.vel);if(A&&A.tk===tk)hab(false)}else t&&palabras(t).forEach(w=>w.classList.add('di'))}
const cierra=(ok,tx)=>{A.listo=true;const b=$('#csig');b.classList.remove('s');b.classList.add('lis');b.textContent='Seguir';hab(false);flo(ok?(A.cb>=3?'wow':'feliz'):'triste');globo(tx);if(PF.auto){const tk=A.tk;setTimeout(()=>{if(A&&A.tk===tk&&PF.auto)va(A.i+1)},ok?2600:6500)}};
const BI=['¡Esa es!','¡Clavada!','¡Bien ahí!','¡Impecable!','¡Buena mano!'],MA=['Casi, mira por qué','Esa engaña','Ahora se te queda'];
const pun=(e,n)=>{const r=e.getBoundingClientRect(),d=document.createElement('span');d.className='pt nu';d.textContent='+'+n;d.style.left=Math.min(innerWidth-64,r.right-60)+'px';d.style.top=r.top+'px';document.body.append(d);setTimeout(()=>d.remove(),900)};
const chispa=e=>{if(calmo())return;const r=e.getBoundingClientRect();for(let i=0;i<14;i++){const s=document.createElement('i'),a=Math.random()*6.283,d=40+Math.random()*70;s.className='chi';s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--x:${(Math.cos(a)*d*1.700).toFixed(0)}px;--y:${(Math.sin(a)*d).toFixed(0)}px;background:${['#ffc53d','#ff7d5a','#63b98a','#6bd0ff'][i%4]}`;document.body.append(s);setTimeout(()=>s.remove(),800)}};
const bien=(e,n)=>{A.cb++;SON[A.cb%3===0?'racha':'ok'](A.cb-1);rec('cb',A.cb);chispa(e);if(n)pun(e,n);try{navigator.vibrate?.(12)}catch(x){}},malo=e=>{A.cb=0;SON.mal();e.classList.remove('tm');void e.offsetWidth;e.classList.add('tm');try{navigator.vibrate?.([20,60,20])}catch(x){}};
function responde(j,b){const g=A.g;if(A.listo)return;VOZ.calla();const ok=!!g.q.o[j][1];ok?A.ok++:A.no++;ok?bien(b,10):malo(b);if(ok)mis('cb',A.cb,1);anota('q',A.id,g.q.id,ok);
  $$('#cco .op button').forEach(x=>{const n=+x.dataset.j,o=g.q.o[n];x.disabled=true;if(o[1]){x.className='g';x.firstChild.innerHTML=ic(I.ok,3.2,18)}else{if(n===j){x.className='x';x.firstChild.innerHTML=ic(I.x,3.2,18)}if(o[2])x.lastChild.insertAdjacentHTML('beforeend',`<small>${fm(o[2])}</small>`)}});
  $('#cco .op').insertAdjacentHTML('afterend',`<div class="fb ${ok?'si':'no'}"><b>${ok?'Correcto':'Por qué'}</b><span class="tz">${fm(g.q.w)}</span></div>`);const f=$('#cco .fb');f.scrollIntoView({block:'nearest',behavior:calmo()?'auto':'smooth'});cierra(ok,ok?BI[A.ok%BI.length]:MA[A.no%MA.length]);if(PF.voz&&HAY()){const w=palabras(f);VOZ.habla(w,PF.vel)}else palabras(f).forEach(w=>w.classList.add('di'));premio()}
function unir(b){const g=A.g,l=b.dataset.l,j=b.dataset.j;if(b.disabled)return;const o=$('#cco .unp .el');if(!o||o.dataset.l===l){$$('#cco .unp .el').forEach(x=>x.classList.remove('el'));b.classList.add('el');SON.toca();return}
  o.classList.remove('el');if(o.dataset.j===j){g.h1=(g.h1||0)+1;for(const x of[b,o]){x.disabled=true;x.className='g'}bien(b,0);if(g.h1===g.par.length){g.mal?A.no++:A.ok++;if(!S().r[A.id+':'+A.l.id]?.[0]){mas(10);pun(b,10)}dia();save();cierra(!g.mal,g.mal?'Todos unidos':'¡Sin un solo error!');premio()}}else{g.mal=1;malo(b);malo(o)}}
function ordenar(b){const g=A.g,k=g.p||0,j=+b.dataset.j;if(j===k){g.p=k+1;const li=$$('#cco .od li')[k];li.classList.add('ll');li.lastChild.textContent=g.it[k];b.disabled=true;b.classList.add('ido');bien(li,0);if(g.p===g.it.length){g.mal?A.no++:A.ok++;if(!S().r[A.id+':'+A.l.id]?.[0]){mas(10);pun(li,10)}dia();save();$('#cco .oc2').remove();cierra(!g.mal,g.mal?'Quedó en orden':'¡Perfecto!');premio()}else $('#cco .cq').textContent=`¿Y después?`}else{g.mal=1;malo(b);globo('Ese va en otro lugar')}}
function recuerda(b){const g=A.g;if(b.classList.contains('v'))return;SON.gira();b.classList.add('v');b.innerHTML=`<span class="tz">${g.c.b.map(([a,x])=>(a?`<b>${esc(a)}</b> `:'')+fm(x)).join('<br>')}</span>`;b.insertAdjacentHTML('afterend',`<div class="d2"><button class="n" data-z="sab" data-j="0">No me acordaba</button><button class="s" data-z="sab" data-j="1">Me acordaba</button></div>`);if(PF.voz&&HAY())VOZ.habla(palabras(b),PF.vel);else palabras(b).forEach(w=>w.classList.add('di'))}
function sabe(ok,b){if(A.listo)return;VOZ.calla();ok?A.ok++:A.no++;ok?bien(b,4):(A.cb=0,SON.pop());anota('c',A.id,A.g.c.id,ok);$$('#cco .d2 button').forEach(x=>x.disabled=true);cierra(ok,ok?BI[A.ok%BI.length]:'Va a volver en tu repaso');premio()}
/* ---------- final ---------- */
function fin(){const k=A.id+':'+A.l.id,nue=!S().r[k]?.[0];A.i=A.G.length;A.fin=1;if(S().p[k])S().p[k]=[0,A.G.length,nowm()];SON.baja(false);
  let lam=[];if(nue){S().r[k]=[1,nowm()];dia();mis('lec',1);lam=X.album([...new Set(A.G.map(g=>g.lam).filter(Boolean))]);save(A.id)}
  const t=A.G.filter(g=>g.act).length,es=!t||A.ok>=t?3:A.ok/t>=.5?2:1,gan=Math.max(0,xp()-A.x0),si=A.sig,sm=X.sim(A.id,A.l.t);
  $$('.sg0 b').forEach(b=>b.style.width='100%');const q=$('.cl');q.className='cl fini';$('#clam').innerHTML=sc(A.id,100);pega('');hab(false);flo('wow');globo(es===3?'¡Lo lograste!':'Clase terminada');SON.fin(es/3);if(!calmo())confeti(es===3?150:80);
  $('#cco').innerHTML=`<div class="prt fi2"><div class="est" role="img" aria-label="${es} de 3 estrellas">${[1,2,3].map(i=>`<i class="${i<=es?'si':''}" style="--r:${.25+i*.22}s">${ic('<path d="M12 2.500l2.900 6.100 6.600.800-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8z" fill="currentColor"/>',1.500,62)}</i>`).join('')}</div><h1>${esc(A.l.t)}</h1><p class="mu">${t?`${A.ok} de ${n1(t,'actividad bien','actividades bien')} a la primera`:'Clase completa'}${gan?`. Ganaste <b class="nu">${gan} puntos</b>`:''}</p>${lam.length?`<div class="lnv"><p class="tu">${lam.length===1?'Lámina nueva para tu colección':`${lam.length} láminas nuevas para tu colección`}</p><div>${lam.slice(0,4).map((q,i)=>`<span style="--r:${1+i*.22}s">${VIVA.dib(q)}<b>${VIVA.NOM[q]}</b></span>`).join('')}</div></div>`:''}${sm?`<a class="big s" href="#s-${sm}">Llenar el formulario</a>`:''}${A.id==='picc'&&/lumen|equivocarse/.test(A.l.t)?`<a class="big s" href="#g-lum">Conéctalos tú</a>`:''}${A.resto?`<button class="big s" data-run="lec" data-c="${A.id}" data-l="${A.l.id}">${n1(A.resto,'pregunta más','preguntas más')} de esta clase</button>`:''}<div class="d2 bl"><button data-z="otra">Repetir</button><a href="#c-${A.id}">Volver al curso</a></div></div>`;
  $('#cco').scrollTop=0;const b=$('#csig');b.className='big lis';b.innerHTML=si?`<span>Siguiente clase<small>${esc(si.t)}</small></span>`:'Volver al curso';premio();
  if(PF.auto&&si){const y=A;let n=8;const c=()=>{if(A!==y||!y.fin||!PF.auto||y.pa2)return;if(n<1){una=1;return X.ir(`l-${y.id}-${si.id}`)}const s=$('#csig small');if(s)s.textContent=`${si.t}, en ${n--}`;setTimeout(c,1000)};c();$('#cco').addEventListener('pointerdown',()=>{y.pa2=1;const s=$('#csig small');if(s)s.textContent=si.t},{once:true})}}
/* ---------- toques ---------- */
const sig=()=>{if(!A)return;if(A.fin){una=1;return X.ir(A.sig?`l-${A.id}-${A.sig.id}`:'c-'+A.id)}
  if(A.i<0)return va(A.vu||0);const g=A.g;
  if(!A.listo&&!g.act){const f=$$('#cco .frg:not(.vi)');if(g.k==='vol'){const v=$$('#cco .vo:not(.v)');if(f.length||v.length){A.tk=++TK;VOZ.calla();hab(false);f.forEach(e=>e.classList.add('vi'));v.forEach((e,n)=>setTimeout(()=>{e.classList.add('v');SON.sube(n)},n*110));$$('#cco .wd').forEach(w=>w.classList.add('di'));globo('');lista();return}}
    else if(f.length){A.tk=++TK;VOZ.calla();hab(false);$$('#cco .frg').forEach((e,n)=>muestra(n,1));SON.sube(4);$$('#cco .wd').forEach(w=>w.classList.add('di'));lista();return}}
  va(A.i+1)};
const relee=()=>{if(A&&!A.fin&&A.i>=0&&!A.g.act&&A.g.k!=='vol')va(A.i,0)};
const poner=k=>{if(k==='voz'&&!HAY())return X.toast('Este equipo no tiene una voz en español instalada.');if(k==='mus'){const v=!MU();if(v&&!SON.on())SON.pon(true);SON.ponMus(v)}else PF[k]=PF[k]?0:1;pg();if(k==='voz'){VOZ.calla();SON.baja(!!PF.voz);hab(false)}botones();$$('.opc').forEach(b=>{const z=b.dataset.z.slice(0,-1);b.setAttribute('aria-pressed',est1(z))});
  if(A.i<0||A.fin){SON.toca();return}if(k==='voz'&&PF.voz)relee();if(k==='voz'&&!PF.voz&&!A.g.act){$$('#cco .frg').forEach((e,n)=>muestra(n,1));A.tk=++TK;lista()}if(k==='auto'){X.toast(PF.auto?'La clase avanza sola. Se detiene en las actividades.':'Ahora avanzas tú.');if(PF.auto){if(A.listo)va(A.i+1);else if(A.g.k==='vol')va(A.i,0);else if(!A.g.act)relee()}}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-z]');if(!t||!A||!t.closest('.cl'))return;const z=t.dataset.z,j=t.dataset.j;
  if(z==='sig')return sig();if(z==='ant'){if(A.i<=0||A.fin)return A.fin?(A.fin=0,va(A.G.length-1,-1)):X.ir('c-'+A.id);const g=A.G[A.i-1];g.p=0;g.h1=0;return va(A.i-1,-1)}
  if(z==='voz'||z==='mus'||z==='auto')return poner(z);if(z==='voz2'||z==='mus2'||z==='auto2')return poner(z.slice(0,-1));
  if(z==='ini0'){A.vu=0;return va(0)}if(z==='otra'){return abre(A.id,A.l,A.sig)}
  if(z==='txt'){PF.modo='texto';pg();return X.texto()}
  if(z==='viv'){const k=A.g&&!A.fin&&A.i>=0?A.g.lam:null;t.classList.remove('toq');void t.offsetWidth;t.classList.add('toq');return SON.fx(k?VIVA.son(k):'pop',1)}
  if(z==='vol')return gira(+j);if(z==='res')return responde(+j,t);if(z==='une')return unir(t);if(z==='ord')return ordenar(t);if(z==='mem')return recuerda(t);if(z==='sab')return sabe(j==='1',t)});
addEventListener('keydown',e=>{if(!A||!$('.cl')||!X.libre()||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight'||(e.key===' '&&!/BUTTON|A/.test(document.activeElement?.tagName))){e.preventDefault();sig()}else if(e.key==='ArrowLeft'){e.preventDefault();$('.cl [data-z=ant]').click()}else if(e.key==='Escape')X.ir('c-'+A.id);else{const b=$$('#cco .op button:not(:disabled)'),n='abcdefgh'.indexOf(e.key.toLowerCase());if(e.key.length===1&&n>=0&&b[n])b[n].click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&A){A.tk=++TK;VOZ.calla();hab(false);if(A.i>=0&&!A.fin&&!A.g.act){$$('#cco .frg').forEach((e,n)=>muestra(n,1));lista()}}});
let tx0=null;document.addEventListener('touchstart',e=>{tx0=A&&e.target.closest?.('.esn')&&!e.target.closest('.unp,.oc2')?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
document.addEventListener('touchend',e=>{if(!tx0||!A||A.i<0||A.fin)return;const x=e.changedTouches[0].clientX-tx0[0],y=e.changedTouches[0].clientY-tx0[1];tx0=null;if(Math.abs(x)<70||Math.abs(y)>50)return;if(x<0&&(!A.g.act||A.listo))sig();else if(x>0)$('.cl [data-z=ant]').click()},{passive:true});
function S(){return X.S()}
return{abre,para,chispa,voz:()=>!!PF.voz,modo:()=>PF.modo,pon:m=>{PF.modo=m;pg()},activa:()=>!!A}};
