// ═══ Сверка начислений репетиции: чистая часть (без сети) ═══
// Вынесено из devSeed.ts (тот тянет supabase и не грузится в тестах).
// ВАЖНО: здесь НЕТ импортов из totals.ts/scoring.ts/stakesPenalty.ts — сверка
// считает по правилам СЛОВАМИ и обязана оставаться независимой от кода
// подсчёта (CLAUDE.md: «Сверка должна быть независимой»).

import type { Answer } from '../types/quiz'

/** Служебные строки (ручные начисления, итоги блица, маркеры штрафа): это НЕ
 *  ответы команд. Раньше `expectedForRound` считал `q-adjust-*` верными
 *  ответами (is_correct: true) и завышал ожидание. */
export const isServiceRef = (ref: string): boolean =>
  /^(q-paper-|q-adjust-|q-blitz|q-maze-res-)/.test(ref)

/** Ответы команды в раунде без служебных строк. */
export function answersOfTeam(answers: Answer[], teamId: string, roundNumber: number): Answer[] {
  return answers.filter(a => a.team_id === teamId && a.round_number === roundNumber && !isServiceRef(a.question_ref))
}

/** Для боевого подсчёта по пакету «из одного раунда»: номер раунда в ключах
 *  маркера/отмены штрафа переписывается на 0 (раунд в пакете стал нулевым). */
export function remapStakesRef(ref: string, roundNumber: number): string {
  // и итог «Лабиринта» `q-maze-res-<раунд>` (10.139): totals читает его по номеру раунда в пакете «из одного раунда» (0)
  const m = /^(q-adjust-stk(?:off)?-|q-maze-res-)(\d+)$/.exec(ref)
  return m && Number(m[2]) === roundNumber ? `${m[1]}0` : ref
}

/** «Ставки уникальные» без штрафа, по правилам: верно — ставка + 1, неверно —
 *  минус ставка, не проверено — 0. */
export function expectedStakesBase(mine: Answer[]): number {
  let sum = 0
  for (const a of mine) {
    if (a.is_correct === null) continue
    const st = Number(a.stake ?? 0)
    sum += a.is_correct ? st + 1 : -st
  }
  return sum
}

/** Пустой ответ — в нём нет ни одной буквы или цифры (пробелы, «—», «?», «...» — пусто;
 *  буквы — русские и латинские, как в проверке ответов). Написано отдельно от normalize() боевого кода, словами правила. */
function hasNoContent(text: string | null | undefined): boolean {
  return !/[a-zа-яё0-9]/i.test(text ?? '')
}

/** Штраф за ставки, посчитанный СЛОВАМИ правил (положительное число или 0):
 *  — «неиспользованные»: сумма всего набора минус сумма поставленных значений
 *    (каждое значение один раз); работает, только если вопросов столько же,
 *    сколько значений в наборе, значения не повторяются, а непоставленных
 *    вопросов столько же, сколько неиспользованных значений;
 *  — «пустой ответ со ставкой» (нет текста и нет вердикта): минус ставка.
 *  Штраф действует, только если раунд закрыт (есть маркер `q-adjust-stk-<ri>`)
 *  и ведущий не отменил его (`q-adjust-stkoff-<ri>` с текстом waive).
 *  Команда без единой строки по вопросам раунда штрафуется на сумму всего набора
 *  ставок (решение ведущего; ведущий снимает штраф «НЕ ШТРАФОВАТЬ»). */
