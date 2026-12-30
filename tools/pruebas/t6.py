# meta, respaldo, hábitos y Cocina suelta
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    U='http://localhost:8772/tatami/';g.goto(U+'#comida');g.wait_for_timeout(3000)
    g.click('[data-cx=tipo][data-t=bjj]');g.wait_for_timeout(300);print(g.inner_text('#s-hoy .cvs h1'),g.inner_text('#s-hoy .cvs p'))
    g.click('#s-hoy summary:has-text("Tu meta")');g.wait_for_timeout(300);g.locator('#cMeta').scroll_into_view_if_needed();g.screenshot(path='m0.png');g.select_option('#goalSel','recompo');g.wait_for_timeout(400);print(g.inner_text('#s-hoy .cvs h1'),g.evaluate("document.querySelector('#cMeta').closest('details').open"))
    g.evaluate("NX.partes(new Date(),NX.tipo()).filter(p=>p.m).forEach(p=>NX.marca(p));NX.come(NX.bn['Carne mechada chilena'])");g.wait_for_timeout(300)
    print('hábitos',g.evaluate("JSON.parse(localStorage.bjj_days)"))
    g.click('nav [data-v=progreso]');g.click('[data-pt=comida]');g.wait_for_timeout(500);g.screenshot(path='m1.png')
    r=g.evaluate("(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('bjj_')||k==='bajocero1')o[k]=1}return Object.keys(o).length})()");
    c.grant_permissions(['clipboard-read','clipboard-write']);g.click('[data-pt=hist]');g.click('#v-progreso summary:has-text("respaldo")');g.click('#bkCopy');g.wait_for_timeout(300);t=g.evaluate("navigator.clipboard.readText()");import base64,json;o=json.loads(base64.b64decode(t));print('respaldo',len(o),'bajocero1' in o,r)
    q=c.new_page();q.on('pageerror',lambda e:print('ERR2',str(e)[:200]))
    for h in['cocina','menu','freezer','bjj','dia','escuela','r-carne-mechada-chilena','plan','selladora']:
        q.goto('about:blank');q.goto(U+'bajocero/#'+h);q.wait_for_timeout(700)
    q.goto(U+'bajocero/#cocina');q.wait_for_timeout(1200);q.evaluate("document.querySelector('#v').scrollTop=560");q.wait_for_timeout(600);q.screenshot(path='m2.png')
    q.goto(U+'bajocero/#bjj');q.wait_for_timeout(900);q.screenshot(path='m3.png');b.close()
