from playwright.sync_api import sync_playwright
import base64,time
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
 p=b.new_page(viewport=dict(width=1200,height=600),reduced_motion="reduce")
 p.on('pageerror',lambda e: print('ERROR',str(e)))
 p.goto('http://localhost:5173/quiz-party/scene.html')
 p.set_default_timeout(10000)
 p.locator('.lay-open').click()
 for i,screen in enumerate(['Вопрос','Ответ'],1):
  p.get_by_role('button',name=screen,exact=True).first.click()
  p.get_by_role('button',name='Вручную',exact=True).click()
  p.locator('.lay-box.tile').first.wait_for()
  for w,h in [(1280,720),(1920,1080)]:
   p.set_viewport_size(dict(width=w,height=h))
   p.wait_for_timeout(600)
   boxes=p.locator('.lay-box.tile')
   tiles=p.locator('.th-manual [data-lay=tile]')
   print('CHECK',screen,w,boxes.count(),tiles.count(),flush=True)
   assert tiles.count()==boxes.count()==4
   for j in range(4):
    a=boxes.nth(j).bounding_box()
    t=tiles.nth(j).bounding_box()
    print('FRAME',a,t,flush=True)
    assert max(abs(a[k]-t[k]) for k in a)<4
   assert p.locator('.th-manual .th-card .th-fit').evaluate_all("els=>els.length===8 && els.every(el=>el.firstElementChild.offsetHeight<=el.clientHeight+1 && el.firstElementChild.scrollWidth<=el.clientWidth+1)")
   assert 'Перед вами' in p.locator('.th-manual').inner_text()
  p.set_viewport_size(dict(width=1200,height=600))
  p.wait_for_timeout(350)
  d=base64.b64encode(p.screenshot(type="jpeg",quality=76)).decode()
  for x in range(0,len(d),3000):
   print('SHOT'+str(i)+':'+d[x:x+3000],flush=True)
   time.sleep(.045)
 b.close()
