// ═══ «Книга»: финал с раскрытием закрытых раундов — замер вёрстки ЧИСЛАМИ (10.84, HANDOFF §3gm) ═══
// Настоящий проектор на стенде (e2e/book/stand.mjs): 8 раундов, табло после 5-го (QP_BOARD_AFTER=4) → 5 открытых + 3 закрытых.
// Очки подобраны так, что лидер ОТКРЫТОГО счёта не побеждает (закрытые раунды переворачивают таблицу).
// Шаги пишутся через API стенда (сам проектор на стенде без PIN, его автопереходы получают 403) — для каждого шага ждём его полную длительность.
// Режим по умолчанию — «быстрый»: переходы CSS выключены (геометрия сразу окончательная), время страницы ускоряется page.clock.fastForward.
// --real — настоящее время (для видео; --video пишет webm→mp4).
// Замеры в каждом кадре: строки не налезают друг на друга; всё внутри безопасной области книги и не под кнопками .host-actions;
// имя помещается в рамку (нет переполнения); место · имя · счёт — одна базовая линия (разброс ≤ 1 px, строки с именем в две строки — по центру, исключаются);
// у слотов нет двух строк в одном месте; кегль имён (px) — для сравнения с макетом (44 px на 1920).
// usage: QP_BOOK_SCRATCH=… QP_BOOK_PORT=… node e2e/book/finale-check.cjs [--no-build] [--teams 6,10] [--vp 1920x1080,1280x720] [--out dir] [--real] [--video] [--strict]
'use strict'
process.env.QP_BOARD_AFTER = process.env.QP_BOARD_AFTER ?? '4'
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const OUT = path.resolve(opt('--out', 'finale-check'))
const TEAMS = opt('--teams', '6,10').split(',').map(Number)
const VPS = opt('--vp', '1920x1080,1280x720').split(',').map(s => s.split('x').map(Number))
const HARD = argv.includes('--names')
const HARD_NAMES = ['Гарри Поттер и Жопа с ручкой', 'Сверхъестественнопротиворечивая', 'Тридцать три богатыря и дядька Черномор с дружиной', 'Ёлка']   // 28, 31 (одно слово), ~50, короткое
const REAL = argv.includes('--real'), VIDEO = argv.includes('--video'), STRICT = argv.includes('--strict')
const SRC = fs.readFileSync(path.resolve(__dirname, '../../src/lib/finalePlan.ts'), 'utf8')
const T = Object.fromEntries([...SRC.match(/FIN_T = \{([\s\S]*?)\} as const/)[1].matchAll(/(\w+):\s*(\d+)/g)].map(m => [m[1], +m[2]]))

// очки: открытые раунды 0–4 — у команды i; закрытые 5–7 — тем больше, чем ниже команда по открытому счёту (последняя по открытому берёт много)
function rowsFor(ts) {
  const n = ts.length, out = []
  ts.forEach((t, i) => {
    for (let r = 0; r < 8; r++) {
      const open = r < 5
      const v = open ? Math.max(0, 9 - i + ((i * 3 + r * 5) % 3) - (r % 2)) : (i * 2 + ((i + r) % 3)) + (i === n - 1 && r === 6 ? 0.5 : 0)
      out.push({ team_id: t.id, question_ref: `q-paper-${r}`, round_number: r, answer_text: '', stake: v })
    }
  })
  return out
}
// длительности шагов — зеркало lib/finalePlan.ts (константы читаются из исходника)
const dur = (n, k) => k === 0 ? T.lead + 5 * (T.reorder + T.move + T.roundEnd)
  : k === 1 ? T.veil
    : k <= n ? T.revealMove + T.move + T.revealEnd
      : k === n + 1 ? T.suspense + 3 * (T.drum + T.partHold) + T.moveWait + T.move + T.roundEnd + T.flashHold
        : T.table

