from playwright.sync_api import sync_playwright
import base64,time
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
 p=b.new_page(viewport=dict(width=1200,height=600),reduced_motion="no-preference")
 p.on('pageerror',lambda e: print('ERROR',str(e)))
 p.goto('http://localhost:5173/quiz-party/scene.html')
 p.set_default_timeout(10000)
 def shot(i):
  d=base64.b64encode(p.screenshot(type="jpeg",quality=80)).decode()
  for x in range(0,len(d),3000):
   print('SHOT'+str(i)+':'+d[x:x+3000],flush=True)
   time.sleep(.025)
 p.locator('.th-hanger').first.wait_for()
 p.evaluate('document.fonts.ready.then(()=>true)')
 for i,(mode,shown,long,teams) in enumerate([('order',False,False,False),('order',True,False,False),('choice',False,True,False),('choice',True,False,True),('editor',False,False,False)],1):
  p.evaluate("a=>window.draw(...a)",[mode,shown,long,teams])
  if mode=='editor':
   p.locator('.lay-open').click()
   p.get_by_role('button',name='Вручную',exact=True).click()
  p.wait_for_timeout(1650)
  shot(i)
  if i==4:
   assert p.locator('[data-motion=lit]').evaluate("""e=>{const b=e.getBoundingClientRect(),r=e.closest('.th-rig').getBoundingClientRect();return Math.abs(b.x-r.x)<2 && Math.abs(b.width-r.width)<2 && Math.abs(b.height-r.height)<2}""")
  for width,height in [(1280,720),(1920,1080),(1200,600)]:
   p.set_viewport_size(dict(width=width,height=height))
   p.wait_for_timeout(250)
   keys=p.locator('.th-hanger').evaluate_all("els=>els.map(e=>e.dataset.key).join('')")
   print("CHECK",mode,shown,keys,width,p.locator('.th-inscription').evaluate_all("els=>els.map(e=>[getComputedStyle(e.firstElementChild).fontSize,e.firstElementChild.scrollWidth,e.clientWidth])"),flush=True)
   assert keys==('ВГБА' if shown and mode=='order' else 'АБВГ')
   if mode=='choice' and shown:
    assert p.locator('[data-motion=lit][data-key=В]').count()==1
    assert p.locator('[data-motion=lift]').count()==3
   if mode=='editor':
    assert p.locator('.lay-box.tile').count()==4
   assert p.locator('.th-inscription').evaluate_all("els=>els.every(e=>e.firstElementChild.offsetHeight<=e.clientHeight+1 && e.firstElementChild.scrollWidth<=e.clientWidth+1)")
 p.emulate_media(reduced_motion="reduce")
 p.evaluate("window.draw('choice',false,false,false)")
 p.wait_for_timeout(240)
 assert p.locator('.th-hanger').evaluate_all("els=>els.length===4 && els.every(e=>getComputedStyle(e).animationName==='none')")
 print('REDUCED MOTION OK')
 b.close()
