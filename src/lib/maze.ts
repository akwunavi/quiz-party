// ═══ «Лабиринт»: переходы состояния `melody.maze` (10.133, HANDOFF §3he). Чистая логика: без сети и часов ═══
// Время (pauseUntil, deadline, nextAt), жребий (`rng`) и точки старта приходят снаружи. Каждый переход принимает свежее
// состояние и возвращает НОВОЕ или null — «нечего писать» (не та стадия, не тот ход, повтор): дубль таймера на втором
// экране не откатывает и не задваивает эффект (CLAUDE.md §5, мешок `melody`). Запись через CAS — этап 2.
//
// Ход: idle/verdict → [preview: ПЕРВЫЙ ход команды — её лабиринт целиком `previewSec` с, решение 12в] → choose (команда выбирает дверь цифрой) → pause (пауза перед треком) → listen (звучит отрывок
// 15–30 с, поле ответа открыто) → answering (ответ ещё `answerSec` с) → verdict → следующий ход.
// Исходы (решение ведущего 12а): верно + дорога вперёд = `forward`; верно + тупик = `dead` (+0,5, ход сгорел, ЭТА дверь закрыта
// навсегда); неверно = `miss` (НИЧЕГО не закрывается, трек возвращается в пул). Верная дверь закрыться не может → застрять нельзя.
// Когда первая команда вышла, остальные доигрывают текущий круг (`lastTurn`).
import type { Answer, MazeMove, MazeOver, MazeSettings, MazeState, MelodyState } from '../types/quiz'
import type { AnswerUpsert } from './transport/types'
import { mazeDoors } from './mazeGen'
import { biddingOrder } from './duelSchedule'

export interface MazeScope { round: number; game: string }

/** Привязка к раунду и игре: мешок между раундами не чистится (HANDOFF §3gv). Старая/чужая запись — null. */
export function mazeOf(m: MelodyState | undefined | null, scope: MazeScope): MazeState | null {
  const d = m?.maze
  if (!d || d.round !== scope.round || d.game !== scope.game) return null
  return d
}

// ── настройки ───────────────────────────────────────────
export const MAZE_LIMITS = {
  pathLen: [3, 30], pauseSec: [1, 10], previewSec: [0, 60], answerSec: [10, 60], listenMin: [5, 60], listenMax: [5, 120], perCorrect: [0, 10], place: [0, 50],
} as const
export const MAZE_DEFAULTS = { pathLen: 10, pauseSec: 3, previewSec: 20, answerSec: 15, listenMin: 15, listenMax: 30, perCorrect: 0.5, placePoints: [5, 3, 2] }
export const MAZE_MAX_PLACES = 4

export type MazeCfg = Required<Pick<MazeSettings, 'pathLen' | 'pauseSec' | 'previewSec' | 'answerSec' | 'listenMin' | 'listenMax' | 'perCorrect' | 'placePoints' | 'chooseMode' | 'autoJudge' | 'judgeParts'>>

function fit(v: unknown, def: number, lim: readonly [number, number], step: number): number {
  const ok = typeof v === 'number' || (typeof v === 'string' && v.trim() !== '')
  const n = ok ? Number(v) : NaN
  if (!Number.isFinite(n)) return def
  return Math.min(lim[1], Math.max(lim[0], Math.round(n / step) * step))
}
const fitPlaces = (v: unknown): number[] => {
  if (!Array.isArray(v) || v.length === 0) return [...MAZE_DEFAULTS.placePoints]
  return v.slice(0, MAZE_MAX_PLACES).map(x => fit(x, 0, MAZE_LIMITS.place, 0.5))
}

