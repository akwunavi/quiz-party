// ═══ Штраф за непоставленные ставки (10.85): сквозной стенд ═══
// Настоящее приложение + локальный сервер бара (e2e/book/stand.mjs), три экрана:
//  A) проектор, табло: отрицательные суммы раунда −15…−20 во всех темах и на 1366/1920/3840 — числа целы, не обрезаны, в окне;
//  B) пульт (390/1280): закрыватель сам пишет маркер, блок «ШТРАФ ЗА СТАВКИ» помещается, строка на одной базовой линии,
//     «НЕ ШТРАФОВАТЬ» пишет отмену, «ВЕРНУТЬ ШТРАФ» возвращает;
//  C) телефон (360/390/412) × темы: плашка-предупреждение не вылезает; ДВА ТЕЛЕФОНА одной команды: правка ответа со второго
//     не затирает ставку, поставленную с первого (раньше уходил stake: null); разбор показывает штраф.
// usage: QP_BOOK_SCRATCH=<каталог> QP_BOOK_PORT=<порт> node e2e/stakes/check.mjs [--no-build] [--shots <каталог>] [--themes ny_book,classic,potter,new_year]
import { createRequire } from 'node:module'
import fs from 'node:fs'
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const SHOTS = opt('--shots', ''); const THEMES = opt('--themes', 'ny_book,classic,potter,new_year').split(',')
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true })

const { startStand, ORIGIN, PIN } = await import('../book/stand.mjs')
const { makeApi, GAME } = await import('../book/scenes.mjs')
const stand = await startStand({ noBuild: argv.includes('--no-build') })
const api = makeApi(ORIGIN, PIN)

// ── пакет: раунд со штрафом (6 вопросов, набор 0–5) + обычный ──
const T0 = '2026-12-01T00:00:00Z'
const qs = (rid, n) => Array.from({ length: n }, (_, i) => ({
  id: `${rid}-q${i}`, round_id: rid, position: i, question_text: `Вопрос ${i + 1}: столица Франции?`, media: { question: [] },
  answer: { mode: 'free_text', correct: 'Париж', display: 'Париж' }, answer_note: null, service: {}, is_final_question: false, status: 'ready', hidden: false,
}))
function packFor(theme) {
  const id = `stk-${theme}`
  const mk = (pos, mechanic, title, settings, n) => ({ id: `${id}-r${pos}`, pack_id: id, position: pos, mechanic, title_lines: [title], rules: ['Ставки по разу', 'Ставьте и отвечайте'],
    rules_audio: null, timer_seconds: 60, settings, off_scoreboard: false, answers_reveal: 'after_round', meta_line_override: null, status: 'ready', questions: qs(`${id}-r${pos}`, n) })
  return { id, name: `Стенд штрафа · ${theme}`, status: 'ready', theme, created_by: null, created_at: T0, updated_at: T0, last_game_id: null,
    settings: { play_mode: 'phones', timer_seconds: 60, max_edits: 2 },
    rounds: [mk(0, 'stakes_unique', 'Ставки', { stakesValues: [0, 1, 2, 3, 4, 5], penalizeMissingStakes: true }, 6), mk(1, 'standard', 'Обычный', {}, 1)] }
}
for (const t of THEMES) await api.call(`/api/pack/stk-${t}`, 'POST', packFor(t))

