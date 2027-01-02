// ═══ «Лабиринт»: запись состояния (10.135, этап 2, HANDOFF §3he) ═══
// Чистые переходы — `lib/maze.ts` (их гоняют тесты), здесь только запись. Всё через `updateMelodyBag` (CAS по `state_rev`)
// с условием на СЕССИЮ (`guardSession`: тот же раунд и та же игра) и на «откуда жали» (стадия/ход/команда/дверь экрана):
// пульт в кармане, замороженный на другом раунде или на прошлом ходе, ничего не пишет.
// Порядок строго «сначала CAS, потом необратимое» (CLAUDE.md §5): `patchAnswer`/`upsertAnswers` — только если CAS реально
// прошёл (`written`); исход и очки считаются ВНУТРИ условия на свежем состоянии. Повтор того же действия → `skipped`.
// Итоги раунда (`q-maze-res-<раунд>`) пишет тот, кто ведёт раунд, ОДНИМ upsert и ДО навигации (иначе на табло нули).
import { getRoomId } from './room'
import { room } from './transport'
import { updateMelodyBag, type BagResult } from './sessionBag'
import { serverIso, serverNow } from './serverClock'
import { afterRoundPlan } from './afterRound'
import { afterMazeFinished } from './mazePool'
import { startScoresOf } from './startScores'
import {
  mazeEnd, mazeFoldDoor, mazeGuessedTracks, mazeListenDone, mazeMoveRef, mazeOf, mazeOpenTurn, mazePreviewDone, mazeResultRows,
  mazeResultsStale, mazeSetOver, mazeSettingsOf, mazeStartListen, mazeUndoChoice, mazeVerdict, mazeChoose, mazeDoorRef, newMaze,
  type MazeCfg, type MazeScope,
} from './maze'
import { currentMazeJudge, withMazeJudge } from './mazeJudgeFlow'
import type { JudgeResult } from './melodyJudge'
import type { LoadedPack } from './packLoader'
import type { Answer, GameState, MazeOver, MazeState, MelodyState, Team } from '../types/quiz'

const STALE_CLICK = 'Экран уже перешёл дальше — кнопка устарела'
export const MAZE_LATE = 'Ход уже сыгран дальше: позиция команды не меняется, ответ отмечен верным. Очки добавьте вручную'
const VOICE_TEXT = '(вслух)'
/** Сколько висит вердикт, прежде чем ход перейдёт сам (`cur.nextAt`). */
export const MAZE_VERDICT_HOLD_MS = 6000

/** Запас таймера показа карты: поправка серверных часов могла сдвинуться, и таймер сработал бы на мс раньше `previewUntil`. */
export const PREVIEW_SLACK_MS = 300

export type MazeWrite = 'written' | 'skipped' | 'conflict'

export const mazeScopeOf = (gs: Pick<GameState, 'round_number' | 'game_id'>): MazeScope =>
  ({ round: gs.round_number, game: gs.game_id })

const guardOf = (scope: MazeScope) => (s: GameState) => s.round_number === scope.round && s.game_id === scope.game

/** Условие «это то же место, что видел экран»: стадия, ход, команда и выбранная дверь. */
function sameSpot(cur: MazeState, ref: MazeState, clip = false): boolean {
  // `clip`: pause и listen — одна «стадия отрывка»: снимок проектора отстаёт от его же записи `pause → listen` (опрос 2–10 с)
  const clipStage = (x: MazeState) => (x.stage === 'pause' || x.stage === 'listen' ? 'clip' : x.stage)
  return (cur.snippet?.attempt ?? 0) === (ref.snippet?.attempt ?? 0)
    && (clip ? clipStage(cur) === clipStage(ref) : cur.stage === ref.stage) && (cur.turn ?? 0) === (ref.turn ?? 0)
    && cur.cur?.team === ref.cur?.team && cur.cur?.door === ref.cur?.door
}

/** Что нужно записи про раунд: настройки раунда (`pack.rounds[i].settings`), число треков и `paper`. */
export interface MazeCtx { settings?: unknown; tracks: number; paper?: boolean; rng?: () => number }
const cfgOf = (ctx: Pick<MazeCtx, 'settings' | 'paper'>, d: MazeState): MazeCfg => mazeSettingsOf(ctx.settings, d.over, ctx.paper)
const inSec = (sec: number) => new Date(serverNow() + sec * 1000).toISOString()

