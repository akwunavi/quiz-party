from playwright.sync_api import sync_playwright
import base64,time
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 p=b.new_page()
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto('http://localhost:5173/quiz-party/stats-preview.html')
 def shot(name):
  return
  data=base64.b64encode(p.screenshot(type="jpeg",quality=80)).decode()
  for i in range(0,len(data),3000):
   print("SHOT"+name+":"+data[i:i+3000],flush=True)
   time.sleep(.09)
 for w in [360,390,1280]:
  p.set_viewport_size(dict(width=w,height=810))
  for t in ["Вопросы","Качество","Команды","Динамика","Карточки"]:
   p.get_by_role('button',name=t,exact=True).click(timeout=5000)
   if t=="Карточки":
    with p.expect_download() as dl: p.get_by_text("Сохранить PNG").click()
    assert dl.value.path().read_bytes()[:4]==b'\x89PNG'
   if w==390 and t in ['Карточки','Динамика','Качество']: shot(t)
   d=p.evaluate("document.querySelector('section[aria-label]').scrollWidth-document.querySelector('section[aria-label]').clientWidth")
   print('CHECK',w,t,d,errors)
   assert d<3 and not errors
 b.close()