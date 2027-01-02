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
 game:{id:'pilot',status:'ready',name:'ТВ',theme:'classic',settings:{play_mode:'phones',show_intro:true,
   info_slides:[{id:'later',title:'По запросу',body:'Позже',images:[],show_at:'manual'},
     {id:'welcome',title:'Перед началом',body:'По одному телефону на команду',images:[],show_at:'lobby'}]},rounds:[round]}}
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
     page.on('console',m=>{
       if(m.type()!=='error' || m.text().includes('Failed to load resource'))return
       if(/content security policy/i.test(m.text()))errors.push(m.text().slice(0,160))
       console.log('TV engine',m.text().slice(0,160))
     })
     if(id!==tv)await page.addInitScript(id=>sessionStorage.setItem('quiz-tv',JSON.stringify({id})),id)
     await page.goto(id===tv?screen.href:screen.origin)
     page.setDefaultTimeout(16000)
     return page
   }
   const display=await open(tv,1280), remote=await open(host,375)
   const teams=await Promise.all(devices.map((d,i)=>open(d,[320,360,375,390,430][i])))
   await remote.getByRole('button',{name:'Начать игру',exact:true}).first().click()
   await display.locator('.intro-screen').waitFor()
   await display.getByText('Перед началом',{exact:true}).first().waitFor({timeout:35000})
   await remote.locator('.remote-slot').getByText('ДАЛЬШЕ →',{exact:true}).first().click()
   await display.getByText('Города',{exact:true}).first().waitFor()
   console.log('TV live: intro, automatic lobby slide and host transition to round one')
   // More simultaneous reads than the WebView's per-origin HTTP/1 limit.
   // They must drain while the TV worker continues consuming /engine.
   const burst=await display.evaluate(async()=>Promise.all(Array.from({length:24},async()=>{
     const r=await fetch('/api/session')
     return r.ok && !!(await r.json()).game_id
   })))
   assert.deepEqual(burst,Array(24).fill(true))
   console.log('TV engine and 24 simultaneous session reads completed')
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
   await remote.getByRole('button',{name:'Ещё',exact:true}).click()
   await remote.getByRole('button',{name:'Телевизор',exact:true}).first().click()
   await remote.locator('#captain').selectOption({label:'Стол 1'})
   await remote.locator('#move').click()
   await remote.locator('#tv-menu canvas').waitFor()
   const offer=await call(host,'state')
   assert.equal(offer.moving,'Стол 1')
   assert.equal((await call(tv,'state')).link,undefined)
   const newer=token(), code=offer.link.split('#team=')[1]
   const taken=await call(newer,'takeTeam',{code})
   assert.equal(taken.team.id,mine[0].team_id)
   await assert.rejects(call(token(),'takeTeam',{code}))
   await assert.rejects(call(devices[0],'state'))
   const replacement=await open(newer,360)
   await replacement.waitForFunction(()=>location.pathname==='/game' && !!document.querySelector('#root > *'))
   const after=await read(replacement,'/api/answers')
   assert.equal(after[0].answer_text,mine[0].answer_text)
   devices[0]=newer
   console.log('TV live: captain QR private, answer preserved, old device and reused code refused')
   const result=await remote.evaluate(async()=> {
     const {state_rev}=await (await fetch('/api/session')).json()
     const r=await fetch('/api/session?ifStateRev='+state_rev,{method:'PATCH',body:JSON.stringify({phase:'finale'})})
     return r.status
   })
   assert.equal(result,200)
   const end=await call(host,'state')
   await call(host,'leaveLive',{rev:end.rev,game:end.live})
   const history=await call(host,'history',{offset:0})
   assert.equal(history.count,1)
   const receipt=history.games[0]
   assert.equal(receipt.schema,2)
   assert.deepEqual(receipt.teams.map(t=>t.score).sort(),[0,0,0,1,1])
   assert.ok(receipt.teams.every(t=>t.points.length===1 && t.points[0]===t.score))
   console.log('TV live: saved per-round points and final standings for 5 teams')
   await Promise.all(pages.splice(0).map(p=>p.close()))
   await require('./matrix.cjs')({screen,host,devices,call,open})
   assert.deepEqual(errors,[])
 }catch(e){
   for(const p of pages.slice(0,3))console.log('Stage',p.url().split("#")[0],await p.locator('body').innerText({timeout:1500}).then(s=>s.slice(0,350)).catch(()=>'-'))
   console.log('Page errors',errors.slice(0,5))
   throw e
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e.message.slice(0,950));process.exitCode=1})
