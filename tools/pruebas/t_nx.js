const fs=require('fs'),vm=require('vm');const A='/home/claude/app/';
const st={};const w={localStorage:{getItem:k=>k in st?st[k]:null,setItem:(k,v)=>{st[k]=String(v)}},dispatchEvent(){},Event:class{},console,document:{createElement(){return{getContext(){return{}}}}},setTimeout};w.window=w;vm.createContext(w);
for(const f of[A+'recetas.js',A+'datos.js',A+'platos.js',A+'packs.js','/home/claude/uni/nexo.js'])vm.runInContext(fs.readFileSync(f,'utf8'),w,{filename:f});
const N=w.NX;console.log(N.R.length,N.meta('descanso'),N.R.filter(r=>r.c=='rap').length);
N.R.filter(r=>r.c=='rap').forEach(r=>console.log(r.n,'|',r.ing.map(s=>{const x=N.ingr(s,1);return x.a+' '+(x.d||'')+x.b}).join('; ')));
for(const k of[0,1]){const S=N.semana(k);console.log(S.n,S.a.n,S.b.n,S.des.n,S.a.m)}
console.log(N.compras([0]).map(x=>x.b+' '+x.a).join(' / '));
for(let i=0;i<7;i++){const d=N.mas(N.lun(0),i);for(const t of['descanso','fuerza','bjj']){const p=N.partes(d,t),s=N.suma4(p.filter(x=>x.m).map(x=>x.m));const m=N.meta(t);if(s[0]>m[0]||s[1]>m[1]+0||s[2]>m[2])console.log('PASA',i,t,s,m)}if(!i)console.log(N.partes(d,'bjj').map(x=>x.t+': '+x.n+' '+x.m).join('\n'))}
let bad=0,tot=0,lo=0;for(const r of N.R.filter(N.paraSemana)){tot++;const x=N.ajuste(r);if(x<.6)lo++;N.ponPlato(4,'a',r.id);for(const i of[0,2,4])for(const kk of[4]){const d=N.mas(N.lun(kk),i),s=N.suma4(N.partes(d,'descanso').map(x=>x.m)),m=N.meta('descanso');if(s[0]>m[0]+2||s[2]>m[2]+2||s[1]>m[1]+9){bad++;if(bad<8)console.log(r.n,x,s,m)}}}console.log({tot,lo,bad});N.ponPlato(4,'a',null);
N.guardaSemana(0);const p=N.partes(N.lun(0),'descanso');const big=p.find(x=>x.id=='big');console.log(N.cuantas(big.r,'g'));N.marca(big);console.log(N.cuantas(big.r,'g'),N.comido());N.marca(big);console.log(N.cuantas(big.r,'g'),N.comido(),N.inv().length);
console.log(N.filtra('pollo','rap').map(r=>r.n),N.filtra('','cabe').length,N.noche(new Date(2027,0,4)));
