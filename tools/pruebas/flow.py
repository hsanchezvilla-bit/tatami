from playwright.sync_api import sync_playwright
from PIL import Image
import re
src=open('audit.py').read();INIT=re.search(r'c\.add_init_script\("""(.*?)"""\)',src,re.S).group(1);n=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',locale='es-CL',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    d=c.new_cdp_session(g);d.send('Emulation.setSafeAreaInsetsOverride',{'insets':{'top':47,'bottom':34,'left':0,'right':0}});c.add_init_script(INIT);g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(3000)
    def S(w=900):
        global n
        g.wait_for_timeout(w);g.screenshot(path=f'fl_{n}.png');n+=1
    fr=lambda:[f for f in g.frames if 'bjj=1' in f.url][0]
    g.click('#dia .tk >> nth=0');g.click('#dia .escB button >> nth=1');S(2500);fr().click('[data-a=cook]');S();fr().click('[data-a=cn]');S();g.go_back();g.wait_for_timeout(300);g.go_back();g.wait_for_timeout(500)
    g.click('nav [data-v=ejercicios]');g.click('#patio [data-ses]');S();g.click('#tr [data-tr=go]');S();g.locator('#tr .trgo').first.click();S()
    for _ in range(40):
        if g.locator('#tr [data-tr=done]').count():break
        g.locator('#tr [data-tr=go],#tr [data-tr=skipex]').first.click(force=True)
    S();g.click('#tr [data-tr=done]');g.wait_for_timeout(1500);g.click('[data-rol]');S();g.locator('#rol [data-r=go]').click();S(1500);g.locator('#rol button.rlo,#rol [data-r^=o]').first.click() if g.locator('#rol [data-r^=o]').count() else None;S(1800)
    g.evaluate("document.querySelector('#rol [data-r=x]').click()");g.wait_for_timeout(500);g.click('nav [data-v=semana]');g.click('#hPlus');S();g.click('#sheet [data-fa=diary]');S();g.click('#sheet',position={'x':10,'y':10});g.wait_for_timeout(300);g.click('#hPlus');g.click('#sheet [data-fa=timer]');S();g.click('#tmGo');S(1500)
    b.close()
W=Image.new('RGB',(400*7,860*2),'#a0f')
for i in range(n):W.paste(Image.open(f'fl_{i}.png'),((i%7)*400,(i//7)*860))
W.save('FL.png');print(n)
