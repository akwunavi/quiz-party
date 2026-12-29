"""Render the animation offline from project art. No game server and no session."""
import base64, os, shutil, subprocess, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
from imageio_ffmpeg import get_ffmpeg_exe

folder=Path(__file__).resolve().parent.relative_to(Path.cwd().resolve())
out=Path(os.environ['RUNNER_TEMP']) / 'rendered'
out.mkdir(exist_ok=True)
class Local(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
with ThreadingHTTPServer(('127.0.0.1',0),Local) as srv, sync_playwright() as pw:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which('google-chrome'),args=['--disable-gpu','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1920,'height':1080})
    origin='http://127.0.0.1:'+str(srv.server_address[1])
    page.route('**/*',lambda route: route.continue_() if route.request.url.startswith(origin+'/') else route.abort())
    errors=[]
    page.on('pageerror',lambda e: (errors.append(str(e)),print('Page error',str(e))))
    page.on('response', lambda r: print('HTTP',r.status,r.url) if r.status>=400 else None)
    page.goto(origin+'/'+str(folder)+'/stage.html?render')
    page.wait_for_function('!!window.draw',timeout=12000)
    assert not errors, errors
    assert page.evaluate('document.fonts.check("700 28px Scene")')
    # Deterministic timeline and the same scene as the interactive preview.
    capture='''t=>{draw(t);return document.querySelector("canvas").toDataURL("image/jpeg",.96).split(",")[1]}'''
    for n,t in enumerate([0,2.1,3.36,4.27,5.91,7.36,9.37,14.86,16.76,18.99]):
        (out/('still%d.jpg'%n)).write_bytes(base64.b64decode(page.evaluate(capture,t)))
    fps=30
    frames=round(page.evaluate('window.lengthSeconds')*fps)
    enc=get_ffmpeg_exe()
    video=out/'melody.mp4'
    small=out.parent/'lossless.mkv'
    with subprocess.Popen([enc,'-loglevel','error','-y','-filter_threads','1','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','pipe:0','-an','-vf','scale=1920:1080:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','3','-crf','16','-movflags','+faststart',str(video),'-map','0:v:0','-an','-vf','fps=10,scale=544:306:flags=lanczos','-c:v','ffv1','-pix_fmt','bgr0',str(small)],stdin=subprocess.PIPE) as proc:
        for i in range(frames):
            proc.stdin.write(base64.b64decode(page.evaluate(capture,i/fps)))
            if i%90==0:print('Frames',i,frames,flush=True)
        proc.stdin.close()
        assert proc.wait()==0
    assert not errors,errors
    browser.close();srv.shutdown()
subprocess.run([enc,'-loglevel','error','-y','-i',str(small),'-filter_complex','split[a][b];[a]palettegen=stats_mode=full:reserve_transparent=1[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle','-loop','0',str(out/'melody.gif')],check=True)
subprocess.run([enc,'-loglevel','error','-y','-i',str(out/'melody.gif'),'-t','6.4','-c:v','copy','-loop','0',str(out/'flight.gif')],check=True)
for path in [video,out/'melody.gif',out/'flight.gif']:
    subprocess.run([enc,'-v','error','-xerror','-i',str(path),'-f','null','-'],check=True)
    print(path.name,path.stat().st_size)
