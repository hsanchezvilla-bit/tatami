// Herramientas de turno: rabia y tétanos (#turno) y GES con red de derivación (#ges).
const HERR=({V,$,$$,esc,ic,I,n1,fecha,sc,toast,nor,ruta,rec,save,S})=>{
const TUR=(()=>{
const dia=864e5,mas=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),de=s=>{const[a,m,d]=String(s||'').split('-').map(Number);return a?new Date(a,m-1,d):null};
const entre=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/dia);
// a: an(animal) con(contacto) sig(signos) zona(sangrado) his(historia) n(dosis puestas) mor(fecha mordedura) d0(fecha primera dosis)
function rabia(a){
  if(!a.an)return{falta:'Elige el animal.'};if(!a.con)return{falta:'Falta el tipo de contacto.'};
  if(a.con==='nada')return{v:'no',ig:0,por:a.an==='mur'?'Verlo sin contacto no es exposición.':'Lamer piel sana no es exposición.'};
  const pide=a.an==='sil'||a.an==='roe'||a.an==='aba';
  if(pide&&!a.sig)return{falta:'Falta saber si el animal tenía signos de rabia.'};
  if(a.an==='vag'&&!a.zona)return{falta:'Falta la zona y el sangrado.'};
  const pasa=entre(a.mor,a.d0);
  if(a.an==='san')return{v:'obs',ig:0,hasta:mas(a.mor,10),lista:pasa>=10,por:'Perro o gato sano, conocido y ubicable.'};
  if((a.an==='roe'||a.an==='aba')&&a.sig==='no')return{v:'no',ig:0,por:a.an==='roe'?'Roedor sin signos de rabia.':'Animal de abasto o conejo sin signos de rabia.'};
  const ig=a.an==='enf'||a.an==='mur'||a.sig==='si'||a.an==='vag'&&a.zona==='si';
  const por=a.an==='enf'?'Animal con signos de rabia o ISP positivo.':a.an==='mur'?'Todo murciélago se considera rabioso.':a.an==='vag'?(ig?'Animal no ubicable y sangrado activo en zona muy inervada.':'Animal no ubicable, sin sangrado activo en zona de riesgo.'):a.sig==='si'?'Animal con signos de rabia o ISP positivo.':'Animal silvestre: se considera rabioso.';
  if(!a.his)return{falta:'Falta la historia de vacuna antirrábica.',por};
  if(a.his==='c3')return{v:'no',ig:0,por:'Esquema antirrábico completo hace 3 meses o menos.',ojo:a.an!=='vag'?'Fue un animal de alto riesgo: confirma la conducta con el médico y la SEREMI.':''};
  let dd,esq;
  if(a.his==='c4'){dd=[0,3];esq='Refuerzo de 2 dosis'}
  else if(a.his==='inc'){if(!a.n)return{falta:'¿Cuántas dosis tiene puestas?',por};dd={1:[0,3,10,24],2:[0,7,21],3:[0,14],4:[0]}[a.n];esq=`Completar: faltan ${dd.length===1?'1 dosis':dd.length+' dosis'}`}
  else if(pasa>7){dd=[0,7,21];esq='Zagreb: 4 dosis en 3 visitas'}
  else{dd=[0,3,7,14,28];esq='5 dosis'}
  const p=a.his==='inc'?a.n:0;
  return{v:'si',esq,zag:esq[0]==='Z',ig:a.his==='c4'?0:ig?(a.his==='inc'?'c':1):0,por,sinig:a.his==='c4'&&ig,fe:dd.map((x,i)=>({x,k:esq[0]==='Z'&&!i?'1.ª y 2.ª dosis':`${esq[0]==='Z'?i+2:p+i+1}.ª dosis`,f:mas(a.d0,x)}))}}
function tetanos(a){
  if(!a.her)return{falta:'Falta el tipo de herida.'};if(!a.tet)return{falta:'Falta la historia de vacuna antitetánica.'};
  const s=a.her==='s';
  if(a.tet==='m5')return{v:0,ig:0,por:'Refuerzo hace menos de 5 años.'};
  if(a.tet==='5a')return s?{v:1,ig:0,por:'Herida sucia y último refuerzo entre 5 y 10 años.'}:{v:0,ig:0,por:'Herida limpia y último refuerzo hace menos de 10 años.'};
  if(a.tet==='10')return{v:1,ig:0,por:'Último refuerzo hace más de 10 años.'};
  if(a.tet==='inc')return{v:'c',ig:s?'c':0,por:'Tiene 1 o 2 dosis registradas: se completa el esquema.'};
  return{v:3,ig:s?(a.dob?500:250):0,por:s?'Herida sucia, sin vacunas o sin registro válido.':'Herida limpia, sin vacunas o sin registro válido.'}}
const igar=(kg,c)=>({ui:Math.round(kg*20),ml:c?kg*(c==300?.0665:.133):0,fr:Math.ceil(kg*20/300-1e-9)});
return{rabia,tetanos,igar,mas,de,entre}})();

