import shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("google-chrome"))
 p=b.new_page()
 p.on('pageerror',lambda e: print(str(e)[:140]))
 for scene,action in [('arena','window.arena.draw(10)'),('proto',"window.proto.frame({screen:'podium',theme:'ny_book',variant:'A'})")]:
  p.goto('http://127.0.0.1:5173/quiz-party/e2e/bulldog/'+scene+'.html?still')
  p.wait_for_function('window.ready===true',timeout=65000)
  p.evaluate(action)
  data=p.evaluate("""()=>{let t=document.createElement('canvas');t.width=720;t.height=405;t.getContext('2d').drawImage(document.querySelector('canvas'),0,0,720,405);return t.toDataURL('image/jpeg',.72).split(',')[1]}""")
  for i in range(0,len(data),3000): __import__("time").sleep(.1);print('SHOT'+scene+':'+data[i:i+3000])
 b.close()