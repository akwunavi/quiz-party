// ═══ «Дуэль мелодий»: правки ревью 10.132 — застревание на отрывке, повтор записи при сбое сети, аварийное «Завершить дуэль», конец треков ═══
// Стенд (порт 7611, проектор и пульт с PIN, онлайн-пакет). usage: QP_BOOK_THEME=classic QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/melody-duel/duel-review-check.cjs [--no-build]
'use strict'
process.env.QP_DUEL = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2)
const OUT = path.resolve(process.env.OUT || 'duel-review-out'); fs.mkdirSync(OUT, { recursive: true })
const NAMES = ['Мандарины и шампанское', 'Снежный барс']
async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlP = `${ORIGIN}/quiz-party/#/?room=stand`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const sess = async () => (await api.call('/api/session')).melody?.duel
  const waitFor = async (fn, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(300) } return null }
  const stage = (s, ms) => waitFor(async () => { const d = await sess(); return d && d.stage === s ? d : null }, ms)
  const pin = p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }
  const RN = 15
  const base = { pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const duel = (ids, over) => ({ round: RN, game: GAME, startScores: Object.fromEntries(ids.map(t => [t, 0])), pts: Object.fromEntries(ids.map(t => [t, 0])), circles: 3,
    schedule: [[{ teams: ids }]], circle: 0, match: 0, track: 0, stage: 'topic', bids: [], done: [], ...over })
  const open = async (ctxOpts, url) => { const c = await b.newContext({ serviceWorkers: 'block', ...ctxOpts }); await c.addInitScript(pin, PIN); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(url); return { c, p, errs } }

  // 1) трек без файла (номер за пределами раунда) на стадии listen → проектор сам «отыгрывает» и переходит к ответу
  await api.reset(); let ts = await api.teams(2, NAMES); let ids = ts.map(t => t.id)
  await api.session({ ...base, melody: { duel: duel(ids, { stage: 'listen', track: 99, turn: 0, bids: [{ team: ids[0], sec: 2 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 2 }, order: ids }) } })
  let pr = await open({ viewport: { width: 1280, height: 720 } }, urlP)
  const a1 = await stage('answering', 15000); console.log('  1) нет файла: listen →', a1 ? 'answering (дедлайн ' + a1.deadline + ')' : 'ЗАВИСЛО'); if (!a1) fail('1) матч завис на отрывке без файла')
  await pr.c.close()

  // 2) сбой сети при записи «отрывок отыгран»: первые два PATCH/POST сессии обрываются — запись повторяется сама
  await api.reset(); ts = await api.teams(2, NAMES); ids = ts.map(t => t.id)
  await api.session({ ...base, melody: { duel: duel(ids, { stage: 'listen', track: 99, turn: 0, bids: [{ team: ids[0], sec: 2 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 2 }, order: ids }) } })
  const c2 = await b.newContext({ serviceWorkers: 'block', viewport: { width: 1280, height: 720 } }); await c2.addInitScript(pin, PIN)
  let dropped = 0
  await c2.route('**/api/session**', r => { const m = r.request().method(); if (m !== 'GET' && dropped < 2) { dropped++; return r.abort('failed') } return r.continue() })
  const p2 = await c2.newPage(); await p2.goto(urlP)
  const a2 = await stage('answering', 30000); console.log('  2) обрыв сети: сброшено запросов', dropped, '→', a2 ? 'answering' : 'ЗАВИСЛО'); if (!a2) fail('2) запись не повторилась после сбоя'); if (dropped < 1) fail('2) сбой не сымитирован')
  await c2.close()

  // 3) аварийное «Завершить дуэль» на пульте: из зависшего отрывка (проектор НЕ открыт), два нажатия
  await api.reset(); ts = await api.teams(2, NAMES); ids = ts.map(t => t.id)
  await api.session({ ...base, melody: { duel: duel(ids, { stage: 'listen', track: 0, turn: 0, pts: { [ids[0]]: 2, [ids[1]]: 0 }, bids: [{ team: ids[0], sec: 2 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 2 }, order: ids }) } })
  const am = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, urlA)
  await am.p.waitForSelector('[data-testid=duel-end]', { timeout: 20000 }).catch(() => fail('3) нет кнопки «Завершить дуэль»'))
  const bb = await am.p.locator('[data-testid=duel-end]').boundingBox(); console.log('  3) кнопка:', bb && `${Math.round(bb.width)}×${Math.round(bb.height)}`); if (bb && bb.height < 40) fail('3) цель нажатия < 40 px')
  await am.p.locator('[data-testid=duel-end]').click(); await sleep(800)
  if ((await sess()).stage === 'done') fail('3) завершилось с первого нажатия, без подтверждения')
  const hint = await am.p.locator('.ui-hint').textContent().catch(() => null); if (!hint || !/ещё раз/.test(hint)) fail('3) нет объяснения при первом нажатии: ' + hint)
  await am.p.locator('[data-testid=duel-end]').click()
  const d3 = await stage('done', 8000); console.log('  3) второе нажатие →', d3 ? 'done, очки ' + JSON.stringify(d3.pts) : 'НЕТ'); if (!d3) fail('3) дуэль не завершена')
  else if (d3.pts[ids[0]] !== 2) fail('3) очки сыгранного матча пропали')
  await am.p.screenshot({ path: path.join(OUT, `${THEME}-review-done-390.png`), fullPage: true })
  const hs = await am.p.evaluate(() => document.documentElement.scrollWidth - 390); if (hs > 0) fail('3) горизонтальная прокрутка ' + hs)
  await am.c.close()

  // 4) конец треков: в раунде стенда N вопросов; матч на последнем треке → «Дальше»/«К итогам» ведёт в done, а не в трек без файла
  await api.reset(); ts = await api.teams(2, NAMES); ids = ts.map(t => t.id)
  const N = await (async () => { const pk = await api.call('/api/pack/' + PACK_ONLINE).catch(() => null); const rs = pk && (pk.rounds || pk.pack?.rounds); return rs && rs[RN] ? rs[RN].questions.filter(q => !q.hidden).length : null })()
  console.log('  4) треков в раунде дуэли:', N)
  const last = (N ?? 3) - 1
  await api.session({ ...base, melody: { duel: duel(ids, { stage: 'result', track: last, turn: 0, order: ids, win: { team: ids[0], sec: 2 }, pts: { [ids[0]]: 2, [ids[1]]: 0 }, done: [{ track: last, circle: 0, order: ids, res: [{ team: ids[0], pts: 2, correct: true }, { team: ids[1], pts: 0, correct: null }] }] }) } })
  const ad = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, urlA)
  await ad.p.waitForSelector('[data-testid=duel-main]', { timeout: 20000 })
  const kind = await ad.p.locator('[data-testid=duel-main]').getAttribute('data-kind'); console.log('  4) главная кнопка на последнем треке:', kind); if (kind !== 'to_final') fail('4) на последнем треке кнопка «' + kind + '», ждали to_final')
  await ad.p.locator('[data-testid=duel-main]').click()
  const d4 = await stage('done', 8000); console.log('  4) после нажатия →', d4 ? 'done' : 'НЕТ'); if (!d4) fail('4) не наступил done')
  await ad.c.close()
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
