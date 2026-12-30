from playwright.sync_api import sync_playwright
import re,json,base64
src=open('audit.py').read();INIT=re.search(r'c\.add_init_script\("""(.*?)"""\)',src,re.S).group(1)
U='http://localhost:8772/tatami/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server'])
    def ctx(D,init=INIT):
        c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',locale='es-CL',color_scheme='dark',service_workers='block',has_touch=True);g=c.new_page();g.on('pageerror',lambda e:print('   ERR',str(e)[:200],(e.stack or '')[:200]));g.clock.set_fixed_time(D+'-03:00');init and c.add_init_script(init);g.goto(U);g.wait_for_timeout(2500);return g
    St=lambda g:g.evaluate("[NX.day(),NX.tipo(),NX.meta(),document.querySelector('#dia h1').innerText.replace(/\\n/g,' '),document.querySelector('#posD').textContent,document.querySelector('#posN').innerText.replace(/\\n/g,' '),document.querySelector('#lleva').innerText.replace(/\\n+/g,' '),document.querySelector('.s7 .t small').textContent]")
    print('1 cambio de día con la app abierta')
    g=ctx('2027-01-20T23:40:00');g.evaluate("NX.marca(NX.partes(new Date(),NX.tipo())[0])");g.click('nav [data-v=ejercicios]');g.click('#patio [data-adj="1"]');g.click('nav [data-v=semana]');print('  ',St(g))
    g.clock.set_fixed_time('2027-01-21T07:10:00-03:00');g.evaluate("document.dispatchEvent(new Event('visibilitychange'))");g.wait_for_timeout(800);print('  ',St(g))
    g.click('nav [data-v=ejercicios]');g.wait_for_timeout(300);print('   adj',g.inner_text('#patio .dif .on'),g.inner_text('#posD'));g.reload();g.wait_for_timeout(2000);g.click('nav [data-v=semana]');g.wait_for_timeout(300);print('   recarga',St(g))
    print('2 domingo');g=ctx('2027-01-24T12:00:00');print('  ',St(g));k=g.evaluate("[...document.querySelectorAll('#dia .tk')].findIndex(e=>/grande/.test(e.getAttribute('aria-label')))");g.click(f'#dia .tk >> nth={k}');print('  ',g.inner_text('#dia .escN'),'|',g.inner_text('#dia .escB').replace('\n',' '));g.click('#dia [data-cx=salta]');g.wait_for_timeout(900);print('   pasa →',g.inner_text('#dia h1'))
    print('3 semana de descanso de la dieta');g=ctx('2027-02-03T09:00:00');print('  ',St(g),g.evaluate("NX.partes(new Date(),NX.tipo()).map(p=>p.t+': '+p.n+(p.mas?' + '+p.mas:'')).join(' / ')"))
    print('4 después del plan');g=ctx('2027-05-10T09:00:00');print('  ',St(g))
    print('5 datos dañados');g=ctx('2027-01-20T10:00:00',"localStorage.bjj_days='{malo';localStorage.bajocero1='[]';localStorage.bjj_belt='null';localStorage.bjj_prof='\"x\"';localStorage.bjj_meta='5';");print('  ',g.evaluate("document.querySelector('#dia h1')&&document.querySelector('#dia h1').innerText"))
    print('6 primera vez, sin datos');g=ctx('2027-01-20T10:00:00',None);print('  ',St(g))
    print('7 respaldo ida y vuelta');g=ctx('2027-01-20T10:00:00');g.context.grant_permissions(['clipboard-read','clipboard-write']);g.click('nav [data-v=progreso]');g.click('[data-pt=hist]');g.click('#v-progreso summary:has-text("respaldo")');g.click('#bkCopy');g.wait_for_timeout(300);t=g.evaluate("navigator.clipboard.readText()");o=json.loads(base64.b64decode(t));print('  ',sorted(o)[:30]);h=ctx('2027-01-20T10:00:00',None);h.click('nav [data-v=progreso]');h.click('[data-pt=hist]');h.click('#v-progreso summary:has-text("respaldo")');print('  ',h.evaluate("[...document.querySelectorAll('#v-progreso .apane.on textarea,#v-progreso .apane.on #bkLoad')].map(e=>e.id)"));h.fill('#v-progreso .apane.on textarea',t);h.click('#bkLoad');h.wait_for_timeout(3000);print('  ',h.evaluate("[Object.keys(localStorage).length,JSON.parse(localStorage.bjj_start||'0'),Object.keys(JSON.parse(localStorage.bjj_days||'{}')).length]"))
    print('8 anotar mal');g=ctx('2027-01-20T10:00:00');g.click('.catn button');
    for v in['','abc','500','8o']:
        g.fill('#qkg',v);g.click('#qkgS');g.wait_for_timeout(200);print('  ',repr(v),g.evaluate("document.querySelector('#toast').textContent"))
    b.close()
