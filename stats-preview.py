from playwright.sync_api import sync_playwright
import base64,time
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844))
 p.set_default_timeout(5000)
 p.on('pageerror',lambda e: print('ERROR',str(e)))
 p.route('**/src/hooks/useAnswers.ts*',lambda r:r.fulfill(content_type='application/javascript',body="""const rows=[{team_id:'a',game_id:'g',round_number:0,question_ref:'q-one',answer_text:'Морковь',stake:1,is_correct:true}];export function useAnswers(){return rows} export function useAnswerSheet(){return {rows,counts:[]}}"""))
 p.goto('http://localhost:5173/quiz-party/stats-preview.html')
 def shot(name):
  data=base64.b64encode(p.screenshot(type="jpeg",quality=75)).decode()
  for i in range(0,len(data),3000):
   print("SHOT"+name+":"+data[i:i+3000],flush=True)
   time.sleep(.09)
 def draw(name,n=5):
  p.evaluate("window.draw('%s',%d)"%(name,n))
  p.wait_for_timeout(350)
 p.locator('.bd-track').wait_for()
 for arrow,num in [('Предыдущий',5),('Следующий',1)]:
  p.get_by_label(arrow).click()
  p.wait_for_timeout(850)
  print('CHECK dogs',p.locator('.pl-send').inner_text())
  assert ('№'+str(num)) in p.locator('.pl-send').inner_text()
 draw('order')
 shot('order')
 assert p.locator('.qp-checks[data-state=saved]').count()==1
 draw('reveal',2)
 assert 'Верно' not in p.locator('body').inner_text()
 draw('reveal',0)
 shot('review')
 assert 'Верно' in p.locator('body').inner_text()
 draw('mel',1400)
 p.locator('input').fill("ABBA")
 assert p.locator('.pl-send').is_enabled()
 p.wait_for_timeout(1400)
 assert p.locator('.pl-send').count()==0 and p.locator('input').is_disabled()
 print('CHECK melody and reveal OK')
 for w,h in [(1280,720),(1920,1080)]:
  p.set_viewport_size(dict(width=w,height=h))
  for n in [5,12,16,24]:
   draw('table',n)
   if n==5 and w==1280: shot('table')
   print('CHECK table',w,n,p.locator('.bkr-tables').bounding_box())
   assert p.locator('tbody tr').count()==n
   assert p.evaluate("document.querySelector('.bkr-tables').getBoundingClientRect().bottom<=innerHeight")
 b.close()