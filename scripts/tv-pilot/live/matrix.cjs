// First check all seven browser screens at representative live stages. Then
// play a fresh game through the LAN bridge and verify its scores and archive.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const format = require('../pack/full.cjs')

function round(mechanic, i) {
  const title = 'Тест ' + (i + 1)
  const q = {text:'Задание номер ' + (i + 1) + '.',answer:{mode:'free_text',correct:'Рим'},media:{}}
  const r = {mechanic,title,timer_seconds:120,rules:['Дайте ответ'],settings:{},questions:[q]}
  switch (mechanic) {
    case 'standard':
    case 'test_stop':
      q.answer = {mode:'choice',correct_choice:'А',display:'Рим',choices:
        ['Рим','Париж','Берлин','Москва'].map((text,j)=>({text,key:'АБВГ'[j]}))}
      if(mechanic==='test_stop') r.questions=[q,{...q,text:'Второй вопрос'},{...q,text:'Третий вопрос'}]
      break
    case 'thematic_x2':
      r.questions=[q,{...q,text:'Финальный вопрос',is_final_question:true}]
      break
    case 'rebus':
      q.service = {word1:'Рыба',word2:'Лес'}
      q.media.question = ['shape.webp','shape.webp']
      break
    case 'jeopardy':
    case 'melody':
      r.questions = []
      r.settings.themes = [{name:'Звуки',[mechanic==='melody'?'tracks':'tiles']:[
        {audio:'noise.wav',correct:'Шум',value:1}]}]
      break
    case 'crossword': {
      const words = [
        {word:'ТЕАТР',clue:'Дом спектаклей',number:1,dir:'across',row:2,col:1},
        {word:'СЦЕНА',clue:'Площадка для актёров',number:2,dir:'down',row:0,col:2},
      ]
      r.settings.grid = {rows:5,cols:7,words}
      r.questions = words.map(({word,clue})=>({...q,text:clue,answer:{mode:'crossword_word',word}}))
      break
    }
    case 'race':
      r.questions = []
      break
    case 'blitz':
      r.questions = Array.from({length:10},(_,n)=>({...q,text:'Блиц '+(n+1)}))
      break
    case 'four_pics':
      q.answer = {mode:'crossword_word',word:'СЦЕНА'}
      q.media.question = Array(4).fill('shape.webp')
      break
    case 'anagram':
      q.answer = {mode:'anagram',phrase:'СЦЕНА',order:[1,3,2,4,0]}
      break
    case 'melody_duel':
    case 'maze':
      r.settings=mechanic==='maze' ? {chooseMode:'phones',perCorrect:1,placePoints:[0,0,0,0]} : {bidMode:'phones'}
      q.media.question = ['noise.wav']
      r.questions = Array.from({length:10},(_,n)=>({...q,text:'Звук '+(n+1)}))
      break
    case 'wager':
      r.questions = Array.from({length:10},(_,n)=>({...q,service:{topic:'Тема '+(n+1)}}))
      break
    case 'spy':
      q.media.answer = Array(10).fill('noise.wav')
      q.answer = {mode:'none',display:''}
      q.note = JSON.stringify(Array.from({length:10},(_,n)=>({title:'Шум '+n,artist:'Тест'})))
      break
  }
  return r
}

async function install(screen, host, call, rev) {
  const dir = path.join(process.env.QUIZ_TV_PACKS,'online')
  const media = JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8')).files
  const root = path.resolve(process.env.QUIZ_TV_WEB || path.join(__dirname,'../../../.tv-web'))
  const source = {id:'tv-matrix',name:'Проверка экрана',theme:'classic',rounds:format.mechanics.map(round)}
  const {manifest,file} = await format.compile(source,{
    hash:format.hash, decor:format.folder(path.join(root,'public')),
    media: name=>fs.openAsBlob(path.join(dir,media.find(f=>f.mime===({'shape.webp':'image/webp','noise.wav':'audio/wav'})[name]).hash))
  })
  assert.equal(manifest.game.rounds.length,18)
  assert.ok(manifest.decor['bulldog/pups/race/run.webp'])
  assert.ok(manifest.decor['theatre/team-sign.webp'])
  assert.ok(manifest.decor['theatre/night.webp'])
  const library = (action,fields)=>call(host,action,{...fields,rev},'/library')
  const plan = await library('plan',{manifest})
  assert.ok(plan.ready)
  const missing = new Set(plan.missing)
  let pos = 4 + new DataView(await file.slice(0,4).arrayBuffer()).getUint32(0,true)
  for(const {hash,bytes} of manifest.files){
    if(missing.delete(hash)){
      const start = pos + (plan.offsets?.[hash] || 0)
      const res = await fetch(screen.origin+'/file/'+hash,{method:'POST',
        headers:{'X-Quiz':host,'X-Plan':plan.ticket,'Content-Type':'application/octet-stream'},
        body:file.slice(start,pos+bytes)})
      const result = await res.json()
      assert.ok(res.ok,result.error)
    }
    pos += bytes
  }
  assert.equal(pos,file.size)
  assert.equal(missing.size,0)
  await library('commit',{ticket:plan.ticket})
  await library('select',{id:manifest.id,revision:manifest.revision})
  console.log('TV matrix installed',manifest.files.length,'distinct files,',plan.download,'bytes transferred')
  return manifest.game.rounds
}

