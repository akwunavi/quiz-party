/* global self, location, fetch, URL */
// Runs in the TV WebView only. One serialized request in flight. A client gets
// a success only after the Android store has committed the new snapshot.
import { defaultState, createApiHandler, pausePatch } from 'tv:server'
if (!Object.hasOwn) Object.hasOwn = (o,k) => Object.prototype.hasOwnProperty.call(o,k)
let auth, lease, game, st, dirty, api
async function exchange(body) {
  const r = await fetch('/engine',{method:'POST',headers:{'Content-Type':'application/json','X-Quiz':auth},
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
    st.session={...st.session,pack_id:pack.id,game_id:game,phase:'round_intro',state_rev:1}
    st.teams=teams.map(t=>({...t,game_id:game}))
    st.devices=Object.fromEntries(st.teams.map(t=>[t.id,t.id]))
    st.rev=1
    dirty=true
  } else if (st.session.paused_at===null && !['lobby','finale','round_intro','scoreboard'].includes(st.session.phase)) {
    const at=Math.min(Date.now(),Math.max(live.savedAt,live.recoveredAt||live.savedAt))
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
  dirty=false
  return JSON.stringify(data)
}
const refuse=(status=403)=>({status,body:{error:'Проверь подключение команды к ТВ'}})
async function dispatch(task) {
  const {path,method,actor,body}=task
  const host=actor==='host'||actor==='screen'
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
        if(!Array.isArray(body)||body.length>100||body.some(a=>a.team_id!==actor||a.game_id!==game||
           a.round_number!==s.round_number||!['question','answer_time'].includes(s.phase)||
           typeof a.question_ref!=='string'||a.question_ref.length>300||
           Object.keys(a).some(k=>!['game_id','team_id','round_number','question_ref','answer_text','stake','created_at','updated_at','is_correct'].includes(k))))return refuse(409)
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
  if(!host && route==='/api/answers' && Array.isArray(res.body)){
    res.body=res.body.flatMap(row=>{
      if(row.team_id===actor)return [row]
      if(row.question_ref==='q-race-'+s.round_number && s.melody?.race?.stage==='betting')
        return [{game_id:game,question_ref:row.question_ref,round_number:s.round_number,answer_text:row.answer_text}]
      return []
    })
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
  run().catch(()=>self.postMessage('lost'))
}
