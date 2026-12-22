/* Transcripción en el dispositivo: Whisper base (int8) sobre ONNX Runtime Web. Nada de audio sale del teléfono o la tablet. */
const NODE=typeof process!=='undefined'&&process.versions&&process.versions.node&&typeof importScripts==='undefined';
const FILES=[['enc.onnx',23201297],['dec.onnx',53693315],['ort-wasm-simd-threaded.wasm',14848852],['vocab.json',0]];
const CACHE='examen-voz-1',SR=16000,NF=3000,HOP=160,NFFT=400,NM=80,L=6,EOT=50257,TS0=50364;
const SUP=[1,2,7,8,9,10,14,25,26,27,28,29,31,58,59,60,61,62,63,90,91,92,93,359,503,522,542,873,893,902,918,922,931,1350,1853,1982,2460,2627,3246,3253,3268,3536,3846,3961,4183,4667,6585,6647,7273,9061,9383,10428,10929,11938,12033,12331,12562,13793,14157,14635,15265,15618,16553,16604,18362,18956,20075,21675,22520,26130,26161,26435,28279,29464,31650,32302,32470,36865,42863,47425,49870,50254,50258,50358,50359,50360,50361,50362];
let ORT,enc,dec,vocab,ready=null;
/* ---- mel ---- */
const HANN=Float32Array.from({length:NFFT},(_,i)=>.5*(1-Math.cos(2*Math.PI*i/NFFT)));
const COS=Float64Array.from({length:NFFT},(_,i)=>Math.cos(2*Math.PI*i/NFFT)),SIN=Float64Array.from({length:NFFT},(_,i)=>Math.sin(2*Math.PI*i/NFFT));
function fft(x,n,st,off){ // reales de entrada; devuelve [re,im] de n puntos
  const re=new Float64Array(n),im=new Float64Array(n);
  if(n%2){const k0=NFFT/n;for(let k=0;k<n;k++){let a=0,b=0;for(let i=0;i<n;i++){const j=(k*i%n)*k0,v=x[off+i*st];a+=v*COS[j];b-=v*SIN[j]}re[k]=a;im[k]=b}return[re,im]}
  const h=n/2,[er,ei]=fft(x,h,st*2,off),[or,oi]=fft(x,h,st*2,off+st),k0=NFFT/n;
  for(let k=0;k<h;k++){const c=COS[k*k0],s=-SIN[k*k0],r=c*or[k]-s*oi[k],i=c*oi[k]+s*or[k];re[k]=er[k]+r;im[k]=ei[k]+i;re[k+h]=er[k]-r;im[k+h]=ei[k]-i}
  return[re,im]}
const FB=(()=>{const h2m=f=>f<1000?f*3/200:15+Math.log(f/1000)/(Math.log(6.4)/27),m2h=m=>m<15?m*200/3:1000*Math.exp((Math.log(6.4)/27)*(m-15));
  const mx=h2m(8000),p=Array.from({length:NM+2},(_,i)=>m2h(mx*i/(NM+1)));
  return Array.from({length:NM},(_,m)=>{const w=[],n=2/(p[m+2]-p[m]);for(let k=0;k<=200;k++){const f=k*40,v=Math.max(0,Math.min((f-p[m])/(p[m+1]-p[m]),(p[m+2]-f)/(p[m+2]-p[m+1])));if(v>0)w.push([k,v*n])}return w})})();
function mel(pcm){
  const out=new Float32Array(NM*NF).fill(-10),N=pcm.length,fr=new Float64Array(NFFT),nf=Math.min(NF,Math.ceil((N+200)/HOP)+1);let mx=-10;const pw=new Float64Array(201);
  const at=i=>{if(i<0)i=-i;return i<N?pcm[i]:0};
  for(let t=0;t<nf;t++){const s=t*HOP-200;for(let i=0;i<NFFT;i++)fr[i]=at(s+i)*HANN[i];const[r,q]=fft(fr,NFFT,1,0);for(let k=0;k<=200;k++)pw[k]=r[k]*r[k]+q[k]*q[k];
    for(let m=0;m<NM;m++){let a=0;for(const[k,w]of FB[m])a+=pw[k]*w;const v=Math.log10(Math.max(a,1e-10));out[m*NF+t]=v;if(v>mx)mx=v}}
  for(let i=0;i<out.length;i++)out[i]=(Math.max(out[i],mx-8)+4)/4;return out}
