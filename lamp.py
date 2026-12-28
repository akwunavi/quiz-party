from playwright.sync_api import sync_playwright
import base64,time
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':1280,'height':720})
 errors=[]
 p.on('response',lambda r:print('STATUS',r.status,r.url[:135]) if r.status>=400 else None)
 p.on('pageerror',lambda e: (errors.append(str(e)),print('BROWSER ERR',str(e)[:300],flush=True)))
 p.on('console',lambda msg: print('BROWSER LOG',msg.text[:250],flush=True) if msg.type=='error' else None)
 p.goto('http://localhost:5173/quiz-party/lamp.html')
 p.wait_for_function('!!window.draw',timeout=17000)
 p.set_default_timeout(5000)
 def draw(*args):
  p.evaluate("a=>window.draw(...a)",list(args))
  p.wait_for_timeout(480)
 def shot(n):
  d=base64.b64encode(p.screenshot(type='jpeg',quality=78)).decode()
  print("SIZE",n,len(d))
  for i in range(0,len(d),2800):
   print("LSHOT"+str(n)+":"+d[i:i+2800],flush=True)
   time.sleep(.006)
 def count(s):return p.locator(s).count()
 p.wait_for_timeout(600)
 shot(1)
 assert count('.boards-tile')==25
 def checks(n):
  assert count('.boards-tile')==n
  assert p.locator('.boards-theme').evaluate_all("els=>els.every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1)")
  assert p.locator('.boards-tile span').evaluate_all("els=>els.every(e=>{let r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&Math.abs(r.width-r.height)<2})")
 def aim():
  v=p.evaluate("""()=>{let b=document.querySelector('.boards-beam'),r=b.getBoundingClientRect(),s=getComputedStyle(b),l=document.querySelector('.boards-hot span').getBoundingClientRect();return [Math.abs(r.x+r.width*Number(s.getPropertyValue('--aim-x'))-l.x-l.width/2),Math.abs(r.y+r.height*(.2+.8*Number(s.getPropertyValue('--aim-y')))-l.y-l.height/2)]}""")
  print("AIM",v)
  assert max(v)<1.5
 full=[5]*5
 mixed=[1,5,1,5,1]
 spent=['0-0','1-2','2-4']
 draw('spinning',full,spent,'3-3',False,5000)
 assert count('.boards-beam')==1
 p.wait_for_timeout(2800)
 shot(2)
 assert not count('.boards-landed')
 assert not count('.boards-spent.boards-hot')
 p.wait_for_selector('.boards-landed',timeout=5500)
 p.wait_for_timeout(380)
 assert p.locator('.boards-tile:not(.boards-hot) span').evaluate_all("els=>els.every(e=>getComputedStyle(e).opacity==='1'&&getComputedStyle(e).filter!=='none')")
 shot(3)
 checks(25)
 aim()
 assert p.locator('.boards-landed').inner_text()=='4'
 assert 'Числа' in p.locator('.boards-bay:has(.boards-landed)').inner_text()
 draw('listen',full,spent,'3-3',False,1000)
 shot(4)
 assert count('.boards-beam')==0 and count('.boards-wave')==1
 draw('bidding',full,spent)
 assert count('.rev-bids')==1
 draw('board',mixed,['1-2'],'0-0')
 shot(5)
 aim()
 checks(13)
 assert '★' in p.locator('.boards-spent').inner_text()
 assert '12' in p.locator('.boards-foot').inner_text()
 draw('manual',mixed,['1-2'])
 p.locator('.boards-spent').click()
 p.locator('.boards-bay').nth(3).locator('.boards-tile').nth(2).click()
 assert p.evaluate('window.picks')==[['3-2',9]]
 draw('jp',full,[],'1-2')
 assert count('.boards-jp') and not count('.boards-beam')
 assert count('.boards-tile')==25
 p.set_viewport_size({'width':1920,'height':1080})
 draw('spinning',full,[],'0-0',True,500)
 p.wait_for_timeout(400)
 checks(25)
 aim()
 assert p.locator('.boards-landed').inner_text()=='1'
 p.emulate_media(reduced_motion='reduce')
 draw('idle')
 draw('spinning',full,[],'2-2',False,4900)
 assert not p.locator('.boards-beam').is_visible()
 draw('board',[6,5,4,3,2,1],[],'5-0')
 checks(21)
 aim()
 draw('board',full,['3-3'],'3-3')
 assert not count('.boards-beam')
 draw('manual',full,[f'{a}-{i}' for a in range(5) for i in range(5)])
 assert 'Все треки сыграны' in p.locator('.boards-foot').inner_text()
 draw('idle',[])
 assert 'Темы не заполнены' in p.locator('body').inner_text()
 assert not errors
 print('SPOTLIGHT OK')
 b.close()