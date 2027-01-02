// Build the actual three game entry points. No admin/editor clone or cloud credentials.
const fs = require('node:fs'), path = require('node:path')
const esbuild = require('esbuild')
const base = path.resolve(__dirname, '../../..')
const web = path.resolve(process.env.QUIZ_TV_WEB || path.join(base, '.tv-web'))
const live = path.join(base, 'labs/android-tv/live')
const read = file => fs.readFileSync(file, 'utf8')
function segment(source, start, stop) {
  const i = source.indexOf(start), j = source.indexOf(stop, i + start.length)
  if (i < 0 || j < 0) throw Error('Recheck TV integration: ' + start)
  return source.slice(i, j)
}
// Adapt only the Node request/response and disk boundary. The session, CAS,
// deadlines, hidden bids and score writes are the ones exercised by the web CI.
function server() {
  const src = read(path.join(web, 'local-server/server.mjs'))
  return [
    "import { gameTimeMs,pausePatch } from './gamePause.mjs'",
    "import { topicAction,publishTopics } from './topic.mjs'",
    'const VERSION="tv", pinOk=req=>req.host, readJsonBody=async req=>req.body',
    'function sendJson(res,status,body,headers){Object.assign(res,{status,body,headers})}',
    'function sendError(res,status,error){sendJson(res,status,{error})}',
    'function sendNoContent(res,headers){sendJson(res,204,null,headers)}',
    segment(src,'const isRaceRef','function pinOk('),
    segment(src,'function hostOnly(','export const PORT'),
    segment(src,'function defaultState()', 'function parseState('),
    segment(src,'function createApiHandler(', 'export function createServer('),
    'export { defaultState,createApiHandler,pausePatch }',
  ].join('\n').replaceAll('crypto.randomUUID()', 'randomUUID()') + "\nimport {randomUUID} from 'node:crypto'"
}
async function build(out) {
  const dst = path.resolve(out)
  fs.mkdirSync(dst, {recursive:true})
  const publicDir=path.join(web,'public'), data={}
  for(const name of fs.readdirSync(publicDir,{recursive:true})){
    if(/^bulldog\/[^/]+\/(select|race)\/.*\.json$/.test(name)) data[name]=JSON.parse(read(path.join(publicDir,name)))
  }
  const plugins = [{name:'tv-offline',setup(b) {
    b.onResolve({filter:/^tv:art$/},()=>({path:'art',namespace:'art'}))
    b.onLoad({filter:/.*/,namespace:'art'},()=>({contents:JSON.stringify(data),loader:'json'}))
    b.onResolve({filter:/^tv:server$/},()=>({path:'server',namespace:'game'}))
    b.onLoad({filter:/.*/,namespace:'game'},()=>({contents:server(),resolveDir:path.join(web,'local-server')}))
    b.onResolve({filter:/^node:crypto$/},()=>({path:'uuid',namespace:'uuid'}))
    b.onLoad({filter:/.*/,namespace:'uuid'},()=>({contents:"export function randomUUID(){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;return (c==='x'?n:(n&3)|8).toString(16)})}"}))
    b.onResolve({filter:/^@supabase\/supabase-js$/},()=>({path:'offline',namespace:'offline'}))
    b.onLoad({filter:/.*/,namespace:'offline'},()=>({contents:"export function createClient(){throw Error('На ТВ доступна локальная игра')}"}))
    b.onResolve({filter:/.*/}, args => {
      if(args.kind==='url-token'){
        const url=args.path
        if(/^\/fonts\/(?:russo-one|inter-|orbitron-).*-(cyrillic|latin)\.woff2$/.test(url)) {
          const font=fs.readFileSync(path.join(publicDir,url))
          return {path:'data:font/woff2;base64,'+font.toString('base64'),external:true}
        }
        if(/^\/(theatre|ny-book|arena|bulldog)\//.test(url))return {path:'/quiz-party'+url,external:true}
        return {path:url,external:true}
      }
      if(args.path.startsWith('web/')) return {path:path.join(web, 'src',args.path.slice(4))}
    })
    // The website's optional intro track is not bundled on TV. Omit its
    // two media elements here only. The shared countdown still runs offline.
    b.onLoad({filter:/[/\\]components[/\\]IntroScreen\.tsx$/},a=>{
      const source=read(a.path)
      const track=/<audio\b[^>]*\bintro\.mp3[^>]*\/>/g
      if(source.match(track)?.length!==2)throw Error('Check TV intro assets')
      return {contents:source.replace(track,''),loader:'tsx'}
    })
    // The existing no-WebGL fallback keeps animated 3D intros out of the
    // compact build. No change to questions, race engine, scoring or timers.
    b.onLoad({filter:/[/\\]projectorGraphics\.ts$/},a=>{
      const source=read(a.path)
      if(!source.includes("import('./cinematicThree').catch"))throw Error('Check graphics fallback')
      return {contents:source.replace("import('./cinematicThree').catch","Promise.resolve(null).catch"),loader:'ts'}
    })
    b.onLoad({filter:/[/\\]00-fonts\.css$/},a=>{
      const fonts=new Map()
      for(const block of read(a.path).match(/@font-face\s*\{[^}]*\}/g)||[]){
        const file=block.match(/url\('\/fonts\/((?:russo-one|inter-|orbitron-).*?-(?:cyrillic|latin)\.woff2)'\)/)?.[1]
        if(file && !fonts.has(file))fonts.set(file,block.replace(/font-weight:\s*\d+;/,file.startsWith('inter-')?
          'font-weight:400 600;':file.startsWith('orbitron-')?'font-weight:500 900;':'font-weight:400;'))
      }
      return {contents:[...fonts.values()].join('\n'),loader:'css'}
    })
    b.onLoad({filter:/styles[/\\]global\.css$/},a=>({contents:read(a.path).split('\n').filter(l=>!l.includes('-editor')).join('\n'),loader:'css'}))
    // Android already owns local storage, lobby entry and QR pairing. In this
    // bundle only, point the existing device slots to the Android host controls.
    b.onLoad({filter:/pages[/\\]AdminPage\.tsx$/},a=>{
      let contents = read(a.path)
      const block=segment(contents, 'const connections = <div', '  return (\n    <Dock.Provider')
      contents = contents.replace(block,'const connections = <button className="adm-btn" onClick={()=>window.tvLibraryMenu()}>Телевизор</button>\n')
      return {contents,loader:'tsx'}
    })
    b.onLoad({filter:/[/\\]admin[/\\]ResultsPanel\.tsx$/},a=>{
      const slot='!isLocalMode() && <TransferPhone key={gameId} game={gameId} teams={teams} />'
      const contents=read(a.path)
      if(!contents.includes(slot))throw Error('Check TV phone transfer in the Teams panel')
      const qr='<button className="adm-btn" onClick={()=>window.tvLibraryMenu()}>Сменить телефон команды</button>'
      return {contents:contents.replace(slot,qr),loader:'tsx'}
    })
    b.onLoad({filter:/[/\\]admin[/\\]ServiceDrawer\.tsx$/},a=>{
      let contents=read(a.path)
      const offline=segment(contents,'      <details className="remote-group">','      {!casEnabled(gameState)')
      contents=contents.replace(offline,'').replace('<ResetServiceWorkerButton />','')
        .replace('Сброс игры и кеша','Сброс игры')
        .replace('Ответы останутся в БД.','Сначала сохрани результаты. Командам потребуется войти заново.')
      return {contents,loader:'tsx'}
    })
  }}]
  const result = await esbuild.build({
    absWorkingDir:web, entryPoints:{live:path.join(live,'main.tsx'),engine:path.join(live,'worker.js')},
    bundle:true,outdir:dst,jsx:'automatic',format:'iife',target:'chrome90',plugins,
    nodePaths:[path.join(web,'node_modules')],minify:true,metafile:true,
    define:{'import.meta.env.BASE_URL':'"/quiz-party/"','import.meta.env.DEV':'false','import.meta.env.PROD':'true','import.meta.env':'{}','process.env.NODE_ENV':'"production"'}
  })
  const inputs = Object.keys(result.metafile.inputs)
  for(const name of ['AdminPage.tsx','HostScreen.tsx','PlayerPage.tsx','totals.ts','localTransport.ts']) {
    if(!inputs.some(p=>p.endsWith('/'+name))) throw Error('Missing shared source '+name)
  }
  if(inputs.some(p=>p.endsWith('/EditorApp.tsx')||p.includes('node_modules/@supabase/'))) throw Error('Unexpected online UI in TV')
  console.log('TV gameplay sizes (uncompressed bytes)',Object.values(result.metafile.outputs).map(f=>f.bytes))
}
module.exports={build}
if(require.main===module)build(process.argv[2]).catch(err=>{console.error(err);process.exitCode=1})
