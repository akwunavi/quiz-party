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
  const m = /^(q-adjust-stk(?:off)?-)(\d+)$/.exec(ref)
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
