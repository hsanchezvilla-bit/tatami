'use strict';
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const fm=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s(«])\*([^*\s][^*]*?)\*(?=[\s).,;:»]|$)/g,'$1<i>$2</i>');
const pl=(t)=>String(t).replace(/\*\*?/g,'');
const n1=(n,a,b)=>`${n} ${n===1?a:b}`;
const ic=(d,w=2.2,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={hoy:'<path d="M4 21V6l8-3 8 3v15M9 21v-5h6v5M8.500 9h1M14.500 9h1M8.500 12.500h1M14.500 12.500h1"/>',rep:'<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>',bus:'<circle cx="11" cy="11" r="7"/><path d="M20.500 20.500 16 16"/>',ava:'<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>',iz:'<path d="M15 5l-7 7 7 7"/>',de:'<path d="M9 5l7 7-7 7"/>',ab:'<path d="M6 9l6 6 6-6"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',pre:'<path d="M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 17.500v.1"/><circle cx="12" cy="12" r="9.500"/>',tar:'<rect x="3" y="7" width="14" height="13" rx="2.500"/><path d="M7 4h11a3 3 0 0 1 3 3v9"/>',rel:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9 2h6"/>',avi:'<path d="M12 4l9 16H3zM12 10v4M12 17v.1"/>',inf:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.700v.1"/>',cas:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.500-8 8-8s8 3 8 8"/>',jug:'<path d="M13 2.500 5 13.500h6l-1 8 9-12h-6z"/>',son:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',mud:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>',fue:'<path d="M12.500 2.500c1 4.500 6.500 6.500 6.500 12a7 7 0 0 1-14 0c0-3 1.700-4.500 2.800-6.500.7 1.700 1.500 2.300 2.300 2-.7-3 .4-5.500 2.400-7.500z"/>',cor:'<path d="M12 20.500C5 15.500 3 12 3 8.700A4.700 4.700 0 0 1 12 6.900a4.700 4.700 0 0 1 9 1.800c0 3.300-2 6.800-9 11.800z"/>',par:'<path d="M9.500 14.500l5-5M8 11l-2.500 2.500a4 4 0 0 0 5.500 5.500L13.500 16.500M16 13l2.500-2.500A4 4 0 0 0 13 5l-2.500 2.500"/>',lun:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',lib:'<path d="M12 6.500C9.500 4.500 6.500 4 3 4.500v14c3.500-.5 6.500 0 9 2 2.500-2 5.500-2.500 9-2v-14c-3.500-.5-6.500 0-9 2zM12 6.500v14"/>',est:'<path d="M12 3l2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.7z"/>'};
const ZON=[['sapu','SAPU y urgencia'],['diplomado','Diplomado IAAS'],['anestesia','Diplomado Anestesia y Recuperación'],['critico','Paciente crítico'],['pabellon','Pabellón y procedimientos'],['infantil','Niños y adolescentes'],['salud','Salud pública y prevención'],['gestion','Gestión y trato']];
const NOTAS={car:'Resumen propio de tu curso de Aula SAN (80 horas, terminado en diciembre de 2026). El curso casi no trae lectura del ECG, dosis ni GES: eso se agregó con la guía ACC/AHA 2025 de síndromes coronarios, los algoritmos AHA 2025, los insertos de tenecteplasa, amiodarona y nitroglicerina, y las garantías GES. La lectura del ECG, los perfiles de insuficiencia cardíaca y los PES son conocimiento clínico general. Las 52 preguntas se escribieron para la app. Confirma dosis y diluciones con tu protocolo.',gou:'Resumen propio de tu curso de Aula SAN (60 horas, terminado en diciembre de 2026), con lo que te corrigieron en las dos tareas. Los recuadros «Complemento» lo aterrizan a Chile. Las 39 preguntas se escribieron para la app.',picc:'Viene de tu clase de catéteres de 2026, corregida y actualizada en diciembre con los estándares INS 2024, SHEA 2022, Cochrane 2022 y 2026, la vigilancia y los indicadores del MINSAL y normas de dos hospitales chilenos. De las guías OMS 2024 y 2026 se usaron los resúmenes. Los lúmenes siguen el protocolo del Hospital Claudio Vicuña (2025). Las 42 preguntas se escribieron para la app. Confirma las dosis y diluciones con tu farmacia.',enf:'Armado con la orientación técnica del MINSAL para SAPU, el estándar de categorización, las normas de cadena de frío del MINSAL leídas en su versión original y protocolos de carro de paro y equipos de Chiguayante y Paine, más conocimiento clínico general. Las 28 preguntas se escribieron para la app. Manda el protocolo de tu SAPU.',frm:'Armado con el oficio de mordeduras de mayo de 2026, los formularios oficiales de tuberculosis y GES, los manuales de ESAVI (ISP, 2025) y EPIVIGILA, el manual 2026 del DEIS, y las pantallas de MIDAS de una capacitación de la SEREMI Metropolitana (2018), con la ficha y la glosa de íconos de 2022. Las 25 preguntas se escribieron para la app.',tbc:'Armado con la Norma Técnica de tuberculosis de 2022, el manual de tratamiento del MINSAL de marzo de 2026 y las guías de la OMS de 2025 y 2026. Las 24 preguntas se escribieron para la app.',sapu:'Viene de tus dos presentaciones del MINSAL sobre vacunación antirrábica y antitetánica (agosto de 2025), contrastadas en diciembre de 2026 con la Norma Técnica 169, el oficio de alerta de mayo de 2026 y los folletos del ISP. Las 30 preguntas se escribieron para la app.',rcp:'El curso sigue las guías AHA 2020. Lo que cambió con las guías AHA 2025 está marcado como «Actualización» dentro de las lecciones, sobre todo en obstrucción de vía aérea y compresiones en lactantes. Las preguntas se corrigen con la clave del curso.',traq:'En dos cuestionarios de este curso solo quedó registrada la respuesta correcta, así que varias alternativas incorrectas se escribieron para esta app.',vac:'La plataforma no dejó guardadas las preguntas de las pruebas: las 32 de este módulo se escribieron para la app. El calendario y la normativa están corregidos según lo vigente en diciembre de 2026.',iaas:'Viene del apunte de la Unidad 1 de tu ramo ENF0117. 16 preguntas son del repaso final y 28 se escribieron para la app a partir del mismo apunte.',vig:'Las cinco semanas de tu ramo ENF0137. La 2 y la 3 se armaron con el apunte y la presentación de Blackboard; las otras, con los resúmenes y trabajos que hicimos. Los indicadores de referencia son los de la Circular C37 N.º 02 de 2026 y la lista de notificación es la del DS N.º 7/2019. Las preguntas se escribieron para la app.',bun:'Ramo DIP5977: semana 1 (Método BUNDLE) y semana 2 (norma técnica), con las clases de Blackboard y el BUNDLE pediátrico que entregó tu grupo. La norma redactada por el grupo está solo en la versión de Claude hasta que se entregue. Las preguntas se escribieron para la app.',trato:'Las preguntas son las de las tres pruebas semanales del curso.'};
const NDAN='Es parte de tu Diplomado en Anestesia y Recuperación (AST, 220 horas, 2021-2022), armado con las clases de tu carpeta de Drive. Los recuadros rojos corrigen errores de las clases y los verdes, lo que quedó desactualizado, según lo revisado en diciembre de 2026. La carpeta no traía pruebas: las preguntas se escribieron para la app.';
const NOTAG='Las preguntas son las de los cuestionarios del curso y la clave es la que la plataforma dio por correcta. En lo clínico manda siempre el protocolo de tu centro.';

/* ---------- guardado ---------- */
const KEY='asan-v1',today=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)},nowm=()=>Math.floor(Date.now()/60)/1e3;
const CERO=()=>({r:{},q:{},c:{},p:{},days:{},act:{},xb:{},rec:{},med:{},last:null,lt:0,z:0});
let S={...CERO(),mi:null,lv:0,fs:18,run:null,dev:Math.random().toString(36).slice(2,8)};
const lee=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}};
Object.assign(S,lee()||{});S.p||={};
const FD=['r','q','c','p']; // lecciones, preguntas, tarjetas y clases a medias; el último dato de cada ítem es su hora
/* Tres copias: localStorage al instante, IndexedDB como respaldo y la cuenta de Claude cuando está. Al abrir se juntan. */
let HOY=0,MALA=false,tid=0;
const hora=()=>{HOY=Date.now()};
const keep=()=>{let ok=0;try{localStorage.setItem(KEY,JSON.stringify(S));ok=1}catch(e){}clearTimeout(tid);tid=setTimeout(respalda,ok?900:0);if(ok){hora();MALA=false}else MALA=true};
const abreDB=()=>new Promise((ok,no)=>{try{const q=indexedDB.open('biblioteca',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>ok(q.result);q.onerror=q.onblocked=()=>no(q.error)}catch(e){no(e)}});
let IDB=null;const idb=()=>IDB||=abreDB().then(d=>{d.onclose=()=>{IDB=null};return d}).catch(e=>{IDB=null;throw e});
async function respalda(){clearTimeout(tid);await B0;try{const d=await idb(),t=d.transaction('kv','readwrite');t.objectStore('kv').put(JSON.stringify(S),KEY);t.oncomplete=()=>{hora();MALA=false}}catch(e){}}
const leeIDB=()=>Promise.race([idb().then(d=>new Promise((ok,no)=>{const q=d.transaction('kv').objectStore('kv').get(KEY);q.onsuccess=()=>ok(q.result?JSON.parse(q.result):null);q.onerror=()=>no(0)})),new Promise(k=>setTimeout(()=>k(null),2500))]).catch(()=>null);
const B0=leeIDB();
let DB=null,UID=null,NUBE='local',LISTO=false,DOCS=null;const sucio=new Set(),volando=new Set();let tim=0,fallos=0,tcm=0;
const pide=ms=>{clearTimeout(tim);tim=setTimeout(subir,ms)};
const save=(cid,lento)=>{keep();if(cid)sucio.add(cid);if(!lento)sucio.add('meta');pide(lento?5000:1400);if(ruta()==='avance')estado()};
const parte=(o,cid)=>Object.fromEntries(Object.entries(o||{}).filter(([k])=>k.startsWith(cid+':')).map(([k,v])=>[k.slice(cid.length+1),v]));
const metaDe=o=>({_id:'meta',days:o.days||{},act:o.act||{},xb:o.xb||{},rec:o.rec||{},med:o.med||{},last:o.last||null,lt:o.lt||0,z:o.z||0}),trozo=(o,id)=>id==='meta'?metaDe(o):{_id:id,...Object.fromEntries(FD.map(f=>[f,parte(o[f],id)]))};
const cursos=o=>[...new Set(FD.flatMap(f=>Object.keys(o[f]||{})).map(k=>k.split(':')[0]))];
const junta=o=>{if(!o)return false;let ch=unir('meta',metaDe(o));for(const id of cursos(o))ch=unir(id,trozo(o,id))||ch;return ch};
async function subir(){
  clearTimeout(tim);if(!DB||!LISTO||!sucio.size)return;let mal=0;
  await Promise.all([...sucio].map(async id=>{
    if(volando.has(id))return;sucio.delete(id);volando.add(id);
    try{await DB.doc(`data/users/${UID}/${id}`).set(JSON.parse(JSON.stringify(trozo(S,id))))}catch(e){sucio.add(id);mal=1}
    volando.delete(id)}));
  if(mal){NUBE='error';pide(Math.min(12e4,4e3*2**fallos++))}else{NUBE='nube';fallos=0;if(sucio.size)pide(1500);else hora()}
  if(ruta()==='avance')estado()}
const gana=(k,v,w)=>w===undefined||(k==='par'?v<w:v>w),mejor=(k,v)=>gana(k,v,S.rec[k]);
function unir(id,d){ // gana el dato más reciente de cada ítem
  let ch=false;
  if(id==='meta'){
    if((d.z||0)>(S.z||0)){S.z=d.z;for(const f of FD)for(const k in S[f]){const v=S[f][k];if(v[v.length-1]<=S.z)delete S[f][k]}S.days={};S.act={};S.xb={};S.rec={};S.med={};S.mi=null;S.lv=0;S.last=null;S.run=null;ch=true}
    if((d.z||0)<(S.z||0))return ch;
    for(const[k,v]of Object.entries(d.days||{})){const o=S.days[k]=({...S.days[k]});for(const[a,b]of Object.entries(v))if((o[a]||0)<b){o[a]=b;ch=true}S.days[k]=o}
    for(const[k,v]of Object.entries(d.act||{}))if(!S.act[k]||S.act[k][1]<v[1]){S.act[k]=[...v];ch=true}
    for(const[k,v]of Object.entries(d.xb||{}))if((S.xb[k]||0)<v){S.xb[k]=v;ch=true}
    for(const[k,v]of Object.entries(d.med||{}))if(!S.med[k]){S.med[k]=v;ch=true}
    for(const[k,v]of Object.entries(d.rec||{}))if(mejor(k,v)){S.rec[k]=v;ch=true}
    if(d.last&&(d.lt||0)>S.lt){S.last=[...d.last];S.lt=d.lt;ch=true}
    return ch}
  for(const f of FD)for(const[k,v]of Object.entries(d[f]||{})){const kk=id+':'+k,o=S[f][kk],t=v[v.length-1];if(t>(S.z||0)&&(!o||o[o.length-1]<t)){S[f][kk]=[...v];ch=true}}
  return ch}
function falta(id,d){ // ¿hay algo en este equipo que la cuenta todavía no tiene?
  d||={};
  if(id!=='meta')return FD.some(f=>Object.entries(parte(S[f],id)).some(([k,v])=>{const w=d[f]?.[k];return!w||w[w.length-1]<v[v.length-1]}));
  if((S.z||0)!==(d.z||0))return(S.z||0)>(d.z||0);
  return Object.entries(S.days).some(([k,v])=>Object.entries(v).some(([a,b])=>b>(d.days?.[k]?.[a]||0)))||Object.entries(S.act).some(([k,v])=>!d.act?.[k]||d.act[k][1]<v[1])||Object.entries(S.xb).some(([k,v])=>v>(d.xb?.[k]||0))||Object.keys(S.med).some(k=>!d.med?.[k])||Object.entries(S.rec).some(([k,v])=>gana(k,v,d.rec?.[k]))}
const compara=()=>{if(!LISTO||!DOCS)return;let n=0;for(const id of['meta',...cursos(S)])if(!sucio.has(id)&&!volando.has(id)&&falta(id,DOCS[id])){sucio.add(id);n=1}if(n||sucio.size)subir()};
let suelta0=null,reint=0;
function escucha(){try{suelta0?.()}catch(e){}suelta0=DB.collection('data/users/'+UID).onSnapshot(s=>{
    let ch=false;const x=Object.fromEntries(s.docs.map(d=>[d.data()?._id||d.id,d.data()]).filter(e=>e[1]));if(x.meta)ch=unir('meta',x.meta);for(const id in x)if(id!=='meta')ch=unir(id,x[id])||ch;
    if(!s.metadata?.fromCache){DOCS=x;reint=0;const p=!LISTO;LISTO=true;NUBE=fallos?'error':'nube';clearTimeout(tcm);tcm=setTimeout(compara,p?0:4000);if(p&&!HOY)hora()}
    if(ch){keep();refresca()}else if(ruta()==='avance')estado();
  },()=>{NUBE='error';estado();setTimeout(escucha,Math.min(12e4,3e3*2**reint++))})}
async function nube(){
  try{
    if(!window.claude?.use)return;
    const[db,us]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!us)return;
    UID=await us.id();if(!UID)return;DB=db;escucha();
  }catch(e){}
}
/* nada queda a medias: al salir o cambiar de app se guarda altiro; al volver se revisa si otro equipo o pestaña avanzó */
const refresca=()=>{silen();if($('#rn').hidden&&!/^#(l-|g-|s-|p-|buscar)/.test(location.hash))pinta(true)};
const cierraTodo=()=>{junta(lee());keep();respalda();subir()};
addEventListener('pagehide',cierraTodo);addEventListener('online',()=>{fallos=0;subir()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)return cierraTodo();if(junta(lee()))refresca();fallos=0;compara()});
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{if(junta(JSON.parse(e.newValue)))refresca()}catch(x){}});