const iso = ms => new Date(ms).toISOString()
const row = (team, pack, i, o) => ({ team_id: team, question_ref: `q-${pack}-r0-q${i}`, round_number: 0, answer_text: 'Лондон', ...o })
const marker = team => ({ team_id: team, question_ref: 'q-adjust-stk-0', round_number: 0, answer_text: '', stake: 0, is_correct: true })
/** Ожидаемые суммы РАУНДА, посчитанные руками по правилам (не кодом): см. комментарии. */
const EXPECT = { T1: -15, T2: -15, T3: -15, T4: -20, T5: 21 }
async function seed(pack, { markers }) {
  await api.reset(); const ts = await api.teams(5, ['Ёлка', 'Без ставок', 'Забывчивые', 'Самая длинная команда вечера', 'Отличники'])
  const [t1, t2, t3, t4, t5] = ts.map(t => t.id); const rows = []
  // T1: ставки 5..0, все неверно → −(5+4+3+2+1+0) = −15, штрафа нет
  for (let i = 0; i < 6; i++) rows.push(row(t1, pack, i, { stake: 5 - i, is_correct: false }))
  // T2: ни одной ставки, все неверно → база 0, штраф = 0+1+2+3+4+5 = 15 → −15
  for (let i = 0; i < 6; i++) rows.push(row(t2, pack, i, { is_correct: false }))
  // T3: ставки 5,4,3,2 неверно (−14), на 5–6 вопросе ставки нет (неиспользованные 0 и 1 → −1) → −15
  for (let i = 0; i < 6; i++) rows.push(row(t3, pack, i, i < 4 ? { stake: 5 - i, is_correct: false } : { is_correct: false }))
  // T4: как T1 (−15) и ручная коррекция −5 → −20
  for (let i = 0; i < 6; i++) rows.push(row(t4, pack, i, { stake: 5 - i, is_correct: false }))
  rows.push({ team_id: t4, question_ref: 'q-adjust-0', round_number: 0, answer_text: 'ручная', stake: -5, is_correct: true })
  // T5: ставки 5..0, все верно → Σ(ставка+1) = 15+6 = 21
  for (let i = 0; i < 6; i++) rows.push(row(t5, pack, i, { stake: 5 - i, is_correct: true }))
  if (markers) for (const t of [t1, t2, t3, t4, t5]) rows.push(marker(t))
  await api.answers(rows)
  return ts
}

const res = { A: [], B: {}, C: [], errors: [] }
const browser = await chromium.launch()

// ───────── A. проектор: табло ─────────
for (const theme of THEMES) {
  const pack = `stk-${theme}`
  await seed(pack, { markers: true })
  await api.session({ pack_id: pack, phase: 'scoreboard', round_number: 0, question_index: 0, completed_rounds: [0], timer_started_at: null, reveal: false })
  for (const [w, h] of [[1366, 768], [1920, 1080], [3840, 2160]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' })
    const p = await ctx.newPage(); p.on('pageerror', e => res.errors.push(`A ${theme} ${w}: ${e.message}`))
    await p.goto(`${ORIGIN}/quiz-party/#/?room=stand`); await p.waitForSelector('.sb-screen, .bkr-screen, .score-table, .host-screen', { timeout: 30000 }); await p.waitForTimeout(15000)
    const m = await p.evaluate(() => {
      const out = { nums: [], clipped: [], hscroll: document.documentElement.scrollWidth - innerWidth }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      const neg = /^[\s]*[−\-–]\s?\d+([.,]\d+)?[\s]*$/
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!neg.test(n.textContent)) continue
        const e = n.parentElement; const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect()
        if (!r.width) continue
        let clipped = r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1
        for (let a = e; a && a !== document.body; a = a.parentElement) {
          const cs = getComputedStyle(a); if (cs.overflow === 'visible' && cs.overflowX === 'visible') continue
          const ar = a.getBoundingClientRect(); if (r.left < ar.left - 1 || r.right > ar.right + 1 || r.top < ar.top - 1 || r.bottom > ar.bottom + 1) clipped = true
        }
        out.nums.push(n.textContent.trim().replace('−', '-').replace('–', '-')); if (clipped) out.clipped.push(n.textContent.trim())
      }
      return out
    })
    const sorted = m.nums.map(s => Number(s.replace(',', '.').replace(/\s/g, ''))).sort((a, b) => a - b)
    res.A.push({ theme, vp: `${w}x${h}`, negatives: sorted, clipped: m.clipped, hscroll: m.hscroll })
    if (SHOTS) await p.screenshot({ path: `${SHOTS}/A-${theme}-${w}.png` })
    await ctx.close()
  }
}