/* ---- texto ---- */
const B2=(()=>{const bs=[];for(let i=33;i<127;i++)bs.push(i);for(let i=161;i<173;i++)bs.push(i);for(let i=174;i<256;i++)bs.push(i);const m={};let n=0;for(let b=0;b<256;b++)m[bs.includes(b)?String.fromCharCode(b):String.fromCharCode(256+n++)]=b;return m})();
const detok=ids=>new TextDecoder().decode(Uint8Array.from(ids.filter(i=>i<EOT).flatMap(i=>[...(vocab[i]||'')].map(c=>B2[c]??32))));
/* ---- carga ---- */
async function grab(base,prog){
  const got={};let tot=0,done=0;const need=FILES.map(f=>f[1]).reduce((a,b)=>a+b,0)+650000;
  let c=null;try{c=await caches.open(CACHE)}catch(_){}
  for(const[f,size]of FILES){const u=base+f;let r=c&&await c.match(u);
    if(!r){const n=await fetch(u);if(!n.ok)throw new Error('No pude descargar '+f+' ('+n.status+')');
      const rd=n.body&&n.body.getReader?n.body.getReader():null;let buf;
      if(rd){const ch=[];let l=0;for(;;){const{done:d,value:v}=await rd.read();if(d)break;ch.push(v);l+=v.length;prog&&prog((tot+l)/need)}buf=new Uint8Array(l);let o=0;for(const x of ch){buf.set(x,o);o+=x.length}}else buf=new Uint8Array(await n.arrayBuffer());
      if(size&&buf.length!==size)throw new Error('Descarga incompleta de '+f);
      if(c)try{await c.put(u,new Response(buf,{headers:{'content-type':f.endsWith('json')?'application/json':f.endsWith('wasm')?'application/wasm':'application/octet-stream','content-length':String(buf.length)}}))}catch(_){}
      got[f]=buf}else got[f]=new Uint8Array(await r.arrayBuffer());
    tot+=got[f].length;prog&&prog(Math.min(1,tot/need))}
  return got}
async function init(base,prog){
  const g=NODE?Object.fromEntries(FILES.map(([f])=>[f,new Uint8Array(require('fs').readFileSync(base+f))])):await grab(base,prog);
  if(NODE)ORT=require(base+'ort.wasm.min.js');else{importScripts(base+'ort.wasm.min.js');ORT=self.ort}
  ORT.env.wasm.numThreads=1;ORT.env.wasm.wasmPaths=NODE?'file://'+base:base;ORT.env.wasm.wasmBinary=g['ort-wasm-simd-threaded.wasm'].buffer.slice(0);ORT.env.logLevel='error';
  vocab=JSON.parse(new TextDecoder().decode(g['vocab.json']));
  const o={executionProviders:['wasm'],graphOptimizationLevel:'all'};
  enc=await ORT.InferenceSession.create(g['enc.onnx'],o);g['enc.onnx']=null;dec=await ORT.InferenceSession.create(g['dec.onnx'],o)}
const T=(t,d,s)=>new ORT.Tensor(t,d,s);
async function transcribe(pcm,prompt){
  if(pcm.length<SR*.3)return'';let pk=0;for(const v of pcm)pk=Math.max(pk,Math.abs(v));if(pk<.004)return'';
  if(pk<.5){const k=.7/pk;pcm=pcm.map(v=>v*k)}
  const e=await enc.run({input_features:T('float32',mel(pcm),[1,NM,NF])}),hs=e.last_hidden_state;
  const pre=[...(prompt&&prompt.length?[50361,...prompt]:[]),50258,50262,50359,50363];
  let feed={input_ids:T('int64',BigInt64Array.from(pre.map(BigInt)),[1,pre.length]),encoder_hidden_states:hs,use_cache_branch:T('bool',[false],[1])};
  for(let i=0;i<L;i++)for(const w of['decoder','encoder'])for(const k of['key','value'])feed[`past_key_values.${i}.${w}.${k}`]=T('float32',new Float32Array(0),[1,8,0,64]);
  const out=[],cap=Math.min(220,Math.ceil(pcm.length/SR*9)+16);
  for(let n=0;n<cap;n++){
    const r=await dec.run(feed),[,q,V]=r.logits.dims,d=r.logits.data,o=(q-1)*V;
    for(const s of SUP)d[o+s]=-1e9;if(!n){d[o+220]=-1e9;d[o+EOT]=-1e9}
    if(out.length>7)for(let g=0;g+4<out.length;g++){const m=out.length;if(out[g]===out[m-4]&&out[g+1]===out[m-3]&&out[g+2]===out[m-2]&&out[g+3]===out[m-1]&&g+4<m)d[o+out[g+4]]=-1e9}
    let b=0,bv=-1e30;for(let i=0;i<TS0;i++){const v=d[o+i];if(v>bv){bv=v;b=i}}
    if(b>=EOT)break;out.push(b);
    const nf={input_ids:T('int64',BigInt64Array.from([BigInt(b)]),[1,1]),encoder_hidden_states:hs,use_cache_branch:T('bool',[true],[1])};
    for(let i=0;i<L;i++)for(const k of['key','value']){nf[`past_key_values.${i}.decoder.${k}`]=r[`present.${i}.decoder.${k}`];nf[`past_key_values.${i}.encoder.${k}`]=n?feed[`past_key_values.${i}.encoder.${k}`]:r[`present.${i}.encoder.${k}`]}
    feed=nf}
  return detok(out).trim()}
if(NODE)module.exports={init,transcribe,mel};
else{let q=Promise.resolve();
  onmessage=ev=>{const m=ev.data;
    if(m.t==='init'){ready=ready||init(m.base,p=>postMessage({t:'prog',p})).then(()=>postMessage({t:'ready'}),e=>{ready=null;postMessage({t:'fail',e:String(e&&e.message||e)})})}
    else if(m.t==='pcm'){q=q.then(async()=>{try{await ready;const s=performance.now(),x=await transcribe(m.pcm,m.prompt);postMessage({t:'text',id:m.id,x,ms:performance.now()-s})}catch(e){postMessage({t:'text',id:m.id,x:'',err:String(e&&e.message||e)})}})}}}
