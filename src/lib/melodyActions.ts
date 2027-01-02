// ═══ «Угадай мелодию»: запись состояния ═══
// Чистые переходы — в lib/melody.ts (их гоняют тесты); здесь запись.
// 9.61 (HANDOFF §3bw): бо́льшая часть записи переведена на защищённую
// (CAS) запись через lib/sessionBag.ts — условие проверяется на СВЕЖЕМ
// состоянии перед каждой попыткой, а не только один раз в замыкании
// эффекта, как раньше (freshMelodyOrAbort/bidsAdvancingRef, удалены).
import { getRoomId } from './room'
import { room } from './transport'
import { guardMelody, melodyMatches, melodyPass, melodyPoints, melodyReveal } from './melody'
import { starMultFor, starPoints } from './melodyStars'
import { melodyStakeOnMark } from './melodyAuction'
import { updateMelodyBag, type BagFn, type SessionGuard } from './sessionBag'
import { serverIso } from './serverClock'
import { bidSecFromAnswers, currentJudge, judgeMatches, judgeScopeOf, withHostJudge, withJudge, type JudgeEntry } from './melodyJudgeFlow'
import type { JudgeResult } from './melodyJudge'
import type { Answer, GameState, MelodyState } from '../types/quiz'

import { STALE_CLICK } from './actionStatus'
import { melodyGuard } from './melodyGuard'

// Ключ трека (например, 0-0) может повторяться в другой игре и другом
// раунде. После конфликта версии перепроверяем и экран, и действие.
function updateTrack(base: GameState, fn: BagFn) {
  return updateMelodyBag(base, fn, 3, melodyGuard(base))
}

function isTrackAnswer(gs: GameState, answer: Answer) {
  return answer.game_id === gs.game_id && answer.round_number === gs.round_number &&
    !!gs.melody?.key && answer.question_ref === 'q-mel-' + gs.melody.key
}

function sameTurn(gs: GameState, current: MelodyState, answer?: Answer) {
  const origin = gs.melody ?? {}
  if (answer && !isTrackAnswer(gs, answer)) return false
  const turn = origin.turn ?? 0
  if (!melodyMatches(current, { key: origin.key, stage: ['answering', 'passed'], turn })) return false
  const team = current.order?.[turn]
  // До появления очереди у некоторых сохранений нет order.
  return origin.order?.[turn] === team && (!answer || !current.order || team === answer.team_id)
}

/** Устаревший автопереход пропускаем. Когда передана проверка сессии,
 * исчерпание попыток CAS передаём планировщику повторов. */
export async function updateMelody(gs: GameState | null, fn: BagFn, guard?: SessionGuard): Promise<void> {
  const result = await updateMelodyBag(gs, fn, 3, guard ?? (gs ? melodyGuard(gs) : undefined))
  if (guard && result.status === 'conflict') throw new Error(STALE_CLICK)
}

/** Для явных кликов ведущего (Р2): устаревшая кнопка обязана СКАЗАТЬ об
 *  этом, а не молчать — бросает читаемую ошибку, которую подхватывает
 *  runAction (AdminPage) или локальный catch (проектор). */
export async function melodyClick(gs: GameState | null, fn: BagFn): Promise<void> {
  if (!gs) throw new Error(STALE_CLICK)
  const r = await updateTrack(gs, fn)
  if (r.status === 'skipped' || r.status === 'conflict') {
    throw new Error(STALE_CLICK)
  }
}

/** Вердикт по ответу на трек. Один вызов на проектор и на пульт ведущего:
 *  очки считает melodyPoints, стадию — melodyReveal, копий формулы нет.
 *
 *  9.62 (HANDOFF §3bx, находка 3): порядок операций ОБЯЗАН быть «сначала
 *  CAS-переход, потом patchAnswer» — раньше было наоборот, и устаревшая
 *  кнопка (ход уже ушёл другой команде на другом экране) успевала
 *  необратимо испортить чужой ответ ДО того, как CAS отклонял саму
 *  попытку. Очки считаются ВНУТРИ условия — на том же `cur`, на котором
 *  реально прошла запись, а не на устаревшем внешнем снимке `gs`. */
