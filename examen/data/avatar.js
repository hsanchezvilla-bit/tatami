/* Personajes de la sala: retratos y cuerpo dibujados por código (originales). avatar(id,{m:'mal'|'reg'|'bien',s:px}) · cuerpo(id,opts) */
(function(){
const SK=[['#f7cdaa','#e6ab84','#c98a66'],['#ebb48c','#d3946a','#b0754f'],['#c98d62','#ab6f47','#8a5534'],['#9c6643','#7f4e30','#633a22']];
const MIX={ict:['#e8c763','#cda443','#a88230'],pal:['#efdfd1','#d9c3b1','#b79f8c']};
/* s sexo · e etapa (b bebé, n niño, j joven, a adulto, v mayor) · p piel · h peinado · k pelo · r ropa · f fondo · x siempre · g cuando está mal */
const P={
hta:{s:'h',e:'a',p:1,h:'corto',k:'#3a2c26',r:'#3f6fb5',f:'#ffd9a8',x:['bigote'],g:['fiebre']},
dlp:{s:'m',e:'a',p:0,h:'melena',k:'#7a4a2c',r:'#b5485e',f:'#cfe3ff',x:['lentes']},
obesidad:{s:'m',e:'a',p:1,h:'cola',k:'#2b201d',r:'#e07a3a',f:'#d9f0e2',x:['ancha'],g:['ojeras']},
dm:{s:'h',e:'v',p:1,h:'calvo',k:'#a9a29c',r:'#6c7a4f',f:'#ffe3b8',x:['bigote'],g:['sudor']},
pie:{s:'m',e:'v',p:1,h:'mono',k:'#c9c4bf',r:'#7d5a9c',f:'#fbd7d2',x:['lentes']},
cad:{s:'m',e:'j',p:0,h:'melena',k:'#2a1f2b',r:'#36a3a0',f:'#ffe08a',g:['pal','seca']},
ic:{s:'h',e:'v',p:0,h:'corto',k:'#cfcac5',r:'#8a5a3b',f:'#d2e6f7',x:['cejas'],g:['naricera','cian']},
sca:{s:'h',e:'a',p:2,h:'corto',k:'#231b18',r:'#d8a02b',f:'#ffcfc4',x:['barba'],g:['sudor','pal']},
arritmias:{s:'m',e:'v',p:0,h:'rizos',k:'#d8d3ce',r:'#4c8c6b',f:'#e6dcff',g:['ojeras']},
tvp:{s:'m',e:'j',p:2,h:'mono',k:'#241a17',r:'#dd6f8e',f:'#d8f0f5'},
acv:{s:'h',e:'v',p:1,h:'corto',k:'#8e8883',r:'#44618f',f:'#ffe2c9',g:['droop']},
acvh:{s:'m',e:'v',p:0,h:'rizos',k:'#b9b2ab',r:'#9a4f6d',f:'#d5e2fb',g:['pal','dolor']},
'acvh-pe':{s:'m',e:'a',p:1,h:'melena',k:'#1f1715',r:'#6a8fd0',f:'#ffd6df',g:['dormida','naricera']},
epilepsia:{s:'h',e:'j',p:2,h:'rizos',k:'#1d1614',r:'#e24e35',f:'#d7ecff',g:['dormida']},
neumonia:{s:'m',e:'v',p:0,h:'mono',k:'#e4e0dc',r:'#5f7fa8',f:'#ffe7c7',x:['chal'],g:['fiebre','naricera']},
epoc:{s:'h',e:'v',p:2,h:'gorro',k:'#5b5550',r:'#4b4f57',f:'#dfe7ea',x:['barba'],g:['cian','naricera']},
epa:{s:'m',e:'v',p:1,h:'pixie',k:'#cfc9c4',r:'#a84c4c',f:'#d3e4ff',g:['mascara','sudor']},
apendicitis:{s:'h',e:'j',p:0,h:'jopo',k:'#8a5a34',r:'#2f8f7c',f:'#ffe8a3',g:['dolor']},
biliar:{s:'m',e:'a',p:1,h:'cola',k:'#4a2d20',r:'#f0b429',f:'#ffdccb',g:['dolor','fiebre']},
cirrosis:{s:'h',e:'a',p:1,h:'calvo',k:'#5a4a40',r:'#6a6f86',f:'#e6efc9',x:['barba'],g:['ict','ojeras']},
pancreatitis:{s:'m',e:'a',p:0,h:'pixie',k:'#9c5a32',r:'#4b7bd0',f:'#ffe0ec',x:['ancha'],g:['dolor','sudor']},
gastrico:{s:'h',e:'v',p:2,h:'chupalla',k:'#8b847d',r:'#7c8f4a',f:'#fbe5b0',x:['bigote'],g:['pal']},
colon:{s:'m',e:'v',p:0,h:'pixie',k:'#b6a99f',r:'#8f6ac0',f:'#d9f1ea',x:['lentes'],g:['llanto']},
hbp:{s:'h',e:'v',p:0,h:'calvo',k:'#d9d4cf',r:'#5a86a8',f:'#d7dcff',x:['lentes'],g:['dolor']},
renal:{s:'h',e:'a',p:2,h:'corto',k:'#6d655f',r:'#c86a3c',f:'#cfeef0',x:['cejas'],g:['parpados']},
politrauma:{s:'h',e:'j',p:1,h:'jopo',k:'#1f1816',r:'#30343f',f:'#ffd2c2',g:['collar','pal','rasp']},
cadera:{s:'m',e:'v',p:0,h:'mono',k:'#f0ece8',r:'#5d9a8b',f:'#ffe6d1',x:['aros'],g:['ojeras']},
quemados:{s:'h',e:'a',p:1,h:'corto',k:'#2d2320',r:'#4f6b86',f:'#ffcf9f',g:['hollin','mascara']},
'p-laringitis':{s:'h',e:'n',p:0,h:'jopo',k:'#b9773f',r:'#f2b632',f:'#cfe6ff',g:['fiebre']},
'p-sbo':{s:'m',e:'b',p:1,h:'bebe',k:'#4b342a',r:'#f3a6bd',f:'#e4f3d8',g:['naricera']},
'p-asma':{s:'h',e:'n',p:2,h:'rizos',k:'#241b18',r:'#3aa05a',f:'#ffe2b0',g:['cian']},
'p-neumonia':{s:'m',e:'n',p:0,h:'coletas',k:'#6b3f26',r:'#7c6bd6',f:'#ffd9d0',g:['fiebre']},
'p-shock':{s:'h',e:'b',p:2,h:'bebe',k:'#2a1f1a',r:'#69b7c9',f:'#ffe9bd',g:['pal','dormida']},
'p-diarrea':{s:'m',e:'b',p:0,h:'bebe',k:'#a06a3c',r:'#f28f59',f:'#d6ecff',g:['ojeras','llanto']},
'p-apendicitis':{s:'h',e:'n',p:1,h:'corto',k:'#3a2a22',r:'#d9534a',f:'#d9f2e6',g:['dolor']},
'p-nefrotico':{s:'h',e:'n',p:1,h:'flequillo',k:'#1e1715',r:'#4a90d9',f:'#ffe7ae',g:['parpados']},
'p-shu':{s:'m',e:'n',p:2,h:'coletas',k:'#231916',r:'#e9857b',f:'#dfe3ff',g:['pal','parpados']},
'p-convfebril':{s:'m',e:'b',p:0,h:'bebe',k:'#d29a56',r:'#9ad0c2',f:'#ffd8cf',g:['fiebre','dormida']},
'p-meningitis':{s:'m',e:'b',p:1,h:'bebe',k:'#33251e',r:'#c9a3e6',f:'#ffe8c4',g:['fiebre','llanto']},
'p-tec':{s:'h',e:'n',p:0,h:'flequillo',k:'#c08a4a',r:'#38a3b8',f:'#ffdcae',g:['collar','venda']},
'p-quemaduras':{s:'m',e:'n',p:1,h:'cola',k:'#4a3024',r:'#f0c93d',f:'#d5e9ff',g:['llanto']},
'p-dm1':{s:'h',e:'n',p:3,h:'rizos',k:'#17110f',r:'#5cb85c',f:'#ffe0d0',g:['seca','ojeras']}};
let N=0;
function cabeza(a,m){
  const id='h'+(++N),mal=m==='mal',G=mal?(a.g||[]):[],X=(a.x||[]).concat(G),has=k=>X.includes(k),kid=a.e==='n',bb=a.e==='b';
  const S=has('ict')?MIX.ict:has('pal')&&a.p<2?MIX.pal:SK[a.p],W=has('ancha')?3:0,rx=(bb?30:kid?27:24)+W,ry=bb?27:kid?27:28,cy=bb?58:kid?55:51,ey=cy+(bb?5:kid?4:1),ex=bb?12:kid?11:9.5,K=a.k;
  const H=(d,f)=>`<path d="${d}" fill="${f||K}"/>`,T=cy-ry,L=60-rx,Rr=60+rx,o='#2a2030';
  let back='',front='';
  if(a.h==='melena')back=H(`M${L-5} ${cy+4}C${L-8} ${T-14} ${Rr+8} ${T-14} ${Rr+5} ${cy+4}L${Rr+7} 98Q60 108 ${L-7} 98Z`);
  if(a.h==='cola')back=H(`M${Rr-6} ${T+10}C${Rr+20} ${T+8} ${Rr+20} ${cy+22} ${Rr+6} ${cy+34}C${Rr+10} ${cy+12} ${Rr+4} ${cy} ${Rr-8} ${T+18}Z`);
  if(a.h==='coletas')back=H(`M${L+2} ${cy-6}C${L-20} ${cy-10} ${L-18} ${cy+22} ${L-8} ${cy+26}C${L-6} ${cy+14} ${L} ${cy+8} ${L+4} ${cy+2}Z`)+H(`M${Rr-2} ${cy-6}C${Rr+20} ${cy-10} ${Rr+18} ${cy+22} ${Rr+8} ${cy+26}C${Rr+6} ${cy+14} ${Rr} ${cy+8} ${Rr-4} ${cy+2}Z`);
  if(a.h==='mono')back=`<circle cx="60" cy="${T-5}" r="11" fill="${K}"/>`;
  const cap=(b,f)=>`M${L-2} ${cy+b}C${L-5} ${T-9} ${Rr+5} ${T-9} ${Rr+2} ${cy+b}`+f;
  if(a.h==='corto')front=H(cap(-3,`C${Rr-2} ${cy-12} ${Rr-6} ${T+13} ${Rr-14} ${T+11}Q60 ${T+15} ${L+12} ${T+12}C${L+4} ${T+14} ${L+2} ${cy-12} ${L-2} ${cy-3}Z`));
  if(a.h==='jopo')front=H(cap(-3,`C${Rr-2} ${cy-12} ${Rr-5} ${T+14} ${Rr-12} ${T+12}C62 ${T+18} 52 ${T+4} ${L+9} ${T+16}C${L+4} ${T+18} ${L+2} ${cy-10} ${L-2} ${cy-3}Z`))+H(`M46 ${T+5}C52 ${T-13} 78 ${T-15} 82 ${T+7}C70 ${T} 58 ${T} 46 ${T+5}Z`);
  if(a.h==='flequillo')front=H(cap(2,`L${Rr-4} ${cy-8}Q${Rr-8} ${T+15} ${Rr-12} ${T+17}L70 ${T+18} 64 ${T+16} 56 ${T+19} 48 ${T+16} ${L+6} ${T+19}Q${L+3} ${cy-8} ${L-2} ${cy+2}Z`));
  if(a.h==='melena')front=H(cap(4,`C${Rr-4} ${cy-10} ${Rr-10} ${T+12} 68 ${T+9}C58 ${T+20} ${L+8} ${T+16} ${L-2} ${cy+4}Z`));
  if(a.h==='cola'||a.h==='coletas')front=H(cap(-2,`C${Rr-4} ${cy-12} ${Rr-12} ${T+14} 60 ${T+8}C${L+12} ${T+14} ${L+4} ${cy-12} ${L-2} ${cy-2}Z`))+(a.h==='coletas'?`<circle cx="${L+1}" cy="${cy-6}" r="3.6" fill="${a.r}"/><circle cx="${Rr-1}" cy="${cy-6}" r="3.6" fill="${a.r}"/>`:'');
  if(a.h==='mono')front=H(cap(-2,`C${Rr-3} ${cy-14} ${Rr-14} ${T+11} 60 ${T+9}C${L+14} ${T+11} ${L+3} ${cy-14} ${L-2} ${cy-2}Z`));
  if(a.h==='pixie')front=H(cap(6,`C${Rr-1} ${cy-6} ${Rr-6} ${T+16} ${Rr-16} ${T+10}C58 ${T+22} ${L+10} ${T+17} ${L+4} ${cy-6}Q${L+2} ${cy+4} ${L-2} ${cy+6}Z`));
  if(a.h==='rizos'){let c='';const n=kid?9:10;for(let i=0;i<n;i++){const t=Math.PI*(1.06-i*1.12/(n-1));c+=`<circle cx="${(60+Math.cos(t)*(rx+1)).toFixed(1)}" cy="${(cy-4-Math.sin(t)*(ry-1)).toFixed(1)}" r="${i%2?8.6:7.4}"/>`}front=`<g fill="${K}">${c}<ellipse cx="60" cy="${T+5}" rx="${rx-7}" ry="8"/></g>`}
  if(a.h==='calvo')front=H(`M${L-2} ${cy+2}C${L-6} ${cy-10} ${L-2} ${cy-16} ${L+3} ${cy-16}C${L+1} ${cy-8} ${L+2} ${cy-2} ${L-2} ${cy+2}Z`)+H(`M${Rr+2} ${cy+2}C${Rr+6} ${cy-10} ${Rr+2} ${cy-16} ${Rr-3} ${cy-16}C${Rr-1} ${cy-8} ${Rr-2} ${cy-2} ${Rr+2} ${cy+2}Z`)+`<path d="M${L+10} ${T+8}Q54 ${T+1} 64 ${T+3}" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if(a.h==='bebe')front=H(`M50 ${T+3}C52 ${T-10} 72 ${T-10} 66 ${T+1}C70 ${T-3} 74 ${T+2} 68 ${T+6}C62 ${T+3} 56 ${T+3} 50 ${T+3}Z`);
  if(a.h==='gorro')front=`<path d="M${L-3} ${cy-9}C${L-5} ${T-16} ${Rr+5} ${T-16} ${Rr+3} ${cy-9}Z" fill="#a8453a"/><rect x="${L-5}" y="${cy-15}" width="${2*rx+10}" height="9" rx="4.5" fill="#c65b4c"/><path d="M60 ${T-12}V${cy-16}M48 ${T-9}L46 ${cy-16}M72 ${T-9}L74 ${cy-16}" stroke="#8d362d" stroke-width="1.6"/>`;
  if(a.h==='chupalla')front=H(`M${L-1} ${cy-2}V${cy-12}H${L+4}Z`)+H(`M${Rr+1} ${cy-2}V${cy-12}H${Rr-4}Z`)+`<ellipse cx="60" cy="${cy-13}" rx="${rx+17}" ry="6.5" fill="#e0b867"/><path d="M${L+4} ${cy-15}C${L+4} ${T-6} ${Rr-4} ${T-6} ${Rr-4} ${cy-15}Q60 ${cy-10} ${L+4} ${cy-15}Z" fill="#ecc97d"/><path d="M${L+4} ${cy-17}Q60 ${cy-11} ${Rr-4} ${cy-17}V${cy-21}Q60 ${cy-15} ${L+4} ${cy-21}Z" fill="#7a3b2e"/>`;
  /* rostro */
  const dorm=has('dormida'),dol=has('dolor'),bien=m==='bien',b0=ey-(bb?9:9);
  const eye=(x,d)=>dorm?`<path d="M${x-4} ${ey}Q${x} ${ey+3.4} ${x+4} ${ey}" stroke="${o}" stroke-width="2" fill="none" stroke-linecap="round"/>`:dol?`<path d="M${x-d*3.6} ${ey-3}L${x+d*3} ${ey}L${x-d*3.6} ${ey+3}" stroke="${o}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:bien?`<path d="M${x-4} ${ey+1.4}Q${x} ${ey-4.2} ${x+4} ${ey+1.4}" stroke="${o}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="${ey}" rx="${bb||kid?3.2:2.6}" ry="${bb||kid?3.8:3.1}" fill="${o}"/><circle cx="${x+1}" cy="${ey-1.2}" r="1" fill="#fff"/>${mal?`<path d="M${x-4.6} ${ey-2.6}Q${x} ${ey-5} ${x+4.6} ${ey-2.2}V${ey-5}H${x-4.6}Z" fill="${S[1]}"/>`:''}`;
  const brow=(x,d)=>`<path d="M${x-d*4.6} ${b0+(mal?2:0)}Q${x} ${b0-2.4} ${x+d*4.4} ${b0+(mal?-2.6:.4)}" stroke="${has('cejas')?'#efeae5':bb?S[2]:a.h==='gorro'||a.h==='chupalla'?K:K}" stroke-width="${has('cejas')?3.4:bb?1.6:2.4}" fill="none" stroke-linecap="round"/>`;
  const my=ey+(bb?11:kid?12:14.5),lip=has('cian')?'#6f86c9':'#a4453f';
  let boca=bien?`<path d="M52 ${my-1}Q60 ${my+8} 68 ${my-1}Q60 ${my+2} 52 ${my-1}Z" fill="#fff" stroke="${lip}" stroke-width="1.8" stroke-linejoin="round"/>`:has('droop')?`<path d="M52 ${my}Q60 ${my+1} 69 ${my+7}" stroke="${lip}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:has('llanto')?`<path d="M53 ${my+5}Q60 ${my-4} 67 ${my+5}Q60 ${my+7} 53 ${my+5}Z" fill="#7c2f35"/>`:mal?`<path d="M53.5 ${my+3}Q60 ${my-2.4} 66.5 ${my+3}" stroke="${lip}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:`<path d="M54 ${my+.6}Q60 ${my+3} 66 ${my+.6}" stroke="${lip}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if(has('seca')&&!bien)boca+=`<path d="M57 ${my}v3M61 ${my}v3" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>`;
  let ex2='';
  if(a.e==='v')ex2+=`<path d="M${60-ex-6} ${ey+6}q3 2.4 6.4 1.6M${60+ex+6} ${ey+6}q-3 2.4-6.4 1.6M${51} ${my-5}q-3 3-2.4 7M69 ${my-5}q3 3 2.4 7" stroke="${S[1]}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;
  if(has('ojeras'))ex2+=`<path d="M${60-ex-4} ${ey+5}q4 3 8 .4M${60+ex-4} ${ey+5.4}q4 2.6 8-.4" stroke="#7b5a86" stroke-opacity=".55" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  if(has('parpados'))ex2+=[-1,1].map(d=>`<ellipse cx="${60+d*ex}" cy="${ey-3.6}" rx="6.6" ry="3.6" fill="${S[0]}" stroke="${S[1]}" stroke-width="1.2"/><ellipse cx="${60+d*ex}" cy="${ey+4.4}" rx="6.2" ry="2.8" fill="${S[0]}" stroke="${S[1]}" stroke-width="1.2"/>`).join('');
  const rub=has('fiebre')?'#ef5a4e':bien?'#f08c7a':bb||kid?'#ef9b86':null;if(rub)ex2+=[-1,1].map(d=>`<ellipse cx="${60+d*(ex+5)}" cy="${ey+8}" rx="5" ry="3.4" fill="${rub}" fill-opacity="${has('fiebre')?.6:.4}"/>`).join('');
  if(has('barba'))ex2+=`<path d="M${L+1} ${cy+4}C${L+3} ${cy+ry+6} ${Rr-3} ${cy+ry+6} ${Rr-1} ${cy+4}C${Rr-5} ${cy+13} 70 ${my-6} 60 ${my-5}C50 ${my-6} ${L+5} ${cy+13} ${L+1} ${cy+4}Z" fill="${K}"/>`;
  const big=has('bigote')?`<path d="M60 ${my-5}C55 ${my-9} 47 ${my-5} 46 ${my-1}C51 ${my-1.6} 56 ${my-1} 60 ${my-2.6}C64 ${my-1} 69 ${my-1.6} 74 ${my-1}C73 ${my-5} 65 ${my-9} 60 ${my-5}Z" fill="${K}"/>`:'';
  let top='';
  if(has('lentes'))top+=`<g fill="#fff" fill-opacity=".22" stroke="#3b3550" stroke-width="2"><circle cx="${60-ex}" cy="${ey}" r="7"/><circle cx="${60+ex}" cy="${ey}" r="7"/><path d="M${60-ex+7} ${ey-1}Q60 ${ey-3.4} ${60+ex-7} ${ey-1}M${60-ex-7} ${ey-1}L${L+1} ${ey-3}M${60+ex+7} ${ey-1}L${Rr-1} ${ey-3}" fill="none"/></g>`;
  if(has('aros'))top+=`<circle cx="${L-1}" cy="${cy+10}" r="2.6" fill="#f0c04a"/><circle cx="${Rr+1}" cy="${cy+10}" r="2.6" fill="#f0c04a"/>`;
  if(has('sudor'))top+=[[L+4,cy-10,1],[Rr-3,cy-3,1.15],[Rr-9,T+9,.8]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-5C3-1 4 1 4 3A4 4 0 0 1-4 3C-4 1-3-1 0-5Z" fill="#7cc7f2" stroke="#fff" stroke-width=".8"/>`).join('');
  if(has('llanto'))top+=[-1,1].map(d=>`<path d="M${60+d*(ex+1)} ${ey+5}q${d*3} 5 0 9q${-d*3}-4 0-9Z" fill="#7cc7f2"/>`).join('');
  if(has('hollin'))top+=`<g fill="#2b2628" fill-opacity=".55"><ellipse cx="52" cy="${my-7}" rx="6" ry="2.6" transform="rotate(-18 52 ${my-7})"/><ellipse cx="70" cy="${cy-12}" rx="8" ry="3" transform="rotate(22 70 ${cy-12})"/><ellipse cx="46" cy="${cy-6}" rx="4" ry="2"/></g>`;
  if(has('rasp'))top+=`<path d="M70 ${cy-14}l7 5M69 ${cy-10}l6 4M72 ${cy-17}l6 5" stroke="#c23b34" stroke-width="1.8" stroke-linecap="round"/>`;
  if(has('venda'))top+=`<path d="M${L-1} ${cy-12}Q60 ${T+4} ${Rr+1} ${cy-16}V${cy-7}Q60 ${T+14} ${L-1} ${cy-3}Z" fill="#fdfcf8" stroke="#d9d4c8" stroke-width="1"/><circle cx="74" cy="${T+13}" r="4" fill="#d64b43" fill-opacity=".8"/>`;
  if(has('naricera'))top+=`<path d="M${L} ${cy+2}C${L+6} ${my-4} 52 ${my-7} 57 ${my-7}M${Rr} ${cy+2}C${Rr-6} ${my-4} 68 ${my-7} 63 ${my-7}M57 ${my-7}v-3M63 ${my-7}v-3M57 ${my-7}h6" stroke="#58b7d8" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  if(has('mascara'))top+=`<path d="M${L+1} ${cy+1}L48 ${ey+7}M${Rr-1} ${cy+1}L72 ${ey+7}" stroke="#58b7d8" stroke-width="2"/><path d="M60 ${ey+1}C68 ${ey+3} 75 ${my-2} 74 ${my+5}C73 ${my+11} 47 ${my+11} 46 ${my+5}C45 ${my-2} 52 ${ey+3} 60 ${ey+1}Z" fill="#bfe9f7" fill-opacity=".8" stroke="#58b7d8" stroke-width="2"/><rect x="54" y="${my+8}" width="12" height="7" rx="2" fill="#58b7d8"/>`;
  const collar=has('collar')?`<path d="M40 ${cy+ry-6}Q60 ${cy+ry+8} 80 ${cy+ry-6}V${cy+ry+9}Q60 ${cy+ry+20} 40 ${cy+ry+9}Z" fill="#f7f4ea" stroke="#cfc8b6" stroke-width="1.6"/><rect x="54" y="${cy+ry+3}" width="12" height="7" rx="3" fill="#e8461c"/>`:'';
  const nariz=bb?`<path d="M58.4 ${ey+5}q1.6 1.6 3.2 0" stroke="${S[2]}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`:`<path d="M60 ${ey+1}q3.4 5 1.6 ${kid?5.6:7.4}q-2.4 1.4-4.2 0" stroke="${S[2]}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return{S,back,cy,ry,collar,svg:`<defs><clipPath id="${id}"><ellipse cx="60" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>
  ${[-1,1].map(d=>`<ellipse cx="${60+d*(rx+.5)}" cy="${cy+3}" rx="4.6" ry="6.4" fill="${d<0?S[0]:S[1]}"/>`).join('')}<ellipse cx="60" cy="${cy}" rx="${rx}" ry="${ry}" fill="${S[0]}"/><path clip-path="url(#${id})" d="M${Rr-7} ${T-4}C${Rr-1} ${cy} ${Rr-8} ${cy+ry-4} 54 ${cy+ry+3}H${Rr+8}V${T-4}Z" fill="${S[1]}" fill-opacity=".62"/>
  ${ex2}${nariz}${boca}${big}${eye(60-ex,-1)}${eye(60+ex,1)}${front}${brow(60-ex,1)}${brow(60+ex,-1)}${top}`}
}
function avatar(id,o){
  o=o||{};const a=P[id]||P.hta,c=cabeza(a,o.m||'reg'),k='v'+(++N),bb=a.e==='b',kid=a.e==='n',ny=c.cy+c.ry-7,w=bb?28:kid?30:a.x&&a.x.includes('ancha')?46:40,ty=bb?86:kid?84:87,bata=o.bata;
  const R=bata?'#cfe3ee':a.r,l=60-w,r=60+w;
  return `<svg class="av${o.c?' '+o.c:''}" viewBox="0 0 120 120" ${o.s?`width="${o.s}" height="${o.s}"`:''} aria-hidden="true"><defs><clipPath id="${k}"><circle cx="60" cy="60" r="60"/></clipPath><clipPath id="${k}b"><path d="M${l} 124C${l} ${ty+10} ${l+12} ${ty+2} 60 ${ty}C${r-12} ${ty+2} ${r} ${ty+10} ${r} 124Z"/></clipPath></defs><g clip-path="url(#${k})">${o.sf?'':`<circle cx="60" cy="60" r="60" fill="${o.f||a.f}"/><path d="M0 78Q60 60 120 84V120H0Z" fill="#fff" fill-opacity=".28"/>`}
  ${c.back}<g clip-path="url(#${k}b)"><rect x="0" y="80" width="120" height="44" fill="${R}"/><path d="M78 80H124V124H70Q84 104 78 80Z" fill="#000" fill-opacity=".13"/>${bata?'<g fill="#8fb6cc"><circle cx="36" cy="108" r="1.8"/><circle cx="48" cy="115" r="1.8"/><circle cx="74" cy="110" r="1.8"/><circle cx="86" cy="116" r="1.8"/><circle cx="62" cy="117" r="1.8"/></g>':''}</g>
  <path d="M51 ${ny}H69V${ty+4}Q60 ${ty+13} 51 ${ty+4}Z" fill="${c.S[1]}"/><path d="M47 ${ty+1}Q60 ${ty+17} 73 ${ty+1}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3"/>
  ${(a.x||[]).includes('chal')?`<path d="M${l} 124C${l+2} 100 42 90 50 88L60 112L70 88C78 90 ${r-2} 100 ${r} 124H72L60 112L48 124Z" fill="#b5674f"/>`:''}${c.collar}${c.svg}</g></svg>`;
}
/* cuerpo de frente para ubicar signos. o.pins:[[n,zona]] · o.zonas:true dibuja áreas tocables */
const Z={cabeza:[[110,58]],cuello:[[110,103]],torax:[[110,143]],abdomen:[[110,196]],pelvis:[[110,240]],brazos:[[52,196],[168,196]],piernas:[[92,338],[128,338]],piel:[[158,140]]};
const ZN={cabeza:'Cabeza',cuello:'Cuello',torax:'Tórax',abdomen:'Abdomen',pelvis:'Pelvis',brazos:'Brazos',piernas:'Piernas',piel:'Piel'};
function cuerpo(id,o){
  o=o||{};const a=P[id]||P.hta,kid=a.e==='n'||a.e==='b',c=cabeza(a,o.m||'mal'),S=c.S,k=kid?1.12:.92,G='#cfe3ee',G2='#b2cfde',pies=kid?376:404;
  const Li=(d,w,col)=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pin=([n,z],i,A)=>{const same=A.slice(0,i).filter(q=>q[1]===z).length,B=Z[z];let x,y,l='';if(z==='cabeza'){const d=same%2?1:-1,f=Math.floor(same/2);x=110+d*52;y=34+f*32;l=`<path d="M${x-d*12} ${y}L${110+d*24} ${y+(f?-4:8)}"/>`}else{const b=B[same%B.length],q=B.length>1?Math.floor(same/B.length):same,m=A.filter(q=>q[1]===z).length;x=b[0]+(B.length>1?0:m>1?(q%2?16:-16)*(m===3&&q===2?0:1):0);y=b[1]+(q>1?20:0)}return `<g class="pn" data-n="${n}">${l}<circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y+5}" text-anchor="middle">${n}</text></g>`};
  const area=o.zonas?`<g class="zs">${[['cabeza','M62 8H158V84H62Z'],['cuello','M74 85H146V115H74Z'],['torax','M76 116H144V168H76Z'],['abdomen','M74 169H146V220H74Z'],['pelvis','M70 221H150V266H70Z'],['brazos','M22 110H74V262H22ZM146 110H198V262H146Z'],['piernas','M58 268H162V424H58Z']].map(([z,d])=>`<path d="${d}" data-z="${z}" role="button" tabindex="0" aria-label="${ZN[z]}"/>`).join('')}</g>`:'';
  return `<svg class="cpo" viewBox="14 0 192 ${pies+22}" role="img" aria-label="Cuerpo de frente"><ellipse cx="110" cy="${pies+10}" rx="62" ry="8" fill="currentColor" fill-opacity=".1"/>
  ${Li(`M95 250L91 ${pies-8}`,28,S[0])}${Li(`M125 250L129 ${pies-8}`,28,S[1])}<ellipse cx="86" cy="${pies}" rx="17" ry="9" fill="${S[0]}"/><ellipse cx="134" cy="${pies}" rx="17" ry="9" fill="${S[1]}"/>
  ${Li('M80 126L58 176L50 228',21,S[0])}${Li('M140 126L162 176L170 228',21,S[1])}<circle cx="49" cy="236" r="12" fill="${S[0]}"/><circle cx="171" cy="236" r="12" fill="${S[1]}"/>
  <path d="M100 66H120V112H100Z" fill="${S[1]}"/><path d="M80 112Q95 103 101 106Q110 118 119 106Q125 103 140 112C146 150 146 210 152 262Q110 274 68 262C74 210 74 150 80 112Z" fill="${G}"/><path d="M124 104Q133 106 140 112C146 150 146 210 152 262Q142 266 128 268C132 210 132 160 124 104Z" fill="${G2}" fill-opacity=".8"/>
  ${Li('M81 122L66 156',30,G)}${Li('M139 122L154 156',30,G2)}<g fill="#8fb6cc">${[[92,132],[106,150],[94,170],[112,186],[92,206],[108,224],[90,244],[122,140],[126,204]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.2"/>`).join('')}</g>
  <g transform="translate(${110-60*k} ${kid?-2:6}) scale(${k})">${c.back}${c.svg}</g>${c.collar?`<path d="M88 90Q110 104 132 90V108Q110 122 88 108Z" fill="#f7f4ea" stroke="#cfc8b6" stroke-width="2"/>`:''}${area}${(o.pins||[]).map(pin).join('')}</svg>`;
}
window.PERS=P;window.avatar=avatar;window.cuerpo=cuerpo;window.ZONAS=ZN;
})();