// ───────── B. пульт ─────────
{
  const theme = THEMES[0], pack = `stk-${theme}`
  const ts = await seed(pack, { markers: false })
  await api.session({ pack_id: pack, phase: 'show_answers', round_number: 0, question_index: 0, completed_rounds: [], timer_started_at: null, reveal: false })
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: w < 500, hasTouch: w < 500 })
    await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
    const p = await ctx.newPage(); p.on('pageerror', e => res.errors.push(`B ${w}: ${e.message}`))
    await p.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`); await p.waitForSelector('.stk-pen', { timeout: 30000 }).catch(() => {})
    await p.waitForTimeout(5000)
    const markers = (await api.call('/api/answers')).filter(a => a.question_ref === 'q-adjust-stk-0').length
    if (w === 390) res.B.markers_written_by_closer = markers
    const m = await p.evaluate(() => {
      const panel = document.querySelector('.stk-pen'); if (!panel) return { err: 'нет блока' }
      const pr = panel.getBoundingClientRect()
      const base = e => { const z = document.createElement('span'); z.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; e.insertBefore(z, e.firstChild); const y = z.getBoundingClientRect().bottom; z.remove(); return y }
      const rows = [...panel.querySelectorAll('.stk-pen-row')].map(r => {
        const a = r.querySelector('.stk-pen-team'), b = r.querySelector('.stk-pen-sum'); const rr = r.getBoundingClientRect()
        const spread = Math.abs(base(a) - base(b)); const out = [...r.children].filter(c => c.getBoundingClientRect().right > innerWidth + 1).length
        return { team: a.textContent, sum: b.textContent, spread: +spread.toFixed(2), sameLine: Math.abs(a.getBoundingClientRect().top - b.getBoundingClientRect().top) < 6, out, w: Math.round(rr.width) }
      })
      return { panelW: Math.round(pr.width), inWindow: pr.left >= -1 && pr.right <= innerWidth + 1, hscroll: document.documentElement.scrollWidth - innerWidth, rows, title: panel.querySelector('.adm-dim')?.textContent }
    })
    res.B[`m${w}`] = m
    if (SHOTS) await p.screenshot({ path: `${SHOTS}/B-admin-${w}.png`, fullPage: true })
    if (w === 390) {
      // отмена штрафа команде «Без ставок»
      const tid = ts[1].id
      await p.locator('.stk-pen-row', { hasText: 'Без ставок' }).getByRole('button', { name: 'НЕ ШТРАФОВАТЬ' }).click()
      await p.waitForTimeout(3500)
      const off = (await api.call('/api/answers')).find(a => a.team_id === tid && a.question_ref === 'q-adjust-stkoff-0')
      res.B.waive_row = off ? off.answer_text : null
      res.B.after_waive_label = await p.locator('.stk-pen-row', { hasText: 'Без ставок' }).innerText()
      await p.locator('.stk-pen-row', { hasText: 'Без ставок' }).getByRole('button', { name: 'ВЕРНУТЬ ШТРАФ' }).click()
      await p.waitForTimeout(3500)
      const back = (await api.call('/api/answers')).find(a => a.team_id === tid && a.question_ref === 'q-adjust-stkoff-0')
      res.B.keep_row = back ? back.answer_text : null
    }
    await ctx.close()
  }
}

// ───────── C. телефон: два телефона одной команды ─────────
for (const theme of THEMES) {
  const pack = `stk-${theme}`
  await api.reset(); const me = await api.call('/api/teams', 'POST', { name: 'Ёлка', color: '#d6336c', icon: '🎄', game_id: GAME, last_seen_at: '2099-01-01T00:00:00.000Z', created_at: iso(Date.now()) })
  await api.session({ pack_id: pack, phase: 'question', round_number: 0, question_index: 0, timer_started_at: iso(Date.now() - 5000), reveal: false })
  const q0 = `q-${pack}-r0-q0`
  const phone = async (w, h) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: true, hasTouch: true, locale: 'ru-RU' })
    await ctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, me)
    const p = await ctx.newPage(); p.on('pageerror', e => res.errors.push(`C ${theme} ${w}: ${e.message}`))
    await p.route('**/sb/rest/v1/answers**', async r => {   // PlayerReview читает answers прямо из Supabase — отдаём то же, что у сервера стенда
      const rows = (await api.call('/api/answers')).filter(a => a.team_id === me.id)
      await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(rows) })
    })
    await p.goto(`${ORIGIN}/quiz-party/#/player?room=stand`); await p.waitForSelector('.pl-card', { timeout: 20000 }); await p.waitForTimeout(1200)
    return { ctx, p }
  }
  const A = await phone(390, 844)
  // телефон A: ответ + ставка 5
  await A.p.fill('.pl-card-body input', 'Лондон'); await A.p.click('.pl-send'); await A.p.waitForTimeout(600)
  await A.p.locator('.pl-stakes button', { hasText: /^5$/ }).click(); await A.p.waitForTimeout(3500)
  const serverRow = async () => (await api.call('/api/answers')).find(a => a.team_id === me.id && a.question_ref === q0)
  const afterA = await serverRow()
  // телефон B (новый, локального состояния нет): правит ответ, ставку не трогает
  const B = await phone(360, 800)
  await B.p.fill('.pl-card-body input', 'Мадрид'); await B.p.click('.pl-send'); await B.p.waitForTimeout(3500)
  const afterB = await serverRow()
  // В1: ставка со второго телефона не стирает ответ, введённый на первом/втором (раньше уходила пустая строка)
  await B.p.locator('.pl-stakes button', { hasText: /^4$/ }).click(); await B.p.waitForTimeout(3500)
  const afterStakeB = await serverRow()
  await B.p.locator('.pl-stakes button', { hasText: /^5$/ }).click(); await B.p.waitForTimeout(3500)
  const dis = await B.p.evaluate(() => [...document.querySelectorAll('.pl-stakes button')].map(b => `${b.textContent}:${b.disabled ? 'x' : b.className}`).join(' '))
  const warn = await B.p.evaluate(() => {
    const e = document.querySelector('.pl-stk-warn'); if (!e) return null; const r = e.getBoundingClientRect()
    return { text: e.innerText.slice(0, 160), inWindow: r.left >= 0 && r.right <= innerWidth + 1, hscroll: document.documentElement.scrollWidth - innerWidth, h: Math.round(r.height) }
  })
  if (SHOTS) await B.p.screenshot({ path: `${SHOTS}/C-phone-${theme}-360.png` })
  // ширины 390/412 — только плашка
  const wide = []
  for (const [w, h] of [[390, 844], [412, 915]]) {
    const X = await phone(w, h)
    wide.push(await X.p.evaluate(() => { const e = document.querySelector('.pl-stk-warn'); if (!e) return null; const r = e.getBoundingClientRect(); return { inWindow: r.left >= 0 && r.right <= innerWidth + 1, hscroll: document.documentElement.scrollWidth - innerWidth } }))
    await X.ctx.close()
  }
  // разбор: штраф
  await api.session({ phase: 'show_answers', question_index: 0, reveal: false })
  await api.answers([marker(me.id)])
  await B.p.waitForTimeout(3500)
  const review = await B.p.evaluate(() => { const e = document.querySelector('.pl-stk-pen'); if (!e) return null; const r = e.getBoundingClientRect(); return { text: e.innerText, inWindow: r.left >= 0 && r.right <= innerWidth + 1, hscroll: document.documentElement.scrollWidth - innerWidth } })
  if (SHOTS) await B.p.screenshot({ path: `${SHOTS}/C-review-${theme}-360.png` })
  res.C.push({ theme, afterStakeB: { text: afterStakeB?.answer_text, stake: afterStakeB?.stake }, stake_after_A: afterA?.stake, text_after_A: afterA?.answer_text, stake_after_B: afterB?.stake, text_after_B: afterB?.answer_text, stakes_buttons_on_B: dis, warn, wide, review })
  await A.ctx.close(); await B.ctx.close()
}

