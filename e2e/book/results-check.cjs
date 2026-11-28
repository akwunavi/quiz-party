// ═══ «Книга»: промежуточные результаты / финал / «вспоминаем игру» (28.11.2026) — кадры и замеры ═══
// usage: QP_BOOK_PORT=<свой> QP_BOOK_SCRATCH=<свой> NODE_PATH=/opt/node22/lib/node_modules PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers \
//        node e2e/book/results-check.cjs [--no-build] [--shots <каталог>] [--tag before|after] [--no-measure] [--vp main|all|1920x1080,…] [--only <подстрока>] [--scenes inter,final,recap]
// Сцены: inter-N (табло), final-N (итоговая таблица), recap-* (слайд «вспоминаем игру»), N ∈ {0,1,2,3,4,5,8,12,16,24}; «hard» — трудные имена, «tie» — ничьи на призовых местах.
// Замеры лежат в results-measure.cjs (если файла нет — только кадры): базовая линия ячеек ряда (разброс ≤ 1 px), ничего не за страницей/сгибом/ёлками,
// числа tabular-nums с запасом до края, строки без разрыва слов, значок команды по центру строки, подложек-плиток (.bk-tc) на этих экранах нет.
'use strict'
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const SHOTS = opt('--shots', ''), TAG = opt('--tag', 'after'), ONLY = opt('--only', ''), KINDS = opt('--scenes', 'inter,final,recap').split(','), MEASURE = !argv.includes('--no-measure')
const VPSEL = opt('--vp', 'main')
const VPS = VPSEL === 'main' ? [[1920, 1080]] : VPSEL === 'all' ? [[1920, 1080], [1366, 768], [1280, 720], [1899, 905]] : VPSEL.split(',').map(s => s.split('x').map(Number))

// имена: трудные (одно слово, 28 знаков, цифры, эмодзи, 2 строки)
const HARD = ['Ёлка', 'Самая длинная команда вечера', 'Сто двадцать пять снеговиков ⛄', 'Команда №7', 'Ёлочки 🎄🎄', 'Дед Мороз и Снегурочка и Ко', 'Му', 'Тридцать первое декабря']

/** Раунды команды: итог (с ничьими/дробными) и прирост за раунд №3 (+, −, 0, дробный). */
function perRounds(n, mode) {
  const out = []
  for (let i = 0; i < n; i++) {
    let total = mode === 'tie' ? (i < 2 ? 42.5 : i === 2 ? 40 : i < 5 ? 37.5 : 37.5 - 1.5 * (i - 4)) : 86 - i * 3.5 - (i % 3 === 0 ? 0.5 : 0)
    if (mode === 'big') total = 1234.5 - i * 20.25
    const d3 = [12, -2, 0, 1, 10.5, 6.5, 3, 0.5, 9.5, 2, -1.5, 7, 11.5, 4][i % 14]
    const r = [0, 0, 0, 0, 0, 0, 0, 0]
    r[3] = d3
    const rest = total - d3
    r[0] = Math.round(rest * 0.3 * 2) / 2; r[1] = Math.round(rest * 0.3 * 2) / 2; r[2] = Math.round((rest - r[0] - r[1]) * 2) / 2
    out.push(r)
  }
  return out
}
function rowsOf(ts, pr) {
  const rows = []
  ts.forEach((t, i) => pr[i].forEach((v, r) => rows.push({ team_id: t.id, question_ref: `q-paper-${r}`, round_number: r, answer_text: '', stake: v })))
  return rows
}
function scenes(PACK) {
  const S = []
  const IN = { phase: 'scoreboard', round_number: 3, question_index: 0, completed_rounds: [0, 1, 2, 3] }, FIN = { phase: 'finale', round_number: 7, question_index: 99 }
  const mk = (kind, id, n, mode, names, patch, runFor) => S.push({ kind, id, ready: '.sb-screen, .fin-screen, .bkr-screen', runFor,
    async setup(api) {
      await api.reset(); const ts = await api.teams(n, names)
      await api.answers(rowsOf(ts, perRounds(n, mode)))
      await api.session({ pack_id: PACK, timer_started_at: null, reveal: false, ...patch })
    } })
  for (const n of [0, 1, 2, 3, 4, 5, 8, 12, 16, 24]) {
    mk('inter', `inter-${n}`, n, 'plain', undefined, IN, 3000 + n * 2300)
    mk('final', `final-${n}`, n, 'plain', undefined, FIN, 3000 + n * 1100)
  }
  mk('inter', 'inter-tie', 8, 'tie', undefined, IN, 22000)
  mk('final', 'final-tie', 8, 'tie', undefined, FIN, 12000)
  mk('inter', 'inter-hard', 8, 'plain', HARD, IN, 22000)
  mk('final', 'final-hard', 8, 'plain', HARD, FIN, 12000)
  mk('inter', 'inter-big', 4, 'big', undefined, IN, 12000)
  mk('final', 'final-big', 4, 'big', undefined, FIN, 8000)
  // «вспоминаем игру»: шаг ретро (question_index = номер слайда), reveal=false → сценарий «шоу»
  for (const q of [0, 3, 6]) mk('recap', `recap-${q}`, 4, 'plain', undefined, { phase: 'finale', round_number: 7, question_index: q }, 2500)
  mk('recap', 'recap-long', 4, 'plain', ['Самая длинная команда вечера из третьего «Б»', 'Ёлка', 'Му', 'Санки'], { phase: 'finale', round_number: 7, question_index: 2 }, 2500)
  mk('recap', 'recap-none', 0, 'plain', undefined, { phase: 'finale', round_number: 7, question_index: 1 }, 2500)
  return S
}

