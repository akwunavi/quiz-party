from playwright.sync_api import sync_playwright
import base64,time
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
 p=b.new_page(viewport=dict(width=1200,height=600),reduced_motion="reduce")
 p.on('pageerror',lambda e: print('ERROR',str(e)))
 p.goto('http://localhost:5173/quiz-party/scene.html')
 p.locator('.pz-order-slot').first.wait_for(timeout=10000)
 p.evaluate("document.fonts.ready.then(()=>true)")
 for i in [1,2,3]:
  p.evaluate("i=>document.body.className='v'+i",i)
  p.wait_for_timeout(900)
  d=base64.b64encode(p.screenshot(type="jpeg",quality=84)).decode()
  for x in range(0,len(d),3000):
   print('SHOT'+str(i)+':'+d[x:x+3000],flush=True)
   time.sleep(.045)
 b.close()
