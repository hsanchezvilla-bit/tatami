# auditoría automática: recorre cada pantalla y junta problemas
from playwright.sync_api import sync_playwright
import json,re,collections
JS=r"""(V)=>{const out=[],vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05&&e.offsetParent!==null||s.position==='fixed'&&r.width>0};
const root=document.querySelector('#sheet.on')||document.querySelector('#tr.on')||document.querySelector('.view.on')||document.body;const nm=e=>(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+' «'+(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,46).replace(/\n/g,' | ')+'»';
root.querySelectorAll('*').forEach(e=>{if(!vis(e))return;const s=getComputedStyle(e),r=e.getBoundingClientRect();
if(e.matches('button,a[href],summary,input:not([type=checkbox]),select')){if(r.height<40||r.width<34)out.push(['chico '+Math.round(r.width)+'x'+Math.round(r.height),nm(e)]);if(!(e.innerText||'').trim()&&!e.getAttribute('aria-label')&&!e.placeholder&&!e.labels?.length&&!e.title&&e.tagName!=='INPUT')out.push(['sin nombre',nm(e)+e.outerHTML.slice(0,80)])}
const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(own){const f=parseFloat(s.fontSize);if(f<12)out.push(['letra '+f,nm(e)]);if(e.scrollWidth>e.clientWidth+2&&s.overflow!=='visible'&&s.display!=='inline')out.push(['cortado',nm(e)]);const t=e.textContent;if(/undefined|NaN|null|\[object|Infinity/.test(t))out.push(['RARO',nm(e)]);if(/ {2,}\S| \.|,,|\.\.(?!\.)| ,/.test(t.trim())&&e.children.length===0)out.push(['espacio',nm(e)]);
if(r.right>innerWidth+2&&!e.closest('.crr,.chips,.exns,.ptd,.cg7,[style*=overflow]')){let p=e.parentElement,sc=false;while(p){if(/auto|scroll|hidden/.test(getComputedStyle(p).overflowX)){sc=true;break}p=p.parentElement}if(!sc)out.push(['se sale',nm(e)])}
// contraste
const P=c=>{const m=c.match(/[\d.]+/g);return m?m.map(Number):null};let bg=null,p=e;while(p){const b=P(getComputedStyle(p).backgroundColor);if(getComputedStyle(p).backgroundImage!=='none'){bg=null;break}if(b&&(b.length<4||b[3]>.95)){bg=b;break}if(b&&b[3]>.05){bg=null;break}p=p.parentElement}const c=P(s.color);if(bg&&c&&(c.length<4||c[3]>.9)){const L=a=>{const f=a.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]},x=L(c),y=L(bg),k=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);let o=1,q=e;while(q){o*=+getComputedStyle(q).opacity;q=q.parentElement}if(k*o<(f>=20?3:4.3)&&o>.6)out.push(['contraste '+k.toFixed(1),nm(e)])}}});
if(document.documentElement.scrollWidth>innerWidth)out.push(['ANCHO',document.documentElement.scrollWidth]);const ids={};document.querySelectorAll('[id]').forEach(e=>ids[e.id]=(ids[e.id]||0)+1);Object.entries(ids).filter(x=>x[1]>1).forEach(x=>out.push(['id repetido',x[0]]));return out}"""
R=collections.OrderedDict()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':375,'height':812},timezone_id='America/Santiago',locale='es-CL',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page()
    g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.on('console',lambda m:print('C',m.text[:200]) if m.type in('error','warning') and 'ERR_' not in m.text and 'favicon' not in m.text and 'GL' not in m.text else None);g.on('response',lambda r:print('HTTP',r.status,r.url) if r.status>=400 else None)
    d=c.new_cdp_session(g);d.send('Emulation.setSafeAreaInsetsOverride',{'insets':{'top':47,'bottom':34,'left':0,'right':0}});g.clock.set_fixed_time('2027-01-20T11:00:00-03:00')
    c.add_init_script("""if(!localStorage.bjj_prof){localStorage.bjj_prof=JSON.stringify({kg:78,cm:172,age:29,goal:'rapido'});localStorage.bjj_rapido=JSON.stringify('2026-12-20');localStorage.bjj_start=JSON.stringify({kg:80,date:'2026-12-30'});const D={},f=x=>x.toLocaleDateString('sv-SE');for(let i=21;i>=0;i--){const x=new Date(2027,0,20-i),o={};if(i%7!=3&&i)o[['pat','bjj','fa','pat','cal','bici'][i%6]]=true;if(i%3==0)o.kg=(80-(21-i)*.09).toFixed(1);if(i%7==0)o.cm=92-(21-i)*.05;if(i%3)o.sleep=true;o.water=i?6:2;D[f(x)]=o}localStorage.bjj_days=JSON.stringify(D);localStorage.bjj_belt=JSON.stringify({h:[{b:0,s:1,k:'2026-08-10'}],stripes:1,since:0})}""")
    g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(3000)
    def A(n):
        g.wait_for_timeout(450);r=g.evaluate(JS,0);R[n]=r
    A('inicio')
    for i in range(g.locator('#dia .tk').count()):g.click(f'#dia .tk >> nth={i}');A(f'inicio {i}')
    for k in['kg','diary','check','timer','water']:
        g.click('nav [data-v=semana]');g.click('#hPlus');A('mas') if k=='kg' else None;g.click(f'#sheet [data-fa={k}]');A('hoja '+k);g.evaluate("document.querySelector('#sheet').click()");g.wait_for_timeout(300)
    g.click('#hPlus');g.click('#sheet [data-cx=comi]');A('hoja comi');g.evaluate("document.querySelector('#sheet').click()");g.wait_for_timeout(300)
    g.click('#sem7 [data-cx=dia] >> nth=4');A('hoja día');g.evaluate("document.querySelector('#sheet').click()");g.wait_for_timeout(300)
    g.click('nav [data-v=ejercicios]')
    for s in['P1','P2','P3','P4','P5','P6','P7','P8','P9','P10']:g.click(f'[data-pd={s}]');A('entrenar '+s)
    g.click('[data-e=plan]');A('plan');g.click('[data-pl=semana]');A('plan bloques');g.click('[data-e=hoy]');A('hoy bloques');g.click('[data-e=plan]');g.click('[data-pl=patio]')
    g.click('[data-e=lib]')
    for i in range(4):g.click(f'#filt button >> nth={i}');A(f'ejercicios {i}')
    g.click('nav [data-v=comida]')
    for s in['hoy','rec','sem','frz','shop']:
        g.click(f'#nseg [data-s={s}]')
        if s=='hoy':g.evaluate("document.querySelectorAll('#s-hoy details').forEach(d=>d.open=true)")
        A('comer '+s)
    g.click('#nseg [data-s=frz]');g.click('[data-cx=guarda]');A('freezer lleno');g.click('.cfz .tdb >> nth=0');A('hoja bolsa');g.evaluate("document.querySelector('#sheet').click()");g.wait_for_timeout(300)
    g.click('[data-cx=agrega]');A('hoja agregar');g.evaluate("document.querySelector('#sheet').click()");g.wait_for_timeout(300)
    g.click('#nseg [data-s=sem]');g.click('[data-cx=cambia] >> nth=0');A('hoja cambiar');g.evaluate("document.querySelector('#sheet').click()");g.wait_for_timeout(300);g.click('[data-cx=menus]');A('hoja menus');g.evaluate("document.querySelector('#sheet').click()");g.wait_for_timeout(300)
    g.click('nav [data-v=progreso]')
    for t in['hoy','cuerpo','comida','bjj','hist']:
        g.click(f'#v-progreso [data-pt={t}]');g.evaluate("document.querySelectorAll('#v-progreso .apane.on details').forEach(d=>d.open=true)");A('progreso '+t)
    g.click('nav [data-v=aprender]')
    for t in['curso','pos','coc','emp','acad']:
        g.click(f'#v-aprender [data-at={t}]');g.evaluate("document.querySelectorAll('#v-aprender .apane.on details').forEach(d=>d.open=true)");A('aprender '+t)
    b.close()
seen=collections.Counter()
for n,r in R.items():
    L=[]
    for t,x in r:
        k=re.sub(r'\d','',t)+str(x)
        seen[k]+=1
        if seen[k]==1:L.append(f'   {t}: {x}')
    if L:print('##',n);print('\n'.join(L[:40]))
