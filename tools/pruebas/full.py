from playwright.sync_api import sync_playwright
from PIL import Image
import re,sys
src=open('audit.py').read();INIT=re.search(r'c\.add_init_script\("""(.*?)"""\)',src,re.S).group(1)
S=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',locale='es-CL',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.clock.set_fixed_time('2027-01-20T11:00:00-03:00');c.add_init_script(INIT)
    g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(3000)
    g.evaluate("""()=>{const L=JSON.parse(localStorage.bajocero1||'{}');for(let i=8;i>=1;i--){const d=new Date(2027,0,20-i);NX.partes(d,'fuerza').filter(p=>p.m&&(i%3||p.id!='tur')).forEach(p=>NX.marca(p,d))}NX.guardaSemana(2);const d=new Date();NX.marca(NX.partes(d,NX.tipo())[0]);NX.comeLibre('Completo italiano',[520,18,48,28])}""");g.reload();g.wait_for_timeout(2500)
    def F(n,mx=3400):
        g.wait_for_timeout(500);h=g.evaluate("document.documentElement.scrollHeight");g.set_viewport_size({'width':390,'height':min(h,mx)});g.wait_for_timeout(1500);g.screenshot(path=f'q_{n}.png');g.set_viewport_size({'width':390,'height':844});S.append(n)
    g.click('nav [data-v=comida]');F('hoy');
    for s in['sem','frz','shop']:g.click(f'#nseg [data-s={s}]');F(s)
    g.click('nav [data-v=progreso]')
    for t in['cuerpo','comida','bjj','hist']:g.click(f'[data-pt={t}]');F(t)
    g.click('nav [data-v=aprender]')
    for t in['emp','acad','coc']:g.click(f'[data-at={t}]');F(t)
    g.click('nav [data-v=ejercicios]');g.click('[data-e=plan]');F('plan');g.click('[data-e=lib]');F('lib')
    b.close()
def mont(L,out):
    I=[Image.open(f'q_{n}.png') for n in L];W=Image.new('RGB',(405*len(L),max(i.height for i in I)),'#a0f')
    for j,i in enumerate(I):W.paste(i,(j*405,0))
    W.save(out);print(out,W.size)
mont(['hoy','sem','frz','shop'],'Q1.png');mont(['cuerpo','comida','bjj','hist'],'Q2.png');mont(['emp','acad','coc','plan','lib'],'Q3.png')
