// Standalone silent projector study. The game, credentials and network are not used in the page.
const { readFileSync: read, writeFileSync: write } = require('node:fs')
const { pathToFileURL } = require('node:url')
const { spawn, execFileSync } = require('node:child_process')
const { once } = require('node:events')
const { chromium } = require('playwright-core')
const check = require('node:assert/strict')
const ffmpeg = require.resolve('@ffmpeg-installer/linux-x64/ffmpeg')
const sheets=['frenk/race/frenk_run','zefir/race/dog2_run28-100','rocky/race/run','pups/race/run','luna/race/luna_run']
const uri=(file,format)=>'data:image/'+format+';base64,'+read(file).toString('base64')
const src=read('sprint.in.html','utf8')
  .replace('__ART__',JSON.stringify(uri('stadium.png','png')))
  .replace('__RUN_DATA__',JSON.stringify(sheets.map(s=>uri('../../public/bulldog/'+s+'.webp','webp'))))
write('sprint.html',src)
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME})
 try {
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.context().setOffline(true)
 await p.goto(pathToFileURL(__dirname+'/sprint.html').href)
 await p.waitForSelector('body[data-ready]')
 await p.click('#play')
 await p.waitForFunction(()=>active&&elapsed>50)
 await p.click('#play')
 check(await p.evaluate(()=>!active&&elapsed>0))
 console.log('Foot anchors and finish',await p.evaluate(()=>JSON.stringify({feet,noses})))
 check(await p.evaluate(()=>{
   for(const size of [1,1.1,1.15])for(let i=0;i<5;i++){
     k=size
     for(let dt=-260;dt<=260;dt++){
       const t=finish[i]+dt,pose=(Math.floor(24*t/1000)+i*2)%12
       const x=runnerX(t,i,pose)+noses[i][pose]*dogScale(i)-finishLine
       if(dt===0?Math.abs(x)>0.001:Math.sign(dt)!==Math.sign(x))return false
     }
   }
   return true
 }))
 for(const [width,height] of [[1280,720],[1899,905],[1920,1080],[390,844]]){
   await p.setViewportSize({width,height})
   for(const k of [100,110,115]){
     await p.click('[data-k="'+k+'"]')
     for(const scene of ['race','finish','podium']){
       await p.click('[data-mode="'+scene+'"]')
       check(await p.evaluate(()=>document.body.scrollWidth<=innerWidth+1&&can.getBoundingClientRect().right<=innerWidth+1))
     }
   }
   console.log(width,height,'3 scales × 3 scenes OK')
 }
 await p.evaluate(()=>{seek.value='11980';seek.oninput()})
 await p.click('#play')
 await p.waitForFunction(()=>!active&&elapsed===total)
 await p.click('#play')
 await p.waitForFunction(()=>active&&elapsed<3000)
 await p.click('#play')
 const snap=async (name,tm,size=115)=>{
   const data=await p.evaluate(([t,n])=>{
     k=n/100;render(t)
     const copy=document.createElement('canvas');copy.width=1280;copy.height=720
     copy.getContext('2d').drawImage(can,0,0,1280,720)
     return copy.toDataURL('image/jpeg',.94).split(',')[1]
   },[tm,size])
   write(name+'.jpg',Buffer.from(data,'base64'))
 }
 await snap('race',3880)
 await snap('finish-110',6495,110)
 await snap('finish',6495)
 await snap('podium',9820)
 check.deepEqual(errors,[])
 const ff=spawn(ffmpeg,['-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','24','-i','-','-c:v','libx264','-threads','3','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart','sprint.mp4'],{stdio:['pipe','ignore','inherit']})
 const done=once(ff,'close')
 for(let i=0;i<360;i++){
   const data=await p.evaluate(i=>{
     const x=i*1000/24
     const t=x<6030?x:x<10030?6030+(x-6030)*.2775:7140+x-10030
     render(t)
     return can.toDataURL('image/jpeg',.96).split(',')[1]
   },i)
   if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain')
 }
 ff.stdin.end()
 check.equal((await done)[0],0)
 check.deepEqual(errors,[])
 execFileSync(ffmpeg,['-loglevel','error','-y','-i','sprint.mp4','-vf','fps=12,scale=768:-2','-loop','0','-c:v','libwebp_anim','-quality','77','preview.webp'])
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
