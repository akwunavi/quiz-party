// ═══ Подсчёт баллов: чистые функции, покрыты тестами ═══
// Принцип: автопроверка = черновик оценки, финальное слово админа —
// поле is_correct в answers (true/false), эти функции считают ИТОГ по is_correct.

export interface ScoredAnswer {
  questionIndex: number
  isCorrect: boolean | null     // null = не проверен/пусто
  stake?: number | null
  /** секунды заявки в «Угадай мелодию»: по ним считается балл,
   *  если ставка (stake) осталась пустой */
  bidSeconds?: number | null
}

/** standard: 1 балл (или pointsPerQuestion) за верный */
export function scoreStandard(answers: ScoredAnswer[], pointsPerQuestion = 1): number {
  return answers.reduce((s, a) => s + (a.isCorrect ? pointsPerQuestion : 0), 0)
}

/** test_stop (Р3): идём по порядку; верный +1; ПУСТОЙ (null) = пропуск;
 *  первый НЕВЕРНЫЙ = стоп, дальше не считаем. */
export function scoreTestStop(answers: ScoredAnswer[]): number {
  const sorted = [...answers].sort((a, b) => a.questionIndex - b.questionIndex)
  let total = 0
  for (const a of sorted) {
    if (a.isCorrect === null) continue        // пропуск — не ошибка
    if (a.isCorrect) total += 1
    else break                                // стоп после первой ошибки
  }
  return total
}

/** stakes_unique (Р5): верно = ставка + 1, неверно = −ставка.
 *  Уникальность ставок валидируется на вводе (телефон), тут просто считаем. */
export function scoreStakesUnique(answers: ScoredAnswer[]): number {
  return answers.reduce((s, a) => {
    if (a.isCorrect === null) return s
    const stake = a.stake ?? 0
    return s + (a.isCorrect ? stake + 1 : -stake)
  }, 0)
}

/** stakes_free (Р7, ставка бинарная 0|2):
 *  со ставкой: верно +3 (2+1), неверно −2; без ставки: 1/0. */
export function scoreStakesFree(answers: ScoredAnswer[]): number {
  return answers.reduce((s, a) => {
    if (a.isCorrect === null) return s
    const stake = a.stake ?? 0
    if (stake > 0) return s + (a.isCorrect ? stake + 1 : -stake)
    return s + (a.isCorrect ? 1 : 0)
  }, 0)
}

/** thematic_x2 (Р6): база — standard; удвоение отдельной ручной кнопкой админа. */
export function scoreThematic(answers: ScoredAnswer[], doubled: boolean): number {
  const base = scoreStandard(answers)
  return doubled ? base * 2 : base
}

/** jeopardy (Р4): сумма value верных плиток. */
export function scoreJeopardy(tiles: { value: number; isCorrect: boolean | null }[]): number {
  return tiles.reduce((s, t) => s + (t.isCorrect ? t.value : 0), 0)
}

/** crossword: 1 балл за каждое верное слово. */
export function scoreCrossword(answers: ScoredAnswer[]): number {
  return scoreStandard(answers, 1)
}

/** sprint («120 секунд»): 2 балла за верный + бонус, если верны ВСЕ вопросы. */
export function scoreSprint(answers: ScoredAnswer[], perQuestion = 2, allBonus = 5): number {
  const answered = answers.filter(a => a.isCorrect !== null)
  const correct = answers.filter(a => a.isCorrect === true).length
  const base = correct * perQuestion
  const all = answers.length > 0 && correct === answers.length && answered.length === answers.length
  return base + (all ? allBonus : 0)
}

/** melody: баллы записаны в stake при выставлении оценки ведущим (2 / 1 / 0.5). */
/** Балл за трек по величине ставки — те же правила, что в самом раунде:
 *  ставка 2–5 секунд даёт 2 балла, 6–10 секунд — 1 балл. */
export function melodyPointsFor(bidSeconds: number | null): number {
  if (bidSeconds == null || bidSeconds <= 0) return 1
  return bidSeconds <= 5 ? 2 : 1
}

/** melody: балл записан в stake при оценке ведущим.
 *
 *  ВАЖНО. Ответ можно отметить верным и НЕ из модалки трека (например,
 *  кнопкой в общем разборе ответов) — тогда is_correct = true, а stake
 *  остаётся пустым, и трек молча давал НОЛЬ. Поэтому при пустой ставке
 *  считаем балл по секундам заявки — по тем же правилам раунда. */
export function scoreMelody(answers: ScoredAnswer[]): number {
  return answers.reduce((sum, a) => {
    if (!a.isCorrect) return sum
    if (a.stake != null) return sum + a.stake
    return sum + melodyPointsFor(a.bidSeconds ?? null)
  }, 0)
}

/** race: баллы записаны в stake при финише (5/4/3/2/1 по месту собаки). */
export function scoreRace(answers: ScoredAnswer[]): number {
  return answers.reduce((s, a) => s + (a.isCorrect ? (a.stake ?? 0) : 0), 0)
}

/** four_pics («3 попытки»): балл зависит от фазы, в которой отправлен
 *  ПОСЛЕДНИЙ ответ команды (лежит в stake) — 2/1/0.5 за фазу 1/2/3. */
export function revealPointsFor(phase: number | null | undefined): number {
  if (phase === 1) return 2
  if (phase === 2) return 1
  if (phase === 3) return 0.5
  return 0
}

/** four_pics: сумма баллов по всем верным ответам раунда (обычно один). */
export function scoreReveal(answers: ScoredAnswer[]): number {
  return answers.reduce((s, a) => s + (a.isCorrect ? revealPointsFor(a.stake ?? null) : 0), 0)
}

/** melody_duel («Дуэль мелодий», 10.125): очки записаны в stake при исходе матча — 2 первой верно, 1 второй верно.
 *  Зажим: верный ответ с пустой/нулевой ставкой — минимум 1, с любой большей — не больше 2. Откат на autocheck
 *  НЕТ: `is_correct` пустой = 0, решает исход матча/ведущий, а не текст ответа. */
export function duelPointsFor(stake: number | null | undefined): number {
  const n = Number(stake)
  if (!Number.isFinite(n)) return 1
  return Math.min(2, Math.max(1, Math.round(n)))
}
export function scoreDuel(answers: ScoredAnswer[]): number {
  return answers.reduce((s, a) => s + (a.isCorrect === true ? duelPointsFor(a.stake) : 0), 0)
}
