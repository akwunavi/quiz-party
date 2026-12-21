// ═══ «Дуэль мелодий»: запись состояния (10.126, этап 2, HANDOFF §3hd) ═══
// Чистые переходы — `lib/duel.ts` (их гоняют тесты), здесь только запись. Всё через `updateMelodyBag` (CAS по `state_rev`)
// с условием на СЕССИЮ (`guardSession`: тот же раунд и та же игра) и на «откуда жали» (трек/стадия/ход/число ставок экрана):
// пульт в кармане, замороженный на другом раунде или на прошлом ходе, ничего не пишет.
// Порядок строго «сначала CAS, потом необратимое» (CLAUDE.md §5): `patchAnswer`/`upsertAnswers` — только если CAS реально
// прошёл (`written`); очки считаются ВНУТРИ условия на свежем состоянии. Повтор того же действия → `skipped`, второй записи нет.
import { getRoomId } from './room'
import { room } from './transport'
import { updateMelodyBag, type BagResult } from './sessionBag'
import { serverIso } from './serverClock'
import { afterRoundPlan } from './afterRound'
import { afterDuelFinished } from './duelPool'
import {
  DUEL_FIRST_POINTS, DUEL_SECOND_POINTS, duelActiveTeam, duelBid, duelCloseBids, duelEnd, duelFoldBids, duelGuessedTracks, duelNext, duelOf, duelOpenBids, duelOverrideFirst,
  duelPass, duelReopenResult, duelRowRef, duelSetStart, duelSetOver, duelStartAnswer, duelTrackWinner, duelUndoBid, duelVerdict, duelBidRef,
  newDuel, type DuelScope,
} from './duel'
import { currentDuelJudge, withDuelJudge } from './duelJudgeFlow'
import type { JudgeResult } from './melodyJudge'
import type { LoadedPack } from './packLoader'
import type { Answer, DuelState, GameState, MelodyState } from '../types/quiz'

const STALE_CLICK = 'Экран уже перешёл дальше — кнопка устарела'
export const DUEL_TAKEN = 'Очко в этом матче уже взяла другая команда — автоматически не добавлено (правка вручную)'
const VOICE_TEXT = '(вслух)'

export type DuelWrite = 'written' | 'skipped' | 'conflict'

export const duelScopeOf = (gs: Pick<GameState, 'round_number' | 'game_id'>): DuelScope =>
  ({ round: gs.round_number, game: gs.game_id })

const guardOf = (scope: DuelScope) => (s: GameState) => s.round_number === scope.round && s.game_id === scope.game

/** Условие «это то же место, что видел экран»: трек, стадия, ход (и число ставок — для торга). */
function sameSpot(cur: DuelState, ref: DuelState, withBids: boolean): boolean {
  return (cur.snippet?.attempt ?? 0) === (ref.snippet?.attempt ?? 0)
    && cur.track === ref.track && cur.stage === ref.stage && (cur.turn ?? 0) === (ref.turn ?? 0)
    && (!withBids || cur.bids.length === ref.bids.length)
}

interface SpotOpts { withBids?: boolean }

/** Записать переход `fn` в `melody.duel`. Нет состояния дуэли этого раунда/игры в снимке экрана — `skipped`. Тихая
 *  версия — для автопереходов (эффекты проектора): устаревшая попытка просто ничего не пишет. */
export async function updateDuel(gs: GameState | null, fn: (d: DuelState, cur: MelodyState) => DuelState | null,
  o: SpotOpts = {}): Promise<BagResult> {
  if (!gs) return { status: 'skipped' }
  const scope = duelScopeOf(gs)
  const ref = duelOf(gs.melody, scope)
  if (!ref) return { status: 'skipped' }
  const inClip = ref.stage === 'listen' || ref.stage === 'listen2'
  return updateMelodyBag(gs, cur => {
    const d = duelOf(cur, scope)
    if (!d || !sameSpot(d, ref, !!o.withBids)) return null
    const next = fn(d, cur)
    return next ? { ...cur, duel: next } : null
  }, 3, s => guardOf(scope)(s) && (!inClip || s.phase === 'question'))
}