/* ---------- datos ---------- */
let IDX=[];const D={},cargas={};
const cur=id=>IDX.find(x=>x.id===id);
function carga(id){return D[id]?Promise.resolve(D[id]):cargas[id]??=fetch(`data/${id}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
  d.L=[];d.lm={};d.qm={};d.cm={};
  for(const s of d.s)for(const l of s.l){l.s=s;l.c=id;d.lm[l.id]=l;if(!s.info)d.L.push(l)}
  for(const q of d.q)d.qm[q.id]=q;for(const c of d.c)d.cm[c.id]=c;return D[id]=d}).catch(e=>{delete cargas[id];throw e})}
const INT=[0,1,3,7,16,35];
/* Avance de un curso: 90 % son las lecciones y 10 % el jefe final. Las preguntas acertadas se muestran aparte y no lo bajan. */
const cuenta=()=>{const o={},h=today();for(const x of IDX){x.sl||=new Set(x.L.split(' '));x.sq||=new Set(x.Q.split(' '));o[x.id]={r:0,a:0,m:0,mal:0,due:0,x}}
  const de=(f,g)=>{for(const[k,v]of Object.entries(S[f])){const i=k.indexOf(':'),c=o[k.slice(0,i)];if(c)g(c,k.slice(i+1),v,k)}};
  de('r',(c,k,v)=>{if(v[0]&&c.x.sl.has(k))c.r++});
  de('p',(c,k,v,kk)=>{if(v[0]>0&&v[1]&&c.x.sl.has(k)&&!S.r[kk]?.[0])c.m+=Math.min(.9,v[0]/v[1])});
  de('q',(c,k,v)=>{if(!c.x.sq.has(k))return;if(v[2]>0)c.a++;if(v[3]>0&&v[0]<2)c.mal++;else if(v[1]<=h)c.due++});
  de('c',(c,k,v,kk)=>{const d=D[c.x.id];if(v[1]<=h&&(!d||d.cm[k]))c.due++});
  for(const x of IDX){const c=o[x.id];c.j=S.rec['j_'+x.id]?1:0;c.z=90*(c.r+c.m)/x.nl+10*c.j;c.p=pct(c.z,c.r>=x.nl&&c.j)}
  return o};
const pct=(z,fin)=>fin?100:z>0?Math.max(1,Math.min(99,Math.floor(z+1e-6))):0;
const total=c=>{const t={r:0,nl:0,a:0,nq:0,j:0,z:0,ok:0};for(const x of IDX){const y=c[x.id];t.r+=y.r;t.nl+=x.nl;t.a+=y.a;t.nq+=x.nq;t.j+=y.j;t.z+=y.r+y.m;t.ok+=y.p>=100}t.p=pct(90*t.z/t.nl+10*t.j/IDX.length,t.ok===IDX.length);return t};
function anota(k,cid,id,ok){
  const kk=cid+':'+id,h=today();
  if(k==='q'){const v=S.q[kk]||[-1,0,0,0,0];let b=v[0];b=ok?(b<0?2:Math.min(b+1,5)):0;S.q[kk]=[b,h+INT[b],v[2]+(ok?1:0),v[3]+(ok?0:1),nowm()]}
  else{const v=S.c[kk]||[-1,0,0];let b=ok?(v[0]<0?2:Math.min(v[0]+1,5)):0;S.c[kk]=[b,h+INT[b],nowm()]}
  if(k==='q'){mis('q',1);if(ok)mis('ok',1)}else mis('c',1);
  dia();if(!S.act[cid])S.act[cid]=[1,nowm()];save(cid)}
const dia=()=>{const f=fecha(),o=S.days[f]=S.days[f]||{};o[S.dev]=(o[S.dev]||0)+1;if(new Date().getHours()<6)rec('noche',1)};
const fecha=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const sumd=f=>Object.values(S.days[f]||{}).reduce((a,b)=>a+b,0);
const mez=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- juego: puntos, niveles, rachas, medallas y misiones ---------- */
const META=20;
const rec=(k,v)=>mejor(k,v)?(S.rec[k]=v,true):false;
const xp=()=>{let n=0;for(const v of Object.values(S.q))n+=v[2]*10+v[3]*2;n+=Object.keys(S.c).length*4;for(const v of Object.values(S.r))if(v[0])n+=15;for(const v of Object.values(S.xb))n+=v;return n};
const mas=n=>{S.xb[S.dev]=(S.xb[S.dev]||0)+n};
const NIV=['Primer día','Estudiante','Ayudante','Interno','Recién titulado','Enfermero de turno','Clínico','Referente','Coordinador','Jefe de servicio','Especialista','Experto','Mentor','Maestro'];
const umb=l=>50*l*(l-1);
const nivel=(x=xp())=>{let l=1;while(umb(l+1)<=x)l++;return{l,x,t:l>=20?'Leyenda':NIV[Math.min(l,NIV.length)-1],p:Math.round(100*(x-umb(l))/(umb(l+1)-umb(l))),f:umb(l+1)-x}};
const racha=()=>{const d=new Date();let n=0;if(!sumd(fecha(d)))d.setDate(d.getDate()-1);while(sumd(fecha(d))&&n<999){n++;d.setDate(d.getDate()-1)}return n};
const MED=[
['luz','Primera luz','Lee tu primera lección','lib',o=>o.le>=1],
['pulso','Buen pulso','25 respuestas correctas','ok',o=>o.ok>=25],
['cien','Cien aciertos','100 respuestas correctas','est',o=>o.ok>=100],
['quin','Mano firme','500 respuestas correctas','est',o=>o.ok>=500],
['r3','Tres seguidos','Estudia 3 días seguidos','fue',o=>o.ra>=3],
['r7','Semana completa','Estudia 7 días seguidos','fue',o=>o.ra>=7],
['r30','Un mes encendido','Estudia 30 días seguidos','fue',o=>o.ra>=30],
['cb','Imparable','Acierta 10 seguidas','jug',()=>(S.rec.cb||0)>=10],
['noche','Turno de noche','Estudia entre las 0 y las 6','lun',()=>S.rec.noche],
['err','Lección aprendida','Corrige 10 preguntas falladas','rep',o=>o.cor>=10],
['reloj','Contra el tiempo','15 aciertos en Contrarreloj','rel',()=>(S.rec.reloj||0)>=15],
['vidas','Corazón fuerte','20 aciertos en Tres vidas','cor',()=>(S.rec.vidas||0)>=20],
['par0','Pares perfectos','Termina Parejas sin errores','par',()=>S.rec.par0],
['siete','Un siete','Nota 7,0 en un simulacro','est',()=>(S.rec.sim||0)>=70],
['vent','Ventana encendida','Completa un curso','hoy',o=>IDX.some(x=>o.c[x.id].p>=100)],
['dipl','Diplomado al día','Lee todo el Diplomado IAAS','lib',o=>{const xs=IDX.filter(x=>x.z==='diplomado');return xs.length&&xs.every(x=>o.c[x.id].r>=x.nl)}],
['dane','Buen despertar','Lee todo el Diplomado de Anestesia','lun',o=>{const xs=IDX.filter(x=>x.z==='anestesia');return xs.length&&xs.every(x=>o.c[x.id].r>=x.nl)}],
['sapu','Listo para el turno','Lee todo el piso SAPU','cor',o=>{const xs=IDX.filter(x=>x.z==='sapu');return xs.length&&xs.every(x=>o.c[x.id].r>=x.nl)}],
['papel','Papeles al día','Un 100 % en cada tipo de formulario','tar',()=>['mid','ban','sad','tbc','ges','esa','ref','exc'].every(t=>Object.keys(S.rec).some(k=>k.startsWith('s_'+t)&&S.rec[k]>=100))],
['gua','En guardia','Atiende 5 pacientes en la guardia','cor',()=>Object.keys(S.rec).filter(k=>k.startsWith('g_')).length>=5],
['gua3','Turno impecable','3 estrellas con todos los pacientes','est',()=>GUADAT.every(c=>(S.rec['g_'+c.id]||0)>=90)],
['jefe','Cazador de jefes','Vence a 5 jefes finales','jug',()=>Object.keys(S.rec).filter(k=>k.startsWith('j_')).length>=5],
['alb','Coleccionista','Consigue 25 láminas','tar',()=>VIVA.ks.filter(k=>S.rec['l_'+k]).length>=25],
['piso','Piso completo','Enciende todas las ventanas de un piso','hoy',o=>ZON.some(([z])=>{const xs=IDX.filter(x=>x.z===z);return xs.length&&xs.every(x=>o.c[x.id].p>=100)})],
['hosp','Hospital iluminado','Completa todos los cursos','est',o=>IDX.length&&IDX.every(x=>o.c[x.id].p>=100)]];
const datos=()=>{const q=Object.values(S.q);return{c:cuenta(),ok:q.reduce((a,v)=>a+v[2],0),cor:q.filter(v=>v[3]>0&&v[0]>=2).length,le:Object.values(S.r).filter(v=>v[0]).length,ra:racha()}};
// misiones: tres por día, las mismas en todos tus equipos
const MIS=[['lec','Lee 2 lecciones',2],['q','Responde 15 preguntas',15],['cb','Acierta 5 seguidas',5],['c','Da vuelta 10 tarjetas',10],['reloj','Juega una Contrarreloj',1],['vidas','Juega Tres vidas',1],['par','Juega Parejas',1],['sim','Termina un simulacro',1],['ok','Consigue 12 aciertos',12],['gua','Atiende un paciente en la guardia',1],['jefe','Vence a un jefe final',1]];
const hoyMis=()=>{const d=today(),n=MIS.length;return[0,1,2].map(i=>MIS[(d*2+i*(d%2?2:4))%n])};
const mi=()=>S.mi&&S.mi.d===today()?S.mi:(S.mi={d:today(),n:{},h:[]});
function mis(k,v,tope){const m=mi();m.n[k]=tope?Math.max(m.n[k]||0,v):(m.n[k]||0)+v;for(const[id,t,q]of hoyMis())if((m.n[id]||0)>=q&&!m.h.includes(id)){m.h.push(id);mas(25);avisa('ok','Misión cumplida',`${t}. Ganas 25 puntos`,'medalla')}}
const cola=[];let mostr=0;
const avisa=(i,t,x,s,cf)=>{cola.push([i,t,x,s,cf]);setTimeout(suelta,60)};
const ocup=()=>R&&!RN.hidden&&!R.fin&&(R.nota||R.g==='reloj'||R.g==='par');
function suelta(){if(mostr||!cola.length||ocup())return;const[i,t,x,s,cf]=cola.shift();mostr=1;$('.av')?.remove();const d=document.createElement('div');d.className='av';d.setAttribute('role','status');d.innerHTML=`<span class="${i==='flo'?'':'mi'}">${i==='flo'?FLO('wow',52):ic(I[i],2.2,26)}</span><span><b>${esc(t)}</b>${esc(x)}</span>`;document.body.append(d);SON[s||'medalla']?.();if(cf)confeti(90);setTimeout(()=>{d.classList.add('va');setTimeout(()=>{d.remove();mostr=0;suelta()},240)},2700)}
let cop={};
const silen=()=>{if(!IDX.length)return;const o=datos();for(const m of MED)if(!S.med[m[0]]&&m[4](o))S.med[m[0]]=nowm();S.lv=nivel().l;cop=Object.fromEntries(IDX.map(x=>[x.id,o.c[x.id].p]))}; // sin celebrar: datos que ya existían
function premio(){if(!IDX.length)return;const o=datos(),nv=MED.filter(m=>!S.med[m[0]]&&m[4](o));for(const m of nv)S.med[m[0]]=nowm();
  if(nv.length>2)avisa('est',`Ya tienes ${nv.length} medallas`,'Están en Avance','medalla');else for(const m of nv)avisa(m[3],m[1],m[2],'medalla',m[0]==='vent'||m[0]==='piso'||m[0]==='hosp');
  for(const x of IDX){const p=o.c[x.id].p;if(cop[x.id]!==undefined&&cop[x.id]<100&&p>=100)avisa('hoy',`${x.c} al 100 %`,'Esa ventana queda encendida','luz',1);cop[x.id]=p}
  const l=nivel();if(!S.lv)S.lv=l.l;else if(l.l>S.lv){S.lv=l.l;avisa('flo',`Nivel ${l.l}`,l.t,'nivel',1)}
  const h=sumd(fecha()),f='m'+today();if(h>=META&&!mi().h.includes(f)){mi().h.push(f);mas(30);avisa('fue','Meta del día lista',`${META} respuestas. Ganas 30 puntos`,'racha')}
  if(nv.length||cola.length)save();else keep()}

/* ---------- piezas ---------- */
const osc=p=>(p>=100?0:.6-.0056*p).toFixed(2);
const sc=(id,p)=>`<span class="sc" style="--os:${osc(p)}">${ESC[id]||ESC.otro}</span>`;
const DES=(c,x)=>`<p class="des nu">${c.p>=100?'<span><b>Curso completado</b></span>':''}<span><b>${c.r}</b> de ${x.nl} lecciones</span><span>${c.j?'<b>Jefe vencido</b>':'Falta el jefe final'}</span></p>`;
const bar=p=>`<span class="bar"><i style="width:${p}%"></i></span>`;
let ts=0;const toast=t=>{$('.ts')?.remove();const d=document.createElement('div');d.className='ts';d.setAttribute('role','status');d.textContent=t;document.body.append(d);clearTimeout(ts);ts=setTimeout(()=>d.remove(),2600)};
const BX={'>':['k3','inf'],'!':['k1','avi'],'@':['','cas'],'+':['k4','ok'],'x':['k2','x'],'%':['','tar']};
function bloque(b){const[k,x]=b;
  if(k==='p')return`<p>${fm(x)}</p>`;if(k==='lead')return`<p class="ld">${fm(x)}</p>`;if(k==='h3')return`<h2>${fm(x)}</h2>`;if(k==='h4')return`<h3>${fm(x)}</h3>`;
  if(k==='ul'||k==='ol')return`<${k}>${x.map(i=>`<li>${fm(i)}</li>`).join('')}</${k}>`;
  if(k==='dl')return`<dl>${x.map(([a,c])=>`<div><dt>${fm(a)}</dt><dd>${fm(c)}</dd></div>`).join('')}</dl>`;
  if(k==='q')return`<p class="qt">${fm(x)}</p>`;
  if(k==='t'){const[h,...f]=x,st=h.length>2||f.some(r=>r.some(c=>c.length>150));if(!f.length)return'';const vac=h.slice(1).every(c=>!c);
    if(vac)return`<div class="tw"><table><tbody>${f.map(r=>`<tr>${r.map(c=>`<td>${fm(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return`<div class="tw${st?' st':''}"><table><thead><tr>${h.map(c=>`<th>${fm(c)}</th>`).join('')}</tr></thead><tbody>${f.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${esc(pl(h[i]))}">${fm(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
  if(k==='b'){const[cl,i]=BX[x]||BX['>'];return`<div class="bx ${cl}"><b>${ic(I[i],2.2,21)}<span>${fm(b[2])}</span></b>${b[3].map(bloque).join('')}</div>`}
  return''}

/* ---------- vistas ---------- */
const V=$('#v');let vista='';
const ruta=()=>{const h=location.hash.slice(1);return h||'hoy'};
const ir=h=>{if(location.hash==='#'+h)pinta();else location.hash=h};
function pest(r){const c=cuenta(),n=Object.values(c).reduce((a,b)=>a+b.mal,0);
  $('.tabs').innerHTML=[['hoy','Hoy'],['repaso','Repaso'],['jugar','Jugar'],['buscar','Buscar'],['avance','Avance']].map(([k,t])=>`<a href="#${k}" class="${r===k||(k==='hoy'&&/^c-/.test(r))||(k==='jugar'&&/^(guardia|album)$/.test(r))?'on':''}" ${r===k?'aria-current="page"':''}>${ic({hoy:I.hoy,repaso:I.rep,jugar:I.jug,buscar:I.bus,avance:I.ava}[k])}${t}${k==='repaso'&&n?`<i aria-label="${n} por corregir">${n>99?'99+':n}</i>`:''}</a>`).join('')}
const CIELO=`<svg class="far" viewBox="0 0 800 560" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><circle cx="655" cy="96" r="44" fill="light-dark(#fff3d0,#f4ecd2)"/><circle cx="672" cy="84" r="39" fill="light-dark(transparent,#0a222b)"/><g fill="light-dark(transparent,#fff)"><circle cx="90" cy="60" r="2"/><circle cx="210" cy="110" r="1.600"/><circle cx="330" cy="46" r="2.200"/><circle cx="470" cy="90" r="1.600"/><circle cx="560" cy="38" r="2"/><circle cx="740" cy="190" r="1.800"/><circle cx="150" cy="190" r="1.600"/><circle cx="420" cy="170" r="1.800"/></g><path d="M0 330l90-90 60 46 88-120 74 96 56-44 92 110 80-140 90 130 70-56 100 88v210H0z" fill="var(--m1)"/><path d="M238 166l74 96-22 4-26-34-20 22-18-26-26 22zM540 188l52 75-24 2-20-30-16 24-22-18z" fill="light-dark(#fff6ea,#31606c)"/><path d="M0 420l120-84 90 60 110-90 120 100 100-70 130 84 130-74v214H0z" fill="var(--m2)"/></svg>`;
const TECHO=`<svg class="roof" viewBox="0 0 400 74" aria-hidden="true"><path d="M40 74V40h84v34z" fill="var(--bld2)"/><path d="M52 50h12v12H52zM74 50h12v12H74zM96 50h12v12H96z" fill="var(--sun)" opacity=".85"/><path d="M82 40V8" stroke="#0c2b33" stroke-width="4"/><circle cx="82" cy="8" r="6" fill="#ff5a3c"/><rect x="246" y="46" width="112" height="28" rx="4" fill="#0c2b33"/><rect x="288" y="8" width="36" height="36" rx="8" fill="#fff"/><path d="M306 15v22M295 26h22" stroke="#e24a26" stroke-width="8"/><path d="M306 44v6" stroke="#0c2b33" stroke-width="5"/><rect x="0" y="66" width="400" height="8" fill="var(--bld2)"/></svg>`;
// pantalla completa: tapa los bordes del navegador donde el equipo lo permite (iPad y computador)
const FSO=()=>document.fullscreenElement||document.webkitFullscreenElement,FSP=()=>!window.SOLO&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),fsIc=()=>ic(FSO()?'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>':'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',2.4,22);
const FSB=()=>FSP()?`<button class="fsb" data-fsc aria-label="${FSO()?'Salir de pantalla completa':'Pantalla completa'}">${fsIc()}</button>`:'';
async function fsc(){try{if(FSO())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{const e=document.documentElement;await(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}}catch(e){toast('Este equipo no dejó abrir la pantalla completa')}}
for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{$$('[data-fsc]').forEach(b=>{const s=b.querySelector('svg');if(s)s.outerHTML=fsIc();const t=FSO()?'Salir de pantalla completa':'Pantalla completa';b.classList.contains('sw')?b.setAttribute('aria-checked',!!FSO()):b.setAttribute('aria-label',t)})});
document.addEventListener('click',e=>{if(e.target.closest('[data-fsc]'))fsc()});
const SUELO=`<svg class="gnd" viewBox="0 0 400 78" aria-hidden="true"><rect x="0" y="50" width="400" height="28" fill="var(--gr)"/><rect x="150" y="6" width="100" height="44" rx="4" fill="#0c2b33"/><rect x="156" y="12" width="41" height="38" fill="#ffe7a8"/><rect x="203" y="12" width="41" height="38" fill="#ffe7a8"/><path d="M142 6h116l-10-6H152z" fill="#e24a26"/><circle cx="60" cy="40" r="17" fill="#4f9a74"/><circle cx="84" cy="44" r="12" fill="#3f8562"/><circle cx="322" cy="42" r="15" fill="#4f9a74"/><circle cx="343" cy="45" r="11" fill="#3f8562"/><path d="M165 78l14-28h42l14 28z" fill="light-dark(#f3dfc2,#2c4a50)"/></svg>`;
const CORO='<svg class="coro" viewBox="0 0 60 44" role="img" aria-label="Jefe vencido"><path d="M8 38L3 11l14 11L30 3l13 19 14-11-5 27q-22 7-44 0z" fill="#ffc53d" stroke="#0c2b33" stroke-width="3.500" stroke-linejoin="round"/><circle cx="30" cy="27" r="4.500" fill="#e24a26"/></svg>';
const UTIL=[['lista','Mi turno','Lista con hora'],['sim','Simulador','Llenar formularios'],['turno','Calculadora de turno','Rabia y tétanos'],['ges','GES y red','Por nivel y centros']].map(([k,t,x])=>`<a class="rm b ut" href="#${k}">${sc(k,100)}<span class="nm"><b>${t}</b><span class="ln">${x}</span></span></a>`).join('');
const NUBES='<svg class="nb" style="top:150px;width:130px" viewBox="0 0 130 44" aria-hidden="true"><g fill="light-dark(#fff,#1f4b58)"><ellipse cx="44" cy="28" rx="40" ry="14"/><ellipse cx="66" cy="18" rx="26" ry="17"/><ellipse cx="92" cy="28" rx="32" ry="13"/></g></svg><svg class="nb" style="top:290px;width:92px;animation-duration:86s;animation-delay:-38s" viewBox="0 0 130 44" aria-hidden="true"><g fill="light-dark(#fff,#1f4b58)"><ellipse cx="44" cy="28" rx="40" ry="14"/><ellipse cx="66" cy="18" rx="26" ry="17"/><ellipse cx="92" cy="28" rx="32" ry="13"/></g></svg>';
const AMB='<svg viewBox="66 60 186 118" aria-hidden="true"><path d="M72 156V86q0-8 8-8h104v78zM184 98h36l24 28v30h-60z" fill="#fff"/><path d="M192 106h24l16 20h-40z" fill="#bfe6ea"/><rect x="72" y="126" width="172" height="9" fill="#ff7d5a"/><path d="M107 104h22M118 93v22" stroke="#ff7d5a" stroke-width="8" stroke-linecap="round"/><rect class="a-par" style="--d:.5s" x="116" y="66" width="28" height="13" rx="4" fill="#6bd0ff"/><rect class="a-par" style="--d:.5s;--r:-.25s" x="144" y="66" width="14" height="13" rx="4" fill="#e24a26"/><g fill="#0c2b33"><circle cx="108" cy="158" r="17"/><circle cx="212" cy="158" r="17"/></g><g fill="#8fa9ae"><circle cx="108" cy="158" r="7"/><circle cx="212" cy="158" r="7"/></g></svg>';
function hoy(){
  const c=cuenta(),on=IDX.filter(x=>c[x.id].p>0).length,due=IDX.reduce((a,x)=>a+c[x.id].due+c[x.id].mal,0),h=sumd(fecha()),ra=racha(),nv=nivel();
  const act=IDX.filter(x=>S.act[x.id]?.[0]),run=S.run&&S.run.i<S.run.it.length;
  const go=run?['seguir','Seguir donde quedaste',`${S.run.t}, vas en la ${S.run.i+1} de ${S.run.it.length}`]:act.length?['mix','Repaso de hoy',due?`12 ítems, ${n1(Math.min(12,due),'toca repasar','tocan repasar')}`:'12 ítems de tus cursos en estudio']:['azar','Probar 10 preguntas','Al azar, de todos los cursos'];
  let sig='';if(S.last&&cur(S.last[0])){const x=cur(S.last[0]);sig=`<a class="sub b" href="#c-${x.id}"><span>${esc(x.c)}<small>Lo último que abriste, ${c[x.id].p} % listo</small></span>${ic(I.de)}</a>`}
  V.innerHTML=`<div class="sky">${CIELO}<div class="w"><div class="top"><span class="mk">${LOGO(42)}<span>Biblioteca<br>de Enfermería</span></span><span class="tp2"><button class="fsb mub${SON.on()&&SON.hayMus()?'':' no'}" data-mus aria-label="${SON.on()&&SON.hayMus()?'Quitar la música':'Poner música'}">${ic('<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',2.4,22)}</button>${FSB()}<a class="ch nu b" href="#avance" aria-label="${n1(ra,'día seguido','días seguidos')}, nivel ${nv.l}"><span class="${h?'':'ap'}">${ic(I.fue,2.2,20)}${ra}</span><span>Nivel ${nv.l}</span></a></span></div>
  <div class="hero"><div><h1>${on?(on===IDX.length?'Todo el hospital con luz':`${on} de ${IDX.length} ventanas con luz`):'Tu hospital está a oscuras'}</h1>${on?`<div class="gm nu"><span>${h>=META?'Meta lista':'Meta de hoy'}</span>${bar(Math.min(100,100*h/META))}<span>${h>=META?`${h} hoy`:`${h} de ${META}`}</span></div>`:'<p>Cada ventana es un curso. Se enciende a medida que ves sus lecciones, y el jefe final la completa.</p>'}</div><button class="fb0" data-flo aria-label="Flo, la llama de la biblioteca">${FLO(h>=META?'feliz':h?'normal':'dormida',96)}</button></div>
  <div class="hy2"><button class="go" data-run="${go[0]}"><span>${go[1]}<small>${esc(go[2])}</small></span>${ic(I.de,3,26)}</button>${sig}</div>
  ${NUBES}<a class="gho1 b" href="#guardia"><span class="gam">${AMB}</span><span><b>Guardia simulada</b><small>Llega un paciente. Tú decides qué hacer</small></span>${ic(I.de,3,24)}</a>${TECHO}<div class="bld">${ZON.map(([z,t])=>{const xs=IDX.filter(x=>x.z===z),ut=z==='sapu'?UTIL:'';return xs.length?`<section class="fl"><h2>${t}</h2><div class="rms${ut?(xs.length%2?' tres':''):xs.length<=2?' dos':xs.length%2?' tres':''}">${ut}${xs.map(x=>`<a class="rm b${c[x.id].p>=100?' on':''}" href="#c-${x.id}">${sc(x.id,c[x.id].p)}${S.rec['j_'+x.id]?CORO:''}<span class="nm"><b>${esc(x.c)}</b><span class="ln nu">${bar(c[x.id].p)}${c[x.id].p} %</span></span></a>`).join('')}</div></section>`:''}).join('')}</div><div class="cal">${SUELO}<button class="amb" data-amb aria-label="Tocar la sirena">${AMB}</button></div></div></div>`}
async function curso(id){const x=cur(id);if(!x)return ir('hoy');const d=await trae([id]);if(!d||ruta()!=='c-'+id)return;
  S.last=[id];S.lt=nowm();save();
  const c=cuenta()[id],Dd=D[id],leidas=l=>S.r[id+':'+l.id]?.[0],sigL=Dd.L.filter(l=>l.kind==='l').find(l=>!leidas(l)),tar=Object.keys(S.c).filter(k=>k.startsWith(id+':')).length;
  const abre=sigL?Dd.s.indexOf(sigL.s):-1,a=!!S.act[id]?.[0];
  const med=l=>{const p=S.p[id+':'+l.id];return!leidas(l)&&p?.[0]>0?`<small class="nu">Vas en la pantalla ${p[0]+1} de ${p[1]}</small>`:''};
  const les=(s)=>s.l.map(l=>`<a class="lr" href="#l-${id}-${l.id}"><span class="tk${leidas(l)?' si':''}">${ic(I.ok,3,17)}</span><span>${esc(l.t)}${l.kind==='t'?'<small>Tarea o caso resuelto</small>':med(l)}</span></a>`).join('');
  V.innerHTML=`<div class="cb"><div class="w"><a class="bk" href="#hoy">${ic(I.iz,2.6)}Cursos</a><div class="cg">${sc(id,c.p)}<div><h1>${esc(x.t)}</h1><div class="pr nu">${bar(c.p)}${c.p} %</div>${DES(c,x)}</div></div></div></div>
  <div class="w">${sigL?`<a class="go b" href="#l-${id}-${sigL.id}"><span>${c.r?'Seguir con la clase':'Empezar la primera clase'}<small>${esc(sigL.t)}</small></span>${ic(I.de,3,26)}</a>`:!c.j?`<button class="go" data-run="jefe" data-c="${id}"><span>Vence al jefe final<small>Ya viste todas las clases. Es lo que falta para el 100 %</small></span>${ic(I.de,3,26)}</button>`:`<button class="go" data-run="sim" data-c="${id}"><span>Dar un simulacro<small>Curso completo</small></span>${ic(I.de,3,26)}</button>`}
  <div class="ac"><button data-run="q" data-c="${id}">${ic(I.pre)}<span>Preguntas<small style="display:block" class="nu">${c.a?`${c.a} de ${x.nq} acertadas`:`${x.nq} en total`}</small></span></button><button data-run="c" data-c="${id}">${ic(I.tar)}<span>Tarjetas<small style="display:block">${tar?`${tar} vistas`:`${x.nc} para memorizar`}</small></span></button><button data-run="sim" data-c="${id}">${ic(I.rel)}<span>Simulacro<small style="display:block">Nota al final</small></span></button></div>
  <button class="sub ju" data-jug="${id}">${ic(I.jug,2.4,24)}<span>Jugar con este curso<small>Contrarreloj, Tres vidas o Parejas</small></span>${ic(I.de)}</button>
  <button class="jfc" data-run="jefe" data-c="${id}"><span class="jfi">${JEFE(id,c.j?.3:1)}</span><span><small>${c.j?'Jefe vencido':'Jefe final'}</small><b>${JEFES[id].n}</b><small>${c.j?JEFES[id].d:JEFES[id].x}</small></span>${S.rec['j_'+id]?CORO:ic(I.de,3)}</button>
  ${c.mal?`<button class="sub" style="background:var(--badBg)" data-run="err" data-c="${id}"><span>${n1(c.mal,'pregunta por corregir','preguntas por corregir')}<small>Salen de aquí al acertarlas dos veces</small></span>${ic(I.de)}</button>`:''}
  <button class="sw" role="switch" aria-checked="${a}" data-act="${id}"><span>En mi repaso diario<small>El botón de la portada mezcla los cursos que tengas activos</small></span><i></i></button>
  <h2 class="h2">Contenido</h2>${Dd.s.map((s,i)=>{if(s.info||!s.l.length&&!Dd.q.some(q=>q.s===i))return'';const ls=s.l.filter(l=>l.kind==='l'),n=ls.filter(leidas).length,qs=Dd.q.filter(q=>q.s===i).length;return`<details class="se" ${i===abre?'open':''}><summary>${esc(s.n?s.n+'. ':'')}${esc(s.t)}<span class="nu">${n} de ${ls.length}</span>${ic(I.ab,2.4,20)}</summary><div class="in">${les(s)}${qs?`<button class="lr" data-run="sec" data-c="${id}" data-s="${i}"><span class="tk q">${ic(I.pre,2.4,17)}</span><span><b>Responder las preguntas de esta sección</b><small>${n1(qs,'pregunta','preguntas')}</small></span></button>`:''}</div></details>`}).join('')}
  ${Dd.s.filter(s=>s.info&&s.l.length).map(s=>`<details class="se"><summary>Sobre el curso<span></span>${ic(I.ab,2.4,20)}</summary><div class="in">${les(s)}</div></details>`).join('')}
  <p class="nota">${id.startsWith('dan')?NDAN:NOTAS[id]||NOTAG}</p></div>`}
const ASIM={'Entrar y moverse por el menú':'mid1','Campo por campo':'mid1','El dato que cambia todo: dónde está el animal':'mid2','Las alarmas: vacunar o dejar de vacunar':'ban1','Llenarlo paso a paso':'sad1','En qué causa va cada paciente':'sad2','Los que siempre confunden':'sada','Solicitud de examen de tuberculosis':'tbc1','ESAVI: reacción a una vacuna':'esa1','Constancia GES':'ges1','El refrigerador: trazabilidad día a día':'ref1','Temperatura fuera de rango':'exc1'};
let solotx=0; // abrir como texto solo esta vez (desde Buscar o desde una pregunta)
async function leccion(id,lid){const d=await trae([id]);if(!d||ruta()!==`l-${id}-${lid}`)return;const l=D[id].lm[lid];if(!l)return ir('c-'+id);
  S.last=[id];S.lt=nowm();if(!S.act[id])S.act[id]=[1,nowm()];save();
  const L=D[id].L,i=L.indexOf(l),ant=L[i-1],sig=L[i+1];
  if(CLA_.modo()==='clase'&&!solotx&&l.b.length)return CLA_.abre(id,l,sig);solotx=0;document.body.classList.add('lee');const qs=D[id].q.filter(q=>q.l===lid),si=S.r[id+':'+lid]?.[0];
  V.innerHTML=`<div class="lt"><div class="w"><a class="bk" href="#c-${id}">${ic(I.iz,2.6)}${esc(cur(id).c)}</a><button data-fs aria-label="Cambiar tamaño de letra">Aa</button></div><span class="bar"><i id="lee" style="width:0"></i></span></div>
  <article class="w ar" style="--fs:${S.fs}px"><p class="mu" style="font-size:15px;margin-bottom:8px">${esc(l.s.n?l.s.n+'. ':'')}${esc(l.s.t)}</p><h1>${esc(l.t)}</h1><button class="pb pc" data-clase><span>Ver como clase animada<small>Con voz, dibujos y actividades</small></span>${ic('<path d="M8 5l11 7-11 7z" fill="currentColor"/>',2,24)}</button>${l.b.map(bloque).join('')}
  ${qs.length?`<button class="pb" data-run="lec" data-c="${id}" data-l="${lid}"><span>Compruébalo<small>${n1(qs.length,'pregunta','preguntas')} sobre esta lección</small></span>${ic(I.de,2.6)}</button>`:''}${id==='picc'&&/lumen|equivocarse/.test(l.t)?`<a class="pb ps1" href="#g-lum"><span>Conéctalos tú<small>Una paciente, tres lúmenes</small></span>${ic(I.de,2.6)}</a>`:''}${(id==='frm'||id==='enf')&&ASIM[l.t]?`<a class="pb ps1" href="#s-${ASIM[l.t]}"><span>Llénalo tú<small>Con un caso, en el simulador</small></span>${ic(I.de,2.6)}</a>`:''}</article>
  <div class="lf"><div class="w"><a class="b" href="${ant?`#l-${id}-${ant.id}`:`#c-${id}`}" aria-label="Lección anterior">${ic(I.iz,2.6)}</a><button class="big" data-lista="${id}|${lid}|${sig?sig.id:''}">${si?'':ic(I.ok,3)}${sig?(si?'Siguiente lección':'Leída, siguiente'):(si?'Volver al curso':'Leída, terminar')}</button></div></div>`;
  avz()}
const avz=()=>{const b=$('#lee');if(b){const h=document.documentElement;b.style.width=Math.min(100,100*h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+'%'}};
addEventListener('scroll',avz,{passive:true});
function repaso(){const c=cuenta(),mal=IDX.reduce((a,x)=>a+c[x.id].mal,0),due=IDX.reduce((a,x)=>a+c[x.id].due,0),xs=IDX.filter(x=>c[x.id].mal||c[x.id].due).sort((a,b)=>c[b.id].mal-c[a.id].mal||c[b.id].due-c[a.id].due);
  V.innerHTML=`<div class="w pg"><h1>Lo que falta afirmar</h1><p>Lo que fallas vuelve pronto. Lo que aciertas se va espaciando: 3 días, una semana, dos semanas, un mes.</p>
  <div class="r2"><div class="${mal?'a':''}"><div><div class="n nu">${mal}</div><p>${mal===1?'pregunta por corregir':'preguntas por corregir'}. Se borran al acertarlas dos veces seguidas.</p></div><button class="big${mal?'':' s'}" ${mal?'data-run="err"':'disabled'}>${mal?'Corregir ahora':'Sin errores pendientes'}</button></div>
  <div class="${due?'c':''}"><div><div class="n nu">${due}</div><p>${due===1?'ítem que toca repasar hoy':'ítems que toca repasar hoy'}, entre preguntas y tarjetas.</p></div><button class="big${due?'':' s'}" ${due?'data-run="due"':'disabled'}>${due?'Repasar':'Nada vence hoy'}</button></div></div>
  ${xs.length?`<h2 class="h2">Por curso</h2>${xs.map(x=>`<button class="cr" data-run="${c[x.id].mal?'err':'due'}" data-c="${x.id}">${sc(x.id,c[x.id].p)}<span><b>${esc(x.c)}</b><small>${[c[x.id].mal&&`${c[x.id].mal} por corregir`,c[x.id].due&&`${c[x.id].due} para hoy`].filter(Boolean).join(', ')}</small></span>${ic(I.de)}</button>`).join('')}`:''}
  <h2 class="h2">Simulacro general</h2><p class="mu">30 preguntas mezcladas, sin ayuda y con nota al final. Usa tus cursos en estudio; si no tienes, usa todos.</p><button class="big s" style="margin-top:14px" data-run="simg">${ic(I.rel)}Empezar simulacro</button></div>`}
let JF='';
const jSel=()=>`<label class="fl0"><span>Con</span><select id="jf"><option value="">Todos los cursos</option>${IDX.some(x=>S.act[x.id]?.[0])?`<option value="act" ${JF==='act'?'selected':''}>Mis cursos en estudio</option>`:''}${ZON.map(([z,t])=>`<optgroup label="${t}">${IDX.filter(x=>x.z===z).map(x=>`<option value="${x.id}" ${JF===x.id?'selected':''}>${esc(x.c)}</option>`).join('')}</optgroup>`).join('')}</select>${ic(I.ab,2.4,20)}</label>`;
const seg=n=>`${Math.floor(n/60)}:${String(Math.round(n%60)).padStart(2,'0')}`;
function jugar(){const m=mi(),r=S.rec;
  const J=[['reloj','Contrarreloj','90 segundos. Cada acierto suma 3 y cada error quita 5.',r.reloj?`Récord: ${n1(r.reloj,'acierto','aciertos')}`:'Sin récord todavía',`<svg viewBox="0 0 120 96" aria-hidden="true"><circle cx="62" cy="54" r="34" fill="#fff6e6"/><circle cx="62" cy="54" r="34" fill="none" stroke="#0c2b33" stroke-width="7"/><path d="M62 54V31A23 23 0 0 1 82 66z" fill="#ff7d5a"/><path d="M62 54V34M62 54l13 9" stroke="#0c2b33" stroke-width="6" stroke-linecap="round"/><path d="M53 8h18M62 8v10M91 23l6 6" stroke="#0c2b33" stroke-width="7" stroke-linecap="round"/><path d="M4 40h15M0 56h17M6 72h14" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/></svg>`],
  ['vidas','Tres vidas','Responde hasta fallar tres veces. Con explicación en cada una.',r.vidas?`Récord: ${n1(r.vidas,'acierto','aciertos')}`:'Sin récord todavía',`<svg viewBox="0 0 120 96" aria-hidden="true"><g fill="#fff6e6"><path d="M60 88C28 66 20 51 20 36a20 20 0 0 1 40-6 20 20 0 0 1 40 6c0 15-8 30-40 52z"/></g><path d="M18 50h24l8-18 13 34 9-24 5 8h25" fill="none" stroke="#e24a26" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`],
  ['par','Parejas','Une cada concepto con su definición lo más rápido que puedas.',r.par?`Récord: ${seg(r.par)}`:'Sin récord todavía',`<svg viewBox="0 0 120 96" aria-hidden="true"><rect x="8" y="16" width="46" height="62" rx="10" fill="#fff6e6" transform="rotate(-8 31 47)"/><rect x="66" y="18" width="46" height="62" rx="10" fill="#ffc53d" transform="rotate(7 89 49)"/><path d="M20 38l22-3M21 48l18-2.500M22 58l21-3" stroke="#0c2b33" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M80 50l8 8 14-17" fill="none" stroke="#0c2b33" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`]];
  const jz=JF&&cur(JF)?JF:(IDX.find(x=>!r['j_'+x.id])||IDX[0]).id,nj=IDX.filter(x=>r['j_'+x.id]).length;
  V.innerHTML=`<div class="w pg"><h1>A jugar</h1><a class="gho1 b" href="#guardia"><span class="gam">${AMB}</span><span><b>Guardia simulada</b><small>Pacientes que mejoran o empeoran según lo que decides</small></span>${ic(I.de,3,24)}</a><h2 class="h2">Con tus cursos</h2>${jSel()}
  <button class="jfc" data-run="jefe"><span class="jfi">${JEFE(jz)}</span><span><b>Jefe final</b><small>Cada acierto le quita vida. Tres errores y te gana. ${nj?`Llevas ${nj} de ${IDX.length}.`:'Hay uno distinto en cada curso.'}</small></span>${ic(I.de,3)}</button><div class="jg">${J.map(([k,t,x,re,a])=>`<button class="jc j-${k}" data-run="${k}">${a}<span><b>${t}</b><span>${x}</span><em class="nu">${re}</em></span></button>`).join('')}</div>
  <h2 class="h2">Misiones de hoy</h2><div class="mz">${hoyMis().map(([k,t,q])=>{const n=Math.min(q,m.n[k]||0),ok=m.h.includes(k);return`<div class="${ok?'si':''}"><span class="tk${ok?' si':''}">${ic(I.ok,3,17)}</span><span><b>${t}</b>${bar(100*(ok?1:n/q))}</span><span class="nu">${ok?'Lista':`${n} de ${q}`}</span></div>`}).join('')}</div><p class="mu" style="font-size:15px;margin-top:10px">Cada misión da 25 puntos. Mañana salen otras tres.</p><a class="sub ju" style="margin-top:18px" href="#album">${ic(I.tar,2.4,24)}<span>Tu colección<small>${VIVA.ks.filter(k=>r['l_'+k]).length} de ${VIVA.ks.length} láminas, y la ropa de Flo</small></span>${ic(I.de)}</a></div>`}
/* ---------- colección: láminas ganadas en las clases y lo que Flo se pone ---------- */
const lams=ks=>{const n=[];for(const k of ks){const q='l_'+k,v=S.rec[q]||0;if(!v)n.push(k);rec(q,v+1)}return n};
const FLOS=[['','Al natural',()=>1,''],['nav','Navidad',()=>1,''],['gorro','Gorro de enfermería',()=>nivel().l>=2,'Nivel 2'],['fono','Fonendoscopio',()=>Object.keys(S.rec).filter(k=>k.startsWith('g_')).length>=3,'3 pacientes en la guardia'],['masc','Mascarilla',()=>VIVA.ks.filter(k=>S.rec['l_'+k]).length>=12,'12 láminas'],['lentes','Lentes',()=>nivel().l>=5,'Nivel 5'],['audi','Audífonos',()=>Object.values(S.r).filter(v=>v[0]).length>=20,'20 clases'],['capa','Capa',()=>Object.keys(S.rec).filter(k=>k.startsWith('j_')).length>=3,'3 jefes vencidos'],['corona','Corona',()=>Object.keys(S.rec).filter(k=>k.startsWith('j_')).length>=10,'10 jefes vencidos']];
function album(){const t=VIVA.ks.filter(k=>S.rec['l_'+k]).length;
  V.innerHTML=`<div class="w pg"><h1>Tu colección</h1><div class="flv"><button class="fb0" data-flo aria-label="Flo">${FLO('feliz',132)}</button><div class="flc">${FLOS.map(([k,n,f,h])=>{const ok=f();return`<button ${ok?`data-flop="${k}"`:'disabled'} aria-pressed="${FLOP===k}">${FLO('normal',46,k)}<span>${n}${ok?'':`<small>${h}</small>`}</span></button>`}).join('')}</div></div>
  <h2 class="h2">Láminas <span class="mu nu" style="font:600 16px 'Inter Tight',sans-serif">${t} de ${VIVA.ks.length}</span></h2><p class="mu">Ganas las que aparecen en cada clase que terminas. Con 5 clases se ponen de plata y con 15, de oro.</p>
  <div class="alb">${VIVA.ks.map(k=>{const v=S.rec['l_'+k]||0;return`<button class="${v>=15?'oro':v>=5?'pla':v?'si':'no'}" ${v?`data-lam="${k}"`:'disabled'} aria-label="${v?VIVA.NOM[k]:'Lámina por descubrir'}"><span>${v?VIVA.dib(k):`<i>?</i>`}</span><b>${v?VIVA.NOM[k]:'Por descubrir'}</b></button>`}).join('')}</div>
  <h2 class="h2" id="jfs">Jefes finales <span class="mu nu" style="font:600 16px 'Inter Tight',sans-serif">${IDX.filter(x=>S.rec['j_'+x.id]).length} de ${IDX.length}</span></h2><p class="mu">Uno por curso. Vencerlo completa el 10 % que falta después de las clases.</p>
  <div class="gje">${IDX.map(x=>{const v=S.rec['j_'+x.id],z=JEFES[x.id];return`<a class="${v?'si':'no'}" href="#c-${x.id}">${JEFE(x.id,v?.3:1)}<span><b>${esc(z.n)}</b><small>${esc(x.c)}${v?', vencido':''}</small></span></a>`}).join('')}</div></div>`}
function verLam(k){SON.fx(VIVA.son(k)||'pop',1);$('.lbx')?.remove();const v=S.rec['l_'+k]||0,d=document.createElement('button');d.className='lbx';d.setAttribute('aria-label','Cerrar');d.innerHTML=`<span class="${v>=15?'oro':v>=5?'pla':'si'}">${VIVA.dib(k)}<b>${VIVA.NOM[k]}</b><small>${n1(v,'clase','clases')}${v<5?`. Faltan ${5-v} para la de plata`:v<15?`. Faltan ${15-v} para la de oro`:'. Lámina de oro'}</small></span>`;d.onclick=()=>d.remove();document.body.append(d);d.focus()}
const nor=t=>pl(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const txt=B=>B.map(b=>b[0]==='b'?b[2]+'. '+txt(b[3]):b[0]==='t'||b[0]==='dl'?b[1].map(r=>r.join(': ')).join('. '):Array.isArray(b[1])?b[1].join(' '):b[1]).join(' ');
let bq='';
async function buscar(){
  V.innerHTML=`<div class="w pg"><h1>Buscar</h1><div class="bs"><input id="bq" type="search" enterkeyhint="search" autocomplete="off" placeholder="Capnografía, SBAR, clorhexidina…" aria-label="Buscar en todos los cursos"></div><div id="br"><p class="mu" id="bp">Abriendo los cursos</p></div></div>`;
  const i=$('#bq');i.value=bq;let k=0;const falta=IDX.filter(x=>!D[x.id]);
  try{await Promise.all(falta.map(x=>carga(x.id).then(()=>{const p=$('#bp');if(p)p.textContent=`Abriendo los cursos: ${++k} de ${falta.length}`})))}catch(e){}
  if(ruta()!=='buscar')return;
  for(const x of IDX)if(D[x.id])for(const l of Object.values(D[x.id].lm))l.x??=pl(txt(l.b)),l.nx??=nor(l.x),l.nt??=nor(l.t);
  i.oninput=()=>{bq=i.value;busca()};busca();if(matchMedia('(hover:hover)').matches)i.focus()}
function marca(t,ws){const n=nor(t);let pos=-1;for(const w of ws){const j=n.indexOf(w);if(j>=0&&(pos<0||j<pos))pos=j}
  let a=Math.max(0,pos-60);if(a)a=t.indexOf(' ',a)+1;let s=t.slice(a,a+190),ns=nor(s);if(ns.length!==s.length)return esc(s);
  const m=[];for(const w of ws){let j=-1;while((j=ns.indexOf(w,j+1))>=0)m.push([j,j+w.length])}m.sort((x,y)=>x[0]-y[0]);let o='',p=0;for(const[x,y]of m){if(x<p)continue;o+=esc(s.slice(p,x))+'<mark>'+esc(s.slice(x,y))+'</mark>';p=y}
  return(a?'… ':'')+o+esc(s.slice(p))+(a+190<t.length?' …':'')}
function busca(){const R=$('#br'),ws=nor(bq).split(/\s+/).filter(w=>w.length>1);
  if(!ws.length){R.innerHTML=`<p class="mu">Busca en las lecciones y preguntas de los ${IDX.length} cursos.</p><div class="sg">${['adrenalina','capnografía','SBAR','clorhexidina','PCV20','hemocultivos','autoclave','queso suizo'].map(t=>`<button data-bq="${t}">${t}</button>`).join('')}</div>`;return}
  const hs=[];for(const x of IDX){const d=D[x.id];if(!d)continue;
    for(const l of Object.values(d.lm)){if(ws.every(w=>l.nt.includes(w)||l.nx.includes(w)))hs.push([(ws.every(w=>l.nt.includes(w))?100:0)+Math.min(20,ws.reduce((a,w)=>a+l.nx.split(w).length-1,0)),0,x,l])}
    for(const q of d.q){const n=nor(q.q+' '+q.o.map(o=>o[0]).join(' ')+' '+q.w);if(ws.every(w=>n.includes(w)))hs.push([ws.every(w=>nor(q.q).includes(w))?12:3,1,x,q])}}
  hs.sort((a,b)=>b[0]-a[0]);const nl=hs.filter(h=>!h[1]).length;
  R.innerHTML=hs.length?`<p class="mu">${n1(nl,'lección','lecciones')} y ${n1(hs.length-nl,'pregunta','preguntas')}</p>`+hs.slice(0,40).map(([,k,x,o])=>k?`<button class="hit" data-run="una" data-c="${x.id}" data-q="${o.id}"><small>${esc(x.c)}, pregunta</small><b>${esc(o.q)}</b></button>`:`<a class="hit" href="#l-${x.id}-${o.id}"><small>${esc(x.c)}</small><b>${esc(o.t)}</b><span>${marca(o.x,ws)}</span></a>`).join('')+(hs.length>40?`<p class="vac">Hay ${hs.length-40} más. Agrega otra palabra para afinar.</p>`:''):`<p class="vac">Nada con «${esc(bq)}». Prueba con una sola palabra o sin abreviaturas.</p>`}
/* pasar el avance de un equipo a otro, sin cuentas: un código de texto que se copia y se pega */
const PASA=()=>`<div class="d2"><button style="background:var(--soft2)" data-pasa="copia">Copiar mi avance</button><button style="background:var(--soft2)" data-pasa="trae">Traer avance</button></div><p class="mu" style="font-size:14px;margin:8px 0 14px">Para pasarlo a otro equipo: cópialo en uno y tráelo en el otro. Se suma a lo que ya tengas.</p>`;
const flujo=async(d,T)=>new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new T('gzip'))).arrayBuffer());
async function empaca(){const o={v:1,meta:{days:S.days,act:S.act,xb:S.xb,rec:S.rec,med:S.med,last:S.last,lt:S.lt,z:S.z||0},r:S.r,q:S.q,c:S.c,p:S.p},u=await flujo(JSON.stringify(o),CompressionStream);let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode(...u.subarray(i,i+8192));return'BIB1.'+btoa(t)+'.FIN'}
async function desempaca(t){const m=/BIB1\.([A-Za-z0-9+/=]+)\.FIN/.exec(t.replace(/\s+/g,''));if(!m)throw 0;const o=JSON.parse(new TextDecoder().decode(await flujo(Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0)),DecompressionStream)));if(o.v!==1)throw 0;
  const ch=junta({...o.meta,r:o.r,q:o.q,c:o.c,p:o.p});if(ch){silen();for(const x of cursos(S))sucio.add(x);save()}return ch}
async function pasa(a){const P=$('#pas');
  if(a==='copia'){let t;try{t=await empaca()}catch(e){return toast('Este navegador no puede armar el código. Actualízalo y prueba de nuevo.')}
    try{await navigator.clipboard.writeText(t);return toast('Avance copiado. Ábrelo en el otro equipo y toca «Traer avance».')}catch(e){}
    P.innerHTML=`<label for="pat"><b>Copia este código completo</b></label><textarea id="pat" class="pat" readonly rows="4"></textarea><div class="d2"><button style="background:var(--soft2)" data-pasa="no">Listo</button><button class="s" data-pasa="sel">Seleccionar todo</button></div>`;$('#pat').value=t;$('#pat').select();return}
  if(a==='sel'){$('#pat').focus();$('#pat').select();try{if(document.execCommand('copy'))toast('Avance copiado')}catch(e){}return}
  if(a==='trae'){P.innerHTML=`<label for="pat"><b>Pega aquí el código del otro equipo</b></label><textarea id="pat" class="pat" rows="4" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="BIB1…"></textarea><p id="pae" class="pae" role="alert"></p><div class="d2"><button style="background:var(--soft2)" data-pasa="no">Cancelar</button><button class="s" data-pasa="une">Sumar avance</button></div>`;$('#pat').focus();return}
  if(a==='une'){try{const ch=await desempaca($('#pat').value);pinta(true);toast(ch?'Listo, tu avance quedó sumado.':'Ya tenías todo ese avance en este equipo.')}catch(e){$('#pae').textContent='Ese código no está completo. Cópialo de nuevo en el otro equipo y pégalo entero.'}return}
  P.innerHTML=PASA()}
const ENICO=()=>window.SOLO&&navigator.standalone===false; // iPhone o iPad, abierta en el navegador y no desde el ícono
const estado=()=>{const e=$('#est');if(!e)return;const h=HOY?new Date(HOY).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hour12:false}):'',pen=sucio.size||volando.size,ok=!MALA&&!(NUBE==='error');
  const t=MALA&&NUBE!=='nube'?['No se está guardando','Este navegador no deja guardar. Revisa que no estés en modo privado y que quede espacio en el equipo.']:NUBE==='nube'?pen?['Guardando…','Tu avance va a tu cuenta.']:[`Guardado en tu cuenta${h?` a las ${h}`:''}`,'Es el mismo avance en el teléfono, la tablet y el computador, siempre que entres desde Claude.']:NUBE==='error'?['Guardado en este equipo','No se pudo llegar a tu cuenta. Se reintenta solo y no pierdes nada.']:window.SOLO?[`Guardado en este equipo${h?` a las ${h}`:''}`,ENICO()?'Estás en el navegador. En iPhone y iPad, el ícono guarda por separado: entra siempre desde el ícono.':'Se guarda solo en cada respuesta y en cada pantalla. Cada equipo lleva su propio avance.']:[`Guardado en este navegador${h?` a las ${h}`:''}`,'Todavía no llega a tu cuenta.'];
  const s=`<i class="${ok?'si':'no'}">${ic(ok?I.ok:I.avi,2.8,18)}</i><span><b>${t[0]}</b><small>${t[1]}</small></span>`;if(e.innerHTML!==s)e.innerHTML=s};