const TS={};
const tHoy=()=>fecha();
const VOL={lac:['No usar',''],pre:['0,5 a 1 mL','2 mL'],esc:['1 mL','2 mL'],ado:['1 a 2 mL','2 a 2,5 mL'],adu:['2 mL','3 a 5 mL']};
const dec=(n,d=1)=>n.toLocaleString('es-CL',{maximumFractionDigits:d}),dl=f=>f.toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'}),dc=f=>f.toLocaleDateString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric'});
const tq=(k,t,ops,ay)=>`<fieldset class="tq"><legend>${t}</legend>${ay?`<p>${ay}</p>`:''}<div class="${ops.every(o=>o[1].length<17&&!o[2])?ops.length>4?'par':'dos':''}">${ops.map(([v,x,s])=>`<button type="button" data-tk="${k}" data-tv="${v}" aria-pressed="${TS[k]===v}">${x}${s?`<small>${s}</small>`:''}</button>`).join('')}</div></fieldset>`;
const SN=[['no','No'],['si','Sí']];
function tPreg(){const m=TS.que==='mor',a=TS.an;let h=tq('que','¿Qué llegó?',[['mor','Mordedura o contacto con un animal','Rabia y tétanos'],['her','Otra herida','Solo tétanos']]);
  if(!TS.que)return h;
  h+=tq('ed','Edad',[['lac','Menor de 1 año'],['pre','1 a 6 años'],['esc','7 a 11 años'],['ado','12 a 17 años'],['adu','18 y más']]);
  if(m){h+='<h2 class="h2">Rabia</h2>'+tq('an','¿Qué animal fue?',[['san','Perro o gato sano','Conocido y se puede ubicar'],['vag','Perro o gato desconocido','Vago, desapareció o no se puede ubicar'],['enf','Perro o gato con signos de rabia','O con examen positivo del ISP'],['mur','Murciélago'],['sil','Mono, zorro, puma, hurón, chingue o huiña'],['roe','Rata, ratón, hámster o cobayo'],['aba','Vaca, oveja, cerdo, caballo o conejo']]);
    if(a)h+=a==='mur'?tq('con','¿Qué contacto hubo?',[['si','Mordida, arañazo o saliva','En herida, ojo, nariz o boca'],['pie','Estaba en la pieza','No se puede descartar el contacto'],['nada','Solo lo vio']]):tq('con','¿Qué contacto hubo?',[['si','Mordida, arañazo o saliva','En herida, ojo, nariz o boca'],['nada','Solo lamió piel sana']]);
    if(a&&TS.con&&TS.con!=='nada'){
      if(a==='vag')h+=tq('zona','¿Sangra ahora en cabeza, cuello, cara, manos o genitales?',SN);
      if(['sil','roe','aba'].includes(a))h+=tq('sig','¿El animal tenía signos de rabia o ISP positivo?',SN);
      h+=`<div class="tf"><label>Día de la mordedura<input type="date" data-ti="mor" value="${TS.mor}" max="${tHoy()}"></label><label>Primera dosis<input type="date" data-ti="d0" value="${TS.d0}"></label></div>`;
      if(!(a==='san'||(a==='roe'||a==='aba')&&TS.sig!=='si')){h+=tq('his','¿Se vacunó antes contra la rabia?',[['no','Nunca o no hay registro'],['c4','Esquema completo','Hace más de 3 meses'],['c3','Esquema completo','Hace 3 meses o menos'],['inc','Incompleto','Última dosis hace menos de 1 año'],['incv','Incompleto','Última dosis hace más de 1 año']],'Míralo en el RNI.');
        if(TS.his==='inc')h+=tq('n','¿Cuántas dosis tiene puestas?',[[1,'1'],[2,'2'],[3,'3'],[4,'4']].map(x=>[String(x[0]),x[1]]))}}}
  if(TS.con!=='nada'||!m){h+='<h2 class="h2">Tétanos</h2>'+(m?'<p class="mu">La mordedura siempre es herida sucia.</p>':tq('her','¿Cómo es la herida?',[['l','Limpia','Superficial, sin tejido dañado'],['s','Sucia','Vía pública, tierra, óxido, trabajo, quemadura grave, penetrante o infectada']]));
    h+=tq('tet','Última vacuna con tétanos',[['m5','Hace menos de 5 años','Esquema completo o refuerzo'],['5a','Entre 5 y 10 años','Esquema completo o refuerzo'],['10','Hace más de 10 años','Esquema completo o refuerzo'],['inc','Tiene 1 o 2 dosis registradas'],['no','Ninguna o no hay registro']],'Vale el RNI o el carnet, no el recuerdo.');
    if(TS.tet==='no'&&(m||TS.her==='s'))h+=tq('dob','¿Penetrante con tejido destruido, infectada, más de 24 horas u obesidad?',SN)}
  return h}
