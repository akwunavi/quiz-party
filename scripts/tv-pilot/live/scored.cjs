// Second pass of matrix.cjs. Run the shipped engine without React's automatic
// timers so a scripted host can complete every turn against real /live.
// No player can write host rows. All marks use the data read back from the TV.
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs'), path = require('node:path'), os = require('node:os')
const iso = (delta=0) => new Date(Date.now()+delta).toISOString()
const deadline = () => iso(90000)
const seed = () => 0.417
const ref = q => 'q-'+q.id
const names = ['Стол 1','Стол 2','Стол 3','Стол 4','Стол 5']

// Bundle directly from the pinned browser checkout, independently of the APK.
// Fixed expectations below also catch scoring mistakes shared by both builds.
function loadWeb(){
  const web = path.resolve(process.env.QUIZ_TV_WEB || path.join(__dirname,'../../../.tv-web'))
  const temp = fs.mkdtempSync(path.join(os.tmpdir(),'tv-scores-'))
  const modules = ['totals','autocheck','melodyAuction','blitz','blitzState','duel','maze','mazePlayer',
    'spy','bulldog/bets','bulldog/engine']
  try{
    const outfile = path.join(temp,'reference.cjs')
    require('esbuild').buildSync({
      stdin:{contents:modules.map(m=>'exports.'+path.basename(m)+'=require("./'+m+'.ts")').join('\n'),
        resolveDir:path.join(web,'src/lib')},
      nodePaths:[path.join(web,'node_modules')], platform:'node', format:'cjs', bundle:true, outfile,
      define:{'import.meta.env':'{}','process.env.NODE_ENV':'"production"'}
    })
    return require(outfile)
  }finally{ fs.rmSync(temp,{recursive:true,force:true}) }
}

async function startEngine(page,auth,game){
  // Let an outstanding 600 ms poll from the previous renderer drain before
  // queuing any commands on a new lease.
  await page.waitForTimeout(750)
  await page.evaluate(({auth,game})=>new Promise((resolve,reject)=>{
    const worker=window.engine=new Worker('/engine.js')
    const timer=setTimeout(()=>reject(Error('TV worker timed out')),10000)
    worker.onerror=()=>reject(Error('TV worker crashed'))
    worker.onmessage=({data})=>{
      clearTimeout(timer)
      if(data==='ready')resolve(true)
      else reject(Error('TV worker could not load game'))
    }
    worker.postMessage({auth,game})
  }),{auth,game})
}

