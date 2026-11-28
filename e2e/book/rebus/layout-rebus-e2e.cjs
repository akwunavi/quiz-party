// ═══ Сквозная проверка: ручная раскладка РЕБУСА (вопрос и ответ) — редактор (предпросмотр) → база → проектор ═══
// usage: QP_BOOK_THEME=<тема> QP_BOOK_PORT=… QP_BOOK_SCRATCH=… NODE_PATH=… node e2e/book/rebus/layout-rebus-e2e.cjs [--no-build] --out <каталог>
'use strict'
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const OUT = path.resolve(opt('--out', 'layout-rebus'))
async function main() {
  const { startStand, ORIGIN, PIN } = await import('../stand.mjs'); const { makeApi } = await import('../scenes.mjs')
  fs.mkdirSync(OUT, { recursive: true }); await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const b = await chromium.launch(); const res = { theme: process.env.QP_BOOK_THEME || 'ny_book' }
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)))
  const user = { id: 'u1', aud: 'authenticated', role: 'authenticated', email: 'e@x.y', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'); const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: 'u1', exp: 4102444800, role: 'authenticated' })}.sig`
  await ctx.addInitScript(([s]) => { localStorage.setItem('sb-127-auth-token', JSON.stringify(s)) }, [{ access_token: jwt, refresh_token: 'r', expires_in: 99999, expires_at: 4102444800, token_type: 'bearer', user }])
  await ctx.route('**/auth/v1/user', r => r.fulfill({ json: user })); await ctx.route('**/rest/v1/editor_roles*', r => r.fulfill({ json: { user_id: 'u1', role: 'owner', display_name: 'T', can_edit_all: true } }))
  await p.goto(`${ORIGIN}/quiz-party/#/editor`); await p.waitForTimeout(2800)
  await p.locator('text=Стенд «Книга» · все механики').locator('xpath=ancestor::*[.//button[contains(.,"Открыть")]][1]').getByText('Открыть').first().click(); await p.waitForTimeout(1500)
  await p.locator('button[data-tip="Редактировать"]').nth(2).click(); await p.waitForTimeout(1500)
  await p.locator('button[data-tip="Предпросмотр"]').nth(2).click(); await p.waitForSelector('.pv-backdrop .host-screen', { timeout: 15000 }); await p.waitForTimeout(2000)
  const drag = async (sel, dx, dy) => { const bb = await p.locator(sel).first().boundingBox(); const sx = bb.x + bb.width / 2, sy = bb.y + bb.height / 2; await p.mouse.move(sx, sy); await p.mouse.down(); await p.mouse.move(sx + dx, sy + dy, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(300) }
  const qget = async () => { const r = await (await fetch(`${ORIGIN}/sb/rest/v1/pack_questions?id=eq.stand-book-all-r2-q2`)).json(); return r[0]?.service }
  await p.getByRole('button', { name: 'Компоновка' }).click(); await p.waitForSelector('.lay-panel')
  // вопрос
  await p.getByRole('button', { name: 'Вручную' }).click(); await p.waitForTimeout(800)
  res.qBoxes = await p.locator('.lay-box').count(); res.qImgBoxes = await p.locator('.lay-box.img').count(); await p.screenshot({ path: `${OUT}/q-manual.png` })
  await drag('.lay-box.img', 0, 30)
  // ответ
  await p.getByRole('button', { name: 'Ответ', exact: true }).click(); await p.waitForTimeout(700)
  await p.screenshot({ path: `${OUT}/a-auto.png` }); await p.getByRole('button', { name: 'Вручную' }).click(); await p.waitForTimeout(900)
  res.aBoxes = await p.locator('.lay-box').count(); res.aImgBoxes = await p.locator('.lay-box.img').count()
  res.aCaps = await p.evaluate(() => [...document.querySelectorAll('.pv-backdrop .lay-rebus')].map(f => { const c = f.querySelector('figcaption'), i = f.querySelector('img'), fr = f.getBoundingClientRect(), cr = c.getBoundingClientRect(), ir = i.getBoundingClientRect(); return { inFrame: cr.left >= fr.left - 1 && cr.right <= fr.right + 1 && cr.bottom <= fr.bottom + 1, imgAboveCap: ir.bottom <= cr.top + 2, fs: getComputedStyle(c).fontSize } }))
  await p.screenshot({ path: `${OUT}/a-manual.png` })
  await drag('.lay-box.img', 20, 0)
  await p.getByRole('button', { name: 'Сохранить' }).click(); await p.waitForTimeout(1500)
  const sv = await qget(); res.saved = { q: sv?.layout?.question?.v, a: sv?.layout?.answer?.v, qImgs: sv?.layout?.question?.images?.length, aImgs: sv?.layout?.answer?.images?.length }
  await ctx.close()
  // проектор
  const { SCENES } = await import('../scenes.mjs')
  for (const [w, h] of [[1920, 1080], [1366, 768], [1280, 720], [1899, 905]]) {
    for (const [name, scene] of [['q', null], ['a', null]]) {
      void scene
      const c2 = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); const pg = await c2.newPage()
      await api.reset(); await api.teams(4)
      await api.session(name === 'q'
        ? { pack_id: 'stand-book-all', phase: 'question', round_number: 2, question_index: 2, timer_started_at: new Date().toISOString(), reveal: false }
        : { pack_id: 'stand-book-all', phase: 'show_answers', round_number: 2, question_index: 2, timer_started_at: null, reveal: true })
      await pg.goto(`${ORIGIN}/quiz-party/#/?room=stand`); await pg.waitForSelector('.host-screen', { timeout: 15000 }); await pg.waitForTimeout(4500)
      res[`${name}-${w}`] = await pg.evaluate(() => { const a = document.querySelector('.lay-area'); const f = document.querySelector('.host-screen'); const fr = f.getBoundingClientRect(); const imgs = [...document.querySelectorAll('.lay-img img')].map(i => { const r = i.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), inside: r.left >= fr.left - 1 && r.right <= fr.right + 1 && r.top >= fr.top - 1 && r.bottom <= fr.bottom + 1 } }); return { manual: !!a, imgs, caps: document.querySelectorAll('.lay-rcap').length } })
      await pg.screenshot({ path: `${OUT}/p-${name}-${w}.png` }); await c2.close()
    }
  }
  void SCENES
  res.errs = errs; fs.writeFileSync(`${OUT}/result.json`, JSON.stringify(res, null, 1)); console.log(JSON.stringify(res)); await b.close(); process.exit(errs.length ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(1) })