/** Для явных кликов ведущего: устаревшая кнопка обязана СКАЗАТЬ об этом (читаемая ошибка — её покажет `runAction`). */
export async function duelClick(gs: GameState | null, fn: (d: DuelState, cur: MelodyState) => DuelState | null,
  o: SpotOpts = {}): Promise<void> {
  const r = await updateDuel(gs, fn, o)
  if (r.status !== 'written') throw new Error(STALE_CLICK)
}

/** Состояние дуэли раунда создаётся ОДИН раз (проектор и пульт могут прийти одновременно — выживает первая запись,
 *  вторая видит готовое состояние и ничего не пишет). `startScores` — баллы команд на начало раунда. */
export async function ensureDuelSeed(gs: GameState | null, teams: string[], startScores: Record<string, number>,
  circles: number, rng: () => number = Math.random): Promise<DuelWrite> {
  if (!gs || teams.length < 2) return 'skipped'
  const scope = duelScopeOf(gs)
  const r = await updateMelodyBag(gs, cur => (duelOf(cur, scope) ? null
    : { ...cur, duel: newDuel(scope, teams, startScores, circles, rng) }), 3, guardOf(scope))
  return r.status
}

/** Настройки на игре (время на ответ, режим торга): стадия `idle`/`topic` проверяет сам переход (`duelSetOver`); «откуда жали» по
 *  стадии НЕ нужно — снимок пульта может отставать на опрос (`idle` вместо уже начатой `topic`), а настройка от стадии не зависит.
 *  Раунд и игра — `guardSession`, как у всех записей. Нечего менять/уже торг → `skipped`. */
export const setDuelOver = (gs: GameState | null, patch: NonNullable<DuelState['over']>): Promise<BagResult> => {
  if (!gs) return Promise.resolve({ status: 'skipped' })
  const scope = duelScopeOf(gs)
  return updateMelodyBag(gs, cur => {
    const d = duelOf(cur, scope)
    const next = d && duelSetOver(d, patch)
    return next ? { ...cur, duel: next } : null
  }, 3, guardOf(scope))
}

/** idle/result → тема следующего матча (или конец дуэли, когда круги кончились). */
export const openNextMatch = (gs: GameState | null, rng: () => number = Math.random, tracks?: number) =>
  duelClick(gs, d => duelNext(d, rng, tracks))

/** Тихая версия для автоперехода проектора. */
export const openNextMatchQuiet = (gs: GameState | null, rng: () => number = Math.random, tracks?: number) =>
  updateDuel(gs, d => duelNext(d, rng, tracks))

/** АВАРИЙНО: завершить дуэль в любой стадии (кнопка пульта с подтверждением). Без «откуда жали» по стадии — на отрывке, который завис,
 *  снимок пульта мог отстать; защита раунда/игры — `guardSession`. Очки сыгранных матчей остаются, идущий матч не засчитывается. */
export const finishDuel = (gs: GameState | null): Promise<BagResult> => {
  if (!gs) return Promise.resolve({ status: 'skipped' })
  const scope = duelScopeOf(gs)
  return updateMelodyBag(gs, cur => {
    const d = duelOf(cur, scope)
    const next = d && duelEnd(d)
    return next ? { ...cur, duel: next } : null
  }, 3, guardOf(scope))
}

/** topic → торг. */
export const openDuelBids = (gs: GameState | null) => duelClick(gs, duelOpenBids)

/** Ставка команды секундами (`sec`) или «Пас» (`sec === null`) — ведущий вводит вслух. Условие: ход и число ставок экрана. */
export const duelBidAction = (gs: GameState | null, team: string, sec: number | null, max?: number) =>
  duelClick(gs, d => (sec == null ? duelPass(d, team) : duelBid(d, team, sec, max)), { withBids: true })

/** «Закрыть торг» (кнопка пульта): остальные команды пасуют по очереди хода, играет держатель наименьшей ставки. Условие — число ставок экрана. */
export const closeDuelBids = (gs: GameState | null) => duelClick(gs, duelCloseBids, { withBids: true })