function avance(){const nv=nivel(),ra=racha(),c=cuenta(),d=new Date(),L=[...'DLMMJVS'],w=[...Array(7)].map((_,i)=>{const x=new Date(d);x.setDate(d.getDate()-6+i);return x}),qs=Object.values(S.q),ok=qs.reduce((a,v)=>a+v[2],0),no=qs.reduce((a,v)=>a+v[3],0),T=total(c);
  V.innerHTML=`<div class="w pg"><h1>Tu avance</h1><div id="est" class="est0" role="status"></div><div class="nv">${FLO(sumd(fecha())?'feliz':'dormida',92)}<div><b>${nv.t}</b><span class="nu">Nivel ${nv.l}, ${nv.x.toLocaleString('es-CL')} puntos</span>${bar(nv.p)}<small class="nu">Faltan ${nv.f} para el nivel ${nv.l+1}</small></div></div>
  <div class="t3 nu ra"><div><b>${ra}</b><span>${ra===1?'día seguido':'días seguidos'}</span></div><div><b>${S.rec.cb||0}</b><span>mejor racha de aciertos</span></div><div><b>${MED.filter(m=>S.med[m[0]]).length}</b><span>de ${MED.length} medallas</span></div></div><div class="wk nu">${w.map((x,i)=>{const n=sumd(fecha(x));return`<div class="${n?'on':''} ${i===6?'h':''}"><i>${n||'·'}</i>${i===6?'Hoy':L[x.getDay()]}</div>`}).join('')}</div>
  <h2 class="h2">Toda la biblioteca</h2><div class="tot nu"><b>${T.p} %</b>${bar(T.p)}</div><div class="t3 nu"><div><b>${T.r}</b><span>de ${T.nl} lecciones</span></div><div><b>${T.j}</b><span>de ${IDX.length} jefes vencidos</span></div><div><b>${T.a}</b><span>de ${T.nq} preguntas acertadas</span></div></div>
  <a class="sub ju" href="#album">${ic(I.tar,2.4,24)}<span>Tu colección<small>${VIVA.ks.filter(k=>S.rec['l_'+k]).length} de ${VIVA.ks.length} láminas, los jefes y la ropa de Flo</small></span>${ic(I.de)}</a><h2 class="h2">Medallas</h2><div class="md">${MED.map(([k,t,x,i])=>`<div class="${S.med[k]?'si':''}"><i>${ic(I[i],2,28)}</i><b>${t}</b><small>${x}</small></div>`).join('')}</div>
  <h2 class="h2">Cursos</h2><p class="mu" style="margin-bottom:12px">Un curso llega al 100 % cuando ves todas sus lecciones y vences a su jefe final. Las lecciones suman 90 % y el jefe, 10 %.</p>${[...IDX].sort((a,b)=>c[b.id].p-c[a.id].p).map(x=>`<a class="cr" href="#c-${x.id}">${sc(x.id,c[x.id].p)}<span><b>${esc(x.c)}</b><small class="nu">${c[x.id].p>=100?'Completado':`${c[x.id].r} de ${x.nl} lecciones${c[x.id].j?', jefe vencido':''}`}</small>${bar(c[x.id].p)}</span><span class="nu">${c[x.id].p} %</span></a>`).join('')}
  <h2 class="h2">Ajustes</h2><button class="sw" role="switch" aria-checked="${SON.on()}" data-son><span>Sonidos<small>También se silencian desde el parlante de cada sesión</small></span><i></i></button><button class="sw" role="switch" aria-checked="${SON.on()&&SON.hayMus()}" data-mus><span>Música<small>Suave en las clases y más movida en los juegos</small></span><i></i></button>${FSP()?`<button class="sw" role="switch" aria-checked="${!!FSO()}" data-fsc><span>Pantalla completa<small>Tapa la barra del navegador y la de Claude</small></span><i></i></button>`:''}<div id="pas">${PASA()}</div><div id="bor"><button class="lk" data-borra="1">Borrar todo mi avance</button></div></div>`;estado()}
