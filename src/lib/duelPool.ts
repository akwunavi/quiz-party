// ═══ БАНК «ДУЭЛИ МЕЛОДИЙ»: неугаданные и неигравшие треки переезжают между квизами (10.126, HANDOFF §3hd) ═══
// По образцу блица (blitzPool.ts), рубрика «ДУЭЛЬ МЕЛОДИЙ» (механика `melody_duel`) в банке. Правила словами:
//  • в банк уходит всё, что НЕ угадали: не сыгранные (до них не дошли) и сыгранные, но никто не ответил верно;
//  • угаданное остаётся в квизе и в банк не возвращается; его копии, если лежат в банке, оттуда убираются;
//  • скрытые вопросы не возвращаются; тот же вопрос (`questionKey`) не задваивается ни в одну сторону;
//  • в режиме репетиции (`?dev=1`) не делается ничего: репетиция не игра.
// Трек №N состояния дуэли = N-й ВИДИМЫЙ (не скрытый) вопрос раунда по позиции — так же его видит загрузчик пака.
import { isDevMode } from './devSeed'
import {
  type QRow, questionKey, questionsToTake, findRubric, getOrCreateRubric, listQuestions, insertCopies, removeFromBank,
} from './questionPool'
import { duelGuessedTracks } from './duel'

export { duelGuessedTracks }

/** Что вернуть в банк: не скрытые, не угаданные (по id) и которых в банке ещё нет. Сыгранные неугаданные возвращаются. */
export function duelToReturn(round: QRow[], bank: QRow[], guessedIds: string[] = []): QRow[] {
  const inBank = new Set(bank.filter(q => !q.hidden).map(questionKey))
  const seen = new Set<string>()
  return round.filter(q => {
    if (q.hidden || guessedIds.includes(q.id)) return false
    const k = questionKey(q)
    if (inBank.has(k) || seen.has(k)) return false
    seen.add(k)
    return true
  })
}

export const findDuelRubric = () => findRubric('melody_duel')
export const getOrCreateDuelRubric = () =>
  getOrCreateRubric('melody_duel', 'ДУЭЛЬ МЕЛОДИЙ', { circles: 1 }, 30)

/** Дуэль закончилась (кто бы ни нажал — проектор или пульт): копии УГАДАННЫХ вопросов убираются из банка,
 *  остальное возвращается. Идемпотентна: повтор ничего не задваивает и не удаляет лишнего. Ошибки — вызывающему. */
export async function afterDuelFinished(roundId: string, guessedTracks: number[]): Promise<void> {
  if (isDevMode()) return
  const rubric = await getOrCreateDuelRubric()
  if (rubric === roundId) return                 // сам банк в банк не возвращаем
  const [round, bank] = await Promise.all([listQuestions(roundId), listQuestions(rubric)])
  const visible = round.filter(q => !q.hidden)
  const guessed = guessedTracks.map(t => visible[t]).filter((q): q is QRow => !!q)
  const guessedKeys = new Set(guessed.map(questionKey))
  const stuck = await removeFromBank(bank.filter(q => !q.hidden && guessedKeys.has(questionKey(q))).map(q => q.id))
  const fresh = bank.filter(q => !guessedKeys.has(questionKey(q)))
  await insertCopies(rubric, duelToReturn(round, fresh, guessed.map(q => q.id)))
  if (stuck > 0) throw new Error(`угаданных копий не удалось убрать из банка: ${stuck} — нет прав на банк`)
}

/** Забрать все вопросы из банка дуэли в раунд (переезд: в банке их больше нет). Возвращает, сколько добавлено. */
export async function takeDuelFromBank(roundId: string): Promise<number> {
  const rubric = await getOrCreateDuelRubric()
  if (rubric === roundId) return 0
  const [bank, round] = await Promise.all([listQuestions(rubric), listQuestions(roundId)])
  const rows = questionsToTake(bank, round)
  await insertCopies(roundId, rows)
  const inRound = new Set([...round.filter(q => !q.hidden), ...rows].map(questionKey))
  const stuck = await removeFromBank(bank.filter(q => !q.hidden && inRound.has(questionKey(q))).map(q => q.id))
  if (stuck > 0) {
    throw new Error(`скопировано ${rows.length}, но ${stuck} не удалось убрать из банка — нет прав на банк (они остались там, и следующий квиз заберёт их снова)`)
  }
  return rows.length
}

/** Сколько вопросов ждёт в банке дуэли (для подписи кнопки). Ничего не создаёт. */
export async function duelBankCount(): Promise<number> {
  const rubric = await findDuelRubric()
  if (!rubric) return 0
  return (await listQuestions(rubric)).filter(q => !q.hidden).length
}
