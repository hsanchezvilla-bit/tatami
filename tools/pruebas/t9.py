# revisión v99: reloj, racha, logros, proyección, domingo, compras, pantalla encendida
from playwright.sync_api import sync_playwright
import re
src=open('audit.py').read();INIT=re.search(r'c\.add_init_script\("""(.*?)"""\)',src,re.S).group(1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server'])
    c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',locale='es-CL',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]));c.add_init_script(INIT);g.clock.install(time='2027-01-20T11:00:00-03:00');g.goto('http://localhost:8772/tatami/');g.clock.run_for(4000);g.wait_for_timeout(500)
    g.click('#hPlus');g.click('#sheet [data-fa=timer]');g.click('#tmGo');R=lambda:g.inner_text('#tmBox').replace('\n',' ')
    g.clock.run_for(5000);print('5 s',R());g.clock.run_for(65000);print('70 s',R());g.clock.fast_forward(300000);g.clock.run_for(1500);print('salto de 5 min',R())
    g.click('#shClose');g.clock.run_for(600);g.click('nav [data-v=progreso]');g.click('[data-pt=cuerpo]');g.clock.run_for(600)
    print(g.inner_text('#metas')[-420:].replace('\n',' '));print(g.inner_text('#proj'),'|',g.inner_text('#ptab').replace('\n',' '))
    print(g.evaluate("[...document.querySelectorAll('#v-progreso .apane.on h3')].map(x=>x.textContent)"))
    g.click('[data-pt=bjj]');print(g.evaluate("[...document.querySelectorAll('#badges .on')].map(x=>x.innerText.replace(/\\n/g,' '))"))
    g.click('nav [data-v=comida]');g.click('#nseg [data-s=shop]');g.clock.run_for(500);print(g.evaluate("[...document.querySelectorAll('.csr')].map(x=>x.innerText.replace(/\\n/g,' ')).filter(x=>/ogur|Pan/.test(x))"))
    c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',locale='es-CL',service_workers='block',has_touch=True);g=c.new_page();c.add_init_script("window.__w=0;Object.defineProperty(navigator,'wakeLock',{value:{request:async()=>{__w++;return{addEventListener(){},release(){__w--}}}}});");g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(2500);g.click('#dia .escB button >> nth=1');g.wait_for_timeout(2000);f=[f for f in g.frames if 'bjj=1' in f.url][0];f.click('[data-a=cook]');g.wait_for_timeout(3500);print('pantalla cocinando',f.evaluate('__w'));f.click('[data-a=cx]');g.wait_for_timeout(3500);print('al salir',f.evaluate('__w'))
    b.close()