async function trae(ids){const f=ids.filter(i=>!D[i]);if(!f.length)return true;
  const t=setTimeout(()=>{if(!V.querySelector('.car'))V.insertAdjacentHTML('afterbegin','<p class="car ts" role="status">Abriendo el curso</p>')},250);
  try{await Promise.all(f.map(carga));return true}catch(e){toast('No se pudo abrir el curso. Revisa tu conexión y toca de nuevo.');return false}finally{clearTimeout(t);$('.car')?.remove()}}
function pinta(q){const r=ruta();if(q&&CLA_.activa()&&/^l-/.test(r))return document.body.classList.add('foco');if(q&&GU_.activa()&&/^g-/.test(r))return;CLA_.para();GU_.para();$('.lbx')?.remove();if(RN.hidden&&!/^g-/.test(r)&&!(/^l-/.test(r)&&CLA_.modo()==='clase'))SON.mus('casa','casa');const m=/^([cl])-([a-z0-9]+)(?:-([a-z0-9]+))?$/.exec(r);
  document.body.classList.toggle('home',!m&&!/^(repaso|jugar|buscar|avance|turno|ges|lista|practica|p-.*|sim|s-.*|guardia|g-.*|album)$/.test(r));if(!q){document.body.classList.remove('lee');if(vista!==r)scrollTo(0,0)}vista=r;pest(r);
  if(m&&m[1]==='c')curso(m[2]);else if(m&&m[3])leccion(m[2],m[3]);else({repaso,jugar,buscar,avance,turno:HE.turno,ges:()=>HE.ges(),lista:()=>HE.lista(),practica:HE.practica,sim:SIM_.sim,guardia:GU_.portada,album}[r]||(/^g-/.test(r)?()=>GU_.caso(r.slice(2)):/^p-/.test(r)?()=>HE.caso(r.slice(2)):/^s-/.test(r)?()=>SIM_.uno(r.slice(2)):hoy))()}