/** Настройки раунда с переопределением на игре (`MazeState.over`, пульт). `paper` — выбор ВСЕГДА вслух, автопроверки нет. */
export function mazeSettingsOf(s: unknown, over?: MazeOver, paper = false): MazeCfg {
  const x = { ...((s ?? {}) as MazeSettings), ...(over ?? {}) }
  const listenMin = fit(x.listenMin, MAZE_DEFAULTS.listenMin, MAZE_LIMITS.listenMin, 1)
  const listenMax = Math.max(listenMin, fit(x.listenMax, MAZE_DEFAULTS.listenMax, MAZE_LIMITS.listenMax, 1))
  return {
    pathLen: fit(x.pathLen, MAZE_DEFAULTS.pathLen, MAZE_LIMITS.pathLen, 1),
    pauseSec: fit(x.pauseSec, MAZE_DEFAULTS.pauseSec, MAZE_LIMITS.pauseSec, 1),
    previewSec: fit(x.previewSec, MAZE_DEFAULTS.previewSec, MAZE_LIMITS.previewSec, 1),
    answerSec: fit(x.answerSec, MAZE_DEFAULTS.answerSec, MAZE_LIMITS.answerSec, 1),
    listenMin, listenMax,
    perCorrect: fit(x.perCorrect, MAZE_DEFAULTS.perCorrect, MAZE_LIMITS.perCorrect, 0.5),
    placePoints: fitPlaces(x.placePoints),
    chooseMode: paper ? 'voice' : x.chooseMode === 'phones' ? 'phones' : 'voice',
    autoJudge: !paper && x.autoJudge === true,
    judgeParts: x.judgeParts === 'all' ? 'all' : 'any',
  }
}

/** Длина отрывка для хода: целое listenMin…listenMax по жребию снаружи. */
export function mazePickListen(cfg: Pick<MazeCfg, 'listenMin' | 'listenMax'>, rng: () => number): number {
  const span = cfg.listenMax - cfg.listenMin + 1
  return cfg.listenMin + Math.min(span - 1, Math.floor(rng() * span))
}

/** Ключи строк для подсчёта и экспорта (HANDOFF §3he). */
export const mazeResRef = (round: number) => `q-maze-res-${round}`
export const mazeMoveRef = (round: number, turn: number) => `q-maze-${round}-${turn}`

// ── выводы из фактов ходов ──────────────────────────────
export const mazeMovesOf = (d: MazeState, team: string): MazeMove[] => d.moves.filter(m => m.team === team)
/** Сколько развилок команда прошла (= номер её текущей развилки). */
export const mazeForwards = (d: MazeState, team: string): number => d.moves.filter(m => m.team === team && m.outcome === 'forward').length
export const mazeExited = (d: MazeState, team: string): boolean => d.exits?.[team] != null
/** Цифры дверей текущей развилки, которые оказались тупиком (закрыты навсегда). */
export const mazeClosedDoors = (d: MazeState, team: string, fork: number): number[] =>
  d.moves.filter(m => m.team === team && m.fork === fork && m.outcome === 'dead').map(m => m.door)
/** Наибольшая достигнутая развилка среди команд. */
export const mazeMaxFork = (d: MazeState): number => Math.max(0, ...d.order.map(t => mazeForwards(d, t)))

/** Чей следующий ход: следующая НЕвышедшая команда по кругу после ходившей последней (null — все вышли). */
export function mazeNextTeam(d: MazeState): string | null {
  const n = d.order.length
  if (n === 0) return null
  const last = d.moves[d.moves.length - 1]
  const from = last ? d.order.indexOf(last.team) : -1
  for (let k = 1; k <= n; k++) {
    const t = d.order[(from + k + n) % n]
    if (!mazeExited(d, t)) return t
  }
  return null
}

/** Треки, которые ещё могут выпасть: видимые вопросы раунда минус угаданные. */
export function mazeTrackPool(d: MazeState, tracks: number): number[] {
  const g = new Set(d.guessed)
  return Array.from({ length: Math.max(0, Math.floor(tracks)) }, (_, i) => i).filter(i => !g.has(i))
}
export const mazeGuessedTracks = (d: MazeState): number[] => [...new Set(d.guessed)].sort((a, b) => a - b)

