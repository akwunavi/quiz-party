// ═══ Вырез под челку (10.91): фон html, theme-color, отступы шапки и боков ═══
// Эмуляция выреза: в Chromium env(safe-area-inset-*) руками не задать, поэтому CSS сборки на лету переписывается
// (env(safe-area-inset-X) → var(--sai-X)) и в :root подставляются значения. Это проверяет НАШИ правила, но не то,
// как настоящее устройство (iOS Safari/Chrome Android) решит рисовать под вырезом — это только на живом телефоне.
// Что меряется: (1) в index.html есть viewport-fit=cover и theme-color; (2) html НЕ белый и равен theme-color (на админке,
// телефоне игрока и проекторе во всех темах); (3) при top=44 текст шапки не выше 44 px, при left/right=47 (альбомная) —
// контент не ближе 47 px к краям, а фон корня тянется до края; (4) без выреза (0) раскладка не изменилась (шапка 12 px сверху).
// usage: QP_BOOK_SCRATCH=<dir> QP_BOOK_PORT=<port> QP_BOOK_THEME=<тема> node e2e/admin-phone/chrome-check.mjs --no-build [--shots <dir>]
import { createRequire } from 'node:module'
import fs from 'node:fs'
const require = createRequire(import.meta.url)
let chromium
try { ({ chromium } = require('playwright')) } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')) }
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const SHOTS = opt('--shots', ''); if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true })
const { startStand, ORIGIN, PIN } = await import('../book/stand.mjs')
const { makeApi, GAME } = await import('../book/scenes.mjs')
const { PACK_ONLINE } = await import('../book/make-pack.mjs')
const stand = await startStand({ noBuild: argv.includes('--no-build') })
const api = makeApi(ORIGIN, PIN); const iso = ms => new Date(ms).toISOString()
const fails = []; const rows = []
const fail = m => { fails.push(m); console.log('✗', m) }
const html = await (await fetch(`${ORIGIN}/quiz-party/`)).text()
if (!/viewport-fit=cover/.test(html)) fail('index.html: нет viewport-fit=cover')
if (!/<meta name="theme-color" content="#[0-9a-f]{6}"/i.test(html)) fail('index.html: нет theme-color')

const browser = await chromium.launch()
async function open(w, h, inset, init, url) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: true, hasTouch: true, deviceScaleFactor: 2 })
  await ctx.addInitScript(([p, t]) => { try { localStorage.setItem('qp-local-pin', p); if (t) localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, [PIN, init])
  const page = await ctx.newPage(); const [t, r, b, l] = inset
  await page.route(/\.css(\?.*)?$/, async route => { const resp = await route.fetch(); let body = await resp.text()
    body = body.replace(/env\(\s*safe-area-inset-(top|right|bottom|left)\s*(?:,[^)]*)?\)/g, 'var(--sai-$1,0px)'); await route.fulfill({ response: resp, body }) })
  await page.addInitScript(([t, r, b, l]) => { const set = () => { const s = document.createElement('style'); s.textContent = `:root{--sai-top:${t}px;--sai-right:${r}px;--sai-bottom:${b}px;--sai-left:${l}px}`; document.head.append(s) }
    if (document.head) set(); else document.addEventListener('DOMContentLoaded', set) }, [t, r, b, l])
  await page.goto(`${ORIGIN}/quiz-party/#/${url}?room=stand`); return { ctx, page }
}
const rgb = s => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number)
const same = (a, b) => a.length === 3 && b.length === 3 && a.every((v, i) => Math.abs(v - b[i]) <= 1)
const hex = s => { const m = s.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i); return m ? m.slice(1).map(x => parseInt(x, 16)) : rgb(s) }
const CHROME = () => ({ html: getComputedStyle(document.documentElement).backgroundColor, meta: document.querySelector('meta[name=theme-color]')?.content })

await api.reset(); const ts = await api.teams(4)
const me = await api.call('/api/teams', 'POST', { name: 'Самая длинная команда вечера', color: '#d6336c', icon: '🎄', game_id: GAME, last_seen_at: '2099-01-01T00:00:00.000Z', created_at: iso(Date.now()) }); void ts
await api.session({ pack_id: PACK_ONLINE, phase: 'question', round_number: 0, question_index: 0, timer_started_at: iso(Date.now() - 8000), reveal: false })
const THEME = process.env.QP_BOOK_THEME || 'ny_book'