addEventListener('hashchange',()=>{if(!$('#rn').hidden){cierra();if(ruta()===vista)return}pinta()});

/* ---------- sesiones ---------- */
let R=null,resp=null,ante=null;
const RN=$('#rn');
const guarda=()=>{if(R&&!R.g)S.run=R;keep()};
const JU={reloj:'Contrarreloj',vidas:'Tres vidas',par:'Parejas',jefe:'Jefe final'};
const cv3=()=>R.g==='vidas'||R.g==='jefe',cayo=()=>(cv3()&&R.v<1)||(R.g==='jefe'&&R.hp<1);
const todas=o=>/^(todas|todos|ninguna|ninguno) (de )?(las|los|las) (anteriores|alternativas)/i.test(o);
const orden=([c,k,i])=>{if(k!=='q')return 0;const o=D[c].qm[i].o,ix=o.map((_,j)=>j);return[...mez(ix.filter(j=>!todas(o[j][0]))),...ix.filter(j=>todas(o[j][0]))]};
async function empieza(m,ds){
  const id=ds.c,act=IDX.filter(x=>S.act[x.id]?.[0]).map(x=>x.id),tds=IDX.map(x=>x.id),h=today();let it=[],t='',nota=0;
  if(JU[m])return juego(m,ds);
  if(m==='seguir'){if(!S.run)return;R=S.run;R.x0=xp();R.cb=0;R.fin=0;if(!await trae([...new Set(R.it.map(x=>x[0]))]))return;return abre()}
  const pref=(o,f)=>Object.entries(o).filter(([k,v])=>(!id||k.startsWith(id+':'))&&cur(k.split(':')[0])&&f(v)).map(([k])=>k.split(':'));
  if(m==='err'){it=mez(pref(S.q,v=>v[3]>0&&v[0]<2)).slice(0,20).map(([c,q])=>[c,'q',q]);t='Corregir errores'}
  else if(m==='due'){it=mez([...pref(S.q,v=>v[1]<=h&&!(v[3]>0&&v[0]<2)).map(([c,q])=>[c,'q',q]),...pref(S.c,v=>v[1]<=h).map(([c,q])=>[c,'c',q])]).slice(0,20);t='Repaso pendiente'}
  else if(m==='mix'||m==='azar'||m==='simg'){
    const base=m==='azar'||!act.length?tds:act,usa=m==='simg'?base:mez(base).slice(0,m==='azar'?10:4);
    const ven=m==='mix'?mez([...pref(S.q,v=>v[1]<=h).map(([c,q])=>[c,'q',q]),...pref(S.c,v=>v[1]<=h).map(([c,q])=>[c,'c',q])]).slice(0,9):[];
    if(!await trae([...new Set([...usa,...ven.map(v=>v[0])])]))return;
    const tot=m==='simg'?30:m==='azar'?10:12,nq=m==='mix'?Math.max(1,Math.ceil((tot-ven.length)*.67)):tot,vis=new Set(ven.map(v=>v[2]));
    const Q=mez(usa.flatMap(c=>D[c].q.map(q=>[c,'q',q.id]))).filter(q=>!vis.has(q[2])),nv=Q.filter(q=>!S.q[q[0]+':'+q[2]]);
    const qs=m==='simg'?Q.slice(0,30):(nv.length>=nq?nv:[...nv,...Q.filter(q=>S.q[q[0]+':'+q[2]])]).slice(0,m==='mix'?Math.max(0,Math.min(nq,tot-ven.length)):tot);
    it=[...ven,...qs];if(m==='mix'){const C=mez(usa.flatMap(c=>D[c].c.map(q=>[c,'c',q.id]))).filter(q=>!S.c[q[0]+':'+q[2]]);it=[...it,...C.slice(0,tot-it.length)]}
    it=mez(it);t=m==='simg'?'Simulacro general':m==='azar'?'10 al azar':'Repaso de hoy';nota=m==='simg'}
  else{if(!await trae([id]))return;const d=D[id],nue=(a,o)=>{const k=x=>o[id+':'+x.id];return[...mez(a.filter(x=>!k(x))),...mez(a.filter(x=>k(x))).sort((x,y)=>k(x)[1]-k(y)[1])]};
    if(m==='q'){it=nue(d.q,S.q).slice(0,10).map(q=>[id,'q',q.id]);t=cur(id).c}
    if(m==='c'){it=nue(d.c,S.c).slice(0,15).map(q=>[id,'c',q.id]);t='Tarjetas de '+cur(id).c}
    if(m==='sim'){it=mez(d.q).slice(0,20).map(q=>[id,'q',q.id]);t='Simulacro de '+cur(id).c;nota=1}
    if(m==='sec'){it=d.q.filter(q=>q.s==ds.s).map(q=>[id,'q',q.id]);t=d.s[ds.s].t}
    if(m==='lec'){it=d.q.filter(q=>q.l===ds.l).map(q=>[id,'q',q.id]);t=d.lm[ds.l].t}
    if(m==='una'){it=[[id,'q',ds.q]];t=cur(id).c}}
  if(!it.length)return toast('No hay nada para esta sesión.');
  if(!await trae([...new Set(it.map(x=>x[0]))]))return;
  it=it.filter(([c,k,i])=>D[c][k==='q'?'qm':'cm'][i]);if(!it.length)return toast('No hay nada para esta sesión.');
  R={t,m,nota:nota?1:0,it,i:0,a:[],o:it.map(orden),t0:Date.now(),x0:xp(),cb:0};
  const cc=cuenta();R.ini=Object.fromEntries([...new Set(it.map(x=>x[0]))].map(c=>[c,cc[c].p]));S.run=R;save();abre()}
