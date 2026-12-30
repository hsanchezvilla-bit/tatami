from playwright.sync_api import sync_playwright
import subprocess,shutil,os,time
shutil.rmtree('/tmp/sw',ignore_errors=True);os.makedirs('/tmp/sw')
subprocess.run('git -C /home/claude/tatami archive --prefix=tatami/ HEAD | tar x -C /tmp/sw',shell=True,check=True)
pr=subprocess.Popen(['python3','-m','http.server','8773'],cwd='/tmp/sw',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Santiago',color_scheme='dark');g=c.new_page();g.on('pageerror',lambda e:print('ERR',e))
    U='http://localhost:8773/tatami/'
    g.goto(U);g.wait_for_timeout(4000);g.evaluate("location.hash='cocina'");g.wait_for_timeout(5000)
    print('vieja',g.evaluate("(async()=>[await caches.keys(),(await navigator.serviceWorker.getRegistrations()).map(r=>r.scope)])()"))
    g.evaluate("""localStorage.setItem('bajocero1',JSON.stringify({'log-2026-12-30':{k:'log-2026-12-30',v:[{id:'r-x',n:'Prueba',q:1,m:[100,10,5,2]}],t:1},'fav-r-chili-con-carne':{k:'fav-r-chili-con-carne',v:1,t:1},'shop-a':{k:'shop-a',v:{t:'Pan',ok:0},t:1}}));localStorage.setItem('bjj_fav',JSON.stringify({ensatun:true}))""")
    # publica la nueva
    subprocess.run('rm -rf /tmp/sw/tatami && cp -r /home/claude/tatami /tmp/sw/tatami && rm -rf /tmp/sw/tatami/.git',shell=True,check=True)
    g.goto('about:blank');g.goto(U);g.wait_for_timeout(5000)
    print('nueva',g.evaluate("[!!window.NX&&NX.VER,NX.filtra('','fav').map(r=>r.n),NX.todos('shop-').length]"))
    g.click('nav [data-v=comida]');g.click('#nseg [data-s=rec]');g.click('#cL .cpf >> nth=2');g.wait_for_timeout(4000)
    f=[f for f in g.frames if 'bjj=1' in f.url][0];print(f.url,f.evaluate("[window.BC&&BC.VER,document.querySelector('.rh h1')&&document.querySelector('.rh h1').textContent]"))
    g.go_back();g.wait_for_timeout(3000)
    print(g.evaluate("(async()=>[await caches.keys(),(await navigator.serviceWorker.getRegistrations()).map(r=>r.scope+' '+(r.active&&r.active.state))])()"))
    pr.terminate();pr.wait();time.sleep(.5)
    g.goto('about:blank');g.goto(U+'#comida');g.wait_for_timeout(5000);print('sin internet',g.evaluate("[!!window.NX,document.querySelector('#s-hoy .cvs h1')&&document.querySelector('#s-hoy .cvs h1').textContent]"))
    g.click('#nseg [data-s=rec]');g.click('#cL .cpf >> nth=2');g.wait_for_timeout(5000)
    f=[f for f in g.frames if 'bjj=1' in f.url][0];print(f.evaluate("[window.BC&&BC.VER,document.querySelector('.rh h1')&&document.querySelector('.rh h1').textContent,document.fonts.check('850 20px \"Archivo Ancha\"')]"));g.screenshot(path='off.png')
    q=c.new_page();q.goto(U+'bajocero/');q.wait_for_timeout(2500);print('suelta sin internet',q.evaluate("document.querySelector('h1').textContent"));b.close()
finally: pr.kill()