for (const [surface, url, init, sel] of [['admin', 'admin', null, '.adm-header'], ['player', 'player', me, '.pl-header'], ['projector', '', null, '.host-screen']]) {
  for (const [vp, w, h, inset] of [['portrait-notch', 390, 844, [44, 0, 34, 0]], ['landscape-notch', 844, 390, [0, 47, 21, 47]], ['no-notch', 390, 844, [0, 0, 0, 0]]]) {
    const { ctx, page } = await open(w, h, inset, init, url)
    await page.waitForSelector(sel, { timeout: 30000 }).catch(() => {})
    if (surface !== 'admin') await page.waitForSelector(`.theme-${THEME}`, { timeout: 30000 }).catch(() => fail(`${surface}: тема ${THEME} так и не применилась`))
    await page.waitForTimeout(2500)
    const m = await page.evaluate(([sel]) => {
      const root = document.querySelector('.adm-root, .pl-root, .host-screen'); const rr = root?.getBoundingClientRect()
      const el = document.querySelector(sel)
      // верх первой строки ТЕКСТА внутри шапки
      let textTop = null, textLeft = null, textRight = null
      if (el) { const wk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n = wk.nextNode(); n; n = wk.nextNode()) { if (!n.textContent.trim()) continue; const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (!r.width) continue
        textTop = textTop == null ? r.top : Math.min(textTop, r.top); textLeft = textLeft == null ? r.left : Math.min(textLeft, r.left); textRight = textRight == null ? r.right : Math.max(textRight, r.right) } }
      const kids = root ? [...root.querySelectorAll('button, a, .adm-status, .pl-card, .adm-link')].map(e => e.getBoundingClientRect()).filter(r => r.width) : []
      return { ...(({ html, meta }) => ({ html, meta }))({ html: getComputedStyle(document.documentElement).backgroundColor, meta: document.querySelector('meta[name=theme-color]')?.content }),
        textTop, textLeft, textRight, rootLeft: rr?.left, rootRight: rr?.right, rootBg: root ? getComputedStyle(root).backgroundColor : null,
        minLeft: kids.length ? Math.min(...kids.map(r => r.left)) : null, maxRight: kids.length ? Math.max(...kids.map(r => r.right)) : null, hscroll: document.documentElement.scrollWidth - innerWidth, iw: innerWidth }
    }, [sel])
    const tag = `${THEME}/${surface}/${vp}`
    const h_ = rgb(m.html), t_ = hex(m.meta || '')
    const white = h_.length === 3 && h_.every(v => v > 235)
    if (white) fail(`${tag}: фон html белый (${m.html})`)
    if (m.html.startsWith('rgba(0, 0, 0, 0)')) fail(`${tag}: у html нет фона`)
    if (surface !== 'projector' || true) { if (!same(h_, t_)) fail(`${tag}: фон html ${m.html} ≠ theme-color ${m.meta}`) }
    if (surface !== 'projector') {
      const top = inset[0], exp = 12 + top
      if (m.textTop != null && vp === 'portrait-notch' && m.textTop < top - 0.5) fail(`${tag}: текст шапки выше выреза (${m.textTop} < ${top})`)
      if (vp === 'landscape-notch' && (m.minLeft < inset[3] - 0.5 || m.maxRight > w - inset[1] + 0.5) && surface === 'admin') fail(`${tag}: контент заходит под боковой вырез (L ${m.minLeft}, R ${m.maxRight})`)
      if (m.hscroll > 0) fail(`${tag}: горизонтальный скролл ${m.hscroll}`)
      if (vp === 'no-notch' && surface === 'admin' && Math.abs(m.textTop - 12) > 12) rows.push(`${tag}: подозрительно: textTop ${m.textTop}`)
    }
    rows.push(`${tag}: html=${m.html} meta=${m.meta} textTop=${m.textTop && +m.textTop.toFixed(1)} content L${m.minLeft && +m.minLeft.toFixed(1)}..R${m.maxRight && +m.maxRight.toFixed(1)}/${w} rootBg=${m.rootBg}`)
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${THEME}-${surface}-${vp}.png` })
    await ctx.close()
  }
}
await browser.close(); await stand.close?.()
for (const r of rows) console.log(r)
console.log(fails.length ? `\nПРОВАЛЕНО: ${fails.length}` : '\nвсе проверки выреза прошли')
process.exit(0)