function initialStage(r,round,game,order){
  const now = Date.now()
  const ref = {game,round}
  const zeroes = Object.fromEntries(order.map(id=>[id,0]))
  switch(r.mechanic){
    case 'race': return {race:{...ref,stage:'betting'}}
    case 'melody': return {stage:'bidding',key:'0-0',bidOpensAt:new Date(now-300).toISOString(),
      deadline:new Date(now+120000).toISOString()}
    case 'four_pics': return {rv:{qid:r.questions[0].id,phase:1,phaseSec:120,startedAt:new Date(now).toISOString()}}
    case 'jeopardy': return {jp:{tile:0,answer:false,replay:1}}
    case 'melody_duel':
      return {duel:{...ref,stage:'bidding',startScores:zeroes,pts:zeroes,circles:1,circle:0,match:0,
        schedule:[[{teams:order.slice(0,2)},{teams:order.slice(2,4)}]],track:0,bids:[],done:[]}}
    case 'wager':
      return {wagers:{[round]:{...ref,rev:1,order,topics:r.questions.map(q=>q.id),removed:[],phase:'choose',deadline:0}}}
    case 'maze':
      return {maze:{...ref,stage:'choose',seed:20260909,order,turn:0,startScores:zeroes,moves:[],guessed:[],
        teamSeeds:Object.fromEntries(order.map((id,i)=>[id,(i+1)*1111])),cur:{team:order[0],turn:0,fork:0}}}
    default: return {}
  }
}

const screens = {
  standard:[null,'.pl-opts button'],
  test_stop:[null,'.pl-opts button'],
  rebus:[null,'.pl-card-body'],
  stakes_unique:[null,'.pl-stakes'],
  stakes_free:[null,'.pl-x2'],
  thematic_x2:[null,'.pl-card-body'],
  crossword:[null,'.pl-crossword'],
  sprint:['.sprint-screen','.pl-card-body'],
  jeopardy:['.jp-screen','.pl-tile-value'],
  melody:['.mel-screen','.mel-keys button'],
  race:['.bulldog-canvas','.bd-picker'],
  blitz:['.bz-screen .bz-question','.pl-blitz'],
  four_pics:['.rv-screen','.pl-notice'],
  anagram:['.an-teams','.pl-an-clue'],
  melody_duel:['.duel-stage','.dlp-root'],
  wager:['.wg-board','[data-wager-phase=choose]'],
  spy:['.spy-board','.spy-phone'],
  maze:['.mz-stage','.mzp-root'],
}