// ── сев ─────────────────────────────────────────────────
/** Свежее состояние: idle, очередь — слабейшая первой (ничья — жребий), у каждой команды свой сид геометрии. */
export function newMaze(scope: MazeScope, teams: string[], startScores: Record<string, number>, rng: () => number): MazeState {
  const u32 = () => Math.floor(rng() * 4294967296) >>> 0
  const seed = u32()
  const sorted = [...teams].sort()
  return {
    round: scope.round, game: scope.game, seed,
    teamSeeds: Object.fromEntries(sorted.map(t => [t, u32()])),
    order: biddingOrder(sorted, startScores, rng), startScores: { ...startScores },
    turn: 0, stage: 'idle', moves: [], guessed: [],
  }
}

const doneState = (d: MazeState): MazeState => ({ ...d, stage: 'done', cur: undefined })

/** Аварийное/штатное завершение (в любой стадии, кроме `done`). */
export function mazeEnd(d: MazeState): MazeState | null {
  return d.stage === 'done' ? null : doneState(d)
}

// ── ход ─────────────────────────────────────────────────
/** idle/verdict → choose следующей команды. Круг доигран, все вышли или треки кончились → `done`. Если передан `previewUntil` (серверное
 *  время конца показа; `previewSec > 0`) и у команды ещё нет ни одного хода — сначала `preview` (карта целиком, один раз на команду). */
export function mazeOpenTurn(d: MazeState, tracks?: number, previewUntil?: string): MazeState | null {
  if (d.stage !== 'idle' && d.stage !== 'verdict') return null
  const team = mazeNextTeam(d)
  const turn = d.moves.length
  if (!team || (d.lastTurn != null && turn > d.lastTurn)) return doneState(d)
  if (tracks != null && mazeTrackPool(d, tracks).length === 0) return doneState(d)
  const cur = { team, turn, fork: mazeForwards(d, team) }
  if (previewUntil && mazeMovesOf(d, team).length === 0) return { ...d, stage: 'preview', turn, cur: { ...cur, previewUntil } }
  return { ...d, stage: 'choose', turn, cur }
}

/** preview → choose: показ кончился (таймер проектора) или «Пропустить» на пульте. С `now` (мс, серверные часы) раньше `previewUntil`
 *  не пускает — устаревший таймер второго экрана не обрывает показ; без `now` — безусловно (кнопка). Повтор → null. */
export function mazePreviewDone(d: MazeState, now?: number): MazeState | null {
  const cur = d.cur
  if (d.stage !== 'preview' || !cur) return null
  if (now != null && cur.previewUntil && Date.parse(cur.previewUntil) > now) return null
  return { ...d, stage: 'choose', cur: { team: cur.team, turn: cur.turn, fork: cur.fork } }
}

/** choose → pause: команда выбрала дверь (цифра). Закрытая (тупик) дверь и чужая цифра не принимаются. Трек выбирается ЗДЕСЬ,
 *  из пула по свежему состоянию, жребием снаружи; пул пуст — раунд завершается (решение 12.4). */
export function mazeChoose(d: MazeState, team: string, digit: number, tracks: number, rng: () => number, pauseUntil: string): MazeState | null {
  const cur = d.cur
  if (d.stage !== 'choose' || !cur || cur.team !== team) return null
  const door = mazeDoors(d.seed, d.teamSeeds[team] ?? 0, cur.fork).find(x => x.digit === digit)
  if (!door || mazeClosedDoors(d, team, cur.fork).includes(digit)) return null
  const pool = mazeTrackPool(d, tracks)
  if (pool.length === 0) return doneState(d)
  const track = pool[Math.min(pool.length - 1, Math.floor(rng() * pool.length))]
  return { ...d, stage: 'pause', snippet: undefined, cur: { ...cur, door: digit, track, pauseUntil } }
}

/** pause → choose: ведущий ошибся дверью (до звука). С `at` (серверное время отмены) выбор запоминается в `voided`: если дверь пришла
 *  строкой с телефона, устаревший опрос не применит её снова (как у дуэли, 10.132). */
