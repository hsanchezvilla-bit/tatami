// Sonidos, mascota, confeti y avisos. Nada de esto guarda datos salvo la preferencia de sonido de este equipo.
const SON=(()=>{
let x=null,o=null,on=true,gv=1;try{on=localStorage.getItem('bib-son')!=='0'}catch(e){}
const ini=()=>{if(x)return x.state==='suspended'?x.resume().catch(()=>{}):0;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{x=new A();o=x.createGain();o.gain.value=.5;const k=x.createDynamicsCompressor();o.connect(k);k.connect(x.destination);x.resume?.().catch(()=>{})}catch(e){x=null}};
for(const e of['pointerdown','keydown','touchend'])addEventListener(e,()=>{if(on){ini();if(qui&&!act&&mo)setTimeout(()=>{try{if(!act)aplica()}catch(e){}},90)}},{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(x&&document.hidden)x.suspend().catch(()=>{});else if(x&&on)x.resume().catch(()=>{})});
const ya=()=>on&&x&&x.state!=='closed';
function t(f,a=0,d=.18,v=.3,w='sine',f2=0){const T=x.currentTime+a,g=x.createGain(),s=x.createOscillator();s.type=w;s.frequency.setValueAtTime(f,T);if(f2)s.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v*gv),T+.008);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(g);g.connect(o);s.start(T);s.stop(T+d+.03)}
const m=(f,a=0,v=.32,d=.42)=>{t(f,a,d,v);t(f*4,a,d*.22,v*.28);t(f*2,a,d*.5,v*.12)}; // marimba
let rb=null;function n(a,d,f,f2,v){if(!rb){rb=x.createBuffer(1,x.sampleRate*.5,x.sampleRate);const c=rb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const T=x.currentTime+a,s=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain();s.buffer=rb;s.loop=true;b.type='bandpass';b.Q.value=1.1;b.frequency.setValueAtTime(f,T);b.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v*gv),T+d*.3);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(b);b.connect(g);g.connect(o);s.start(T);s.stop(T+d+.02)}
const P=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093];
const S={
ok:c=>{const i=Math.min(c||0,8);m(P[i]);m(P[i+2],.085)},
mal:()=>{t(311,0,.2,.2,'triangle');t(233,.13,.34,.2,'triangle')},
toca:()=>t(980,0,.045,.09),
pop:()=>t(380,0,.09,.2,'sine',720),
gira:()=>n(0,.2,700,2600,.22),
hoja:()=>{n(0,.24,2400,800,.16);m(783.99,.1,.18,.3);m(1046.5,.19,.18,.4)},
racha:()=>[4,5,7].forEach((i,k)=>m(P[i],k*.07,.3)),
luz:()=>{t(1500,0,.03,.18,'square');[261.63,329.63,392,523.25].forEach(f=>t(f,.05,1.1,.12,'triangle'))},
nivel:()=>{[0,2,3,5,7,8].forEach((i,k)=>m(P[i],k*.085,.32,.5));[523.25,659.25,783.99,1046.5].forEach(f=>t(f,.55,1.1,.1,'triangle'))},
medalla:()=>{[3,5,7].forEach((i,k)=>m(P[i],k*.1,.3,.55));for(let k=0;k<6;k++)t(2100+k*260,.34+k*.045,.12,.05)},
fin:p=>{if(p>=.8){[[3,0],[3,.13],[3,.26],[5,.4],[7,.62],[8,.8]].forEach(([i,a])=>m(P[i],a,.32,.55));[523.25,659.25,783.99].forEach(f=>t(f,.8,1.2,.1,'triangle'))}else{m(P[2],0,.28);m(P[1],.16,.28);m(P[3],.34,.28,.7)}},
bip:a=>t(a?1175:880,0,.09,a?.2:.12),
sale:()=>{t(660,0,.16,.22,'triangle');t(440,.17,.5,.22,'triangle')},
// clases: aparición, cortina, avisos y el sonido de cada lámina
sube:i=>{const k=Math.min(i||0,8);m(P[k],0,.13,.22)},
hoja2:()=>n(0,.2,900,2300,.1),
cort:()=>{n(0,.5,260,2600,.24);[261.63,392,523.25].forEach((f,i)=>t(f,.2+i*.07,.7,.1,'triangle'))},
ojo:()=>{[0,.17].forEach(a=>{t(740,a,.12,.18,'triangle');t(1110,a,.1,.05)})},
sello:()=>{t(170,0,.16,.42,'sine',62);n(0,.1,1500,400,.24)},
qrs:a=>t(560+Math.max(0,(a||90)-70)*14,0,.075,.085),
plano:()=>t(690,0,.55,.05),
golpe:()=>{t(105,0,.1,.5,'sine',52);n(0,.05,420,200,.12)},
rayo:()=>{t(520,0,.22,.16,'sawtooth',1500);n(.16,.16,1800,400,.28)},
rugido:()=>{t(150,0,.42,.26,'sawtooth',68);t(96,.05,.4,.26,'square',52);n(0,.3,500,180,.2)},
cae:()=>{for(let k=0;k<6;k++)t(420-k*55,k*.09,.12,.22,'square',300-k*45);n(.55,.4,900,120,.4)},
lat:()=>{for(let k=0;k<3;k++){t(118,k*.8,.13,.5,'sine',58);t(96,k*.8+.21,.15,.38,'sine',50)}},
mon:()=>{for(let k=0;k<4;k++)t(932,k*.6,.09,.15)},
aire:()=>{n(0,1.1,420,1300,.17);n(1.25,1.3,1200,380,.14)},
gota:()=>{for(let k=0;k<4;k++)t(900+k%2*160,k*.42,.09,.2,'sine',1900)},
siren:()=>{for(let k=0;k<3;k++){t(620,k*.62,.31,.1,'triangle',930);t(930,k*.62+.31,.31,.1,'triangle',620)}},
ladra:()=>{[0,.26].forEach(a=>{t(430,a,.12,.26,'sawtooth',170);n(a,.1,900,500,.18)})},
papel:()=>{[0,.13,.3].forEach((a,k)=>n(a,.12,3200-k*500,1800,.14))},
tic:()=>{for(let k=0;k<4;k++)t(k%2?1350:1750,k*.36,.03,.16,'square')},
desc:()=>{t(260,0,.75,.1,'sawtooth',1700);t(150,.82,.3,.5,'sine',42);n(.82,.16,2400,300,.4)},
burb:()=>{for(let k=0;k<5;k++)t(280+(k*137)%260,k*.12,.08,.17,'sine',760+(k*91)%400)},
vapor:()=>n(0,1.1,2600,5200,.13),
ring:()=>{for(let k=0;k<2;k++)for(let j=0;j<6;j++)t(j%2?1046.5:1318.5,k*.75+j*.07,.07,.11,'triangle')}};
/* música de fondo: MUS la compone; aquí se decide cuál suena, a qué volumen y cuándo parar */
let mo=true,mg=null,me=null,mt=0,sg=0,st=0,act=null,qui=null,bajo=false,prisa=1;try{mo=localStorage.getItem('bib-mus')!=='0'}catch(e){}
const VOL={casa:.72,clase:1,juego:.85};
const nivelM=(s=.4)=>{if(mg){const v=act&&mo?VOL[act.es]*(bajo?.42:1):.0001;mg.gain.cancelScheduledValues(x.currentTime);mg.gain.setTargetAtTime(v,x.currentTime,s)}};
function pulso(){if(!act||x.state!=='running')return;if(st<x.currentTime)st=x.currentTime+.06;while(st<x.currentTime+.7){me.toca(sg++,st,act.es,act.sem);st+=me.dur(act.es)/prisa}}
function aplica(){if(!x)return;if(!qui||!mo||!on){if(act){act=null;nivelM(.18);const m=mt;mt=0;clearInterval(m)}return}
  if(act&&act.k===qui.k){nivelM();return}
  if(!mg){mg=x.createGain();mg.gain.value=.0001;mg.connect(o);me=MUS(x,mg)}
  const nue=()=>{if(!qui||!mo)return;act={...qui};sg=0;prisa=1;st=x.currentTime+.08;nivelM(.5);clearInterval(mt);mt=setInterval(pulso,160);pulso()};
  if(act){mg.gain.cancelScheduledValues(x.currentTime);mg.gain.setTargetAtTime(.0001,x.currentTime,.12);act=null;clearInterval(mt);mt=setTimeout(nue,420)}else nue()}