const MEASURE = `(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const base = e => { const z = document.createElement('span'); z.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
    e.insertBefore(z, e.firstChild); const y = z.getBoundingClientRect().bottom; z.remove(); return y }
  const scr = document.querySelector('.bkf-screen'); if (!scr) return { err: 'нет .bkf-screen' }
  const u = parseFloat(getComputedStyle(document.querySelector('.theme-ny_book') || document.body).getPropertyValue('--u')) || 0
  const rows = [...document.querySelectorAll('.bkf-row')]
  const stage = R(document.querySelector('.bkf-stage'))
  const acts = [...document.querySelectorAll('.host-actions button')].map(R)
  const info = rows.map(r => {
    const rk = r.querySelector('.bkf-rk'), nm = r.querySelector('.bkf-nm'), sc = r.querySelector('.bkf-sc'), fill = r.querySelector('.bkf-fill'), box = r.querySelector('.bkf-nmbox')
    const two = r.hasAttribute('data-two')
    const tr = (() => { const g = document.createRange(); g.selectNodeContents(nm); const q = g.getBoundingClientRect(); return { x: q.x, y: q.y, r: q.right, b: q.bottom } })()
    const fr = R(fill), inFill = tr.x >= fr.x - 0.5 && tr.r <= fr.r + 0.5 && tr.y >= fr.y - 0.5 && tr.b <= fr.b + 0.5
    const dl = r.querySelector('.bkf-delta'), dr = dl ? R(dl) : null
    const underDelta = !!dr && tr.r > dr.x + 0.5 && tr.x < dr.r && tr.b > dr.y && tr.y < dr.b
    const txt = e => { const g = document.createRange(); g.selectNodeContents(e); const q = g.getBoundingClientRect(); return { x: q.x, y: q.y, r: q.right, b: q.bottom } }
    const st = txt(sc), nmScore = tr.r > st.x - 2, dlScore = !!dr && dr.x < st.r + 2 && dr.r > st.x && dr.y < st.b && dr.b > st.y
    const art = R(r.querySelector('.bkf-art'))
    const bs = [base(rk), base(nm), base(sc)]
    return { nmScore, dlScore, art, scFs: parseFloat(getComputedStyle(sc).fontSize), name: nm.textContent, tone: r.dataset.tone, rect: R(r), fill: R(fill), sc: R(sc), fs: parseFloat(getComputedStyle(nm).fontSize),
      spread: two ? 0 : +(Math.max(...bs) - Math.min(...bs)).toFixed(2), two,
      overflow: nm.scrollWidth > box.clientWidth + 1 || nm.offsetHeight > box.clientHeight + 1 || !inFill || underDelta,
      why: ['sw', nm.scrollWidth, box.clientWidth, 'oh', nm.offsetHeight, box.clientHeight, 'inFill', inFill, 'ud', underDelta, 'tr', Math.round(tr.y), Math.round(tr.b), 'fill', Math.round(fr.y), Math.round(fr.b)].join(' '), rank: rk.textContent, score: sc.textContent,
      delta: r.querySelector('.bkf-delta')?.textContent ?? null }
  })
  let overlap = 0
  for (let i = 0; i < info.length; i++) for (let j = i + 1; j < info.length; j++) {
    const a = info[i].rect, o = info[j].rect; const dy = Math.min(a.b, o.b) - Math.max(a.y, o.y); if (dy > 0.5) overlap++ }
  // всё внутри безопасной области (x 250…1670 в «мокапе»): сравниваем с рамкой сцены
  const k = innerWidth / 1920 > innerHeight / 1080 ? innerHeight / 1080 : innerWidth / 1920
  const ox = (innerWidth - 1920 * k) / 2, oy = (innerHeight - 1080 * k) / 2
  const safe = { x: ox + 250 * k - 1, r: ox + 1670 * k + 1, y: oy + 134 * k - 1, b: oy + 944 * k + 1 }
  const outside = info.filter(i => i.rect.x < safe.x || i.rect.r > safe.r || i.rect.y < safe.y || i.rect.b > safe.b || i.sc.r > i.fill.r + 0.5 || i.nmScore || i.dlScore).length
  const underBtn = info.filter(i => acts.some(a => a.x < i.rect.r && a.r > i.rect.x && a.y < i.rect.b && a.b > i.rect.y)).length
  const tbl = document.querySelector('.bkf-table'), tw = document.querySelector('.bkf-tblwrap')
  let table = null
  if (tbl && tw && tw.hasAttribute('data-on')) { const t = R(tbl); table = { rect: t, inside: t.x >= safe.x && t.r <= safe.r && t.y >= safe.y && t.b <= safe.b, underBtn: acts.some(a => a.x < t.r && a.r > t.x && a.y < t.b && a.b > t.y),
    cellOverflow: [...tbl.querySelectorAll('tbody td.n')].filter(td => { const sp = td.querySelector('.bkf-tnm'); const g = document.createRange(); g.selectNodeContents(sp); const q = g.getBoundingClientRect(), c = td.getBoundingClientRect(); return q.right > c.right + 0.5 || q.bottom > c.bottom + 1.5 || q.top < c.top - 1.5 }).length, rows: tbl.rows.length, fs: parseFloat(getComputedStyle(tbl.querySelector('td')).fontSize) } }
  const head = ['.bkf-label', '.bkf-pips'].map(s => document.querySelector(s)).filter(Boolean).map(R)
  const headOverStage = head.some(h => h.b > stage.y + 1)
  const label = document.querySelector('.bkf-label'), lbox = label && label.parentElement
  return { u, n: rows.length, overlap, outside, underBtn, spreadMax: Math.max(0, ...info.map(i => i.spread)), twoLine: info.filter(i => i.two).length, nameOverflow: info.filter(i => i.overflow).length,
    scFsMin: Math.min(...info.map(i => i.scFs)), artTop: Math.min(...info.map(i => i.art.y)) - oy - 134 * k, artBottom: Math.max(...info.map(i => i.art.b)) - oy - 944 * k, fsMin: Math.min(...info.map(i => i.fs)), fsMax: Math.max(...info.map(i => i.fs)), headOverStage, labelOverflow: !!label && (label.scrollWidth > lbox.clientWidth + 1 || label.offsetHeight > lbox.clientHeight + 1),
    vig: document.querySelector('.bkf-vig')?.hasAttribute('data-on'), table, rows: info.map(i => [i.rank, i.name, i.score, i.tone, i.delta, i.overflow ? 'OVERFLOW ' + i.why : '']) }
})()`