const tDat=()=>({...TS,mor:TUR.de(TS.mor)||TUR.de(tHoy()),d0:TUR.de(TS.d0)||TUR.de(tHoy()),n:+TS.n||0,her:TS.que==='mor'?'s':TS.her,dob:TS.dob==='si'});
function tRes(){const a=tDat(),m=TS.que==='mor';if(!TS.que)return{h:'',c:'Parte por lo que llegó',t:''};
  let h='',c=[],t=[];const sm=TS.ed==='lac'?'cara anterolateral del muslo':'deltoides',caja=(k,ti,x)=>`<section class="tr ${k}"><h3>${ti}</h3>${x}</section>`;
  if(m){const r=TUR.rabia(a);
    if(r.falta){h+=caja('fa','Rabia',`<p>${r.falta}</p>`);c.push('Rabia: falta un dato')}
    else if(r.v==='no'){h+=caja('ok','Rabia: no vacunar',`<p>${r.por}</p>${r.ojo?`<p><b>${r.ojo}</b></p>`:''}${TS.con==='nada'?'':'<p>Notifica igual en MIDAS, dentro de 24 horas.</p>'}`);c.push('Rabia: no vacunar');t.push(`RABIA: sin indicación de vacuna. ${r.por}`)}
    else if(r.v==='obs'){h+=caja('ok',r.lista?'Rabia: ya se cumplieron los 10 días':'Rabia: observar al animal, no vacunar',`<p>${r.por}</p>${r.lista?'<p>Si el animal sigue sano, no requiere vacuna. Confírmalo antes del alta.</p>':`<p>Observar hasta el <b>${dl(r.hasta)}</b>.</p><p>Si se enferma, muere o desaparece: esquema completo ese mismo día.</p>`}<p>Notifica en MIDAS dentro de 24 horas, con la dirección del animal.</p>`);c.push(r.lista?'Rabia: 10 días cumplidos':'Rabia: observar 10 días');t.push(`RABIA: animal sano y ubicable. ${r.lista?'Se cumplieron 10 días de observación; confirmar que sigue sano.':`Observación del animal hasta el ${dc(r.hasta)}. No se indica vacuna. Iniciar esquema si enferma, muere o desaparece.`}`)}
    else{h+=caja('si',`Rabia: vacunar hoy`,`<p>${r.por}</p><p><b>${r.esq}.</b> 1 mL intramuscular en ${r.zag?(TS.ed==='lac'?'muslo: el día 0, una en cada uno':'deltoides: el día 0, una en cada brazo'):sm}. Nunca en glúteo.</p><ol class="tfe">${r.fe.map(x=>`<li><b>${x.k}</b><span>${dl(x.f)}</span></li>`).join('')}</ol><p>Observar 30 minutos. Se suspende si el ISP descarta rabia en el animal.</p>`);
      c.push(r.ig?'Rabia: vacuna + IG':'Rabia: vacuna');t.push(`RABIA: vacuna antirrábica 1 mL IM. ${r.esq}: ${r.fe.map(x=>`${x.k} ${dc(x.f)}`).join(', ')}.`);
      if(r.ig){const kg=parseFloat(String(TS.kg||'').replace(',','.')),ok=kg>=1.5&&kg<=250,g=ok?TUR.igar(kg,+TS.cc):null,v=VOL[TS.ed];
        h+=caja('si ig','Inmunoglobulina antirrábica',`${r.ig==='c'?'<p><b>Solo si no han pasado 7 días desde la primera dosis de vacuna y no la recibió antes.</b></p>':''}<div class="tf"><label>Peso en kg<input inputmode="decimal" data-ti="kg" value="${esc(TS.kg||'')}" placeholder="70" enterkeyhint="done" maxlength="5"></label><div class="tcc"><span>Lee el frasco</span><button type="button" data-tk="cc" data-tv="150" aria-pressed="${TS.cc==='150'}">150 UI/mL</button><button type="button" data-tk="cc" data-tv="300" aria-pressed="${TS.cc==='300'}">300 UI/mL</button></div></div><div id="tig">${tIg()}</div><p>Una sola vez. El médico infiltra todo lo posible en la herida; el resto intramuscular, lejos de la vacuna y con otra jeringa.</p>${v?`<p>Máximo por sitio: ${TS.ed==='lac'?'la presentación del MINSAL no lo indica para menores de 1 año. Confírmalo con el médico.':`deltoides ${v[0]}, muslo ${v[1]}.`}</p>`:''}`);
        t.push(g?`Inmunoglobulina antirrábica 20 UI/kg (${dec(kg)} kg): ${dec(g.ui,0)} UI${g.ml?`, ${dec(g.ml)} mL de ${TS.cc} UI/mL`:''}, ${n1(g.fr,'frasco','frascos')} de 300 UI. Infiltrar en la herida y el resto IM en otro sitio.`:'Inmunoglobulina antirrábica 20 UI/kg: pendiente el peso.')}
      else h+=caja('ok','Inmunoglobulina antirrábica: no',`<p>${r.sinig?'Con esquema completo previo no se pone.':'No cumple los criterios de alto riesgo.'}</p>`)}}
  if(!m||TS.con!=='nada'){const r=TUR.tetanos(a),n7=TS.ed==='lac'||TS.ed==='pre';
    if(r.falta){h+=caja('fa','Tétanos',`<p>${r.falta}</p>`);c.push('Tétanos: falta un dato')}
    else{const v={0:'Tétanos: sin vacuna',1:'Tétanos: 1 refuerzo de dT',3:'Tétanos: iniciar 3 dosis de dT',c:'Tétanos: completar el esquema'}[r.v];
      const d=n7&&r.v?'<p><b>Menor de 7 años:</b> la dT del SII no es para esta edad. Coordina con el vacunatorio la vacuna infantil que corresponda.</p>':r.v===1?'<p>dT 0,5 mL intramuscular en deltoides, una dosis.</p>':r.v===3?`<p>dT 0,5 mL intramuscular en deltoides: hoy, al mes y a los 7 meses.</p>`:r.v==='c'?'<p>dT 0,5 mL intramuscular en deltoides. Respeta 1 mes entre la 1.ª y la 2.ª, y 6 meses entre la 2.ª y la 3.ª.</p>':'';
      const g=r.ig==='c'?'<p><b>Inmunoglobulina: decide el médico.</b> El MINSAL no trae esta fila; el CDC la indica en herida sucia con menos de 3 dosis.</p>':r.ig?`<p><b>Inmunoglobulina antitetánica ${r.ig} UI</b> (${r.ig===500?'2 jeringas':'1 jeringa'} de 250 UI), intramuscular lenta, en otro sitio.</p>`:'<p>Sin inmunoglobulina.</p>';
      h+=caja(r.v?'si':'ok',v,`<p>${r.por}</p>${d}${g}`);c.push('Tétanos: '+{0:'nada',1:'dT',3:'dT x 3',c:'completar dT'}[r.v]+(r.ig&&r.ig!=='c'?` + IG ${r.ig}`:''));
      t.push(`TÉTANOS: herida ${a.her==='s'?'sucia':'limpia'}. ${r.v?(n7?'Vacuna según calendario, por ser menor de 7 años':{1:'dT 0,5 mL IM, refuerzo',3:'dT 0,5 mL IM, inicio de esquema 0, 1 y 7 meses',c:'dT 0,5 mL IM, completar esquema'}[r.v]):'Sin indicación de vacuna'}. ${r.ig==='c'?'Inmunoglobulina a evaluar por médico':r.ig?`Inmunoglobulina antitetánica ${r.ig} UI IM`:'Sin inmunoglobulina'}.`)}}
  if(m&&TS.con!=='nada')t.push('Lavado con agua y jabón. Registro en RNI y notificación en MIDAS dentro de 24 horas.');
  return{h,c:c.join('<br>'),t:t.join('\n')}}
