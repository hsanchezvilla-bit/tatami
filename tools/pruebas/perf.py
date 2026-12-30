from playwright.sync_api import sync_playwright
import re
src=open('audit.py').read();INIT=re.search(r'c\.add_init_script\("""(.*?)"""\)',src,re.S).group(1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True,device_scale_factor=2);g=c.new_page();c.add_init_script(INIT+";window.__t={};new PerformanceObserver(l=>l.getEntries().forEach(e=>{(window.__lt=window.__lt||[]).push([Math.round(e.startTime),Math.round(e.duration)])})).observe({entryTypes:['longtask']});(function w(){const h=document.querySelector('#dia h1');if(h&&!__t.h)__t.h=performance.now();const i=document.querySelector('#dia .escI img');if(i&&!i.dataset.fo&&i.src.startsWith('data:image/webp')&&!__t.i)__t.i=performance.now();if(!__t.i)requestAnimationFrame(w)})()")
    d=c.new_cdp_session(g);d.send('Emulation.setCPUThrottlingRate',{'rate':3})
    for _ in range(2):
        g.goto('about:blank');g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(9000);print(g.evaluate("[__t,(window.__lt||[]).filter(x=>x[1]>120)]"))
    g.evaluate("__lt=[]");
    for v in['ejercicios','comida','progreso','aprender','semana']:
        t=g.evaluate("v=>{const a=performance.now();document.querySelector(`nav [data-v=${v}]`).click();return performance.now()-a}",v);g.wait_for_timeout(1500);print(v,round(t),g.evaluate("(()=>{const x=__lt;__lt=[];return x.filter(y=>y[1]>100)})()"))
    b.close()