module.exports=async function scored({screen,host,devices,call,browser}){
  assert.equal(screen.hostname,'127.0.0.1')
  assert.equal(devices.length,5)
  const web=loadWeb()
  const current=await call(host,'state')
  await call(host,'leaveLive',{game:current.live,rev:current.rev})
  const history=()=>call(host,'history',{offset:0})
  const before=(await history()).count
  const code=(await call(host,'state')).joinLink.split('#join=')[1]
  for(const [j,user] of devices.entries())await call(user,'join',{code,name:names[j]})
  await call(host,'start',{rev:(await call(host,'state')).rev})
  const game=(await call(host,'state')).live
  assert.ok(game && game!==current.live)
  const page=await browser.newPage({serviceWorkers:'block'})
  const boot=()=>startEngine(page,screen.hash.slice(8),game)
  let stage='start'
  try{
    await page.route('**/*',r=>new URL(r.request().url()).origin===screen.origin?r.continue():r.abort())
    await page.goto(screen.origin+'/poster.svg')
    await boot()
    async function api(actor,path,method='GET',body,status=200){
      const res=await call(actor,'live',{game,path:'/api/'+path,method,body},'/live')
      assert.equal(res.status,status,stage+' '+method+' '+path+' returned '+res.status+', expected '+status)
      return res.body
    }
    const get=path=>api(host,path)
    const teams=await get('teams')
    assert.deepEqual(teams.map(t=>t.name).sort(),names)
    const ids=names.map(name=>teams.find(t=>t.name===name).id)
    assert.equal(new Set(ids).size,5)
    const pack=await get('pack/tv-matrix?role=host')
    assert.equal(pack.rounds.length,18)
    assert.equal(new Set(pack.rounds.map(r=>r.mechanic)).size,18)
    await api(devices[0],'export','GET',undefined,403)
    await api(devices[1],'pack/tv-matrix?role=host','GET',undefined,403)
    const scores=[]
    const wagers={}
    let deferred
    const index=id=>{
      const j=ids.indexOf(id)
      assert.ok(j>=0,'Unknown active team')
      return j
    }
    let rev=(await get('session')).state_rev
    async function patch(fields,status=200){
      const result=await api(host,'session?ifStateRev='+rev,'PATCH',fields,status)
      if(status===200){
        assert.ok(Number.isInteger(result.state_rev))
        rev=result.state_rev
      }
    }
    for(const [i,r] of pack.rounds.entries()){
      stage=r.mechanic
      const scope={game,round:i}
      const session=(m={},extra={})=>patch({melody:{...m,wagers},...extra})
      const row=(j,question_ref,answer_text,extra={})=>({team_id:ids[j],game_id:game,round_number:i,
        question_ref,answer_text,...extra})
      const submit=(j,rows,status=200)=>api(devices[j],'answers','POST',rows,status)
      const send=(j,key,text,extra,status)=>submit(j,[row(j,key,text,extra)],status)
      const rows=()=>get('answers?round='+i)
      const mark=records=>api(host,'answers','POST',records)
      const all=fn=>Promise.all(ids.map((id,j)=>fn(j,id)))
      const tally=()=>ids.map(()=>0)
      const ctx={web,scope,ids,index,i,r,session,row,submit,send,rows,mark,all,tally,api,host,devices,wagers,patch}
      await session({},{phase:'question',round_number:i,question_index:0,reveal:false,timer_started_at:iso()})
      let expected
      switch(stage){
        case 'standard':
          await send(0,ref(r.questions[0]),'Б')
          await page.evaluate(()=>window.engine.terminate())
          await boot()
          {
            const restored=await get('session')
            assert.ok(restored.paused_at)
            assert.equal(restored.game_id,game)
            assert.equal((await rows())[0].answer_text,'Б')
            await api(host,'session?ifStateRev='+rev,'PATCH',{phase:'finale'},412)
            rev=restored.state_rev
            await patch({paused_at:null})
          }
          // Intentional fallthrough: change the pre-restart answer.
        case 'test_stop': case 'rebus': case 'stakes_unique': case 'stakes_free':
        case 'thematic_x2': case 'crossword': case 'sprint': case 'anagram':
          expected=await ordinary(ctx)
          break
        case 'jeopardy': expected=await jeopardy(ctx); break
        case 'four_pics': expected=await attempts(ctx); break
        case 'melody': expected=await melody(ctx); break
        case 'race': expected=await race(ctx); break
        case 'blitz': expected=await blitz(ctx); break
        case 'melody_duel': expected=await duel(ctx); break
        case 'wager':
          deferred={i,points:await wager(ctx)}
          expected=tally() // secret stakes are materialized only at the finale
          break
        case 'spy': expected=await spy(ctx); break
        case 'maze': expected=await maze(ctx); break
        default: throw Error('Round has no scored rehearsal: '+stage)
      }
      await session({},{phase:'round_intro',timer_started_at:null})
      const saved=await rows()
      assert.equal(new Set(saved.map(a=>a.team_id)).size,5,stage+' missing a team')
      const first=saved.find(a=>!/^q-(paper-|adjust-|blitz-|maze-res-)/.test(a.question_ref))
      await send(index(first.team_id),first.question_ref,'Поздно',{},410)
      assert.deepEqual(await rows(),saved)
      scores.push(expected)
      const currentAnswers=await get('answers')
      const per=web.totals.computeRoundScores(pack,teams,currentAnswers)
      for(const [j,id] of ids.entries())assert.deepEqual(per.get(id).slice(0,i+1),scores.map(s=>s[j]),stage+' '+names[j])
      console.log('TV scored',stage,saved.length,'rows, web points',expected.join('/'))
    }
    stage='finale'
    assert.ok(deferred)
    scores[deferred.i]=deferred.points
    await patch({phase:'finale'})
    const exported=await get('export')
    const {answers}=exported
    assert.deepEqual(answers,await get('answers'))
    assert.equal(exported.session.game_id,game)
    assert.equal(exported.session.phase,'finale')
    assert.equal(exported.blitz.length,1)
    assert.equal(exported.blitz[0].state.finished,true)
    assert.deepEqual(exported.teams,teams)
    assert.ok(answers.every(a=>a.game_id===game && ids.includes(a.team_id)))
    assert.equal(new Set(answers.map(a=>a.team_id+'|'+a.question_ref)).size,answers.length)
    for(const [j,device] of devices.entries()){
      const own=await api(device,'answers')
      assert.ok(own.length>0 && own.every(a=>a.team_id===ids[j]))
    }
    const per=web.totals.computeRoundScores(pack,teams,answers)
    const totals=web.totals.computeTotals(pack,teams,answers)
    for(const [j,id] of ids.entries()){
      const points=scores.map(s=>s[j])
      assert.deepEqual(per.get(id),points)
      assert.equal(totals.get(id),points.reduce((a,b)=>a+b,0))
    }
    await patch({phase:'finale'})
    assert.deepEqual((await get('export')).answers,answers)
    const end=await call(host,'state')
    await call(host,'leaveLive',{game,rev:end.rev,expected:rev})
    const after=await history()
    assert.equal(after.count,before+1)
    const receipt=after.games.find(h=>h.pack==='tv-matrix')
    assert.equal(receipt.schema,2)
    assert.equal(receipt.count,18)
    assert.deepEqual(receipt.teams.map(t=>t.name).sort(),names)
    for(const t of receipt.teams){
      const id=ids[names.indexOf(t.name)]
      assert.deepEqual(t.points,per.get(id))
      assert.equal(t.score,totals.get(id))
    }
    console.log('TV scores verified against pinned web and Android archive: 90 round scores,',
      answers.length,'exported rows, 5 totals',ids.map(id=>totals.get(id)).join('/'))
  }catch(error){
    throw Error('TV scored '+stage+' '+error.message+' '+String(error.stack).split('\n').filter(l=>l.includes('scored.cjs')).slice(0,3).join(' '))
  }finally{
    await page.close()
  }
}