const tIg=()=>{const kg=parseFloat(String(TS.kg||'').replace(',','.'));if(!(kg>=1.5&&kg<=250))return`<p class="mu">${TS.kg?'Revisa el peso.':'Escribe el peso para calcular.'}</p>`;const g=TUR.igar(kg,+TS.cc);
  return`<div class="tn nu"><div><b>${dec(g.ui,0)}</b><span>UI en total</span></div><div><b>${g.ml?dec(g.ml):'?'}</b><span>${g.ml?'mL':'mL: elige la concentración'}</span></div><div><b>${g.fr}</b><span>${g.fr===1?'frasco':'frascos'} de 300 UI</span></div></div>`};
function turno(){TS.mor||=tHoy();TS.d0||=tHoy();document.body.classList.add('lee');
  V.innerHTML=`<div class="cb"><div class="w"><a class="bk" href="#hoy">${ic(I.iz,2.6)}Inicio</a><div class="cg">${sc('turno',100)}<div><h1>Calculadora de turno</h1><p>Rabia y tétanos: conducta, fechas y dosis. No guarda datos del paciente.</p></div></div></div></div>
  <div class="w"><div id="tp">${tPreg()}</div><div id="tres" class="tres" aria-live="polite"></div>
  <p class="nota">Según las presentaciones del Departamento de Inmunizaciones del MINSAL (agosto de 2025) y la Norma Técnica 169, revisadas en diciembre de 2026. Es apoyo: la indicación es del médico y del protocolo de tu SAPU. <a href="#c-sapu">Repasar el módulo</a></p></div>
  <div class="lf"><div class="w tb1"><button type="button" data-tl="1" aria-label="Empezar de nuevo">${ic(I.rep,2.4,24)}</button><button type="button" class="go" data-tir="1"><span id="tc"></span>${ic(I.ab,3,24)}</button></div></div>`;tPon()}
