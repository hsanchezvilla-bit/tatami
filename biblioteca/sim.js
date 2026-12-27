'use strict';
// Simulador de formularios. Lo que se escribe vive en memoria y se pierde al cerrar: solo se guarda el mejor resultado.
const SIMU=({V,$,$$,esc,ic,I,n1,sc,toast,ruta,rec,save,premio,S})=>{
const{FORM,CASOS,ED,FIL,dia,nr,num,rn,tn,iso}=SIMDAT;
const EC=['< 1','1 a 4','5 a 14','15 a 64','65 y +'];
const J={pm:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-5 3-8 7-8s7 3 7 8M19 7v6M16 10h6"/>',cu:'<path d="M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z"/>',ca:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',pd:'<path d="M6 2h8l5 5v15H6zM14 2v5h5M9 13h6M9 17h6"/>',gl:'<path d="M4 5h16v11H11l-5 4v-4H4z"/>',sa:'<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>',te:'<path d="M5 3h4l2 5-2.500 2a12 12 0 0 0 5.500 5.500L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',hu:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="15" cy="6" r="2"/><circle cx="19" cy="10" r="2"/><path d="M12.500 11c-3 0-5.500 3.500-5.500 6 0 1.700 1.200 2.500 2.500 2.500 1.200 0 2-.6 3-.6s1.800.6 3 .6c1.300 0 2.500-.8 2.500-2.500 0-2.500-2.500-6-5.500-6z"/>',ce:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',ma:'<path d="M12 5v14M5 12h14"/>',ed:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',ba:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',ho:'<path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6M9 12h6"/>'};
const GRU=[['mid','MIDAS','Notificar una mordedura'],['ban','MIDAS','Atender las alarmas'],['sad','DEIS','Planilla diaria SADU'],['tbc','Tuberculosis','Solicitud de examen'],['ges','GES','Constancia al paciente'],['esa','Vacunas','ESAVI en el sistema del ISP'],['ref','Refrigerador','Control de temperatura'],['exc','Refrigerador','Notificar una excursión']];
const TIP=['mid','ban','sad','tbc','ges','esa','ref','exc'];
const ST={};let CS=null,CD='',foco=null,pist=true;try{pist=localStorage.getItem('bib-pist')!=='0'}catch(e){}
const casos=()=>{const h=iso(new Date());if(!CS||CD!==h){CS=CASOS();CD=h}return CS};
const fnum=x=>String(x).replace('.',',');const b2=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const fdia=x=>/^\d{4}-\d\d-\d\d$/.test(x||'')?x.split('-').reverse().join('-'):x;
const lee=(v,k)=>k.split('.').reduce((o,p)=>o==null?o:o[p],v);
const vac=x=>x==null||x===''||x===false||(Array.isArray(x)&&!x.length);
const dv=r=>{let s=0,m=2;for(const c of[...r].reverse()){s+=+c*m;m=m===7?2:m+1}const d=11-s%11;return d===11?'0':d===10?'K':String(d)};
const rutOk=x=>{const y=rn(x);return y.length>=7&&dv(y.slice(0,-1))===y.slice(-1)};
const puesto=r=>r==null?'':r>=100?'Perfecto':`Mejor: ${r} %`;

/* ---------- hoja inferior ---------- */
let HO=null,volver=null;
function hoja(html,op={}){cierra(1);volver=document.activeElement;const d=document.createElement('div');d.className='hoj';d.innerHTML=`<div class="hf" ${op.fijo?'':'data-sx="cerrar"'}></div><section role="dialog" aria-modal="true" aria-label="${esc(op.t||'Ventana')}"><header><h2>${op.t||''}</h2>${op.fijo?'':`<button type="button" data-sx="cerrar" aria-label="Cerrar">${ic(I.x,2.6,24)}</button>`}</header><div class="hc">${html}</div>${op.pie?`<footer>${op.pie}</footer>`:''}</section>`;document.body.append(d);document.body.classList.add('hjo');HO={d,op};d.querySelector('header button,footer button')?.focus({preventScroll:true})}
function cierra(q){if(!HO)return;const o=HO;HO=null;o.d.remove();document.body.classList.remove('hjo');if(!q){o.op.fin?.();if(volver?.isConnected)volver.focus({preventScroll:true})}}
addEventListener('hashchange',()=>cierra(1));
addEventListener('keydown',e=>{if(e.key==='Escape'&&HO&&!HO.op.fijo)cierra();if(e.key==='Tab'&&HO){const f=[...HO.d.querySelectorAll('button,input,select,textarea,a[href]')].filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* ---------- portada ---------- */
function sim(){const cs=casos(),r=S().rec,he=cs.filter(c=>r['s_'+c.id]>=100).length;
  V.innerHTML=`<div class="cb"><div class="w"><a class="bk" href="#hoy">${ic(I.iz,2.6)}Inicio</a><div class="cg">${sc('sim',100)}<div><h1>Simulador</h1><p>Formularios completos, con sus campos, sus ventanas y sus trampas. Llenas, envías y te corrige dato por dato.</p><div class="pr nu"><span class="bar"><i style="width:${100*he/cs.length}%"></i></span>${he} de ${cs.length} perfectos</div></div></div></div></div>
  <div class="w">${GRU.map(([f,g,x])=>{const xs=cs.filter(c=>c.f===f),lib=FORM[f]||f==='sad';return`<h2 class="h2">${g}</h2><p class="mu">${x}</p>${xs.map(c=>{const p=r['s_'+c.id];return`<a class="lr pc" href="#s-${c.id}"><span class="tk${p>=100?' si':''}">${p>=100?ic(I.ok,3,17):''}</span><span><b>${c.t}</b><small>${puesto(p)||'Sin hacer todavía'}</small></span>${ic(I.de)}</a>`}).join('')}${lib?`<a class="lr pc lb" href="#s-${f}0"><span class="tk ma">${ic(J.ma,2.6,17)}</span><span><b>En blanco</b><small>${f==='sad'?'La planilla vacía, que suma sola':'Sin caso, para conocer los campos'}</small></span>${ic(I.de)}</a>`:''}`}).join('')}
  <a class="sub cop" href="#practica">${ic(I.jug)}<span>Casos rápidos<small>Eliges la respuesta, sin escribir</small></span>${ic(I.de)}</a>
  <p class="nota">Nada de esto se envía ni se guarda: solo queda tu mejor resultado. No escribas datos de pacientes reales, ni en los formularios en blanco. Los campos vienen de los formularios oficiales y de las capacitaciones que encontré; la pantalla de tu centro puede ser distinta. EPIVIGILA no está porque no encontré su formulario completo.</p></div>`}

/* ---------- formulario ---------- */
const idc=()=>/^s-([a-z]+\d*a?)$/.exec(ruta())?.[1];
function caso(id){const c=casos().find(x=>x.id===id);if(c)return c;const m=/^([a-z]{3})0$/.exec(id);if(m&&(FORM[m[1]]||m[1]==='sad'))return{id,f:m[1],t:'En blanco',lib:1};return null}
/* los formularios a medio llenar quedan guardados en este equipo */
const KS='bib-sim';try{Object.assign(ST,JSON.parse(localStorage.getItem(KS)||'{}'))}catch(e){}
let tks=0;const ponS=()=>{clearTimeout(tks);try{localStorage.setItem(KS,JSON.stringify(ST))}catch(e){}},luego=()=>{if(!/^#s-/.test(location.hash))return;clearTimeout(tks);tks=setTimeout(ponS,500)};
for(const v of['input','change','click'])document.addEventListener(v,luego);addEventListener('pagehide',ponS);document.addEventListener('visibilitychange',()=>{if(document.hidden)ponS()});
addEventListener('bib-borra',()=>{for(const k in ST)delete ST[k];ponS()});
const est=id=>ST[id]||=({v:{},er:{},ps:0,nv:0,rv:0,pr:{}});
const etq=(F,k)=>{const p=k.split('.')[0];for(const b of F.b)for(const f of b.f)if(f.k===p)return f;return{}};
function campo(f,v,p,er){const id=p+f.k,x=v[f.k],h=f.h&&pist?`<p class="fh">${f.h}</p>`:'',e=er[f.k],A=`id="${id}" data-k="${f.k}" ${e?`aria-invalid="true" aria-describedby="${id}-e"`:''}`,lab=`<label for="${id}">${f.l}${f.r?'<i class="as" title="Obligatorio"> *</i>':''}</label>${f.nv?`<span class="nwo">${f.nv}</span>`:''}`,grp=`<span class="gl" id="${id}-l">${f.l}${f.r?'<i class="as"> *</i>':''}</span>`;let y='';
  const in1=(t,q='')=>`${lab}<input ${A} type="${t}" value="${esc(x??'')}" ${f.ph?`placeholder="${esc(f.ph)}"`:''} autocomplete="off" autocorrect="off" spellcheck="false" name="z${Math.random().toString(36).slice(2,8)}" enterkeyhint="next" ${q}>`;
  if(f.y==='text')y=in1('text');else if(f.y==='rut')y=in1('text','autocapitalize="characters" inputmode="text"');else if(f.y==='tel')y=in1('tel');else if(f.y==='mail')y=in1('text','inputmode="email" autocapitalize="none"');else if(f.y==='num')y=in1('text','inputmode="decimal"');else if(f.y==='date'||f.y==='time')y=in1(f.y);
  else if(f.y==='area')y=`${lab}<textarea ${A} rows="3" placeholder="${esc(f.ph||'')}">${esc(x??'')}</textarea>`;
  else if(f.y==='sel')y=`${lab}<div class="sl"><select ${A}><option value="">Seleccione</option>${f.o.map(o=>`<option ${x===o?'selected':''}>${esc(o)}</option>`).join('')}</select>${ic(I.ab,2.6,20)}</div>`;
  else if(f.y==='rad'||f.y==='chk')y=`${grp}<div class="oc${f.col?' co':f.o.every(o=>o.length<13)&&f.o.length<4?' fi':f.y==='chk'?' et':''}" role="group" aria-labelledby="${id}-l" id="${id}">${f.o.map(o=>`<button type="button" data-sx="op" data-k="${f.k}" data-o="${esc(o)}" data-m="${f.y==='chk'?1:''}" aria-pressed="${f.y==='chk'?(x||[]).includes(o):x===o}">${f.y==='chk'?`<i>${ic(I.ok,3.4,14)}</i>`:''}${esc(o)}</button>`).join('')}</div>`;
  else if(f.y==='tog')y=`<button type="button" class="tg" data-sx="tog" data-k="${f.k}" id="${id}" role="checkbox" aria-checked="${!!x}"><i>${ic(I.ok,3.4,16)}</i><span>${f.l}</span></button>`;
  else if(f.y==='auto')y=`${grp}<p class="au">${f.v}</p>`;
  else if(f.y==='edad')y=`${grp}<p class="au" data-edad="${f.de}">${edad(v[f.de])}</p>`;
  else if(f.y==='firma')y=`${grp}<div class="fm${x?' si':''}" id="${id}"><canvas data-k="${f.k}" aria-label="Espacio para firmar con el dedo: ${esc(f.l)}" role="img"></canvas><span>Firma con el dedo</span><button type="button" data-sx="bfir" data-k="${f.k}">Borrar</button><button type="button" class="rf0" data-sx="rfir" data-k="${f.k}">Firmar sin dibujar</button></div>`;
  else if(f.y==='bus')y=`${lab}<input ${A} type="text" value="${esc(x??'')}" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Escribe 3 letras" data-bus="1"><div class="bu" data-bl="${f.k}" aria-live="polite"></div>`;
  else if(f.y==='sub'){const xs=x||[],sb=FORM[idc2()].sub[f.sub];y=`${grp}${xs.map((q,i)=>`<div class="fr"><span>${esc(sb.res(q))}</span><button type="button" data-sx="sed" data-k="${f.k}" data-i="${i}" aria-label="Editar">${ic(J.ed,2.2,20)}</button><button type="button" data-sx="sbo" data-k="${f.k}" data-i="${i}" aria-label="Eliminar">${ic(J.ba,2.2,20)}</button></div>`).join('')}${f.uno&&xs.length?'':`<button type="button" class="ag" data-sx="sub" data-k="${f.k}" id="${id}">${ic(J.ma,2.8,20)}${f.btn}</button>`}`}
  return`<div class="fd t-${f.y}${e?' mal':''}" data-w="${f.k}" ${f.w&&!f.w(v)?'hidden':''}>${y}${e?`<p class="fe" id="${id}-e">${e}</p>`:''}${h}</div>`}
const idc2=()=>caso(idc())?.f;
function edad(x){if(!/^\d{4}-\d\d-\d\d$/.test(x||''))return'Se calcula sola';const[a,m,d]=x.split('-').map(Number),h=new Date();let M=(h.getFullYear()-a)*12+h.getMonth()+1-m;if(h.getDate()<d)M--;return M<0?'Fecha en el futuro':M<24?n1(M,'mes','meses'):`${Math.floor(M/12)} años`}
const valida=(fs,v)=>{const er={};for(const f of fs){if(f.w&&!f.w(v))continue;const x=v[f.k];if(f.r&&vac(typeof x==='string'?x.trim():x)&&!['auto','edad'].includes(f.y))er[f.k]=f.y==='firma'?'Falta la firma':f.y==='sub'?'Falta agregarlo':'Falta este dato';else if(f.y==='rut'&&x&&!rutOk(x))er[f.k]='El dígito verificador no calza';else if(f.y==='tel'&&x&&tn(x).length<8)er[f.k]='Faltan números';else if(f.y==='num'&&x&&isNaN(num(x)))er[f.k]='Escribe un número';else if(f.y==='bus'&&x&&!f.o.includes(x))er[f.k]='Elige una opción de la lista'}return er};
const topo=(c,x)=>`<div class="lt"><div class="w"><a class="bk" href="#sim">${ic(I.iz,2.6)}Simulador</a>${x||''}</div></div>`;
const btPi=()=>`<button type="button" class="bp" data-sx="pis" aria-pressed="${pist}">${ic(I.pre,2.2,19)}Pistas</button>`;
const cinta=`<p class="ci">${ic(I.inf,2.4,17)}Simulación: no envía nada</p>`;
function pie(c,t,sx,sub){return`<div class="lf"><div class="w sp">${c.lib?`<button type="button" class="cb1" data-sx="limpia">${ic(I.rep,2.4,22)}<span>Vaciar</span></button>`:`<button type="button" class="cb1" data-sx="caso">${ic(J.ho,2.2,22)}<span>${c.f==='sad'?'Los DAU':'El caso'}</span></button>`}<button type="button" class="go" data-sx="${sx}"><span>${t}${sub?`<small class="nu">${sub}</small>`:''}</span>${ic(I.de,3,24)}</button></div></div>`}

function uno(id,re){const c=caso(id);if(!c){location.hash='sim';return}const s=est(id),y=scrollY;document.body.classList.add('lee');
  if(!s.vio&&!c.lib&&!re){s.vio=1;setTimeout(()=>{if(idc()===id&&!HO)verCaso(c)},60)}
  if(s.rv)revision(c,s);else if(c.f==='ban')bandeja(c,s);else if(c.f==='sad')sadu(c,s);else if(c.f==='ref')refri(c,s);else if(FORM[c.f].nav&&s.nv<2)panel(c,s);else form(c,s);
  if(re)scrollTo(0,y)}
function form(c,s){const F=FORM[c.f],P=F.pasos,bs=P?[F.b[s.ps]]:F.b,ul=P&&s.ps===F.b.length-1;
  V.innerHTML=`${topo(c,btPi())}<div class="w sm">${cinta}<h1 class="sh">${F.x}</h1>${P?`<ol class="pas">${F.b.map((b,i)=>`<li class="${i<s.ps?'ya':i===s.ps?'es':''}" ${i===s.ps?'aria-current="step"':''}><i>${i<s.ps?ic(I.ok,3.4,14):i+1}</i><span>${b.c}</span></li>`).join('')}</ol>`:''}
  ${bs.map(b=>`<section class="bq"><h2>${P?`Paso ${s.ps+1}: `:''}${b.t}</h2>${b.n?`<p class="bn">${b.n}</p>`:''}<div class="bi">${b.f.map(f=>campo(f,s.v,'f-',s.er)).join('')}</div></section>`).join('')}
  ${P&&s.ps?`<button type="button" class="big s" data-sx="atras">Volver al paso ${s.ps}</button>`:''}</div>${pie(c,P&&!ul?'Siguiente':F.cta,P&&!ul?'sig':'env',P?`Paso ${s.ps+1} de ${F.b.length}`:'')}`;firmas()}
const act=()=>{const c=caso(idc());return c&&{c,s:est(c.id),F:FORM[c.f]}};
function mues(raiz,fs,v){for(const f of fs){const e=raiz.querySelector(`[data-w="${f.k}"]`);if(e&&f.w)e.hidden=!f.w(v);if(f.y==='edad'){const q=raiz.querySelector(`[data-edad="${f.de}"]`);if(q)q.textContent=edad(v[f.de])}}}

/* ventana secundaria */
let SB=null;
function subf(k,i){const{c,s,F}=act(),f=etq(F,k),sb=F.sub[f.sub];SB={k,i,f,sb,v:i==null?{}:{...s.v[k][i]},er:{}};pSub()}
function pSub(){const{sb}=SB;hoja(sb.f.map(f=>campo(f,SB.v,'g-',SB.er)).join(''),{t:sb.t,pie:`<div class="d2"><button type="button" class="big s" data-sx="cerrar">Cancelar</button><button type="button" class="big" data-sx="sgu">${sb.cta||'Guardar'}</button></div>`,sub:1})}

/* el caso */
function verCaso(c){if(c.f==='sad')return verDau(c);const g=c.d?c.d.map(([t,xs])=>`<h3>${t}</h3><div class="dt">${xs.map(([l,x])=>{const o=typeof x==='string'?{t:x,v:x}:x;return`<button type="button" data-sx="pega" data-v="${esc(o.v)}"><small>${l}</small><b>${esc(o.t)}</b></button>`}).join('')}</div>`).join(''):'';
  hoja(`<p class="hs">${b2(c.h)}</p>${g?`<p class="mu ap">Escribe los datos tú. Si te da lata uno, toca primero el campo, vuelve aquí y toca el dato: se copia solo.</p>${g}`:''}`,{t:c.t,pie:`<button type="button" class="big" data-sx="cerrar">${ST[c.id]?.em?'Volver al formulario':'Empezar'}</button>`});ST[c.id].em=1}
function pega(v){const e=foco&&document.getElementById(foco.id);if(!e){toast('Primero toca un campo del formulario');return}
  const t=e.type;if(t==='date'&&!/^\d{4}-/.test(v)||t==='time'&&!/^\d\d:\d\d$/.test(v)||/^\d{4}-\d\d-\d\d$/.test(v)&&t!=='date'){toast('Ese dato no calza con el campo que tocaste');return}
  cierra(1);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.scrollIntoView({block:'center'});e.classList.add('pgo');setTimeout(()=>e.classList.remove('pgo'),900);SON.pop?.()}

/* ---------- MIDAS: panel y menú ---------- */
const TIL=[['Trámites',J.pd,0],['Emergencias',I.avi,0],['Alimentos',J.ca,0],['Vigilancia Rabia',J.hu,2],['Mordedores',J.hu,1],['Salud ocupacional',I.cas,0]];
const RAI=[[I.hoy,'Inicio','Resumen de notificaciones y visitas.'],[J.pm,'Nuevo Registro',''],[J.cu,'Bandeja Registro','Aquí ves tus casos y las alarmas. Se practica en «Atender las alarmas».'],[J.ca,'Agenda Pacientes','Muestra los casos por día.'],[J.pd,'Manual','Aquí se baja el manual de tu perfil.'],[I.bus,'Buscar Registro','Busca por folio, RUT, comuna o fecha.'],[J.gl,'Mesa de Ayuda','Crea un ticket si algo falla.'],[J.sa,'Cerrar Sesión','Úsalo siempre en un computador compartido.']];
const rail=k=>`<nav class="ra1" aria-label="Menú de Mordedores">${RAI.map(([i,t],j)=>`<button type="button" data-sx="rail" data-j="${j}" aria-label="${t}" class="${k===j?'on':''}">${ic(i,2,24)}</button>`).join('')}</nav>`;
function panel(c,s){V.innerHTML=`${topo(c)}<div class="w sm">${cinta}${s.nv===0?`<h1 class="sh">Panel de sistemas</h1><p class="mu">Ya iniciaste sesión. ¿A qué módulo entras para notificar una mordedura?</p><div class="til">${TIL.map(([t,i,a])=>`<button type="button" data-sx="til" data-a="${a}" class="a${a}"><span>${ic(i,2,30)}<b>${t}</b></span><small>${a?`Ingresar${ic(I.de,2.6,16)}`:`Sin acceso${ic(J.ce,2.2,16)}`}</small></button>`).join('')}</div>`
  :`<h1 class="sh">Mordedores</h1><p class="mu">Perfil Establecimiento de Salud. Los íconos no llevan nombre: ¿cuál abre una notificación nueva?</p><div class="mr">${rail(0)}<div class="mi"><b>Inicio</b><p class="mu" id="rtx">Toca un ícono para saber qué hace.</p></div></div>`}
  ${S().rec['s_'+c.id]!=null||c.lib?'<button type="button" class="big s" data-sx="salta">Ir directo al formulario</button>':''}</div>`}

/* ---------- bandeja y alarmas ---------- */
const ALA=[{n:'Pedro S.',e:40,tp:'Vacunar',dias:4,bi:'Mordido hace 4 días por un perro del barrio. No inició vacuna. El fiscalizador visitó hoy: el animal presenta síntomas de rabia.',ll:['Contesta. Le explicas que debe venir hoy mismo a empezar la vacuna. Dice que sale para allá.',1,1],w:'Contestó y entendió: Sí en las dos. La alarma sale de la bandeja.'},
{n:'Ana M.',e:27,tp:'Dejar de Vacunar',dias:9,bi:'Mordida por el perro de una amiga. Ya lleva 3 dosis. El fiscalizador visitó hoy: el animal no presenta síntomas.',ll:['Contesta su mamá. Ana está en el trabajo y no puede atender. Te da otro número y le dejas dicho que te llame.',0,0],w:'Hablaste con la mamá, no con Ana: no se contactó a la paciente. La alarma sigue y hay que llamar al otro número.'},
{n:'Luis T.',e:63,tp:'Vacunar',dias:6,bi:'Mordido por un perro sin dueño. No inició vacuna. No se pudo observar al animal: visita perdida.',ll:['Contesta, pero la señal es mala. Se corta antes de que alcances a explicarle que tiene que vacunarse. Vuelves a llamar y no contesta.',1,0],w:'Lo contactaste, pero no alcanzó a saber el cambio. No es lo mismo, y por eso son dos preguntas.'}];
function bandeja(c,s){const f=ALA.filter((a,i)=>!s.v['h'+i]).length;V.innerHTML=`${topo(c)}<div class="w sm">${cinta}${!s.nv?`<h1 class="sh">Mordedores</h1><p class="mu">¿Dónde se ven las alarmas?</p><div class="mr">${rail(0)}<div class="mi"><b>Inicio</b><p class="mu" id="rtx">Toca un ícono para saber qué hace.</p></div></div>`:`<div class="mr">${rail(2)}<div class="mi"><h1 class="sh" style="margin-top:0">Alarmas</h1><p class="mu">Abre la bitácora, llama y registra cómo te fue.</p>${ALA.map((a,i)=>`<article class="al ${a.tp==='Vacunar'?'r':'v'}"><div><b>${a.n}, ${a.e} años</b><small>Hace ${a.dias} días</small></div><span class="et1">${a.tp}</span>${s.v['h'+i]?`<p class="ah">${ic(I.ok,3,18)}Llamado registrado</p>`:`<div class="ab"><button type="button" data-sx="bit" data-i="${i}">${ic(I.inf,2.4,20)}Bitácora</button><button type="button" class="ver" data-sx="lla" data-i="${i}">${ic(J.te,2,20)}Llamar</button></div>`}</article>`).join('')}</div></div>`}</div>
  ${s.nv?`<div class="lf"><div class="w sp"><button type="button" class="cb1" data-sx="caso">${ic(J.ho,2.2,22)}<span>El caso</span></button><button type="button" class="go" data-sx="fban"><span>Terminar<small>${f?`Quedan ${f}`:'Las tres registradas'}</small></span>${ic(I.de,3,24)}</button></div></div>`:''}`}
function llamar(i){const a=ALA[i];hoja(`<p class="hs">${a.ll[0]}</p>${[['pc','¿Pudo contactar al Paciente?'],['lo','¿Logró informar cambio en proceso de vacunación?']].map(([k,l])=>`<div class="fd"><span class="gl" id="l${k}">${l}</span><div class="oc fi" role="group" aria-labelledby="l${k}">${['Sí','No'].map(o=>`<button type="button" data-sx="lr" data-k="${k}" data-o="${o}" aria-pressed="false">${o}</button>`).join('')}</div></div>`).join('')}`,{t:'Llamado a Paciente',pie:`<button type="button" class="big" data-sx="lgu" data-i="${i}">Guardar</button>`,ll:{}})}

/* ---------- SADU ---------- */
const FI=FIL.flatMap(x=>x[1]);
function sadu(c,s){if(!s.dd&&!c.lib)s.dd=dia(c.n,c.sem,c.inv);s.v.g||={};const g=s.v.g,cel=(k,j,l)=>`<input id="q-${k}-${j}" data-q="${k}-${j}" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" value="${g[k+'-'+j]??''}" placeholder="0" aria-label="${esc(l)}, ${ED[j]}">`;
  const fila=([k,l,x])=>`<div class="sq"><span>${l}<small class="nu">${x}</small></span><div>${ED.map((e,j)=>cel(k,j,l)).join('')}</div></div>`;
  V.innerHTML=`${topo(c)}<div class="w sm">${cinta}<h1 class="sh">Atenciones diarias de urgencia</h1><p class="mu">Formulario APS 2026. Las filas TOTAL se suman solas.</p>
  ${c.lib?'':`<section class="bq"><h2>Fecha</h2><div class="bi">${campo({k:'fe',l:'¿De qué día son estas atenciones?',y:'date',r:1,h:'Se informa el día anterior, antes de las 11:00.'},s.v,'f-',s.er)}</div></section>`}
  <section class="bq sd"><h2>Total demanda</h2><div class="se1">${EC.map(e=>`<b>${e}</b>`).join('')}</div>${fila(['dem','Personas con DAU','todas, también las que se fueron'])}</section>
  <section class="bq sd tt"><h2>Total atenciones</h2><div class="se1">${EC.map(e=>`<b>${e}</b>`).join('')}</div><div class="sq"><span>Suma de todas las causas<small id="tgen" class="nu"></small></span><div class="nu" data-tt="all">${ED.map(()=>'<output>0</output>').join('')}</div></div></section>
  ${FIL.map(([t,xs],i)=>`<section class="bq sd"><h2>${t}</h2><div class="se1">${EC.map(e=>`<b>${e}</b>`).join('')}</div>${xs.map(fila).join('')}${xs.length>1&&i!==1&&i<5?`<div class="sq to"><span>Total</span><div class="nu" data-tt="${i}">${ED.map(()=>'<output>0</output>').join('')}</div></div>`:''}</section>`).join('')}</div>${c.lib?`<div class="lf"><div class="w sp"><button type="button" class="cb1" data-sx="limpia">${ic(I.rep,2.4,22)}<span>Vaciar</span></button><button type="button" class="go" data-sx="regla"><span>Comprobar la regla<small id="pie1"></small></span>${ic(I.ok,3,24)}</button></div></div>`:pie(c,'Guardar','esad','<span id="pie1"></span>')}`;suma()}
function suma(){const x=act();if(!x)return;const g=x.s.v.g,q=(k,j)=>parseInt(g[k+'-'+j])||0;let tA=0,tD=0;FIL.forEach(([,xs],i)=>{$$(`[data-tt="${i}"] output`).forEach((o,j)=>o.textContent=xs.reduce((a,r)=>a+q(r[0],j),0))});$$('[data-tt="all"] output').forEach((o,j)=>{const n=FI.reduce((a,r)=>a+q(r[0],j),0),d=q('dem',j);o.textContent=n;tA+=n;tD+=d;o.classList.toggle('no',n>d)});const e=$('#tgen'),p=$('#pie1');if(e)e.textContent=`${tA} en total`;if(p)p.textContent=`Demanda ${tD}, atenciones ${tA}`;return{tA,tD,malo:ED.findIndex((e,j)=>FI.reduce((a,r)=>a+q(r[0],j),0)>q('dem',j))}}
function verDau(c){const s=est(c.id);if(!s.dd)s.dd=dia(c.n,c.sem,c.inv);s.mk||={};s.em=1;const n=Object.values(s.mk).filter(Boolean).length;hoja(`<p class="hs">${c.h}</p><p class="mu ap">Toca cada DAU cuando ya lo contaste. Vas ${n} de ${s.dd.length}.</p><div class="dl">${s.dd.map(x=>`<button type="button" data-sx="dau" data-i="${x.i}" aria-pressed="${!!s.mk[x.i]}"><i class="nu">${x.i}</i><span><b>${x.dx}</b><small class="nu">${x.ed}, ${x.hr}</small></span>${ic(I.ok,3,20)}</button>`).join('')}</div>`,{t:c.t,pie:'<button type="button" class="big" data-sx="cerrar">A la planilla</button>'})}

/* ---------- refrigerador ---------- */
const COND=['Las sigo usando, está en rango','Cuarentena y aviso a la encargada del PNI','Las elimino','Muevo la perilla y espero'];
function refri(c,s){const m=s.v.m||'a',t=c.tm,z=s.v.reset,val=z?t.a:t[m];s.v.visto||={a:1};
  V.innerHTML=`${topo(c,btPi())}<div class="w sm">${cinta}<h1 class="sh">${c.t}</h1><div class="nev"><svg viewBox="0 0 150 190" aria-hidden="true"><rect x="8" y="4" width="134" height="178" rx="12" fill="#e9f1f2"/><rect x="18" y="14" width="114" height="146" rx="7" fill="#bfe6ea"/><g fill="#8fb9c0"><rect x="18" y="56" width="114" height="4"/><rect x="18" y="104" width="114" height="4"/></g><g><rect x="28" y="34" width="24" height="22" rx="2" fill="#ff7d5a"/><rect x="55" y="38" width="20" height="18" rx="2" fill="#fff"/><rect x="82" y="32" width="26" height="24" rx="2" fill="#ffc53d"/><rect x="30" y="80" width="30" height="24" rx="2" fill="#fff"/><rect x="66" y="84" width="22" height="20" rx="2" fill="#1d8a96"/><rect x="94" y="78" width="26" height="26" rx="2" fill="#ffc9b5"/></g><rect x="124" y="66" width="7" height="42" rx="3.500" fill="#0c2b33"/><rect x="18" y="164" width="60" height="9" rx="2" fill="#0b4653"/></svg>
  <div class="ter"><p>${z?'ACTUAL':m==='a'?'ACTUAL':m==='x'?'MÁXIMA':'MÍNIMA'}</p><b class="nu">${fnum(val.toFixed(1))}<i>°C</i></b><div><button type="button" data-sx="ter">MÁX / MÍN</button><button type="button" data-sx="res">REINICIAR</button></div></div></div>
  <section class="bq"><h2>Registro de temperatura</h2><div class="bi">${[['act','Actual (°C)'],['max','Máxima (°C)'],['min','Mínima (°C)']].map(([k,l])=>campo({k,l,y:'num',r:1,h:k==='act'?'Se anota con un decimal.':''},s.v,'f-',s.er)).join('')}${campo({k:'hor',l:'Hora del control',y:'time',r:1},s.v,'f-',s.er)}${campo({k:'con',l:'¿Qué haces con las vacunas?',y:'rad',o:COND,r:1,col:1},s.v,'f-',s.er)}${campo({k:'ini',l:'Iniciales',y:'text',r:1},s.v,'f-',s.er)}</div></section></div>${pie(c,'Firmar el control','eref')}`}

/* ---------- corrección ---------- */
const vis=(F,k,x)=>{if(vac(x))return'Sin responder';if(x===true)return'Marcado';if(Array.isArray(x))return x.map(y=>typeof y==='string'?y:'').filter(Boolean).join(', ')||n1(x.length,'registro','registros');return fdia(String(x))};
function corrige(c,s){const F=FORM[c.f];return c.c.map(q=>{const x=lee(s.v,q.k),b=!!q.ok(x);return{b,l:q.l||etq(F,q.k).l||q.k,u:q.g?(Array.isArray(x)&&x.length?x.map(y=>FORM[c.f].sub[etq(F,q.k).sub].res(y)).join('; '):'Sin responder'):vis(F,q.k,x),s:q.f?fdia(q.s):q.s,w:q.w}})}
function cSadu(c,s){const g=s.v.g,ex={},q={};for(const x of s.dd){ex['dem-'+x.g]=(ex['dem-'+x.g]||0)+1;(q['dem-'+x.g]||=[]).push(x.i);if(!['ret','obs'].includes(x.r)){const k=x.r+'-'+x.g;ex[k]=(ex[k]||0)+1;(q[k]||=[]).push(x.i)}}
  const ks=new Set([...Object.keys(ex),...Object.keys(g).filter(k=>parseInt(g[k])>0)]),nm=k=>k==='dem'?'Demanda':FI.find(r=>r[0]===k)[1];const ay=SIMDAT.D(-1).v,R=[{b:s.v.fe===ay,l:'Fecha',u:fdia(s.v.fe),s:fdia(ay),w:'Se informa el día anterior.'}];
  for(const k of ks){const[a,j]=k.split('-'),e=ex[k]||0,u=parseInt(g[k])||0,ds=q[k]?`DAU ${q[k].join(', ')}.`:'';R.push({b:e===u,l:`${nm(a)}, ${ED[j].toLowerCase()} año${j==='0'?'':'s'}`.replace('más años','más'),u:String(u),s:String(e),w:e?ds:'Aquí no iba nadie.'})}
  return R.sort((a,b)=>a.b-b.b)}
function cRef(c,s){const t=c.tm,v=s.v,N=(l,k,x,w)=>({b:Math.abs(num(v[k])-x)<.051,l,u:v[k]||'Sin responder',s:fnum(x),w});return[N('Actual','act',t.a,''),N('Máxima','max',t.x,'Se lee con el botón MÁX / MÍN, antes de reiniciar.'),N('Mínima','min',t.n,''),{b:!!v.reset&&!v.pront,l:'Reiniciar la memoria',u:v.reset?v.pront?'Antes de leer los tres valores':'Sí':'No',s:'Sí, después de leer los tres',w:'Si no se reinicia, el próximo control muestra la máxima de hoy. Si se reinicia antes, el dato se pierde.'},{b:c.ok.includes(v.con),l:'Conducta',u:v.con||'',s:c.ok[0],w:c.fin}]}
function cBan(c,s){return ALA.flatMap((a,i)=>{const h=s.v['h'+i]||{};return[{b:!!s.v['b'+i],l:`${a.n}: leer la bitácora`,u:s.v['b'+i]?'Sí':'No',s:'Antes de llamar',w:'Ahí dice qué informó el fiscalizador.'},{b:h.pc===(a.ll[1]?'Sí':'No')&&h.lo===(a.ll[2]?'Sí':'No'),l:`${a.n}: llamado`,u:h.pc?`Contactó: ${h.pc}. Logró informar: ${h.lo}`:'Sin registrar',s:`Contactó: ${a.ll[1]?'Sí':'No'}. Logró informar: ${a.ll[2]?'Sí':'No'}`,w:a.w}]})}
function termina(c,s,R,exito){s.R=R;const ok=R.filter(r=>r.b).length;s.p=Math.round(100*ok/R.length);if(s.p===100&&ok<R.length)s.p=99;rec('s_'+c.id,s.p);premio?.();save();SON.hoja?.();
  hoja(`<div class="exi">${ic(I.ok,3,46)}<p>${exito}</p></div>`,{t:'Listo',fijo:1,pie:'<button type="button" class="big" data-sx="ver">Ver la corrección</button>'})}
function revision(c,s){const R=s.R,ma=R.filter(r=>!r.b),bi=R.filter(r=>r.b),cs=casos(),sg=cs[cs.findIndex(x=>x.id===c.id)+1];
  V.innerHTML=`${topo(c)}<div class="w sm"><p class="mu" style="margin-top:20px">${c.t}</p><div class="nf"><b class="nu">${s.p}<small>%</small></b><div><h1>${s.p===100?'Perfecto':s.p>=80?'Casi listo':s.p>=50?'Vas a medio camino':'Hay que repasarlo'}</h1><p>${n1(bi.length,'dato correcto','datos correctos')} de ${R.length}${ma.length?`. Abajo va lo que faltó, con el motivo.`:'. Así sí se puede enviar.'}</p></div></div>
  ${c.fin&&c.f!=='ref'?`<p class="nota">${b2(c.fin)}</p>`:''}
  ${ma.map(r=>`<article class="cx"><h2>${r.l}</h2><dl><div class="u"><dt>Pusiste</dt><dd>${esc(r.u)||'Sin responder'}</dd></div><div class="s"><dt>Va</dt><dd>${esc(r.s)}</dd></div></dl>${r.w?`<p>${b2(r.w)}</p>`:''}</article>`).join('')}
  ${bi.length?`<details class="se" ${ma.length?'':'open'}><summary>Lo que estuvo bien<span class="nu">${bi.length}</span>${ic(I.ab,2.4,20)}</summary><div class="in"><ul class="bie">${bi.map(r=>`<li>${ic(I.ok,3,18)}<span><b>${r.l}</b>${esc(r.u)}</span></li>`).join('')}</ul></div></details>`:''}
  <button type="button" class="big s" style="margin-top:20px" data-sx="${ma.length&&!['ban','sad'].includes(c.f)&&c.f!=='ref'?'corr':'otra'}">${ma.length&&!['ban','sad','ref'].includes(c.f)?'Corregir lo que faltó':c.id==='sada'?'Otro día al azar':'Hacerlo de nuevo'}</button>${c.f==='sad'&&ma.length?'<button type="button" class="big s" style="margin-top:10px" data-sx="corr">Volver a la planilla</button>':''}</div>
  <div class="lf"><div class="w un"><a class="go" href="#${sg?'s-'+sg.id:'sim'}"><span>${sg?'Siguiente':'Volver al simulador'}${sg?`<small>${sg.t}</small>`:''}</span>${ic(I.de,3,24)}</a></div></div>`}
const folio=()=>`P‑${iso(new Date()).slice(2).replace(/-/g,'')}${100+Math.floor(Math.random()*900)}`;
function enviar(c,s,F){const er=valida(F.pasos?F.b[s.ps].f:F.b.flatMap(b=>b.f),s.v);s.er=er;const n=Object.keys(er).length;if(n){uno(c.id,1);SON.mal?.();toast(n===1?'Falta corregir 1 campo':`Falta corregir ${n} campos`);const e=$('.fd.mal');e?.scrollIntoView({behavior:'smooth',block:'center'});e?.querySelector('input,select,textarea,button')?.focus({preventScroll:true});return 0}return 1}

/* ---------- firmas ---------- */
function firmas(){for(const cv of $$('.fm canvas')){const k=cv.dataset.k,x=act();if(!x)return;const r=cv.getBoundingClientRect(),q=Math.min(3,devicePixelRatio||1);cv.width=r.width*q;cv.height=r.height*q;const g=cv.getContext('2d');g.scale(q,q);g.lineWidth=2.6;g.lineCap=g.lineJoin='round';g.strokeStyle=getComputedStyle(cv).color;
  const v=x.s.v[k];if(v&&v!==true)for(const t of v){g.beginPath();t.forEach(([a,b],i)=>i?g.lineTo(a*r.width,b*r.height):g.moveTo(a*r.width,b*r.height));g.stroke()}else if(v===true){g.font='italic 700 26px Literata,Georgia,serif';g.fillStyle=g.strokeStyle;g.fillText('Firma de práctica',18,r.height/2+9)}
  let tr=null;const pt=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);tr=[pt(e)];if(x.s.v[k]===true)x.s.v[k]=[];g.beginPath();g.moveTo(tr[0][0]*r.width,tr[0][1]*r.height)};
  cv.onpointermove=e=>{if(!tr)return;const p=pt(e);tr.push(p);g.lineTo(p[0]*r.width,p[1]*r.height);g.stroke()};
  cv.onpointerup=cv.onpointercancel=()=>{if(tr&&tr.length>3){x.s.v[k]=[...(Array.isArray(x.s.v[k])?x.s.v[k]:[]),tr];cv.parentNode.classList.add('si');limE(k)}tr=null}}}
function limE(k){const x=act();if(!x||!x.s.er[k])return;delete x.s.er[k];const e=$(`#v [data-w="${k}"]`)||document.querySelector(`[data-w="${k}"]`);e?.classList.remove('mal');e?.querySelector('.fe')?.remove()}

/* ---------- eventos ---------- */
document.addEventListener('focusin',e=>{if(idc()&&e.target.matches?.('.fd input,.fd textarea')&&!e.target.closest('.hoj'))foco=e.target});
document.addEventListener('input',e=>{const t=e.target;if(!idc())return;const x=act();if(!x)return;
  if(t.dataset.q){t.value=t.value.replace(/\D/g,'');x.s.v.g[t.dataset.q]=t.value;suma();return}
  const k=t.dataset.k;if(!k)return;const su=t.closest('.hoj')&&SB,v=su?SB.v:x.s.v,fs=su?SB.sb.f:x.F?.b.flatMap(b=>b.f);v[k]=t.value;
  if(su){if(SB.er[k]){delete SB.er[k];const q=t.closest('.fd');q.classList.remove('mal');q.querySelector('.fe')?.remove()}}else limE(k);
  if(t.dataset.bus){const f=fs.find(f=>f.k===k),q=nr(t.value),l=t.closest('.fd').querySelector('.bu');l.innerHTML=q.length<3?'':(f.o.filter(o=>nr(o).includes(q)).slice(0,6).map(o=>`<button type="button" data-sx="bel" data-k="${k}" data-o="${esc(o)}">${esc(o)}</button>`).join('')||'<p class="mu">Nada con esas letras. Prueba con otra palabra.</p>')}
  if(fs)mues(su?HO.d:V,fs,v)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-sx]');if(!b)return;const d=b.dataset,a=d.sx;if(a==='cerrar'){if(HO?.op.sub)SB=null;cierra();return}
  const x=act();if(!x)return;const{c,s,F}=x,su=!!(b.closest('.hoj')&&SB),v=su?SB.v:s.v,otra=()=>{const t=s.nv;delete ST[c.id];if(F?.nav)est(c.id).nv=2;else if(c.f==='ban')est(c.id).nv=1;est(c.id).vio=1;foco=null;uno(c.id);scrollTo(0,0)};
  if(a==='caso')verCaso(c);
  else if(a==='pega')pega(d.v);
  else if(a==='pis'){pist=!pist;try{localStorage.setItem('bib-pist',pist?'1':'0')}catch(e){}uno(c.id,1);toast(pist?'Pistas a la vista':'Sin pistas')}
  else if(a==='limpia'||a==='otra')otra();
  else if(a==='corr'){s.rv=0;s.ps=0;uno(c.id);scrollTo(0,0)}
  else if(a==='op'){const o=d.o,k=d.k;v[k]=d.m?(v[k]||[]).includes(o)?v[k].filter(y=>y!==o):o==='Ninguno'?[o]:[...(v[k]||[]).filter(y=>y!=='Ninguno'),o]:v[k]===o?'':o;b.parentNode.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',d.m?v[k].includes(q.dataset.o):v[k]===q.dataset.o));SON.toca?.();if(su){if(SB.er[k]){delete SB.er[k];const q=b.closest('.fd');q.classList.remove('mal');q.querySelector('.fe')?.remove()}mues(HO.d,SB.sb.f,v)}else{limE(k);if(F)mues(V,F.b.flatMap(b=>b.f),v)}}
  else if(a==='tog'){v[d.k]=!v[d.k];b.setAttribute('aria-checked',v[d.k]);SON.toca?.();if(F)mues(V,F.b.flatMap(b=>b.f),v)}
  else if(a==='bel'){const f=(su?SB.sb.f:F.b.flatMap(b=>b.f)).find(f=>f.k===d.k),q=b.closest('.fd');v[d.k]=d.o;q.querySelector('input').value=d.o;q.querySelector('.bu').innerHTML='';q.classList.remove('mal');q.querySelector('.fe')?.remove();SON.toca?.()}
  else if(a==='sub')subf(d.k);
  else if(a==='sed')subf(d.k,+d.i);
  else if(a==='sbo'){s.v[d.k].splice(+d.i,1);uno(c.id,1);toast('Eliminado')}
  else if(a==='sgu'){const y=HO.d.querySelector('.hc').scrollTop;SB.er=valida(SB.sb.f,SB.v);if(Object.keys(SB.er).length){pSub();const m=HO.d.querySelector('.fd.mal');m?.scrollIntoView({block:'center'});SON.mal?.();toast('Falta completar la ventana');return}for(const f of SB.sb.f)if(f.w&&!f.w(SB.v))delete SB.v[f.k];const l=s.v[SB.k]||=[];SB.i==null?l.push(SB.v):l[SB.i]=SB.v;const k=SB.k;delete s.er[k];SB=null;cierra(1);uno(c.id,1);SON.pop?.();$(`[data-w="${k}"]`)?.scrollIntoView({block:'center'})}
  else if(a==='bfir'){delete s.v[d.k];b.closest('.fm').classList.remove('si');firmas()}
  else if(a==='rfir'){s.v[d.k]=true;b.closest('.fm').classList.add('si');limE(d.k);firmas()}
  else if(a==='til'){if(d.a==='1'){s.nv=1;SON.pop?.();uno(c.id)}else{SON.mal?.();toast(d.a==='2'?'Ese módulo lo usa la SEREMI':'Sin acceso con tu perfil')}}
  else if(a==='rail'){const j=+d.j,me=c.f==='ban'?2:1;if(c.f==='ban'&&s.nv)return toast(j===2?'Ya estás en la bandeja':RAI[j][1]);if(j===me){if(c.f==='ban')s.nv=1;else s.nv=2;SON.pop?.();uno(c.id);scrollTo(0,0)}else{SON.toca?.();$('.mi>b').textContent=RAI[j][1];$('#rtx').textContent=RAI[j][2]||'Abre una notificación nueva. Ahora buscas las alarmas.';$$('.ra1 button').forEach((q,i)=>q.classList.toggle('on',i===j))}}
  else if(a==='salta'){s.nv=2;uno(c.id);scrollTo(0,0)}
  else if(a==='bit'){const q=ALA[+d.i];s.v['b'+d.i]=1;hoja(`<p class="hs">${q.bi}</p>`,{t:`Bitácora de ${q.n}`,pie:'<button type="button" class="big" data-sx="cerrar">Cerrar</button>'})}
  else if(a==='lla'){SON.bip?.(1);llamar(+d.i)}
  else if(a==='lr'){HO.op.ll[d.k]=d.o;b.parentNode.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));SON.toca?.()}
  else if(a==='lgu'){const l=HO.op.ll;if(!l.pc||!l.lo)return toast('Responde las dos preguntas');s.v['h'+d.i]=l;cierra(1);uno(c.id,1);toast(l.lo==='Sí'?'La alarma salió de la bandeja':'La alarma sigue en la bandeja')}
  else if(a==='fban'){if(ALA.some((q,i)=>!s.v['h'+i]))return toast('Quedan alarmas sin llamar');termina(c,s,cBan(c,s),'Turno de alarmas terminado. Las que siguen abiertas se entregan al próximo turno.')}
  else if(a==='dau'){const i=d.i;s.mk[i]=!s.mk[i];b.setAttribute('aria-pressed',s.mk[i]);HO.d.querySelector('.ap').textContent=`Toca cada DAU cuando ya lo contaste. Vas ${Object.values(s.mk).filter(Boolean).length} de ${s.dd.length}.`;SON.toca?.()}
  else if(a==='regla'||a==='esad'){const t=suma();if(a==='esad'&&!s.v.fe){s.er={fe:'Falta la fecha'};uno(c.id,1);scrollTo(0,0);SON.mal?.();return}if(!t.tD)return toast('La planilla está vacía');if(t.malo>=0){SON.mal?.();$$('[data-tt="all"] output')[t.malo].scrollIntoView({block:'center',behavior:'smooth'});return toast(`Hay más atenciones que demanda en: ${ED[t.malo].toLowerCase()}`)}if(a==='regla'){SON.pop?.();return toast('Cumple: la demanda cubre las atenciones')}termina(c,s,cSadu(c,s),'La planilla quedó informada. En la real se envía antes de las 11:00.')}
  else if(a==='ter'){const o=['a','x','n'];s.v.m=s.v.reset?'a':o[(o.indexOf(s.v.m||'a')+1)%3];s.v.visto[s.v.m]=1;SON.bip?.();uno(c.id,1);$('[data-sx="ter"]').focus({preventScroll:true})}
  else if(a==='res'){if(!s.v.reset){s.v.reset=1;s.v.pront=!(s.v.visto.x&&s.v.visto.n);SON.bip?.(1);uno(c.id,1);toast('Memoria reiniciada')}}
  else if(a==='eref'){const fs=[['act','num'],['max','num'],['min','num'],['hor','time'],['con','rad'],['ini','text']].map(([k,y])=>({k,y,r:1}));s.er=valida(fs,s.v);if(Object.keys(s.er).length){uno(c.id,1);$('.fd.mal')?.scrollIntoView({block:'center',behavior:'smooth'});SON.mal?.();return toast('Faltan datos del control')}termina(c,s,cRef(c,s),'Control firmado.')}
  else if(a==='atras'){s.ps--;s.er={};uno(c.id);scrollTo(0,0)}
  else if(a==='sig'){if(!enviar(c,s,F))return;if(F.b[s.ps].c==='Vacunas'&&!s.v.vas.some(q=>q.rol==='Sospechosa')){SON.mal?.();return toast('Debe haber al menos una vacuna sospechosa')}s.ps++;SON.pop?.();uno(c.id);scrollTo(0,0)}
  else if(a==='env'){if(!enviar(c,s,F))return;const fo=folio(),tx={mid:`Se registró el caso con folio <b class="nu nw">${fo}</b>. En el sistema real, anótalo en el DAU.`,esa:`Notificación enviada, N.º <b class="nu">${fo}</b>.`,tbc:'La solicitud queda junto a la muestra, rotulada.',ges:'Dos ejemplares firmados: uno para la persona y otro para el centro.',exc:'La encargada del PNI la envía a la SEREMI con el reporte del termógrafo.'}[c.f];
    if(c.lib)hoja(`<div class="exi">${ic(I.ok,3,46)}<p>No falta ningún dato obligatorio. ${tx}</p></div>`,{t:'Formulario completo',pie:'<button type="button" class="big" data-sx="cerrar">Entendido</button>'});else termina(c,s,corrige(c,s),tx)}
  else if(a==='ver'){cierra(1);s.rv=1;uno(c.id);scrollTo(0,0);if(s.p===100){SON.fin?.(1);confeti()}else SON.fin?.(s.p/100)}});
// si la app se actualiza mientras llenas un formulario, vuelve lo escrito
try{const h=self.claude?.hot;if(h?.data?.st)Object.assign(ST,h.data.st);h?.snapshot?.(()=>({st:JSON.parse(JSON.stringify(ST))}))}catch(e){}
return{sim,uno,TIP}};
