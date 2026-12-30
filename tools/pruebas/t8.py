from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':320,'height':640},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.clock.set_fixed_time('2027-02-24T09:00:00-03:00');c.add_init_script("if(!localStorage.bjj_prof){localStorage.bjj_prof=JSON.stringify({kg:78,cm:172,age:29,goal:'rapido'});localStorage.bjj_days=JSON.stringify({'2027-02-20':{kg:'74.6'},'2027-02-22':{kg:'74.2'}})}")
    g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(2500);W=lambda:g.evaluate("document.documentElement.scrollWidth");print(g.inner_text('.catn').replace('\n',' '),W())
    for k in ['73,1','72,9','82,3']:
        g.click('#hPlus');g.click('#sheet [data-fa=kg]');g.fill('#qkg',k);g.screenshot(path='y0.png');g.click('#qkgS');g.wait_for_timeout(2300);print(g.evaluate("(document.querySelector('#toast')||{}).textContent"),g.inner_text('.catn').replace('\n',' '))
    g.click('nav [data-v=progreso]');g.wait_for_timeout(500);print(W(),g.inner_text('.defP b'));g.screenshot(path='y1.png');g.click('[data-pt=bjj]');g.wait_for_timeout(300);g.click('#beltCard .blT');g.wait_for_timeout(500);g.screenshot(path='y2.png');g.click('#blOk');print(W())
    g.click('nav [data-v=ejercicios]');g.wait_for_timeout(400);g.evaluate("scrollTo(0,420)");g.wait_for_timeout(400);g.screenshot(path='y3.png')
    g.click('nav [data-v=comida]')
    for goal in ['grasa','recompo','rend','rapido']:
        g.evaluate("[...document.querySelectorAll('#s-hoy details')].find(d=>/Tu meta/.test(d.textContent)).open=true");g.select_option('#goalSel',goal);g.wait_for_timeout(300);print(goal,g.evaluate("[NX.meta(),NX.suma4(NX.partes(new Date(),NX.tipo()).filter(p=>p.m)),!!document.querySelector('#rapBox')]"))
    g.click('#nseg [data-s=sem]');g.wait_for_timeout(300);print(W(),g.evaluate("document.querySelector('.cst').innerText.replace(/\\n/g,' ').slice(120,330)"))
    b.close()
X=Image.new('RGB',(1320,640),'#555')
for i in range(4):X.paste(Image.open(f'y{i}.png'),(i*330,0))
X.save('Y.png')