function tPon(){const r=tRes(),e=$('#tres');if(!e)return;e.innerHTML=r.h?`<h2 class="h2">Conducta</h2>${r.h}${r.t?`<button type="button" class="sub cop" data-tc="1">${ic(I.tar)}<span>Copiar resumen para la ficha<small>Sin nombre ni RUT</small></span></button>`:''}`:'';$('#tc').innerHTML=r.c}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-tk],[data-tl],[data-tir],[data-tc],[data-gk],[data-gr]');if(!b)return;
  if(b.dataset.tk){const k=b.dataset.tk,v=b.dataset.tv;TS[k]=v;if(k==='que')for(const x of['an','con','sig','zona','his','n','her','tet','dob','kg','cc'])delete TS[x];if(k==='an')for(const x of['con','sig','zona','his','n','kg','cc'])delete TS[x];if(k==='con')for(const x of['sig','zona','his','n'])delete TS[x];SON.toca?.();
    if(k!=='cc')$('#tp').innerHTML=tPreg();tPon();$(`[data-tk="${k}"][data-tv="${v}"]`)?.focus({preventScroll:true})}
  else if(b.dataset.tl){for(const k in TS)delete TS[k];turno();scrollTo({top:0,behavior:'smooth'})}
  else if(b.dataset.tir){const e=$('#tres');if(e.innerHTML)e.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(b.dataset.tc){const t=tRes().t;try{await navigator.clipboard.writeText(t);toast('Resumen copiado')}catch(e){const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();let ok=0;try{ok=document.execCommand('copy')}catch(z){}x.remove();toast(ok?'Resumen copiado':'No se pudo copiar en este navegador')}}
  else if(b.dataset.gk){const[k,v]=b.dataset.gk.split(':');GS[k]=v;if(k==='n')GS.q='';SON.toca?.();ges(1);$(`[data-gk="${k}:${v}"]`)?.focus({preventScroll:true})}});
document.addEventListener('input',ev=>{const e=ev.target;if(e.dataset?.ti){TS[e.dataset.ti]=e.value;if(e.dataset.ti==='kg')$('#tig').innerHTML=tIg();else tPon()}else if(e.id==='gq'){GS.q=e.value;gLis()}});