async function main() {
  const { startStand, ORIGIN, PIN, SCRATCH } = await import('./stand.mjs'); const { makeApi } = await import('./scenes.mjs')
  fs.mkdirSync(OUT, { recursive: true })
  const stand = await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const browser = await chromium.launch(); const report = []; let bad = 0
  for (const n of TEAMS) for (const [w, h] of VPS) {
    const tag = `n${n}-${w}x${h}${HARD ? '-names' : ''}`
    await api.reset(); const ts = await api.teams(n, HARD ? Array.from({ length: n }, (_, i) => HARD_NAMES[i] ?? `Команда номер ${i + 1}`) : undefined); await api.answers(rowsFor(ts))
    await api.session({ pack_id: 'stand-book', phase: 'finale', round_number: 7, question_index: 0, timer_started_at: null, reveal: false })
    const vdir = path.join(SCRATCH, 'vid-' + tag)
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block', ...(VIDEO ? { recordVideo: { dir: vdir, size: { width: w, height: h } } } : {}) })
    const page = await ctx.newPage(); const errors = []
    page.on('pageerror', e => errors.push(String(e.stack || e.message || e).slice(0, 400)))
    if (!REAL) await page.clock.install()
    await page.goto(`${ORIGIN}/quiz-party/#/?room=stand`)
    await page.waitForSelector('.bkf-screen', { timeout: 30000 })
    await page.evaluate(() => document.fonts.ready)
    if (!REAL) await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' })
    const steps = n + 3
    const adv = async ms => { if (REAL) await page.waitForTimeout(ms); else { for (let t = 0; t < ms; t += 1000) { await page.clock.fastForward(Math.min(1000, ms - t)); await page.waitForTimeout(25) } } }
    for (let s = 0; s < steps; s++) {
      if (s > 0) { await api.session({ question_index: s }); if (REAL) await page.waitForTimeout(200); else { await page.clock.fastForward(2100); await page.waitForTimeout(500) } }
      const d = dur(n, s), samples = REAL ? [d - 400] : [Math.round(d * 0.5), d - 600]
      let at = 0
      for (const sm of samples) {
        await adv(Math.max(0, sm - at)); at = sm
        const m = await page.evaluate(MEASURE)
        const fail = m.err || m.overlap || m.outside || m.underBtn || m.spreadMax > 1 || m.nameOverflow || m.headOverStage || m.labelOverflow || (m.table && (!m.table.inside || m.table.underBtn || m.table.cellOverflow))
        if (fail) bad++
        const shot = `${tag}-s${String(s).padStart(2, '0')}-${sm === samples[samples.length - 1] ? 'end' : 'mid'}.png`
        if (sm === samples[samples.length - 1] || s === 0) await page.screenshot({ path: path.join(OUT, shot) })
        report.push({ tag, step: s, t: sm, fail: !!fail, ...m, rows: undefined, rowsDump: m.rows })
      }
    }
    const realErr = errors.filter(e => !e.includes('нужен PIN'))   // записи без PIN на стенде — штатные 403 (как у остальных экранов)
    if (realErr.length) { console.log('pageerror', tag, errors.slice(0, 3)); bad++ }
    const v = page.video(); await ctx.close()
    if (VIDEO && v) { const webm = await v.path(); const mp4 = path.join(OUT, `finale-${tag}.mp4`); spawnSync('ffmpeg', ['-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-an', mp4]); console.log('video', mp4) }
  }
  await browser.close(); await stand.close()
  fs.writeFileSync(path.join(OUT, 'finale-check.json'), JSON.stringify(report, null, 1))
  const sum = {}
  for (const r of report) { const k = r.tag; const o = sum[k] ??= { frames: 0, fails: 0, overlap: 0, outside: 0, underBtn: 0, spreadMax: 0, nameOverflow: 0, fsMin: 1e9, fsMax: 0, twoLine: 0, scFsMin: 1e9, artTop: 1e9, artBottom: -1e9 }
    o.frames++; o.fails += r.fail ? 1 : 0; o.overlap += r.overlap || 0; o.outside += r.outside || 0; o.underBtn += r.underBtn || 0; o.spreadMax = Math.max(o.spreadMax, r.spreadMax || 0)
    o.nameOverflow += r.nameOverflow || 0; o.fsMin = Math.min(o.fsMin, r.fsMin ?? 1e9); o.fsMax = Math.max(o.fsMax, r.fsMax || 0); o.twoLine = Math.max(o.twoLine, r.twoLine || 0); o.scFsMin = Math.min(o.scFsMin, r.scFsMin ?? 1e9); o.artTop = Math.min(o.artTop, r.artTop ?? 1e9); o.artBottom = Math.max(o.artBottom, r.artBottom ?? -1e9) }
  console.log(JSON.stringify(sum, null, 1)); console.log('BAD', bad, 'steps frames', report.length)
  if (STRICT && bad) process.exit(1)
}
main().catch(e => { console.error(e); process.exit(1) })
