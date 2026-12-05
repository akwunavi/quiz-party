// ═══ «Книга», финал: шаг сам не меняется, где не должен, и меняется там, где должен (10.84, ревью) ═══
// Проектор открыт С PIN ведущего (localStorage qp-local-pin) — его записи проходят, значит любой «чужой» таймер был бы виден.
// Онлайн-режим: reveal=false (так пишет finishGame) — раньше старый таймер «шоу» за 3 с прокручивал финал «Книги» вслепую.
//  A) 10 с на гонке: question_index остаётся 0 (сам шаг НЕ меняется);
//  B) гонка доиграла → сама переходит к завесе (1), дальше без флага «авто» стоит на месте 9 с;
//  C) флаг melody.fin.auto → через ~15 с после конца шага завесы переходит к раскрытию (2);
// usage: QP_BOOK_SCRATCH=… QP_BOOK_PORT=… node e2e/book/finale-auto-check.cjs [--no-build]
'use strict'
process.env.QP_BOARD_AFTER = process.env.QP_BOARD_AFTER ?? '4'
const { chromium } = require('playwright')
async function main() {
  const { startStand, ORIGIN, PIN } = await import('./stand.mjs'); const { makeApi } = await import('./scenes.mjs')
  const stand = await startStand({ noBuild: process.argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  await api.reset(); const ts = await api.teams(5)
  await api.answers(ts.flatMap((t, i) => Array.from({ length: 8 }, (_, r) => ({ team_id: t.id, question_ref: `q-paper-${r}`, round_number: r, answer_text: '', stake: ((i * 3 + r * 5) % 7) + 1 }))))
  await api.session({ pack_id: 'stand-book', phase: 'finale', round_number: 7, question_index: 0, timer_started_at: null, reveal: false })
  const browser = await chromium.launch(); const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' })
  await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e.message)))
  const step = async () => (await api.call('/api/session')).question_index
  const wait = ms => page.waitForTimeout(ms)
  await page.goto(`${ORIGIN}/quiz-party/#/?room=stand`); await page.waitForSelector('.bkf-screen', { timeout: 30000 })
  const res = {}
  await wait(10000); res.A_step_after_10s = await step()
  const t0 = Date.now(); let s = 0
  while (Date.now() - t0 < 60000 && s === 0) { await wait(1000); s = await step() }
  res.B_race_to_veil_after_s = Math.round((Date.now() - t0) / 1000) + 10; res.B_step = s
  await wait(9000); res.B_step_9s_later = await step()
  await api.session({ melody: { fin: { auto: true } } })
  const t1 = Date.now(); let s2 = s
  while (Date.now() - t1 < 40000 && s2 === s) { await wait(1000); s2 = await step() }
  res.C_auto_after_s = Math.round((Date.now() - t1) / 1000); res.C_step = s2
  res.pageerrors = errs.filter(e => !e.includes('PIN'))
  console.log(JSON.stringify(res, null, 1))
  const ok = res.A_step_after_10s === 0 && res.B_step === 1 && res.B_step_9s_later === 1 && res.C_step === 2 && res.C_auto_after_s >= 10 && res.C_auto_after_s <= 30 && !res.pageerrors.length
  console.log(ok ? 'OK' : 'FAIL')
  await browser.close(); await stand.close(); process.exit(ok ? 0 : 1)
}
main().catch(e => { console.error(e); process.exit(1) })
