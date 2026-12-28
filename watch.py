from playwright.sync_api import sync_playwright
import base64,time
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':864,'height':486})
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
 import io
 from PIL import Image
 draw('idle')
 p.wait_for_timeout(800)
 def snap():
  return Image.open(io.BytesIO(p.screenshot())).convert('RGB')
 frames=[snap()]
 times=[-750]
 start=time.monotonic()
 p.evaluate("window.draw('spinning',[5,5,5,5,5],[],'3-3',false,5000)")
 while time.monotonic()-start<5:
  t=int((time.monotonic()-start)*1000)
  frames.append(snap())
  times.append(t)
  time.sleep(max(0,(t+58)/1000-time.monotonic()+start))
 assert p.locator('.boards-landed').inner_text()=='4'
 print("FRAMES",len(frames))
 assert not errors
 b.close()
 pal=frames[0].quantize(colors=224)
 frames=[f.quantize(palette=pal,dither=0) for f in frames]
 durations=[times[i+1]-times[i] for i in range(len(times)-1)]+[860]
 buf=io.BytesIO()
 frames[0].save(buf,format="GIF",save_all=True,append_images=frames[1:],duration=durations,loop=0,disposal=1,optimize=True)
 data=base64.b64encode(buf.getvalue()).decode()
 print("GIFSIZE",len(data))
 for i in range(0,len(data),4096):
  print("ROULETTE:"+data[i:i+4096],flush=True)
  time.sleep(.005)
