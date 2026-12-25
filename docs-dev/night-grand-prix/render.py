import json,base64,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).parent
files=["public/bulldog/frenk/race/frenk_run.webp","public/bulldog/zefir/race/dog2_run28-100.webp","public/bulldog/rocky/race/run.webp","public/bulldog/pups/race/run.webp","public/bulldog/luna/race/luna_run.webp"]
out=here/'sprint.html'
out.write_text((here/'sprint.in.html').read_text().replace('__RUN_DATA__',json.dumps(['data:image/webp;base64,'+base64.b64encode(Path(f).read_bytes()).decode() for f in files])))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("google-chrome"))
    p=browser.new_page(viewport=dict(width=1280,height=800))
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.context.set_offline(True)
    p.goto(out.resolve().as_uri())
    p.wait_for_selector('body[data-ready]')
    p.click('#play')
    p.wait_for_timeout(800)
    p.click('#play')
    assert p.evaluate('!active && elapsed>0')
    for w,h in [(1280,720),(1899,905),(1920,1080),(390,844)]:
        p.set_viewport_size(dict(width=w,height=h))
        for k in [100,110,115]:
            p.click(f'[data-k="{k}"]')
            p.evaluate('seek.value=6440;seek.oninput()')
            assert p.evaluate('document.body.scrollWidth <= innerWidth && can.getBoundingClientRect().right<=innerWidth+1')
            print('size OK',w,h,k)
    p.set_viewport_size(dict(width=1280,height=840))
    p.click('[data-k="110"]')
    def snap(label):
        data=p.evaluate("""()=>{let t=document.createElement('canvas');t.width=800;t.height=450;t.getContext('2d').drawImage(can,0,0,800,450);return t.toDataURL('image/jpeg',.84).split(',')[1]}""")
        (here/(label+'.jpg')).write_bytes(base64.b64decode(data))
        for a in range(0,len(data),3000): print('SHOT'+label+':'+data[a:a+3000])
    p.evaluate('seek.value=4500;seek.oninput()')
    snap('race')
    p.select_option('#place','stands')
    snap('stands')
    p.select_option('#place','bay')
    p.evaluate('seek.value=6460;seek.oninput()')
    snap('finish')
    p.click('#play')
    p.wait_for_function("mode==='podium'", timeout=15000)
    snap('podium')
    assert not errors,errors
    browser.close()
