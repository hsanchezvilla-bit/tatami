// Música propia, hecha en el momento con el sintetizador del equipo: no usa archivos ni internet.
// MUS(ctx, salida) devuelve toca(paso, hora, estilo, semilla) y dur(estilo). Un paso es media negra; 8 pasos son un compás.
const MUS=(x,sal)=>{
const PRO=[[[0,4,7,11],[-3,0,4,7],[-7,-3,0,4],[-5,-1,2,5]],[[2,5,9,12],[-5,-1,2,5],[0,4,7,11],[-3,0,4,7]],[[-3,0,4,7],[-7,-3,0,4],[0,4,7,11],[-5,-1,2,7]],[[0,4,7,11],[4,7,11,14],[-7,-3,0,4],[-7,-4,0,5]],[[0,4,7,14],[-5,-1,2,9],[-3,0,4,11],[-7,-3,0,7]]];
const ESC=[0,2,4,7,9,12,14,16,19,21,24],hz=q=>261.63*Math.pow(2,q/12);
const eco=x.createDelay(1),re=x.createGain(),lp=x.createBiquadFilter(),ent=x.createGain();lp.type='lowpass';lp.frequency.value=1700;re.gain.value=.3;ent.gain.value=.34;ent.connect(eco);eco.connect(lp);lp.connect(re);re.connect(eco);lp.connect(sal);
let rb=null;const ruido=()=>{if(!rb){rb=x.createBuffer(1,x.sampleRate*.4,x.sampleRate);const c=rb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}return rb};
const nota=(f,T,d,v,w,at,co,ec)=>{const g=x.createGain(),s=x.createOscillator(),b=x.createBiquadFilter();s.type=w;s.frequency.value=f;b.type='lowpass';b.frequency.value=co;g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v,T+at);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(b);b.connect(g);g.connect(sal);if(ec)g.connect(ent);s.start(T);s.stop(T+d+.05)};
const golpe=(T,v)=>{const g=x.createGain(),s=x.createOscillator();s.frequency.setValueAtTime(125,T);s.frequency.exponentialRampToValueAtTime(46,T+.11);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+.2);s.connect(g);g.connect(sal);s.start(T);s.stop(T+.22)};
const roce=(T,d,v,f,tipo)=>{const s=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain();s.buffer=ruido();b.type=tipo||'highpass';b.frequency.value=f;b.Q.value=.8;g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(b);b.connect(g);g.connect(sal);s.start(T);s.stop(T+d+.02)};
const az=(s,n)=>{const v=Math.sin(n*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
const E={casa:{d:.40,sw:.10},clase:{d:.355,sw:.13},juego:{d:.232,sw:0}};
// melodía: un motivo de un compás que se repite, cambia y vuelve (A A' B A')
const motivo=(sem,k)=>{const o=[];let p=3+Math.floor(az(sem,k)*4);for(let i=0;i<8;i++){const r=az(sem,k*40+i);if(i%4===0?r>.12:i%2===0?r>.42:r>.76){p=Math.max(1,Math.min(9,p+Math.round((az(sem,k*70+i)-.5)*4.4)));o.push([i,p])}}return o};
const memo={};const mel=(sem,c)=>{const k=sem+'|'+c;return memo[k]??=motivo(sem,[1,1,2,1][c])};
const cerca=(q,A)=>{let m=A[0],d=99;for(const a of A)for(const o of[0,12,24]){const e=Math.abs(a+o-q);if(e<d){d=e;m=a+o}}return m};
function toca(n,T,es,sem){const{d,sw}=E[es]||E.clase,k=n%8,cp=Math.floor(n/8),c=cp%4,vu=Math.floor(cp/4),P=PRO[sem%PRO.length],A=P[c],tr=(sem*5)%7-3,t=T+(k%2?d*sw*2:0),jg=es==='juego';
  if(!jg){
    if(k===0){for(const q of A){nota(hz(q+tr-12),T,d*8.6,.05,'triangle',.5,760);nota(hz(q+tr-12)*1.003,T,d*8.6,.028,'sawtooth',.8,520)}}
    if(vu%4!==0||cp>1){if(k===0)nota(hz(A[0]+tr-24),T,d*3.4,.2,'sine',.02,420);if(k===5&&es==='clase')nota(hz(A[2]+tr-24),t,d*2.1,.13,'sine',.02,420)}
    const calla=vu%4===3&&c<2;if(cp>0&&!calla)for(const[i,p]of mel(sem,c)){if(i!==k)continue;let q=ESC[p]+(c===3&&i>5?ESC[1]:0);if(k%4===0)q=cerca(q,A);const f=hz(q+tr),v=es==='casa'?.075:.09;nota(f,t,.95,v,'sine',.005,3000,1);nota(f*4,t,.14,v*.2,'sine',.003,6000);nota(f*2,t,.4,v*.12,'sine',.004,4000)}
    if(vu%4!==0&&es==='clase'){if(k===0||(k===5&&c%2))golpe(t,.16);if(k===4)roce(T,.09,.03,1900,'bandpass');if(k%2===1)roce(t,.04,.009+.006*az(sem,n%16),7500)}
    else if(es==='clase'&&k===4)roce(T,.05,.008,7000)
  }else{
    if(k%2===0)golpe(T,k%4===0?.24:.12);if(k%4===2)roce(T,.1,.055,1700,'bandpass');roce(T,.03,k%2?.018:.01,8000);
    nota(hz(A[0]+tr-24+(k%4===3?12:0)),T,d*.95,.16,'triangle',.006,700);
    const ar=[0,2,1,3,2,1,3,2][k];nota(hz(A[ar]+tr+(cp%2?12:0)),T,.17,.045,'square',.004,1500);
    if(cp>1)for(const[i,p]of mel(sem,c)){if(i!==k)continue;const q=k%4===0?cerca(ESC[p],A):ESC[p];nota(hz(q+tr+12),T,.34,.065,'triangle',.004,4200,1)}
    if(k===0)for(const q of A)nota(hz(q+tr),T,d*3,.02,'sawtooth',.02,900)}}
return{toca,dur:es=>(E[es]||E.clase).d}};