export function mazeUndoChoice(d: MazeState, at?: string): MazeState | null {
  const cur = d.cur
  if (d.stage !== 'pause' || !cur) return null
  const voided = at && cur.door != null
    ? [...(d.voided ?? []), { turn: cur.turn, team: cur.team, text: String(cur.door), at }].slice(-MAZE_VOIDED_MAX) : d.voided
  return { ...d, stage: 'choose', cur: { team: cur.team, turn: cur.turn, fork: cur.fork }, voided }
}

/** Выбор двери с телефона = строка ответа `q-maze-<раунд>-<ход>-door` команды (`answer_text` — цифра). В подсчёт не идёт
 *  (`is_correct` пуст, `stake` нет). Ссылка несёт ХОД, поэтому строка прошлого хода сама не сработает. */
export const mazeDoorRef = (round: number, turn: number) => `q-maze-${round}-${turn}-door`
export const MAZE_VOIDED_MAX = 24

/** Строка телефона — отменённый выбор (написана не позже отмены)? Без метки времени строки — считаем отменённой. */
export function isMazeVoided(d: Pick<MazeState, 'voided' | 'cur'>, team: string, text: string, rowAt?: string | null): boolean {
  const t = text.trim()
  const key = /^\d+$/.test(t) ? String(Number(t)) : t
  const turn = d.cur?.turn
  return (d.voided ?? []).some(v => v.turn === turn && v.team === team && v.text === key
    && (!rowAt || !(Date.parse(rowAt) > Date.parse(v.at))))
}

/** Свернуть выбор с телефона: у команды, чей ход (`choose`), есть годная строка `-door` — выбрать эту дверь (`mazeChoose`).
 *  Мусор, закрытая/чужая цифра, отменённый выбор — null (нечего писать). */
export function mazeFoldDoor(d: MazeState, rows: (Pick<Answer, 'team_id' | 'question_ref' | 'answer_text'> & Partial<Pick<Answer, 'accepted_at' | 'updated_at'>>)[],
  round: number, tracks: number, rng: () => number, pauseUntil: string): MazeState | null {
  const cur = d.cur
  if (d.stage !== 'choose' || !cur) return null
  const row = rows.find(r => r.team_id === cur.team && r.question_ref === mazeDoorRef(round, cur.turn))
  const txt = row?.answer_text?.trim()
  if (!row || !txt || !/^\d{1,2}$/.test(txt)) return null
  if (isMazeVoided(d, cur.team, txt, row.accepted_at ?? row.updated_at)) return null
  return mazeChoose(d, cur.team, Number(txt), tracks, rng, pauseUntil)
}

/** pause → listen: началось воспроизведение; точка старта и длина отрывка фиксируются здесь. */
export function mazeStartListen(d: MazeState, startSec: number, listenSec: number): MazeState | null {
  const cur = d.cur
  if (d.stage !== 'pause' || !cur || !Number.isFinite(startSec) || startSec < 0 || !Number.isFinite(listenSec) || listenSec <= 0) return null
  return { ...d, stage: 'listen', cur: { ...cur, startSec, listenSec } }
}

/** listen → answering: отрывок кончился, ответ принимается до `deadline`. */
export function mazeListenDone(d: MazeState, deadline: string): MazeState | null {
  const cur = d.cur
  if (d.stage !== 'listen' || !cur) return null
  return { ...d, stage: 'answering', snippet: undefined, cur: { ...cur, deadline, judge: undefined } }
}

/** Вердикт по ответу (автопроверка, ведущий или «Пас» по времени = `ok: false`). Исход вычисляется ЗДЕСЬ по свежему состоянию.
 *  `team` — защита «откуда жали». Повторный вердикт на стадии `verdict` (до следующего хода) ПЕРЕСЧИТЫВАЕТ ход (исправление
 *  «всё-таки верно»); тот же вердикт — null. После следующего хода позиция задним числом не переписывается. */