/** Свернуть ставки с телефонов (строки `q-duel-<раунд>-<трек>-bid`) в журнал торга. Тихо: пишет проектор или пульт, кто
 *  первый; повтор → `null` внутри условия. */
export async function foldPhoneBids(gs: GameState | null, answers: Answer[], max?: number): Promise<BagResult> {
  if (!gs) return { status: 'skipped' }
  const round = gs.round_number
  // опрос проектора отстаёт: ставку, которую ведущий только что отменил, он ещё держит в списке. Перед свёрткой читаем строки заново;
  // отменённые ставки сверх того помечены в состоянии (`voided`) — свёртка их не применит, даже если и чтение устарело (10.132)
  let rows = answers
  try { rows = await room.listAnswers(gs.game_id, round) } catch { /* остаёмся на опросе: `voided` страхует */ }
  return updateDuel(gs, d => (d.stage === 'bidding' ? duelFoldBids(d, rows, round, max) : null))
}

/** Отмена последней ставки. Ставка с телефона после отмены погашается (строка очищается), иначе свёртка применила бы её снова:
 *  очистка — ПОСЛЕ записи (CAS → необратимое). */
export async function duelUndoAction(gs: GameState | null, answers: Answer[] = []): Promise<void> {
  let undone: string | null = null
  const r = await updateDuel(gs, d => {
    const next = duelUndoBid(d, serverIso())
    undone = next ? d.bids[d.bids.length - 1].team : null
    return next
  }, { withBids: true })
  if (r.status !== 'written') throw new Error(STALE_CLICK)
  if (undone && gs) {
    const d = duelOf(gs.melody, duelScopeOf(gs))
    const row = d && answers.find(a => a.team_id === undone && a.question_ref === duelBidRef(gs.round_number, d.track))
    if (row && row.answer_text) await room.patchAnswer(row.id, { answer_text: '' })
  }
}

/** listen: точка старта отрывка выбирается ОДИН раз (вторая команда слушает с неё же). Повтор → `skipped`. */
export const startDuelSnippet = (gs: GameState | null, startSec: number) =>
  updateDuel(gs, d => duelSetStart(d, startSec))

/** Отрывок отыгран → приём ответа до `deadline` (listen → answering, listen2 → answering2). Дубль таймера на втором экране → `skipped`. */
export const duelSnippetDone = (gs: GameState | null, deadline: string) =>
  updateDuel(gs, d => duelStartAnswer(d, deadline))

/** То же, но точка старта (если её ещё нет — отрывок первой команды) пишется В ТОЙ ЖЕ записи, что и переход к ответу: вторая
 *  команда обязана слушать с этой же точки, а отдельная запись `startSec` после перехода уже не прошла бы (стадия не `listen`).
 *  Точка уже выбрана — остаётся прежней (`duelSetStart` вернёт null, берётся состояние как есть). Дубль таймера → `skipped`. */
export const duelSnippetDoneAt = (gs: GameState | null, deadline: string, startSec?: number | null) =>
  updateDuel(gs, d => duelStartAnswer(startSec != null ? (duelSetStart(d, startSec) ?? d) : d, deadline))

/** Очки текущего ответа на свежем состоянии: первая команда 2, вторая 1, неверно 0. */
const pointsFor = (d: DuelState, correct: boolean) =>
  correct ? (d.stage === 'answering' ? DUEL_FIRST_POINTS : DUEL_SECOND_POINTS) : 0

/** Записать строку ответа команды ПОСЛЕ успешной CAS: есть строка — оценка; нет (ответ вслух) — для верного создаётся. */
async function writeVerdictRow(gs: GameState, ans: Answer | undefined, team: string, track: number,
  correct: boolean, pts: number): Promise<void> {
  if (ans) return room.patchAnswer(ans.id, { is_correct: correct, stake: pts })
  if (!correct) return                       // промах без строки: оценивать нечего
  // строка с телефона могла дойти, пока мы решали (позднее письмо / двойной ✓): её текст не затираем — только вердикт
  try {
    const rows = await room.listAnswers(gs.game_id, gs.round_number, team)
    const mine = rows.find(a => a.question_ref === duelRowRef(gs.round_number, track))
    if (mine) return room.patchAnswer(mine.id, { is_correct: true, stake: pts })
  } catch { /* не вышло прочитать — создаём как раньше */ }
  await room.upsertAnswers([{
    team_id: team, game_id: gs.game_id, question_ref: duelRowRef(gs.round_number, track), round_number: gs.round_number,
    answer_text: VOICE_TEXT, stake: pts, is_correct: true, updated_at: serverIso(),
  }])
}

