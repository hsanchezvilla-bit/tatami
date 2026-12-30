const fs=require('fs'),vm=require('vm');const A='/home/claude/app/',st={};const w={localStorage:{getItem:k=>st[k]??null,setItem:(k,v)=>{st[k]=String(v)}},dispatchEvent(){},Event:class{},console,document:{createElement(){return{getContext(){return{}}}}},setTimeout};w.window=w;vm.createContext(w);
for(const f of[A+'recetas.js',A+'datos.js',A+'platos.js',A+'packs.js','/home/claude/uni/nexo.js'])vm.runInContext(fs.readFileSync(f,'utf8'),w,{filename:f});const N=w.NX;let sin=0,mal=[];
for(const r of N.R){const m=N.mac(r);if(!m){sin++;continue}const k=4*m[1]+4*m[2]+9*m[3],d=(k-m[0])/m[0];if(Math.abs(d)>.17)mal.push([r.n,m.slice(0,4).join('/'),Math.round(d*100)+'%'])}
console.log('recetas',N.R.length,'sin macros',sin,'no cuadran',mal.length);console.log(mal.slice(0,40).map(x=>x.join(' ')).join('\n'));
const T=N.R.map(r=>[r.n,r.st.join(' ')]);const S=(re,n)=>{const l=T.filter(x=>re.test(x[1]));console.log('\n',n,l.length,l.slice(0,6).map(x=>x[0]+': '+(x[1].match(re)||[''])[0]).join(' | '))};
S(/.{0,40}temperatura ambiente.{0,60}/i,'ambiente');S(/.{0,40}(volver a congelar|recongel).{0,40}/i,'recongelar');S(/.{0,30}4 horas.{0,30}/i,'4 horas');
const dup={};N.R.forEach(r=>{const k=N.norm(r.n);(dup[k]=dup[k]||[]).push(r.n)});console.log('duplicadas',Object.values(dup).filter(x=>x.length>1));
console.log('sin pasos',N.R.filter(r=>r.st.length<2).length,'sin ingredientes',N.R.filter(r=>r.ing.length<2).map(r=>r.n));
