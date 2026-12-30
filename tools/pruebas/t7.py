from playwright.sync_api import sync_playwright
import random,sys
SEED=int(sys.argv[1]) if len(sys.argv)>1 else 1
n=[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();E=[]
    g.on('pageerror',lambda e:(E.append(1),print('ERR',str(e)[:200],(e.stack or '')[:400])));g.on('console',lambda m:print('C',m.text[:300]) if m.type in('error','log') and 'ERR_' not in m.text and 'status of 404' not in m.text else None)
    def S(t):g.wait_for_timeout(900);g.screenshot(path=f'i_{n[0]}.png');print(n[0],t);n[0]+=1
    U='http://localhost:8772/tatami/';g.goto(U);g.wait_for_timeout(3500)
    fr=lambda:[f for f in g.frames if 'bjj=1' in f.url][0]
    h=lambda:g.inner_text('#dia h1').replace('\n',' ')
    print(h());g.click('#dia .escG');g.wait_for_timeout(1600);print('avanza →',h())
    g.click('#dia .tk >> nth=0');g.wait_for_timeout(500);print('volver →',h(),g.inner_text('#dia .escG'));g.click('#dia .escB button >> nth=1');g.wait_for_timeout(2500);print('receta',fr().evaluate("document.querySelector('.rh h1')&&document.querySelector('.rh h1').textContent"));g.go_back();g.wait_for_timeout(600);print(g.evaluate("[document.body.className,location.hash]"))
    k=g.evaluate("[...document.querySelectorAll('#dia .tk')].findIndex(e=>e.querySelector('.tkf'))");g.click(f'#dia .tk >> nth={k}');S('entreno en inicio')
    g.click('#dia .escG');g.wait_for_timeout(600)
    for _ in range(40):
        if g.locator('#tr [data-tr=done]').count():break
        g.locator('#tr [data-tr=go],#tr [data-tr=skipex]').first.click(force=True)
    S('fin');g.click('#tr [data-tr=done]');g.wait_for_timeout(1500);S('tras entrenar');print(h(),g.evaluate("[...document.querySelectorAll('#dia .tk.ok')].length"))
    g.click('nav [data-v=ejercicios]');S('entrenar');g.click('#patio .exs button >> nth=2');S('ejercicio');print(g.inner_text('#tag'),g.inner_text('#eseg .on'))
    g.click('[data-e=plan]');g.click('.p7 button >> nth=3');S('sesión jueves');g.click('[data-e=plan]');g.click('[data-pl=semana]');g.wait_for_timeout(500);g.click('[data-e=hoy]');S('bloques');g.click('nav [data-v=semana]');S('inicio bloques');g.click('nav [data-v=ejercicios]');g.click('[data-e=plan]');S('plan bloques');g.click('[data-pl=patio]')
    g.click('nav [data-v=semana]');g.click('#hPlus');g.click('#sheet [data-fa=check]');g.wait_for_timeout(400);g.click('#sheet .go');S('check');g.evaluate("document.getElementById('sheet').click()");g.wait_for_timeout(400);g.click('nav [data-v=ejercicios]');g.click('[data-e=plan]');print('ready en plan',g.evaluate("!!document.querySelector('#more #ready')"))
    g.click('#hPlus') if g.locator('#hPlus').is_visible() else None
    random.seed(SEED)
    for i in range(330):
        try:
            if 'capa' in g.evaluate("document.body.className"):
                f=fr();L=f.evaluate("[...document.querySelectorAll('[data-a]')].filter(e=>e.offsetParent).length")
                if random.random()<.4 or not L:g.go_back()
                else:f.evaluate("k=>[...document.querySelectorAll('[data-a]')].filter(e=>e.offsetParent)[k].click()",random.randrange(L))
            elif g.evaluate("document.getElementById('sheet').classList.contains('on')") and random.random()<.4:g.evaluate("document.getElementById('sheet').click()")
            else:g.evaluate("r=>{const T=document.getElementById('tr'),Q=document.getElementById('rol'),S=document.getElementById('sheet'),z=T.classList.contains('on')?T:Q&&Q.classList.contains('on')?Q:S.classList.contains('on')?S:document;const l=[...z.querySelectorAll('button,summary,input[type=checkbox]')].filter(e=>e.offsetParent&&!e.disabled&&!/copia|bkLoad|bkCopy/.test(e.dataset.cx||e.id)&&!e.closest('#fig,#fig2'));const e=l[Math.floor(r*l.length)];e&&e.click()}",random.random())
            g.wait_for_timeout(50)
        except Exception as e:print('X',i,str(e)[:160])
    print('errores',len(E),g.evaluate("[document.body.className,document.documentElement.scrollWidth]"));b.close()