/** Записать переход `fn` в `melody.maze`. Нет состояния лабиринта этого раунда/игры в снимке экрана — `skipped`. Тихая версия —
 *  для автопереходов (эффекты проектора): устаревшая попытка просто ничего не пишет. */
export async function updateMaze(gs: GameState | null, fn: (d: MazeState, cur: MelodyState) => MazeState | null,
  o: { clip?: boolean } = {}): Promise<BagResult> {
  if (!gs) return { status: 'skipped' }
  const scope = mazeScopeOf(gs)
  const ref = mazeOf(gs.melody, scope)
  if (!ref) return { status: 'skipped' }
  const inClip = ref.stage === 'listen' || ref.stage === 'pause'
  return updateMelodyBag(gs, cur => {
    const d = mazeOf(cur, scope)
    if (!d || !sameSpot(d, ref, o.clip)) return null
    const next = fn(d, cur)
    return next ? { ...cur, maze: next } : null
  }, 3, s => guardOf(scope)(s) && (!inClip || s.phase === 'question'))
}

/** Для явных кликов ведущего: устаревшая кнопка обязана СКАЗАТЬ об этом (читаемая ошибка — её покажет `runAction`). */
export async function mazeClick(gs: GameState | null, fn: (d: MazeState, cur: MelodyState) => MazeState | null): Promise<void> {
  const r = await updateMaze(gs, fn)
  if (r.status !== 'written') throw new Error(STALE_CLICK)
}

/** Запись БЕЗ «откуда жали» по стадии (раунд/игра — `guardSession`): настройки, аварийный финиш — снимок пульта может отставать. */
function updateMazeAnyStage(gs: GameState | null, fn: (d: MazeState) => MazeState | null): Promise<BagResult> {
  if (!gs) return Promise.resolve({ status: 'skipped' })
  const scope = mazeScopeOf(gs)
  return updateMelodyBag(gs, cur => {
    const d = mazeOf(cur, scope)
    const next = d && fn(d)
    return next ? { ...cur, maze: next } : null
  }, 3, guardOf(scope))
}

/** Состояние лабиринта раунда создаётся ОДИН раз (проектор и пульт могут прийти одновременно — выживает первая запись, вторая видит
 *  готовое состояние и ничего не пишет). `startScores` — баллы команд на начало раунда. Сиды берутся ВНУТРИ условия (`rng`). */
export async function ensureMazeSeed(gs: GameState | null, teams: string[], startScores: Record<string, number>,
  rng: () => number = Math.random): Promise<MazeWrite> {
  if (!gs || teams.length < 2) return 'skipped'
  const scope = mazeScopeOf(gs)
  const r = await updateMelodyBag(gs, cur => (mazeOf(cur, scope) ? null
    : { ...cur, maze: newMaze(scope, teams, startScores, rng) }), 3, guardOf(scope))
  return r.status
}

/** То же с баллами на начало раунда, прочитанными свежо (не из опроса экрана: пустой первый опрос дал бы нули). */
export async function ensureMazeSeedFresh(gs: GameState | null, pack: LoadedPack, teams: Team[], rng: () => number = Math.random): Promise<MazeWrite> {
  if (!gs || teams.length < 2) return 'skipped'
  const start = await startScoresOf(pack, teams, gs.game_id, gs.round_number)
  return ensureMazeSeed(gs, teams.map(t => t.id), start, rng)
}

// ── ход ─────────────────────────────────────────────────
/** idle/verdict → следующий ход: показ карты команды (первый ход, `previewSec > 0`) либо выбор двери; круг доигран/все вышли/треки
 *  кончились → `done`. Проектор делает это сам по `nextAt` (тихая версия), «Старт» пульта — явный клик. */
export const openMazeTurn = (gs: GameState | null, ctx: MazeCtx) =>
  mazeClick(gs, d => mazeOpenTurn(d, ctx.tracks, openPreview(d, ctx)))
export const openMazeTurnQuiet = (gs: GameState | null, ctx: MazeCtx) =>
  updateMaze(gs, d => mazeOpenTurn(d, ctx.tracks, openPreview(d, ctx)))
function openPreview(d: MazeState, ctx: MazeCtx): string | undefined {
  const sec = cfgOf(ctx, d).previewSec
  return sec > 0 ? inSec(sec) : undefined
}

