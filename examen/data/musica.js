/* Música de la app: composiciones propias que se generan en el momento, así no hay archivos que bajar ni un bucle que se repita igual */
(function(){
const F=m=>440*Math.pow(2,(m-69)/12),R=(a,b)=>a+Math.random()*(b-a),E=L=>L[Math.floor(Math.random()*L.length)],P=p=>Math.random()<p;
/* cada estación: pulso, armonía [bajo,[notas]], escala de la melodía y cómo toca cada dieciseisavo */
const EST={
tranqui:{g:0.9,n:'Tranqui',d:'Suave, para leer',bpm:74,sw:.16,esc:[60,62,64,67,69,72,74,76],pr:[[[50,[53,57,60,64]],[43,[53,57,59,64]],[48,[52,55,59,62]],[45,[52,55,60,64]]],[[41,[52,57,60,64]],[40,[55,59,62,67]],[50,[53,57,60,64]],[43,[53,57,59,62]]]],mel:.55,
 t(s,i,t,ac,o){const c=ac[1];if(i===0)s.piano(t,c,o.neg*3.4,.12);if(i===10&&P(.5))s.piano(t,c.slice(1),o.neg*1.1,.07);if(i===6&&P(.35))s.piano(t,[c[c.length-1]+12],o.neg*1.2,.06);
  if(o.bat){if(i===0||i===10||(i===7&&P(.4)))s.bombo(t,i?.24:.34,105,48,.2);if(i===4||i===12)s.caja(t,.2,.13,1700);if(i%2===0)s.plato(t,(i%4===2?.09:.055)*R(.7,1.1),.045)}
  if(i===0)s.bajo(t,ac[0],o.neg*1.6,.16);if(i===10)s.bajo(t,ac[0]+(P(.5)?7:0),o.neg*.8,.12)},voz:(s,t,m,d)=>s.campana(t,m,d*1.6,.12)},
rumba:{g:0.48,n:'Rumba',d:'Guitarra y palmas',bpm:106,sw:.04,esc:[64,65,68,69,71,72,74,76,77],pr:[[[45,[57,60,64,69,72]],[43,[55,59,62,67,71]],[41,[53,57,60,65,69]],[40,[52,56,59,64,68]]],[[50,[57,62,65,69,74]],[45,[57,60,64,69,72]],[40,[56,59,62,64,68]],[45,[57,60,64,69,72]]]],mel:.72,
 t(s,i,t,ac,o){const c=ac[1],r={0:[1,.9,1],3:[-1,.42,.5],4:[1,.55,.12],6:[-1,.7,.6],8:[1,.5,.5],10:[-1,.72,.6],12:[1,.55,.12],14:[-1,.6,.5]}[i];if(r)s.rasgueo(t,c,r[0],.075*r[1],r[2]*o.neg*1.5);
  if(i===0)s.bajo(t,ac[0]-(ac[0]>44?0:0),o.neg*.9,.2);if(i===6)s.bajo(t,ac[0]+7,o.neg*.45,.13);if(i===8||i===14)s.bajo(t,ac[0],o.neg*.5,.15);
  if(o.bat){if(i===0||i===8||i===11)s.bombo(t,i===11?.18:.3,130,70,.14);if(i===4||i===12)s.caja(t,.11,.07,2100);if([2,6,10,14].includes(i)||(o.capa&&[3,7,11,15].includes(i)))s.palma(t,i%4===2?.16:.09)}},voz:(s,t,m,d)=>s.cuerda(t,m,d*2,.13)},
perreo:{g:1.33,n:'Perreo suave',d:'Con más ritmo',bpm:92,sw:0,esc:[57,60,62,64,65,67,69,72],pr:[[[45,[57,60,64]],[41,[57,60,65]],[48,[55,60,64]],[43,[55,59,62]]],[[45,[57,60,64]],[43,[55,59,62]],[41,[53,57,60]],[40,[52,56,59]]]],mel:.7,
 t(s,i,t,ac,o){if(o.bat){if(i%4===0)s.bombo(t,.32,125,50,.17);if([3,6,11,14].includes(i))s.caja(t,i===6||i===14?.26:.19,.1,1850);if(i%2===0)s.plato(t,.07*R(.7,1.2),.03);if(o.capa&&i%4===2)s.palma(t,.12)}
  if([0,3,6,8,11,14].includes(i))s.bajo(t,ac[0]-(ac[0]>45?12:0),o.neg*.5,i===0?.17:.12);if([0,6,12].includes(i))s.pulsa(t,ac[1].map(x=>x+12),o.neg*.7,.06)},voz:(s,t,m,d)=>s.campana(t,m+12,d*1.3,.12)},
guaracha:{g:1.29,n:'Guaracha',d:'Electrónica, para jugar',bpm:126,sw:0,esc:[65,68,70,72,73,75,77,80],pr:[[[41,[56,60,65]],[41,[56,60,65]],[37,[56,61,65]],[39,[55,58,63]]],[[41,[56,60,65]],[39,[55,58,63]],[37,[53,56,61]],[36,[52,55,60]]]],mel:.82,
 t(s,i,t,ac,o){if(o.bat){if(i%4===0)s.bombo(t,.34,150,50,.16);if(i%4===2)s.plato(t,.12,.05);if([3,6,10,11,14].includes(i))s.tambor(t,i===10||i===3?250:370,.15);if(i===4||i===12)s.palma(t,.18);if(o.capa&&i%2)s.plato(t,.06,.022)}
  if(i%4===2||i===7||i===15)s.bajo(t,ac[0]-(ac[0]>40?0:0),o.neg*.4,.14);if([0,3,6].includes(i))s.pulsa(t,ac[1].map(x=>x+12),o.neg*.32,.06)},voz:(s,t,m,d)=>s.corneta(t,m,d*.8,.085)},
lluvia:{g:0.72,n:'Lluvia',d:'Casi solo ambiente',bpm:58,sw:0,llu:1,esc:[60,64,67,69,71,74,76],pr:[[[45,[57,64,67,71]],[41,[57,60,64,69]],[48,[55,60,64,71]],[43,[55,59,62,69]]]],mel:.3,t(s,i,t,ac,o){if(i===0)s.colchon(t,ac[1],o.neg*4.2,.05)},voz:(s,t,m,d)=>s.piano(t,[m],d*3,.085)},
/* solo para comprimir: un golpe por compresión, 110 por minuto */
codigo:{g:0.93,n:'Código azul',oc:1,bpm:110,sw:0,esc:[50,53,57,60],pr:[[[38,[50,53,57]],[38,[50,53,58]],[36,[48,52,55]],[37,[49,52,55]]]],mel:0,t(s,i,t,ac,o){if(i%4===0){s.bombo(t,.42,150,55,.18);s.tambor(t,330,.12);s.bajo(t,ac[0],o.neg*.4,.12)}if(i%4===2)s.plato(t,.1,.04);if(i%2)s.plato(t,.04,.02);if(i===0)s.colchon(t,ac[1],o.neg*4.1,.035)}}};
/* ritmos posibles de una frase de dos compases, en dieciseisavos */
const FR=[[0,3,6,10,16,19,22],[0,4,6,8,14,16,20,24],[2,6,8,12,18,22,24],[0,6,8,16,22,24,28],[4,6,8,10,16,20,22,24],[0,8,11,14,16,24]];
function motor(ctx,sal){
  /* cadena: instrumentos → filtro (se tapa un segundo al fallar) → volumen → compresor */
  const en=ctx.createGain(),fi=ctx.createBiquadFilter(),vo=ctx.createGain(),co=ctx.createDynamicsCompressor(),re=ctx.createConvolver(),rg=ctx.createGain();fi.type='lowpass';fi.frequency.value=9000;fi.Q.value=.3;co.threshold.value=-20;co.ratio.value=3.5;co.attack.value=.006;co.release.value=.22;vo.gain.value=0;rg.gain.value=.24;
  en.connect(fi);fi.connect(vo);vo.connect(co);co.connect(sal);const sr=ctx.sampleRate,ir=ctx.createBuffer(2,sr*1.9|0,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=0;i<d.length;i++){y+=.34*((Math.random()*2-1)-y);d[i]=y*Math.pow(1-i/d.length,2.8)}}re.buffer=ir;re.connect(rg);rg.connect(fi);
  const ru=ctx.createBuffer(1,sr*2,sr),dn=ru.getChannelData(0);for(let i=0;i<dn.length;i++)dn[i]=Math.random()*2-1;
  /* cuerda pulsada (Karplus-Strong) en seis alturas; las demás salen cambiando la velocidad */
  const CU={};[40,45,50,55,60,66,72].forEach(m=>{const f=F(m),N=Math.round(sr/f),L=sr*1.7|0,b=ctx.createBuffer(1,L,sr),d=b.getChannelData(0),q=new Float32Array(N);let p=0;for(let i=0;i<N;i++){p+=.55*((Math.random()*2-1)-p);q[i]=p}let k=0,ant=0;for(let i=0;i<L;i++){const v=q[k];d[i]=v*1.5;q[k]=.996*(.5*v+.5*q[(k+1)%N]);k=(k+1)%N}for(let i=0;i<200;i++)d[L-1-i]*=i/200;CU[m]=[b,sr/N]});
  const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
  const osc=(t,f,d,v,ty='sine',a=.004,des=en,rev=0)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);env(g,t,v,a,d);o.connect(g);g.connect(des);if(rev)g.connect(re);o.start(t);o.stop(t+a+d+.03);return o};
  const rui=(t,d,v,ty,f,q=.8,rev=0,a=.001)=>{const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=ru;b.type=ty;b.frequency.value=f;b.Q.value=q;env(g,t,v,a,d);s.connect(b);b.connect(g);g.connect(en);if(rev)g.connect(re);s.start(t,Math.random()*1.5,a+d+.05)};
  const S={
   bombo(t,v,f0,f1,d){const o=osc(t,f0,d,v,'sine',.002);o.frequency.exponentialRampToValueAtTime(f1,t+.075)},
   caja(t,v,d,f){rui(t,d,v*1.6,'bandpass',f,.7,1);osc(t,190,.06,v*.6,'triangle',.001)},plato(t,v,d){rui(t,d,v*1.5,'highpass',7200,.5)},
   palma(t,v){[0,.011,.023].forEach((x,i)=>rui(t+x,i===2?.085:.012,v*(i===2?1.3:.9),'bandpass',1350,1.1,i===2))},tambor(t,f,v){const o=osc(t,f*1.5,.13,v,'sine',.001,en,1);o.frequency.exponentialRampToValueAtTime(f,t+.04);rui(t,.02,v*.5,'bandpass',2400,1)},
   bajo(t,m,d,v){while(m>47)m-=12;osc(t,F(m),d,v,'triangle',.008);osc(t,F(m)*2,d*.5,v*.22,'sine',.006)},
   piano(t,L,d,v){L.forEach((m,i)=>{const x=t+i*.012,f=F(m),c=ctx.createOscillator(),q=ctx.createOscillator(),qg=ctx.createGain(),g=ctx.createGain();c.frequency.value=f;q.frequency.value=f*2;qg.gain.setValueAtTime(f*1.9,x);qg.gain.exponentialRampToValueAtTime(f*.25,x+.9);q.connect(qg);qg.connect(c.frequency);env(g,x,v,.006,d);c.connect(g);g.connect(en);g.connect(re);c.start(x);q.start(x);c.stop(x+d+.05);q.stop(x+d+.05)})},
   campana(t,m,d,v){osc(t,F(m),d,v,'sine',.004,en,1);osc(t,F(m)*2.005,d*.55,v*.32,'sine',.003,en,1);osc(t,F(m)*4.02,d*.2,v*.12,'sine',.002)},
   cuerda(t,m,d,v){let k=Object.keys(CU).map(Number).reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=CU[k][0];s.playbackRate.value=F(m)/CU[k][1];g.gain.setValueAtTime(v*3,t);g.gain.setTargetAtTime(.0001,t+d*.6,.07);s.connect(g);g.connect(en);g.connect(re);s.start(t);s.stop(t+Math.min(1.6,d+.35))},
   rasgueo(t,L,s,v,d){(s>0?L:L.slice().reverse().slice(0,4)).forEach((m,i)=>S.cuerda(t+i*.009,m,d,v*(1-i*.05)))},
   pulsa(t,L,d,v){L.forEach(m=>osc(t,F(m),d,v,'triangle',.004,en,1))},
   corneta(t,m,d,v){const b=ctx.createBiquadFilter(),g=ctx.createGain();b.type='lowpass';b.frequency.setValueAtTime(2600,t);b.frequency.exponentialRampToValueAtTime(700,t+d+.1);b.connect(en);b.connect(re);[0,6].forEach(c=>{const o=osc(t,F(m),d,v,'sawtooth',.008,b);o.detune.value=c})},
   colchon(t,L,d,v){L.forEach((m,i)=>[-5,5].forEach(c=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=F(m);o.detune.value=c;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(.0001,t+d*1.08);o.connect(g);g.connect(en);g.connect(re);o.start(t);o.stop(t+d*1.1)}))}};
  let am=null;const ambiente=(ll)=>{if(am){try{am.forEach(x=>x.stop())}catch(e){}am=null}const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=ru;s.loop=true;f.type='bandpass';f.frequency.value=ll?1500:3800;f.Q.value=ll?.25:.3;g.gain.value=ll?.085:.0035;s.connect(f);f.connect(g);g.connect(en);s.start();am=[s]};
  let st=null,k=0,paso=0,t0=0,sec=null,mo=null,pr=null,nx=0,capa=0;
  /* una frase corta que se repite con variación, para que se sienta como melodía y no como notas al azar */
  const motivo=()=>{const r=E(FR),n=st.esc.length;let d=2+Math.floor(Math.random()*(n-4));return r.map(x=>{d=Math.max(0,Math.min(n-1,d+E([-2,-1,-1,1,1,2])));return[x,d]})};
  const seccion=()=>{const c=nx++;pr=E(st.pr);mo=motivo();sec={bat:c===0?0:P(.84)?1:0,mel:c===0?0:P(st.mel)?1:0}};
  const pon=(q)=>{st=EST[q];en.gain.value=st.g||1;k=q;paso=0;nx=0;sec=null;ambiente(!!st.llu)};
  const dur=()=>60/st.bpm/4;
  /* deja agendado todo lo que suena antes de «hasta» */
  const agenda=hasta=>{let n=0;while(st&&t0<hasta&&n++<4000){const i=paso%16,co2=Math.floor(paso/16);if(paso%128===0)seccion();const sw=i%2?st.sw*dur():0,t=t0+sw,ac=pr[co2%pr.length],o={neg:60/st.bpm,bat:sec.bat||st.oc,capa};
      st.t(S,i,t,ac,o);if(sec.mel){const c2=Math.floor(paso/32)%4,j=paso%32;mo.forEach(([x,d],q)=>{if(x!==j)return;if(c2===3&&q>mo.length-3)return;let m=st.esc[Math.max(0,Math.min(st.esc.length-1,d+(c2===1&&q>mo.length-3?1:0)))];if(j%8===0){const pc=ac[1].map(z=>z%12);let a=m;for(const z of[0,1,-1,2,-2])if(pc.includes(((m+z)%12+12)%12)){a=m+z;break}m=a}{const pc=ac[1].map(z=>z%12),q0=((m%12)+12)%12;if(!pc.includes(q0)){if(pc.includes((q0+1)%12))m+=1;else if(pc.includes((q0+11)%12))m-=1}}const sg=(mo[q+1]?mo[q+1][0]:x+4)-x;st.voz(S,t,m,Math.min(6,sg)*dur())})}
      if(capa>1&&i%4===0&&!st.llu)S.campana(t+dur()*2,ac[1][(paso/4)%ac[1].length|0]+12,.3,.035);t0+=dur();paso++}};
  return{pon,agenda,S,get est(){return k},get bpm(){return st?st.bpm:0},pulso(){return t0-(paso%4)*dur()},inicio(t){t0=t},vol(v,s=.25){vo.gain.setTargetAtTime(v,ctx.currentTime,s)},vo,capa(n){capa=n},tapa(){const t=ctx.currentTime;fi.frequency.cancelScheduledValues(t);fi.frequency.setTargetAtTime(420,t,.05);fi.frequency.setTargetAtTime(9000,t+.7,.35)},fin(){try{am&&am.forEach(x=>x.stop())}catch(e){}en.disconnect();co.disconnect()}};
}
window.MUSICA={EST,motor};
})();