export async function gradeMelody(gs: GameState, ans: Answer, correct: boolean,
  bidSec: number): Promise<void> {
  let appliedPts = 0
  const r = await updateTrack(gs, cur => {
    if (!sameTurn(gs, cur, ans)) return null
    // Очки — ОДНА формула на ручную и автоматическую оценку (melodyGradePoints), на СВЕЖЕМ cur внутри условия.
    const pts = correct ? melodyGradePoints(cur, ans.team_id, bidSec, gs.round_number, gs.game_id) : 0
    appliedPts = pts
    // автопроверка включена и по этому ответу был вердикт — решение ведущего перекрывает его (и попадает в журнал)
    const base = withHostJudge(cur, correct ? 'ok' : 'miss', judgeScopeOf(gs))
    // верно — показываем результат и кто забрал; неверно — просто снимаем
    // время и ждём, пока ведущий передаст ход
    return correct ? melodyReveal(base, pts, ans.team_id) : { ...base, answerClosed: true, deadline: undefined }
  })
  if (r.status === 'skipped' || r.status === 'conflict') {
    throw new Error(STALE_CLICK)
  }
  await room.patchAnswer(ans.id, { is_correct: correct, stake: appliedPts })
}

/** Очки за верный ответ на трек: секунды из лота СВЕЖЕГО `cur` (засчитанные: топ-ставка сверх лимита = 6), иначе переданная
 *  ставка; `melodyPoints` (2/1 — первая команда, 0,5 — вторая) и множитель звёздной плитки (10.88). ОДНА формула на `gradeMelody`
 *  и автопроверку (10.114) — второй копии нет. `first` — принудительно «как первая» (перебить промах первой команды после
 *  передачи хода): иначе по `cur.turn`. */
export function melodyGradePoints(cur: MelodyState, teamId: string, bidSec: number,
  round: number, game: string, first?: boolean): number {
  // «Звёздная» плитка (10.88): множитель берётся из СВЕЖЕГО cur и применяется к БАЗОВЫМ очкам — повтор CAS-попытки
  // пересчитывает с нуля, а не умножает уже умноженное. Умножается весь выигрыш плитки, в том числе ½ второй команды.
  // В `stake` уходит готовое число, `totals.ts` про звёзды не знает.
  // 10.91: секунды — из лота СВЕЖЕГО cur, а не из локальных ставок экрана, которые могли устареть; лота нет (правила
  // выключены / старая игра) — переданная ставка, как раньше
  const sec = cur.lot && cur.lot.key === cur.key && cur.lot.eff[teamId] !== undefined ? cur.lot.eff[teamId] : bidSec
  return starPoints(melodyPoints(sec, first ?? (cur.turn ?? 0) === 0), starMultFor(cur, round, game, cur.key))
}

/** Автопроверка ответа (10.114): вердикт `judgeMelody` пишет проектор или пульт (телефон не может — триггер 0012).
 *  Порядок «сначала CAS, потом patchAnswer»: `is_correct` пишется только если переход РЕАЛЬНО прошёл. Повтор и
 *  второй экран — `null` внутри условия (уже есть вердикт по этой паре трек/ход/команда). `maybe` и `miss` ответ
 *  не трогают. Возвращает статус записи; устаревшее — тихо, без исключения (это автопереход, не клик). */
export async function autoJudgeMelody(gs: GameState, ans: Answer, j: JudgeResult,
  bidSec: number): Promise<'written' | 'skipped' | 'conflict'> {
  const m = gs.melody ?? {}
  const key = m.key
  if (!key || !isTrackAnswer(gs, ans)) return 'skipped'
  const turn = m.turn ?? 0
  const text = ans.answer_text
  let pts = 0
  const r = await updateTrack(gs, cur => {
    if (!melodyMatches(cur, { key, stage: ['answering', 'passed'], turn })) return null
    if (cur.order?.[turn] !== ans.team_id) return null
    if (judgeMatches(cur.judge, key, turn, ans.team_id, judgeScopeOf(gs))) return null
    const entry: JudgeEntry = { key, turn, team: ans.team_id, text, verdict: j.verdict, reason: j.reason, at: serverIso(), by: 'auto', round: gs.round_number, game: gs.game_id }
    if (j.verdict !== 'ok') return withJudge(cur, entry)
    pts = melodyGradePoints(cur, ans.team_id, bidSec, gs.round_number, gs.game_id)
    return withJudge(melodyReveal(cur, pts, ans.team_id), entry)
  })
  if (r.status === 'written' && j.verdict === 'ok') {
    await room.patchAnswer(ans.id, { is_correct: true, stake: pts }, { onlyUngraded: true })
  }
  return r.status
}

/** Починка: сеть упала между CAS (на экране победитель) и `patchAnswer` — в базе у победителя нет вердикта. Повторяет
 *  `patchAnswer` с очками из мешка. Идемпотентна (те же значения). Только для вердикта `ok` (автомат или ведущий). */