/** preview → choose. Таймер проектора (`early: false`): не раньше `previewUntil` по серверным часам; «Пропустить» на пульте — сразу. */
export const finishMazePreview = (gs: GameState | null, o: { early?: boolean } = {}) =>
  updateMaze(gs, d => mazePreviewDone(d, o.early ? undefined : serverNow() + PREVIEW_SLACK_MS))
export const skipMazePreview = (gs: GameState | null) => mazeClick(gs, d => mazePreviewDone(d))

/** Выбор двери ведущим вслух. Пауза и трек считаются на свежем состоянии (трек — жребий `ctx.rng` внутри условия). */
export const chooseDoor = (gs: GameState | null, team: string, digit: number, ctx: MazeCtx) =>
  mazeClick(gs, d => mazeChoose(d, team, digit, ctx.tracks, ctx.rng ?? Math.random, inSec(cfgOf(ctx, d).pauseSec)))

/** Свернуть выбор с телефона (строка `q-maze-<раунд>-<ход>-door`) в состояние. Тихо: пишет проектор или пульт, кто первый; повтор →
 *  `null` внутри условия. Только `chooseMode: phones`. Перед свёрткой строки читаются заново (опрос проектора отстаёт), отменённый
 *  выбор сверх того помечен в `voided`. */
export async function foldPhoneDoor(gs: GameState | null, answers: Answer[], ctx: MazeCtx): Promise<BagResult> {
  if (!gs) return { status: 'skipped' }
  let rows = answers
  try { rows = await room.listAnswers(gs.game_id, gs.round_number) } catch { /* остаёмся на опросе: `voided` страхует */ }
  return updateMaze(gs, d => {
    if (cfgOf(ctx, d).chooseMode !== 'phones') return null
    return mazeFoldDoor(d, rows, gs.round_number, ctx.tracks, ctx.rng ?? Math.random, inSec(cfgOf(ctx, d).pauseSec))
  })
}

/** Отмена выбора двери (pause → choose). Выбор с телефона после отмены погашается (строка очищается), иначе свёртка применила бы
 *  его снова: очистка — ПОСЛЕ записи (CAS → необратимое). */
export async function mazeUndoChoiceAction(gs: GameState | null, answers: Answer[] = []): Promise<void> {
  let who: { team: string; turn: number } | null = null
  const r = await updateMaze(gs, d => {
    const next = mazeUndoChoice(d, serverIso())
    who = next && d.cur ? { team: d.cur.team, turn: d.cur.turn } : null
    return next
  })
  if (r.status !== 'written') throw new Error(STALE_CLICK)
  const w = who as { team: string; turn: number } | null
  if (w && gs) {
    const ref = mazeDoorRef(gs.round_number, w.turn)
    let rows = answers
    try { rows = await room.listAnswers(gs.game_id, gs.round_number, w.team) } catch { /* остаёмся на переданном снимке */ }
    const row = rows.find(a => a.team_id === w.team && a.question_ref === ref)
    if (row && row.answer_text) await room.patchAnswer(row.id, { answer_text: '' })
  }
}

/** pause → listen: отрывок пошёл; точка старта и длина фиксируются здесь ОДИН раз. Повтор/второй экран → `skipped`. */
export const startMazeListen = (gs: GameState | null, startSec: number, listenSec: number) =>
  updateMaze(gs, d => mazeStartListen(d, startSec, listenSec), { clip: true })

/** Отрывок отыгран → приём ответа до `deadline`. Если запись о начале отрывка не дошла (стадия ещё `pause`), точка старта и длина
 *  пишутся В ТОЙ ЖЕ записи, что и переход к ответу (`start`); иначе остаются прежними. Дубль таймера → `skipped`. */
export const mazeListenDoneAt = (gs: GameState | null, deadline: string, start?: { startSec: number; listenSec: number } | null) =>
  updateMaze(gs, d => mazeListenDone(start && d.stage === 'pause' ? (mazeStartListen(d, start.startSec, start.listenSec) ?? d) : d, deadline), { clip: true })

/** Крайний срок ответа: `answerSec` с от «сейчас» (серверные часы). */
export const mazeDeadline = (cfg: Pick<MazeCfg, 'answerSec'>): string => inSec(cfg.answerSec)