export function expectedStakesPenalty(opts: {
  questionIds: string[]
  stakesValues: number[]
  roundIndex: number
  teamId: string
  answers: Answer[]        // ВСЕ строки (маркер хранится в той же таблице)
}): number {
  const { questionIds, stakesValues, roundIndex, teamId, answers } = opts
  const mineAll = answers.filter(a => a.team_id === teamId)
  // маркер с текстом 'open' — раунд снова принимает ответы (вернулись «Назад»), минуса нет
  const marker = mineAll.some(a => a.question_ref === `q-adjust-stk-${roundIndex}` && a.answer_text !== 'open')
  const waive = mineAll.find(a => a.question_ref === `q-adjust-stkoff-${roundIndex}`)
  if (!marker || waive?.answer_text === 'waive') return 0

  const rows = questionIds.map(id => mineAll.find(a => a.question_ref === `q-${id}`))

  let penalty = 0
  // пустой ответ со ставкой
  for (const r of rows) {
    if (r && r.stake != null && r.is_correct === null && hasNoContent(r.answer_text))
      penalty += Number(r.stake)
  }
  // неиспользованные ставки
  const withoutStake = rows.filter(r => !r || r.stake == null).length
  if (withoutStake > 0) {
    const set = stakesValues
    const distinct = new Set(set).size === set.length
    if (set.length > 0 && distinct && set.length === questionIds.length) {
      const used = new Set(rows.filter(r => r && r.stake != null).map(r => Number(r!.stake)))
      const unused = set.filter(v => !used.has(v))
      if (unused.length === withoutStake) penalty += unused.reduce((s, v) => s + v, 0)
    }
  }
  return penalty
}

/** «Лабиринт» (10.139), правилами СЛОВАМИ — без maze.ts/totals.ts. Очки команды за раунд =
 *  верные ответы × очки за верный (по умолчанию 0,5) + очки за место из таблицы (по умолчанию 5/3/2, дальше 0).
 *  Верные ответы — строки хода `q-maze-<раунд>-<ход>` с `is_correct === true` (тупики тоже: верно есть верно).
 *  Места: сначала вышедшие — у кого меньше своих ходов, при равенстве раньше вышедшая (ход выхода раньше = раньше по очереди);
 *  потом не вышедшие — у кого больше пройденных развилок, при равенстве раньше по очереди. Число ходов, ход выхода, пройденные развилки
 *  и очередь репетиция кладёт в JSON итога `q-maze-res-<раунд>` (`moves`, `exitTurn`, `forwards`, `order`; в настоящей игре двух последних нет —
 *  там сверяются только вышедшие). Больше 100 очков раунд не даёт. `answers` — ВСЕ строки игры (итоги — служебные). */
export function expectedMaze(settings: unknown, roundNumber: number, teamId: string, answers: Answer[]): number {
  const s = (settings ?? {}) as { perCorrect?: unknown; placePoints?: unknown }
  const per = typeof s.perCorrect === 'number' && Number.isFinite(s.perCorrect) ? s.perCorrect : 0.5
  const table = Array.isArray(s.placePoints) && s.placePoints.length ? s.placePoints.slice(0, 4).map(Number) : [5, 3, 2]
  const inRound = answers.filter(a => a.round_number === roundNumber)
  const moveRow = new RegExp(`^q-maze-${roundNumber}-\\d+$`)
  const resRow = `q-maze-res-${roundNumber}`
  const info = new Map<string, { moves: number; exitTurn: number | null; forwards: number; order: string[] }>()
  for (const a of inRound) {
    if (a.question_ref !== resRow) continue
    try {
      const j = JSON.parse(a.answer_text ?? '{}') as { moves?: number; exitTurn?: number | null; forwards?: number; order?: string[] }
      info.set(a.team_id, { moves: Number(j.moves ?? 0), exitTurn: j.exitTurn ?? null, forwards: Number(j.forwards ?? 0), order: Array.isArray(j.order) ? j.order : [] })
    } catch { /* битый итог — места не определить */ }
  }
  const me = info.get(teamId)
  if (!me) return 0
  const teams = [...info.keys()]
  const pos = (t: string) => { const i = me.order.indexOf(t); return i < 0 ? 1e9 : i }
  const exited = teams.filter(t => info.get(t)!.exitTurn != null)
    .sort((x, y) => info.get(x)!.moves - info.get(y)!.moves || (info.get(x)!.exitTurn as number) - (info.get(y)!.exitTurn as number))
  const rest = teams.filter(t => info.get(t)!.exitTurn == null)
    .sort((x, y) => info.get(y)!.forwards - info.get(x)!.forwards || pos(x) - pos(y))
  const place = [...exited, ...rest].indexOf(teamId)
  const right = inRound.filter(a => a.team_id === teamId && moveRow.test(a.question_ref) && a.is_correct === true).length
  const pts = right * per + (table[place] ?? 0)
  return Math.min(100, Math.max(0, pts))
}
