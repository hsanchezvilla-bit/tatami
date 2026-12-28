/* Fisiopatología animada. Cada escena recibe g: 0 = lo normal, 1 = lo que falló, y dibuja en un lienzo de 360 × 224. Dibujos propios y esquemáticos. */
(function(){
const W=360,H=224,PI=Math.PI,TAU=PI*2,S=Math.sin,C=Math.cos,mn=Math.min,mx=Math.max;
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,L=(a,b,t)=>a+(b-a)*t,tr=(g,a,b)=>{const u=cl((g-a)/(b-a));return u*u*(3-2*u)};
const h=i=>{const x=S(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},md=(a,b)=>((a%b)+b)%b;
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),M=(a,b,t)=>{const p=hx(a),q=hx(b);t=cl(t);return`rgb(${p.map((x,i)=>Math.round(L(x,q[i],t))).join(',')})`};
let c,mudo=false;
const P=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.lineCap=c.lineJoin='round';c.stroke()}};
const ci=(x,y,r,f,s,w)=>{c.beginPath();c.arc(x,y,mx(0,r),0,TAU);P(f,s,w)};
const el=(x,y,a,b,f,rot=0,s,w)=>{c.beginPath();c.ellipse(x,y,mx(0,a),mx(0,b),rot,0,TAU);P(f,s,w)};
const rr=(x,y,w,q,r,f,s,lw)=>{r=mn(r,w/2,q/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+q,r);c.arcTo(x+w,y+q,x,y+q,r);c.arcTo(x,y+q,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();P(f,s,lw)};
const li=(p,s,w,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));P(f,s,w)};
const cu=(p,s,w,f)=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++){const a=p[i],b=p[i+1],m=i===p.length-2?b:[(a[0]+b[0])/2,(a[1]+b[1])/2];c.quadraticCurveTo(a[0],a[1],m[0],m[1])}P(f,s,w)};
const pd={},pa=(d,f,s,w)=>{const p=pd[d]||(pd[d]=new Path2D(d));if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(p)}};
const al=(a,f)=>{if(a<=.01)return;const o=c.globalAlpha;c.globalAlpha=o*cl(a);f();c.globalAlpha=o};
const en=(x,y,s,f,r=0)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(Array.isArray(s)?s[0]:s,Array.isArray(s)?s[1]:s);f();c.restore()};
const fondo=(a)=>{c.fillStyle=a;c.fillRect(0,0,W,H)};
/* rótulo con línea hacia lo que nombra */
const ro=(t,x,y,a=1,to)=>{if(mudo||a<=.02)return;al(a,()=>{c.font='700 12.5px "Inter Tight",system-ui,sans-serif';const w=c.measureText(t).width+16;x=cl(x,w/2+5,W-w/2-5);if(to){li([[x,y],to],'#14162b',1.6);ci(to[0],to[1],2.6,'#14162b')}rr(x-w/2,y-10.5,w,21,10.5,'#14162b');c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y+.8)})};
const tx=(t,x,y,z,f,w=800)=>{c.font=`${w} ${z}px "Inter Tight",system-ui,sans-serif`;c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)};
const fle=(x1,y1,x2,y2,f,w=4)=>{const a=Math.atan2(y2-y1,x2-x1),k=w*2.1;li([[x1,y1],[x2-C(a)*k*.6,y2-S(a)*k*.6]],f,w);c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-C(a-.55)*k*1.25,y2-S(a-.55)*k*1.25);c.lineTo(x2-C(a+.55)*k*1.25,y2-S(a+.55)*k*1.25);c.closePath();P(f,f,1.5)};
/* piezas */
const gr=(x,y,r=8,ox=1,rot=0)=>{el(x,y,r,r*.74,M('#86325c','#e5484d',ox),rot);el(x,y,r*.5,r*.32,M('#682245','#b8323a',ox),rot)};
const go=(x,y,r,f)=>{c.beginPath();c.moveTo(x,y-r*1.5);c.bezierCurveTo(x+r*.7,y-r*.5,x+r,y,x+r,y+r*.35);c.arc(x,y+r*.35,r,0,PI);c.bezierCurveTo(x-r,y,x-r*.7,y-r*.5,x,y-r*1.5);P(f)};
const hexa=(x,y,r,f)=>{c.beginPath();for(let i=0;i<6;i++){const a=i*PI/3+PI/6;c.lineTo(x+r*C(a),y+r*S(a))}c.closePath();P(f,'#fff',1.2)};
const bac=(x,y,f='#6b3fa0',r=4)=>{ci(x-r*.72,y,r,f);ci(x+r*.72,y,r,f);ci(x-r*1,y-r*.3,r*.3,'#cdb2ee')};
const vir=(x,y,r,f='#2f8f5b',a=0)=>{for(let i=0;i<7;i++){const q=a+i*TAU/7;li([[x+C(q)*r*.8,y+S(q)*r*.8],[x+C(q)*r*1.5,y+S(q)*r*1.5]],f,1.8);ci(x+C(q)*r*1.55,y+S(q)*r*1.55,r*.26,f)}ci(x,y,r,'#5cc487',f,1.4)};
const neu=(x,y,r=8)=>{ci(x,y,r,'#eef1ff','#a9b2e0',1.2);ci(x-r*.32,y-r*.1,r*.32,'#6b7bd0');ci(x+r*.12,y-r*.34,r*.3,'#6b7bd0');ci(x+r*.3,y+r*.2,r*.32,'#6b7bd0')};
const plq=(x,y,r=4)=>{el(x,y,r,r*.7,'#fff3c9',.4,'#d9a520',1.2)};
const tria=(x,y,r,f)=>{c.beginPath();for(let i=0;i<3;i++){const a=i*TAU/3-PI/2;c.lineTo(x+r*C(a),y+r*S(a))}c.closePath();P(f,'#fff',1.2)};
const ion=(t,x,y,f,r=9)=>{ci(x,y,r,f);tx(t,x,y+.6,r*1.02,'#fff')};
const cal=(x,y,r)=>{ci(x,y,r,'#ffe08a','#c79a22',2);ci(x-r*.3,y-r*.3,r*.28,'#fff6d8')};
/* un punto a lo largo de una línea quebrada, u de 0 a 1 */
const por=(p,u)=>{const D=[0];for(let i=1;i<p.length;i++)D.push(D[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const d=cl(u)*D[D.length-1];let i=1;while(i<p.length-1&&D[i]<d)i++;const k=(d-D[i-1])/((D[i]-D[i-1])||1);return[L(p[i-1][0],p[i][0],k),L(p[i-1][1],p[i][1],k)]};
const curva=(p,n=26)=>{const o=[];for(let i=0;i<=n;i++){const u=i/n*(p.length-1),k=mn(p.length-2,Math.floor(u)),t=u-k,a=p[mx(0,k-1)],b=p[k],d=p[k+1],e=p[mn(p.length-1,k+2)],q=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);o.push([q(0),q(1)])}return o};
const HE='M20 33C9 25 5.500 19.500 5.500 14.500A7.300 7.300 0 0 1 20 11.500A7.300 7.300 0 0 1 34.500 14.500C34.500 19.500 31 25 20 33Z';
const CE='M8 23.500C3.800 21.500 3.800 15 8 13.500C8 8.600 13.500 6 17.500 8C21 4.800 27.300 6 29 9.800C34 10.300 36.500 15 34.500 19C36 23.500 32.800 27.800 28 27.300C26 30.500 21 30.800 18.800 28.300C14.500 30.500 9 28.500 8 23.500Z',CT='M22.500 27L26 35.500H21L19 27Z',CF='M13.500 11.500C14 15 18 14.500 18.500 18.500M27.500 11C25 13.500 26.500 16.500 23 18M9.500 19.500C13 17.500 16.500 20 15.500 24.500M31.500 18C28 17.500 26 20.500 27.500 23.500M20 23.500C21.500 22 23.500 23 23.500 25.500';
const HI='M4 14C6 7 18 7 26 8.500C33 10 37 12 36 16C34.500 21 27 20 24 25C21 31 13 35 8 31C3 27 3 19 4 14Z';
/* avance propio de cada contador, para que cambiar la velocidad no provoque saltos */
const av=(s,k,v)=>s[k]=(s[k]||0)+v*s.dt;
/* barra de presión intracraneana */
const pic=(v,x=326)=>{rr(x,34,18,140,9,'#fff','#14162b',2.4);const q=132*L(.24,.96,v);rr(x+4,170-q,10,q,5,M('#4caf6e','#e5353f',v));if(!mudo)tx('PIC',x+9,188,12.5,'#14162b')};
const cabeza=(esc=1,f='#f6a9b8',s2='#d2708a',liq='#dff1fb')=>{el(168,100,112,92,liq,0,'#ecdfc6',10);en(168,104,5.35*esc,()=>{c.translate(-20.500,-18.500);pa(CT,'#d67b90');pa(CE,f);pa(CF,0,s2,1.5)})};
const dentro=f=>{c.save();c.translate(168,104);c.scale(5.35,5.35);c.translate(-20.5,-18.5);if(!pd[CE])pd[CE]=new Path2D(CE);c.clip(pd[CE]);c.translate(20.5,18.5);c.scale(1/5.35,1/5.35);c.translate(-168,-104);f();c.restore()};
/* una mucosa de células en fila */
const fila=(y,n,al2,fn)=>{for(let i=0;i<n;i++){const w=W/n;fn(i,i*w,y,w,al2)}};

const E={
/* ---------- vaso cortado a lo largo ---------- */
vaso(g,s,o){const k=o.k,cy=k==='tvp'?92:k==='sca'?88:112,vena=k==='tvp';fondo(vena?'#ffe9e2':'#ffe4da');
  const pul=.5+.5*S(av(s,'pu',vena?1.6:L(5.2,6.4,g))),gau=(x,m,d)=>Math.exp(-((x-m)*(x-m))/(2*d*d));
  let R0=46,w=13,cw=vena?'#b9a6d8':'#ef9385',Rt,Rb;
  if(k==='hta'){R0=L(48,31,tr(g,.1,1))+L(5,.5,g)*pul;w=L(12,27,tr(g,.1,1));cw=M('#ef9385','#b4574c',g)}
  if(vena){R0=40+2*pul;w=8;cw=M('#b9a6d8','#e0675c',tr(g,.4,1))}
  const pl=k==='dlp'?44*tr(g,.2,1):k==='sca'?30*tr(g,.02,.3):0,mP=190,dP=k==='sca'?44:50;
  Rt=()=>R0;Rb=x=>R0-pl*gau(x,mP,dP);
  const banda=(e,f)=>{c.beginPath();for(let x=-6;x<=366;x+=6)c.lineTo(x,cy-R0-e);for(let x=366;x>=-6;x-=6)c.lineTo(x,cy+R0+e);c.closePath();P(f)};
  if(k==='sca'){const n=tr(g,.74,1);c.fillStyle=M('#f0a08f','#5f5675',n);c.fillRect(0,150,W,80);for(let i=0;i<9;i++){const y=158+i*8,a=(1-n)*2.4*pul;cu([[0,y],[90,y+a],[180,y-a],[270,y+a],[360,y]],M('#d98472','#4b4460',n),1.6)}}
  banda(w,cw);if(k==='hta')for(let i=0;i<3;i++){const e=w*(.25+i*.25);[-1,1].forEach(d=>li([[0,cy+d*(R0+e)],[W,cy+d*(R0+e)]],M('#d97a6c','#8f3d34',g),1.6))}
  banda(4,vena?'#d9cdf0':'#ffc2b6');banda(0,vena?'#f1e6f6':'#ffeae4');
  /* placa */
  if(pl>1){c.beginPath();for(let x=60;x<=320;x+=5)c.lineTo(x,cy+Rb(x));for(let x=320;x>=60;x-=5)c.lineTo(x,cy+R0+2);c.closePath();P('#ffd24d','#d99a1c',2);for(let i=0;i<14;i++){const x=mP+(h(i)-.5)*dP*2.4,d=R0-Rb(x);if(d>13){const y=cy+R0-5-h(i+7)*(d-13);ci(x,y,4+h(i+3)*2,'#fff0b8','#e8b93a',1)}}}
  const tro=k==='sca'?tr(g,.42,.78):vena?tr(g,.15,.8):0,xT=k==='sca'?200:228,vel=k==='hta'?L(62,104,g):vena?L(38,3,tro):k==='sca'?L(66,0,tr(g,.55,.8)):L(66,46,g);av(s,'x',vel);
  /* válvulas de la vena */
  if(vena)[92,228].forEach((x,i)=>{const a=L(26,14,pul)*(1);[-1,1].forEach(d=>cu([[x-16,cy+d*R0],[x+4,cy+d*(R0-8)],[x+22,cy+d*(a-6)]],'#8f7fc0',4))});
  for(let i=0;i<(vena?17:20);i++){let x=md(h(i)*(W+40)+s.x*(.75+.5*h(i+40)),W+40)-20;const u=h(i+9);let a=1;if(tro>0&&x>xT-10)a=1-tr(tro,.55,.95);al(a,()=>{const y=L(cy-Rt(x)+8,cy+Rb(x)-8,u);gr(x,y,8,vena?.28:1,S(s.t+i)*.4)})}
  if(k==='dlp'||k==='sca'&&g<.4){const n=k==='dlp'?Math.round(L(5,24,g)):6;for(let i=0;i<n;i++){const x=md(h(i+70)*(W+40)+s.x*.9,W+40)-20,y=L(cy-R0+7,cy+Rb(x)-7,h(i+81));ci(x,y,4,'#ffc531','#c98a10',1.2)}}
  if(k==='dlp'&&g>.12)for(let i=0;i<5;i++){const u=md(s.t*.22+i/5,1),x=140+i*24;al(Math.sin(u*PI)*tr(g,.12,.3),()=>ci(x+u*16,L(cy+Rb(x)-16,cy+R0-3,u),4,'#ffc531','#c98a10',1.2))}
  /* rotura, plaquetas y trombo */
  if(k==='sca'&&g>.3){al(tr(g,.3,.4),()=>{const y=cy+Rb(mP);li([[mP-9,y-1],[mP-3,y+7],[mP+3,y],[mP+9,y+8]],'#8f1d24',3)});}
  if(tro>0){const n=Math.round(tro*78);for(let i=0;i<n;i++){const a=i*2.399,r=Math.sqrt(i/78),alt=vena?L(26,R0*2,tro):L(30,R0+Rb(xT),tro),x=xT+C(a)*r*L(24,54,tro),y=cl(cy+(vena?R0:Rb(xT))-alt/2+S(a)*r*alt*.6,cy-R0+5,cy+Rb(xT)-3);ci(x,y,7,i%3?'#8f1d24':'#b0323a')}for(let i=0;i<n/5;i++){const a=i*2.399+1,r=Math.sqrt(i/16);plq(xT+C(a)*r*46*tro,cl(cy+(vena?R0:Rb(xT))-18-r*(S(a)+1)*22*tro,cy-R0+7,cy+Rb(xT)-6),4.4)}
    if(k==='sca'&&tro<.95)for(let i=0;i<5;i++){const u=md(s.t*.5+i/5,1);plq(L(40,xT-14,u),L(cy-20+i*8,cy+14,u),4.4)}}
  if(k==='hta'){const q=tr(g,.25,1);for(let i=0;i<4;i++){const x=48+i*88;[-1,1].forEach(d=>al(q,()=>{const a=cy+d*(R0-22-4*pul),b=cy+d*(R0-3);fle(x,a,x,b,'#8f1d24',4.5)}))}ro('Pared elástica',180,22,1-tr(g,.15,.4),[180,cy-R0-6]);ro('Pared gruesa y rígida',180,20,tr(g,.55,.8),[180,cy-R0-12]);ro('La presión empuja',180,206,tr(g,.7,.9))}
  if(k==='dlp'){ro('LDL en la sangre',90,24,1);ro('El LDL entra a la pared',210,204,tr(g,.18,.3)*(1-tr(g,.55,.65)),[190,cy+R0-4]);ro('Placa de ateroma',205,204,tr(g,.65,.8),[195,cy+Rb(195)+12])}
  if(k==='sca'){ro('Coronaria abierta',180,20,1-tr(g,.05,.2));ro('Placa',110,150,tr(g,.12,.25)*(1-tr(g,.42,.5)),[168,cy+R0-9]);ro('Se rompe',245,20,tr(g,.3,.4)*(1-tr(g,.5,.56)),[mP+2,cy+Rb(mP)+3]);ro('Trombo',200,20,tr(g,.58,.7),[xT,cy-18]);ro('Miocardio',60,206,1-tr(g,.74,.84));ro('Miocardio sin oxígeno',110,206,tr(g,.86,.97))}
  if(vena){ro('Válvula',92,24,1-tr(g,.2,.35),[100,cy-18]);ro('Trombo',228,24,tr(g,.4,.6),[228,cy-6]);const q=tr(g,.5,1),f1='#ecb58e';[[38,0],[80,q]].forEach(([x,v])=>{const f=M(f1,'#e8604c',v);li([[x,146],[x,206]],f,17+8*v);el(x,170,L(11,17,v),L(20,24,v),f);li([[x-2,212],[x+14,212]],f,13);if(v>.3)for(let i=0;i<3;i++)al(v,()=>li([[x+22+i*0,154+i*16],[x+29,152+i*16]],'#e5353f',3))});ro('Retorno venoso libre',220,186,1-tr(g,.3,.5));ro('No vuelve la sangre: se hincha',236,186,tr(g,.7,.9))}
},
/* ---------- cerebro ---------- */
cerebro(g,s,o){const k=o.k;fondo('#fff1e2');
  if(k==='acv'){cabeza();const tk=[[205,216],[198,168],[172,122]],b1=[[172,122],[140,102],[104,96]],b2=[[172,122],[146,134],[112,142]],b3=[[198,168],[222,120],[246,84]],em=tr(g,.05,.36);
    const pn=tr(g,.4,.68),nu=tr(g,.58,1);dentro(()=>{al(pn*.92,()=>el(122,112,L(8,52,pn),L(6,42,pn),'#ffb347'));al(nu,()=>el(120,112,L(4,34,nu),L(3,27,nu),'#4c4768'))});
    [tk,b3].forEach(p=>cu(p,'#d8323c',9));[b1,b2].forEach(p=>cu(p,M('#d8323c','#8d7f9a',tr(g,.4,.6)),7));
    av(s,'x',.34);const van=tr(g,.36,.42);for(let i=0;i<18;i++){const u=md(h(i)+s.x*(.8+.4*h(i+5)),1),q=i%3;const p=q===2?[...tk.slice(0,2),...b3.slice(1)]:[...tk,...(q?b1:b2).slice(1)];al(q!==2&&u>.46?1-van:1,()=>{const z=por(p,q!==2&&van>.5?mn(u,.44):u);ci(z[0],z[1],3,'#ffd9d2')})}
    if(g>.03){const z=por(tk,L(.02,.98,em));ci(z[0],z[1],7.5,'#6d0f1a','#fff',1.8);ro('Émbolo desde el corazón',262,196,1-tr(g,.36,.46),[z[0]+4,z[1]]);ro('Arteria tapada',262,196,tr(g,.42,.5),[z[0]+4,z[1]])}
    ro('Flujo estable',70,24,1-tr(g,.1,.3));ro('Penumbra: aún se salva',98,24,tr(g,.5,.62),[96,80]);ro('Centro del infarto',84,204,tr(g,.75,.9),[118,118]);return}
  if(k==='acvh'||k==='acvh-pe'){const lob=k==='acvh-pe',X=lob?206:176,Y=lob?88:112,q=tr(g,.24,1);cabeza(1+.03*q,M('#f6a9b8','#e88fa0',q));
    const pr=[[205,216],[198,166],[X+6,Y+28],[X,Y]],pu=S(av(s,'p',6));cu(pr,'#d8323c',8+pu*.7*(1+g));av(s,'x',.4);for(let i=0;i<9;i++){const z=por(pr,md(h(i)+s.x,1));ci(z[0],z[1],3,'#ffd9d2')}
    if(q>0){const r=L(3,lob?38:44,q);c.beginPath();for(let i=0;i<=26;i++){const a=i/26*TAU,j=r*(1+.09*S(a*3+1)+.06*S(a*5+s.t*1.4));c.lineTo(X+C(a)*j*1.1,Y+S(a)*j)}c.closePath();P('#a5121f');for(let i=0;i<8;i++){const u=md(s.t*.5+i/8,1),a=i*2.4;al(1-u,()=>ci(X+C(a)*r*u,Y+S(a)*r*u,4,'#e5484d'))}
      const f=tr(g,.6,.9);[0,1,2,3].forEach(i=>{const a=i*PI/2+.5,d=r+6+3*pu;al(f,()=>fle(X+C(a)*d*1.05,Y+S(a)*d,X+C(a)*(d+22),Y+S(a)*(d+20),'#14162b',4))})}
    else ci(X,Y,5,'#d8323c');
    pic(tr(g,.4,1));ro(lob?'Arteria con presión extrema':'Arteria debilitada',92,206,tr(g,.03,.12)*(1-tr(g,.3,.4)),[X+4,Y+20]);ro('Se rompe y sangra',94,206,tr(g,.36,.48),[X,Y]);ro('El cráneo no cede',92,16,tr(g,.72,.88));ro('Presión estable',88,16,1-tr(g,.1,.3));return}
  if(k==='tec'){const q=tr(g,.22,1),gp=tr(g,.02,.16)*(1-tr(g,.3,.4));cabeza(1+.075*q,M('#f6a9b8','#ea8c98',q));al(tr(g,.16,.4),()=>{el(92,94,L(4,20,q),L(6,30,q),'#8c2f5f');el(82,94,L(3,8,q),L(6,36,q),'#a5121f')});al(gp,()=>{const x=L(4,50,tr(g,.02,.16));fle(x-34,94,x,94,'#14162b',9)});if(g>.14&&g<.3)for(let i=0;i<5;i++){const a=PI+(i-2)*.4;li([[62+C(a)*8,94+S(a)*14],[62+C(a)*20,94+S(a)*34]],'#ffae1a',4)}
    const f=tr(g,.6,.85),b=2*S(s.t*4);[[168,34,0,-1],[250,100,1,0],[168,168,0,1]].forEach(z=>al(f,()=>fle(z[0]-z[2]*14,z[1]-z[3]*14,z[0]+z[2]*(10+b),z[1]+z[3]*(10+b),'#14162b',4)));al(tr(g,.88,1),()=>fle(196,176,200,212,'#e5353f',7));
    pic(tr(g,.35,1));ro('Cerebro, sangre y LCR en equilibrio',128,16,1-tr(g,.02,.1));ro('Golpe: lesión primaria',92,206,tr(g,.1,.2)*(1-tr(g,.42,.5)),[88,110]);ro('Edema: lesión secundaria',96,206,tr(g,.5,.62)*(1-tr(g,.88,.94)));ro('Baja la perfusión',90,206,tr(g,.92,1));return}
  if(k==='men'){const q=tr(g,.1,.9),t=tr(g,.4,1);const bu=tr(g,.55,1);cabeza(.93+.02*t,M('#f6a9b8','#ef8f96',t),'#d2708a',M('#dff1fb','#efe2a0',t));c.beginPath();c.moveTo(138,12);c.quadraticCurveTo(168,L(6,-16,bu),198,12);c.quadraticCurveTo(168,18,138,12);P(M('#ecdfc6','#ff9a8a',bu),0);
    cu([[14,218],[60,200],[86,178]],'#d8323c',12);av(s,'x',.12);for(let i=0;i<22;i++){const on=q*22>i;if(!on)continue;const a=PI*.72+h(i)*TAU*.98+S(s.t*.6+i)*.05,R=L(.84,.93,h(i+4));bac(168+C(a)*104*R*1.0,100+S(a)*84*R*1.02,'#6b3fa0',3.8)}
    for(let i=0;i<5;i++){const u=md(s.t*.25+i/5,1);al(tr(g,.02,.1)*(1-tr(g,.9,1)*.5),()=>{const z=por([[14,218],[60,200],[88,176]],u);bac(z[0],z[1],'#6b3fa0',3.8)})}
    for(let i=0;i<9;i++){if(t*9<=i)continue;const a=i*.72+s.t*.07,R=.9;neu(168+C(a)*104*R,100+S(a)*84*R,7)}
    pic(tr(g,.45,1));ro('LCR limpio',60,20,1-tr(g,.1,.3),[78,58]);ro('Bacterias desde la sangre',98,206,tr(g,.08,.2)*(1-tr(g,.5,.6)),[78,186]);ro('LCR turbio, con neutrófilos',104,206,tr(g,.62,.75));ro('Fontanela abombada',250,18,tr(g,.75,.9),[182,4]);return}
},
/* ---------- neuronas ---------- */
neuronas(g,s,o){const fe=o.k==='fiebre';fondo('#f1edff');const N=[[60,40],[128,70],[52,108],[122,138],[196,34],[204,104],[268,62],[262,136],[322,100]].map(z=>fe?[z[0]*.84+56,z[1]+13]:[z[0],z[1]+13]),A=[[0,1],[0,2],[2,3],[1,3],[1,4],[1,5],[3,5],[4,6],[5,6],[5,7],[6,8],[7,8]],q=tr(g,.25,.8);av(s,'f',1.5);const f=md(s.f,1);
  const ac=i=>{const n=Math.exp(-md(s.t*.33+h(i*3+1),1)*9),y=Math.exp(-f*3.6);return L(n,y,q)};
  A.forEach(([a,b],i)=>{const p=N[a],r=N[b];li([p,r],'#b9aee8',4);const u=md(s.t*.9+h(i+3),1),on=L(h(Math.floor(s.t*.9+h(i+3))*7+i)>.72?1:0,1,q);al(on*S(u*PI),()=>ci(L(p[0],r[0],u),L(p[1],r[1],u),4.5,'#ffae1a'));al(1-q*.92,()=>{const x=(p[0]+r[0])/2,y=(p[1]+r[1])/2;ci(x,y,6.500,'#3a9be0','#fff',1.6);li([[x-3,y],[x+3,y]],'#fff',2)})});
  N.forEach((p,i)=>{const a=ac(i);for(let j=0;j<6;j++){const z=j*TAU/6+i;li([p,[p[0]+C(z)*19,p[1]+S(z)*19]],'#8f7fd6',3.400)}al(a*.5,()=>ci(p[0],p[1],25,'#ffd166'));ci(p[0],p[1],12.500,M('#8f7fd6','#ff9d3a',a),'#fff',2)});
  if(fe){const v=tr(g,0,.55);rr(20,22,16,112,8,'#fff','#5d6a94',2.400);const y=L(104,34,v);rr(24.5,y,7,118-y,3.500,'#e5353f');ci(28,136,13,'#e5353f','#5d6a94',2.400);tx(L(36.8,39.5,v).toFixed(1).replace('.',',')+'°',34,160,14,'#14162b')}
  rr(0,172,W,52,0,'#06121c');c.beginPath();for(let x=0;x<=W;x+=2){const t=s.t-(W-x)/120,b=2.2*S(t*17)+1.8*S(t*29+1)+1.4*S(t*41),w=md(t*1.5,1),e=-24*Math.exp(-Math.pow((w-.08)/.035,2))+13*Math.exp(-Math.pow((w-.2)/.05,2))-9*Math.exp(-Math.pow((w-.45)/.13,2));c.lineTo(x,199+L(b,e,q))}P(0,'#5cf2a0',2.200);if(!mudo)tx('EEG',20,183,11.500,'#a9c0d6');
  ro('El GABA frena',fe?226:176,18,1-tr(g,.12,.26));ro(fe?'La fiebre baja el umbral':'Falta el freno del GABA',fe?226:176,18,tr(g,.28,.42)*(1-tr(g,.68,.76)));ro('Todas descargan a la vez',fe?226:176,18,tr(g,.76,.88))},
/* ---------- alvéolo ---------- */
alveolo(g,s,o){const k=o.k,ed=k==='epa',X=180,Y=82;fondo('#ffece8');av(s,'b',L(1.5,3.4,g));const br=S(s.b),r=64+L(5,2,g)*br;
  const cp=[[-10,58],[52,62],[84,98]];for(let i=1;i<10;i++){const a=PI-(i*.1*PI*.92+.04*PI);cp.push([X+C(a)*95,Y+S(a)*95])}cp.push([276,98],[308,62],[370,58]);
  const an=ed?L(24,34,tr(g,.05,.4)):25;cu(cp,'#ef9385',an+7);cu(cp,'#ffeae4',an);
  av(s,'x',L(.1,.15,g));for(let i=0;i<13;i++){const u=md(i/13+s.x,1),z=por(cp,u);gr(z[0],z[1]+(h(i)-.5)*6,8.5,tr(u,.3,.68)*L(1,.22,tr(g,.2,1)),s.t*.4+i)}
  rr(X-15,-14,30,44,4,'#fffaf8','#f08f86',7);ci(X,Y,r,'#fffaf8','#f08f86',7);c.fillStyle='#fffaf8';c.fillRect(X-11.500,-10,23,36);
  const nv=L(-.02,.8,tr(g,.12,1)),yl=Y+r-2*r*nv;c.save();c.beginPath();c.arc(X,Y,r-3,0,TAU);c.clip();
  if(nv>0){c.beginPath();c.moveTo(X-80,H);for(let x=X-80;x<=X+80;x+=6)c.lineTo(x,yl+2.4*S(x*.08+s.t*2.2));c.lineTo(X+80,H);c.closePath();P(ed?'#ffc0cc':'#f0d060');
    if(ed)for(let i=0;i<16;i++){const u=md(s.t*.18+h(i),1);ci(X+(h(i+3)-.5)*112,L(Y+r,yl,u),2.500+h(i+6)*4,'#fff8','#fff',1.4)}
    else for(let i=0;i<13;i++){const x=X+(h(i+3)-.5)*108+S(s.t*.7+i)*3,y=L(yl+8,Y+r-8,h(i+5));if(y>yl+4)(i%3?bac(x,y,'#6b3fa0',3.9):neu(x,y,7.5))}}
  c.restore();
  for(let i=0;i<14;i++){const a=PI*(.14+.72*h(i)),u=md(s.t*.32+h(i+20),1),lim=nv>0?yl:999;let x=L(X+(h(i+8)-.5)*12,X+C(a)*92,u),y=L(-8,Y+S(a)*92,u);const cho=y>lim-4&&Math.hypot(x-X,y-Y)<r;al(cho?0:S(cl(u*1.05)*PI)*1.2,()=>ci(x,y,4,'#3a9be0','#fff',1.2))}
  if(ed)for(let i=0;i<4;i++){const a=PI*(.24+i*.17);al(tr(g,.1,.3),()=>{const q=3*S(s.t*4+i);fle(X+C(a)*86,Y+S(a)*86,X+C(a)*(62-q),Y+S(a)*(62-q),'#e5628a',4.500)})}
  ro('Alvéolo con aire',302,20,1-tr(g,.1,.3),[222,46]);ro('O₂ pasa a la sangre',290,206,1-tr(g,.1,.3),[214,150]);
  if(ed){ro('Presión alta en el capilar',92,206,tr(g,.08,.2)*(1-tr(g,.55,.65)),[130,166]);ro('Alvéolo inundado',302,20,tr(g,.5,.65),[226,70])}else{ro('Bacterias',302,20,tr(g,.14,.24)*(1-tr(g,.5,.56)),[212,120]);ro('Alvéolo lleno de exudado',282,20,tr(g,.58,.7),[222,64])}
  ro('La sangre sale sin oxígeno',268,206,tr(g,.76,.9),[300,64+10])},
/* ---------- vía aérea baja ---------- */
bronquio(g,s,o){const m=o.m||0,e=o.e||0,q=o.q||0,at=o.a||0,cy=96;fondo('#ffeee8');const T=L(3.6,2.1,g*(o.r||.7)),f=md(s.t,T)/T,ins=f<.4,vol=ins?S(f/.4*PI/2):C((f-.4)/.6*PI/2),v=ins?1:-.667*L(1,.75,g);av(s,'x',v*L(120,70,g));
  const G=tr(g,.12,1),R=x=>32-(tr(x,66,104)*(1-tr(x,212,240)))*G*(m*11+e*9),W2=x=>12+(tr(x,66,104)*(1-tr(x,212,240)))*G*e*9;
  const banda=(ex,f1)=>{c.beginPath();for(let x=-6;x<=250;x+=6)c.lineTo(x,cy-R(x)-ex(x));for(let x=250;x>=-6;x-=6)c.lineTo(x,cy+R(x)+ex(x));c.closePath();P(f1)};
  /* alvéolos */
  const ra=17+4*vol+at*G*10,AL=[[266,60],[304,50],[332,82],[330,120],[300,146],[264,132],[294,97]];AL.forEach(z=>ci(z[0],z[1],ra+3,'#f08f86'));AL.forEach(z=>ci(z[0],z[1],ra,'#fff6f3'));if(o.s)al(tr(g,.35,.9),()=>{ci(296,98,ra*2.05,'#fff6f3','#d97a70',3)});
  c.fillStyle='#fff6f3';c.fillRect(238,cy-20,40,40);
  banda(x=>W2(x)+3,'#e27f74');banda(W2,'#ffb9ac');banda(()=>0,'#fff6f3');
  /* músculo que rodea el bronquio */
  for(let i=0;i<6;i++){const x=88+i*24,t=L(6,6+m*8,G);[-1,1].forEach(d=>rr(x-8,cy+d*(R(x)+W2(x)+(d<0?t:0))-(d<0?0:0),16,t,5,M('#d9655c','#b4232a',G*m)))}
  /* moco */
  if(q)for(let i=0;i<10;i++){if(q*G*10<=i)continue;const x=84+h(i+2)*140,d=i%2?1:-1,z=5+h(i)*5*G+q*3*G;el(x,cy+d*(R(x)-z*.55),z*1.45,z,'#a9c94a',0,'#7f9e2c',1.4)}
  if(o.v&&G>.02)for(let i=0;i<6;i++){if(G*6<=i)continue;vir(40+i*38+S(s.t*.8+i)*4,cy+(i%2?1:-1)*(R(40+i*38)-8),5.500,'#2f8f5b',s.t*.6)}
  for(let i=0;i<24;i++){const x=md(h(i)*290+s.x*(.8+.4*h(i+5)),290)-8,lim=x>238?18:R(x)-6;al(1,()=>ci(x,cy+(h(i+9)*2-1)*mx(1,lim),3.6,'#3a9be0','#fff',1))}
  if(at)for(let i=0;i<10;i++){if(G*10<=i)continue;const z=AL[i%7];ci(z[0]+S(s.t+i*2)*8,z[1]+C(s.t*1.1+i)*8,3.6,'#3a9be0','#fff',1)}
  if(!ins&&G>.3)for(let i=0;i<3;i++)al(G*(1-md(f*3+i/3,1)),()=>{const x=26-md(f*3+i/3,1)*22;c.beginPath();c.arc(x+16,cy,20+i*2,PI*.75,PI*1.25);P(0,'#e8461c',3)});
  ro(ins?'Entra aire':'Sale aire',44,24,1);ro('Bronquio abierto',150,196,1-tr(g,.1,.3),[150,cy+36]);
  ro(o.t1,150,196,tr(g,.3,.45)*(1-tr(g,.66,.74)),[150,cy+R(150)+W2(150)+6]);ro(o.t2,o.x2||262,o.t2?200:0,tr(g,.74,.88),[298,150])},
/* ---------- laringe y subglotis ---------- */
laringe(g,s){fondo('#ffeee8');const X=128,G=tr(g,.12,1),r=L(1,.5,G),T=L(3,1.8,g),f=md(s.t,T)/T,ins=f<.5;av(s,'y',(ins?1:-1)*L(110,150,g));
  const n=y=>Math.exp(-Math.pow((y-112)/24,2)),R=y=>(y<52?L(46,30,tr(y,0,52)):30)*(1-(1-r)*n(y))-(Math.abs(y-66)<7?9:0);
  const b=(ex,f1)=>{c.beginPath();for(let y=-6;y<=230;y+=4)c.lineTo(X-R(y)-ex,y);for(let y=230;y>=-6;y-=4)c.lineTo(X+R(y)+ex,y);c.closePath();P(f1)};
  c.beginPath();for(let y=-6;y<=230;y+=4)c.lineTo(X-46-10*(1-tr(y,20,60)),y);for(let y=230;y>=-6;y-=4)c.lineTo(X+46+10*(1-tr(y,20,60)),y);c.closePath();P(M('#ffb9ac','#f0776a',G));for(let i=0;i<4;i++){const y=146+i*22;[-1,1].forEach(d=>rr(X+d*39-6,y,12,13,5,'#cfe0f2','#9fb9d6',1.4))}
  b(3,M('#f3a093','#cf3f3a',G));b(0,'#fff8f5');[-1,1].forEach(d=>li([[X+d*32,66],[X+d*(20),66]],'#fff',7));
  for(let i=0;i<30;i++){const y=md(h(i)*250+s.y*(.8+.4*h(i+3)),250)-12,tu=G*tr(y,100,150)*(ins?1:0)*(1-tr(y,190,230));ci(X+(h(i+9)*2-1)*mx(2,R(y)-6)+tu*7*S(s.t*9+i*2),y+tu*4*C(s.t*8+i),3.500,'#3a9be0','#fff',1)}
  if(ins&&G>.4)[-1,1].forEach(d=>{for(let i=0;i<3;i++)al(G*(1-i*.25),()=>{c.beginPath();c.arc(X+d*48,112,10+i*8+4*S(s.t*10),d>0?-.7:PI-.7,d>0?.7:PI+.7);P(0,'#e8461c',3)})});
  /* corte transversal */
  ci(286,104,46,'#ffb9ac','#cfe0f2',7);ci(286,104,38,M('#f3a093','#cf3f3a',G));ci(286,104,36*r,'#fff8f5');if(!mudo)tx(Math.round(r*100)+' %',286,105,15,'#14162b');ro('Radio de la vía aérea',282,34,1);
  ro('Cuerdas vocales',52,42,1-tr(g,.1,.3),[X-24,66]);ro('Subglotis',48,140,1-tr(g,.5,.6),[X-28,112]);ro('Edema',44,142,tr(g,.6,.75),[X-R(112)-8,112]);ro(ins?'Entra aire':'Sale aire',286,186,1)},
/* ---------- glucosa, insulina y célula ---------- */
glucosa(g,s,o){const k=o.k,sin=k!=='dm',G=tr(g,.12,1);fondo('#fff3e4');
  c.fillStyle='#ef9385';c.fillRect(0,0,124,H);c.fillStyle='#ffeae4';c.fillRect(0,0,116,H);av(s,'y',34);
  const hb=sin?1-G:L(1,.3,G);el(262,102,L(88,80,sin?G:0),L(84,72,sin?G:0),M('#ffe08a',sin?'#d8cbb4':'#f3dca0',G),0,'#d99a1c',5);ci(282,104,22,M('#ffb84d','#b9a07a',sin?G:0));
  [74,132].forEach(y=>{const w=17;rr(166,y-w-5,24,10,4,'#2b3566');rr(166,y+w-5,24,10,4,'#2b3566');const a=hb*(w-5);if(a<w-5.5)rr(171,y-(w-5),14,(w-5)-a+1,3,'#8a93ad');if(a<w-5.5)rr(171,y+a-1,14,(w-5)-a+1,3,'#8a93ad')});
  /* receptor y llaves de insulina */
  const nk=sin?6*(1-tr(g,.1,.5)):L(5,9,G),dan=!sin&&G>.4;[103].forEach(y=>{rr(164,y-7,12,14,3,'#1d9b94')});
  for(let i=0;i<9;i++){if(nk<=i)continue;const u=md(s.t*.2+i/9,1),x=u<.6?L(20+h(i)*50,140,u/.6):150,y=u<.6?L(-10+h(i+2)*200,103,u/.6):103+(dan?S(s.t*6+i)*2:0);al(S(u*PI)*1.6,()=>{ci(x-5,y,6,'#1d9b94');ci(x-5,y,2.400,'#fff3e4');rr(x,y-2,12,4,1.500,'#1d9b94');rr(x+8,y,3,5,1,'#1d9b94')})}
  /* glucosa */
  const n=Math.round(L(7,27,G));for(let i=0;i<n;i++){const x=16+h(i)*84,y=md(h(i+30)*250+s.y*(.7+.6*h(i+4)),250)-12;hexa(x+S(s.t+i)*2,y,7,'#4a7fd6')}
  for(let i=0;i<8;i++){const u=md(s.t*.26+i/8,1),y=i%2?74:132;al(hb*S(u*PI)*1.5,()=>hexa(L(96,250,u),L(y+(h(i)-.5)*30*(1-u),L(y,104,tr(u,.5,1)),tr(u,0,.45)),7,'#4a7fd6'))}
  if(sin){const q=tr(g,.5,.95);al(q,()=>{en(296,196,1.500,()=>{c.translate(-20,-20);pa(HI,'#a8583c')})});for(let i=0;i<10;i++){const u=md(s.t*.2+i/10,1);al(q*S(u*PI)*1.5,()=>tria(L(262,60+h(i)*40,u),L(202,186-h(i+4)*50*u,u),7.500,'#8a3fb0'))}
    for(let i=0;i<7;i++){const u=md(s.t*.35+i/7,1);al(tr(g,.35,.7)*(1-u),()=>go(18+i*14,L(196,232,u),5,'#3a9be0'))}}
  if(k==='dm1'){const q=tr(g,.05,.5);en(46,30,L(1,.62,q),()=>{ci(0,0,24,M('#7ea2ff','#a5a3ad',q),'#fff',2.400);for(let i=0;i<6;i++)al(1-q,()=>ci(C(i)*12,S(i)*12,3,'#1d9b94'))});for(let i=0;i<6;i++){const a=i*TAU/6+s.t*.3,d=L(70,30,q);al(tr(g,.02,.15),()=>en(46+C(a)*d,30+S(a)*d*.8,1,()=>{li([[0,9],[0,0],[-6,-7]],'#e5353f',3.4);li([[0,0],[6,-7]],'#e5353f',3.4)},a+PI/2*3))}}
  ro('Insulina: abre la puerta',238,206,1-tr(g,.08,.22),[168,108]);ro('Célula con energía',268,14,1-tr(g,.1,.3));
  if(sin){ro(k==='dm1'?'Anticuerpos atacan la célula beta':'Sin insulina, puerta cerrada',228,14,tr(g,.14,.24)*(1-tr(g,.5,.58)));ro('La célula no recibe glucosa',250,14,tr(g,.6,.7));ro('Cetonas del hígado',232,168,tr(g,.62,.78));ro('Orina: glucosa y agua',72,210,tr(g,.5,.65))}
  else{ro('Hay insulina, pero abre poco',244,206,tr(g,.4,.55),[172,103]);ro('La glucosa se queda en la sangre',110,14,tr(g,.65,.8))}},
grasa(g,s){const G=tr(g,.05,1);fondo('#fff3e0');c.fillStyle='#ef9385';c.fillRect(0,164,W,60);c.fillStyle='#ffeae4';c.fillRect(0,170,W,48);av(s,'x',60);
  for(let i=0;i<13;i++)gr(md(h(i)*400+s.x*(.8+.4*h(i+4)),400)-20,180+h(i+9)*28,7.500);
  const Z=[[48,46],[116,96],[116,34],[184,60],[50,112],[184,122]],r=L(17,37,G);Z.forEach((z,i)=>{const q=r*(1+.03*S(s.t*1.6+i));ci(z[0],z[1],q,'#ffd24d','#e09a12',2.600);el(z[0]+q*.72,z[1]+q*.45,q*.2,q*.14,'#b46a14',.7);ci(z[0]-q*.3,z[1]-q*.34,q*.2,'#fff3c4')});
  for(let i=0;i<14;i++){const u=md(s.t*.24+i/14,1),z=Z[i%6];al(tr(g,.35,.65)*S(u*PI)*1.6,()=>ci(z[0]+(h(i)-.5)*30+u*40,L(z[1]+r*.7,196,u),4,i%2?'#e5353f':'#ff8a3d','#fff',1))}
  /* músculo con la puerta trabada */
  const hb=L(1,.28,tr(g,.5,1));rr(252,30,96,112,24,M('#f0a08f','#cfa49a',tr(g,.5,1)),'#b4574c',4);for(let i=0;i<4;i++)li([[270,52+i*22],[332,52+i*22]],'#c9796c',2.400);rr(240,70,20,8,3,'#2b3566');rr(240,104,20,8,3,'#2b3566');rr(244,77,12,14-12*hb,3,'#8a93ad');rr(244,105-(14-12*hb),12,14-12*hb,3,'#8a93ad');
  for(let i=0;i<5;i++){const u=md(s.t*.3+i/5,1);al(hb*S(u*PI)*1.4,()=>hexa(L(214,296,u),91,6.500,'#4a7fd6'))}const n=Math.round(L(3,12,tr(g,.5,1)));for(let i=0;i<n;i++)hexa(md(h(i+50)*400+s.x*.8,400)-20,178+h(i+60)*32,6.500,'#4a7fd6');
  ro('Tejido graso',110,14,1-tr(g,.1,.3));ro('Las células de grasa crecen',116,152,tr(g,.18,.3)*(1-tr(g,.5,.58)));ro('Liberan citoquinas y grasa',120,152,tr(g,.58,.68));ro('Músculo',300,16,1-tr(g,.5,.65));ro('Resiste la insulina',290,16,tr(g,.68,.82))},
/* ---------- corazón ---------- */
corazon(g,s,o){const fa=o.k==='fa',G=tr(g,.1,1);fondo('#fff0ea');
  /* cada latido se programa: regular en lo normal, desordenado en la FA */
  if(s.u==null||s.u>s.rr){s.u=s.u==null?0:0;s.rr=fa?L(.83,.47*(.62+.76*Math.random()),tr(g,.35,.6)):L(.86,.6,g)}s.u+=s.dt;
  const b=s.u,A=Math.exp(-Math.pow((b-.06)/.06,2)),V=b>.14?Math.exp(-Math.pow((b-.26)/.09,2)):Math.exp(-Math.pow((b-.26)/.05,2)),mq=fa?tr(g,.35,.6):0,X=fa?170:180;
  const es=L(1,1.13,fa?0:G),cv=fa?.13:L(.17,.045,G);
  if(!fa){[42,318].forEach((x,j)=>{el(x,92,30,56,'#ffc9c3',0,'#e58f86',4);c.save();c.beginPath();c.ellipse(x,92,28,54,0,0,TAU);c.clip();const y=L(152,78,tr(g,.4,1));c.beginPath();c.moveTo(x-40,H);for(let q=x-40;q<=x+40;q+=6)c.lineTo(q,y+2*S(q*.12+s.t*2));c.lineTo(x+40,H);P('#4aa8e0');c.restore();for(let i=0;i<3;i++)al(tr(g,.35,.6)*S(md(s.t*.5+i/3,1)*PI),()=>go(x+(j?-1:1)*(44-md(s.t*.5+i/3,1)*20),84+i*16,5,'#3a9be0'))})}
  const oy=fa?84:98,k=5.15*es;
  en(X,oy,[k*(1-cv*V*.5),k*(1-cv*V*.5)],()=>{c.translate(-20,-19.500);pa(HE,'#d8434a','#a5282f',.9)});
  const q=(x,y,a,bb,z,f)=>el(X+x*es,oy+y*es,a*es*z,bb*es*z,f);const tb=mq*.05*S(s.t*31);
  q(-37,-32,21,19,1-.2*A*(1-mq)+tb,'#8a3a63');q(33,-32,20,18,(1-.2*A*(1-mq)-tb)*(fa?L(1,1.16,G):1),'#ff9c94');q(-19,16,20,34,1-cv*2.2*V,'#8a3a63');q(24,18,L(20,fa?20:29,G),L(36,fa?36:42,G),1-cv*2.6*V,'#ff9c94');
  if(fa){const n1=[X-44,oy-54],n2=[X-2,oy-8];if(mq<1){al((1-mq)*Math.exp(-b*7),()=>ci(n1[0],n1[1],17,'#ffd166'))}ci(n1[0],n1[1],6,'#ffc531','#fff',1.6);ci(n2[0],n2[1],5,'#ffc531','#fff',1.6);
    al(1-mq,()=>{const u=cl(b/.12);if(u<1){const z=por([n1,n2],u);ci(z[0],z[1],5,'#fff27a')}});const w=cl((b-.12)/.12);if(w>0&&w<1)[[-22,46],[22,54]].forEach(d=>ci(L(n2[0],X+d[0],w),L(n2[1],oy+d[1],w),5,'#fff27a'));
    for(let i=0;i<9;i++){const e=Math.floor(s.t*4+i*.37),x=X+(i%2?-37:33)+(h(e+i*13)-.5)*32,y=oy-32+(h(e*3+i)-.5)*28;al(mq*(1-md(s.t*4+i*.37,1)),()=>{li([[x-5,y+4],[x,y-2],[x-1,y+2],[x+5,y-4]],'#fff27a',2.800)})}
    const tb2=tr(g,.62,1);if(tb2>0)for(let i=0;i<7;i++)ci(X+55+C(i*2.4)*6*tb2,oy-40+S(i*2.4)*6*tb2,6*tb2,'#6d0f1a');
    /* ECG en vivo */
    rr(0,166,W,58,0,'#06121c');const y=(()=>{const G2=(p,a,w2)=>a*Math.exp(-Math.pow((b-p)/w2,2));return G2(.05,5*(1-mq),.022)+G2(.165,-4,.008)+G2(.18,34,.009)+G2(.196,-8,.009)+G2(.33,8,.035)+mq*(1.500*S(s.t*46)+1.200*S(s.t*61+1))})();s.ec=s.ec||[];s.ec.push([s.t,y]);while(s.ec.length&&s.ec[0][0]<s.t-3)s.ec.shift();c.beginPath();s.ec.forEach(z=>c.lineTo(W-(s.t-z[0])*120,206-z[1]));if(s.ec.length>1)P(0,'#5cf2a0',2.200);
    ro('Nodo sinusal: un solo jefe',84,16,1-tr(g,.15,.35),n1);ro('Muchos focos a la vez',84,16,tr(g,.45,.6),[X-40,oy-34]);ro('Trombo en la orejuela',286,20,tr(g,.75,.9),[X+56,oy-42])}
  else{[-1,1].forEach(d=>al(tr(g,.72,.95),()=>go(180+d*70,196+3*S(s.t*2+d),9,'#3a9be0')));ro('Expulsa con fuerza',180,14,1-tr(g,.15,.35));ro('Se dilata y bombea menos',180,14,tr(g,.35,.5));ro('Pulmón',42,164,1-tr(g,.4,.55));ro('Agua en el pulmón',60,164,tr(g,.6,.75));ro('Edema en las piernas',180,208,tr(g,.8,.95))}},
/* ---------- apéndice ---------- */
apendice(g,s,o){const ni=o.k==='nino',G=tr(g,.1,1);fondo('#fff0e6');const pf=tr(g,ni?.78:.88,1);
  rr(-40,-30,150,196,60,'#f3b39c','#d98a70',5);for(let i=0;i<4;i++)cu([[4,30+i*34],[40,40+i*34],[104,28+i*34]],'#e39a82',3);
  const p=curva([[96,132],[138,156],[190,168],[244,154],[282,118]]),w=L(22,ni?42:46,G)*(1+.02*S(s.t*3)*G);li(p,M('#d98a70','#8f1d24',G),w+9);li(p,M('#f3b39c','#e0483f',G),w);li(p,M('#fff3ee','#f3e2a0',G),w*.5);
  const ob=tr(g,.08,.22);for(let i=0;i<9;i++){const u=1-md(s.t*.16+i/9,1),z=por(p,u);al(1-ob,()=>ci(z[0],z[1],3.600,'#8fd0f5','#fff',1))}
  if(ob>0){ci(L(60,118,ob),L(60,145,ob),11,'#8a5a3b','#5f3b22',2.400)}
  for(let i=0;i<24;i++){if(tr(g,.4,.95)*24<=i)continue;const z=por(p,.18+h(i)*.78);bac(z[0]+(h(i+3)-.5)*w*.34,z[1]+(h(i+6)-.5)*w*.34+S(s.t*2+i),'#2f7d4f',2.800)}
  if(pf>0){const z=[288,112];al(pf,()=>ci(z[0],z[1],9,'#3a0a10'));for(let i=0;i<9;i++){const u=md(s.t*.4+i/9,1),a=-1.500+(h(i)-.35)*2.600;al(pf*(1-u),()=>ci(z[0]+C(a)*u*52,z[1]+S(a)*u*46,4.500,'#d9c24a'))}}
  /* dónde duele */
  rr(284,8,64,76,22,'#ecb58e','#c98d62',2.400);ci(316,46,2.400,'#8a5a3b');const m=tr(g,.42,.66),a=tr(g,.15,.3);al(a,()=>{const r=9+2.500*S(s.t*6);ci(L(316,300,m),L(46,68,m),r+4,'#e5353f55');ci(L(316,300,m),L(46,68,m),r*.6,'#e5353f')});
  ro('El moco sale al ciego',180,200,1-tr(g,.05,.16),[140,152]);ro('Se tapa la salida',150,204,tr(g,.12,.22)*(1-tr(g,.42,.5)),[118,148]);ro('Se hincha y se infecta',170,206,tr(g,.52,.64)*(1-tr(g,ni?.76:.86,ni?.82:.92)));ro('Se perfora',250,206,pf,[286,120]);ro(m<.5?'Duele alrededor del ombligo':'Duele abajo a la derecha',190,18,a)},
/* ---------- vesícula ---------- */
vesicula(g,s){fondo('#f7f3df');const G=tr(g,.1,1),ob=tr(g,.25,.45),ct=(1-ob)*mx(0,S(s.t*1.300))*.2,z=L(1,1.2,tr(g,.4,1))-ct;
  pa('M-10 -10H370V34C300 62 210 40 150 48C90 54 40 40 -10 62Z','#a8583c');const cd=[[262,20],[258,96],[246,160],[228,232]],cy=curva([[142,84],[182,62],[222,76],[256,100]]);
  li(cd,'#5c8f2f',21);li(cd,'#dff0b0',14);li(cy,'#5c8f2f',17);li(cy,'#dff0b0',10);
  en(104,122,z,()=>{c.beginPath();c.moveTo(38,-38);c.bezierCurveTo(10,-56,-40,-30,-46,18);c.bezierCurveTo(-50,60,-8,70,18,48);c.bezierCurveTo(44,24,34,-4,48,-28);c.closePath();P(M('#8fc94a','#7a9e2e',G),M('#5c8f2f','#d8323c',tr(g,.4,.9)),L(5,11,G))});
  av(s,'x',.22);for(let i=0;i<9;i++){const u=md(i/9+s.x*1.100,1);al((1-ob)*S(u*PI)*1.6*(ct>0?1:.35),()=>{const q=por([...cy,[246,160],[228,232]],u);ci(q[0],q[1],4,'#6aa52c')})}for(let i=0;i<8;i++){const q=por(cd,md(i/8+s.x,1));ci(q[0],q[1],4,'#6aa52c')}
  const st=tr(g,.04,.2);[[92,150,9],[112,132,7],[84,126,6]].forEach((q,i)=>cal(q[0]+S(s.t*1.500+i)*1.500,q[1],q[2]*st));if(st>0){const q=ob<1?por([[108,112],[136,88],[172,65]],ob):[172,65];cal(q[0],q[1],8.500*st)}
  if(G>.5)for(let i=0;i<6;i++){const a=1.4+i*.62,d=66*z+4*S(s.t*5);al(tr(g,.6,.9),()=>li([[104+C(a)*d*.86,122+S(a)*d*.9],[104+C(a)*(d+11)*.86,122+S(a)*(d+11)*.9]],'#e5353f',4))}
  ro('La vesícula vacía la bilis',110,208,1-tr(g,.05,.2));ro('Cálculos',70,208,tr(g,.12,.22)*(1-tr(g,.32,.4)),[92,152]);ro('Cálculo atascado en el cístico',170,26,tr(g,.45,.58),[172,62]);ro('La bilis atrapada inflama la pared',124,210,tr(g,.66,.8));ro('Colédoco libre',306,150,1,[250,146])},
/* ---------- páncreas ---------- */
pancreas(g,s){fondo('#fff1e0');const G=tr(g,.12,1),ob=tr(g,.06,.2);cu([[150,-10],[66,24],[44,110],[70,190],[170,236]],'#d98a70',54);cu([[150,-10],[66,24],[44,110],[70,190],[170,236]],'#f9cdb9',42);
  c.beginPath();c.moveTo(82,84);c.bezierCurveTo(120,60,170,110,226,74);c.bezierCurveTo(280,44,350,52,348,84);c.bezierCurveTo(344,116,290,112,246,138);c.bezierCurveTo(190,172,110,176,86,150);c.closePath();P(M('#f2c063','#d8483a',G),M('#cf9330','#8f1d24',G),4);
  for(let i=0;i<8;i++){const q=tr(g,.55+i*.04,1);if(q>0)ci(120+h(i)*190,96+h(i+4)*40-(h(i)>.6?14:0),11*q,'#5b2a2a')}
  const d=curva([[330,80],[262,96],[180,122],[84,132]]);li(d,'#fff3da',L(11,17,ob));av(s,'x',.14);
  for(let i=0;i<15;i++){const u=md(i/15+s.x*(1-ob*.85),1),z=por(d,u*L(1,.93,ob)),ac=tr(g,.25+h(i)*.2,.6+h(i)*.2),sal=ob*ac,a=h(i)*TAU;const x=z[0]+C(a)*sal*22,y=z[1]+S(a)*sal*20;if(ob<.5&&u>.94){ci(z[0]-30*(u-.94)/.06,z[1]+18*(u-.94)/.06,5,'#ff7a1a','#fff',1.200);continue}ci(x,y,5.500,M('#aab3c9','#ff7a1a',ac),'#fff',1.200);if(ac<.5)li([[x-2,y],[x+2,y]],'#5d6a94',1.800);if(sal>.7)for(let j=0;j<3;j++){const b=j*2.1+s.t*3+i;li([[x+C(b)*7,y+S(b)*7],[x+C(b)*10,y+S(b)*10]],'#ffd166',2)}}
  if(ob>0)cal(L(150,88,ob),L(60,133,ob),9);for(let i=0;i<9;i++){const u=md(s.t*.3+h(i+3),1);al(tr(g,.72,.95)*(1-u),()=>go(130+i*24,L(150,214,u),5,'#ffc531'))}
  ro('Enzimas dormidas',262,24,1-tr(g,.08,.22),[262,94]);ro('Se activan al llegar al duodeno',150,206,1-tr(g,.06,.18),[72,142]);ro('Cálculo en la ampolla',92,206,tr(g,.14,.24)*(1-tr(g,.64,.7)),[88,138]);ro('Se activan adentro y lo digieren',240,24,tr(g,.42,.56),[230,96]);ro('Escapa líquido al tercer espacio',196,212,tr(g,.8,.95))},
/* ---------- vejiga y próstata ---------- */
vejiga(g,s){fondo('#fff3e6');const G=tr(g,.08,1),cie=tr(g,.1,.62),X=180;s.v=s.v==null?.5:s.v;const T=md(s.t,6)<3.800;if(cie<.9)s.v+=s.dt*(T?.16:-.3*(1-cie));else s.v+=s.dt*.1;s.v=cl(s.v,.14,L(.82,1.1,cie));const lu=L(11,.6,cie),r=L(56,74,cie*s.v);
  li([[X-120,-8],[X-52,34]],'#e9a48f',9);li([[X+120,-8],[X+52,34]],'#e9a48f',9);ci(X,80,r,'#fbd3c4',M('#d98a70','#c2382f',G),L(7,13,tr(g,.3,.9)));c.save();c.beginPath();c.arc(X,80,r-4,0,TAU);c.clip();const y=80+r-2*r*cl(s.v*.87);c.beginPath();c.moveTo(X-90,H);for(let x=X-90;x<=X+90;x+=6)c.lineTo(x,y+2*S(x*.08+s.t*2.400));c.lineTo(X+90,H);P('#f2c230');c.restore();
  const rp=L(20,40,G),yp=80+r+rp*.62;[-1,1].forEach(d=>el(X+d*(rp*.62+lu*.5),yp,rp*.8,rp*.86,M('#d98a9a','#b8405c',G),0,'#8f2f48',3));rr(X-lu/2-3,80+r-7,lu+6,H,2,'#fbd3c4');rr(X-lu/2,80+r-7,lu,H,1,'#f2c230');
  if(!T&&cie<.8)for(let i=0;i<5;i++){const u=md(s.t*1.500+i/5,1);go(X,L(yp+rp,H+8,u),L(5,2,cie),'#f2c230')}
  if(cie>.5)[-1,0,1].forEach(d=>al(tr(g,.6,.8),()=>{const q=4*S(s.t*5);fle(X+d*34,60-q,X+d*18,96+q,'#8f1d24',5)}));
  al(tr(g,.45,.6),()=>[-1,1].forEach(d=>ion('α',X+d*24,80+r-2,'#3b4a86',9)));
  ro('Se contrae y la uretra se abre',180,14,1-tr(g,.05,.2));ro('La próstata crece',70,196,tr(g,.12,.26)*(1-tr(g,.46,.52)),[X-rp*.9,yp]);ro('El descongestionante cierra el cuello',118,206,tr(g,.52,.62)*(1-tr(g,.8,.86)),[X-26,80+r]);ro('No sale: globo vesical',72,30,tr(g,.7,.85),[X-r*.7,50]);ro('Uretra cerrada',76,196,tr(g,.86,.96),[X-4,yp])},
/* ---------- filtro del glomérulo ---------- */
glomerulo(g,s,o){const k=o.k,G=tr(g,.08,1),yb=100;c.fillStyle='#ffeae4';c.fillRect(0,0,W,yb);c.fillStyle='#fff8dd';c.fillRect(0,yb,W,H-yb);if(k==='renal')al(G*.55,()=>{c.fillStyle='#9fd6f5';c.fillRect(0,0,W,yb)});
  c.fillStyle='#ef9385';c.fillRect(0,0,W,7);av(s,'x',L(52,k==='shu'?14:52,tr(g,.4,1)));const flu=k==='renal'?L(1,.1,G):k==='shu'?L(1,.08,tr(g,.35,.95)):1;
  /* barrera: endotelio y pies del podocito */
  for(let i=0;i<10;i++){const x=i*36,cer=k==='renal'?tr(G,h(i)*.75,h(i)*.75+.2):0,gap=k==='nef'?L(8,21,tr(g,.1,.7)):8;rr(x+gap/2,yb-7,36-gap,8,4,k==='shu'?M('#ef9385','#8f1d24',tr(g,.15+h(i)*.3,.5+h(i)*.3)):'#ef9385');rr(x+gap/2,yb+4,36-gap,15,6,M('#7fb8a4','#9b9484',cer),0);if(k==='nef')al(tr(g,.1,.5),()=>li([[x+gap/2+4,yb+16],[x+gap/2+10,yb+9]],'#4d8a75',2));if(cer>.02)rr(x-7,yb-9,16,30,5,`rgba(125,116,104,${cer})`)}
  for(let i=0;i<9;i++){const x=md(h(i)*400+s.x*(.8+.4*h(i+4)),400)-20,y=24+h(i+9)*52,ro2=k==='shu'?tr(g,.45,.8):0;if(ro2>.5&&x>150&&i%4){c.save();c.translate(x,y);c.rotate(i+s.t);c.beginPath();c.arc(0,0,8,0,PI);c.closePath();P('#e5484d');c.restore()}else gr(x,y,9,1,i)}
  for(let i=0;i<14;i++){const u=md(s.t*.34+h(i),1),x=10+h(i+3)*340+u*12;al(flu*S(u*PI)*1.600,()=>go(x,L(40,196,u),3.600,'#3a9be0'))}
  if(k==='renal'){const n=Math.round(L(3,12,G));for(let i=0;i<n;i++)ion('K',md(h(i+20)*400+s.x*.7,400)-20,22+h(i+26)*58,'#8a3fb0',8.500);for(let i=0;i<Math.round(L(5,20,G));i++)go(md(h(i+40)*400+s.x*.6,400)-20,20+h(i+47)*62,4,'#3a9be0');for(let i=0;i<4;i++){const u=md(s.t*.3+i/4,1);al(flu*S(u*PI)*1.5,()=>ion('K',40+i*86,L(60,186,u),'#8a3fb0',8.500))}
    ro('El riñón filtra agua, potasio y ácidos',178,206,1-tr(g,.08,.25));ro('Filtros cicatrizados',180,140,tr(g,.3,.45)*(1-tr(g,.68,.76)),[178,yb+4]);ro('Casi no filtra',180,206,tr(g,.6,.75));ro('Potasio y agua se acumulan',180,20,tr(g,.76,.9))}
  if(k==='nef'){const n=Math.round(L(9,3,G));for(let i=0;i<n;i++){const x=md(h(i+20)*400+s.x*.7,400)-20;ion('Alb',x,24+h(i+26)*50,'#c98a10',12.500)}const q=tr(g,.2,.6);for(let i=0;i<6;i++){const u=md(s.t*.26+i/6,1);al(q*S(u*PI)*1.600,()=>ion('Alb',36+i*36*1.6,L(56,186,u),'#c98a10',12.500))}
    for(let i=0;i<26;i++){if(tr(g,.45,.95)*26<=i)continue;ci(h(i+5)*W,214-h(i+9)*14+S(s.t*2+i)*1.500,4+h(i)*6,'#ffffffcc','#e3c868',1.400)}
    ro('El podocito no deja pasar albúmina',180,150,1-tr(g,.06,.2),[178,yb+12]);ro('El podocito se daña',180,150,tr(g,.14,.26)*(1-tr(g,.44,.5)),[178,yb+12]);ro('Se pierde albúmina en la orina',180,152,tr(g,.54,.66));ro('Orina espumosa',290,192,tr(g,.75,.88));ro('Queda poca albúmina: aparece edema',180,18,tr(g,.86,1))}
  if(k==='shu'){for(let i=0;i<8;i++){const u=md(s.t*.18+i/8,1);al(tr(g,.05,.2)*S(u*PI)*1.500,()=>{const x=24+i*44,y=L(16,yb-12,u);c.save();c.translate(x,y);c.rotate(s.t+i);c.fillStyle='#4f8f2a';for(let j=0;j<4;j++){c.rotate(PI/2);c.fillRect(-2.500,-9,5,9)}c.restore();ci(x,y,4.500,'#a9d65c')})}
    const q=tr(g,.4,.9);for(let i=0;i<34;i++){if(q*34<=i)continue;const x=70+h(i)*240,y=yb-12-h(i+6)*26*q;i%2?plq(x,y,5):ci(x,y,4.500,'#8f1d24')}for(let i=0;i<9;i++)al(q,()=>li([[60+i*28,yb-10],[84+i*26,yb-38+h(i)*20]],'#c9a24a',1.800));
    ro('Filtra sin formar coágulos',180,206,1-tr(g,.08,.22));ro('Toxina Shiga',84,20,tr(g,.08,.2)*(1-tr(g,.42,.5)));ro('Daña el endotelio',180,148,tr(g,.24,.36)*(1-tr(g,.5,.56)),[180,yb-3]);ro('Microtrombos',180,148,tr(g,.58,.68),[180,yb-14]);ro('Glóbulos rojos rotos',268,20,tr(g,.6,.75));ro('Casi no sale orina',180,206,tr(g,.8,.95))}},
/* ---------- mucosa del estómago ---------- */
estomago(g,s){fondo('#ffe9df');const G=g;c.fillStyle='#fff4d6';c.fillRect(0,0,W,122);for(let i=0;i<18;i++)ion('H⁺',md(h(i)*380+S(s.t*.5+i)*12,360),14+h(i+5)*52+S(s.t+i)*4,'#e0a010',8);
  const mo=L(30,5,tr(G,.05,.45));c.beginPath();c.moveTo(0,122);c.lineTo(0,122-mo);for(let x=0;x<=W;x+=8)c.lineTo(x,122-mo+2*S(x*.06+s.t*1.200));c.lineTo(W,122);c.closePath();P('#bfe6fb');
  const n=15,w=W/n,at=tr(G,.3,.5),mt=tr(G,.45,.62),dp=tr(G,.6,.78);for(let i=0;i<n;i++){const j=(h(i)-.5)*dp*16,al2=L(48,34,at)+j,d=Math.abs(i-7)/7,f=dp>.1&&d<.55?M('#f7a69a','#a066b8',dp):mt>.1&&i%3===1?M('#f7a69a','#7fc6b0',mt):'#f7a69a';rr(i*w+1,122+(48-al2)*.5,w-2,al2,7,f,'#d9786c',1.6);ci(i*w+w/2+j*.3,122+al2*.68,4+dp*2*(d<.55),M('#b4574c','#4b1d63',dp*(d<.55)))}
  c.fillStyle=M('#ffcabb','#f59a8a',tr(G,.12,.4));c.fillRect(0,170,W,60);cu([[0,200],[120,194],[240,206],[360,198]],'#d8323c',13);av(s,'x',70);for(let i=0;i<9;i++){const z=por([[0,200],[120,197],[240,203],[360,198]],md(h(i)+s.x/360,1));gr(z[0],z[1],5)}
  for(let i=0;i<9;i++){if(tr(G,.06,.3)*9<=i)continue;const x=20+h(i+3)*320+S(s.t*1.400+i)*5,y=112-h(i+8)*12;cu([[x-10,y],[x-4,y-6],[x+2,y+3],[x+9,y-3]],'#2f8f5b',5);for(let j=0;j<3;j++)cu([[x+9,y-3],[x+15,y-7+j*4+S(s.t*9+j)],[x+20,y-5+j*4]],'#2f8f5b',1.400)}
  const tu=tr(G,.76,1);if(tu>0){for(let i=0;i<60*tu;i++){const a=i*2.399,r=Math.sqrt(i)*7.200;ci(180+C(a)*r*1.150,136+S(a)*r*.86,8.500,i%4?'#6b3488':'#8a4fa8','#4b1d63',1)}for(let i=0;i<5;i++){const u=md(s.t*.4+i/5,1);al(tu*S(u*PI)*1.500,()=>go(162+i*9,L(98,54,u),5,'#c8202e'))}}
  ro('Moco que protege del ácido',180,100,1-tr(G,.05,.18));ro('H. pylori',56,146,tr(G,.12,.22)*(1-tr(G,.6,.7)),[60,112]);ro('El tumor sangra y ocupa espacio',180,206,tr(G,.88,1))},
/* ---------- epitelio del colon ---------- */
colon(g,s){fondo('#fff2ea');const G=g;const Y=128,n=14,w=W/n;for(let i=0;i<n;i++){rr(i*w+1,Y,w-2,34,7,'#f3b39c','#d98a70',1.600);ci(i*w+w/2,Y+22,4.500,'#a8604c')}c.fillStyle='#ffd3c2';c.fillRect(0,Y+36,W,70);cu([[0,206],[120,200],[240,210],[360,202]],'#d8323c',15);av(s,'x',60);
  for(let i=0;i<4;i++){const u=md(s.t*.14+i/4,1);al((1-tr(g,.1,.3))*S(u*PI)*1.5,()=>{const x=40+i*92;rr(x,L(Y,Y-34,u),20,20,6,'#f8cbb9','#d98a70',1.400)})}
  const q=tr(G,.08,.68);for(let i=0;i<70*q;i++){const a=i*2.399,r=Math.sqrt(i)*6.200,x=180+C(a)*r*1.050,y=Y-8-Math.abs(S(a))*r*1.200+(i%5)*1.2;ci(x,y,8,M('#c98ad8','#6b3488',tr(G,.5,.95)),'#4b1d63',1)}if(q>0&&q<.05)ci(180,Y+14,10,'#a066b8');
  const inv=tr(G,.68,.96);for(let i=0;i<44*inv;i++){const a=i*2.399,r=Math.sqrt(i)*6.200;ci(180+C(a)*r*1.100,Y+16+Math.abs(S(a))*r*1.350,7.500,'#6b3488','#4b1d63',1)}
  if(inv>.7)for(let i=0;i<3;i++){const u=md(s.t*.16+i/3,1);al(tr(G,.9,1),()=>{const z=por([[184,204],[240,209],[360,202]],u);ci(z[0],z[1],6,'#6b3488','#fff',1.400)})}for(let i=0;i<8;i++){const z=por([[0,206],[120,203],[240,208],[360,202]],md(h(i)+s.x/360,1));gr(z[0],z[1]+(h(i)-.5)*5,5)}
  if(G>.6)for(let i=0;i<4;i++){const u=md(s.t*.35+i/4,1);al(tr(G,.72,.9)*(1-u),()=>go(150+i*20,L(74,40,u),4.500,'#c8202e'))}
  ro('Las células se renuevan en orden',180,26,1-tr(G,.06,.2));ro('Una célula mutada se multiplica',180,26,tr(G,.1,.2)*(1-tr(G,.32,.4)));ro('Pólipo: tarda unos 10 años',180,22,tr(G,.44,.54)*(1-tr(G,.7,.76)));ro('Cáncer: invade y sangra',180,18,tr(G,.8,.9));ro('Llega a la sangre',292,184,tr(G,.92,1),[262,206])},
/* ---------- vellosidades del intestino ---------- */
intestino(g,s){fondo('#fff6e2');const G=tr(g,.1,1),n=5,al2=L(118,52,G);c.fillStyle='#e58f7c';c.fillRect(0,196,W,30);
  for(let i=0;i<n;i++){const x=36+i*72,y=200-al2*(1-.12*h(i)*G);rr(x-20,y,40,220-y,20,M('#f7a08d','#e0765f',G),'#c9614c',2.600);cu([[x-5,198],[x-6,y+34],[x,y+16],[x+6,y+34],[x+5,198]],'#d8323c',3.400)}
  av(s,'x',L(26,92,G));for(let i=0;i<Math.round(L(12,26,G));i++){const x=md(h(i)*400+s.x*(.8+.5*h(i+4)),400)-20,y=14+h(i+7)*L(48,112,G);go(x,y,5,'#3a9be0')}
  for(let i=0;i<10;i++){const u=md(s.t*.26+i/10,1),x=36+(i%5)*72,y0=200-al2;al((1-G*.9)*S(u*PI)*1.500,()=>go(x+(i%2?26:-26)*(1-u),L(y0-10,y0+40,u),5,'#3a9be0'))}
  /* el cotransporte sigue vivo */
  for(let i=0;i<6;i++){const u=md(s.t*.2+i/6,1),x=36+((i*2)%5)*72,y0=200-al2;al(S(u*PI)*1.500,()=>{const xx=x+(i%2?30:-30)*(1-tr(u,0,.7)),yy=L(y0-26,y0+30,u);ion('Na',xx-8,yy,'#1d9b94',7.500);hexa(xx+8,yy,7,'#4a7fd6');go(xx,yy+13,4,'#3a9be0')})}
  for(let i=0;i<8;i++){if(tr(g,.05,.4)*8<=i)continue;vir(24+i*46+S(s.t+i)*4,L(30,190-al2,.6+.3*h(i))+S(s.t*1.300+i)*4,7.500,'#2f8f5b',s.t*.5+i)}
  ro('Absorbe agua con sodio y glucosa',180,14,1-tr(g,.05,.2));ro('El virus daña las vellosidades',180,14,tr(g,.12,.26)*(1-tr(g,.5,.58)));ro('El agua se pierde',300,14,tr(g,.6,.72));if(G>.7)fle(292,66,348,66,'#14162b',5*tr(g,.7,.85));ro('Sodio y glucosa siguen entrando: sirve el SRO',170,212,tr(g,.76,.92))},
/* ---------- hígado ---------- */
higado(g,s){const G=tr(g,.08,1);fondo('#fff1e4');const as=tr(g,.5,1);
  li([[150,236],[150,150]],'#6f7fc0',L(18,30,G));li([[150,236],[150,150]],'#a9b6ee',L(11,22,G));li([[214,84],[262,40],[300,40]],'#d98a9a',11);
  en(150,104,[6.3,5.7],()=>{c.translate(-20,-19.500);pa(HI,M('#b5533c','#a98a63',G),'#7c3b26',.7)});for(let i=0;i<17;i++){const x=70+h(i)*150,y=58+h(i+5)*66,q=tr(g,.12+h(i)*.4,.5+h(i)*.4);if(q>0)ci(x,y,L(2,11,q),'#d9a06c','#7c5a34',1.600)}
  av(s,'x',L(.24,.11,G));const pas=tr(g,.35,.85);for(let i=0;i<9;i++){const u=md(i/9+s.x,1);if(u<.5)ion('NH₃',150+(h(i)-.5)*6,L(230,120,u/.5),'#e07a1a',10);else{const z=por([[150,120],[196,96],[262,42],[306,40]],(u-.5)/.5),ma=i/9<pas;if(ma)ion('NH₃',z[0],z[1],'#e07a1a',10);else ci(z[0],z[1],4.500,'#4caf6e','#fff',1.200)}}
  const y=L(236,176,as);c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=8)c.lineTo(x,y+2.200*S(x*.05+s.t*1.700));c.lineTo(W,H);c.closePath();al(.85,()=>P('#ffd98a'));
  const b=tr(g,.6,1);en(318,48,[2.15,2.15],()=>{c.translate(-20,-18.500);pa(CT,'#d67b90');pa(CE,M('#f6a9b8','#a9a3b5',b));pa(CF,0,M('#d2708a','#7d7890',b),1.700)},b*.12*S(s.t*2));if(b>.4&&!mudo)for(let i=0;i<3;i++)al(b*(1-md(s.t*.5+i/3,1)),()=>tx('z',338+i*5,26-md(s.t*.5+i/3,1)*20,15,'#5d5a78'));
  ro('Limpia el amonio',96,20,1-tr(g,.08,.25));ro('Fibrosis y nódulos',84,20,tr(g,.28,.42)*(1-tr(g,.66,.72)),[110,76]);ro('Sube la presión portal',250,150,tr(g,.4,.52)*(1-tr(g,.7,.76)),[160,176]);ro('Ascitis',52,200,tr(g,.75,.88));ro('El amonio llega al cerebro',250,96,tr(g,.74,.88),[304,58])},
/* ---------- volemia ---------- */
volemia(g,s,o){const ni=o.k==='nino',G=tr(g,.06,1),ta=tr(g,.7,1),fc=L(o.f[0],o.f[1],tr(g,.05,.75));fondo('#fff0ea');av(s,'c',fc/60);const b=md(s.c,1),p=Math.exp(-Math.pow((b-.18)/.09,2));
  en(66,86,[4.3*(1-.13*p),4.3*(1-.13*p)],()=>{c.translate(-20,-19.500);pa(HE,'#e5484d','#a5282f',1)});ro(Math.round(fc)+' por minuto',66,176,1);
  rr(136,26,96,150,20,'#ffeae4','#ef9385',7);c.save();c.beginPath();rr(140,30,88,142,16);c.clip();const nv=L(.93,.4,G),y=172-142*nv;c.beginPath();c.moveTo(130,H);for(let x=130;x<=240;x+=5)c.lineTo(x,y+2.600*S(x*.1+s.t*2.600)+(b<.3?-1.5:0));c.lineTo(240,H);P('#d8323c');for(let i=0;i<9;i++)gr(150+h(i)*66,L(y+12,164,h(i+5)),7,1,i+s.t*.5);c.restore();
  const f=tr(g,.05,.2);for(let i=0;i<9;i++){const u=md(s.t*.7+i/9,1);al(f*(1-u*.6),()=>go(L(236,250,mn(1,u*2)),L(150,232,u*u),5.500,ni?'#c9a24a':'#c8202e'))}if(f>0)ci(233,148,6*f,'#5f0f18');
  /* piel y órganos: los vasos de la piel se cierran primero */
  const vc=tr(g,.2,.6);[[318,56,'Piel',vc],[318,148,'Órganos',ta]].forEach((z,i)=>{const w=i?L(16,9,ta):L(16,3,vc);li([[232,i?104:74],[276,z[1]],[300,z[1]]],'#ef9385',w+5);li([[232,i?104:74],[276,z[1]],[300,z[1]]],'#d8323c',w);ci(z[0],z[1],30,i?M('#f0938a','#7f7690',z[3]):M('#f7c4a4','#dfe3ea',z[3]),'#fff',3);if(!mudo)tx(z[2],z[0],z[1]+1,12,'#14162b')});
  ro('Vaso lleno: todo se perfunde',180,206,1-tr(g,.05,.18));ro(ni?'Pierde agua por la diarrea':'Pierde sangre',184,206,tr(g,.12,.22)*(1-tr(g,.36,.42)));ro('Compensa: late rápido y cierra la piel',180,206,tr(g,.44,.54)*(1-tr(g,.72,.78)));ro('Ya no compensa: cae la presión',180,206,tr(g,.8,.9))},
/* ---------- piel quemada ---------- */
piel(g,s,o){const ag=o.k==='agua',G=tr(g,.1,1),hi=16*tr(g,.45,1),ye=74-hi;fondo('#eaf6ff');
  const ca=tr(g,.02,.12)*(1-tr(g,.5,.7));c.fillStyle='#ffd9c2';c.fillRect(0,ye+20,W,H);c.fillStyle='#f2b894';c.fillRect(0,ye,W,22);for(let i=0;i<20;i++)rr(i*18+1,ye+2,16,17,5,'#f7c9a9','#d99a72',1.200);
  al(tr(g,.12,.4),()=>{c.save();c.beginPath();c.rect(0,ye,W,H);c.clip();el(180,ye,L(20,150,G),L(12,74,G),'#ffab9a');el(180,ye,L(14,104,G),L(9,48,G),'#e5503a');el(180,ye,L(8,62,G),L(6,26,G),'#6b2a20');c.restore()});
  const yv=176;c.fillStyle='#ef9385';c.fillRect(0,yv-17,W,34);c.fillStyle='#ffeae4';c.fillRect(0,yv-12,W,24);for(let i=0;i<9;i++)al(tr(g,.25,.5),()=>{c.fillStyle='#ffd9c2';c.fillRect(24+i*38,yv-18,9,8)});
  av(s,'x',L(64,34,G));for(let i=0;i<Math.round(L(13,11,G));i++)gr(md(h(i)*400+s.x*(.8+.4*h(i+4)),400)-20,yv+(h(i+9)-.5)*10,7.500);for(let i=0;i<Math.round(L(18,6,G));i++)ci(md(h(i+30)*400+s.x*.9,400)-20,yv+(h(i+39)-.5)*17,3,'#ffc531','#c98a10',.8);
  for(let i=0;i<18;i++){const u=md(s.t*.24+h(i+3),1);al(tr(g,.3,.6)*S(u*PI)*1.500,()=>ci(28+(i%9)*38+S(u*5+i)*7,L(yv-12,ye+34,u),3.600,'#ffc531','#c98a10',.9))}
  if(ag){for(let i=0;i<9;i++){const u=md(s.t*.9+h(i+3),1);al(ca*1.2,()=>go(130+i*12,L(-10,ye-4,u),6,'#5fb8ee'))}for(let i=0;i<4;i++)al(ca*.8,()=>cu([[120+i*40,30],[112+i*40,18+3*S(s.t*3+i)],[126+i*40,8],[118+i*40,-4]],'#9fb4c6',4))}
  else en(180,ye+4,[1.900*ca,1.900*ca*(1+.06*S(s.t*9))],()=>{c.translate(-20,-37);pa('M19 37C8.500 36 6 26 11 19.500C12 22.500 13.500 23.500 15.500 22.500C13.500 14.500 18 8 24 3.500C23.500 10 27 12 30 17C35 26 31 36.500 19 37Z','#f2541b');pa('M20 36C14 35 13.500 28.500 17 24.500C18 26.500 19 27 20.500 26C20 22.500 21.500 20 24 18C24.500 22 28 24 27.500 29C27 33.500 24 36.300 20 36Z','#ffc531')});
  ro('La piel retiene agua y calor',180,30,1-tr(g,.02,.1));ro('Capilar',46,208,1-tr(g,.2,.35),[46,188]);ro('Zona de coagulación',96,22,tr(g,.5,.62)*(1-tr(g,.94,1)*0),[160,ye+10]);ro('Hiperemia',306,30,tr(g,.58,.7),[282,ye+28]);ro('El capilar se abre y escapa plasma',180,208,tr(g,.42,.55)*(1-tr(g,.78,.84)));ro('Edema afuera, poco volumen adentro',180,208,tr(g,.86,.96))},
/* ---------- cadera ---------- */
hueso(g,s){fondo('#ffeee4');const po=tr(g,.05,.35),q=tr(g,.44,.62),ck=tr(g,.6,1),dx=-13*q,dy=-15*q;
  c.beginPath();c.arc(252,70,49,PI*1.12,PI*2.12);P(0,'#e6d6bb',15);const F='#fff3da',B='#b99f73';
  en(dx,dy,1,()=>{c.beginPath();c.moveTo(214,58);c.lineTo(172,84);c.bezierCurveTo(152,62,124,74,128,104);c.bezierCurveTo(130,130,138,150,138,256);c.lineTo(190,256);c.bezierCurveTo(188,176,196,136,234,104);c.closePath();P(F,B,3);
    for(let i=0;i<22;i++){const t=h(i),x=i<9?L(158,204,h(i+4)):148+h(i+4)*30,y=i<9?L(118,82,h(i+4))+(h(i+7)-.5)*20:120+t*100;ci(x,y,L(1.6,5,po),'#e3cfa6')}
    if(q>0)li([[212,54],[219,68],[213,80],[225,92],[229,106]],'#8f1d24',L(1,5,q))});
  en(248,72,1,()=>{ci(0,0,35,M(F,'#cfc6cf',ck),B,3);for(let i=0;i<7;i++)ci(C(i*2.4)*18,S(i*2.4)*18,L(1.6,4.5,po),'#e3cfa6')},q*-.3);
  const ar=[[176,256],[178,160],[196,118],[222,98],[248,84]];en(dx,dy,1,()=>cu(ar.slice(0,4),'#d8323c',5));al(1-q,()=>cu(ar.slice(2),'#d8323c',5));av(s,'x',.4);for(let i=0;i<8;i++){const u=md(i/8+s.x,1);al(q>.4&&u>.7?0:1,()=>{const z=por(ar,q>.4?mn(u,.7):u);ci(z[0]+dx,z[1]+dy,3,'#ffd9d2')})}
  if(q>.5)for(let i=0;i<5;i++){const u=md(s.t*.5+i/5,1);al((1-u)*tr(g,.55,.65),()=>go(L(214,222,u),L(100,150,u)+h(i)*6,4,'#c8202e'))}
  const ca=tr(g,.3,.42)*(1-tr(g,.55,.62));al(ca,()=>{const x=L(20,112,tr(g,.3,.44));fle(x-44,108,x,108,'#14162b',9)});
  al(tr(g,.62,.74),()=>fle(98,176,98,132,'#e5353f',6));
  ro('Hueso denso',74,40,1-tr(g,.05,.2),[158,96]);ro('Osteoporosis: hueso poroso',84,30,tr(g,.18,.28)*(1-tr(g,.42,.5)),[156,130]);ro('Caída leve',60,150,ca);ro('Se quiebra el cuello del fémur',108,24,tr(g,.56,.66),[208,62]);ro('Arteria que nutre la cabeza',276,176,1-tr(g,.4,.5),[204,114]);ro('La pierna se acorta',66,196,tr(g,.66,.78));ro('Cabeza sin irrigación',286,166,tr(g,.76,.9),[256,96])},
/* ---------- pie y nervio ---------- */
pie(g,s){fondo('#eef6ff');c.fillStyle='#cdd9e8';c.fillRect(0,196,W,30);const ne=tr(g,.08,.4),ca=tr(g,.35,.62),ul=tr(g,.6,1),f=md(s.t,1.800)/1.800,pi2=f<.5?S(f*2*PI):0,sn=(1-ne),up=sn*(f>.42&&f<.8?S((f-.42)/.38*PI):0)*10;
  en(0,-up,1,()=>{c.beginPath();c.moveTo(52,-20);c.lineTo(52,132);c.bezierCurveTo(34,158,38,186,62,186);c.lineTo(284,186);c.bezierCurveTo(312,186,314,158,290,152);c.bezierCurveTo(230,140,170,118,138,70);c.lineTo(130,-20);c.closePath();P('#ecb58e','#c98d62',3);c.beginPath();c.arc(290,164,8,-1,1.2);P(0,'#c98d62',2.400);
    const nv=curva([[232,180],[176,170],[104,156],[82,96],[84,-10]]);li(nv,M('#ffc531','#b9b2a4',ne),6);if(ne>.5)for(let i=0;i<7;i++){const z=por(nv,.08+i*.14);li([[z[0]-4,z[1]-4],[z[0]+4,z[1]+4]],'#ecb58e',4)}
    for(let i=0;i<3;i++){const u=f*1.700-.25-i*.07;if(u>0&&u<1)al(sn,()=>{const z=por(nv,u);ci(z[0],z[1],7-i*1.500,'#fff27a','#e09a12',1.600)})}
    if(ca>0)el(232,184,L(4,30,ca),L(2,9,ca),'#e8d28a',0,'#b99a4a',2);if(ul>0){el(232,184,L(2,19,ul),L(1,11,ul),'#c8202e',0,'#7d1220',2.400);el(232,186,9*ul,5*ul,'#5f0f18')}});
  ci(232,199,7,'#6f7d94');al(pi2,()=>[-1,0,1].forEach(d=>fle(232+d*16,222,232+d*13,206,'#e5353f',4)));
  ro('¡Duele! Saca el pie',240,40,sn*(f>.4&&f<.85?1:0));ro('El nervio avisa',232,112,1-tr(g,.08,.25),[150,164]);ro('Nervio dañado: no avisa',226,40,tr(g,.3,.42)*(1-tr(g,.58,.66)),[92,120]);ro('Callo por la presión repetida',226,112,tr(g,.46,.56)*(1-tr(g,.72,.78)),[236,176]);ro('Úlcera, y no la siente',240,112,tr(g,.8,.92),[236,178])}
};
/* escena, opciones y cifras de cada caso: de un valor habitual al que trae el caso */
const N=(n,a,b,u='',d=0,e)=>({n,a,b,u,d,e}),Tx=(n,...l)=>({n,l});
const X={
hta:['vaso',{k:'hta'},[N('PA',[120,80],[168,102],'mmHg')]],dlp:['vaso',{k:'dlp'},[N('LDL',90,182,'mg/dL')]],obesidad:['grasa',{},[N('Glicemia en ayunas',88,112,'mg/dL')]],
dm:['glucosa',{k:'dm'},[N('HbA1c',5.4,9.4,'%',1)]],pie:['pie',{},[Tx('Monofilamento','lo siente','no lo siente')]],cad:['glucosa',{k:'cad'},[N('HGT',95,480,'mg/dL'),N('FR',16,30,'rpm')]],
ic:['corazon',{k:'ic'},[N('FEVI',60,30,'%'),N('SatO₂',98,89,'%')]],sca:['vaso',{k:'sca'},[Tx('ECG','normal','normal','isquemia','SDST en V1 a V4')]],arritmias:['corazon',{k:'fa'},[N('Pulso',72,128,'lpm'),Tx('Ritmo','regular','irregular')]],
tvp:['vaso',{k:'tvp'},[N('Pantorrilla',0,4,'cm más')]],acv:['cerebro',{k:'acv'},[Tx('Cerebral media','abierta','abierta','tapada','tapada','tapada')]],acvh:['cerebro',{k:'acvh'},[N('Glasgow',15,12)]],'acvh-pe':['cerebro',{k:'acvh-pe'},[N('PA',[118,72],[201,116],'mmHg',0,'pronto')]],
epilepsia:['neuronas',{},[Tx('Freno del GABA','activo','débil')]],neumonia:['alveolo',{k:'neu'},[N('SatO₂',97,87,'%'),N('FR',16,30,'rpm')]],epoc:['bronquio',{m:.5,e:.9,q:.8,a:1,s:1,t1:'Bronquio inflamado y con moco',t2:'Alvéolos rotos: aire atrapado'},[N('SatO₂',97,84,'%'),N('PaCO₂',40,58,'mmHg')]],
epa:['alveolo',{k:'epa'},[N('PA',[130,80],[210,110],'mmHg',0,'pronto'),N('SatO₂',98,82,'%')]],apendicitis:['apendice',{},[N('Leucocitos',7000,15800)]],'apendicitis-f':['apendice',{},[N('Leucocitos',7000,14500),N('PCR',2,68,'mg/L')]],biliar:['vesicula',{},[N('T°',36.6,38.4,'°C',1),Tx('Bilirrubina','normal','normal')]],
cirrosis:['higado',{},[N('INR',1,1.9,'',1),N('Albúmina',4.2,2.6,'g/dL',1)]],pancreatitis:['pancreas',{},[N('Lipasa',40,1800,'U/L'),N('FC',76,112,'lpm')]],gastrico:['estomago',{},[Tx('Etapa','sana','gastritis','atrofia','metaplasia','displasia','cáncer'),N('Hb',13.5,8.9,'g/dL',1,'tarde')]],
colon:['colon',{},[Tx('Etapa','sano','pólipo','pólipo','cáncer')]],hbp:['vejiga',{},[Tx('Orina','sale','sale con esfuerzo','no sale')]],renal:['glomerulo',{k:'renal'},[N('VFG',100,14,'mL/min'),N('Potasio',4.2,6.4,'mEq/L',1)]],
politrauma:['volemia',{f:[80,128]},[N('FC',80,128,'lpm',0,'fc'),N('PA',[120,76],[86,54],'mmHg',0,'tarde')]],cadera:['hueso',{},[Tx('Cabeza del fémur','irrigada','irrigada','irrigada','en riesgo','en riesgo')]],quemados:['piel',{},[N('FC',80,120,'lpm')]],
'p-laringitis':['laringe',{},[{n:'Resistencia al aire',r:1}]],'p-sbo':['bronquio',{e:1.15,q:1,a:.5,v:1,r:1,t1:'Edema y tapones de moco',t2:'El aire queda atrapado'},[N('SatO₂',98,91,'%'),N('FR',35,62,'rpm')]],'p-asma':['bronquio',{m:1.35,e:.5,q:.6,a:.6,r:1,t1:'El músculo se aprieta',t2:'El aire queda atrapado'},[N('SatO₂',98,92,'%'),N('FR',20,34,'rpm')]],
'p-neumonia':['alveolo',{k:'neu'},[N('SatO₂',98,94,'%'),N('FR',24,48,'rpm')]],'p-shock':['volemia',{k:'nino',f:[120,190]},[N('FC',120,190,'lpm',0,'fc'),N('PA',[92,54],[70,40],'mmHg',0,'tarde')]],'p-diarrea':['intestino',{},[N('Peso perdido',0,6,'%')]],'p-apendicitis':['apendice',{k:'nino'},[N('Leucocitos',8000,16000)]],
'p-nefrotico':['glomerulo',{k:'nef'},[N('Albúmina',4,1.8,'g/dL',1)]],'p-shu':['glomerulo',{k:'shu'},[N('Plaquetas',300000,45000),N('Hb',12,6.5,'g/dL',1)]],'p-convfebril':['neuronas',{k:'fiebre'},[N('T°',36.8,39.5,'°C',1,'pronto')]],
'p-meningitis':['cerebro',{k:'men'},[N('Glucosa en LCR',60,20,'mg/dL')]],'p-tec':['cerebro',{k:'tec'},[N('Glasgow',15,11)]],'p-quemaduras':['piel',{k:'agua'},[N('FC',100,150,'lpm')]],'p-dm1':['glucosa',{k:'dm1'},[N('Glicemia',90,480,'mg/dL'),N('pH',7.4,7.12,'',2)]]};
const PG={hta:[.02,.1,.25,.55,9],dlp:[.02,.06,.16,.45,.85],obesidad:[.02,.1,.45,.66,9],dm:[.02,.12,.4,.62,9],pie:[.02,.08,.25,.42,9],cad:[.02,.14,.35,.5,.8],ic:[.02,.12,.3,.42,.62],sca:[.02,.3,.42,.62,.76],arritmias:[.02,.3,.42,.62,.88],tvp:[.02,.15,.45,9,9],acv:[.05,.4,.58,.75,9],acvh:[.02,.24,.5,.7,9],'acvh-pe':[.02,.08,.24,.5,9],epilepsia:[.15,.5,.76,9,9],neumonia:[.06,.16,.35,.62,.78],epoc:[.02,.15,.4,.66,.85],epa:[.02,.08,.2,.55,9],apendicitis:[.08,.25,.42,.86,.97],'apendicitis-f':[.08,.25,.42,.86,.97],biliar:[.02,.06,.3,9,9],cirrosis:[.02,.12,.42,.6,.74],pancreatitis:[.04,.25,.5,.75,9],gastrico:[.04,.167,.334,.667,.834],colon:[.02,.08,.2,.7,.92],hbp:[.02,.1,.35,.58,.82],renal:[.02,.15,.45,.76,9],politrauma:[.02,.12,9,9,9],cadera:[.05,.3,.5,9,9],quemados:[.02,.14,.3,.55,9],'p-laringitis':[.02,.12,.45,.66,9],'p-sbo':[.04,.15,.6,.74,.9],'p-asma':[.02,.1,.3,.66,.85],'p-neumonia':[.06,.16,.35,.62,.8],'p-shock':[.04,.15,.42,.6,.74],'p-diarrea':[.05,.12,.45,9,9],'p-apendicitis':[.08,.25,.42,.76,.94],'p-nefrotico':[.1,.3,.6,.84,9],'p-shu':[.02,.06,.24,.58,.8],'p-convfebril':[.02,.05,.28,.55,.8],'p-meningitis':[.02,.06,.12,.4,.75],'p-tec':[.02,.12,.4,.6,.88],'p-quemaduras':[.02,.14,.3,.66,9],'p-dm1':[.04,.25,.45,.62,.85]};
const nf=(v,d)=>(v+1e-9).toLocaleString('es-CL',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:true});
const cifra=(z,g)=>{if(z.r)return'×'+Math.round(1/Math.pow(L(1,.5,tr(g,.12,1)),4));if(z.l)return z.l[mn(z.l.length-1,Math.floor(cl(g)*z.l.length))];const u=z.e==='tarde'?tr(g,.68,1):z.e==='pronto'?tr(g,.02,.45):z.e==='fc'?tr(g,.05,.75):tr(g,.12,1),v=[].concat(z.a).map((a,i)=>nf(L(a,[].concat(z.b)[i],u),z.d));return v.join('/')+(z.u?' '+z.u:'')};
/* motor: un solo reloj, dibuja solo lo que se ve en pantalla */
const viv=new Set();let raf=0,ant=0,ult=0;const qt=()=>window.quietoOn?quietoOn():matchMedia('(prefers-reduced-motion:reduce)').matches;
function pinta(v){const k=v.cv,dpr=mn(2.5,devicePixelRatio||1),w=k.clientWidth;if(!w)return;const pw=Math.round(w*dpr),ph=Math.round(w*H/W*dpr);if(k.width!==pw||k.height!==ph){k.width=pw;k.height=ph}c=k.getContext('2d');mudo=v.mudo;c.setTransform(pw/W,0,0,pw/W,0,0);c.globalAlpha=1;v.s.g=v.g;E[X[v.id][0]](v.g,v.s,X[v.id][1]);
  if(v.hud){const t=X[v.id][2].map(z=>cifra(z,v.g));t.forEach((x,i)=>{if(v.hud[i]&&v.hud[i].textContent!==x)v.hud[i].textContent=x})}if(v.cb)v.cb(v.g)}