// ── вердикт ─────────────────────────────────────────────
/** Записать строку ответа команды ПОСЛЕ успешной CAS: есть строка — оценка; нет (ответ вслух) — для верного создаётся. Очков в
 *  строке НЕТ (`stake` не пишем): ход в подсчёт не идёт, очки — только в строке-итоге. */
async function writeVerdictRow(gs: GameState, ans: Answer | undefined, team: string, turn: number, correct: boolean): Promise<void> {
  if (ans) return room.patchAnswer(ans.id, { is_correct: correct })
  if (!correct) return                       // промах без строки: оценивать нечего
  // строка с телефона могла дойти, пока мы решали (позднее письмо / двойной ✓): её текст не затираем — только вердикт
  try {
    const rows = await room.listAnswers(gs.game_id, gs.round_number, team)
    const mine = rows.find(a => a.question_ref === mazeMoveRef(gs.round_number, turn))
    if (mine) return room.patchAnswer(mine.id, { is_correct: true })
  } catch { /* не вышло прочитать — создаём как раньше */ }
  await room.upsertAnswers([{
    team_id: team, game_id: gs.game_id, question_ref: mazeMoveRef(gs.round_number, turn), round_number: gs.round_number,
    answer_text: VOICE_TEXT, is_correct: true, updated_at: serverIso(),
  }])
}

/** Вердикт по ТЕКУЩЕМУ ответу (✓/✗ ведущего; «Пас» = ✗). Работает и на стадии `verdict` (исправление «всё-таки верно», пока ход не ушёл):
 *  `mazeVerdict` сам пересчитает исход. `team` — «откуда жали»; `only` — автопередача после промаха автомата (вердикт не перебит ведущим). */
async function verdict(gs: GameState, ans: Answer | undefined, team: string, correct: boolean, ctx: MazeCtx,
  only?: { track: number; turn: number; team: string }): Promise<MazeWrite> {
  let turn = -1
  const r = await updateMaze(gs, d => {
    if (d.stage !== 'answering' && d.stage !== 'verdict') return null
    if (only) {
      const j = currentMazeJudge(d, mazeScopeOf(gs))
      if (d.stage !== 'answering' || !j || j.track !== only.track || j.turn !== only.turn || j.team !== only.team || j.verdict !== 'miss' || j.by === 'host') return null
    }
    const next = mazeVerdict(d, team, correct, 'host', inSec(MAZE_VERDICT_HOLD_MS / 1000), cfgOf(ctx, d))
    if (next) turn = d.cur?.turn ?? -1
    return next
  })
  if (r.status === 'written') await writeVerdictRow(gs, ans, team, turn, correct)
  return r.status
}

/** ✓/✗ ведущего. Устаревшая кнопка → читаемая ошибка; строка ответа — только после прошедшей CAS. */
export async function gradeMaze(gs: GameState, ans: Answer | undefined, team: string, correct: boolean, ctx: MazeCtx): Promise<void> {
  if ((await verdict(gs, ans, team, correct, ctx)) !== 'written') throw new Error(STALE_CLICK)
}

/** «Пас» у ответа (команда не отвечает): то же, что ✗. С `onlyIfJudge` — автопередача после промаха автомата (тихо, статус). */
export async function passMaze(gs: GameState, ans: Answer | undefined, ctx: MazeCtx,
  opts?: { onlyIfJudge?: { track: number; turn: number; team: string } }): Promise<MazeWrite> {
  const d = mazeOf(gs.melody, mazeScopeOf(gs))
  const team = d?.cur?.team
  if (!team) { if (opts?.onlyIfJudge) return 'skipped'; throw new Error(STALE_CLICK) }
  const st = await verdict(gs, ans, team, false, ctx, opts?.onlyIfJudge)
  if (st !== 'written' && !opts?.onlyIfJudge) throw new Error(STALE_CLICK)
  return st
}

/** Автопроверка (`melodyJudge`): `ok` → вердикт ОДНОЙ записью, и только при `written` — `patchAnswer`; `maybe`/`miss` — только журнал
 *  вердикта в состоянии (ответ не трогаем; `miss` передаёт ход через `passMaze(onlyIfJudge)`). Повтор/второй экран → `skipped`. */
