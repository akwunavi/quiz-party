import subprocess,imageio_ffmpeg,json,base64,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).parent
files=["public/bulldog/frenk/race/frenk_run.webp","public/bulldog/zefir/race/dog2_run28-100.webp","public/bulldog/rocky/race/run.webp","public/bulldog/pups/race/run.webp","public/bulldog/luna/race/luna_run.webp"]
out=here/'riviera.html'
art=['data:image/png;base64,'+base64.b64encode((here/(name+'.png')).read_bytes()).decode() for name in ['bg','wall','pod','clay']]
out.write_text((here/'riviera.in.html').read_text().replace('__ART__',json.dumps(art)).replace('__RUN_DATA__',json.dumps(['data:image/webp;base64,'+base64.b64encode(Path(f).read_bytes()).decode() for f in files])))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("google-chrome"))
    p=browser.new_page(viewport=dict(width=1280,height=800))
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.context.set_offline(True)
    p.goto(out.resolve().as_uri())
    p.on('pageerror',lambda e: print(str(e)))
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
        data=p.evaluate("""()=>{let t=document.createElement('canvas');t.width=960;t.height=540;t.getContext('2d').drawImage(can,0,0,960,540);return t.toDataURL('image/jpeg',.88).split(',')[1]}""")
        (here/(label+'.jpg')).write_bytes(base64.b64decode(data))
        for a in range(0,len(data),3000):
            print('SHOT'+label+':'+data[a:a+3000],flush=True)
            __import__('time').sleep(.09)
    p.evaluate('frame(3880)')
    snap('race')
    p.evaluate('frame(6460)')
    snap('finish')
    p.click('#play')
    p.wait_for_function("mode==='podium'", timeout=15000)
    snap('podium')
    assert not errors,errors
    ff=imageio_ffmpeg.get_ffmpeg_exe()
    proc=subprocess.Popen([ff,'-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','24','-i','-','-c:v','libx264','-threads','3','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(here/'riviera.mp4')],stdin=subprocess.PIPE)
    for i in range(336):
        part=p.evaluate("""i=>{
         const t=i*1000/24
         if(t<10800)frame(t<6000?t:t<10000?6000+(t-6000)*.28:7120+t-10000)
         else prize(t-10800)
         return can.toDataURL('image/jpeg',.94).split(',')[1]
        }""",i)
        proc.stdin.write(base64.b64decode(part))
    proc.stdin.close()
    assert proc.wait()==0
    subprocess.run([ff,'-loglevel','error','-y','-i',str(here/'riviera.mp4'),'-vf','fps=12,scale=768:-2','-loop','0','-c:v','libwebp_anim','-quality','74',str(here/'preview.webp')],check=True)
    browser.close()