/** Вердикт по ТЕКУЩЕМУ ответу (✓/✗ ведущего; «Пас» у ответа = ✗). `team` — «откуда жали». */
async function verdict(gs: GameState, ans: Answer | undefined, team: string, correct: boolean,
  only?: { track: number; turn: number; team: string }): Promise<DuelWrite> {
  let pts = 0
  let track = -1
  const r = await updateDuel(gs, d => {
    if (d.stage !== 'answering' && d.stage !== 'answering2') return null
    if (only) {                                  // автопередача после промаха: вердикт автомата не перебит ведущим
      const j = currentDuelJudge(d, duelScopeOf(gs))
      if (!j || j.track !== only.track || j.turn !== only.turn || j.team !== only.team || j.verdict !== 'miss' || j.by === 'host') return null
    }
    const next = duelVerdict(d, correct, team)
    if (next) { pts = pointsFor(d, correct); track = d.track }
    return next
  })
  if (r.status === 'written') await writeVerdictRow(gs, ans, team, track, correct, pts)
  return r.status
}

/** ✓/✗ ведущего по ответу команды. Устаревшая кнопка → читаемая ошибка; строка ответа — только после прошедшей CAS. */
export async function gradeDuel(gs: GameState, ans: Answer | undefined, team: string, correct: boolean): Promise<void> {
  if ((await verdict(gs, ans, team, correct)) !== 'written') throw new Error(STALE_CLICK)
}

/** «Пас» у ответа (команда не отвечает): то же, что ✗. С `onlyIfJudge` — автопередача после промаха автомата (тихо, статус). */
export async function passDuel(gs: GameState, ans?: Answer,
  opts?: { onlyIfJudge?: { track: number; turn: number; team: string } }): Promise<DuelWrite> {
  const d = duelOf(gs.melody, duelScopeOf(gs))
  const team = d ? duelActiveTeam(d) : null
  if (!team) { if (opts?.onlyIfJudge) return 'skipped'; throw new Error(STALE_CLICK) }
  const st = await verdict(gs, ans, team, false, opts?.onlyIfJudge)
  if (st !== 'written' && !opts?.onlyIfJudge) throw new Error(STALE_CLICK)
  return st
}

/** Автопроверка (`melodyJudge`): `ok` → вердикт и очки ОДНОЙ записью, и только при `written` — `patchAnswer`; `maybe`/`miss` — только
 *  журнал вердикта в состоянии (ответ не трогаем; `miss` передаёт ход через `passDuel(onlyIfJudge)`). Повтор/второй экран → `skipped`. */
export async function autoJudgeDuel(gs: GameState, ans: Answer, j: JudgeResult): Promise<DuelWrite> {
  const scope = duelScopeOf(gs)
  let pts = 0
  const r = await updateDuel(gs, d => {
    if ((d.stage !== 'answering' && d.stage !== 'answering2') || duelActiveTeam(d) !== ans.team_id) return null
    if (ans.question_ref !== duelRowRef(gs.round_number, d.track)) return null
    if (currentDuelJudge(d, scope)) return null          // уже судили (автомат или ведущий) этот ход
    const judged = withDuelJudge(d, { team: ans.team_id, text: ans.answer_text, verdict: j.verdict, reason: j.reason,
      at: serverIso(), by: 'auto', round: gs.round_number, game: gs.game_id }, scope)
    if (!judged) return null
    if (j.verdict !== 'ok') return judged
    pts = pointsFor(d, true)
    return duelVerdict(judged, true, ans.team_id)
  })
  if (r.status === 'written' && j.verdict === 'ok') {
    await room.patchAnswer(ans.id, { is_correct: true, stake: pts })
  }
  return r.status
}