export async function autoJudgeMaze(gs: GameState, ans: Answer, j: JudgeResult, ctx: MazeCtx): Promise<MazeWrite> {
  const scope = mazeScopeOf(gs)
  const r = await updateMaze(gs, d => {
    if (d.stage !== 'answering' || d.cur?.team !== ans.team_id || d.cur.turn == null) return null
    if (ans.question_ref !== mazeMoveRef(gs.round_number, d.cur.turn)) return null
    if (currentMazeJudge(d, scope)) return null          // уже судили (автомат или ведущий) этот ход
    const judged = withMazeJudge(d, { team: ans.team_id, text: ans.answer_text, verdict: j.verdict, reason: j.reason,
      at: serverIso(), by: 'auto', round: gs.round_number, game: gs.game_id }, scope)
    if (!judged) return null
    if (j.verdict !== 'ok') return judged
    return mazeVerdict(judged, ans.team_id, true, 'auto', inSec(MAZE_VERDICT_HOLD_MS / 1000), cfgOf(ctx, d))
  })
  if (r.status === 'written' && j.verdict === 'ok') await room.patchAnswer(ans.id, { is_correct: true })
  return r.status
}

// ── «всё-таки верно» ────────────────────────────────────
/** Кому писать «всё-таки верно»: строка ответа (онлайн) или только команда + ссылка на ход (бумага, ответ вслух — строки нет). */
export type MazeOverrideTarget = Pick<Answer, 'team_id' | 'question_ref'> & Partial<Answer>
const MOVE_REF = /^q-maze-(\d+)-(\d+)$/

/** «✓ ВСЁ-ТАКИ ВЕРНО» после промаха. Ветка по СВЕЖЕМУ состоянию: ход ещё на ответе или на вердикте (`verdict` — пока не ушёл следующий) —
 *  обычный вердикт с пересчётом исхода (`done`); ход давно ушёл — позиция задним числом не переписывается: только строка ответа
 *  отмечается верной (`late`), очки ведущий правит вручную (`q-adjust`). Автопередача успела (`skipped`) — один повтор на свежем. */
export async function overrideMazeMiss(gs: GameState, target: MazeOverrideTarget, answers: Answer[], ctx: MazeCtx): Promise<'done' | 'late'> {
  for (let attempt = 0; ; attempt++) {
    const fresh = (await room.readSession(getRoomId())) ?? gs
    try {
      return await overrideOnce(fresh, target, answers, ctx)
    } catch (e) {
      if (attempt >= 1 || !(e instanceof Error) || e.message !== STALE_CLICK) throw e
    }
  }
}

async function overrideOnce(fresh: GameState, target: MazeOverrideTarget, answers: Answer[], ctx: MazeCtx): Promise<'done' | 'late'> {
  const d = mazeOf(fresh.melody, mazeScopeOf(fresh))
  const team = target.team_id
  const ans: Answer | undefined = target.id ? target as Answer : answers.find(a => a.team_id === team && a.question_ref === target.question_ref)
  const m = MOVE_REF.exec(target.question_ref)
  if (!m || Number(m[1]) !== fresh.round_number) throw new Error(STALE_CLICK)
  const turn = Number(m[2])
  const live = d && d.cur && d.cur.team === team && d.cur.turn === turn && (d.stage === 'answering' || d.stage === 'verdict')
  if (live) {
    await gradeMaze(fresh, ans, team, true, ctx)
    return 'done'
  }
  if (!ans) throw new Error(STALE_CLICK)               // ход ушёл, а строки нет: править нечего
  await room.patchAnswer(ans.id, { is_correct: true })
  return 'late'
}

/** Для кнопок пульта: то же, что `overrideMazeMiss`, но «ход уже ушёл» — читаемая ошибка (строка при этом уже отмечена). */
export async function overrideMazeMissClick(gs: GameState, target: MazeOverrideTarget, answers: Answer[], ctx: MazeCtx): Promise<void> {
  if ((await overrideMazeMiss(gs, target, answers, ctx)) === 'late') throw new Error(MAZE_LATE)
}

// ── итоги и конец ───────────────────────────────────────
/** Записать строки-итоги команд одним `upsertAnswers` (идемпотентно). Ошибка — вызывающему. */
export async function writeMazeResults(gs: Pick<GameState, 'round_number' | 'game_id'>, d: MazeState, ctx: Pick<MazeCtx, 'settings' | 'paper'>): Promise<void> {
  const cfg = cfgOf(ctx, d)
  await room.upsertAnswers(mazeResultRows(d, gs.round_number, gs.game_id, cfg, serverIso()))
}