// Input masks specify the intended correctness of each team's submission.
// The expected point vectors are independent of autocheck and computeTotals.
const sheets={
  standard:      [['10101'],[1,0,1,0,1]],
  test_stop:     [['10111','11011','11101'],[3,0,1,2,3]],
  rebus:         [['01101'],[0,1,1,0,1]],
  stakes_unique: [['10101'],[1,-1,3,-4,6],[0,1,2,4,5]],
  stakes_free:   [['10101'],[1,-2,3,0,3],[0,2,2,0,2]],
  thematic_x2:   [['11100','10101'],[2,1,2,0,0]],
  crossword:     [['10011','01011'],[1,1,0,2,2]],
  sprint:        [['10011'],[7,0,0,7,7]],
  anagram:       [['11001'],[1,1,0,0,1]]
}

async function ordinary({web,r,session,rows,mark,row,all,send,api,host,devices,index,i}){
  const [masks,points,stakes]=sheets[r.mechanic]
  assert.equal(masks.length,r.questions.length)
  const old=await rows()
  for(const [k,q] of r.questions.entries()){
    if(k)await session({},{question_index:k})
    const correct=q.answer.correct_choice ?? q.answer.correct ?? q.answer.phrase ?? q.answer.word
    const wrong=q.answer.mode==='choice'?'Б':'Город'
    assert.ok(correct)
    if(stakes)await send(0,ref(q),correct,{stake:67},410)
    await all(j=>send(j,ref(q),masks[k][j]==='1'?correct:wrong,stakes?{stake:stakes[j]}:{}))
    const saved=(await rows()).filter(a=>a.question_ref===ref(q))
    assert.equal(saved.length,5)
    assert.ok(saved.every(a=>a.is_correct==null && Number.isFinite(Date.parse(a.accepted_at))))
    const first=saved.find(a=>index(a.team_id)===0)
    await send(0,ref(q),first.answer_text,stakes?{stake:stakes[0]}:{})
    assert.deepEqual((await rows()).find(a=>a.id===first.id),first)
    if(r.mechanic==='standard'){
      assert.notEqual(first.accepted_at,old[0].accepted_at)
      const stale=await api(host,'answers/'+first.id+'?expectedAcceptedAt='+encodeURIComponent(old[0].accepted_at),
        'PATCH',{is_correct:false})
      assert.equal(stale.is_correct,null)
      await api(devices[0],'answers/'+first.id,'PATCH',{is_correct:true},403)
      await send(0,ref(q),correct,{is_correct:true},410)
    }
    await mark(saved.map(a=>{
      const j=index(a.team_id)
      const ok=web.autocheck.autocheck(q.answer,a.answer_text)
      assert.equal(ok,masks[k][j]==='1')
      if(stakes)assert.equal(a.stake,stakes[j])
      return row(j,ref(q),a.answer_text,{is_correct:ok})
    }))
  }
  if(r.mechanic==='sprint' || r.mechanic==='anagram'){
    await session({},{timer_started_at:iso(-200000)})
    await send(0,ref(r.questions[0]),'Поздно',{},410)
  }
  if(r.mechanic==='standard'){
    const key='q-adjust-'+i
    await send(0,key,'Счёт',{stake:1},410)
    const adjust=n=>mark([row(0,key,'Поправка',{stake:n})])
    await adjust(0.5)
    await adjust(0.5)
    const saved=await rows()
    assert.equal(saved.filter(a=>a.question_ref===key).length,1)
    const t={id:saved.find(a=>a.question_ref===key).team_id}
    assert.equal(web.totals.computeTotals({rounds:[r]},[t],saved).get(t.id),1.5)
    await adjust(0)
  }
  return points
}

