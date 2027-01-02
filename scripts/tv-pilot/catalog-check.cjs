const assert=require('node:assert/strict')
const crypto=require('node:crypto')
const fs=require('node:fs')
const os=require('node:os')
const path=require('node:path')
const {createCatalog}=require('../../labs/android-tv/catalog/service.cjs')
const keys='АБВГ'
const choice={id:'city',round_id:'quiz',position:0,hidden:false,service:{},media:{},question_text:'Назовите столицу Италии.',
 answer:{mode:'choice',choices:['Рим','Париж','Берлин','Москва'].map((text,i)=>({text,key:keys[i]})),correct_choice:'А',display:'Рим'}}
const round={id:'quiz',title_lines:['Города'],rules:['Дайте ответ'],position:0,questions:[choice],settings:{},timer_seconds:30,
 mechanic:'standard',pack_id:'pilot',answers_reveal:'after_round'}
const pack={format:2,id:'pilot',title:'ТВ',revision:1,files:[],seconds:30,questions:['city'],decor:{},
 game:{id:'pilot',status:'ready',name:'ТВ',theme:'classic',settings:{play_mode:'phones'},rounds:[round]}}

const bytes=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64')
const hash=crypto.createHash('sha256').update(bytes).digest('hex')
choice.media.image=hash+'.png'
pack.files.push({hash,mime:'image/png',bytes:bytes.length})
async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'tv-catalog-'))
 let time=Date.now(),server,base
 async function start(forTv=false){
   server=createCatalog({directory:dir,verify:async key=>['owner','other'].includes(key)?key:null,now:()=>time})
   await new Promise((ok,fail)=>server.once('error',fail).listen(forTv&&process.env.SCREEN_URL?17332:0,'127.0.0.1',ok))
   base='http://127.0.0.1:'+server.address().port+'/tv/v1'
 }
 const stop=async()=>{if(server?.listening)await new Promise(ok=>{server.close(ok);server.closeAllConnections()})}
 const request=async (route,key,data,status=200,headers={})=>{
   const response=await fetch(base+route,{method:Buffer.isBuffer(data)?'PUT':data?'POST':'GET',
     headers:{Connection:'close',...headers,...(key?{Authorization:'Bearer '+key}:{})},body:Buffer.isBuffer(data)?data:data?JSON.stringify(data):undefined})
   assert.equal(response.status,status,route+' responded '+response.status+' expected '+status)
   if(status===206)return Buffer.from(await response.arrayBuffer())
   return response.json()
 }
 try{
   await start()
   await request('/catalog','',null,401)
   await request('/devices','editor',null,403)
   await request('/catalog','owner',null,403,{Origin:'https://other.invalid'})
   const expired=await request('/link','',{})
   time+=300001
   await request('/activate','owner',{code:expired.code},409)
   const {code,secret}=await request('/link','',{})
   await request('/catalog',secret,null,401)
   await request('/activate','owner',{code})
   await request('/activate','other',{code},409)
   await request('/plan',secret,{manifest:pack},403)
   const {ticket,missing}=await request('/plan','owner',{manifest:pack,current:0})
   assert.deepEqual(missing,[hash])
   await request('/commit','owner',{ticket},409)
   assert.equal((await request('/catalog',secret)).items.length,0)
   await request('/files/'+hash,'other',bytes,403,{'X-Plan':ticket})
   await request('/files/'+hash,'owner',Buffer.alloc(bytes.length),422,{'X-Plan':ticket})
   await request('/files/'+hash,'owner',bytes,200,{'X-Plan':ticket})
   await request('/commit','owner',{ticket})
   await request('/commit','owner',{ticket})
   const {library}=await request('/catalog',secret)
   const location='/published/'+library+'/pilot/1/'
   await request(location+hash,'other',null,403)
   assert.deepEqual(await request(location+hash,secret,null,206,{Range:'bytes=2-9'}),bytes.subarray(2,10))
   await request(location+hash,secret,null,416,{Range:'bytes=9999-'})
   const stale=await request('/plan','owner',{current:1,manifest:{...pack,revision:7}})
   const next=await request('/plan','owner',{current:1,manifest:{...pack,title:'Обновление',revision:2}})
   assert.equal(next.download,0)
   assert.deepEqual(next.missing,[])
   await request('/commit','owner',{ticket:next.ticket})
   assert.equal((await request(location+'manifest.json',secret)).title,pack.title)
   await request('/commit','owner',{ticket:stale.ticket},409)
   await request('/rollback','owner',{id:pack.id,revision:1,current:1},409)
   await request('/rollback','owner',{id:pack.id,revision:1,current:2})
   const rolled=await request('/catalog',secret)
   assert.equal(rolled.items[0].revision,3)
   assert.equal(rolled.items[0].title,pack.title)
   assert.equal((await request('/versions?id=pilot','owner')).items.length,3)
   assert.equal((await request('/catalog','other')).items.length,0)
   // A same-length bit flip must be repaired even with a warm digest cache.
   fs.writeFileSync(path.join(dir,library,'objects',hash),Buffer.alloc(bytes.length))
   const repair=await request('/plan','owner',{current:3,manifest:{...pack,revision:4}})
   assert.deepEqual(repair.missing,[hash])
   await request('/files/'+hash,'owner',bytes,200,{'X-Plan':repair.ticket})
   const game={id:'1766000000000-0123456789abcdef01234567',ended:1766000000000,schema:2,count:2,
     counted:[true,false],pack:'pilot',title:'ТВ',revision:1,teams:[{name:'Игроки',points:[1.5,2],score:1.5}]}
   await request('/results',secret,{library:'other',game},409)
   await request('/results',secret,{library,game:{...game,counted:[true,true]}},422)
   assert.equal((await request('/results',secret,{library,game})).duplicate,false)
   await stop()
   await start(true)
   assert.equal((await request('/results',secret,{library,game:{...game,extra:'private'}})).duplicate,true)
   await request('/results',secret,{library,game:{...game,title:'Изменено'}},409)
   assert.deepEqual((await request('/results','owner')).items,[game])
   assert.equal((await request('/results','other')).items.length,0)
   await request('/results',secret,null,403)
   const {items}=await request('/devices','owner')
   await request('/revoke','owner',{id:items[0].id})
   await request('/catalog',secret,null,401)
   if(process.env.SCREEN_URL)await phone(request,stop)
   console.log('TV catalog: isolated owners, expiration, verified upload, deduplication, Range, rollback, restart, receipts and revocation passed')
 }finally{
   await stop()
   fs.rmSync(dir,{recursive:true,force:true})
 }
}
async function phone(request,stop){
 const screen=new URL(process.env.SCREEN_URL),tv=screen.hash.slice(8),host=crypto.randomBytes(24).toString('hex')
 assert.equal(screen.hostname,'127.0.0.1')
 const call=async(id,action,fields={},path='/api')=>{
   const res=await fetch(screen.origin+path,{method:'POST',headers:{'X-Quiz':id,'Content-Type':'application/json'},
     body:JSON.stringify({action,...fields})})
   const data=await res.json()
   assert.ok(res.ok,action+': '+data.error)
   return data
 }
 const state=await call(tv,'state')
 const paired=await call(host,'pair',{code:state.link.split('#host=')[1]})
 const library=async(action,opts={})=>call(host,action,{...opts,rev:paired.rev},'/library')
 const browser=await require('playwright').chromium.launch()
 try{
   const page=await browser.newPage({viewport:{width:375,height:720}})
   page.setDefaultTimeout(10000)
   await page.addInitScript(id=>sessionStorage.setItem('quiz-tv',JSON.stringify({id})),host)
   await page.goto(screen.origin)
   await page.click('#library')
   await page.click('#shelf-link')
   const code=await page.locator('#shelf-code').innerText()
   await request('/activate','owner',{code})
   await page.click('#shelf-confirm')
   await page.click('[data-published="pilot"]')
   await page.waitForSelector('#shelf-online')
   const listed=page.waitForResponse(r=>r.url().endsWith('/library') && r.request().postDataJSON().action==='list')
   await page.click('#shelf-download')
   const list=await (await listed).json()
   assert.equal(list.items.find(x=>x.id==='pilot').revision,3)
   assert.ok(list.linked)
   const catalog=await library('catalog')
   assert.equal(catalog.items[0].revision,3)
   const history=await library('receipts')
   const receipt=history.items[0]
   assert.equal(receipt.sent,false)
   for(let i=0;i<2;i++)await library('sendReceipt',{library:history.library,id:receipt.id})
   assert.equal((await library('receipts')).items[0].sent,true)
   assert.equal((await request('/results','owner')).items.length,2)
   await library('disconnect')
   const fresh=await library('link')
   assert.equal((await library('link')).code,fresh.code)
   await request('/activate','other',{code:fresh.code})
   const other=await library('catalog')
   assert.equal(other.items.length,0)
   const foreign=(await library('receipts')).items.find(r=>r.foreign)
   assert.ok(foreign)
   await assert.rejects(library('sendReceipt',{library:other.library,id:foreign.id}),/из которой получен квиз/)
   assert.equal((await request('/results','other')).items.length,0)
   await stop()
   await library('verify',{id:'pilot',revision:3})
   await library('disconnect')
   await library('select',{id:'pilot',revision:3})
   console.log('TV catalog via Android listener: phone link, local package, idempotent upload, offline verify, disconnect and start passed')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