export function mazeVerdict(d: MazeState, team: string, ok: boolean, by: 'auto' | 'host', nextAt: string, cfg: Pick<MazeCfg, 'pathLen'>): MazeState | null {
  const cur = d.cur
  if (!cur || cur.team !== team || cur.door == null || cur.track == null) return null
  let base = d
  if (d.stage === 'verdict') {
    const last = d.moves[d.moves.length - 1]
    if (!last || last.turn !== cur.turn || last.ok === ok) return null
    const exits = { ...d.exits }
    if (exits[team] === last.turn) delete exits[team]
    base = {
      ...d, stage: 'answering', snippet: undefined, moves: d.moves.slice(0, -1), guessed: last.ok ? d.guessed.filter(t => t !== last.track) : d.guessed,
      exits: Object.keys(exits).length ? exits : undefined,
      lastTurn: Object.keys(exits).length ? d.lastTurn : undefined,
    }
  } else if (d.stage !== 'answering') return null
  const door = mazeDoors(base.seed, base.teamSeeds[team] ?? 0, cur.fork).find(x => x.digit === cur.door)
  if (!door) return null
  const outcome: MazeMove['outcome'] = !ok ? 'miss' : door.kind === 'forward' ? 'forward' : 'dead'
  const move: MazeMove = { turn: cur.turn, team, fork: cur.fork, door: cur.door, track: cur.track, ok, outcome, by }
  let exits = base.exits
  let lastTurn = base.lastTurn
  if (outcome === 'forward' && cur.fork + 1 >= cfg.pathLen) {
    exits = { ...exits, [team]: cur.turn }
    if (lastTurn == null) {
      const p = base.order.indexOf(team)
      lastTurn = cur.turn + base.order.filter((t, j) => j > p && exits?.[t] == null).length
    }
  }
  return {
    ...base, stage: 'verdict', moves: [...base.moves, move], exits, lastTurn,
    guessed: ok && !base.guessed.includes(cur.track) ? [...base.guessed, cur.track] : base.guessed,
    cur: { ...cur, nextAt, judge: cur.judge },
  }
}

// ── настройки на игре ───────────────────────────────────
/** Допустимое число мелодий на пути: не меньше «наибольшая пройденная развилка + 1» (команда остаётся на развилке), а после
 *  первого выхода — без изменений (иначе вышедшая «вернулась» бы на путь). `note` объясняет, почему поставлено другое. */
export function fitMazePathLen(d: MazeState, want: number, current: number): { value: number; note?: string } {
  const lim = MAZE_LIMITS.pathLen
  const w = fit(want, current, lim, 1)
  if (d.exits && Object.keys(d.exits).length) return { value: current, ...(w !== current ? { note: 'Кто-то уже вышел из лабиринта — длину пути менять поздно.' } : {}) }
  const floor = Math.max(lim[0], mazeMaxFork(d) + 1)
  if (w < floor) return { value: floor, note: `Одна из команд уже на развилке ${mazeMaxFork(d) + 1}: меньше ${floor} нельзя.` }
  return { value: w }
}

/** Настройки с пульта (любая стадия, в том числе `done`); `roundSettings` — настройки раунда (текущие значения для зажима). Ничего не изменилось — null. Длина пути зажимается `fitMazePathLen`. */
export function mazeSetOver(d: MazeState, patch: MazeOver, roundSettings?: unknown): MazeState | null {
  const cur = mazeSettingsOf(roundSettings, d.over)
  const next: MazeOver = { ...d.over }
  if (patch.pathLen != null) next.pathLen = fitMazePathLen(d, patch.pathLen, cur.pathLen).value
  if (patch.pauseSec != null) next.pauseSec = fit(patch.pauseSec, cur.pauseSec, MAZE_LIMITS.pauseSec, 1)
  if (patch.previewSec != null) next.previewSec = fit(patch.previewSec, cur.previewSec, MAZE_LIMITS.previewSec, 1)
  if (patch.answerSec != null) next.answerSec = fit(patch.answerSec, cur.answerSec, MAZE_LIMITS.answerSec, 1)
  if (patch.listenMin != null) next.listenMin = fit(patch.listenMin, cur.listenMin, MAZE_LIMITS.listenMin, 1)
  if (patch.listenMax != null) next.listenMax = fit(patch.listenMax, cur.listenMax, MAZE_LIMITS.listenMax, 1)
  if (patch.perCorrect != null) next.perCorrect = fit(patch.perCorrect, cur.perCorrect, MAZE_LIMITS.perCorrect, 0.5)
  if (patch.placePoints != null) next.placePoints = fitPlaces(patch.placePoints)
  if (patch.chooseMode === 'voice' || patch.chooseMode === 'phones') next.chooseMode = patch.chooseMode
  return JSON.stringify(next) === JSON.stringify(d.over ?? {}) ? null : { ...d, over: next }
}

