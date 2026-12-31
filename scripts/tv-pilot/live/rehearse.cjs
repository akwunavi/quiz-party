// Real NanoHTTPD and the APK files. No API shortcuts after the lobby.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const crypto=require('node:crypto')
const screen=new URL(process.env.SCREEN_URL)
assert.equal(screen.hostname,'127.0.0.1')
const token=()=>crypto.randomBytes(24).toString('hex')
const tv=screen.hash.slice(8), host=token(), devices=Array.from({length:5},token)
const call=async (user,action,fields={},path='/api')=>{
 const r=await fetch(screen.origin+path,{method:'POST',headers:{'X-Quiz':user,'Content-Type':'application/json'},
 body:JSON.stringify({action,...fields})})
 const json=await r.json()
 assert.ok(r.ok,action+': '+json.error)
 return json
}
const keys='АБВГ'
const choice={id:'city',round_id:'quiz',position:0,hidden:false,service:{},media:{},question_text:'Назовите столицу Италии.',
 answer:{mode:'choice',choices:['Рим','Париж','Берлин','Москва'].map((text,i)=>({text,key:keys[i]})),correct_choice:'А',display:'Рим'}}
const round={id:'quiz',title_lines:['Города'],rules:['Дайте ответ'],position:0,questions:[choice],settings:{},timer_seconds:30,
 mechanic:'standard',pack_id:'pilot',answers_reveal:'after_round'}
const pack={format:2,id:'pilot',title:'ТВ',revision:1,files:[],seconds:30,questions:['city'],decor:{},
 game:{id:'pilot',status:'ready',name:'ТВ',theme:'classic',settings:{play_mode:'phones'},rounds:[round]}}
async function main(){
 const state=await call(tv,'state')
 const paired=await call(host,'pair',{code:state.link.split('#host=')[1]})
 for(const [i,d] of devices.entries())await call(d,'join',{code:paired.joinLink.split('#join=')[1],name:'Стол '+(i+1)})
 const library=(action,fields)=>call(host,action,{...fields,rev:paired.rev},'/library')
 const {ticket}=await library('plan',{manifest:pack})
 await library('commit',{ticket})
 await library('select',{id:pack.id,revision:1})
 const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']})
 const errors=[],pages=[]
 try{
   async function open(id,width){
     const page=await browser.newPage({viewport:{width,height:width>500?720:780},hasTouch:true,serviceWorkers:'block'})
     pages.push(page)
     await page.route('**/*',r=>new URL(r.request().url()).origin===screen.origin?r.continue():r.abort())
     page.on('pageerror',e=>errors.push(String(e.stack||e.message).slice(0,320)))
     page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Failed to load resource'))console.log('TV engine',m.text().slice(0,160))})
     if(id!==tv)await page.addInitScript(id=>sessionStorage.setItem('quiz-tv',JSON.stringify({id})),id)
     await page.goto(id===tv?screen.href:screen.origin)
     page.setDefaultTimeout(16000)
     return page
   }
   const display=await open(tv,1280), remote=await open(host,375)
   const teams=await Promise.all(devices.map((d,i)=>open(d,[320,360,375,390,430][i])))
   await remote.getByRole('button',{name:'Начать игру',exact:true}).first().click()
   await display.getByText('Города',{exact:true}).first().waitFor()
   const advance=name=>remote.locator('.remote-slot').getByText(name,{exact:true}).first().click()
   await advance('Дальше')
   await display.getByText(choice.question_text,{exact:false}).first().waitFor()
   await Promise.all(teams.map(async(p,i)=>{
     await p.locator('.pl-opts button').nth(i%4).click()
     await p.locator('.qp-checks[data-state=saved]').first().waitFor({state:'attached'})
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
   }))
   console.log('TV live: 5 teams saved answers using the shared web UI')
   const read=(page,path)=>page.evaluate(async path=>{const r=await fetch(path);return r.json()},path)
   const publicPack=await read(teams[0],'/api/pack/pilot?role=host')
   assert.ok(!publicPack.rounds)
   const mine=await read(teams[0],'/api/answers')
   assert.equal(mine.length,1)
   await display.reload()
   await remote.getByText('Продолжить игру',{exact:true}).first().waitFor()
   await remote.getByText('Продолжить игру',{exact:true}).first().click()
   await remote.locator('.remote-slot').getByText('Дальше',{exact:true}).first().waitFor()
   await advance('Дальше')
   await advance('К ОТВЕТАМ →')
   await remote.locator('.adm-answer .adm-grade.on').nth(4).waitFor()
   const exported=await read(remote,'/api/export')
   assert.equal(exported.answers.length,5)
   assert.equal(exported.answers.filter(a=>a.is_correct).length,2)
   assert.deepEqual(errors,[])
   console.log('TV live: renderer restart, pause, 5 answers and 2 correct confirmed via real projector and host')
 }catch(e){
   for(const p of pages.slice(0,3))console.log('Stage',p.url().split("#")[0],await p.locator('body').innerText({timeout:1500}).then(s=>s.slice(0,350)).catch(()=>'-'))
   console.log('Page errors',errors.slice(0,5))
   throw e
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e.message.slice(0,950));process.exitCode=1})
