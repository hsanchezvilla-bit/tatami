# flujo: receta desde Inicio, volver, semana, cocina guiada, compras, entrenar
from playwright.sync_api import sync_playwright
import sys
D='2027-01-05T11:00:00'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page()
    g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else None)
    g.clock.set_fixed_time(D+'-03:00');n=[0]
    def S(t):
        g.wait_for_timeout(900);g.screenshot(path=f'f_{n[0]}.png');print(n[0],t,g.evaluate("[location.hash,document.body.className.includes('capa'),scrollY,history.length]"));n[0]+=1
    g.goto('http://localhost:8772/tatami/');g.wait_for_timeout(3500)
    fr=lambda:next(f for f in g.frames if 'bjj=1' in f.url)
    g.evaluate("NX.marca(NX.partes(new Date(),NX.tipo())[0]);NX.marca(NX.partes(new Date(),NX.tipo())[1])");S('inicio');
    BIG=g.evaluate("[...document.querySelectorAll('#dia .tk')].findIndex(e=>/omida grande/.test(e.getAttribute('aria-label')))");g.click(f'#dia .tk >> nth={BIG}');S('tudia')
    g.click('#dia .escB button >> nth=1');S('receta del plan');f=fr()
    f.click('[data-a=cook]');S('cocina');f.click('[data-a=cn]');S('cocina 1')
    g.go_back();S('atras->receta');g.go_back();S('atras->inicio')
    g.click('#dia .escG');S('marcada')
    g.click('nav [data-v=comida]');S('comer');g.click('#nseg [data-s=rec]');g.fill('#cQ','chili');S('buscar');g.click('#cL .cpf >> nth=0');S('receta');f=fr()
    f.click('[data-a=asem]');S('a mi semana');f.click('[data-a=asp] >> nth=0');S('puesto');f.click('[data-a=eatr]');S('comi');f.click('[data-a=close]');S('cerrada')
    g.click('#nseg [data-s=sem]');g.click('[data-cx=wk][data-d="1"]');S('semana sig');g.evaluate("document.querySelector('.cpk').scrollIntoView()");S('platos');g.click('[data-cx=cambia] >> nth=1');S('cambiar');g.fill('#ccQ','pavo');S('buscar pavo');g.click('#ccL .cbr >> nth=0');S('cambiado')
    g.click('#nseg [data-s=frz]');S('freezer vacio');g.click('[data-cx=guarda]');S('freezer');g.click('.cfz .tdb >> nth=0');S('bolsa');g.evaluate("closeRec&&0")if 0 else g.mouse.click(200,60);g.click('[data-cx=come1] >> nth=0');S('come1')
    g.click('#nseg [data-s=shop]');g.fill('#cSI','papel aluminio');g.press('#cSI','Enter');g.click('.csr label >> nth=0');S('compras')
    g.click('nav [data-v=aprender]');g.click('[data-at=coc]');g.click('[data-id=selladora]');S('selladora');fr().click('[data-a=sx]');S('cierra')
    g.click('[data-id=escuela]');S('escuela');fr().click('.emt button');S('cierra2')
    g.click('nav [data-v=semana]');g.click('#hPlus');S('fab');g.click('[data-cx=comi]:visible >> nth=0');S('comi hoja')
    print(g.evaluate("[NX.log().map(x=>x.id+':'+x.m[0]),NX.comido(),NX.inv().length]"));b.close()