// ── места и очки ────────────────────────────────────────
/** Команды от первого места к последнему: вышедшие — по меньшему числу своих ходов, при равенстве раньше по очереди;
 *  невышедшие — по числу пройденных развилок (больше — выше), при равенстве раньше по очереди. */
export function mazePlaces(d: MazeState): string[] {
  const idx = (t: string) => d.order.indexOf(t)
  const out = d.order.filter(t => mazeExited(d, t))
  const exited = out.sort((a, b) => mazeMovesOf(d, a).length - mazeMovesOf(d, b).length || idx(a) - idx(b))
  const rest = d.order.filter(t => !mazeExited(d, t)).sort((a, b) => mazeForwards(d, b) - mazeForwards(d, a) || idx(a) - idx(b))
  return [...exited, ...rest]
}

/** Очки раунда в зачёте — 0…100 (так их читает `totals.ts`). ОДНА функция зажима для подсчёта, итогов и карточек экранов. */
export const clampMazePts = (n: number): number => (Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0)

export interface MazeScore { correct: number; place: number; pts: number }
/** Очки раунда: верных × perCorrect (тупики тоже) + очки за место (мест больше, чем чисел в таблице, — 0). */
export function mazeScores(d: MazeState, cfg: Pick<MazeCfg, 'perCorrect' | 'placePoints'>): Record<string, MazeScore> {
  const res: Record<string, MazeScore> = {}
  mazePlaces(d).forEach((team, i) => {
    const correct = d.moves.filter(m => m.team === team && m.ok).length
    res[team] = { correct, place: i + 1, pts: clampMazePts(correct * cfg.perCorrect + (cfg.placePoints[i] ?? 0)) }
  })
  return res
}

// ── строки-итоги для подсчёта (HANDOFF §3he) ────────────
/** Итог каждой команды одной строкой `q-maze-res-<раунд>`: `stake` = очки раунда (то, что читает `totals.ts`), `answer_text` = JSON
 *  `{place, correct, moves, exitTurn}` (для экспорта и независимой сверки). Строки пишутся ОДНИМ `upsertAnswers`. */
export function mazeResultRows(d: MazeState, round: number, game: string, cfg: Pick<MazeCfg, 'perCorrect' | 'placePoints'>, at: string): AnswerUpsert[] {
  const sc = mazeScores(d, cfg)
  return d.order.map(team => ({
    team_id: team, game_id: game, question_ref: mazeResRef(round), round_number: round, is_correct: null, updated_at: at,
    stake: sc[team]?.pts ?? 0,
    answer_text: JSON.stringify({ place: sc[team]?.place ?? 0, correct: sc[team]?.correct ?? 0, moves: mazeMovesOf(d, team).length, exitTurn: d.exits?.[team] ?? null }),
  }))
}

/** Состояние `done`, а строк-итогов нет или их `stake` не равен очкам при ТЕКУЩИХ настройках — итоги надо (пере)записать. */
export function mazeResultsStale(d: MazeState, rows: Pick<Answer, 'team_id' | 'question_ref' | 'stake'>[], round: number, cfg: Pick<MazeCfg, 'perCorrect' | 'placePoints'>): boolean {
  if (d.stage !== 'done') return false
  const sc = mazeScores(d, cfg)
  return d.order.some(team => {
    const r = rows.find(a => a.team_id === team && a.question_ref === mazeResRef(round))
    return !r || Number(r.stake ?? NaN) !== (sc[team]?.pts ?? 0)
  })
}