/** Починка: сеть упала между CAS и `patchAnswer` — в состоянии матч сыгран, а строка команды без вердикта. Проходит ВСЕ сыгранные
 *  матчи раунда: строка есть и `is_correct` пуст → пишет исход; строки нет, а команда взяла очко → создаёт. Идемпотентна.
 *  Возвращает число записанных строк. */
export async function healDuelWin(gs: GameState, answers: Answer[]): Promise<number> {
  const d = duelOf(gs.melody, duelScopeOf(gs))
  if (!d) return 0
  let n = 0
  for (const r of d.done) for (const x of r.res) {
    if (x.correct == null) continue
    const ref = duelRowRef(gs.round_number, r.track)
    const row = answers.find(a => a.team_id === x.team && a.question_ref === ref)
    if (row) {
      if (row.is_correct != null) continue
      await room.patchAnswer(row.id, { is_correct: x.correct, stake: x.correct ? x.pts : 0 }); n++
    } else if (x.correct) {
      await writeVerdictRow(gs, undefined, x.team, r.track, true, x.pts); n++
    }
  }
  return n
}

const REF = /^q-duel-(\d+)-(\d+)$/
/** Кому писать «всё-таки верно»: строка ответа (онлайн) или только команда + ссылка на трек (бумага, ответ вслух — строки нет:
 *  `writeVerdictRow` создаст её ПОСЛЕ CAS, как и у обычного «✓»). */
export type OverrideTarget = Pick<Answer, 'team_id' | 'question_ref'> & Partial<Answer>
const clampPts = (n: number | null | undefined) => Math.min(DUEL_FIRST_POINTS, Math.max(DUEL_SECOND_POINTS, Math.round(Number(n) || 0)))

/** «Верно»/«неверно» ЗАДНИМ ЧИСЛОМ по строке ответа (общий разбор после раунда). Очки верного — по месту команды в матче
 *  (первая 2, вторая 1; место берётся из `done[].order`, нет — прежняя ставка строки, иначе 1). Если очко в треке уже взяла
 *  другая команда — `taken`, ничего не пишется. Состояние `melody.duel` НЕ меняется (расписание уже сыграно; суммы — по ответам). */
export async function markDuelAfterTheFact(a: Answer, correct: boolean, ctx: {
  answers: Answer[]; duel: DuelState | null; round: number; game: string
}): Promise<'done' | 'taken'> {
  if (!correct) { await room.patchAnswer(a.id, { is_correct: false, stake: 0 }); return 'done' }
  const m = REF.exec(a.question_ref)
  const track = m ? Number(m[2]) : -1
  const mine = ctx.duel && ctx.duel.round === ctx.round && ctx.duel.game === ctx.game ? ctx.duel : null
  const winner = (mine && duelTrackWinner(mine, track))
    ?? ctx.answers.find(x => x.question_ref === a.question_ref && x.team_id !== a.team_id && x.is_correct === true)?.team_id ?? null
  if (winner && winner !== a.team_id) return 'taken'
  const order = mine?.done.find(r => r.track === track)?.order
  const place = order ? order.indexOf(a.team_id) : -1
  const pts = place === 0 ? DUEL_FIRST_POINTS : place === 1 ? DUEL_SECOND_POINTS : a.stake && a.stake > 0 ? clampPts(a.stake) : DUEL_SECOND_POINTS
  await room.patchAnswer(a.id, { is_correct: true, stake: pts })
  return 'done'
}

/** «✓ ВСЁ-ТАКИ ВЕРНО» после промаха. Ветка по СВЕЖЕМУ состоянию (экран мог устареть: автопередача успела раньше):
 *  (а) команда сейчас отвечает — обычный `gradeDuel(true)`;
 *  (б) команда первая, вторая ещё слушает/отвечает — CAS закрывает матч очками первой, потом строка;
 *  (в) матч сыгран (`result`), очка не взял никто — команде дописываются очки её места; очко уже взяла другая (в т.ч. вторая) —
 *      `taken` (решение ведущего 5: автоматически не начисляем);
 *  (г) трек давно ушёл — `markDuelAfterTheFact`. Автопередача успела (`skipped`) — состояние перечитывается, один повтор. */
