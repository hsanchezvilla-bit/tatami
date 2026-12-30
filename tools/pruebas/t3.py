from playwright.sync_api import sync_playwright
import sys
n=[0]
def S(g,t):
    g.wait_for_timeout(900);g.screenshot(path=f'h_{n[0]}.png');print(n[0],t);n[0]+=1
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server'])
    def ctx(w=390,h=844,D='2027-01-05T11:00:00',**k):
        c=b.new_context(viewport={'width':w,'height':h},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True,**k);g=c.new_page();g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else None);g.clock.set_fixed_time(D+'-03:00');return g
    U='http://localhost:8772/tatami/'
    g=ctx();g.goto(U);g.wait_for_timeout(3000)
    g.click('nav [data-v=ejercicios]');g.click('#patio [data-ses]');S(g,'entreno');g.evaluate("(()=>{})()")
    # saltar hasta el final
    for _ in range(40):
        x=g.locator('#tr [data-tr=go],#tr [data-tr=skipex]').first
        if g.locator('#tr [data-tr=done]').count():break
        x.click(force=True)
    S(g,'fin');g.click('#tr [data-tr=done]');g.wait_for_timeout(1500);S(g,'tras')
    # versión dentro de Claude (sin iframe)
    g=ctx();g.goto('http://app.localhost:8772/tatami/#cocina');g.wait_for_timeout(3000);S(g,'claude recetas');g.click('#cL .cpf >> nth=3');S(g,'ficha');g.mouse.click(200,40);g.click('nav [data-v=aprender]');g.click('[data-at=coc]');g.click('[data-id=air]');S(g,'clase fuera')
    # domingo libre y tablet
    g=ctx(D='2027-01-10T21:30:00');g.goto(U);g.wait_for_timeout(2500);S(g,'domingo');g.evaluate("NX.marca(NX.partes(new Date(),'descanso')[0])");g.click('nav [data-v=comida]');S(g,'dom comer');g.click('#nseg [data-s=sem]');S(g,'dom sem')
    g=ctx(1024,1366);g.goto(U+'#comida');g.wait_for_timeout(3000);S(g,'ipad');g.click('#s-hoy .cpf >> nth=0');S(g,'ipad receta')
    for v in ['semana','ejercicios','progreso','aprender']:
        g.goto('about:blank');g.goto(U+'#'+v);g.wait_for_timeout(2800);S(g,'ipad '+v)
    g=ctx(844,390);g.goto(U);g.wait_for_timeout(2800);S(g,'horizontal')
    g=ctx(reduced_motion='reduce');g.goto(U);g.wait_for_timeout(2500);k=g.evaluate("[...document.querySelectorAll('#dia .tk')].findIndex(e=>e.querySelector('.tkf'))");g.click(f'#dia .tk >> nth={k}');S(g,'sin movimiento')
    g=ctx(320,640);g.goto(U+'#comida');g.wait_for_timeout(2500);S(g,'320');print(g.evaluate("document.documentElement.scrollWidth"));g.click('#nseg [data-s=sem]');S(g,'320 sem');print(g.evaluate("document.documentElement.scrollWidth"))
    b.close()