const semi=t=>[...String(t)].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7);
const R={on:()=>on,pon:v=>{on=v;try{localStorage.setItem('bib-son',v?'1':'0')}catch(e){}if(v){ini();x?.resume?.().catch(()=>{});setTimeout(()=>{R.pop();aplica()},60)}else if(x)x.suspend().catch(()=>{})},mus:(es,id)=>{qui=es?{es,sem:semi(id||'casa'),k:es+'|'+(id||'')}:null;try{aplica()}catch(e){}},baja:v=>{if(bajo!==!!v){bajo=!!v;try{nivelM()}catch(e){}}},prisa:v=>{prisa=v},hayMus:()=>mo,ponMus:v=>{mo=!!v;try{localStorage.setItem('bib-mus',mo?'1':'0')}catch(e){}ini();try{aplica()}catch(e){}},fx:(k,v=1,a)=>{if(ya()&&S[k]){gv=v;try{S[k](a)}catch(e){}gv=1}}};
for(const k in S)R[k]=a=>{if(ya())try{S[k](a)}catch(e){}};
return R})();

// Flo: la llama de la lámpara de enfermería.
// lo que Flo lleva puesto se elige en Colección y queda en este equipo
let FLOP='';try{FLOP=localStorage.getItem('bib-flo')||''}catch(e){}
const FLOACC={gorro:'<path d="M31 55q19-9 38 0l-3-17q-16-7-32 0z" fill="#fff" stroke="#0c2b33" stroke-width="2.500" stroke-linejoin="round"/><path d="M50 39v10M45 44h10" stroke="#e24a26" stroke-width="4" stroke-linecap="round"/>',nav:'<path d="M28 58q4-34 34-36 14 2 20 18-12-6-16-2 2 10 5 19z" fill="#e24a26"/><rect x="25" y="53" width="50" height="10" rx="5" fill="#fff"/><circle cx="83" cy="43" r="6" fill="#fff"/>',lentes:'<g fill="rgba(191,230,234,.55)" stroke="#0c2b33" stroke-width="3"><circle cx="41" cy="72" r="8.500"/><circle cx="59" cy="72" r="8.500"/></g><path d="M49.500 71h1M32 70l-8-3M68 70l8-3" stroke="#0c2b33" stroke-width="3" stroke-linecap="round"/>',masc:'<path d="M35 78q15-7 30 0v9q-15 13-30 0z" fill="#fff" stroke="#8fa9ae" stroke-width="2"/><path d="M35 80l-9-6M65 80l9-6M41 83h18M41 87.500h18" stroke="#8fa9ae" stroke-width="2" fill="none"/>',fono:'<path d="M30 88q-2 14 12 14M70 88q2 10-6 13" fill="none" stroke="#0c2b33" stroke-width="3.500" stroke-linecap="round"/><path d="M30 90q20 14 40 0" fill="none" stroke="#1d8a96" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="101" r="5" fill="#8fa9ae" stroke="#0c2b33" stroke-width="2"/>',audi:'<path d="M24 74q0-32 26-32t26 32" fill="none" stroke="#0c2b33" stroke-width="5" stroke-linecap="round"/><rect x="17" y="68" width="12" height="20" rx="6" fill="#1d8a96"/><rect x="71" y="68" width="12" height="20" rx="6" fill="#1d8a96"/>',corona:'<path d="M31 56l-4-24 12 10 11-16 11 16 12-10-4 24q-19-7-38 0z" fill="#ffc53d" stroke="#d18f0c" stroke-width="2.500" stroke-linejoin="round"/><circle cx="50" cy="45" r="3.500" fill="#e24a26"/>'};
const FLOCAP='<path d="M20 62q30-10 60 0l16 40q-46 10-92 0z" fill="#e24a26"/><path d="M4 102q46 10 92 0" fill="none" stroke="#b93217" stroke-width="3"/>';
const FLO=(h='normal',s=96,ac=FLOP)=>{const d=h==='dormida',A=d?'#b98a6a':'#ff7d3a',B=d?'#dcb98d':'#ffc53d',C=d?'#efdcc0':'#fff3cf',K='#0c2b33';
const ojo={normal:`<circle cx="41" cy="72" r="3.8" fill="${K}"/><circle cx="59" cy="72" r="3.8" fill="${K}"/><circle cx="42.300" cy="70.700" r="1.200" fill="#fff"/><circle cx="60.300" cy="70.700" r="1.200" fill="#fff"/>`,feliz:`<path d="M36.500 73q4.500-6.500 9 0M54.500 73q4.500-6.500 9 0" fill="none" stroke="${K}" stroke-width="3.200" stroke-linecap="round"/>`,triste:`<circle cx="41" cy="73" r="3.600" fill="${K}"/><circle cx="59" cy="73" r="3.600" fill="${K}"/><path d="M35 67.500l8-3M65 67.500l-8-3" stroke="${K}" stroke-width="2.400" stroke-linecap="round"/>`,wow:`<circle cx="41" cy="71" r="5" fill="${K}"/><circle cx="59" cy="71" r="5" fill="${K}"/><circle cx="42.800" cy="69" r="1.800" fill="#fff"/><circle cx="60.800" cy="69" r="1.800" fill="#fff"/>`,dormida:`<path d="M36.500 72q4.500 4 9 0M54.500 72q4.500 4 9 0" fill="none" stroke="${K}" stroke-width="2.800" stroke-linecap="round"/>`}[h];
const boca={normal:`<path d="M45 80q5 4.500 10 0" fill="none" stroke="${K}" stroke-width="2.800" stroke-linecap="round"/>`,feliz:`<path d="M42.500 79h15q-1.500 9-7.500 9t-7.500-9z" fill="${K}"/><path d="M46 85.500q4-3 8 0-1.500 2.500-4 2.500t-4-2.500z" fill="#ff7d5a"/>`,triste:`<path d="M45.500 84q4.500-4 9 0" fill="none" stroke="${K}" stroke-width="2.800" stroke-linecap="round"/>`,wow:`<ellipse cx="50" cy="83" rx="4.500" ry="5.500" fill="${K}"/>`,dormida:`<path d="M47 81h6" stroke="${K}" stroke-width="2.600" stroke-linecap="round"/>`}[h];
return`<svg class="flo f-${h}" width="${s}" height="${Math.round(s*1.04)}" viewBox="0 0 100 104" aria-hidden="true">${ac==='capa'?FLOCAP:''}<g class="ll"><path d="M52 3c4 19 32 31 32 62 0 22-15 36-34 36S16 87 16 65c0-15 8-23 14-33 2 9 7 12 11 10-3-15 3-29 11-39z" fill="${A}"/><path d="M50 30c5 14 24 20 24 41 0 17-11 27-24 27S26 88 26 71c0-17 18-24 24-41z" fill="${B}"/></g><ellipse cx="50" cy="77" rx="19" ry="18" fill="${C}"/>${h==='dormida'?'':'<circle cx="34.500" cy="79" r="3.200" fill="#ff9d7a" opacity=".75"/><circle cx="65.500" cy="79" r="3.200" fill="#ff9d7a" opacity=".75"/>'}${ojo}${boca}${h==='dormida'?'':FLOACC[ac]||''}${h==='wow'||h==='feliz'?'<g fill="#ffc53d"><path d="M8 24l2.500 6 6 2.500-6 2.500L8 41l-2.500-6-6-2.500 6-2.500z"/><path d="M92 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>':''}</svg>`};

