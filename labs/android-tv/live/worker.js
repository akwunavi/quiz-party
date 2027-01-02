import './compat.js'
/* global self, location, fetch, URL */
// Runs in the TV WebView only. One serialized request in flight. A client gets
// a success only after the Android store has committed the new snapshot.
import { countsByDog, raceOf, raceRef } from 'web/lib/bulldog/bets.ts'
import { phoneView } from './phoneView.js'
import { canSubmit } from './guard.js'
import { slideForRound } from 'web/lib/slides.ts'
import { computeRoundScores, computeTotals } from 'web/lib/totals.ts'
import { defaultState, createApiHandler, pausePatch } from 'tv:server'
let auth, lease, game, st, dirty, api
async function exchange(body) {
  const r = await fetch('/engine',{method:'POST',signal:self.AbortSignal.timeout(10000),headers:{'Content-Type':'application/json','X-Quiz':auth},
    body:JSON.stringify({...body,lease,game})})
  if (!r.ok) throw Error('TV '+r.status)
  return r.json()
}
function restore(init) {
  const {live,pack,teams} = init
  lease=init.lease
  st=live.data ? JSON.parse(live.data) : defaultState()
  st.packs = { [pack.id]:pack }
  dirty=false
  if(!live.data) {
    st.gameId=game
    st.armed=true
    // The Android lobby has already started the game. Match startGame on
    // the web, including a briefing at a nonzero index. After an intro the
    // shared HostScreen calls introDone, which selects the same slide.
    const intro=!!pack.settings?.show_intro
    const slide=intro ? null : slideForRound(pack.settings?.info_slides,0)
    st.session={...st.session,pack_id:pack.id,game_id:game,state_rev:1,
      phase:intro ? 'intro' : slide==null ? 'round_intro' : 'info',question_index:slide??0}
    st.teams=teams.map(t=>({...t,game_id:game}))
    st.devices=Object.fromEntries(st.teams.map(t=>[t.id,t.id]))
    st.rev=1
    dirty=true
  } else if (st.session.paused_at===null && !['lobby','finale','round_intro','scoreboard'].includes(st.session.phase)) {
    const at=Math.min(Date.now(),Math.max(live.savedAt,live.recoveredAt||Date.now()))
    Object.assign(st.session,pausePatch(st.session,at),{state_rev:st.session.state_rev+1})
    st.rev++
    dirty=true
  }
  api=createApiHandler({state:()=>st,mutate:(_type,_data,run)=>{ run(); st.rev++;dirty=true }},'tv')
}
function snapshot() {
  if(!dirty) return undefined
  const data={...st}
  delete data.packs
  if(st.session.phase==='finale'){
    const pack=st.packs[st.session.pack_id]
    const per=computeRoundScores(pack,st.teams,st.answers), totals=computeTotals(pack,st.teams,st.answers)
    data.result={ended:st.result?.ended||Date.now(),count:pack.rounds.length,
      teams:st.teams.map(t=>({name:t.name,score:totals.get(t.id),points:per.get(t.id)})),
      counted:pack.rounds.map(r=>!r.off_scoreboard)}
    st.result=data.result
  }else delete data.result
  dirty=false
  return JSON.stringify(data)
}
const refuse=(status=403)=>({status,body:{error:'Проверь подключение команды к ТВ'}})
async function dispatch(task) {
  const {path,method,actor,body}=task
  const host=actor==='host'||actor==='screen'
  if(typeof path!=='string'||!path.startsWith('/api/')||!['GET','POST','PUT','PATCH','DELETE'].includes(method))return refuse(400)
  if(['POST','PUT','PATCH'].includes(method)&&(!body||typeof body!=='object'))return refuse(400)
  const url=new URL(path,self.location.origin), route=url.pathname, s=st.session
  if(url.origin!==location.origin || !/^\/api\/(server-now|session|topic|teams|answers|blitz|pack|export|health)(\/[^/]+)?$/.test(route)) return refuse()
  if(route.startsWith('/api/pack')&&method!=='GET')return refuse()
  if(route==='/api/teams'&&method==='POST')return refuse()
  if(route==='/api/session'&&method==='PATCH'&&
     ((body?.pack_id!==undefined&&body.pack_id!==s.pack_id)||(body?.game_id!==undefined&&body.game_id!==game)))return refuse(409)
  if(!host) {
    if(!st.teams.some(t=>t.id===actor))return refuse()
    if(method!=='GET') {
      if(route==='/api/answers'&&method==='POST') {
        if(!canSubmit(st, actor, body))return refuse(410)
        // A lost ACK can cause a retry with a new updated_at. Report the
        // previous durable receipt without changing priority or writing flash.
        if(body.every(row=>st.answers.some(a=>a.game_id===game && a.team_id===actor &&
            a.round_number===row.round_number && a.question_ref===row.question_ref &&
            a.answer_text===row.answer_text && (!Object.hasOwn(row,'stake') || (a.stake??null)===(row.stake??null)))))
          return {status:200,body:{ok:true,count:body.length}}
      } else if(route==='/api/topic'&&method==='POST') {
        if(!['mine','answer','bid','status','check'].includes(body?.op)||body.team&&body.team!==actor)return refuse()
        if(body.team)body.ticket=actor
      } else if(route==='/api/teams/'+actor && method==='PATCH'&&Object.keys(body).every(k=>k==='last_seen_at')) {
        // This is presence, not a game mutation. Avoid rewriting the flash every few seconds.
        const team=st.teams.find(t=>t.id===actor)
        team.last_seen_at=new Date().toISOString()
        return {status:200,body:team}
      } else return refuse()
    }
  }
  const res={}
  await api({method,host,body},res,url)
  if(!host&&method==='GET'&&res.status===200)res.body=phoneView(route,res.body,actor)
  if(!host && route==='/api/answers' && Array.isArray(res.body)){
    const own=res.body.filter(row=>row.team_id===actor)
    // The phone aggregates by team_id. Rebuild anonymous slots from totals
    // so equal bets count separately without leaking anyone else's identity.
    if(raceOf(s.melody,s.round_number,game).stage==='betting'){
      const ref=raceRef(s.round_number)
      const others=res.body.filter(row=>row.team_id!==actor && row.game_id===game && row.question_ref===ref)
      countsByDog(others).forEach((count,dog)=>{
        for(let i=0;i<count;i++) own.push({game_id:game,round_number:s.round_number,question_ref:ref,
          team_id:'race:'+dog+':'+i,answer_text:String(dog+1)})
      })
    }
    res.body=own
  }
  return res
}
async function run() {
  const init=await exchange({open:true})
  restore(init)
  self.postMessage("ready")
  let response={data:snapshot()}
  while(true){
    const task=await exchange(response)
    if(task.stop)return
    if(task.idle){response={}; continue}
    const result=await dispatch(task)
    response={done:task.id,result,data:snapshot()}
  }
}
self.onmessage=({data})=>{
  auth=data.auth; game=data.game
  run().catch(err=>self.postMessage({lost:true,reason:/^TV [0-9]+$/.test(err.message)?err.message:err.name}))
}
