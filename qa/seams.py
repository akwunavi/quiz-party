from playwright.sync_api import sync_playwright
from pathlib import Path
from base64 import b64encode
from PIL import Image
from io import BytesIO
def check(page,w,h,i):
    page.set_content('<style>body{margin:0;background:#130b26} .th-prop {width:'+str(w)+'px!important;height:'+str(h)+'px!important;top:0!important}</style><div class="th-prop"><span class="th-carving" style="--sign:url(data:image/webp;base64,'+b64encode(Path("public/theatre/sign.webp").read_bytes()).decode()+')"><span></span></span></div>')
    for tag,path in [('old','qa/before.css'),('new','src/theatre/hanging.css')]:
        style=page.add_style_tag(path=path)
        page.wait_for_timeout(120)
        raw=page.locator('.th-prop').screenshot()
        im=Image.open(BytesIO(raw))
        assert im.getpixel((im.width//2,im.height//2))[0]>175
        def lum(x):
            return sum(im.getpixel((x,y))[0] for y in range(int(.36*im.height),int(.57*im.height)))/int(.21*im.height)
        means=[lum(x) for x in range(int(.24*im.width),int(.76*im.width))]
        contrast=max(abs(x-y) for x,y in zip(means,means[1:]))
        print('CONTRAST',i,tag,w,h,round(contrast,2))
        if tag=='new': assert contrast < 10, (i,contrast)
        if i in (13,14):
            pic=b64encode(raw).decode()
            for n in range(0,len(pic),3000): print('PIC'+str(i)+tag+':'+pic[n:n+3000])
        style.evaluate("e=>e.remove()")
with sync_playwright() as pw:
    b=pw.chromium.launch(channel="chrome",args=['--no-sandbox'])
    for n,dpr in enumerate([1,1.25,2]):
        p=b.new_page(device_scale_factor=dpr, viewport={'width':1280,'height':720})
        for i,(w,h) in enumerate([(387.5,443),(524.5,217),(388,444),(380.25,430.5),(306.75,168.25),(240.25,265),(404.5,296.5)]):
            check(p,w,h,i+10*n)
        p.close()
    b.close()