async function jeopardy({session,send,i,rows,mark,all}){
  const key='q-t'+i+'-0', jp={tile:0,answer:false,replay:1}
  await session({jp})
  await all(j=>send(j,key,j<3?'Шум':'Тишина'))
  await session({jp:{...jp,answer:true}})
  await send(0,key,'Тишина',{},410)
  await mark((await rows()).map(a=>({...a,is_correct:a.answer_text==='Шум'})))
  return [1,1,1,0,0]
}

async function attempts({web,r,session,rows,mark,send}){
  const q=r.questions[0], key=ref(q)
  const phase=n=>session({rv:{qid:q.id,phase:n,phaseSec:120,startedAt:iso()}})
  await phase(1)
  await send(0,key,'ОПЕРА',{stake:1})
  await send(0,key,'СЦЕНА',{stake:1})
  await phase(2)
  await send(0,key,'ОПЕРА',{stake:2},410)
  await send(1,key,'СЦЕНА',{stake:1}) // in flight from phase 1
  await send(4,key,'СЦЕНА',{stake:2})
  await phase(3)
  await send(2,key,'СЦЕНА',{stake:3})
  await send(3,key,'ОПЕРА',{stake:3})
  const saved=await rows()
  assert.equal(saved.length,5)
  assert.deepEqual(saved.map(a=>a.stake).sort(),[1,2,2,3,3])
  await mark(saved.map(a=>({...a,is_correct:web.autocheck.autocheck(q.answer,a.answer_text)})))
  return [2,1,0.5,0,1]
}

async function melody({web,session,scope,rows,mark,send,all,ids}){
  const key='q-mel-0-0', seconds=[2,4,6,8,10]
  const lot={key:'0-0',stage:'bidding',bidOpensAt:iso(-1000),deadline:deadline()}
  await session(lot)
  await all(j=>send(j,key+'-bid',String(seconds[j])))
  const result=web.melodyAuction.applyAuction(lot,{...scope,bids:await rows(),teamIds:ids,topN:0,voidTies:false},'close')
  assert.deepEqual(result.order.slice(0,2),ids.slice(0,2))
  const turn=n=>({...result,stage:'answering',turn:n,deadline:deadline()})
  await session(turn(0))
  await send(1,key,'Шум',{},410)
  await send(0,key,'Тишина')
  const second=turn(1)
  await session(second)
  await send(1,key,'Шум')
  await session({...second,deadline:iso(-5000)})
  await send(1,key,'Тишина',{},410)
  const stake=web.melodyAuction.melodyStakeOnMark({...scope,ref:key,teamId:ids[1],bidSeconds:4,melody:second})
  assert.equal(stake,0.5)
  const replies=(await rows()).filter(a=>a.question_ref===key)
  assert.equal(replies.length,2)
  await mark(replies.map(a=>({...a,is_correct:a.answer_text==='Шум',stake:a.answer_text==='Шум'?stake:0})))
  return [0,0.5,0,0,0]
}

async function race({web,scope,session,rows,send,mark,all,i}){
  const key='q-race-'+i, dogs=[1,3,3,2,3], seed=12345
  await session({race:{...scope,stage:'betting'}})
  await all(j=>send(j,key,String(dogs[j])))
  const bets=await rows()
  assert.deepEqual(web.bets.countsByDog(bets),[1,1,3,0,0])
  await session({race:{...scope,stage:'running',seed}})
  await send(0,key,'4',{},410)
  const {places}=web.engine.raceFor(seed,60)
  assert.deepEqual([...places].sort(),[0,1,2,3,4])
  await session({race:{...scope,stage:'podium',seed,places}})
  await mark(web.bets.gradingRows(bets,places))
  assert.deepEqual(web.bets.gradingRows(await rows(),places),[])
  return dogs.map(d=>[5,4,3,2,1][places.indexOf(d-1)])
}