// ───────── E. переход с пульта сам пишет маркер; D. счётчик «ответила N/6» на проекторе не считает служебные строки ─────────
{
  const theme = THEMES[0], pack = `stk-${theme}`
  const ts = await seed(pack, { markers: false })
  await api.answers([{ team_id: ts[0].id, question_ref: 'q-adjust-stkoff-0', round_number: 0, answer_text: 'waive', stake: 0, is_correct: true }])
  await api.session({ pack_id: pack, phase: 'answer_time', round_number: 0, question_index: 0, timer_started_at: iso(Date.now() - 3000), reveal: false })
  const pctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' })
  const pp = await pctx.newPage(); await pp.goto(`${ORIGIN}/quiz-party/#/?room=stand`); await pp.waitForSelector('.answer-time-teams', { timeout: 30000 }); await pp.waitForTimeout(4000)
  res.D = await pp.evaluate(() => [...document.querySelectorAll('.at-team')].map(e => e.textContent.trim().replace(/\s+/g, ' ')))
  await pctx.close()
  const actx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
  await actx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
  const ap = await actx.newPage(); await ap.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`); await ap.waitForSelector('.adm-footer', { timeout: 30000 }); await ap.waitForTimeout(2500)
  res.E = { markers_before: (await api.call('/api/answers')).filter(a => a.question_ref === 'q-adjust-stk-0').length }
  await ap.getByRole('button', { name: /К ОТВЕТАМ/ }).first().click(); await ap.waitForTimeout(2500)
  const st = await api.call('/api/session'); const mk = (await api.call('/api/answers')).filter(a => a.question_ref === 'q-adjust-stk-0')
  res.E.phase = st.phase; res.E.markers_after = mk.length; res.E.panel_closed = await ap.locator('.stk-pen .adm-dim').first().innerText()
  await actx.close()
}

// ───────── F. команда без единой строки штрафуется (подсказка пульта), опоздавшая — нет ─────────
{
  const theme = THEMES[0], pack = `stk-${theme}`
  await api.reset(); const ts = await api.teams(3, ['Игроки', 'Молчуны', 'Остальные'])
  const rows = []
  for (const t of [ts[0], ts[2]]) for (let i = 0; i < 6; i++) rows.push(row(t.id, pack, i, { stake: 5 - i, is_correct: true }))
  await api.answers(rows)
  await api.session({ pack_id: pack, phase: 'show_answers', round_number: 0, question_index: 0, completed_rounds: [], timer_started_at: null, reveal: false })
  const actx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
  await actx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
  const ap = await actx.newPage(); ap.on('pageerror', e => res.errors.push(`F: ${e.message}`))
  await ap.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`); await ap.waitForSelector('.stk-pen', { timeout: 30000 }); await ap.waitForTimeout(6000)
  const mk = async () => (await api.call('/api/answers')).filter(a => a.question_ref === 'q-adjust-stk-0').map(a => a.team_id)
  res.F = { markers_before_late: (await mk()).length, silent_text: await ap.locator('.stk-pen-row', { hasText: 'Молчуны' }).innerText() }
  if (SHOTS) await ap.screenshot({ path: `${SHOTS}/F-admin-noRows.png`, fullPage: true })
  const late = await api.teams(1, ['Опоздавшие']); await ap.waitForTimeout(7000)
  res.F.markers_after_late = (await mk()).length; res.F.late_has_marker = (await mk()).includes(late[0].id)
  res.F.late_text = await ap.locator('.stk-pen-row', { hasText: 'Опоздавшие' }).innerText().catch(() => 'нет строки')
  if (SHOTS) await ap.screenshot({ path: `${SHOTS}/F-admin-late.png`, fullPage: true })
  await actx.close()
}