/** Починка: состояние `done`, а строк-итогов нет или их очки не равны `mazeScores` при ТЕКУЩИХ настройках (сеть упала между CAS и
 *  записью; очки сменили на пульте). Строки читаются заново. Возвращает, записано ли что-то. Идемпотентна. */
export async function healMazeResults(gs: GameState, answers: Answer[], ctx: Pick<MazeCtx, 'settings' | 'paper'>): Promise<boolean> {
  const d = mazeOf(gs.melody, mazeScopeOf(gs))
  if (!d || d.stage !== 'done') return false
  let rows = answers
  try { rows = await room.listAnswers(gs.game_id, gs.round_number) } catch { /* остаёмся на опросе */ }
  if (!mazeResultsStale(d, rows, gs.round_number, cfgOf(ctx, d))) return false
  await writeMazeResults(gs, d, ctx)
  return true
}

/** Настройки на игре (пульт, ЛЮБАЯ стадия). `roundSettings` — настройки раунда (текущие значения для зажима). Стадия «откуда жали»
 *  не нужна: настройка от неё не зависит. Если лабиринт уже `done`, после CAS итоги ПЕРЕПИСЫВАЮТСЯ по новым очкам (подсчёт берёт
 *  текущие значения). Нечего менять → `skipped`. */
export async function setMazeOver(gs: GameState | null, patch: MazeOver, ctx: Pick<MazeCtx, 'settings' | 'paper'>): Promise<BagResult> {
  const r = await updateMazeAnyStage(gs, d => mazeSetOver(d, patch, ctx.settings))
  if (r.status === 'written' && gs) {
    const next = mazeOf(r.next, mazeScopeOf(gs))
    if (next && next.stage === 'done') await writeMazeResults(gs, next, ctx)
  }
  return r
}

/** АВАРИЙНО: завершить лабиринт в любой стадии (кнопка пульта, два нажатия). Без «откуда жали» по стадии; защита раунда/игры —
 *  `guardSession`. Сыгранные ходы остаются, идущий ход не засчитывается. Итоги пишет `finishMazeRound`/починка. */
export const finishMaze = (gs: GameState | null): Promise<BagResult> => updateMazeAnyStage(gs, mazeEnd)

/** Завершить раунд: (1) CAS в `done`, если ещё не там; (2) итоги одним upsert — ДО навигации (ошибка — читаемая ошибка, раунд НЕ
 *  завершается: иначе на табло нули); (3) общий маршрут после раунда «откуда жали» (устаревшая кнопка → `StaleNavError`, банк не
 *  трогается); (4) банк после перехода, его ошибка — только в консоль. */
export async function finishMazeRound(gs: GameState, pack: LoadedPack): Promise<void> {
  const ctx = { settings: pack.rounds[gs.round_number]?.settings, paper: pack.settings?.play_mode === 'paper' }
  let d = mazeOf(gs.melody, mazeScopeOf(gs))
  if (d) {
    if (d.stage !== 'done') {
      const r = await finishMaze(gs)
      if (r.status === 'conflict') throw new Error('Не удалось завершить лабиринт: конфликт записи. Нажмите ещё раз')
    }
    const fresh = (await room.readSession(getRoomId())) ?? gs
    const done = mazeOf(fresh.melody, mazeScopeOf(gs))
    if (!done || done.stage !== 'done') throw new Error('Лабиринт не завершился (другой экран его перезаписал). Нажмите ещё раз')
    d = done
    try { await writeMazeResults(gs, d, ctx) } catch (e) {
      throw new Error(`Итоги лабиринта не записались (${e instanceof Error ? e.message : 'нет связи'}) — раунд не завершён, нажмите ещё раз`, { cause: e })
    }
  }
  await afterRoundPlan(pack, gs, { phase: 'show_answers', resetMelody: true }).run()
  const round = pack.rounds[gs.round_number]
  if (d && round) {
    try { await afterMazeFinished(round.id, mazeGuessedTracks(d)) } catch (e) { console.warn('банк лабиринта:', e instanceof Error ? e.message : e) }
  }
}