/* ---------- GES y red ---------- */
const GS={v:'niv',n:'p',q:'',r:'o'};let GD=null;
const NIV={p:['Primario','Se diagnostica y se trata casi completo en el CESFAM, el SAPU o la posta.'],s:['Secundario','APS sospecha y sigue. Confirma y trata el especialista: CRS, CDT, COSAM o policlínico de hospital.'],t:['Terciario','APS sospecha y deriva. Se resuelve en hospital o instituto: cirugía, UCI o cáncer.'],u:['Urgencia','Los que pueden llegarte al SAPU como urgencia o primera consulta. Abre cada uno para ver qué hacer.']};
const FUE={b:'',a:'Dato del libro de redes 2019.',p:'Lectura parcial de la tabla: confírmalo con tu referente GES.',n:''};
const seg=(k,ops)=>`<div class="gs" role="group">${ops.map(([v,t,s])=>`<button type="button" data-gk="${k}:${v}" aria-pressed="${GS[k]===v}">${t}${s!=null?`<small class="nu">${s}</small>`:''}</button>`).join('')}</div>`;
async function ges(re){if(!GD){V.innerHTML='<div class="w pg"><h1>GES y red</h1><p class="car" role="status">Abriendo el listado</p></div>';try{GD=await fetch('data/ges.json').then(r=>{if(!r.ok)throw 0;return r.json()})}catch(e){V.innerHTML='<div class="w pg"><h1>GES y red</h1><p class="vac">No se pudo abrir. Revisa tu conexión y vuelve a entrar.</p></div>';return}if(ruta()!=='ges')return}
  const y=scrollY,c=n=>GD.p.filter(x=>x[3]===n).length;
  V.innerHTML=`<div class="w pg"><a class="bk gb" href="#hoy">${ic(I.iz,2.6)}Inicio</a><h1>GES y red</h1><p>Los 90 problemas vigentes desde el 1 de diciembre de 2025.</p>${seg('v',[['niv','GES por nivel'],['red','Red y derivación']])}${GS.v==='niv'?`
  ${seg('n',[['p','Primario',c('p')],['s','Secundario',c('s')],['t','Terciario',c('t')],['u','Urgencia',GD.p.filter(x=>x[4]).length]])}
  <div class="gr"><span>Red de</span>${seg('r',[['o','Lo Hermida'],['s','Los Castaños']])}</div>
  <label class="gq">${ic(I.bus)}<input id="gq" type="search" placeholder="Buscar en los 90" value="${esc(GS.q)}" autocomplete="off" enterkeyhint="search" aria-label="Buscar un problema GES"></label><div id="gl"></div>
  <p class="nota">El decreto no ordena los problemas por nivel. Los clasifiqué según dónde se resuelve la mayor parte de la atención. Los centros vienen del libro «Redes de atención GES y no GES 2022» del MINSAL, el más nuevo que pude leer: la red puede haber cambiado. No puse plazos porque no pude contrastarlos con el decreto vigente. Confírmalos en SIGGES o con tu referente GES.</p>`:gRed()}</div>`;
  if(GS.v==='niv')gLis();if(re)scrollTo(0,y)}
function gLis(){const e=$('#gl');if(!e)return;const q=nor(GS.q.trim()),ws=q.split(/\s+/).filter(Boolean),xs=ws.length?GD.p.filter(x=>ws.every(w=>nor(x[0]+' '+x[1]+' '+x[2]).includes(w))):GS.n==='u'?GD.p.filter(x=>x[4]):GD.p.filter(x=>x[3]===GS.n);
  e.innerHTML=`<p class="gi">${ws.length?`${n1(xs.length,'resultado','resultados')} en todos los niveles`:NIV[GS.n][1]}</p>`+xs.map(x=>{const red=x[GS.r==='o'?8:9];return`<details class="gc"><summary><i class="nu">${x[0]}</i><span><b>${esc(x[1])}</b>${x[2]?`<small>${x[2]}</small>`:''}</span>${ws.length||GS.n==='u'?`<em class="g-${x[3]}">${NIV[x[3]][0]}</em>`:x[4]?'<em class="g-u">Urgencia</em>':''}</summary><dl>${[['p',5],['s',6],['t',7]].map(([k,i])=>`<div class="${x[3]===k?'pri':''}"><dt>${NIV[k][0]}</dt><dd>${esc(x[i])}</dd></div>`).join('')}<div class="der"><dt>${GS.r==='o'?'Red Oriente':'Red Sur Oriente'}</dt><dd>${esc(red)}${FUE[x[10]]?`<small>${FUE[x[10]]}</small>`:''}</dd></div></dl></details>`}).join('')+(xs.length?'':`<p class="vac">Nada con «${esc(GS.q)}». Si no está en los 90, no es GES.</p>`)}
function gRed(){return GD.mio.map(m=>`<section class="gm1"><h2>${m.t}</h2><p>${m.s}</p><dl>${m.r.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="mu">${m.n}</p></section>`).join('')+`<h2 class="h2">Cómo se deriva</h2>${GD.med.map(([a,b])=>`<div class="gd"><b>${a}</b><p>${b}</p></div>`).join('')}
  <h2 class="h2">Centros de referencia en Santiago</h2><p class="mu">Reciben a personas de otras redes para lo más complejo.</p><div class="gt">${GD.ref.map(([a,b,c])=>`<div><span>${a}</span><b>${b}</b><small>Metropolitano ${c}</small></div>`).join('')}</div>
  <h2 class="h2">Los seis servicios de salud de la región</h2>${GD.ss.map(([a,b,c])=>`<details class="se"><summary>${a}<span class="nu">${c.length} centros</span>${ic(I.ab,2.4,20)}</summary><div class="in gss"><p>${b}</p><ul>${c.map(x=>`<li>${x}</li>`).join('')}</ul></div></details>`).join('')}
  <p class="nota">Fuentes: libro de redes GES 2022 del MINSAL, Mapa de Derivación 3.0 del SSMSO (2023) y sitio del SSMO. Las comunas y los centros de referencia se completaron con conocimiento general. La red cambia: ante la duda, manda el referente GES o el SAMU.</p>`}