// Logo: libro abierto con la llama y la cruz.
const LOGO=(s=40)=>`<svg class="lg" width="${s}" height="${s}" viewBox="0 0 512 512" role="img" aria-label="Biblioteca de Enfermería"><rect width="512" height="512" rx="116" fill="#0b4653"/>${LOGO_IN}</svg>`;
const LOGO_IN='<path d="M256 452c-44-34-120-46-196-34V252l24-8v138c66-8 130 2 172 34 42-32 106-42 172-34V244l24 8v166c-76-12-152 0-196 34z" fill="#ff7d5a"/><path d="M256 416c-42-32-106-42-172-34V222c66-10 130 2 172 36z" fill="#fff6e6"/><path d="M256 416c42-32 106-42 172-34V222c-66-10-130 2-172 36z" fill="#f3dfc2"/><path d="M116 276c34-2 70 4 104 20M116 322c34-2 70 4 104 20" fill="none" stroke="#c9b08c" stroke-width="13" stroke-linecap="round"/><path d="M288 330h28l14-38 22 62 14-24h30" fill="none" stroke="#e24a26" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M260 34c10 46 84 74 84 148 0 52-38 86-88 86s-88-34-88-86c0-36 20-56 34-80 6 22 18 30 28 24-8-36 8-68 30-92z" fill="#ff8a4a"/><path d="M256 104c12 32 58 48 58 94 0 38-26 62-58 62s-58-24-58-62c0-40 44-56 58-94z" fill="#ffc53d"/><path d="M256 168v64M224 200h64" stroke="#0b4653" stroke-width="25" stroke-linecap="round"/>';