await browser.close(); await stand.close()
console.log(JSON.stringify(res, null, 1))
// ── вердикт ──
const bad = []
for (const a of res.A) {
  // отрицательные суммы: у трёх команд −15, у одной −20; каждая встречается дважды (колонка раунда и Σ)
  const want = [-20, -20, -15, -15, -15, -15, -15, -15]
  if (JSON.stringify(a.negatives) !== JSON.stringify(want)) bad.push(`A ${a.theme} ${a.vp}: отрицательные ${a.negatives} ≠ ожидаемым ${want}`)
  if (a.clipped.length || a.hscroll > 0) bad.push(`A ${a.theme} ${a.vp}: обрезано ${a.clipped} / hscroll ${a.hscroll}`)
}
if (!(res.B.markers_written_by_closer >= 5)) bad.push(`B: закрыватель записал ${res.B.markers_written_by_closer} маркеров из 5`)
for (const k of ['m390', 'm1280']) { const m = res.B[k]; if (!m || m.err) { bad.push(`B ${k}: ${m?.err}`); continue }
  if (!m.inWindow || m.hscroll > 0) bad.push(`B ${k}: блок вылез`); for (const r of m.rows) if (r.spread > 1 || r.out) bad.push(`B ${k}: строка ${r.team} spread ${r.spread} out ${r.out}`) }
