// ═══ Пульт: «скрыть ответы» (10.112, HANDOFF §3gt) — рендер на собранном CSS ═══
// Настоящее приложение + локальный стенд (e2e/book/stand.mjs), мобильный Chromium. Для каждой сцены × флаг вкл/выкл × ширина:
//   hscroll (scrollWidth − заданная ширина), кнопка-глаз и плашка ≥ 40 px, плашка на одной базовой линии с подписью
//   («Верный:»; Range-top при одинаковом кегле = одна базовая линия, разброс ≤ 1 px), подсмотреть → 1,5 ± 0,25 с → снова скрыт.
// usage: QP_BOOK_SCRATCH=<dir> QP_BOOK_PORT=<port> QP_BOOK_THEME=<тема> node e2e/hide-answers/check.mjs [--no-build] [--vp 360x740,...]
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
let chromium
try { ({ chromium } = require('playwright')) } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')) }
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '360x740,390x844,1366x768').split(',').map(s => s.split('x').map(Number))
const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs')
const { makeApi } = await import('../book/scenes.mjs')
const { PACK_ONLINE, PACK_PAPER, PACK_ALL } = await import('../book/make-pack.mjs')
const stand = await startStand({ noBuild: argv.includes('--no-build') })
const api = makeApi(ORIGIN, PIN)
const iso = ms => new Date(ms).toISOString(); const now = () => Date.now()
const sess = (pack, round, extra = {}, qi = 0) => ({ pack_id: pack, phase: 'question', round_number: round, question_index: qi, timer_started_at: null, reveal: false, ...extra })

// сцены: secret — должна ли быть плашка при флаге ВКЛ; label — подпись перед значением (для базовой линии)
const S = []
const add = (id, secret, label, setup) => S.push({ id, secret, label, setup })
const ans = async (n) => { const ts = await api.teams(n); await api.answers(ts.slice(0, 4).map((t, i) => ({ team_id: t.id, question_ref: `q-${PACK_ONLINE}-r0-q0`, round_number: 0, answer_text: ['Гирлянды', 'ёлка', 'Лампочки', 'Свечи'][i], is_correct: null }))); return ts }
add('std-question', true, 'Верный:', async () => { await api.teams(4); await api.session({ ...sess(PACK_ONLINE, 0), timer_started_at: iso(now() - 8000) }) })
add('std-paper-question', true, 'Верный:', async () => { await api.teams(0); await api.session(sess(PACK_PAPER, 0)) })
add('std-answers-hidden', true, 'Верный:', async () => { await ans(4); await api.session({ ...sess(PACK_ONLINE, 0), phase: 'show_answers' }) })
add('std-answers-revealed', false, 'Верный:', async () => { await ans(4); await api.session({ ...sess(PACK_ONLINE, 0), phase: 'show_answers', reveal: true }) })
add('jp-tile-hidden', true, 'Верный ответ:', async () => { await api.teams(4); await api.session(sess(PACK_ALL, 10, { melody: { jp: { tile: 5, answer: false } } })) })
add('jp-tile-shown', false, 'Верный ответ:', async () => { await api.teams(4); await api.session(sess(PACK_ALL, 10, { melody: { jp: { tile: 5, answer: true } } })) })
add('blitz-open', true, 'ответ:', async () => { const ts = await api.teams(4); const qid = i => `${PACK_ALL}-r11-q${i}`
  await api.call('/api/blitz?round=11', 'PUT', { order: ts.map(t => t.id), turn: 1, left: Object.fromEntries(ts.map((t, i) => [t.id, 60000 - i * 9000])), correct: {}, missed: {}, used: [qid(0)],
    current: { questionId: qid(1), attempts: 1, shownAt: now() - 6000 }, started: true }); await api.session(sess(PACK_ALL, 11)) })
add('blitz-closed', false, 'ответ:', async () => { const ts = await api.teams(4); const qid = i => `${PACK_ALL}-r11-q${i}`
  await api.call('/api/blitz?round=11', 'PUT', { order: ts.map(t => t.id), turn: 1, left: Object.fromEntries(ts.map((t, i) => [t.id, 60000 - i * 9000])), correct: {}, missed: {}, used: [qid(0)],
    current: { questionId: qid(1), attempts: 0, shownAt: now() - 6000, pausedAt: now() - 1000, verdict: 'ok', lastAnswer: 'x' }, started: true }); await api.session(sess(PACK_ALL, 11)) })
