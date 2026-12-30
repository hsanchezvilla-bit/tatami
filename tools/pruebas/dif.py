from playwright.sync_api import sync_playwright
from PIL import Image
n=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:300]))
    c.add_init_script("if(!localStorage.bjj_prof){localStorage.bjj_prof=JSON.stringify({kg:78,cm:172,age:29,goal:'rapido'})}")
    g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(2800)
    def S(w=700):
        global n
        g.wait_for_timeout(w);g.screenshot(path=f'x_{n}.png');n+=1
    g.click('nav [data-v=ejercicios]');g.wait_for_timeout(500);g.evaluate("scrollTo(0,480)");S()
    I=lambda:g.evaluate("[document.querySelector('#posD').textContent,document.querySelector('#posG').innerText,[...document.querySelectorAll('#patio .exs li')].map(x=>x.innerText.replace(/\\n/g,': ')).slice(0,4),NX.meta(),NX.partes(new Date(),NX.tipo()).filter(p=>p.mas).map(p=>p.mas),localStorage.bjj_rlv]")
    print('normal',I())
    for a in ['1','-1']:
        g.click(f'#patio [data-adj="{a}"]');g.wait_for_timeout(500);print(a,I())
    S();
    # el check-in rojo no le gana a lo que él elige
    g.evaluate("(()=>{const k=new Date().toLocaleDateString('sv-SE'),d=JSON.parse(localStorage.bjj_days||'{}');d[k]={...(d[k]||{}),rd:{sl:'lt5',en:1,pa:'fuerte',tu:true}};localStorage.bjj_days=JSON.stringify(d)})()");g.reload();g.wait_for_timeout(2500);g.click('nav [data-v=ejercicios]');g.click('#patio [data-adj="1"]');g.wait_for_timeout(300);print('rojo + fuerte',I()[:3])
    g.evaluate("localStorage.removeItem('bjj_adjd')");g.reload();g.wait_for_timeout(2500);g.click('nav [data-v=ejercicios]');g.wait_for_timeout(300);print('rojo sin elegir',I()[:3])
    g.click('#patio [data-adj="1"]');g.click('#patio [data-ses]');S();g.click('#tr [data-adj="-1"]');g.wait_for_timeout(300);g.click('#tr [data-tr=vrev]');g.wait_for_timeout(200);print('en entreno',g.inner_text('#tr .rev')[:160].replace('\n',' '));g.click('#tr [data-tr=vwu]');g.click('#tr [data-tr=go]');S();print(g.inner_text('#tr .trdose').replace('\n',' '))
    g.click('#tr .trx');g.wait_for_timeout(200);x=g.locator('#tr .trx');x.count() and x.is_visible() and x.click();g.wait_for_timeout(300)
    g.click('[data-lvv]');S();g.click('#lvlCard [data-lv="2"]');g.wait_for_timeout(500);print('avanzado',I())
    for s in ['P1','P2','P6','P9','P7']:
        g.click('[data-e=hoy]');g.click(f'[data-pd={s}]');g.wait_for_timeout(200);r=[]
        for a in ['-1','0','1']:
            g.click(f'#patio [data-adj="{a}"]');g.wait_for_timeout(150);r.append([g.inner_text('#posG'),g.evaluate("[...document.querySelectorAll('#patio .exs li .mut')].map(x=>x.innerText)")])
        same=[i for i,(x,y,z) in enumerate(zip(r[0][1],r[1][1],r[2][1])) if y==z];print(s,[q[0] for q in r],'sin cambio al subir:',same,'al bajar:',[i for i,(x,y) in enumerate(zip(r[0][1],r[1][1])) if x==y])
    b.close()
W=Image.new('RGB',(400*n,844),'#555')
for i in range(n):W.paste(Image.open(f'x_{i}.png'),(i*400,0))
W.save('X.png')