export async function healMelodyWin(gs: GameState, answers: Answer[]): Promise<boolean> {
  const m = gs.melody ?? {}
  if (m.stage !== 'reveal' || !m.key || !m.wonTeam) return false
  const j = m.judge
  if (!j || j.verdict !== 'ok' || j.key !== m.key || j.team !== m.wonTeam
    || j.round !== gs.round_number || j.game !== gs.game_id) return false
  const row = answers.find(a => a.team_id === m.wonTeam && isTrackAnswer(gs, a))
  if (!row || row.is_correct != null) return false
  await room.patchAnswer(row.id, { is_correct: true, stake: m.wonPts ?? 0 }, { onlyUngraded: true })
  return true
}

/** «Верно»/«неверно» ЗАДНИМ ЧИСЛОМ по строке ответа (общий разбор и «всё-таки верно»): на треке мелодии «верно» ВСЕГДА
 *  пишет готовые очки (лот → ½ второй команде → звезда), перезаписывая `stake: 0` от passMelody; уже посчитанное (> 0) не
 *  трогает (`melodyStakeOnMark`, 10.91/10.97). Прочие строки — только `is_correct`. Вынесено из `RoundView.grade`. */
export async function markMelodyAfterTheFact(a: Answer, correct: boolean, ctx: {
  answers: Answer[]; melody: MelodyState; round: number; game: string
}): Promise<void> {
  const bidRow = ctx.answers.find(b => b.team_id === a.team_id && b.question_ref === `${a.question_ref}-bid`)
  const stake = correct ? melodyStakeOnMark({
    ref: a.question_ref, teamId: a.team_id, stake: a.stake, bidSeconds: bidRow ? Number(bidRow.answer_text) || null : null,
    melody: ctx.melody, round: ctx.round, game: ctx.game,
  }) : null
  await room.patchAnswer(a.id, stake != null ? { is_correct: correct, stake } : { is_correct: correct })
}

/** «✓ ВСЁ-ТАКИ ВЕРНО» после промаха (10.114, 10.115). Ветка по СВЕЖЕМУ состоянию (экран мог устареть: ход уже ушёл сам):
 *  (а) трек тот же, стадия `answering` ИЛИ `passed` и ход у этой команды (в том числе у второй, пока автопередача не
 *  закрыла трек) — обычное `gradeMelody(true)`;
 *  (б) `passed`, ход у второй, а промахнулась первая — CAS в `reveal` с очками ПЕРВОЙ команды, потом `patchAnswer`;
 *  (в) трек уже закрыт — `markMelodyAfterTheFact` (если на экране ещё разбор без победителя, победитель дописывается).
 *  Если запись не прошла, потому что автопередача успела раньше («skipped»), состояние перечитывается и ветки проходятся
 *  заново (один повтор) — кнопка не должна молча умирать из-за гонки в пару секунд. */
export async function overrideMelodyMiss(gs: GameState, ans: Answer, answers: Answer[]): Promise<'done' | 'taken'> {
  const id = getRoomId()
  const sameScreen = melodyGuard(gs)
  if (ans.game_id !== gs.game_id || ans.round_number !== gs.round_number) throw new Error(STALE_CLICK)
  for (let attempt = 0; ; attempt++) {
    const fresh = await room.readSession(id)
    if (!fresh || !sameScreen(fresh)) throw new Error(STALE_CLICK)
    // Если успели убрать разбор с проектора, проигравший спор о победителе
    // не становится новой ручной оценкой из журнала без подтверждения.
    if (attempt > 0 && (gs.melody?.key !== fresh.melody?.key || fresh.melody?.stage === 'done')) {
      throw new Error(STALE_CLICK)
    }
    try {
      return await overrideMelodyMissOnce(fresh, ans, answers)
    } catch (e) {
      if (attempt >= 1 || !(e instanceof Error) || e.message !== STALE_CLICK) throw e
    }
  }
}