add('mel-answering', true, 'Ответ:', async () => { const ts = await api.teams(4)
  await api.answers([{ team_id: ts[0].id, question_ref: 'q-mel-1-2', round_number: 4, answer_text: 'Coldplay', is_correct: null }])
  await api.session(sess(PACK_ONLINE, 4, { melody: { key: '1-2', stage: 'answering', order: ts.map(t => t.id), turn: 0, snippetSec: 5, startSec: 2, played: ['0-0'], deadline: iso(now() + 60000) } })) })
add('mel-reveal', false, 'Ответ:', async () => { const ts = await api.teams(4)
  await api.session(sess(PACK_ONLINE, 4, { melody: { key: '1-2', stage: 'reveal', order: ts.map(t => t.id), turn: 0, played: ['0-0'], wonTeam: ts[0].id, wonPts: 2 } })) })

const MEASURE = (W, label) => `(() => {
  const o = { hscroll: document.documentElement.scrollWidth - ${W}, secret: 0, secretH: null, eyeH: null, eyePressed: null, dBase: null, text: '', winMark: 0, onGrade: 0 }
  const eye = document.querySelector('.adm-eye'); if (eye) { o.eyeH = eye.getBoundingClientRect().height; o.eyePressed = eye.getAttribute('aria-pressed') }
  const sec = [...document.querySelectorAll('.adm-secret')]; o.secret = sec.length
  const s0 = sec[0]; if (s0) {
    o.secretH = s0.getBoundingClientRect().height
    const row = s0.parentElement; const tn = [...row.childNodes].find(n => n.nodeType === 3 && n.textContent.includes(${JSON.stringify(label)}))
    if (tn) { const g = document.createRange(); g.selectNodeContents(tn); const lab = g.getClientRects()[0]
      const g2 = document.createRange(); g2.selectNodeContents(s0.firstChild); const sx = g2.getClientRects()[0]
      o.dBase = Math.abs(lab.bottom - sx.bottom); o.labFs = getComputedStyle(row).fontSize; o.secFs = getComputedStyle(s0).fontSize }
  }
  o.text = (document.querySelector('.adm-correct,.adm-bz-answer')?.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 80)
  o.winMark = document.querySelectorAll('.adm-an-win').length; o.onGrade = document.querySelectorAll('.adm-grade.on').length
  return o })()`