if (res.B.waive_row !== 'waive' || res.B.keep_row !== 'keep') bad.push(`B: отмена ${res.B.waive_row}/${res.B.keep_row}`)
for (const c of res.C) {
  if (c.stake_after_A !== 5 || c.stake_after_B !== 5 || c.text_after_B !== 'Мадрид') bad.push(`C ${c.theme}: ставка ${c.stake_after_A}→${c.stake_after_B}, ответ ${c.text_after_B}`)
  if (c.afterStakeB.text !== 'Мадрид' || c.afterStakeB.stake !== 4) bad.push(`C ${c.theme}: ставка со второго телефона стёрла ответ/не записалась ${JSON.stringify(c.afterStakeB)}`)
  if (!c.stakes_buttons_on_B.includes('5:sel')) bad.push(`C ${c.theme}: на втором телефоне ставка 5 не подхвачена с сервера (${c.stakes_buttons_on_B})`)
  if (!c.warn || !c.warn.inWindow || c.warn.hscroll > 0) bad.push(`C ${c.theme}: плашка ${JSON.stringify(c.warn)}`)
  if (c.wide.some(x => !x || !x.inWindow || x.hscroll > 0)) bad.push(`C ${c.theme}: плашка на 390/412 ${JSON.stringify(c.wide)}`)
  if (!c.review || !c.review.inWindow || c.review.hscroll > 0) bad.push(`C ${c.theme}: строка штрафа в разборе ${JSON.stringify(c.review)}`)
}
if (!res.D?.length || res.D.some(t => !/6\/6$/.test(t))) bad.push(`D: счётчик ответивших учёл служебные строки ${JSON.stringify(res.D)}`)
if (res.E.markers_before !== 0 || res.E.phase !== 'show_answers' || res.E.markers_after !== 5) bad.push(`E: ${JSON.stringify(res.E)}`)
if (res.F.markers_before_late !== 3 || !/нет ответов и ставок/.test(res.F.silent_text) || !/−15/.test(res.F.silent_text)) bad.push(`F: молчуны ${JSON.stringify(res.F)}`)
if (res.F.markers_after_late !== 3 || res.F.late_has_marker || !/после закрытия/.test(res.F.late_text)) bad.push(`F: опоздавшая ${JSON.stringify(res.F)}`)
if (res.errors.length) bad.push(`pageerror: ${res.errors.slice(0, 3)}`)
console.log(bad.length ? 'FAIL\n' + bad.join('\n') : 'OK')
process.exit(bad.length ? 1 : 0)