function abre(){RN.hidden=false;R.g?SON.mus('juego',R.g):SON.mus('clase',R.it[0]?.[0]);document.body.classList.add('foco');resp=null;item()}
function cierra(){if(R)clearInterval(R.tm);if(R)R.fin=1;RN.hidden=true;RN.innerHTML='';RN.className='rn';document.body.classList.toggle('foco',CLA_.activa()||GU_.activa());if(!CLA_.activa()&&!GU_.activa())SON.mus('casa','casa');if(S.run&&S.run.i>=S.run.it.length)S.run=null;save();suelta()}
const bson=()=>`<button data-son aria-label="${SON.on()?'Silenciar':'Activar sonidos'}">${ic(SON.on()?I.son:I.mud,2.2,23)}</button>`;
const vid=()=>`<span class="cz" aria-label="${n1(R.v,'vida','vidas')}">${[0,1,2].map(i=>`<i class="${i<R.v?'':'no'}">${ic(I.cor,2.2,24)}</i>`).join('')}</span>`;
const ccb=()=>`<span class="cc nu" id="cc" ${R.cb>1?'':'hidden'} aria-label="Racha de ${R.cb}">${ic(I.fue,2.4,19)}${R.cb}</span>`;
const cab=()=>`<div class="rh g"><button data-sale aria-label="Cerrar sesión">${ic(I.x,2.6,24)}</button>${R.g==='jefe'?vid()+'<span></span>':R.g==='vidas'?vid():`<span class="bar${R.g==='reloj'?' rj':''}"><i id="bp1" style="width:${R.g==='reloj'?100*R.left/R.max:100*(R.i+(resp!==null?1:0))/R.it.length}%"></i></span>`}${ccb()}<span class="nu" id="nn">${R.g==='reloj'?Math.ceil(R.left/1000)+' s':R.g==='jefe'?'':R.g==='vidas'?n1(R.a.filter(a=>a&&a[1]).length,'acierto','aciertos'):`${R.i+1} de ${R.it.length}`}</span>${bson()}</div>`;
const punto=(el,t)=>{if(!el)return;const b=el.getBoundingClientRect(),d=document.createElement('span');d.className='pt nu';d.textContent=t;d.style.left=Math.min(innerWidth-64,b.right-60)+'px';d.style.top=b.top+'px';RN.append(d);setTimeout(()=>d.remove(),900)};
const SI=['Bien ahí','Esa es','Clavada','Impecable','Así se hace','Buena mano'],NO=['No era esa','Casi','Esa engaña','Era difícil','Ahora sí se te queda'];
const una=(a,k)=>a[k%a.length];
function item(){
  if(R.i>=R.it.length||cayo())return fin();const[c,k,id]=R.it[R.i],d=D[c],x=d[k==='q'?'qm':'cm'][id];if(!x){R.i++;return item()}
  const l=d.lm[x.l],or=`<div class="or">${sc(c,100)}<span>${esc(cur(c).c)}${l&&k==='c'?', '+esc(l.t):''}</span></div>`;
  if(k==='c'){RN.innerHTML=cab()+`<div class="rb"><div class="rc">${or}<button class="ta" data-gira aria-label="Dar vuelta la tarjeta"><span><span class="ca f">${x.h?`<em>${esc(x.h)}</em>`:''}<strong>${esc(x.f.replace(/[,;:]$/,''))}</strong><u>Piénsala y toca para ver</u></span><span class="ca t"><strong>${esc(x.f.replace(/[,;:]$/,''))}</strong>${x.b.map(([a,b])=>`<span>${a?`<small>${esc(a)}</small>`:''}${fm(b)}</span>`).join('')}</span></span></button></div></div><div class="rf"><div id="pie"><button class="big" data-gira>Ver respuesta</button></div></div>`;return}
  const L='ABCDEFGH',o=R.o[R.i],sim=R.nota;
  RN.innerHTML=cab()+`<div class="rb"><div class="rc">${R.g==='jefe'?bos():or}<h2>${esc(x.q)}</h2><div class="op">${o.map((j,n)=>`<button data-op="${j}"><i>${L[n]}</i><span>${esc(x.o[j][0].replace(/\.$/,''))}</span></button>`).join('')}</div></div></div><div class="rf${sim?' hay':''}"><div id="pie">${sim?`<button class="big s" data-sig disabled>${R.i+1<R.it.length?'Siguiente':'Terminar'}</button>`:''}</div></div>`}
