from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
import io,base64
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",args=['--no-sandbox'])
 p=b.new_page(viewport={'width':960,'height':480})
 p.goto(Path("qa/demo.html").resolve().as_uri())
 p.evaluate("document.fonts.ready")
 frames=[]
 for i in range(86):
  p.evaluate("t=>draw(t)",i/16)
  frames.append(Image.open(io.BytesIO(p.screenshot())).convert('RGB'))
 b.close()
 pal=frames[0].quantize(colors=224)
 frames=[f.quantize(palette=pal,dither=0) for f in frames]
 out=io.BytesIO()
 frames[0].save(out,format='GIF',append_images=frames[1:],save_all=True,duration=[60,60,60,70]*21+[60,1550],loop=0,disposal=1,optimize=True)
 for name,raw in [('GIF',out.getvalue()),('PNG',None)]:
  if not raw:
   buf=io.BytesIO()
   frames[-1].save(buf,format='PNG')
   raw=buf.getvalue()
  data=base64.b64encode(raw).decode()
  print(name,len(data))
  for j in range(0,len(data),4096):print(name+'DATA:'+data[j:j+4096])