async function blitz({web,ids,api,host,r,i,send,mark,row,index}){
  const b=web.blitzState
  let state=b.initBlitz(ids,120)
  const put=()=>api(host,'blitz?round='+i,'PUT',state)
  for(const [k,q] of r.questions.entries()){
    const at=Date.now()
    state=b.showQuestion(state,q.id,at)
    const j=index(b.currentTeam(state))
    assert.equal(j,k%5)
    await put()
    await send((j+1)%5,ref(q),'Рим',{},410)
    const skip=k===4
    await send(j,ref(q),skip?b.SKIP_MARK:'Рим')
    // Equal elapsed times make the tie for first place reproducible.
    state=skip?b.skip(state,at+500):b.answerCorrect(state,at+500)
  }
  state=b.finishNoQuestions(state)
  await put()
  const results=web.blitz.blitzResults(b.toResults(state))
  await mark(results.map(t=>row(index(t.teamId),'q-blitz-'+i,String(t.points),{stake:t.score})))
  return [10,10,10,10,7]
}

async function duel({web,scope,session,r,i,ids,index,tally,send,rows,mark,row}){
  const u=web.duel, points=tally()
  const cfg=u.duelSettingsOf(r.settings)
  assert.equal(cfg.bidMode,'phones')
  let d=u.newDuel(scope,ids,Object.fromEntries(ids.map(id=>[id,0])),1,seed)
  const show=()=>session({duel:d})
  for(let n=0;n<3;n++){
    d=u.duelNext(d,seed,r.questions.length)
    if(d.stage==='done')break
    await show()
    d=u.duelOpenBids(d)
    const bid=u.duelBidRef(i,d.track)
    for(let b=0;b<3 && d.stage==='bidding';b++){
      await show()
      const j=index(u.duelTurnTeam(d))
      if(!b)await send((j+1)%5,bid,'5',{},410)
      await send(j,bid,b?u.DUEL_PASS_TEXT:'5')
      d=u.duelFoldBids(d,await rows(),i,cfg.maxBidSec)
    }
    assert.equal(d.stage,'listen')
    const key=u.duelRowRef(i,d.track)
    for(let turn=0;turn<2;turn++){
      await show()
      d=u.duelStartAnswer(d,deadline())
      await show()
      const team=u.duelActiveTeam(d), j=index(team)
      const ok=n===0 || turn===1
      await send(j,key,ok?'Рим':'Париж')
      await send(j,key,'Изменено',{},410)
      const reply=(await rows()).find(a=>a.question_ref===key && a.team_id===team)
      assert.equal(reply.answer_text==='Рим',ok)
      d=u.duelVerdict(d,ok,team)
      if(ok){
        points[j]+=turn===0?2:1
        break
      }
    }
    assert.equal(d.stage,'result')
    await show()
  }
  assert.equal(d.stage,'done')
  assert.equal(d.done.length,2)
  await show()
  const grades=u.duelAnswerRows(d,i)
  await mark(grades.map(a=>row(index(a.team),a.question_ref,undefined,{is_correct:a.is_correct,stake:a.stake})))
  assert.deepEqual(points,ids.map(id=>d.pts[id]))
  return points
}