export async function overrideDuelMiss(gs: GameState, ans: OverrideTarget, answers: Answer[]): Promise<'done' | 'taken'> {
  for (let attempt = 0; ; attempt++) {
    const fresh = (await room.readSession(getRoomId())) ?? gs
    try {
      return await overrideOnce(fresh, ans, answers)
    } catch (e) {
      if (attempt >= 1 || !(e instanceof Error) || e.message !== STALE_CLICK) throw e
    }
  }
}

async function overrideOnce(fresh: GameState, target: OverrideTarget, answers: Answer[]): Promise<'done' | 'taken'> {
  const scope = duelScopeOf(fresh)
  const d = duelOf(fresh.melody, scope)
  const team = target.team_id
  // строка ответа: переданная, иначе найденная по ссылке (после «✗» вслух её может не быть вовсе)
  const ans: Answer | undefined = target.id ? target as Answer : answers.find(a => a.team_id === team && a.question_ref === target.question_ref)
  const m = REF.exec(target.question_ref)
  const track = m ? Number(m[2]) : -1
  if (!d || !m || Number(m[1]) !== fresh.round_number || d.track !== track) {
    if (!ans) throw new Error(STALE_CLICK)           // трек ушёл, а строки нет: править нечего
    return markDuelAfterTheFact(ans, true, { answers, duel: d, round: fresh.round_number, game: fresh.game_id })
  }
  if ((d.stage === 'answering' || d.stage === 'answering2') && duelActiveTeam(d) === team) {
    await gradeDuel(fresh, ans, team, true)
    return 'done'
  }
  if ((d.stage === 'listen2' || d.stage === 'answering2') && d.order?.[0] === team) {
    const r = await updateDuel(fresh, cur => duelOverrideFirst(cur, team))
    if (r.status !== 'written') throw new Error(STALE_CLICK)
    await writeVerdictRow(fresh, ans, team, track, true, DUEL_FIRST_POINTS)
    return 'done'
  }
  if (d.stage === 'result') {
    const won = duelTrackWinner(d, track)
    if (won) return won === team ? 'done' : 'taken'
    let pts = 0
    const r = await updateDuel(fresh, cur => {
      const next = duelReopenResult(cur, track, team)
      if (next) pts = next.done.find(x => x.track === track)?.res.find(x => x.team === team)?.pts ?? 0
      return next
    })
    if (r.status !== 'written') throw new Error(STALE_CLICK)
    await writeVerdictRow(fresh, ans, team, track, true, pts)
    return 'done'
  }
  if (!ans) throw new Error(STALE_CLICK)
  return markDuelAfterTheFact(ans, true, { answers, duel: d, round: fresh.round_number, game: fresh.game_id })
}

/** Для кнопок пульта: то же, что `overrideDuelMiss`, но «очко уже взяла другая команда» — читаемая ошибка. */
export async function overrideDuelMissClick(gs: GameState, ans: OverrideTarget, answers: Answer[]): Promise<void> {
  if ((await overrideDuelMiss(gs, ans, answers)) === 'taken') throw new Error(DUEL_TAKEN)
}

/** Завершить раунд дуэли: маршрут после раунда (табло/перерыв/финал/следующий раунд) «откуда жали» — устаревшая кнопка бросает
 *  `StaleNavError`, и банк НЕ трогается; после успешного перехода неугаданные/неигравшие треки возвращаются в банк (ошибка банка
 *  не мешает игре — в консоль). */
export async function finishDuelRound(gs: GameState, pack: LoadedPack): Promise<void> {
  const d = duelOf(gs.melody, duelScopeOf(gs))
  // общий маршрут с пультом (lib/afterRound.ts): табло/перерыв/слайды/финал/следующий раунд, «откуда жали», штраф за ставки в `nav`
  await afterRoundPlan(pack, gs, { phase: 'show_answers', resetMelody: true }).run()
  const round = pack.rounds[gs.round_number]
  if (d && round) {
    try { await afterDuelFinished(round.id, duelGuessedTracks(d)) } catch (e) { console.warn('банк дуэли:', e instanceof Error ? e.message : e) }
  }
}
