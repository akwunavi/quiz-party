const { chromium }=require('playwright-core')
const fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME})
 try {
 const page=await b.newPage()
 await page.context().setOffline(true)
 const img=await page.evaluate(async src=>{
 const i=new Image();i.src=src;await i.decode()
 const c=document.createElement('canvas')
 c.width=i.width;c.height=i.height
 if(i.width!==1190||i.height!==1322)throw Error('invalid size')
 c.getContext('2d').drawImage(i,0,0)
 const url=c.toDataURL('image/webp',.94)
 if(!url.startsWith('data:image/webp;'))throw Error('webp')
 return url.split(',')[1]
 },'data:image/png;base64,'+fs.readFileSync('docs-dev/night-check/input.png').toString('base64'))
 fs.writeFileSync(process.env.RUNNER_TEMP+'/shots/night-stadium.webp',Buffer.from(img,'base64'))
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