async function overrideMelodyMissOnce(fresh: GameState, ans: Answer, answers: Answer[]): Promise<'done' | 'taken'> {
  const m = fresh.melody ?? {}
  const refKey = /^q-mel-(\d+-\d+)$/.exec(ans.question_ref)?.[1]
  const team = ans.team_id
  const secOf = (key: string) => bidSecFromAnswers(answers, key, team)
  if (refKey && refKey === m.key && (m.stage === 'answering' || m.stage === 'passed') && m.order?.[m.turn ?? 0] === team) {
    await gradeMelody(fresh, ans, true, secOf(refKey))
    return 'done'
  }
  if (refKey && refKey === m.key && m.stage === 'passed' && (m.turn ?? 0) === 1 && m.order?.[0] === team) {
    let pts = 0
    const r = await updateTrack(fresh, guardMelody({ key: m.key, stage: 'passed', turn: 1 }, cur => {
      if (cur.order?.[0] !== team) return null
      pts = melodyGradePoints(cur, team, secOf(refKey), fresh.round_number, fresh.game_id, true)
      // журнал: решение ведущего по ПЕРВОЙ команде (текущий `judge` относится ко второй — его не трогаем)
      const log = cur.jlog ?? {}
      const rows = (log[refKey] ?? []).filter(x => x.team !== team)
      return { ...melodyReveal(cur, pts, team),
        jlog: { ...log, [refKey]: [...rows, { team, text: ans.answer_text, verdict: 'ok' as const, by: 'host' as const,
          round: fresh.round_number, game: fresh.game_id }] } }
    }))
    if (r.status === 'skipped' || r.status === 'conflict') throw new Error(STALE_CLICK)
    await room.patchAnswer(ans.id, { is_correct: true, stake: pts })
    return 'done'
  }
  // трек УЖЕ засчитан другой команде (свежая стадия reveal с чужим победителем, 10.118): очки второй команде не пишем
  if (refKey && refKey === m.key && m.stage === 'reveal' && m.wonTeam && m.wonTeam !== team) return 'taken'
  // (в) трек закрыт
  if (refKey && refKey === m.key && m.stage === 'reveal' && !m.wonTeam) {
    const pts = melodyStakeOnMark({ ref: ans.question_ref, teamId: team, stake: ans.stake,
      bidSeconds: secOf(refKey) || null, melody: m, round: fresh.round_number, game: fresh.game_id }) ?? 0
    const claimed = await updateTrack(fresh, guardMelody({ key: m.key, stage: 'reveal' },
      cur => (cur.wonTeam ? null : { ...cur, wonTeam: team, wonPts: pts })))
    // Второй пульт мог уже присудить трек другой команде. Не начислять
    // очки после отказа записи, дать внешнему циклу сверить победителя.
    if (claimed.status !== 'written') throw new Error(STALE_CLICK)
  }
  await markMelodyAfterTheFact(ans, true, { answers, melody: m, round: fresh.round_number, game: fresh.game_id })
  return 'done'
}

export const TRACK_TAKEN = 'Трек уже засчитан другой команде — очки не добавлены'

/** Для кнопок пульта: то же, что `overrideMelodyMiss`, но «уже засчитан другой команде» — читаемая ошибка (покажет `runAction`). */
export async function overrideMelodyMissClick(gs: GameState, ans: Answer, answers: Answer[]): Promise<void> {
  if ((await overrideMelodyMiss(gs, ans, answers)) === 'taken') throw new Error(TRACK_TAKEN)
}

/** «Не угадали» и «дальше» — одно действие: отметить промах (если ведущий не
 *  отметил его сам) и передать ход второй команде либо закрыть трек.
 *
 *  9.62 (HANDOFF §3bx, находка 3): тот же порядок, что и в gradeMelody —
 *  СНАЧАЛА CAS-переход, и только если он реально прошёл — отметка промаха
 *  в `answers`. Раньше `patchAnswer(false, 0)` уходил ДО проверки условия
 *  и мог затереть уже верный ответ, оценённый параллельно вторым экраном
 *  (стадия там уже ушла в 'reveal', здесь ещё казалось, что 'answering'). */
export async function passMelody(gs: GameState, ans?: Answer,
  opts?: { onlyIfJudge?: { key: string; turn: number; team: string } }): Promise<void> {
  let markWrong = false
  const r = await updateTrack(gs, cur => {
    if (!sameTurn(gs, cur, ans)) return null
    // автопередача хода после промаха (10.114): только если вердикт автомата всё ещё «промах» по этой же паре
    // трек/ход/команда и ведущий его не перебил — иначе тихо ничего не пишем
    const only = opts?.onlyIfJudge
    if (only) {
      const j = currentJudge(cur, judgeScopeOf(gs))
      if (!j || j.key !== only.key || j.turn !== only.turn || j.team !== only.team
        || j.verdict !== 'miss' || j.by === 'host') return null
    }
    markWrong = !!ans && ans.is_correct == null
    // ведущий нажал «✗» / «передать ход» по ответу с вердиктом автомата — это решение ведущего (в журнал как промах)
    return melodyPass(only ? cur : withHostJudge(cur, 'miss', judgeScopeOf(gs)))
  })
  if (r.status === 'skipped' || r.status === 'conflict') {
    throw new Error(STALE_CLICK)
  }
  if (markWrong && ans) {
    await room.patchAnswer(ans.id, { is_correct: false, stake: 0 }, { onlyUngraded: true })
  }
}
