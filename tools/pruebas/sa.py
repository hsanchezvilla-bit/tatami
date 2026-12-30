from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
n=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);print(b.version);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    d=c.new_cdp_session(g);d.send('Emulation.setSafeAreaInsetsOverride',{'insets':{'top':47,'bottom':34,'left':0,'right':0}})
    c.add_init_script("if(!localStorage.bjj_prof){localStorage.bjj_prof=JSON.stringify({kg:78,cm:172,age:29,goal:'rapido'});localStorage.bjj_start=JSON.stringify({kg:80,date:'2026-12-30'});localStorage.bjj_days=JSON.stringify({'2026-12-30':{kg:'80'}})}")
    g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(2800)
    def S(w=800):
        global n
        g.wait_for_timeout(w);g.screenshot(path=f'z_{n}.png');n+=1
    S();k=g.evaluate("[...document.querySelectorAll('#dia .tk')].findIndex(e=>e.querySelector('.tkf'))");g.click(f'#dia .tk >> nth={k}');S()
    g.click('nav [data-v=ejercicios]');S();g.click('[data-e=lib]');S();g.click('nav [data-v=comida]');S();g.click('#nseg [data-s=rec]');S();g.click('nav [data-v=progreso]');S();g.click('[data-pt=cuerpo]');S();g.click('nav [data-v=aprender]');S();g.click('[data-at=pos]');S();g.click('[data-at=coc]');S();g.click('nav [data-v=progreso]');g.click('[data-pt=hoy]');g.evaluate("scrollTo(0,300)");S()
    b.close()
W=Image.new('RGB',(400*6,860*2),'#a0f')
for i in range(n):W.paste(Image.open(f'z_{i}.png'),((i%6)*400,(i//6)*860))
W.save('Z.png')
