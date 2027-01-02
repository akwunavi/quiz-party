// Node 22.13+ · private TV library. Bind only behind the owner's HTTPS proxy.
// No service-role key, no access to active quiz sessions, no public object URLs.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { createHash, randomBytes, randomInt } = require('node:crypto')
const { pipeline } = require('node:stream/promises')
const { Transform } = require('node:stream')
const { DatabaseSync } = require('node:sqlite')
const token = () => randomBytes(32).toString('hex')
const digest = value => createHash('sha256').update(value).digest('hex')
const idPattern = /^[a-z0-9][a-z0-9_-]{0,47}$/
const hashPattern = /^[0-9a-f]{64}$/
const miB = 1048576
const mechanics = new Set('standard test_stop rebus jeopardy stakes_unique stakes_free thematic_x2 crossword sprint melody race blitz four_pics anagram melody_duel wager spy maze'.split(' '))
function check(ok,status=400,message='Проверь данные запроса') {
  if(!ok) throw Object.assign(new Error(message), {httpStatus:status})
}
async function body(req, limit=4096) {
  check(Number(req.headers['content-length'] || 0)<=limit,413)
  let n=0
  const blocks=[]
  for await (const chunk of req) {
    n+=chunk.length
    check(n<=limit,413)
    blocks.push(chunk)
  }
  let obj
  try {obj=JSON.parse(Buffer.concat(blocks).toString('utf8'))} catch {check(false)}
  check(obj && typeof obj==='object' && !Array.isArray(obj))
  return obj
}
function validate(m) {
  check(m?.format===2 && typeof m.id==='string' && idPattern.test(m.id) && m.id!=='demo' && m.game?.id===m.id)
  check(Number.isSafeInteger(m.revision) && m.revision>=1 && m.revision<=1000000)
  check(typeof m.title==='string' && m.title.trim() && m.title.length<=50)
  check(Array.isArray(m.files) && m.files.length<=1000 && Array.isArray(m.questions) && m.questions.length>0 && m.questions.length<=1000)
  check(Array.isArray(m.game.rounds) && m.game.rounds.length>0 && m.game.rounds.length<=100)
  check(m.game.settings && m.game.settings.play_mode!=='paper' && m.decor && !Array.isArray(m.decor))
  check(m.id!=='constructor' && typeof m.game.name==='string' && m.game.name.trim())
  check(['classic','theatre','ny_book','enchanted_forest'].includes(m.game.theme))
  check(Number.isInteger(m.seconds)&&m.seconds>=10&&m.seconds<=180)
  const ids=[], deps=new Set(), files=new Set(), rounds=new Set()
  let bytes=0
  for(const f of m.files){
    check(typeof f?.hash==='string' && hashPattern.test(f.hash) && !files.has(f.hash))
    check(/^(image\/(png|webp|jpeg)|audio\/(mpeg|wav|ogg|mp4)|video\/(mp4|webm))$/.test(f.mime))
    check(Number.isSafeInteger(f.bytes) && f.bytes>=1 && f.bytes<=(f.mime.startsWith('image/')?6:128)*miB)
    files.add(f.hash)
    bytes+=f.bytes
  }
  check(bytes<=1024*miB,413,'Медиа превышают 1 ГиБ')
  for(const r of m.game.rounds){
    check(mechanics.has(r?.mechanic) && Array.isArray(r.questions) && r.settings,422,'Раунд не поддерживается телевизором')
    check(typeof r.id==='string' && r.id && !rounds.has(r.id) && Array.isArray(r.title_lines))
    rounds.add(r.id)
    check(r.questions.length || ['race','melody','jeopardy'].includes(r.mechanic))
    if(r.mechanic==='race')check(m.decor['bulldog/pups/race/run.webp'],422,'Нет оформления забега')
    if(r.mechanic==='wager')check(m.decor['theatre/team-sign.webp'],422,'Нет оформления «Последней темы»')
    for(const q of r.questions){
      check(q && !q.hidden && typeof q.id==='string' && q.id && q.media && q.answer?.mode && q.service)
      ids.push(q.id)
    }
  }
  check(new Set(ids).size===ids.length && JSON.stringify(ids.length?ids:['board'])===JSON.stringify(m.questions))
  for(const [name,hash] of Object.entries(m.decor)){
    check(/^(arena|bulldog|theatre|ny-book)\/[a-zA-Z0-9_./-]{1,140}\.(png|webp|jpe?g)$/.test(name) && !name.includes('..'))
    deps.add(hash)
  }
  function visit(o,d){
    check(d<=30)
    if(typeof o==='string' && /^[a-f0-9]{64}\.[a-z0-9]+$/.test(o))deps.add(o.slice(0,64))
    if(o && typeof o==='object')for(const [k,v] of Object.entries(o)){
      check(!['__proto__','constructor','prototype'].includes(k))
      visit(v,d+1)
    }
  }
  visit(m.game,0)
  check(deps.size===files.size && [...deps].every(h=>files.has(h)),422,'Не хватает файлов квиза')
  check(Buffer.byteLength(JSON.stringify(m))<=miB,413)
  return bytes
}
function receipt(r){
  check(typeof r?.id==='string' && /^\d{13}-[0-9a-f]{24}$/.test(r.id) && r.ended===Number(r.id.slice(0,13)))
  check(typeof r.pack==='string' && idPattern.test(r.pack) && Number.isSafeInteger(r.revision) && r.revision>0)
  check([1,2].includes(r.schema) && typeof r.title==='string' && r.title.length<=50)
  check(Number.isInteger(r.count)&&r.count>0&&r.count<=100 && Array.isArray(r.teams)&&r.teams.length>=1&&r.teams.length<=5)
  if(r.schema===2)check(Array.isArray(r.counted)&&r.counted.length===r.count&&r.counted.every(c=>typeof c==='boolean'))
  const teams=[]
  for(const t of r.teams){
    check(typeof t?.name==='string'&&t.name.length<=20&&Number.isFinite(t.score))
    check(Array.isArray(t.points)&&t.points.length===r.count&&t.points.every(Number.isFinite))
    const sum=t.points.reduce((n,x,i)=>n+(r.schema===1||r.counted[i]?x:0),0)
    check(Math.abs(sum-t.score)<1e-6,422,'Сумма баллов не совпала с итогом')
    const item={name:t.name,score:t.score,points:t.points}
    if(r.schema===1){
      check(r.count<=30)
      const valid=(arr,max)=>Array.isArray(arr)&&arr.length===r.count&&arr.every(x=>Number.isInteger(x)&&x>=-1&&x<=max)
      check(valid(t.answers,3)&&valid(t.grades,1))
      check(t.points.every((x,i)=>(x===0||x===1) && (t.grades[i]<0||t.grades[i]===x) &&
        (t.answers[i]>=0||t.grades[i]<0&&x===0)))
      item.answers=t.answers
      item.grades=t.grades
    }
    teams.push(item)
  }
  return {id:r.id,schema:r.schema,pack:r.pack,title:r.title,revision:r.revision,ended:r.ended,count:r.count,
    counted:r.schema===2?r.counted:undefined,teams}
}
// Revalidate the caller in Supabase on every editor request, including commit.
function ownerVerifier(base,anon){
  const u=new URL(base)
  check(u.protocol==='https:' && !u.username && !u.password && anon)
  return async access=>{
    const headers={apikey:anon,Authorization:'Bearer '+access,'Content-Type':'application/json'}
    async function read(route,method='GET'){
      const res=await fetch(u.origin+route,{headers,method,body:method==='POST'?'{}':undefined,
        redirect:'error',signal:AbortSignal.timeout(6000)})
      check(res.ok,403,'Нужен доступ владельца')
      return res.json()
    }
    const [user,owner]=await Promise.all([read('/auth/v1/user'),read('/rest/v1/rpc/is_owner','POST')])
    check(owner===true && typeof user.id==='string' && user.id,403,'Нужен доступ владельца')
    return user.id
  }
}
function createCatalog({directory,verify,origins=[],now=Date.now}){
  fs.mkdirSync(directory,{recursive:true,mode:0o700})
  const db=new DatabaseSync(path.join(directory,'catalog.sqlite'))
  db.exec('PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;'+
    'CREATE TABLE IF NOT EXISTS devices (id TEXT PRIMARY KEY, owner TEXT, linked INTEGER, expires INTEGER);'+
    'CREATE TABLE IF NOT EXISTS quiz (owner TEXT, id TEXT, revision INTEGER, title TEXT, bytes INTEGER, manifest TEXT, PRIMARY KEY(owner,id,revision));'+
    'CREATE TABLE IF NOT EXISTS history (owner TEXT,id TEXT,ended INTEGER,data TEXT,PRIMARY KEY(owner,id))')
  const query=sql=>db.prepare(sql)
  const pending=new Map(), plans=new Map(), limits=new Map()
  const file=(owner,hash)=>path.join(directory,owner,'objects',hash)
  const checked=new Map()
  function signature(dest,info){
    const s=fs.statSync(dest,{bigint:true,throwIfNoEntry:false})
    return s?.isFile() && s.size===BigInt(info.bytes) ? [s.ino,s.ctimeNs,s.mtimeNs,s.size].join('/') : ''
  }
  function unchanged(owner,info) {
    const dest=file(owner,info.hash)
    const stamp=signature(dest,info)
    return !!stamp && checked.get(dest)===stamp
  }
  async function intact(owner,info){
    const dest=file(owner,info.hash)
    const stamp=signature(dest,info)
    if(!stamp)return false
    if(checked.get(dest)===stamp)return true
    const h=createHash('sha256')
    for await(const data of fs.createReadStream(dest))h.update(data)
    if(h.digest('hex')!==info.hash || stamp!==signature(dest,info))return false
    checked.set(dest,stamp)
    return true
  }
  const latest=(owner,id)=>query('SELECT max(revision) AS n FROM quiz WHERE owner=? AND id=?').get(owner,id).n || 0
  function commit(owner,m){
    const bytes=validate(m)
    const raw=JSON.stringify(m)
    const old=query('SELECT manifest FROM quiz WHERE owner=? AND id=? AND revision=?').get(owner,m.id,m.revision)
    if(old)check(old.manifest===raw,409,'Редакция уже занята. Обнови каталог.')
    else {
      check(m.revision>latest(owner,m.id),409,'Уже опубликована более новая редакция')
      check(m.files.every(f=>unchanged(owner,f)),409,'Сначала передай все файлы')
      query('INSERT INTO quiz VALUES(?,?,?,?,?,?)').run(owner,m.id,m.revision,m.title,bytes,raw)
    }
    return {id:m.id,revision:m.revision}
  }
  function expire(){
    for(const collection of [pending,plans,limits])
      for(const [k,row] of collection)if(row.expires<=now())collection.delete(k)
  }
  function throttle(key,max) {
    const current=limits.get(key)||{expires:now()+60000,n:0}
    check(++current.n<=max,429,'Повтори через минуту')
    limits.set(key,current)
  }
  async function handle(req,res){
    expire()
    res.setHeader('Cache-Control','private, no-store')
    res.setHeader('X-Content-Type-Options','nosniff')
    const origin=req.headers.origin
    if(origin) {
      check(origins.includes(origin),403,'Нет доступа с этого сайта')
      res.setHeader('Access-Control-Allow-Origin',origin)
      res.setHeader('Vary','Origin')
      res.setHeader('Access-Control-Allow-Methods','GET,POST,PUT,OPTIONS')
      res.setHeader('Access-Control-Allow-Headers','Content-Type,Authorization,X-Plan,apikey')
    }
    if(req.method==='OPTIONS'){res.writeHead(204);res.end();return}
    const url=new URL(req.url,'http://localhost')
    check(url.pathname.startsWith('/tv/v1/'),404)
    const route=url.pathname.slice(6), verb=req.method, action=verb+' '+route
    if(action==='POST /link'){
      throttle('link',60)
      check(pending.size<128,429)
      let code
      do {code=Array.from({length:8},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join('')}while(pending.has(code))
      const secret='tv_'+token()
      pending.set(code,{id:digest(secret),expires:now()+300000})
      return {code,secret,seconds:300}
    }
    const access=(req.headers.authorization||'').match(/^Bearer ([^\s]{1,8192})$/)?.[1]
    check(access,401,'Подключи телевизор')
    const device=access.startsWith('tv_')
    let owner
    if(device){
      const row=query('SELECT owner,expires FROM devices WHERE id=?').get(digest(access))
      check(row && row.expires>now(),401,'Подтверди подключение в редакторе')
      owner=row.owner
      if(action==='POST /disconnect'){
        query('DELETE FROM devices WHERE id=?').run(digest(access))
        return {ok:true}
      }
    }else{
      const principal=await verify(access)
      check(typeof principal==='string' && principal,403,'Нужен доступ владельца')
      owner=digest(principal)
    }
    if(action==='GET /catalog' || action==='GET /versions'){
      const versions=route==='/versions'
      check(!versions||!device,403)
      const rows=versions ? query('SELECT id,revision,title,bytes FROM quiz WHERE owner=? AND id=? ORDER BY revision DESC').all(owner,url.searchParams.get('id')||'')
        :query('SELECT id,revision,title,bytes FROM quiz WHERE owner=? AND revision=(SELECT max(b.revision) FROM quiz b WHERE b.owner=? AND b.id=quiz.id) ORDER BY title,id').all(owner,owner)
      return {items:rows.map(r=>({...r,minVersion:6})),library:owner}
    }
    const object=/^\/published\/([a-f0-9]{64})\/([a-z0-9_-]{1,48})\/([0-9]{1,7})\/(manifest\.json|[a-f0-9]{64})$/.exec(route)
    if(object && verb==='GET'){
      const [,scope,id,rev,key]=object
      check(scope===owner,403)
      const revRow=query('SELECT manifest FROM quiz WHERE owner=? AND id=? AND revision=?').get(owner,id,Number(rev))
      check(revRow,404,'Редакция недоступна')
      const m=JSON.parse(revRow.manifest)
      if(key==='manifest.json')return m
      const info=m.files.find(f=>f.hash===key)
      check(info && await intact(owner,info),404,'Файл недоступен')
      const range=req.headers.range, match=/^bytes=(\d+)-(\d*)$/.exec(range||'')
      const start=Number(match?.[1]||0), end=Number(match?.[2]||info.bytes-1)
      check((!range||match) && start<=end && end<info.bytes,416)
      if(range)res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+info.bytes)
      res.writeHead(range?206:200,{'Content-Length':end-start+1,'Content-Type':info.mime,'Accept-Ranges':'bytes'})
      return pipeline(fs.createReadStream(file(owner,key),{start,end}),res)
    }
    if(action==='POST /results'){
      check(device,403)
      const {game,library}=await body(req,36*1024)
      check(query('SELECT owner FROM devices WHERE id=? AND expires>?').get(digest(access),now())?.owner===owner,401)
      check(library===owner,409,'Библиотека сменилась')
      const raw=JSON.stringify(receipt(game))
      const old=query('SELECT data FROM history WHERE owner=? AND id=?').get(owner,game.id)
      check(!old||old.data===raw,409,'Этот итог уже сохранён с другими данными')
      if(!old)query('INSERT INTO history VALUES(?,?,?,?)').run(owner,game.id,game.ended,raw)
      return {ok:true,id:game.id,duplicate:!!old}
    }
    check(!device,403,'Нужен доступ владельца')
    if(action==='GET /results'){
      const offset=Number(url.searchParams.get('offset')||0)
      check(Number.isSafeInteger(offset)&&offset>=0)
      const rows=query('SELECT data FROM history WHERE owner=? ORDER BY ended DESC,id DESC LIMIT 21 OFFSET ?').all(owner,offset)
      return {items:rows.slice(0,20).map(r=>JSON.parse(r.data)),more:rows.length>20}
    }
    if(action==='POST /activate'){
      throttle('owner:'+owner,12)
      const {code}=await body(req), link=pending.get(code)
      check(link&&link.expires>now(),409,'Введи действующий код с пульта ведущего')
      pending.delete(code)
      query('INSERT INTO devices VALUES(?,?,?,?)').run(link.id,owner,now(),now()+30*86400000)
      return {ok:true}
    }
    if(action==='GET /devices')return {items:query('SELECT id,linked,expires FROM devices WHERE owner=? AND expires>? ORDER BY linked DESC').all(owner,now())}
    if(action==='POST /revoke'){
      const {id}=await body(req)
      check(typeof id==='string'&&hashPattern.test(id))
      query('DELETE FROM devices WHERE owner=? AND id=?').run(owner,id)
      return {ok:true}
    }
    if(action==='POST /rollback'){
      const {id,revision,current}=await body(req)
      check(typeof id==='string'&&idPattern.test(id)&&Number.isSafeInteger(revision))
      const old=query('SELECT manifest FROM quiz WHERE owner=? AND id=? AND revision=?').get(owner,id,revision)
      check(old && current===latest(owner,id) && revision<current,409,'Нет предыдущей редакции')
      const restored=JSON.parse(old.manifest)
      for(const f of restored.files)check(await intact(owner,f),409,'Повреждён файл прежней редакции')
      check(latest(owner,id)===current,409,'Каталог изменился')
      return commit(owner,{...restored,revision:current+1})
    }
    if(action==='POST /plan'){
      const {manifest,current}=await body(req,miB+64)
      const bytes=validate(manifest)
      check(current===latest(owner,manifest.id) && manifest.revision>current,409,'Обнови номер редакции')
      check(plans.size<64,429)
      const ticket=token(), need=[]
      for(const f of manifest.files)if(!await intact(owner,f))need.push(f)
      check(current===latest(owner,manifest.id),409,'Каталог изменился')
      plans.set(ticket,{owner,manifest,current,expires:now()+2*3600000})
      return {ticket,missing:need.map(f=>f.hash),download:need.reduce((n,f)=>n+f.bytes,0),bytes}
    }
    if(action==='POST /commit'){
      const {ticket}=await body(req), task=plans.get(ticket)
      check(task&&task.owner===owner,409,'Повтори подготовку публикации')
      const n=latest(owner,task.manifest.id)
      check(n===task.current || n===task.manifest.revision,409,'Каталог изменился во время загрузки')
      const result=commit(owner,task.manifest)
      task.expires=now()+300000
      return result
    }
    const put=/^\/files\/([a-f0-9]{64})$/.exec(route)
    if(verb==='PUT' && put){
      const task=plans.get(req.headers['x-plan']), key=put[1]
      const info=task?.manifest.files.find(f=>f.hash===key)
      check(info&&task.owner===owner,403)
      check(Number(req.headers['content-length'])===info.bytes,400,'Неверный размер файла')
      const dest=file(owner,key), temp=dest+'.'+token()+'.part'
      fs.mkdirSync(path.dirname(dest),{recursive:true,mode:0o700})
      let bytes=0
      const h=createHash('sha256')
      try{
        await pipeline(req,new Transform({transform(chunk,_,next){
          bytes+=chunk.length
          h.update(chunk)
          next(null,chunk)
        }}),fs.createWriteStream(temp,{flags:'wx',mode:0o600,flush:true}))
        check(bytes===info.bytes && h.digest('hex')===key,422,'Файл изменился. Повтори публикацию.')
        fs.renameSync(temp,dest)
        checked.set(dest,signature(dest,info))
        const fd=fs.openSync(path.dirname(dest),'r')
        try{fs.fsyncSync(fd)}finally{fs.closeSync(fd)}
      }finally{fs.rmSync(temp,{force:true})}
      return {ok:true}
    }
    check(false,404,'Неизвестный запрос')
  }
  const server=http.createServer((req,res)=>{
    const json=(status,obj)=>{
      if(res.headersSent || res.destroyed)return
      const data=Buffer.from(JSON.stringify(obj))
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Content-Length':data.length})
      res.end(data)
    }
    handle(req,res).then(value=>{if(value!==undefined)json(200,value)})
      .catch(e=>json(e.httpStatus||(e.code==='ENOSPC'?507:500),{error:e.httpStatus?e.message:'Каталог временно недоступен'}))
  })
  server.on('close',()=>db.close())
  return server
}
module.exports={createCatalog,validate,ownerVerifier}
if(require.main===module){
  const env=process.env
  if(!env.TV_DIR || !env.TV_ORIGINS || !env.SUPABASE_URL || !env.SUPABASE_ANON_KEY)
    throw Error('Set TV_DIR, TV_ORIGINS, SUPABASE_URL and SUPABASE_ANON_KEY')
  createCatalog({directory:env.TV_DIR,origins:env.TV_ORIGINS.split(',').map(s=>new URL(s).origin),
    verify:ownerVerifier(env.SUPABASE_URL,env.SUPABASE_ANON_KEY)}).listen(8789,'127.0.0.1')
}