async function wager({scope,r,ids,session,i,wagers,patch,api,host,devices,all,mark,row,rows}){
  const topics=r.questions.map(q=>q.id), qid=topics[9]
  const d=wagers[i]={...scope,order:ids,topics,removed:[],rev:1,deadline:0,phase:'choose'}
  const advance=async (phase,extra={})=>{
    Object.assign(d,{phase,rev:d.rev+1},extra)
    await session()
  }
  const action=(actor,op,extra={},status=200)=>api(actor,'topic','POST',{...scope,rev:d.rev,op,...extra},status)
  const player=(j,op,extra,status)=>action(devices[j],op,{team:ids[j],...extra},status)
  await session()
  for(const id of topics.slice(0,9)){
    d.removed.push(id)
    await advance('choose')
  }
  await action(host,'prepare',{caps:Object.fromEntries(ids.map(id=>[id,50]))})
  await advance('bid')
  await player(0,'bid',{value:51},409)
  await patch({melody:{wagers:{[i]:{...d,phase:'read'}}}},409)
  await all(j=>player(j,'bid',{value:5*(j+1)}))
  assert.equal((await action(host,'status')).ready.length,5)
  await advance('read')
  const readRev=d.rev
  const texts=['Рим','Париж','Рим','Париж','Рим']
  await player(0,'answer',{qid,text:texts[0]})
  await advance('answer',{readRev,deadline:Date.now()+90000})
  await player(1,'answer',{qid,text:texts[1],rev:readRev,sourcePhase:'read'})
  await player(2,'answer',{qid:topics[0],text:'Ошибка'},409)
  for(const j of [2,3,4])await player(j,'answer',{qid,text:texts[j]})
  assert.equal((await rows()).length,0)
  assert.equal((await action(host,'status')).sent.length,5)
  await advance('checking',{deadline:0})
  await player(1,'answer',{qid,text:'Поздно'},409)
  await action(devices[0],'review',{},403)
  await patch({phase:'finale'},409)
  const {sheet}=await action(host,'review')
  assert.deepEqual(ids.map(id=>sheet[id]),texts)
  await mark(ids.map((id,j)=>row(j,'q-'+qid,sheet[id],{is_correct:sheet[id]==='Рим'})))
  await advance('closed')
  assert.equal((await rows()).some(a=>a.question_ref==='q-paper-wager-'+i),false)
  return [0.5,-1,1.5,-2,2.5]
}

async function spy({web,scope,session,r,i,ids,rows,row,submit,all,send,mark}){
  const s=web.spy, q=r.questions[0]
  const spy={...s.spyState({round_number:i,game_id:scope.game},r),phase:'talk',deadline:Date.now()+90000}
  await session({spy})
  const prefix=s.votePrefix(q)
  await all(j=>submit(j,s.slots.map(k=>row(j,prefix+k+'-abc-1',k<j?'Да':'Нет'))))
  assert.equal((await rows()).length,50)
  // Reordered delivery: a lower sequence must not overwrite the latest vote.
  await send(0,prefix+'0-abc-3','Нет')
  await send(0,prefix+'0-abc-2','Да')
  spy.sheet=s.spySheet(spy,q,await rows(),ids)
  spy.phase='review'
  await session({spy})
  await send(0,prefix+'0-abc-4','Да',{},410)
  await mark(ids.map((id,j)=>row(j,s.spyResult(q.id),'Шпион',{stake:s.spyScore(q,spy,id)})))
  return [10,9,8,7,6]
}

async function maze({web,scope,session,r,i,ids,index,tally,send,rows,mark}){
  const m=web.maze, points=tally()
  const cfg=m.mazeSettingsOf(r.settings)
  assert.equal(cfg.chooseMode,'phones')
  const tracks=r.questions.length
  let d=m.newMaze(scope,ids,Object.fromEntries(ids.map(id=>[id,0])),seed)
  const show=()=>session({maze:d})
  for(let n=0;n<10;n++){
    d=m.mazeOpenTurn(d,tracks)
    assert.equal(d.stage,'choose')
    await show()
    const {team,turn}=d.cur, j=index(team)
    const door=web.mazePlayer.mazePhoneDoors(d,team).find(x=>!x.closed)
    const choice=m.mazeDoorRef(i,turn)
    await send((j+1)%5,choice,String(door.digit),{},410)
    await send(j,choice,String(door.digit))
    d=m.mazeFoldDoor(d,await rows(),i,tracks,seed,iso())
    await show()
    d=m.mazeStartListen(d,0,5)
    await show()
    d=m.mazeListenDone(d,deadline())
    await show()
    const key=m.mazeMoveRef(i,turn)
    const ok=n%3!==1
    await send(j,key,ok?'Рим':'Париж')
    const reply=(await rows()).find(a=>a.question_ref===key && a.team_id===team)
    assert.equal(reply.answer_text==='Рим',ok)
    d=m.mazeVerdict(d,team,ok,'host',iso(),cfg)
    if(ok)points[j]++
    await show()
  }
  d=m.mazeEnd(d)
  await show()
  assert.equal(d.moves.length,10)
  await mark(m.mazeResultRows(d,i,scope.game,cfg,iso()))
  return points
}