module.exports = async function matrix({screen,host,devices,call,open}){
  assert.equal(screen.hostname,'127.0.0.1')
  const tv = screen.hash.slice(8)
  const lobby = await call(host,'state')
  const code = lobby.joinLink.split('#join=')[1]
  for(const [i,d] of devices.entries()) await call(d,'join',{code,name:'Стол '+(i+1)})
  const rounds = await install(screen,host,call,(await call(host,'state')).rev)
  const display = await open(tv,1280), remote = await open(host,375)
  const teams = await Promise.all(devices.map((d,i)=>open(d,[320,360,375,390,430][i])))
  const browser = display.context().browser()
  const pages = [display,remote,...teams]
  const errors = []
  for(const p of pages){
    p.setDefaultTimeout(11000)
    p.on('pageerror',e=>errors.push(e.message.slice(0,130)))
  }
  const failures=[]
  let stage = 'lobby'
  try{
    await remote.getByRole('button',{name:'Начать игру',exact:true}).first().click()
    await display.getByText(rounds[0].title_lines[0],{exact:true}).first().waitFor()
    await remote.locator('.remote-slot').getByText('Дальше',{exact:true}).first().click()
    await display.getByText(rounds[0].questions[0].question_text).first().waitFor()
    const {game,order} = await remote.evaluate(async()=>{
      const session = await (await fetch('/api/session')).json()
      const teams = await (await fetch('/api/teams')).json()
      return {game:session.game_id,order:teams.map(t=>t.id)}
    })
    assert.equal(new Set(order).size,5)
    for(const [i,r] of rounds.entries()){
      stage = r.mechanic
      try {
        if(i===1)await display.setViewportSize({width:1920,height:1080})
        if(i){
          const patch = {phase:'question',round_number:i,question_index:0,reveal:false,
            timer_started_at:['jeopardy','sprint','anagram'].includes(stage)?new Date().toISOString():null,
            melody:initialStage(r,i,game,order)}
          const rev = await remote.evaluate(async fields=>{
            const response = await fetch('/api/session',{method:'PATCH',headers:{'Content-Type':'application/json'},
              body:JSON.stringify(fields)})
            if(!response.ok) throw Error('Could not open question: '+response.status)
            return (await response.json()).state_rev
          },patch)
          assert.ok(Number.isInteger(rev))
          await remote.waitForFunction(v=>Number(document.querySelector('.remote-head')?.dataset.stateRev)>=v,rev)
        }
        const [board,phone] = screens[stage]
        const projector = board ? display.locator(board) : display.getByText(r.questions[0].question_text)
        await Promise.all([
          projector.first().waitFor(),
          ...teams.map(async p=>{
            await p.locator(phone).first().waitFor()
            if(!board || stage==='sprint')
              await p.locator('.pl-round').filter({hasText:new RegExp('\\b'+(i+1)+'$')}).first().waitFor()
          })
        ])
        if(stage==='stakes_unique'){
          for(const page of teams){
            const values=await page.locator('.pl-stakes button').allTextContents()
            assert.deepEqual(values.map(v=>Number(v.trim())),[0,1,2,3,4,5])
          }
        }
        if(stage==='wager'){
          await display.locator('.wg-sign').nth(9).waitFor()
          const box=await display.locator('.wg-board').boundingBox()
          assert.ok(box.width>=1800 && box.height>=970)
        }
        if(stage==='race'){
          await teams[0].waitForFunction(()=>Array.from(document.querySelectorAll('.bd-img')).some(img=>img.naturalWidth>0))
          const dogs=['1','3','3','2','3']
          await Promise.all(teams.map((p,j)=>p.evaluate(async({i,game,dog})=>{
            const {id}=JSON.parse(localStorage.getItem('qp-team'))
            const row={team_id:id,game_id:game,round_number:i,question_ref:'q-race-'+i,answer_text:dog}
            const r=await fetch('/api/answers',{method:'POST',body:JSON.stringify([row])})
            if(!r.ok)throw Error('Bet refused '+r.status)
          },{i,game,dog:dogs[j]})))
          for(const page of teams){
            const {id,rows}=await page.evaluate(async()=>({
              id:JSON.parse(localStorage.getItem('qp-team')).id,rows:await (await fetch('/api/answers')).json()
            }))
            const bets=rows.filter(b=>b.question_ref==='q-race-'+i)
            assert.equal(new Set(bets.map(b=>b.team_id)).size,5)
            assert.equal(bets.filter(b=>order.includes(b.team_id)).length,1)
            assert.ok(bets.some(b=>b.team_id===id))
            assert.deepEqual(bets.map(b=>b.answer_text).sort(),[...dogs].sort())
          }
          console.log('TV matrix all 5 bets counted, including three identical choices. Peer IDs hidden.')
        }
        assert.deepEqual(errors,[])
        if(process.env.SHOTS && ['standard','race','melody','wager'].includes(stage)){
          fs.mkdirSync(process.env.SHOTS,{recursive:true})
          for(const [role,p] of [['projector',display],['remote',remote],['captain',teams[0]]])
            await p.screenshot({path:path.join(process.env.SHOTS,'shared-'+stage+'-'+role+'.png')})
        }
        console.log('TV matrix',stage,'projector, host and five player screens OK')
      }catch(error){
        failures.push(stage)
        console.log('TV matrix failed',stage,error.message.slice(0,320),errors.splice(0,5))
        for(const p of [display,remote,teams[0]]){
          const sample=await p.locator('body').innerText({timeout:800}).catch(()=>'-')
          console.log('TV state',stage,sample.slice(0,220).replaceAll('\n',' '))
        }
      }
    }
    assert.deepEqual(failures,[])
  }catch(e){
    for(const p of [display,remote,teams[0]]){
      const summary = await p.locator('body').innerText({timeout:800}).catch(()=>'-')
      console.log('TV matrix failed',stage,summary.slice(0,210))
    }
    throw new Error(stage+' '+errors.slice(0,2).join(' ')+' '+e.message.slice(0,400))
  }finally{
    await Promise.all(pages.map(p=>p.close().catch(()=>{})))
  }
  await require('./scored.cjs')({screen,host,devices,call,browser})
}