const bono=n=>n===3?5:n===5?10:n===10?25:n>10&&n%5===0?25:0;
function elige(j){
  const[c,,id]=R.it[R.i],x=D[c].qm[id];
  if(R.nota){resp=j;$$('.op button').forEach(b=>{b.className=+b.dataset.op===j?'el':'';b.setAttribute('aria-pressed',+b.dataset.op===j)});const s=$('[data-sig]');s.disabled=false;s.className='big';SON.toca();return}
  if(resp!==null)return;resp=j;const ok=!!x.o[j][1];R.a[R.i]=[j,ok?1:0];R.cb=ok?(R.cb||0)+1:0;if(ok){const b=bono(R.cb);b?SON.racha():SON.ok(R.cb-1);if(b)mas(b);rec('cb',R.cb);mis('cb',R.cb,1)}else SON.mal();anota('q',c,id,ok);guarda();premio();try{navigator.vibrate?.(ok?12:[20,60,20])}catch(e){}
  $$('.op button').forEach(b=>{const n=+b.dataset.op,o=x.o[n];b.disabled=true;if(o[1]){b.className='g';b.firstChild.innerHTML=ic(I.ok,3.2,18)}else{if(n===j){b.className='x';b.firstChild.innerHTML=ic(I.x,3.2,18)}if(o[2]&&(R.g!=='reloj'||n===j))b.lastChild.insertAdjacentHTML('beforeend',`<small>${fm(o[2])}</small>`)}});
  if(!R.g)$('#bp1').style.width=100*(R.i+1)/R.it.length+'%';
  const B=$(`.op [data-op="${j}"]`),q=$('#cc');q.hidden=R.cb<2;q.innerHTML=ic(I.fue,2.4,19)+R.cb;if(ok&&R.cb>1){q.classList.remove('sa');void q.offsetWidth;q.classList.add('sa')}RN.classList.toggle('fuego',R.cb>=3);
  if(ok)punto(B,R.cb===3||R.cb===5||R.cb===10||(R.cb>10&&R.cb%5===0)?`+${10+bono(R.cb)}`:'+10');
  if(R.g==='reloj'){RN.classList.add(ok?'gs':'gn');const y=R;R.pau=1;R.left+=ok?3000:-5000;R.left=Math.min(R.left,R.max);if(R.left<=0)return setTimeout(()=>y===R&&!RN.hidden&&!y.fin&&fin(),ok?300:1300);return void setTimeout(()=>{if(y!==R||RN.hidden||y.fin)return;RN.classList.remove('gs','gn');y.pau=0;y.ult=performance.now();sig()},ok?420:1500)}
  if(R.g==='vidas')$('#nn').textContent=n1(R.a.filter(a=>a&&a[1]).length,'acierto','aciertos');
  if(cv3()&&!ok){R.v--;$('.cz').outerHTML=vid();$('.cz').classList.add('sa')}
  if(R.g==='jefe')golpe(ok,R.it[R.i]);
  const ult=R.i+1>=R.it.length||cayo();
  $('.rf').classList.add('hay');$('#pie').innerHTML=`<div class="fb ${ok?'si':'no'}" role="status"><span class="fc">${FLO(ok?(R.cb>=5?'wow':'feliz'):'triste',58)}</span><b>${ok?(R.cb>=3?`${R.cb} seguidas`:una(SI,R.i+R.it.length)):una(NO,R.i)}</b>${fm(x.w)}${x.l&&D[c].lm[x.l]?`<br><a href="#l-${c}-${x.l}">Leer la lección</a>`:''}</div><button class="big" data-sig>${ult?'Ver resultado':'Siguiente'}</button>`;if(R.g==='jefe'&&R.hp<1)$('#pie .fb')?.classList.add('gan');
  $('[data-sig]').focus({preventScroll:true})}
function gira(){SON.gira();const t=$('.ta');t.classList.toggle('v');if(!$('.d2'))$('#pie').innerHTML=`<div class="d2"><button class="n" data-sabe="0">No la sabía</button><button class="s" data-sabe="1">La sabía</button></div>`}
function sig(){if(R.nota&&resp!==null){const[c,,id]=R.it[R.i],ok=!!D[c].qm[id].o[resp][1];R.a[R.i]=[resp,ok?1:0];anota('q',c,id,ok)}
  resp=null;R.i++;guarda();item()}
