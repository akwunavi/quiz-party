// ═══ Стенд НАСТОЯЩЕГО редактора (10.104): EditorApp на собранном CSS в headless Chromium ═══
// Облака нет: Supabase (REST/Auth/Storage) подменяется в браузере через page.route и живёт в памяти (мини-PostgREST).
// Сборка: VITE_SUPABASE_URL=http://sb.test → все запросы приложения уходят на sb.test и перехватываются.
// usage (из других скриптов): const { start } = await import('./stand.mjs'); const s = await start({ noBuild })
//   s.newPage({ width, height }) → страница уже «вошла» владельцем и открыта на списке пакетов; s.db — состояние.
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { applyEditorRpc, editorOperation } from './editor-rpc.mjs'
import { buildPack } from '../book/make-pack.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(HERE, '..', '..')
const require = createRequire(import.meta.url)
export const SB = 'http://sb.test'
export const USER = { id: 'u-owner', email: 'owner@test', role: 'owner', display_name: 'Владелец', can_edit_all: true }

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' }

function seed() {
  const db = { packs: [], pack_rounds: [], pack_questions: [], editor_roles: [{ ...USER, user_id: USER.id }], pack_plays: [], edit_log: [] }
  for (const [i, o] of [{ all: false }, { paper: true }, { all: true }].entries()) {
    const p = buildPack({ ...o, theme: 'ny_book' })
    const { rounds, ...pk } = p
    db.packs.push({ status: 'ready', is_private: false, created_by: USER.id, updated_at: new Date(Date.now() - i * 1e6).toISOString(), settings: {}, ...pk, name: pk.name ?? ['Пятничный квиз', 'Бумажный квиз', 'Полный пакет'][i] })
    for (const r of rounds) { const { questions, ...rr } = r; db.pack_rounds.push(rr); for (const q of questions) db.pack_questions.push(q) }
  }
  return db
}

function parseFilter(sp) {
  const fs_ = []
  for (const [k, v] of sp.entries()) {
    if (['select', 'order', 'limit', 'offset', 'on_conflict', 'columns'].includes(k)) continue
    const m = /^(eq|in|neq|is|gt|gte|lt|lte)\.(.*)$/.exec(v); if (!m) continue
    fs_.push([k, m[1], m[2]])
  }
  return fs_
}
const match = (row, f) => f.every(([k, op, v]) => {
  const x = row[k]
  if (op === 'eq') return String(x) === v
  if (op === 'neq') return String(x) !== v
  if (op === 'in') return v.replace(/^\(|\)$/g, '').split(',').map(s => s.replace(/^"|"$/g, '')).includes(String(x))
  if (op === 'is') return v === 'null' ? x == null : String(x) === v
  return true
})

