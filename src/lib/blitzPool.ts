// ═══ БАНК ВОПРОСОВ БЛИЦА: неотыгранное переезжает между квизами (9.80) ═══
// Просьба ведущего: «чтобы в блице переносились все неотыгранные вопросы в
// банк вопросов для блица».
//
// Цикл такой:
//   1. В банке (пакет со статусом 'bank') есть рубрика «БЛИЦ» — раунд с
//      механикой blitz. Это и есть запас неотыгранных вопросов.
//   2. Готовя новый квиз, ведущий в раунде блица жмёт «Забрать из банка
//      блица»: все вопросы рубрики ПЕРЕЕЗЖАЮТ в раунд (копия + удаление из
//      банка) — один вопрос не окажется в двух квизах сразу.
//   3. Блиц сыгран — проектор сам возвращает в банк всё, что не успели
//      показать. То же можно сделать кнопкой в редакторе (если проектор
//      был без входа редактора или раунд не доигран).
//
// Дубликаты не плодятся ни в одну сторону: вопрос с тем же текстом и
// ответом уже в банке / уже в раунде — пропускается. Поэтому возврат можно
// вызывать сколько угодно раз (проектор + кнопка) — результат тот же.
import { isDevMode } from './devSeed'
import {
  type QRow, questionKey, questionsToTake, findRubric, getOrCreateRubric, listQuestions, insertCopies, removeFromBank,
} from './questionPool'

/** Ключ «тот же вопрос»: текст без регистра/лишних пробелов + ответ + медиа. */
export const blitzKey = questionKey

/** Что вернуть в банк: не скрытые, не показанные (ни по отметке в базе,
 *  ни по списку показанных в этой игре — отметка `played_at` пишется
 *  асинхронно и могла не долететь), и которых в банке ещё нет. */
export function blitzToReturn(round: QRow[], bank: QRow[], usedInGame: string[] = []): QRow[] {
  const inBank = new Set(bank.map(blitzKey))
  const seen = new Set<string>()
  return round.filter(q => {
    if (q.hidden || q.played_at || usedInGame.includes(q.id)) return false
    const k = blitzKey(q)
    if (inBank.has(k) || seen.has(k)) return false
    seen.add(k)
    return true
  })
}

/** Что забрать из банка в раунд: не скрытые и которых в раунде ещё нет. */
export const blitzToTake = questionsToTake

/** Рубрика «БЛИЦ» в банке, если она уже есть (без создания). */
export const findBlitzRubric = () => findRubric('blitz')

/** Рубрика «БЛИЦ» в банке — найти или завести. */
export const getOrCreateBlitzRubric = () =>
  getOrCreateRubric('blitz', 'БЛИЦ', { teamSeconds: 60, timeoutPenalty: 10 }, 30)

/** Вернуть неотыгранные вопросы раунда блица в банк. Возвращает, сколько
 *  вопросов добавлено (0 — всё уже там или возвращать нечего). */
export async function returnUnplayedBlitz(roundId: string, usedInGame: string[] = []): Promise<number> {
  const rubric = await getOrCreateBlitzRubric()
  if (rubric === roundId) return 0          // сам банк в банк не возвращаем
  const [round, bank] = await Promise.all([listQuestions(roundId), listQuestions(rubric)])
  const rows = blitzToReturn(round, bank, usedInGame)
  await insertCopies(rubric, rows)
  return rows.length
}

/** Забрать все вопросы из банка блица в раунд (переезд: в банке их больше
 *  нет). Возвращает, сколько добавлено в раунд. */
export async function takeBlitzFromBank(roundId: string): Promise<number> {
  const rubric = await getOrCreateBlitzRubric()
  if (rubric === roundId) return 0
  const [bank, round] = await Promise.all([listQuestions(rubric), listQuestions(roundId)])
  const rows = blitzToTake(bank, round)
  await insertCopies(roundId, rows)
  // из банка убираем ВСЁ, что теперь лежит в раунде, — и только что
  // скопированное, и то, что там уже было (дубликат)
  const inRound = new Set([...round.filter(q => !q.hidden), ...rows].map(blitzKey))
  const gone = bank.filter(q => !q.hidden && inRound.has(blitzKey(q))).map(q => q.id)
  const stuck = await removeFromBank(gone, rubric)
  if (stuck > 0) {
    throw new Error(`скопировано ${rows.length}, но ${stuck} не удалось убрать из банка — нет прав на банк (они остались там, и следующий квиз заберёт их снова)`)
  }
  return rows.length
}

/** Блиц закончился (кто бы ни записал итог — проектор или пульт):
 *  1) копии ПОКАЗАННЫХ вопросов, лежащие в банке (например, вернулись туда
 *     после репетиции или прошлой игры этого пакета), убираются — сыгранное
 *     не должно приехать в следующий квиз;
 *  2) непоказанное возвращается в банк.
 *  В режиме репетиции (`?dev=1`) ничего не делает: репетиция не игра, её
 *  «непоказанное» — это весь пакет. Ошибки — вызывающему (в консоль). */
export async function afterBlitzFinished(roundId: string, shownIds: string[]): Promise<void> {
  if (isDevMode()) return
  const rubric = await getOrCreateBlitzRubric()
  if (rubric === roundId) return
  const [round, bank] = await Promise.all([listQuestions(roundId), listQuestions(rubric)])
  const shownKeys = new Set(round.filter(q => shownIds.includes(q.id)).map(blitzKey))
  await removeFromBank(bank.filter(q => !q.hidden && shownKeys.has(blitzKey(q))).map(q => q.id), rubric)
  const fresh = bank.filter(q => !shownKeys.has(blitzKey(q)))
  await insertCopies(rubric, blitzToReturn(round, fresh, shownIds))
}

/** Сколько вопросов сейчас ждёт в банке блица (для подписи кнопки).
 *  Ничего не создаёт — рубрики нет, значит 0. */
export async function blitzBankCount(): Promise<number> {
  const rubric = await findBlitzRubric()
  if (!rubric) return 0
  return (await listQuestions(rubric)).filter(q => !q.hidden).length
}

/** Сколько вопросов раунда отмечены показанными — для предупреждения перед
 *  ручным «Вернуть» (0 — блиц, похоже, не играли или отметки не дошли). */
export async function blitzPlayedCount(roundId: string): Promise<{ played: number; total: number }> {
  const qs = (await listQuestions(roundId)).filter(q => !q.hidden)
  return { played: qs.filter(q => q.played_at).length, total: qs.length }
}

/** Какие вопросы зал видел к концу блица: сгоревшие + тот, что был на
 *  экране в момент конца (время команды вышло / ведущий прервал). Одна
 *  формула для проектора и пульта — итог блица пишет тот, кто нажал. */
export function blitzShownIds(
  prev: { current?: { questionId: string } | null } | null | undefined,
  next: { used: string[]; current?: { questionId: string } | null },
): string[] {
  return [...new Set([...next.used,
    ...(prev?.current ? [prev.current.questionId] : []),
    ...(next.current ? [next.current.questionId] : [])])]
}