function fin(){
  R.fin=1;clearInterval(R.tm);RN.className='rn';if(R.g==='par')return finPar();if(R.g==='jefe')return finJefe();
  const hechas=R.a.filter(a=>a).length,n=R.g?hechas:R.it.length,ok=R.a.filter(a=>a&&a[1]).length,p=n?ok/n:0,cc=cuenta(),cs=Object.keys(R.ini).filter(c=>cc[c]),pr=cs.sort((a,b)=>(cc[b].p-R.ini[b])-(cc[a].p-R.ini[a]))[0];
  const mal=R.it.map((x,i)=>[x,R.a[i]]).filter(([x,a])=>x[1]==='q'&&a&&!a[1]),tarj=R.it.every(x=>x[1]==='c');
  const nota=p<.6?1+3*p/.6:4+3*(p-.6)/.4,ante0=S.rec[R.g]||0;let nr=false;
  if(R.g){nr=ok>0&&rec(R.g,ok);mis(R.g,1)}if(R.nota){rec('sim',Math.round(nota*10));mis('sim',1)}
  const gan=xp()-R.x0,ra=racha(),bien=R.g?nr:R.nota?nota>=5.5:p>=.8;
  RN.innerHTML=`<div class="rh"><button data-sale aria-label="Cerrar">${ic(I.x,2.6,24)}</button><span></span>${bson()}</div><div class="rb"><div class="rc en">
  ${R.g?`${FLO(nr?'wow':ok>=5?'feliz':'normal',120)}<div class="nt nu">${ok}</div><h2>${nr?'Nuevo récord':ok===1?'acierto':'aciertos'}</h2><p>${nr?(ante0?`Tu marca anterior era ${ante0}.`:'Es tu primera marca. Ahora a superarla.'):`Tu récord es ${S.rec[R.g]||0}.`}</p>`
   :R.nota?`${FLO(nota>=5.5?'wow':nota>=4?'feliz':'triste',104)}<div class="nt nu" style="color:${nota>=4?'var(--ok)':'var(--bad)'}">${nota.toFixed(1).replace('.',',')}</div><h2>${nota>=4?'Aprobado':'Todavía no aprueba'}</h2><p>${ok} correctas de ${n}, con 60 % de exigencia.</p>`
   :`<div class="ef">${sc(pr,R.ini[pr])}${FLO(p>=.8?'wow':p>=.5?'feliz':'normal',84)}</div><h2>${tarj?`Sabías ${ok} de ${n}`:p===1?'Todas correctas':`${ok} de ${n} correctas`}</h2>`}
  <div class="gx nu"><span>${ic(I.est,2.2,20)}+${gan} puntos</span><span>${ic(I.fue,2.2,20)}${n1(ra,'día seguido','días seguidos')}</span></div>
  ${pr?`<p>${esc(cur(pr).c)}: llevas ${cc[pr].a} de ${cur(pr).nq} preguntas acertadas.${mal.length?` ${mal.length===1?'La que fallaste vuelve':'Las que fallaste vuelven'} en Repaso.`:''}</p>`:''}
  ${mal.length?`<div class="lst"><h2 class="h2" style="font-size:21px">Para revisar</h2>${mal.map(([[c,,id],a])=>{const q=D[c].qm[id],b=q.o.find(o=>o[1]);return`<a class="hit" href="${q.l?`#l-${c}-${q.l}`:`#c-${c}`}"><b>${esc(q.q)}</b><span><b style="display:inline;color:var(--ok);font-size:inherit">${esc(b[0])}</b>. ${fm(q.w)}</span></a>`}).join('')}</div>`:''}</div></div>
  <div class="rf hay"><div>${R.g?`<div class="d2"><button style="background:var(--soft2)" data-sale>Listo</button><button class="big" data-run="${R.g}">Otra vez</button></div>`:mal.length?`<div class="d2"><button style="background:var(--soft2)" data-otra>Repetir falladas</button><button class="big" data-sale>Listo</button></div>`:'<button class="big" data-sale>Listo</button>'}</div></div>`;
  ante=mal.map(m=>m[0]);S.run=null;SON.fin(bien?1:R.g||p>=.5?.5:.2);if(bien)confeti();premio();save();if(!R.g&&!R.nota)setTimeout(()=>{const s=$('.en .sc');if(s)s.style.setProperty('--os',osc(cc[pr].p))},350);setTimeout(suelta,900)}

/* ---------- juegos ---------- */
const AL=n=>esc(/^El /.test(n)?'al '+n.slice(3):'a '+n);
const dicho=(t,k)=>{const b=$('#bos');if(!b)return;b.querySelector('.bdi')?.remove();b.insertAdjacentHTML('beforeend',`<span class="bdi ${k}">${esc(t)}</span>`)};
const bos=()=>`<div class="bos" id="bos">${JEFE(R.c,R.hp/R.hm)}${R.dj?'':(R.dj=1,`<span class="bdi jpr">${esc(JEFES[R.c].x)}</span>`)}<div class="bhp"><b>${esc(JEFES[R.c].n)}</b><span class="gbar ${R.hp/R.hm<.35?'gb1':R.hp/R.hm<.7?'gb2':'gb3'}"><i style="width:${100*R.hp/R.hm}%"></i></span></div></div>`;
function golpe(ok,it){const b=$('#bos');if(!b)return;const jx=JEFES[R.c],jl=ok?jx.h:jx.a,jk=ok?'nh':'na';R[jk]=(R[jk]??-1)+1;dicho(jl[R[jk]%jl.length],ok?'jtu':'jel');if(ok){const cr=R.cb%3===0,d=cr?2:1;R.hp=Math.max(0,R.hp-d);const j=document.createElement('span');j.className='bpr';j.innerHTML=ic('<path d="M4 12h10M14 6l6 6-6 6" stroke-width="4"/>',3,40);b.append(j);setTimeout(()=>{if(!b.isConnected)return;SON.fx(R?.hp<1?'cae':'rayo',.9);b.classList.add(R?.hp<1?'muere':'herido');const n=document.createElement('span');n.className='bda nu';n.textContent=cr?`Crítico, −${d}`:`−${d}`;b.append(n);const i=b.querySelector('.bhp i');i.style.width=100*R.hp/R.hm+'%'},calmo()?0:330)}
  else{b.classList.add('ataca');SON.fx('rugido',.9);RN.classList.add('tmb');setTimeout(()=>RN.classList.remove('tmb'),420);R.it.push(it);R.o.push(orden(it))}} // la que fallas vuelve antes de terminar
function finJefe(){const c=R.c,g=R.hp<1,z=JEFES[c],an=S.rec['j_'+c],ok=R.a.filter(a=>a&&a[1]).length;if(g){rec('j_'+c,1);mas(an?15:60);mis('jefe',1)}const cc=cuenta()[c],gan=xp()-R.x0,sm=IDX[(IDX.findIndex(x=>x.id===c)+1)%IDX.length];
  RN.innerHTML=`<div class="rh"><button data-sale aria-label="Cerrar">${ic(I.x,2.6,24)}</button><span></span>${bson()}</div><div class="rb"><div class="rc en"><div class="bos${g?' caido':''}">${JEFE(c,g?.1:R.hp/R.hm)}</div><h2>${g?`Venciste ${AL(z.n)}`:`${esc(z.n)} ganó esta vez`}</h2><p>${g?(an?'Otra vez al suelo.':`${esc(cur(c).c)} ya tiene su corona en el hospital.`)+(cc.p>=100?' Curso completado al 100 %.':` Vas en ${cc.p} %: te ${cur(c).nl-cc.r===1?'falta 1 lección':`faltan ${cur(c).nl-cc.r} lecciones`} para completarlo.`):`Le quedaba ${Math.round(100*R.hp/R.hm)} % de vida. Las que fallaste están en Repaso.`}</p><div class="jlo"><b>${g?'Lo que lo derrota':'Su punto débil'}</b>${esc(z.d)}</div><div class="gx nu"><span>${ic(I.est,2.2,20)}+${gan} puntos</span><span>${ic(I.ok,2.2,20)}${n1(ok,'acierto','aciertos')}</span></div></div></div><div class="rf hay"><div><div class="d2"><button style="background:var(--soft2)" data-sale>Listo</button><button class="big" data-run="jefe" data-c="${g?sm.id:c}">${g?'Otro jefe':'Revancha'}</button></div></div></div>`;
  SON.fin(g?1:.3);if(g)confeti(150);S.run=null;premio();save();setTimeout(suelta,900)}
async function juego(m,ds){
  const act=IDX.filter(x=>S.act[x.id]?.[0]).map(x=>x.id),F=JF==='act'&&act.length?act:JF&&cur(JF)?[JF]:IDX.map(x=>x.id),usa=ds.c&&cur(ds.c)?[ds.c]:mez(F).slice(0,m==='jefe'?1:m==='par'?6:8);
  if(R)clearInterval(R.tm);if(!await trae(usa))return;
  const base={m,g:m,nota:0,i:0,a:[],cb:0,x0:xp(),t0:Date.now()};
  if(m==='par'){
    // cada ronda sale de una misma lección, para que los conceptos tengan contexto
    const ro=[],vis=new Set(),lec=[];
    for(const lim of[80,125]){if(ro.length>=3)break;lec.length=0;
      for(const c of usa){const by={};for(const k of D[c].c)if(k.b.length===1&&k.b[0][1].length<=lim&&k.b[0][1].length>=8&&k.f.length<=40&&!/\?$/.test(k.f))(by[k.l]??=[]).push(k);
        for(const[l,ks]of Object.entries(by)){const tx=new Set(),g=mez(ks).filter(k=>{const b=nor(k.b[0][1]);if(tx.has(b))return false;tx.add(b);return true}).slice(0,5);if(g.length>=4&&!vis.has(l))lec.push([c,g.map(k=>k.id),l])}}
      const cv=new Set();for(const pas of[1,0])for(const x of mez(lec)){if(ro.length>=3)break;if(vis.has(x[2])||(pas&&cv.has(x[0])))continue;cv.add(x[0]);vis.add(x[2]);ro.push(x)}}
    if(!ro.length)return toast('Este curso no tiene parejas suficientes. Prueba con otro.');
    R={...base,ro,it:[],err:0,h:0,pen:0,ms:0};RN.hidden=false;document.body.classList.add('foco');R.ult=performance.now();R.tm=setInterval(tic,100);return ronda()}
  if(m==='jefe'){const c=usa[0],q0=mez(D[c].q),cc=cuenta(),k=q=>S.q[c+':'+q.id],qs=[...q0.filter(q=>k(q)&&k(q)[0]<2),...q0.filter(q=>!k(q)),...q0.filter(q=>k(q)&&k(q)[0]>=2)].slice(0,18),it=mez(qs).map(q=>[c,'q',q.id]),hp=Math.min(10,qs.length);
    R={...base,c,t:'Jefe final',it,o:it.map(orden),v:3,hp,hm:hp,ini:{[c]:cc[c].p}};SON.fx('rugido',.8);return abre()}
  const corta=q=>q.q.length<=170&&q.o.every(o=>o[0].length<=85);
  let it=mez(usa.flatMap(c=>D[c].q.filter(q=>m!=='reloj'||corta(q)).map(q=>[c,'q',q.id])));
  const nv=it.filter(q=>!S.q[q[0]+':'+q[2]]),vi=it.filter(q=>S.q[q[0]+':'+q[2]]);it=(nv.length>20?mez([...nv.slice(0,45),...vi.slice(0,15)]):it).slice(0,60);
  if(!it.length)return toast('No hay preguntas para este juego.');
  const cc=cuenta();R={...base,t:JU[m],it,o:it.map(orden),v:3,ini:Object.fromEntries([...new Set(it.map(x=>x[0]))].map(c=>[c,cc[c].p])),max:90000,left:90000};
  if(m==='reloj'){R.ult=performance.now();R.sb=99;R.tm=setInterval(tic,100)}abre()}
function tic(){if(!R||R.fin||RN.hidden)return;const t=performance.now(),d=Math.min(400,t-(R.ult||t));R.ult=t;if(R.pau||document.hidden)return;
  if(R.g==='par'){R.ms+=d;const e=$('#nn');if(e)e.textContent=seg(R.ms/1000);return}
  R.left-=d;const s=Math.max(0,Math.ceil(R.left/1000)),e=$('#nn'),b=$('#bp1');if(e)e.textContent=s+' s';if(b)b.style.width=100*Math.max(0,R.left)/R.max+'%';RN.classList.toggle('prisa',s<=10);SON.prisa(s<=15?1.2:1);
  if(s!==R.sb){R.sb=s;if(s<=10&&s>0)SON.bip(1);else if(s<=30&&s%2===0)SON.bip(0)}
  if(R.left<=0){SON.sale();resp=null;fin()}}
let sel=null;
function ronda(){const[c,ks,lx]=R.ro[R.i],d=D[c],K=ks.map(k=>d.cm[k]);sel=null;R.h=0;
  const col=(xs,l)=>xs.map(k=>`<button class="pj" data-pj="${l}" data-k="${k.id}"><span>${l==='a'?esc(k.f.replace(/[,;:]$/,'')):fm(k.b[0][1])}</span></button>`).join('');
  RN.innerHTML=`<div class="rh g"><button data-sale aria-label="Cerrar juego">${ic(I.x,2.6,24)}</button><span class="bar"><i style="width:${100*R.i/R.ro.length}%" id="bp1"></i></span>${ccb()}<span class="nu" id="nn">${seg(R.ms/1000)}</span>${bson()}</div><div class="rb"><div class="rc"><div class="or">${sc(c,100)}<span>${esc(cur(c).c)}, ronda ${R.i+1} de ${R.ro.length}<b style="display:block;color:var(--ink)">${esc(d.lm[lx]?.t||'')}</b></span></div><div class="pp"><div>${col(mez(K),'a')}</div><div>${col(mez(K),'b')}</div></div></div></div><div class="rf"></div>`}
function pareja(b){if(b.disabled||R.pau)return;const l=b.dataset.pj;
  if(!sel||sel.dataset.pj===l){sel?.classList.remove('el');if(sel===b){sel=null;return}sel=b;b.classList.add('el');return SON.toca()}
  const a=sel;sel=null;a.classList.remove('el');
  if(a.dataset.k===b.dataset.k){for(const z of[a,b]){z.classList.add('ok');z.disabled=true}R.cb++;R.h++;const bo=bono(R.cb);bo?SON.racha():SON.ok(R.cb-1);mas(5+bo);dia();rec('cb',R.cb);mis('cb',R.cb,1);punto(b,'+'+(5+bo));const q=$('#cc');q.hidden=R.cb<2;q.innerHTML=ic(I.fue,2.4,19)+R.cb;save();
    $('#bp1').style.width=100*(R.i+R.h/R.ro[R.i][1].length)/R.ro.length+'%';
    if(R.h===R.ro[R.i][1].length){R.pau=1;const y=R;setTimeout(()=>{if(y!==R||RN.hidden)return;y.pau=0;y.ult=performance.now();y.i++;y.i<y.ro.length?ronda():fin()},650)}}
  else{R.err++;R.cb=0;R.ms+=3000;$('#cc').hidden=true;SON.mal();for(const z of[a,b]){z.classList.add('mal');setTimeout(()=>z.classList.remove('mal'),420)}}}
function finPar(){const t=Math.round(R.ms/1000),compl=R.ro.length===3,an=S.rec.par,nr=compl&&rec('par',t),bien=nr||!R.err;if(!R.err&&compl)rec('par0',1);mis('par',1);const gan=xp()-R.x0;
  RN.innerHTML=`<div class="rh"><button data-sale aria-label="Cerrar">${ic(I.x,2.6,24)}</button><span></span>${bson()}</div><div class="rb"><div class="rc en">${FLO(bien?'wow':'feliz',120)}<div class="nt nu">${seg(t)}</div><h2>${nr?'Nuevo récord':'Todas unidas'}</h2><p>${R.err?(R.err===1?'1 error, que sumó 3 segundos.':`${R.err} errores, que sumaron 3 segundos cada uno.`):'Sin ningún error.'} ${nr?(an?`Tu marca anterior era ${seg(an)}.`:''):S.rec.par?`Tu récord es ${seg(S.rec.par)}.`:''}</p><div class="gx nu"><span>${ic(I.est,2.2,20)}+${gan} puntos</span><span>${ic(I.fue,2.2,20)}${n1(racha(),'día seguido','días seguidos')}</span></div></div></div><div class="rf hay"><div><div class="d2"><button style="background:var(--soft2)" data-sale>Listo</button><button class="big" data-run="par">Otra vez</button></div></div></div>`;
  SON.fin(bien?1:.5);if(bien)confeti();premio();save();setTimeout(suelta,900)}

/* ---------- toques ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
  if(t.matches('a.hit,.fb a'))solotx=1;if('clase'in d){CLA_.pon('clase');return pinta()}
  if(d.run){SON.pop();return void empieza(d.run,d)}
  if('flop'in d){FLOP=d.flop;try{localStorage.setItem('bib-flo',FLOP)}catch(e){}SON.fx('racha',1);const y=scrollY;album();scrollTo(0,y);return}
  if(d.lam)return verLam(d.lam);
  if('amb'in d){SON.fx('siren',1);confeti(24);return}
  if('mus'in d){const v=!(SON.on()&&SON.hayMus());if(v&&!SON.on())SON.pon(true);SON.ponMus(v);$$('[data-mus]').forEach(b=>{if(b.classList.contains('sw'))b.setAttribute('aria-checked',v);else{b.classList.toggle('no',!v);b.setAttribute('aria-label',v?'Quitar la música':'Poner música')}});return}
  if('son'in d){SON.pon(!SON.on());if(t.classList.contains('sw'))t.setAttribute('aria-checked',SON.on());else{t.innerHTML=ic(SON.on()?I.son:I.mud,2.2,23);t.setAttribute('aria-label',SON.on()?'Silenciar':'Activar sonidos')}return}
  if(d.jug){JF=d.jug;return ir('jugar')}
  if(d.pj)return pareja(t);
  if('flo'in d){SON.ok(Math.floor(Math.random()*6));t.innerHTML=FLO('feliz',96);t.classList.remove('sa');void t.offsetWidth;t.classList.add('sa');return}
  if('op'in d)return elige(+d.op);if('sig'in d)return sig();if('gira'in d)return gira();
  if('sabe'in d){const[c,,id]=R.it[R.i],ok=d.sabe==='1';R.a[R.i]=[0,ok?1:0];ok?SON.ok(R.cb=(R.cb||0)+1):(R.cb=0,SON.pop());anota('c',c,id,ok);premio();return sig()}
  if('sale'in d){cierra();return pinta(true)}
  if('otra'in d){const it=mez(ante);R={t:'Repetir falladas',m:'otra',nota:0,it,i:0,a:[],o:it.map(orden),t0:Date.now(),x0:xp(),cb:0};const cc=cuenta();R.ini=Object.fromEntries([...new Set(it.map(x=>x[0]))].map(c=>[c,cc[c].p]));S.run=R;return abre()}
  if(d.lista){const[c,l,s]=d.lista.split('|'),k=c+':'+l;if(!S.r[k]?.[0]){S.r[k]=[1,nowm()];dia();SON.hoja();mis('lec',1);premio();save(c)}return ir(s?`l-${c}-${s}`:`c-${c}`)}
  if(d.act){const v=S.act[d.act]?.[0]?0:1;S.act[d.act]=[v,nowm()];save();t.setAttribute('aria-checked',!!v);return}
  if('fs'in d){S.fs=S.fs>=22?16:S.fs+2;keep();$('.ar').style.setProperty('--fs',S.fs+'px');return}
  if(d.bq){bq=$('#bq').value=d.bq;return busca()}
  if(d.pasa)return void pasa(d.pasa);
  if(d.borra==='1'){$('#bor').innerHTML=`<p style="margin-bottom:10px">Se borran lecturas, respuestas y tarjetas ${window.SOLO?'en este equipo':'en todos tus equipos'}. No se puede deshacer.</p><div class="d2"><button style="background:var(--soft2)" data-borra="0">Cancelar</button><button class="n" data-borra="2">Borrar</button></div>`;return}
  if(d.borra==='0')return avance();
  if(d.borra==='2'){Object.assign(S,CERO(),{mi:null,lv:0,run:null});cop={};S.lt=S.z=nowm();sucio.clear();DOCS=null;clearTimeout(tim);clearTimeout(tcm);keep();respalda();for(const k of['bib-sim','bib-prac','bib-gu'])try{localStorage.removeItem(k)}catch(e){}dispatchEvent(new Event('bib-borra'));
    (async()=>{if(!DB)return;try{await DB.doc(`data/users/${UID}/meta`).set(metaDe(S));for(const x of IDX)await DB.doc(`data/users/${UID}/${x.id}`).delete()}catch(e){sucio.add('meta')}})();toast('Avance borrado');return avance()}
});
document.addEventListener('change',e=>{if(e.target.id==='jf'){JF=e.target.value;SON.toca()}});
addEventListener('keydown',e=>{if(RN.hidden||!R)return;if(e.key==='Escape'){cierra();pinta(true);return}
  const b=$$('.op button:not(:disabled)'),n='abcdefgh'.indexOf(e.key.toLowerCase()),m=n>=0&&e.key.length===1?n:+e.key-1;if(b[m])return b[m].click()});
const HE=HERR({V,$,$$,esc,ic,I,n1,fecha,sc,toast,nor,ruta,rec,save,S:()=>S});
const SIM_=SIMU({V,$,$$,esc,ic,I,n1,sc,toast,ruta,rec,save,premio:()=>{premio();setTimeout(suelta,900)},S:()=>S});
const CLA_=CLASE({V,$,$$,esc,fm,ic,I,n1,sc,mez,orden,D,cur,anota,mas,mis,rec,dia,premio,save,nowm,xp,confeti,toast,ir,S:()=>S,libre:()=>RN.hidden,texto:()=>pinta(),album:lams,sim:(id,t)=>id==='frm'||id==='enf'?ASIM[t]:''});
const GU_=GUARDIA({V,$,$$,esc,fm,ic,I,n1,mez,D,trae,rec,mas,mis,dia,premio,save,racha,xp,S:()=>S,confeti,toast,ir,cur,AMB,libre:()=>RN.hidden,chispa:CLA_.chispa,voz:CLA_.voz,vista:v=>{vista=v}});
fetch('data/index.json').then(r=>r.json()).then(async x=>{IDX=x;pinta();silen();keep();if(junta(await B0)){keep();refresca()}nube()}).catch(()=>{$('#arr').textContent='No se pudieron abrir los cursos. Revisa tu conexión y vuelve a entrar.'});
}