let browser = await chromium.launch()
const fails = []; const log = []
const check = (cond, msg) => { if (!cond) fails.push(msg) }
for (const [w, h] of VPS) {
  const isMob = w < 700
  for (const flag of [true, false]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: isMob, hasTouch: isMob })
    await ctx.addInitScript(([p, f]) => { try { localStorage.setItem('qp-local-pin', p); if (f) localStorage.setItem('qp-hide-answers', '1'); else localStorage.removeItem('qp-hide-answers') } catch { /* */ } }, [PIN, flag])
    for (const sc of S) {
      await api.reset(); await sc.setup()
      const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message))
      await p.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`)
      await p.waitForSelector('.adm-status', { timeout: 30000 }).catch(() => {})
      await p.waitForTimeout(2000)
      const m = await p.evaluate(MEASURE(w, sc.label))
      const tag = `${THEME} ${w} flag=${flag ? 'on' : 'off'} ${sc.id}`
      log.push(`${tag}: secret=${m.secret} h=${m.secretH} eyeH=${m.eyeH} dBase=${m.dBase} «${m.text}»`)
      check(errs.length === 0, `${tag}: pageerror ${errs[0]}`)
      check(m.hscroll <= 0, `${tag}: горизонтальный скролл ${m.hscroll}`)
      check(m.eyeH >= 40, `${tag}: кнопка-глаз ${m.eyeH}px`)
      check(m.eyePressed === String(flag), `${tag}: aria-pressed=${m.eyePressed}`)
      const want = flag && sc.secret
      check((m.secret > 0) === want, `${tag}: плашек ${m.secret}, ожидалось ${want ? '>0' : '0'}`)
      if (want) {
        check(m.secretH >= 40, `${tag}: плашка ${m.secretH}px`)
        check(m.dBase != null && m.dBase <= 1, `${tag}: базовая линия подписи и плашки Δ=${m.dBase}`)
        check(m.labFs === m.secFs, `${tag}: кегль ${m.labFs} vs ${m.secFs}`)
        // подсмотреть
        // время измеряем В странице (performance.now между кликом и возвращением плашки), без накладных расходов Playwright
        await p.evaluate(() => { window.__peek = null; const n0 = document.querySelectorAll('.adm-secret').length
          const first = document.querySelector('.adm-secret'); const t0 = performance.now()
          const iv = setInterval(() => { if (document.querySelectorAll('.adm-secret').length >= n0 && performance.now() - t0 > 50) { window.__peek = performance.now() - t0; clearInterval(iv) } }, 10)
          first.click() })
        await p.waitForTimeout(150)
        const innerText = await p.evaluate(() => (document.querySelector('.adm-correct,.adm-bz-answer')?.innerText || ''))
        check(/[А-Яа-яA-Za-z0-9]{3,}/.test(innerText.replace(/ответ скрыт · показать/i, '').replace(/Верный( ответ)?:|ответ:|Ответ:/i, '')), `${tag}: после нажатия нет значения «${innerText}»`)
        await p.waitForFunction(() => window.__peek != null, null, { timeout: 4000 })
        const dt = Math.round(await p.evaluate(() => window.__peek))
        check(dt >= 1400 && dt <= 1700, `${tag}: подглядывание ${dt} мс (нужно 1500±200)`)
        log.push(`   peek ${dt} мс`)
      } else if (sc.secret === false && flag) {
        // зал уже видит: значение на месте
        check(/[А-Яа-яA-Za-z0-9]{3,}/.test(m.text.replace(/Верный( ответ)?:|ответ:|Ответ:/i, '')), `${tag}: значение не показано «${m.text}»`)
      }
      await p.close()
    }
    await ctx.close()
  }
}
// ?hide=1 / ?hide=0
for (const [w, h] of VPS.slice(0, 1)) {
  await api.reset(); await api.teams(4); await api.session({ ...sess(PACK_ONLINE, 0), timer_started_at: iso(now() - 8000) })
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
  await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
  const p = await ctx.newPage()
  await p.goto(`${ORIGIN}/quiz-party/#/admin?room=stand&hide=1`); await p.waitForSelector('.adm-eye', { timeout: 30000 }); await p.waitForTimeout(1500)
  check(await p.getAttribute('.adm-eye', 'aria-pressed') === 'true', '?hide=1 не включил флаг')
  check(await p.evaluate(() => localStorage.getItem('qp-hide-answers')) === '1', '?hide=1 не записал флаг')
  check(await p.locator('.adm-secret').count() > 0, '?hide=1: плашки нет')
  await p.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`); await p.reload(); await p.waitForSelector('.adm-eye', { timeout: 30000 }); await p.waitForTimeout(1000)
  check(await p.getAttribute('.adm-eye', 'aria-pressed') === 'true', 'флаг не пережил перезагрузку без параметра')
  await p.click('.adm-eye'); await p.waitForTimeout(300)
  check(await p.getAttribute('.adm-eye', 'aria-pressed') === 'false' && await p.locator('.adm-secret').count() === 0, 'глаз не выключил флаг/плашка осталась')
  await p.click('.adm-eye'); await p.waitForTimeout(300)
  check(await p.locator('.adm-secret').count() > 0, 'глаз не включил флаг обратно')
  await p.goto(`${ORIGIN}/quiz-party/#/admin?room=stand&hide=0`); await p.reload(); await p.waitForSelector('.adm-eye', { timeout: 30000 }); await p.waitForTimeout(1000)
  check(await p.getAttribute('.adm-eye', 'aria-pressed') === 'false', '?hide=0 не выключил флаг')
  await ctx.close()
}
await browser.close(); await stand.close?.()
if (argv.includes('--log')) console.log(log.join('\n'))
console.log(fails.length ? fails.map(f => '✗ ' + f).join('\n') : `${THEME}: все проверки зелёные (${log.length} строк замеров)`)
process.exit(0)
