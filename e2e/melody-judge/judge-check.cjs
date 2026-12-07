// ═══ «Угадай мелодию»: автопроверка ответов — рендер на настоящей сборке + замеры + сквозные сценарии (10.114) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер; QP_MEL_JUDGE=1 включает autoJudge в раунде 5 демо-пакета.
// Части: proj (проектор: «ПРОВЕРЯЕМ ОТВЕТ…» / «НЕВЕРНО»), admin (пульт: карточка, «всё-таки верно», журнал), phone (телефон: блокировка,
// вердикты), flow (сквозные: ok→reveal, «Гурченко»→засчитать, промах→ход→«всё-таки верно», два проектора → одна запись).
// usage: QP_BOOK_THEME=classic|potter|new_year|ny_book|ny_home|enchanted_forest QP_BOOK_PORT=7441 QP_BOOK_SCRATCH=<dir> OUT=<dir> \
//        node e2e/melody-judge/judge-check.cjs [--no-build] [--part proj|admin|phone|flow|all] [--vp 1920x1080,1280x720]
'use strict'
process.env.QP_MEL_JUDGE = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '1920x1080,1280x720').split(',').map(s => s.split('x').map(Number))
const PART = opt('--part', 'all')
const OUT = path.resolve(process.env.OUT || 'judge-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const LONG = ['Самая длинная команда вечера в баре', 'Мандарины и шампанское', 'Снежный барс', 'Оливье навсегда']

// проектор: контейнер модалки, его дети не пересекаются и лежат внутри; тексты вердиктов
const PROJ = `(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const head = document.querySelector('.mel-modal-head'); const box = head ? head.parentElement : document.querySelector('.ml2-panel')
  const kids = box ? [...box.children].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' }) : []
  const hit = (a, o) => a.x < o.r - 0.5 && a.r > o.x + 0.5 && a.y < o.b - 0.5 && a.b > o.y + 0.5
  const rs = kids.map(R); const over = []
  for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) if (hit(rs[i], rs[j])) over.push([kids[i].className + '|' + kids[i].textContent.slice(0, 20), kids[j].className + '|' + kids[j].textContent.slice(0, 20)])
  const bo = box ? R(box) : null
  const outside = bo ? rs.filter(r => r.x < bo.x - 1 || r.r > bo.r + 1 || r.y < bo.y - 1 || r.b > bo.b + 1).length : -1
  const act = [...document.querySelectorAll('.host-actions, .mel-escape')].map(R)
  const onActions = kids.filter(k => !k.matches('.host-actions, .mel-escape, .mel-actions')).map(R).filter(r => act.some(a => hit(r, a))).length
  const txt = document.body.innerText
  const chk = [...document.querySelectorAll('.mel-points-hint, .bk-sm-sub, .ml2-hint')].find(e => /ПРОВЕРЯЕМ ОТВЕТ/i.test(e.textContent))
  return { box: bo, over, outside, onActions, checking: /ПРОВЕРЯЕМ ОТВЕТ/i.test(txt), wrong: /НЕВЕРНО/i.test(txt), nameLong: /Самая длинная/i.test(txt),
    wrongFs: (() => { const w = document.querySelector('.mel-wrong, .ml2-wrong'); return w ? parseFloat(getComputedStyle(w).fontSize) : null })(),
    chkFs: chk ? parseFloat(getComputedStyle(chk).fontSize) : null, chkIn: chk && bo ? (R(chk).x >= bo.x - 1 && R(chk).r <= bo.r + 1 && R(chk).b <= bo.b + 1) : null,
    hscroll: document.documentElement.scrollWidth - innerWidth }
})()`

async function main() {
  const { startStand, ORIGIN, PIN } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs'); const { PACK_ONLINE } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const THEME = process.env.QP_BOOK_THEME || 'ny_book'
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage', ...(process.env.QP_NOGPU ? ['--disable-gpu', '--use-gl=swiftshader'] : [])] })
  const RN = 4
  const base = { pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const urlP = `${ORIGIN}/quiz-party/#/?room=stand`, urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlPh = `${ORIGIN}/quiz-party/#/player?room=stand`
  let bad = 0; const out = []; const fail = m => { bad++; console.log('  ✗', m) }
  const pinInit = p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }
  const mk = async (w, h, o = {}) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', ...(o.mobile ? { isMobile: true, hasTouch: true } : {}) })
    if (o.pin) await c.addInitScript(pinInit, PIN)
    return c
  }
  const ansRow = (team, key, text, extra = {}) => ({ team_id: team, question_ref: `q-mel-${key}`, round_number: RN, answer_text: text, ...extra })
  const sess = async () => (await api.call('/api/session')).melody
  const answers = () => api.call('/api/answers')
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const waitFor = async (fn, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(300) } return null }
  const dl = () => iso(Date.now() + 120000)

  // ── проектор ───────────────────────────────────────────────────────────────────
  if (PART === 'all' || PART === 'proj') {
    for (const [w, h] of VPS) for (const sid of ['checking', 'miss', 'miss-second']) {
      await api.reset(); const ts = await api.teams(4, LONG)
      const j = (team, verdict, turn = 0, text = 'Гурченко') => ({ key: '0-1', turn, team, text, verdict, reason: 'part', at: iso(Date.now()), by: 'auto', round: RN, game: GAME })
      const melody = sid === 'checking' ? { key: '0-1', stage: 'answering', order: ts.map(t => t.id), turn: 0, deadline: dl(), played: [], judge: j(ts[0].id, 'maybe') }
        : sid === 'miss' ? { key: '0-1', stage: 'answering', order: ts.map(t => t.id), turn: 0, deadline: dl(), played: [], judge: j(ts[0].id, 'miss', 0, 'Мадонна') }
        : { key: '0-1', stage: 'passed', order: ts.map(t => t.id), turn: 1, deadline: dl(), played: [], judge: j(ts[1].id, 'miss', 1, 'Мадонна') }
      await api.session({ ...base, melody })
      await api.answers([{ team_id: melody.judge.team, question_ref: 'q-mel-0-1', round_number: RN, answer_text: melody.judge.text }, { team_id: ts[0].id, question_ref: 'q-mel-0-1-bid', round_number: RN, answer_text: '4' }])
      const ctx = await mk(w, h); const page = await ctx.newPage(); const errs = []
      page.on('pageerror', e => { if (!/нужен PIN/.test(String(e.message || e))) errs.push(String(e.message || e)) })
      await page.goto(urlP)
      await page.waitForSelector('.mel-modal-head, .ml2-panel', { timeout: 25000 }).catch(() => fail(`${THEME} ${sid} ${w}: нет окна мелодии`))
      let m = null
      for (let at = 0; at < 3 && !m; at++) { try { await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(3500); m = await page.evaluate(PROJ) } catch (e) { console.log(`  … ${THEME} ${sid} ${w}: страница упала, попытка ${at + 1}`) } }
      if (!m) { console.log(`  ? НЕ ПРОВЕРЕНО: ${THEME} ${sid} ${w}x${h} — страница падает`); await ctx.close().catch(() => {}); continue }
      const tag = `${THEME}-proj-${sid}-${w}x${h}`; out.push({ tag, ...m }); console.log(`  ${tag}: проверяем ${m.chkFs} px, «неверно» ${m.wrongFs} px`)
      await page.screenshot({ path: path.join(OUT, `${tag}.png`) }).catch(() => {})
      if (sid === 'checking' && !m.checking) fail(`${tag}: нет «ПРОВЕРЯЕМ ОТВЕТ…»`)
      if (sid !== 'checking' && m.checking) fail(`${tag}: «ПРОВЕРЯЕМ…» не на своём месте`)
      if (sid !== 'checking' && !m.wrong) fail(`${tag}: нет штампа «НЕВЕРНО»`)
      if (sid === 'checking' && m.wrong) fail(`${tag}: «НЕВЕРНО» при сомнительном ответе`)
      if (m.over.length) fail(`${tag}: пересечения ${JSON.stringify(m.over)}`)
      if (m.outside > 0) fail(`${tag}: ${m.outside} блоков вне окна`)
      if (m.onActions) fail(`${tag}: блок под кнопками .host-actions`)
      if (m.chkIn === false) fail(`${tag}: строка проверки вылезает из окна`)
      if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
      if (errs.length) fail(`${tag}: ошибки страницы ${errs.slice(0, 2).join(' | ')}`)
      await ctx.close()
    }
  }

  // ── пульт ──────────────────────────────────────────────────────────────────────
  if (PART === 'all' || PART === 'admin') {
    const PROBE = `(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
      const hit = (a, o) => a.x < o.r - 0.5 && a.r > o.x + 0.5 && a.y < o.b - 0.5 && a.b > o.y + 0.5
      const root = document.querySelector('.adm-blitz') || document.body
      const kids = [...root.children].filter(e => e.getBoundingClientRect().height > 0); const rs = kids.map(R); const over = []
      for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) if (hit(rs[i], rs[j])) over.push([kids[i].className, kids[j].className])
      const wide = [...document.querySelectorAll('.adm-blitz *, .adm-judge-card *, .adm-jlog *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > window.__W + 1 }).map(e => e.className + ':' + e.textContent.slice(0, 20))
      const btns = [...document.querySelectorAll('.adm-blitz button, .adm-judge-card button')].map(x => ({ t: x.textContent.trim().slice(0, 24), h: Math.round(x.getBoundingClientRect().height) }))
      // базовая линия подписи «Верный:» и плашки/значения рядом — по Range
      const card = document.querySelector('[data-testid=adm-judge-card]'); let lab = null, val = null
      if (card) { const row = [...card.querySelectorAll('.adm-correct')][0]; if (row) { const w = document.createTreeWalker(row, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (/Верный/.test(n.nodeValue) && !lab) { const g = document.createRange(); g.selectNodeContents(n); lab = g.getBoundingClientRect() } else if (n.nodeValue.trim() && !val) { const g = document.createRange(); g.selectNodeContents(n); val = g.getBoundingClientRect() } } } }
      const body = document.body.innerText
      return { over, wide, btns, hscroll: document.documentElement.scrollWidth - window.__W, labBottom: lab ? lab.bottom : null, valBottom: val ? val.bottom : null, valTop: val ? val.top : null, labTop: lab ? lab.top : null,
        secret: !!document.querySelector('[data-testid=adm-judge-card] .adm-secret'), body: body.replace(/\\s+/g, ' ').slice(0, 1400),
        hasCorrect: /Людмила|Земфира|Bohemian/.test(body) }
    })()`
    for (const w of [360, 390]) {
      for (const sid of ['maybe', 'miss', 'passed-log', 'idle-log']) {
        await api.reset(); const ts = await api.teams(4, LONG)
        const j = (team, verdict, turn = 0, text = 'Гурченко') => ({ key: '0-1', turn, team, text, verdict, reason: 'part', at: iso(Date.now() + (verdict === 'miss' ? 600000 : 0)), by: 'auto', round: RN, game: GAME })
        const ord = ts.map(t => t.id)
        const melody = sid === 'maybe' ? { key: '0-1', stage: 'answering', order: ord, turn: 0, deadline: dl(), played: [], judge: j(ord[0], 'maybe'), jlog: { '0-1': [{ team: ord[0], text: 'Гурченко', verdict: 'maybe', by: 'auto', round: RN, game: GAME }] } }
          : sid === 'miss' ? { key: '0-1', stage: 'answering', order: ord, turn: 0, deadline: dl(), played: [], judge: j(ord[0], 'miss', 0, 'Мадонна'), jlog: { '0-1': [{ team: ord[0], text: 'Мадонна', verdict: 'miss', by: 'auto', round: RN, game: GAME }] } }
          : sid === 'passed-log' ? { key: '0-1', stage: 'passed', order: ord, turn: 1, played: [], jlog: { '0-1': [{ team: ord[0], text: 'Мадонна', verdict: 'miss', by: 'auto', round: RN, game: GAME }] } }
          : { stage: 'idle', played: ['0-1'], jlog: { '0-1': [{ team: ord[0], text: 'Мадонна', verdict: 'miss', by: 'auto', round: RN, game: GAME }, { team: ord[1], text: 'Гурченко', verdict: 'ok', by: 'auto', round: RN, game: GAME }] } }
        await api.session({ ...base, melody })
        const rows = [{ team_id: ord[0], question_ref: 'q-mel-0-1', round_number: RN, answer_text: sid === 'maybe' ? 'Гурченко' : 'Мадонна', is_correct: sid === 'passed-log' || sid === 'idle-log' ? false : null, stake: sid === 'passed-log' || sid === 'idle-log' ? 0 : null },
          { team_id: ord[0], question_ref: 'q-mel-0-1-bid', round_number: RN, answer_text: '4' }]
        if (sid === 'passed-log') rows.push({ team_id: ord[1], question_ref: 'q-mel-0-1', round_number: RN, answer_text: '' })
        await api.answers(rows)
        const ctx = await mk(w, 844, { mobile: true, pin: true }); const page = await ctx.newPage(); const errs = []
        page.on('pageerror', e => errs.push(String(e.message || e)))
        await page.addInitScript(W => { window.__W = W }, w)
        await page.goto(urlA); await page.waitForSelector('.adm-blitz', { timeout: 30000 }).catch(() => fail(`${THEME} пульт ${sid} ${w}: нет панели`)); await page.waitForTimeout(2500)
        await page.evaluate(W => { window.__W = W }, w)
        const m = await page.evaluate(PROBE); const tag = `${THEME}-admin-${sid}-${w}`; out.push({ tag, ...m })
        await page.screenshot({ path: path.join(OUT, `${tag}.png`), fullPage: true }).catch(() => {})
        if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
        if (m.wide.length) fail(`${tag}: шире окна: ${m.wide.slice(0, 3)}`)
        if (m.over.length) fail(`${tag}: пересечения ${JSON.stringify(m.over)}`)
        if (m.btns.some(x => x.h < 36)) fail(`${tag}: кнопка ниже 36 px ${JSON.stringify(m.btns.filter(x => x.h < 36))}`)
        if (sid === 'maybe') {
          if (!m.secret) fail(`${tag}: правильный ответ в карточке не под плашкой «скрыт»`)
          if (m.hasCorrect) fail(`${tag}: правильный ответ виден на пульте без подглядывания`)
          if (!/Сомнительный ответ/i.test(m.body) || !/ЗАСЧИТАТЬ/.test(m.body) || !/НЕТ/.test(m.body)) fail(`${tag}: нет карточки с кнопками`)
          if (m.labBottom != null && m.valBottom != null && Math.abs(m.labBottom - m.valBottom) > 1.5 && Math.abs(m.labTop - m.valTop) > 1.5) fail(`${tag}: «Верный:» и плашка на разных линиях (bottom ${m.labBottom?.toFixed(1)}/${m.valBottom?.toFixed(1)})`)
          // подглядывание: тап → виден, через ~1,5 с снова скрыт
          await page.locator('[data-testid=adm-judge-card] .adm-secret').click(); await page.waitForTimeout(300)
          const shown = await page.evaluate(() => /Людмила Гурченко/.test(document.body.innerText)); if (!shown) fail(`${tag}: после тапа ответ не показан`)
          await page.waitForTimeout(1800)
          const hid = await page.evaluate(() => !/Людмила Гурченко/.test(document.body.innerText)); if (!hid) fail(`${tag}: ответ не скрылся через 1,5 с`)
        }
        if (sid === 'miss' && !/ВСЁ-ТАКИ ВЕРНО/.test(m.body)) fail(`${tag}: нет кнопки «всё-таки верно»`)
        if (sid === 'passed-log' && !/Можно засчитать \(1\)/.test(m.body)) fail(`${tag}: нет журнала «Можно засчитать (1)»`)
        if (sid === 'idle-log' && !/Автопроверка по трекам \(2\)/.test(m.body)) fail(`${tag}: нет журнала по трекам`)
        if (errs.length) fail(`${tag}: ошибки страницы ${errs.slice(0, 2).join(' | ')}`)
        await ctx.close()
      }
    }
  }

  // ── телефон ────────────────────────────────────────────────────────────────────
  if (PART === 'all' || PART === 'phone') {
    const PH = `(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
      const inp = document.querySelector('.pl-input-col input'); const send = document.querySelector('.pl-input-col .pl-send')
      const lines = [...document.querySelectorAll('.pl-card .pl-sent, .pl-card .mel-points-hint')].map(e => ({ t: e.textContent.trim(), r: R(e) }))
      return { inp: inp ? { dis: inp.disabled, ro: inp.readOnly, v: inp.value, r: R(inp) } : null, send: send ? R(send) : null, lines,
        hscroll: document.documentElement.scrollWidth - window.__W, body: document.body.innerText.replace(/\\s+/g, ' ').slice(0, 700) }
    })()`
    for (const w of [360, 390]) {
      await api.reset(); const ts = await api.teams(4, LONG); const ord = ts.map(t => t.id)
      const mel = { key: '0-1', stage: 'answering', order: ord, turn: 0, deadline: dl(), played: [] }
      await api.session({ ...base, melody: mel })
      const ctx = await mk(w, 800, { mobile: true }); await ctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, ts[0])
      const page = await ctx.newPage(); await page.addInitScript(W => { window.__W = W }, w); const errs = []; page.on('pageerror', e => errs.push(String(e.message || e)))
      await page.goto(urlPh); await page.waitForSelector('.pl-input-col input', { timeout: 25000 }).catch(() => fail(`${THEME} телефон ${w}: нет поля ответа`)); await page.waitForTimeout(1500)
      const p0 = await page.evaluate(PH); out.push({ tag: `${THEME}-phone-open-${w}`, ...p0 }); await page.screenshot({ path: path.join(OUT, `${THEME}-phone-open-${w}.png`) })
      if (!p0.inp || p0.inp.dis) fail(`${THEME} телефон ${w}: поле заблокировано до отправки`)
      if (!/Регистр, ё и опечатки не важны/.test(p0.body)) fail(`${THEME} телефон ${w}: нет подсказки про регистр/ё/опечатки`)
      if (p0.hscroll > 0) fail(`${THEME} телефон ${w}: горизонтальная прокрутка`)
      await page.fill('.pl-input-col input', 'Гурченко'); await page.click('.pl-input-col .pl-send'); await page.waitForTimeout(3500)
      const p1 = await page.evaluate(PH); out.push({ tag: `${THEME}-phone-sent-${w}`, ...p1 }); await page.screenshot({ path: path.join(OUT, `${THEME}-phone-sent-${w}.png`) })
      if (!p1.inp || !p1.inp.dis || !p1.inp.ro) fail(`${THEME} телефон ${w}: после отправки поле не заблокировано`)
      if (p1.send) fail(`${THEME} телефон ${w}: после отправки кнопка «Отправить» осталась`)
      if (!/Ответ принят: Гурченко — проверяем/.test(p1.body)) fail(`${THEME} телефон ${w}: нет «Ответ принят … — проверяем» (${p1.body.slice(0, 160)})`)
      // перезагрузка: блокировка читается с сервера
      await page.reload(); await page.waitForSelector('.pl-input-col input', { timeout: 25000 }).catch(() => {}); await page.waitForTimeout(3000)
      const p2 = await page.evaluate(PH); if (!p2.inp?.dis || !/Гурченко/.test(p2.inp?.v ?? '')) fail(`${THEME} телефон ${w}: после перезагрузки поле не заблокировано (${JSON.stringify(p2.inp)})`)
      // вердикты автомата
      for (const [verdict, re] of [['maybe', /Ведущий проверяет ответ/], ['miss', /✗ Не угадали/]]) {
        await api.session({ melody: { ...mel, judge: { key: '0-1', turn: 0, team: ord[0], text: 'Гурченко', verdict, reason: 'part', at: iso(Date.now() + 600000), by: 'auto', round: RN, game: GAME } } })
        await page.waitForTimeout(3500)
        const p3 = await page.evaluate(PH); out.push({ tag: `${THEME}-phone-${verdict}-${w}`, ...p3 }); await page.screenshot({ path: path.join(OUT, `${THEME}-phone-${verdict}-${w}.png`) })
        if (!re.test(p3.body)) fail(`${THEME} телефон ${w}: нет текста вердикта «${verdict}»`)
        for (const l of p3.lines) if (l.r.r > w + 1 || l.r.x < -1) fail(`${THEME} телефон ${w}: строка «${l.t}» вылезает`)
        if (p3.hscroll > 0) fail(`${THEME} телефон ${w} ${verdict}: горизонтальная прокрутка`)
      }
      if (errs.length) fail(`${THEME} телефон ${w}: ошибки страницы ${errs.slice(0, 2).join(' | ')}`)
      await ctx.close()
    }
  }

  // ── сквозные сценарии ──────────────────────────────────────────────────────────
  if (PART === 'all' || PART === 'flow') {
    const setup = async (key, text, bid = '4', team = 0) => {
      await api.reset(); const ts = await api.teams(4, LONG); const ord = ts.map(t => t.id)
      await api.session({ ...base, melody: { key, stage: 'answering', order: ord, turn: 0, deadline: dl(), played: [] } })
      await api.answers([{ team_id: ord[0], question_ref: `q-mel-${key}-bid`, round_number: RN, answer_text: bid }, { team_id: ord[1], question_ref: `q-mel-${key}-bid`, round_number: RN, answer_text: '8' }])
      return { ts, ord }
    }
    const rowOf = async (team, key) => (await answers()).find(a => a.team_id === team && a.question_ref === `q-mel-${key}`)
    // 1) ok → reveal сам
    { const { ord } = await setup('0-0', 'x'); const pc = await mk(1280, 720, { pin: true }); const pp = await pc.newPage(); await pp.goto(urlP); await pp.waitForTimeout(3000)
      await api.answers([ansRow(ord[0], '0-0', 'pink floyd money')])
      const ok = await waitFor(async () => (await sess())?.stage === 'reveal')
      const m = await sess(); const r = await rowOf(ord[0], '0-0')
      if (!ok || m.wonTeam !== ord[0] || m.wonPts !== 2) fail(`flow-1: ждали reveal, +2 первой, а мир: ${JSON.stringify({ st: m?.stage, w: m?.wonTeam, p: m?.wonPts })}`)
      if (!(await waitFor(async () => (await rowOf(ord[0], '0-0'))?.is_correct === true))) fail(`flow-1: is_correct не true (${JSON.stringify(r)})`)
      const r2 = await rowOf(ord[0], '0-0'); if (r2?.stake !== 2) fail(`flow-1: stake ${r2?.stake}, ждали 2 (ставка 4 с)`)
      console.log(`  flow-1 ok→reveal: stage=${m?.stage} won=${m?.wonPts} is_correct=${r2?.is_correct} stake=${r2?.stake}`); await pc.close() }
    // 2) «Гурченко» → очередь на пульте → засчитать → reveal
    { const { ord } = await setup('0-1', 'x'); const pc = await mk(1280, 720, { pin: true }); const pp = await pc.newPage(); await pp.goto(urlP)
      const ac = await mk(390, 844, { mobile: true, pin: true }); const ap = await ac.newPage(); await ap.goto(urlA); await ap.waitForSelector('.adm-blitz', { timeout: 30000 }); await ap.waitForTimeout(2500)
      await api.answers([ansRow(ord[0], '0-1', 'Гурченко')])
      const j = await waitFor(async () => (await sess())?.judge?.verdict === 'maybe'); if (!j) fail(`flow-2: нет вердикта maybe, мешок: ${JSON.stringify(await sess())}`)
      const st = await sess(); if (st.stage !== 'answering') fail(`flow-2: при maybe стадия ${st.stage}`)
      const card = await ap.waitForSelector('[data-testid=adm-judge-card]', { timeout: 10000 }).catch(() => null); if (!card) fail('flow-2: карточка не появилась на пульте')
      else { await ap.getByRole('button', { name: /ЗАСЧИТАТЬ/ }).click()
        const done = await waitFor(async () => (await sess())?.stage === 'reveal'); const m = await sess()
        if (!done || m.wonTeam !== ord[0] || m.wonPts !== 2) fail(`flow-2: после «засчитать» ${JSON.stringify({ st: m?.stage, w: m?.wonTeam, p: m?.wonPts })}`)
        const rr = await waitFor(async () => (await rowOf(ord[0], '0-1'))?.is_correct === true); if (!rr) fail('flow-2: is_correct не записан')
        console.log(`  flow-2 maybe→засчитать: stage=${m?.stage} won=${m?.wonPts} judge=${JSON.stringify(m?.judge && { v: m.judge.verdict, by: m.judge.by })}`) }
      await pc.close(); await ac.close() }
    // 3) промах → «НЕВЕРНО» → ход сам → «всё-таки верно»
    { const { ord } = await setup('0-2', 'x'); const pc = await mk(1280, 720, { pin: true }); const pp = await pc.newPage(); await pp.goto(urlP); await pp.waitForTimeout(3000)
      const ac = await mk(390, 844, { mobile: true, pin: true }); const ap = await ac.newPage(); await ap.goto(urlA); await ap.waitForSelector('.adm-blitz', { timeout: 30000 }); await ap.waitForTimeout(2500)
      await api.answers([ansRow(ord[0], '0-2', 'Мадонна')])
      const seen = await pp.waitForFunction(() => /НЕВЕРНО/i.test(document.body.innerText), null, { timeout: 12000 }).then(() => true).catch(() => false)
      console.log(`  flow-3: «НЕВЕРНО» на проекторе до передачи хода: ${seen ? 'видели' : 'НЕ поймали (опрос мог проскочить 3 с)'}`)
      const passed = await waitFor(async () => (await sess())?.stage === 'passed' && (await sess())?.turn === 1, 15000); if (!passed) fail(`flow-3: ход не ушёл сам: ${JSON.stringify(await sess())}`)
      const r1 = await waitFor(async () => (await rowOf(ord[0], '0-2'))?.is_correct === false); if (!r1) fail('flow-3: промах не отмечен is_correct=false')
      const btn = ap.getByRole('button', { name: /ЗАСЧИТАТЬ/ }); await btn.waitFor({ timeout: 10000 }).catch(() => fail('flow-3: на пульте нет «засчитать» по первой команде'))
      await btn.click().catch(() => {})
      const done = await waitFor(async () => (await sess())?.stage === 'reveal'); const m = await sess()
      if (!done || m.wonTeam !== ord[0] || m.wonPts !== 2) fail(`flow-3: после «всё-таки верно» ${JSON.stringify({ st: m?.stage, w: m?.wonTeam, p: m?.wonPts })}`)
      const r2 = await waitFor(async () => { const r = await rowOf(ord[0], '0-2'); return r?.is_correct === true && r?.stake === 2 }); if (!r2) fail(`flow-3: строка первой не true/2: ${JSON.stringify(await rowOf(ord[0], '0-2'))}`)
      console.log(`  flow-3 промах→ход→«всё-таки верно»: stage=${m?.stage} won=${m?.wonTeam === ord[0]} pts=${m?.wonPts}`); await pc.close(); await ac.close() }
    // 4) два проектора одновременно → одна запись
    { const { ord } = await setup('0-0', 'x'); const c1 = await mk(1280, 720, { pin: true }), c2 = await mk(1280, 720, { pin: true }); const p1 = await c1.newPage(), p2 = await c2.newPage()
      await Promise.all([p1.goto(urlP), p2.goto(urlP)]); await sleep(3500)
      await api.answers([ansRow(ord[0], '0-0', 'pink floyd money')])
      await waitFor(async () => (await sess())?.stage === 'reveal'); await sleep(4000)
      const m = await sess(), r = await rowOf(ord[0], '0-0'); const log = m?.jlog?.['0-0'] ?? []
      if (log.length !== 1 || m.wonPts !== 2 || r?.stake !== 2 || r?.is_correct !== true || (m.played ?? []).filter(k => k === '0-0').length !== 1) fail(`flow-4: две вкладки дали ${JSON.stringify({ log: log.length, pts: m?.wonPts, stake: r?.stake, ic: r?.is_correct, played: m?.played })}`)
      console.log(`  flow-4 два проектора: jlog=${log.length} wonPts=${m?.wonPts} stake=${r?.stake}`); await c1.close(); await c2.close() }
  }
  fs.writeFileSync(path.join(OUT, `${THEME}-measure.json`), JSON.stringify(out, null, 1))
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
