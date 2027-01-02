import './compat.js'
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
const call = async (data:Record<string, unknown>) => {
  const res=await original('/api',{method:'POST',headers,body:JSON.stringify(data),signal:window.AbortSignal.timeout(6000)})
  const value=await res.json()
  if(!res.ok){
    if(res.status===409 && data.action==='state' && !display)home()
    throw Error(value.error)
  }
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
  draw(gate.querySelector('canvas')!,view.qr)
}
function draw(canvas:HTMLCanvasElement,grid:string[]){
  const ctx=canvas.getContext('2d')!
  canvas.width=canvas.height=grid.length
  for(let y=0;y<grid.length;y++)for(let x=0;x<grid.length;x++){
    ctx.fillStyle=grid[y][x]==='1'?'black':'white'
    ctx.fillRect(x,y,1,1)
  }
}
function connect(ready?: () => void){
  worker?.terminate()
  worker = new Worker('/engine.js')
  let pending=false
  const retry=(reason:string)=>{
    if(pending)return
    pending=true
    console.warn('TV: worker reconnect',reason)
    status.textContent='Восстанавливаем игру…'
    setTimeout(()=>connect(ready),2000)
  }
  worker.onmessage = ({data})=>{
    if(data?.lost)retry(data.reason)
    else if(data==='ready'){
      status.textContent=''
      ready?.()
      ready=undefined
    }
  }
  worker.onerror = event=>retry('script '+event.lineno+':'+event.colno)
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
  if(init.role==='screen'){
    pairing(init)
    // Let the worker open its connection before the first React effects.
    await new Promise<void>(resolve=>{
      const timeout=setTimeout(resolve,8000)
      connect(()=>{ clearTimeout(timeout); resolve() })
    })
  }
  if(init.role==='player'){
    if(JSON.parse(localStorage.getItem('qp-team')||'null')?.id!==init.team.id){
      localStorage.removeItem('qp-answer-queue')
      sessionStorage.removeItem('qp-answer-queue')
    }
    localStorage.setItem('qp-team',JSON.stringify(init.team))
    localStorage.setItem('qp-ticket-'+id+'-'+init.team.id,init.team.id)
  }
  // TV WebView shares its HTTP/1 connection pool with the worker.
  // Every /live response needs a second connection for /engine. Keep
  // capacity for it even during the first React mount and recovery.
  const waiting: Array<() => void> = []
  let active=0
  async function throughEngine(req: object, signal: AbortSignal) {
    if (init.role==='screen') {
      if(active>=2)await new Promise<void>(resolve=>waiting.push(resolve))
      else active++
    }
    try {
      if(signal.aborted)throw new DOMException('Aborted','AbortError')
      const res=await original('/live',{method:'POST',headers,body:JSON.stringify(req),signal})
      if(!res.ok)throw Error((await res.json()).error)
      const r=await res.json()
      return new Response(r.status===204? null : JSON.stringify(r.body),{status:r.status,headers:r.headers})
    } finally {
      if(init.role==='screen'){
        const resume=waiting.shift()
        if(resume)resume()
        else active--
      }
    }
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
    return throughEngine(req,config.signal??window.AbortSignal.timeout(9000))
  }
  const menu=document.getElementById('tv-menu')!
  let refresh: ((host:Record<string,unknown>)=>void)|undefined
  window.tvLibraryMenu=async()=>{
    const node=(key:string)=>document.getElementById(key)!
    const picker=node('captain') as HTMLSelectElement, code=menu.querySelector('canvas')!
    const who=node('who'), move=node('move'), presenter=node('presenter')
    const hide=()=>{menu.hidden=true; refresh=undefined; code.hidden=true; who.textContent=''}
    let host
    try { host=await call({action:'state'}) }
    catch(e){status.textContent=e.message;return}
    if(host.role!=='host'||host.live!==id)return home()
    let busy=false, roster=''
    const render=value=>{
      if(value.rev<host.rev || busy || value.live!==id)return
      host=value
      const waiting:string[]=host.awaitingPhones || []
      const key=JSON.stringify([host.names,waiting])
      if(key!==roster){
        const previous=picker.value
        picker.replaceChildren(new Option('Выбери команду',''),...host.names.map((n:string)=>
          new Option(waiting.includes(n)?n+' · ждёт QR':n,n)))
        picker.value=waiting.includes(previous)?previous:waiting[0]||''
        roster=key
      }
      code.hidden=!host.qr
      if(host.qr)draw(code,host.qr)
      who.textContent=host.privatePair?'Покажи код новому ведущему':host.moving?host.moving+' · '+host.expires+' с':
        waiting.length?'Ждут подключения · '+waiting.length+'. Покажи каждой команде свой QR.':''
      picker.hidden=!!host.qr
      move.hidden=!!host.privatePair
      move.textContent=host.moving?'Скрыть код':'Сменить телефон'
      presenter.hidden=!!host.moving
      presenter.textContent=host.privatePair?'Скрыть код':'Сменить ведущего'
    }
    const change=async(action:string)=>{
      if(busy)return false
      busy=true
      try {
        const response=await call({action,rev:host.rev,game:id,name:picker.value})
        busy=false
        render(response)
        return true
      }catch(e){window.alert(e.message);return false}
      finally{busy=false}
    }
    refresh=render;render(host);menu.hidden=false
    move.onclick=()=>{
      if(host.moving)void change('cancelTransfer')
      else if(picker.value)void change('transfer')
      else picker.focus()
    }
    presenter.onclick=()=>void change(host.privatePair?'cancelPair':'reconnect')
    node('keep').onclick=async()=>{
      if(busy)return
      if(host.qr && !await change(host.privatePair?'cancelPair':'cancelTransfer'))return
      hide()
    }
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
  if(init.role==='host'&&init.awaitingPhones?.length)void window.tvLibraryMenu()
  let pending=false
  async function refreshState(){
    if(pending)return
    pending=true
    try {
      const current=await call({action:'state'})
      if(current.live!==id)return home()
      refresh?.(current)
      if(display)pairing(current)
      if(!display)status.textContent=current.storageProblem?'Не удалось сохранить игру. Проверь место на ТВ.':''
    } catch { status.textContent='Проверяем подключение к ТВ…' }
    finally {pending=false}
  }
  setInterval(refreshState,2000)
  window.addEventListener('online',refreshState)
  window.addEventListener('pageshow',refreshState)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refreshState()})
}
start().catch(e=>{console.warn('TV: startup',e.name);status.textContent=e.message;setTimeout(home,2500)})