const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function confeti(n=120){if(calmo())return;document.querySelector('.cft')?.remove();const c=document.createElement('canvas');c.className='cft';const W=c.width=innerWidth,H=c.height=innerHeight,g=c.getContext('2d');document.body.append(c);
const K=['#ffc53d','#ff7d5a','#63b98a','#1d8a96','#bfe6ea','#fff6e6'],P=[...Array(n)].map((_,i)=>({x:W/2+(Math.random()-.5)*W*.5,y:H*.34,a:-Math.PI/2+(Math.random()-.5)*2.3,v:7+Math.random()*9,s:6+Math.random()*7,r:Math.random()*6,w:(Math.random()-.5)*.3,k:K[i%6],c:i%4===0}));for(const p of P){p.vx=Math.cos(p.a)*p.v;p.vy=Math.sin(p.a)*p.v}
let t0=0,ul=0;(function f(t){t0||=t;const e=t-t0,dt=Math.min(2.5,(t-(ul||t))/16.7)||1;ul=t;g.clearRect(0,0,W,H);g.globalAlpha=Math.max(0,Math.min(1,(2400-e)/600));for(const p of P){p.vy+=.3*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.k;if(p.c){g.beginPath();g.arc(0,0,p.s/2.4,0,7);g.fill()}else g.fillRect(-p.s/2,-p.s/3.4,p.s,p.s/1.7*Math.abs(Math.cos(p.r*1.7))+1);g.restore()}e<2400&&c.isConnected?requestAnimationFrame(f):c.remove()})(performance.now())}
