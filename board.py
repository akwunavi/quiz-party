from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
 p=b.new_page()
 p.on('pageerror',lambda e: print('ERROR',str(e)))
 p.goto('http://localhost:5173/quiz-party/board.html')
 for w,h in [(1455,683),(1280,720),(1920,1080),(1024,768)]:
  p.set_viewport_size(dict(width=w,height=h))
  for n,m in [(5,8),(5,9),(12,10)]:
   p.evaluate('([n,m])=>window.draw(n,m)',[n,m])
   p.locator('.bkf-tblwrap[data-on]').wait_for(timeout=6000)
   p.evaluate('document.fonts.ready.then(()=>true)')
   p.wait_for_timeout(500)
   t=p.locator('.bkf-table')
   assert t.locator('th').count()==m+2 and t.locator('tbody tr').count()==n
   d=t.evaluate("""t=>{const box=t.getBoundingClientRect();return [Math.round(box.width),Math.round(box.height),Math.round(box.bottom),[...t.querySelectorAll('th,td,.bkf-tnm')].filter(c=>c.scrollWidth>c.clientWidth+1).map(c=>c.innerText),getComputedStyle(t.querySelector('td:nth-child(2)')).fontSize]}""")
   print("CHECK",w,h,n,m,d,flush=True)
   assert d[2]<=h and not d[3] and d[0]>w*.5
 b.close()