/* ---------- lista del turno y práctica ---------- */
let PD=null;const PS={};try{Object.assign(PS,JSON.parse(localStorage.getItem('bib-prac')||'{}'))}catch(e){}
const ponP=()=>{try{localStorage.setItem('bib-prac',JSON.stringify(PS))}catch(e){}};addEventListener('bib-borra',()=>{for(const k in PS)delete PS[k]});
const pTrae=async r=>{if(PD)return 1;V.innerHTML='<div class="w pg"><p class="car" role="status">Abriendo</p></div>';try{PD=await fetch('data/practica.json').then(r=>{if(!r.ok)throw 0;return r.json()})}catch(e){V.innerHTML='<div class="w pg"><p class="vac">No se pudo abrir. Revisa tu conexión y vuelve a entrar.</p></div>';return 0}return ruta()===r};
let LI=null;const liLee=()=>{if(LI)return LI;try{LI=JSON.parse(localStorage.getItem('bib-lista')||'null')}catch(e){}if(!LI||Date.now()-LI.t>16*36e5)LI={t:Date.now(),v:{}};return LI},liPon=()=>{try{localStorage.setItem('bib-lista',JSON.stringify(LI))}catch(e){}};
async function lista(re){if(!await pTrae('lista'))return;const s=liLee(),y=scrollY,tot=PD.l.reduce((a,x)=>a+x[2].length,0),n=Object.keys(s.v).length;
  V.innerHTML=`<div class="cb"><div class="w"><a class="bk" href="#hoy">${ic(I.iz,2.6)}Inicio</a><div class="cg">${sc('lista',100)}<div><h1>Mi turno</h1><p>Marca lo que vas haciendo. Queda la hora de cada paso.</p><div class="pr nu"><span class="bar"><i style="width:${100*n/tot}%"></i></span>${n} de ${tot}</div></div></div></div></div>
  <div class="w">${PD.l.map(([a,b,x],i)=>`<h2 class="h2">${a}</h2><p class="mu">${b}</p>${x.map(([t,l],j)=>{const k=i+'-'+j,h=s.v[k];return`<div class="li${h?' si':''}"><button type="button" data-li="${k}" role="checkbox" aria-checked="${!!h}"><i>${h?ic(I.ok,3.2,18):''}</i><span>${t}${h?`<small class="nu">Listo a las ${h}</small>`:''}</span></button><a href="#${l}" aria-label="Cómo se hace: ${esc(t)}">Cómo</a></div>`}).join('')}`).join('')}
  <button type="button" class="sub cop" data-ln="1">${ic(I.rep)}<span>Empezar un turno nuevo<small>Borra las marcas de este turno</small></span></button>
  <p class="nota">Es una ayuda para ti y se guarda solo en este teléfono. No reemplaza la hoja del refrigerador, el libro de controlados ni la pauta del carro de paro.</p></div>`;if(re)scrollTo(0,y)}
const pok=(f,v)=>v&&v.length===f.ok.length&&f.ok.every(i=>v.includes(i));
async function practica(){if(!await pTrae('practica'))return;const g=[...new Set(PD.c.map(c=>c.g))];
  V.innerHTML=`<div class="cb"><div class="w"><a class="bk" href="#hoy">${ic(I.iz,2.6)}Inicio</a><div class="cg">${sc('practica',100)}<div><h1>Practicar formularios</h1><p>Casos inventados. Llenas, revisas y ves qué faltó. No envía nada a ningún sistema.</p></div></div></div></div>
  <div class="w">${g.map(x=>`<h2 class="h2">${x}</h2>${PD.c.filter(c=>c.g===x).map(c=>{const r=S().rec['p_'+c.id];return`<a class="lr pc" href="#p-${c.id}"><span class="tk${r>=100?' si':''}">${r>=100?ic(I.ok,3,17):''}</span><span><b>${c.t}</b><small>${r==null?n1(c.f.length,'dato por llenar','datos por llenar'):`Mejor resultado: ${r} %`}</small></span>${ic(I.de)}</a>`}).join('')}`).join('')}
  <p class="nota">La pantalla real puede ordenar los datos de otra forma. Aquí practicas qué va en cada uno. <a href="#c-frm">Repasar el módulo</a></p></div>`}