function reloj(t){raf=0;t=performance.now();const dr=mn(.6,(t-ant)/1000||.016),dt=mn(.12,dr);ult=t;ant=t;let hay=0;for(const v of viv){if(!v.cv.isConnected){viv.delete(v);v.ob&&v.ob.disconnect();continue}if(!v.ve)continue;hay=1;
    if(v.d>0){v.e+=dr;const u=cl(v.e/v.d);v.g=L(v.g0,v.g1,v.lin?u:u*u*(3-2*u));if(u>=1){v.d=0;const f=v.fin;v.fin=null;f&&f()}}
    if(!v.q||v.d>0||v.suc){v.s.dt=v.q?0:dt;v.s.t+=v.q?0:dt;v.suc=0;pinta(v)}if(v.q&&!v.d&&!v.suc&&!v.esp)continue;
    if(v.esp>0){v.esp-=dr;if(v.esp<=0){const f=v.aut;v.aut=null;f&&f()}}}
  if(hay&&!document.hidden)raf=requestAnimationFrame(reloj)}
const anda=()=>{if(!raf){ant=performance.now();raf=requestAnimationFrame(reloj)}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)anda()});
/* si el visor no entrega cuadros, sigue igual con un temporizador */
setInterval(()=>{if(document.hidden||!viv.size||qt())return;const t=performance.now();if(t-ult>260){let v=0;for(const x of viv)if(x.ve&&x.cv.isConnected)v=1;if(v){cancelAnimationFrame(raf);reloj(t)}}},90);
/* ---------- corazón del electro: contracción y conducción siguen al trazado ---------- */
const est=new WeakMap();
function electro(cv,d,T){const dpr=mn(2.5,devicePixelRatio||1),w=cv.clientWidth;if(!w)return;const pw=Math.round(w*dpr),ph=Math.round(w*H/W*dpr);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}c=cv.getContext('2d');mudo=false;c.setTransform(pw/W,0,0,pw/W,0,0);c.globalAlpha=1;
  let s=est.get(cv);if(!s){s={T,x:0};est.set(cv,s)}const dt=mx(0,mn(.1,T-s.T));s.T=T;s.dt=dt;
  const k=d.k,W0=d.W||600,u=md(T*100,W0),desde=L2=>{let m=1e9;for(const x of L2)m=mn(m,md(u-x,W0));return m},Q=d.q||[],PP=d.p||(d.pq?Q.map(x=>x-d.pq):null),dq=Q.length?desde(Q.map(x=>x-5)):1e9,dp=PP?desde(PP.map(x=>x-6)):1e9,bell=(x,m,a)=>Math.exp(-((x-m)*(x-m))/(2*a*a));
  const tv=k==='tv',V=k==='fv'||k==='as'||k==='tdp'?0:bell(dq,20,8)*(tv?.6:k==='tsv'?.72:1),A=PP?bell(dp,13,6):k==='tsv'?bell(dq,18,6)*.5:0,X=176,Y=112,co=k==='as'?'#a08a90':'#d8434a';fondo('#fff0ea');
  /* grandes vasos y lo que alcanza a salir en cada latido */
  const ao=curva([[X+6,Y-34],[X+4,Y-78],[X+34,Y-100],[X+64,Y-84],[X+70,Y-40]]),pul=curva([[X-10,Y-34],[X+14,Y-70],[X+52,Y-62]]);li(pul,'#6f4a8c',17);li(ao,'#c23b41',21);li(ao,'#ffb0a6',12);s.x+=dt*V*2.6;for(let i=0;i<7;i++){const z=por(ao,md(i/7+s.x*.5,1));gr(z[0],z[1],5)}
  const tem=k==='fv'?1:k==='tdp'?.7:0,jx=tem*1.5*S(T*61),jy=tem*1.3*S(T*47+1),K=5.4;
  c.save();c.translate(X+jx,Y+jy);c.scale(K*(1-.07*V),K*(1-.055*V));c.translate(-20,-19.5);pa(HE,co,'#a5282f',.9);c.restore();
  const cam=(x,y,a,b,z,f)=>el(X+x+jx,Y+y+jy,a*z,b*z,f),af=k==='fa'?.05*S(T*37):k==='fl'?.05*S(T*2*PI*5):0;cam(-39,-33,23,20,1-.24*A+af,k==='as'?'#7d6a80':'#8a3a63');cam(35,-33,22,19,1-.24*A-af,k==='as'?'#c9b3b3':'#ff9c94');cam(-20,18,21,36,1-.34*V,k==='as'?'#7d6a80':'#8a3a63');cam(24,20,22,40,1-.36*V,k==='as'?'#c9b3b3':'#ff9c94');
  /* pared comprometida y su arteria */
  if(d.pared!==undefined){const pr=d.pared,te={ant:[12,26,34,46],inf:[2,66,66,27],lat:[62,0,27,54]}[pr],rep=bell(dq,20,8);if(te){c.save();c.translate(X,Y);c.scale(K,K);c.translate(-20,-19.5);if(!pd[HE])pd[HE]=new Path2D(HE);c.clip(pd[HE]);c.translate(20,19.5);c.scale(1/K,1/K);c.translate(-X,-Y);al(.88,()=>el(X+te[0],Y+te[1],te[2],te[3],'#4c4768'));al(.35+.25*S(T*5),()=>el(X+te[0],Y+te[1],te[2]*1.12,te[3]*1.1,0,0,'#ffb347',4));c.restore()}
    const AR={ant:[[X+16,Y-52],[X+10,Y-24],[X+14,Y+10],[X+10,Y+50],[X+2,Y+68]],lat:[[X+16,Y-52],[X+44,Y-50],[X+70,Y-24],[X+66,Y+10],[X+48,Y+34]],inf:[[X-12,Y-50],[X-52,Y-46],[X-72,Y-20],[X-58,Y+18],[X-24,Y+54],[X+6,Y+66]]};for(const q in AR){const p=curva(AR[q]),t=q===pr;cu(p,'#fff',9);cu(p,t?'#8d7f9a':'#d8232f',5.5);if(t){cu(p.slice(0,8),'#d8232f',5.5);ci(p[8][0],p[8][1],7,'#5f0f18','#fff',2)}else for(let i=0;i<4;i++){const z=por(p,md(i/4+T*.35,1));ci(z[0],z[1],1.9,'#ffd9d2')}}
    const no={ant:['Descendente anterior',292,196,16,20],lat:['Circunfleja',310,150,68,4],inf:['Coronaria derecha',72,196,-60,14]};if(no[pr]){const n=no[pr];ro(n[0],n[1],n[2],1,[X+n[3],Y+n[4]])}else ro('Las tres coronarias abiertas',180,212);return}
  if(k==='st')al(.8,()=>el(X+17,Y+42,22,22,'#4c4768'));
  /* sistema de conducción */
  const SA=[X-50,Y-54],AV=[X-4,Y-6],HI=[X-1,Y+10],ra=[[SA,[X-30,Y-34],AV],[SA,[X-10,Y-52],[X+40,Y-40]]],rv=[[AV,HI,[X-10,Y+46],[X-30,Y+56],[X-44,Y+14]],[AV,HI,[X+12,Y+54],[X+36,Y+60],[X+50,Y+12]]],ap=k==='as'?.35:.75;[...ra,...rv].forEach(p=>al(ap,()=>cu(p,'#ffe3b0',3)));
  const tramo=(p,f)=>{const q=curva(p,16),n=Math.round(cl(f)*16);if(n>0)cu(q.slice(0,mx(2,n+1)),'#fff27a',5.5)},luz=(z,a,m=15)=>al(a,()=>{ci(z[0],z[1],m,'#ffd16699');ci(z[0],z[1],m*.6,'#fff27a')});
  if(PP&&dp<26){const f=dp/11;if(dp<16)ra.forEach(p=>tramo(p,f));al(bell(dp,8,5)*.4,()=>{cam(-39,-33,23,20,1,'#fff27a');cam(35,-33,22,19,1,'#fff27a')});luz(SA,1-cl(dp/9))}
  if(d.pq){const pr=dq>40&&dp>11&&dp<26;if(pr)luz(AV,.95,13+3*S(T*20))}
  const nace=!['tv','fv','tdp','as'].includes(k);if(nace&&dq<14)rv.forEach(p=>tramo(p,dq/9));al(nace||tv?bell(dq,28,1)*0+bell(dq,33,6)*.42:0,()=>{cam(-20,18,21,36,1,'#b9a0ff');cam(24,20,22,40,1,'#b9a0ff')});
  ci(SA[0],SA[1],6.5,'#ffc531','#fff',2);ci(AV[0],AV[1],6,'#ffc531','#fff',2);
  if(k==='fa')for(let i=0;i<9;i++){const e=Math.floor(T*9+i*.37),x=X+(i%2?-39:35)+(h(e+i*13)-.5)*34,y=Y-33+(h(e*3+i)-.5)*26;al(1-md(T*9+i*.37,1),()=>li([[x-6,y+5],[x+1,y-2],[x-1,y+2],[x+6,y-5]],'#fff27a',3.2))}
  if(k==='fl'){const a=-T*TAU*5,R2=15;el(X-39,Y-33,R2,R2*.85,0,0,'#ffe3b0',3);for(let i=0;i<7;i++)al(1-i/7,()=>ci(X-39+C(a+i*.26)*R2,Y-33+S(a+i*.26)*R2*.85,5-i*.4,'#fff27a'))}
  if(k==='tsv'){const a=-T*TAU*3,R2=12;for(let i=0;i<8;i++)al(1-i/8,()=>ci(AV[0]+C(a+i*.24)*R2,AV[1]+S(a+i*.24)*R2,5-i*.35,'#fff27a'))}
  if(tv){const z=[X+36,Y+42];ci(z[0],z[1],7,'#fff27a','#e8461c',2.6);for(let i=0;i<3;i++){const f=cl((dq-i*4)/22);if(f>0&&f<1)al((1-f)*.9,()=>ci(z[0],z[1],8+f*52,0,'#fff27a',4))}}
  if(k==='tdp'){const a=T*TAU*.5;for(let i=0;i<10;i++)al(1-i/10,()=>ci(X+4+C(a-i*.22)*34,Y+26+S(a-i*.22)*30,8-i*.5,'#fff27a'))}
  if(k==='fv')for(let i=0;i<14;i++){const e=Math.floor(T*10+i*.31),x=X+(h(e+i*13)-.5)*92,y=Y+22+(h(e*3+i)-.5)*64;al(1-md(T*10+i*.31,1),()=>li([[x-6,y+5],[x+1,y-2],[x-1,y+2],[x+6,y-5]],'#fff27a',3.2))}
  if(d.bl){li([[AV[0]-9,AV[1]+2],[AV[0]+9,AV[1]+18]],'#fff',8);li([[AV[0]+9,AV[1]+2],[AV[0]-9,AV[1]+18]],'#fff',8);li([[AV[0]-9,AV[1]+2],[AV[0]+9,AV[1]+18]],'#e5353f',4.5);li([[AV[0]+9,AV[1]+2],[AV[0]-9,AV[1]+18]],'#e5353f',4.5)}
  if(d.ka)for(let i=0;i<9;i++)ion('K',X+C(i*TAU/9+T*.2)*112,Y+4+S(i*TAU/9+T*.2)*84,'#8a3fb0',9);
  const t2={rs:'La señal nace aquí',bs:'Dispara, pero lento',st:'La señal nace aquí',tk:'La señal nace aquí',bav:'Sigue disparando'}[k];if(t2)ro(t2,70,24,1,SA);
  const t3={rs:['Nodo AV: la frena un instante',86,206,AV],bs:['Nodo AV',62,190,AV],fa:['Muchos focos en las aurículas',96,24,[X-39,Y-33]],fl:['Circuito en la aurícula derecha',98,24,[X-39,Y-33]],tsv:['Circuito en el nodo AV',84,196,AV],tv:['Foco en el ventrículo',292,204,[X+36,Y+42]],tdp:['El impulso va girando',290,204,[X+30,Y+40]],fv:['Tiembla y no bombea',290,204,[X+30,Y+40]],as:['Sin actividad eléctrica',290,204,[X+30,Y+30]],bav:['Aquí se corta',72,196,[X-10,Y+6]],st:['Músculo sin sangre',294,204,[X+26,Y+48]],tk:['Potasio alto',296,20,[X+100,Y-34]]}[k];if(t3)ro(t3[0],t3[1],t3[2],1,t3[3]);
}
window.FISIO={electro,tiene:id=>!!X[id],pasos:id=>PG[id],escena:id=>X[id][0]+(X[id][1].k||''),cifras:id=>X[id][2].map(z=>z.n),
 /* o.g inicio · o.mudo sin rótulos · o.cb(g) en cada cuadro · o.hud elementos para las cifras */
 monta(cv,id,o={}){const v={cv,id,g:o.g||0,s:{t:h(id.length)*3+2,dt:0},mudo:!!o.mudo,cb:o.cb,hud:o.hud,ve:1,d:0,q:qt(),suc:1,esp:0};viv.add(v);
  /* deja la escena andando antes de mostrarla, para que no parta vacía */
  if(window.IntersectionObserver){v.ob=new IntersectionObserver(z=>{v.ve=z[z.length-1].isIntersecting;if(v.ve){v.suc=1;anda()}},{rootMargin:'80px'});v.ob.observe(cv)}else{v.ve=1}anda();
  return{get g(){return v.g},ir(g1,d=3,lin,fin){v.esp=0;v.aut=null;if(v.q)d=Math.min(d,.01);v.g0=v.g;v.g1=g1;v.e=0;v.d=mx(.01,d);v.lin=lin;v.fin=fin;v.suc=1;anda()},en(seg,f){if(v.q)return;v.esp=seg;v.aut=f;anda()},pon(g){v.d=0;v.esp=0;v.g=g;v.suc=1;anda()},mudo(b){v.mudo=b;v.suc=1;anda()},fin(){viv.delete(v);v.ob&&v.ob.disconnect()}}}};
})();