;(async () => {
  const { startStand, ORIGIN, PIN } = await import('./stand.mjs'); const { makeApi } = await import('./scenes.mjs'); const { PACK_ONLINE } = await import('./make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN); const b = await chromium.launch(); let bad = 0, total = 0
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true })
  const list = scenes(PACK_ONLINE).filter(s => KINDS.includes(s.kind) && (!ONLY || ONLY.split(',').some(o => s.id === o || (o.endsWith('*') && s.id.startsWith(o.slice(0, -1))))))
  let measureFn = null
  try { measureFn = require('./results-measure.cjs') } catch { /* нет замеров (базовый прогон до правки) */ }
  for (const [w, h] of VPS) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); const p = await ctx.newPage()
    const errsPage = []; p.on('pageerror', e => errsPage.push(String(e.message)))
    for (const sc of list) {
      await sc.setup(api); await p.goto('about:blank'); await p.goto(`${ORIGIN}/quiz-party/#/?room=stand`)
      try { await p.waitForSelector(sc.ready, { timeout: 20000 }) } catch { console.log(`✗ ${sc.id} ${w}×${h}: нет ${sc.ready}`); bad++; total++; continue }
      await p.waitForTimeout(sc.runFor); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400)
      total++
      if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `${TAG}-${sc.id}-${w}x${h}.png`) })
      if (MEASURE && measureFn) {
        const r = await measureFn.measure(p, sc, { w, h })
        if (r.errs.length) bad++
        console.log(`${r.errs.length ? '✗' : '✓'} ${sc.id} ${w}×${h}: ${r.info}${r.errs.length ? '\n    ' + [...new Set(r.errs)].slice(0, 8).join('\n    ') : ''}`)
      } else console.log(`· ${sc.id} ${w}×${h} снят`)
    }
    const realErrs = errsPage.filter(e => !/нужен PIN/.test(e)); if (realErrs.length) { console.log('pageerror:', [...new Set(realErrs)].slice(0, 3)); bad++ }
    await ctx.close()
  }
  await b.close(); console.log(`\nитого: ${total} сцен, нарушений в ${bad}`); process.exit(bad ? 1 : 0)
})().catch(e => { console.error(e); process.exit(2) })
