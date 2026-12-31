// Android owns device pairing and storage. Use the same entry points as the website
// from this point on, including their transport clocks and room/answer hooks.
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { HostScreen } from 'web/pages/HostScreen.tsx'
import { AdminPage } from 'web/pages/AdminPage.tsx'
import { PlayerPage } from 'web/pages/PlayerPage.tsx'
import { startServerClock } from 'web/lib/serverClock.ts'
import 'web/styles/global.css'
import './live.css'
import art from 'tv:art'

const original = window.fetch.bind(window)
const display = sessionStorage.getItem('tv-display')
const auth = display || JSON.parse(sessionStorage.getItem('quiz-tv') || localStorage.getItem('quiz-tv') || '{}').id
const id = location.hash.replace(/^#\/?/,'')
const headers = {'Content-Type':'application/json','X-Quiz':auth}
if(!window.structuredClone) window.structuredClone = value=>value===undefined?undefined:JSON.parse(JSON.stringify(value))
if(!Object.hasOwn) Object.hasOwn = (o,k) => Object.prototype.hasOwnProperty.call(o,k)
const call = async (data:Record<string, unknown>) => {
  const res=await original('/api',{method:'POST',headers,body:JSON.stringify(data)})
  const value=await res.json()
  if(!res.ok) throw Error(value.error)
  return value
}
const home = () => location.replace('/')
const status = document.getElementById('status')!
let worker: Worker | undefined
const screen = document.getElementById('root')!
const gate = document.getElementById('tv-pair')!
function pairing(view:{pairing?: boolean; qr?: string[]}){
  gate.hidden=!view.pairing
  if(gate.hidden||!view.qr)return
  const grid = view.qr, canvas = gate.querySelector('canvas')!, ctx=canvas.getContext('2d')!
  canvas.width=canvas.height=grid.length
  for(let y=0;y<grid.length;y++)for(let x=0;x<grid.length;x++){
    ctx.fillStyle=grid[y][x]==='1'?'black':'white'
    ctx.fillRect(x,y,1,1)
  }
}
function connect(){
  worker?.terminate()
  worker = new Worker('/engine.js')
  const retry=()=>{ status.textContent='Восстанавливаем игру…';setTimeout(connect,2000) }
  worker.onmessage = ({data})=>{ if(data==='lost')retry();else status.textContent='' }
  worker.onerror = retry
  worker.postMessage({auth,game:id})
}
window.tvOk=async()=>{
  if(!display)return
  try { pairing(await call({action:gate.hidden?'reconnect':'cancelPair'})) }
  catch(e){status.textContent=e.message}
}
window.tvBrowse=()=>{}
window.tvRendered=true
async function start(){
  const init=await call({action:'state'})
  if(!init.live||init.live!==id)return home()
  if(init.role==='screen')connect()
  if(init.role==='player'){
    if(JSON.parse(localStorage.getItem('qp-team')||'null')?.id!==init.team.id)localStorage.removeItem('qp-queue')
    localStorage.setItem('qp-team',JSON.stringify(init.team))
    localStorage.setItem('qp-ticket-'+id+'-'+init.team.id,init.team.id)
  }
  window.fetch = async (input, config={})=>{
    const url=new URL(typeof input==='string'? input : input.url||input,location.href)
    const path=url.pathname
    if(url.origin!==location.origin)throw Error('Для этой игры нужны файлы на ТВ')
    const asset=path.replace(/^\/(quiz-party\/)?/,'')
    if(Object.hasOwn(art,asset))return new Response(JSON.stringify(art[asset]),{headers:{'Content-Type':'application/json'}})
    if(!path.startsWith('/api/')||path.startsWith('/api/media/'))return original(input,config)
    const req={game:id,path:path+url.search,method:config.method||'GET',body:config.body?JSON.parse(config.body):null}
    if(init.role==='host' && path==='/api/session' && req.method==='PATCH' && req.body?.phase==='lobby' &&
        req.body.pack_id===null && req.body.game_id && req.body.game_id!==id){
      const host=await call({action:'state'})
      const expected=url.searchParams.get('ifStateRev')
      await call({action:'leaveLive',rev:host.rev,game:id,expected:expected==null?undefined:Number(expected)})
      home()
      return new Response('{"ok":true}',{status:200})
    }
    const res=await original('/live',{method:'POST',headers,body:JSON.stringify(req),signal:config.signal})
    if(!res.ok)throw Error((await res.json()).error)
    const r=await res.json()
    return new Response(r.status===204? null : JSON.stringify(r.body),{status:r.status,headers:r.headers})
  }
  window.tvLibraryMenu=async()=>{
    const host=await call({action:'state'})
    const menu=document.getElementById('tv-menu')!
    menu.hidden=false
    const hide=()=>{menu.hidden=true}
    menu.querySelector('#keep').onclick=hide
    menu.querySelector('#save').onclick=async()=>{
      const res=await fetch('/api/export')
      if(!res.ok){status.textContent='Не удалось сохранить результаты';return}
      const url=URL.createObjectURL(await res.blob()), a=document.createElement('a')
      a.href=url; a.download='quiz-'+id+'.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),20000)
    }
    menu.querySelector('#leave').onclick=async()=>{
      if(!confirm('Вернуться к пакетам и завершить игру? Сначала сохрани результаты. Командам потребуется войти заново.'))return
      try { await call({action:'leaveLive',rev:host.rev,game:id});home() }
      catch(e){hide();status.textContent=e.message}
    }
  }
  startServerClock()
  createRoot(screen).render(<HashRouter>{init.role==='screen'?<HostScreen/>:init.role==='host'?<AdminPage/>:<PlayerPage/>}</HashRouter>)
  status.textContent=''
  let pending=false
  setInterval(async()=>{
    if(pending)return
    pending=true
    try {
      const current=await call({action:'state'})
      if(current.live!==id)return home()
      if(display)pairing(current)
      if(!display)status.textContent=''
    } catch { status.textContent='Проверяем подключение к ТВ…' }
    finally {pending=false}
  },2000)
}
start().catch(e=>{status.textContent=e.message;setTimeout(home,2500)})