async function caso(id){if(!await pTrae('p-'+id))return;const c=PD.c.find(x=>x.id===id);if(!c){location.hash='practica';return}
  document.body.classList.add('lee');const s=PS[id]||={v:{},r:0},n=c.f.filter((f,i)=>s.v[i]?.length).length,ok=c.f.filter((f,i)=>pok(f,s.v[i])).length,p=Math.round(100*ok/c.f.length),k=PD.c.indexOf(c),sg=PD.c[k+1];
  V.innerHTML=`<div class="lt"><div class="w"><a class="bk" href="#practica">${ic(I.iz,2.6)}Practicar formularios</a></div><span class="bar"><i style="width:${100*n/c.f.length}%"></i></span></div><div class="w"><p class="mu" style="margin-top:22px">${c.g}, caso ficticio</p><h1 class="ph">${c.t}</h1><p class="ps">${c.h}</p>
  ${s.r?`<div class="tr ${p===100?'ok':'si'}" id="pr"><h3>${p===100?'Todo correcto':`${ok} de ${c.f.length} correctos`}</h3><p>${p===100?'Así sí se puede enviar.':'Lo que está en rojo se corrige abajo, con el motivo.'}</p></div>`:''}
  ${c.f.map((f,i)=>{const v=s.v[i]||[],b=pok(f,v),m=f.ok.length>1||/\(todos\)/.test(f.q);return`<fieldset class="tq pf${s.r?b?' bien':' mal':''}"><legend>${f.q}</legend><div class="${f.o.every(o=>o.length<4)?'fila':f.o.every(o=>o.length<28)&&f.o.length>3?'par':''}">${f.o.map((o,j)=>`<button type="button" data-pf="${i}" data-pv="${j}" data-pm="${m?1:''}" aria-pressed="${v.includes(j)}" ${s.r?'disabled':''} class="${s.r?f.ok.includes(j)?'g':v.includes(j)?'x':'':''}">${o}</button>`).join('')}</div>${s.r?`<p class="pw">${f.w}</p>`:''}</fieldset>`}).join('')}</div>
  <div class="lf"><div class="w tb1"><button type="button" data-pn="1" aria-label="Empezar de nuevo este caso">${ic(I.rep,2.4,24)}</button>${s.r?`<a class="go" href="#${sg?'p-'+sg.id:'practica'}"><span>${sg?'Siguiente caso':'Volver a los casos'}${sg?`<small>${sg.t}</small>`:''}</span>${ic(I.de,3,24)}</a>`:`<button type="button" class="go" data-pr="1"><span>Revisar<small class="nu">${n} de ${c.f.length} llenos</small></span>${ic(I.ok,3,24)}</button>`}</div></div>`}
const enCaso=()=>/^p-(.+)$/.exec(ruta())?.[1];
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-li],[data-ln],[data-pf],[data-pr],[data-pn]');if(!b)return;const d=b.dataset;
  if(d.li){const s=liLee();if(s.v[d.li])delete s.v[d.li];else{if(!Object.keys(s.v).length)s.t=Date.now();s.v[d.li]=new Date().toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hour12:false})}liPon();SON.pop?.();await lista(1);$(`[data-li="${d.li}"]`)?.focus({preventScroll:true})}
  else if(d.ln){LI={t:Date.now(),v:{}};liPon();await lista();scrollTo(0,0);toast('Turno nuevo')}
  else{const id=enCaso();if(!id)return;const s=PS[id],y=scrollY;
    if(d.pf){const i=+d.pf,j=+d.pv,v=s.v[i]||[];s.v[i]=d.pm?v.includes(j)?v.filter(x=>x!==j):[...v,j]:[j];ponP();SON.toca?.();await caso(id);scrollTo(0,y);$(`[data-pf="${i}"][data-pv="${j}"]`)?.focus({preventScroll:true})}
    else if(d.pr){const c=PD.c.find(x=>x.id===id),f=c.f.findIndex((f,i)=>!s.v[i]?.length);if(f>=0){toast('Falta un dato');$$('.pf')[f].scrollIntoView({behavior:'smooth',block:'center'});return}
      s.r=1;ponP();const ok=c.f.filter((f,i)=>pok(f,s.v[i])).length,p=Math.round(100*ok/c.f.length);rec('p_'+id,p);save();if(p===100){SON.fin?.(1);confeti()}else SON.hoja?.();await caso(id);scrollTo({top:0,behavior:'smooth'})}
    else if(d.pn){PS[id]={v:{},r:0};ponP();await caso(id);scrollTo({top:0,behavior:'smooth'})}}});

return{turno,ges,TUR,lista,practica,caso}};