export async function start({ noBuild = false, port = Number(process.env.QP_ED_PORT) || 7611, scratch = process.env.QP_ED_SCRATCH || path.join(os.tmpdir(), 'qp-editor-stand') } = {}) {
  const appDir = path.join(scratch, 'app')
  if (!noBuild || !fs.existsSync(path.join(appDir, 'index.html'))) {
    fs.mkdirSync(scratch, { recursive: true })
    const r = spawnSync('npx', ['vite', 'build', '--outDir', appDir, '--emptyOutDir'], { cwd: ROOT, env: { ...process.env, VITE_SUPABASE_URL: SB, VITE_SUPABASE_ANON_KEY: 'stand-key' }, encoding: 'utf8' })
    if (r.status !== 0) throw new Error('сборка не удалась: ' + (r.stderr || r.stdout).slice(-800))
  }
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x'); let rel = decodeURIComponent(u.pathname).replace(/^\/quiz-party\//, '')
    let f = path.join(appDir, rel || 'index.html')
    if (!f.startsWith(appDir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(appDir, 'index.html')
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] ?? 'application/octet-stream' }); fs.createReadStream(f).pipe(res)
  })
  await new Promise(r => server.listen(port, '127.0.0.1', r))
  const ORIGIN = `http://127.0.0.1:${port}`
  const { chromium } = require(process.env.QP_PLAYWRIGHT || '/opt/node-tools/node_modules/playwright')
  const browser = await chromium.launch({ executablePath: process.env.QP_CHROME, args: ['--disable-dev-shm-usage'] })
  const s = { db: seed(), log: [], storage: new Map(), origin: ORIGIN, browser }
  const json = (route, code, body, headers = {}) => route.fulfill({ status: code, contentType: 'application/json', headers, body: typeof body === 'string' ? body : JSON.stringify(body) })

  const rest = async (route, req) => {
    const u = new URL(req.url()); const table = u.pathname.replace(/^\/rest\/v1\//, '').split('/')[0]
    const operation = editorOperation(u.pathname)
    if (operation && req.method() === 'POST') {
      s.log.push('POST rpc/' + operation)
      return json(route, 200, JSON.stringify(applyEditorRpc(s.db, operation, req.postDataJSON())))
    }
    if (u.pathname.includes('/rpc/')) return json(route, 200, [])
    const tbl = s.db[table] ?? (s.db[table] = [])
    const filt = parseFilter(u.searchParams); const method = req.method()
    const single = String(req.headers().accept || '').includes('vnd.pgrst.object')
    let body = null; try { body = req.postDataJSON() } catch { /* нет тела */ }
    const out = rows => {
      if (single) return rows.length === 1 ? route.fulfill({ status: 200, contentType: 'application/vnd.pgrst.object+json', body: JSON.stringify(rows[0]) }) : json(route, 406, { message: 'не одна строка', code: 'PGRST116' })
      return json(route, 200, rows)
    }
    s.log.push(`${method} ${table} ${u.search.slice(0, 80)}`)
    if (method === 'GET' || method === 'HEAD') {
      let rows = tbl.filter(r => match(r, filt))
      const ord = u.searchParams.get('order'); if (ord) { const [k, d] = ord.split('.'); rows = [...rows].sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * (d === 'desc' ? -1 : 1)) }
      const total = rows.length
      const start = Number(u.searchParams.get('offset') ?? 0)
      const length = Math.min(Number(u.searchParams.get('limit') ?? total), s.pageCap ?? Infinity)
      rows = rows.slice(start, start + length)
      if (String(req.headers().prefer || '').includes('count=exact')) {
        return json(route, 200, rows, { 'content-range': `*/${total}`, 'access-control-expose-headers': 'Content-Range' })
      }
      return out(rows)
    }
    if (method === 'POST') {
      const list = Array.isArray(body) ? body : [body]
      const made = list.map(b => {
        const row = { id: b.id ?? `${table}-${Math.random().toString(36).slice(2, 9)}`, ...b }
        if (table === 'packs') { row.status ??= 'draft'; row.settings ??= {}; row.is_private ??= false }
        if (table === 'pack_questions') {
          row.question_text ??= ''; row.hidden ??= false; row.media ??= { question: [] }
          row.answer ??= {}; row.service ??= {}; row.is_final_question ??= false
          row.status ??= 'draft'; row.answer_note ??= null; row.played_at ??= null
        }
        tbl.push(row)
        return row
      })
      return route.fulfill({ status: 201, contentType: single ? 'application/vnd.pgrst.object+json' : 'application/json', body: JSON.stringify(single ? made[0] : made) })
    }
    if (method === 'PATCH') {
      const rows = tbl.filter(r => match(r, filt)); for (const r of rows) Object.assign(r, body)
      return String(req.headers().prefer || '').includes('return=representation') ? out(rows) : route.fulfill({ status: 204, body: '' })
    }
    if (method === 'DELETE') {
      const removed = tbl.filter(r => match(r, filt))
      s.db[table] = tbl.filter(r => !match(r, filt))
      return String(req.headers().prefer || '').includes('return=representation') ? out(removed) : route.fulfill({ status: 204, body: '' })
    }
    return json(route, 200, [])
  }
  const session = { access_token: 'tok', token_type: 'bearer', expires_in: 3600 * 24 * 30, expires_at: Math.floor(Date.now() / 1000) + 3600 * 24 * 30, refresh_token: 'ref', user: { id: USER.id, email: USER.email, aud: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' } }
  const handle = async route => {
    const req = route.request(); const u = new URL(req.url())
    if (u.pathname.startsWith('/rest/v1/')) return rest(route, req)
    if (u.pathname === '/auth/v1/user') return json(route, 200, session.user)
    if (u.pathname.startsWith('/auth/v1/token')) return json(route, 200, session)
    if (u.pathname.startsWith('/auth/v1/logout')) return route.fulfill({ status: 204, body: '' })
    if (u.pathname.startsWith('/storage/v1/object/list/')) {
      const prefix = (req.postDataJSON()?.prefix ?? '')
      const files = [...s.storage.keys()].filter(k => k.startsWith(prefix + '/')).map(k => ({ name: k.slice(prefix.length + 1), metadata: { size: s.storage.get(k) } }))
      return json(route, 200, files)
    }
    if (u.pathname.startsWith('/storage/v1/object/') && req.method() === 'POST') {
      const p = decodeURIComponent(u.pathname.replace('/storage/v1/object/quiz-media/', '')); s.storage.set(p, (req.postDataBuffer() ?? Buffer.alloc(0)).length)
      await new Promise(r => setTimeout(r, s.uploadDelay ?? 0))
      return json(route, 200, { Key: `quiz-media/${p}`, Id: 'x' })
    }
    if (u.pathname.startsWith('/storage/v1/object/')) return route.fulfill({ status: 200, contentType: 'audio/mpeg', body: Buffer.alloc(16) })
    return json(route, 200, [])
  }
  s.newPage = async ({ width, height, touch = false }) => {
    const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', ...(touch ? { hasTouch: true, isMobile: true } : {}) })
    await ctx.addInitScript(([sess, user]) => {
      try {
        localStorage.setItem('sb-sb-auth-token', JSON.stringify(sess))
        localStorage.setItem('qp-editor-role', JSON.stringify({ user_id: user.id, role: user.role, display_name: user.display_name, can_edit_all: true }))
      } catch { /* */ }
      window.confirm = () => true; window.alert = () => {}
    }, [session, USER])
    await ctx.route(`${SB}/**`, handle)
    const page = await ctx.newPage(); page.errs = []
    page.on('pageerror', e => page.errs.push(String(e.message || e)))
    await page.goto(`${ORIGIN}/quiz-party/#/editor`)
    await page.waitForSelector('.ed-page', { timeout: 20000 })
    return page
  }
  s.close = async () => { await browser.close(); await new Promise(r => server.close(r)) }
  return s
}
