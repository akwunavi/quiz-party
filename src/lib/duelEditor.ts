// ═══ «Дуэль мелодий»: редактор — шаблон раунда, зажим настроек, проверка пакета (10.130, HANDOFF §3hd, этап 6) ═══
// Чистая логика без сети и React. Один трек = один вопрос раунда (`pack_questions`): тема — `question_text`, аудио — `media.question[0]`,
// верный ответ — `answer.correct` (free_text), «принимаем также» — `answer.accept`. Границы настроек — те же, что у `duelSettingsOf` (игра),
// но здесь они ещё и объясняются ведущему текстом: серая кнопка молчит, зажатое значение должно сказать, почему оно изменилось.
import type { DuelSettings, Question } from '../types/quiz'
import { DUEL_ANSWER_SEC, DUEL_SECOND_LISTEN_SEC, duelSettingsOf } from './duel'
import { DUEL_MAX_BID } from './duelAuction'
import { duelTrackCount } from './duelSchedule'
import { hasQuestionAudio } from './questionFields'
import { variantCollisions } from './melodyJudge'

/** Настройки НОВОГО раунда дуэли. `autoJudge: true` — РЕКОМЕНДАЦИЯ, решение ведущего ещё не принято (HANDOFF §3hd, этап 6): ответ набирается на телефоне,
 *  без автопроверки каждый ответ ведущему приходится судить руками; у старых/уже созданных раундов значение не трогаем. */
export const DUEL_ROUND_DEFAULTS: Required<Pick<DuelSettings, 'secondListenSec' | 'maxBidSec' | 'bidMode' | 'circles' | 'answerSec' | 'autoJudge' | 'judgeParts'>> = {
  secondListenSec: DUEL_SECOND_LISTEN_SEC, maxBidSec: DUEL_MAX_BID, bidMode: 'voice', circles: 1, answerSec: DUEL_ANSWER_SEC, autoJudge: true, judgeParts: 'all',
}

export type DuelNumKey = 'secondListenSec' | 'maxBidSec' | 'circles' | 'answerSec'

/** Допустимые границы числовых настроек (включительно). Верхняя граница торга ≥ 2: при 1 торга нет (первая же ставка — итог). */
export const DUEL_LIMITS: Record<DuelNumKey, { min: number; max: number }> = {
  secondListenSec: { min: 1, max: 60 },
  maxBidSec: { min: 2, max: 30 },
  circles: { min: 1, max: 20 },
  answerSec: { min: DUEL_ANSWER_SEC, max: 300 },
}

const REASON: Record<DuelNumKey, { low: string; high: string }> = {
  secondListenSec: { low: 'Вторая команда слушает минимум 1 секунду.', high: 'Отрывок для второй команды — не длиннее 60 секунд.' },
  maxBidSec: { low: 'Торг идёт от 1 до верхней границы секунд: меньше 2 торговаться не о чем (первая же ставка станет итогом).', high: 'Верхняя граница торга — не больше 30 секунд: отрывок такой длины не удержит зал.' },
  circles: { low: 'Хотя бы один круг.', high: 'Не больше 20 кругов.' },
  answerSec: { low: `Время на ответ — минимум ${DUEL_ANSWER_SEC} секунд: ответ набирают на телефоне, за меньшее время не успеют.`, high: 'Время на ответ — не больше 300 секунд (5 минут).' },
}

/** Значение настройки → в допустимые границы + объяснение, если пришлось менять (null — значение принято как есть). */
export function fitDuelSetting(key: DuelNumKey, raw: number): { value: number; note: string | null } {
  const { min, max } = DUEL_LIMITS[key]
  const n = Math.round(Number(raw))
  if (!Number.isFinite(n)) return { value: min, note: REASON[key].low }
  if (n < min) return { value: min, note: REASON[key].low }
  if (n > max) return { value: max, note: REASON[key].high }
  return { value: n, note: null }
}

/** Настройки раунда для показа в редакторе: значения по умолчанию там, где ничего не записано, — ровно то, что прочтёт игра (`duelSettingsOf`). */
export function duelSettingsView(settings: unknown): typeof DUEL_ROUND_DEFAULTS {
  const s = (settings ?? {}) as DuelSettings
  const g = duelSettingsOf(settings)
  return {
    secondListenSec: g.secondListenSec, maxBidSec: g.maxBidSec, circles: g.circles, answerSec: g.answerSec,
    bidMode: s.bidMode === 'phones' ? 'phones' : 'voice',
    // старый раунд без записи автопроверки — выключена (как в игре: `!!st.autoJudge`); рекомендация касается только шаблона нового
    autoJudge: !!s.autoJudge, judgeParts: s.judgeParts === 'any' ? 'any' : 'all',
  }
}

/** Трек раунда — вопрос с темой, звуком и верным ответом. */
/** Ответ трека при правке «верного ответа»: `display` = ВЕСЬ ответ («AC/DC — Highway to Hell»), а не часть до «/» — варианты написания
 *  живут в `accept` (10.132; раньше «AC/DC…» обрезалось до «AC»). Остальные поля ответа (`accept`) сохраняются. */
export function duelCorrectAnswer(prev: Question['answer'], v: string): Question['answer'] {
  const base = prev.mode === 'free_text' ? prev : { mode: 'free_text' as const }
  return { ...base, mode: 'free_text', correct: v, display: v.trim() } as Question['answer']
}

export interface DuelTrackLike { question_text: string; media: Question['media']; answer: Question['answer']; hidden?: boolean }

/** Чего не хватает треку для игры (пусто — трек годен). Обязательны тема, аудио, верный ответ. */
export function duelTrackProblems(q: DuelTrackLike): string[] {
  const out: string[] = []
  if (!q.question_text.trim()) out.push('нет темы')
  if (!hasQuestionAudio(q.media.question)) out.push('нет аудиофайла')
  if (q.answer.mode !== 'free_text') out.push('тип ответа должен быть текстовым')
  else if (!q.answer.correct.trim()) out.push('нет верного ответа')
  return out
}

/** Дубль тем внутри раунда (без учёта регистра/пробелов): список групп номеров треков (с 1), в группе ≥ 2. */
export function duelDuplicateTopics(qs: readonly DuelTrackLike[]): { topic: string; tracks: number[] }[] {
  const by = new Map<string, { topic: string; tracks: number[] }>()
  qs.forEach((q, i) => {
    const k = q.question_text.replace(/\s+/g, ' ').trim().toLowerCase()
    if (!k) return
    const g = by.get(k) ?? { topic: q.question_text.replace(/\s+/g, ' ').trim(), tracks: [] }
    g.tracks.push(i + 1); by.set(k, g)
  })
  return [...by.values()].filter(g => g.tracks.length > 1)
}

/** Хватает ли треков на заданные круги: предупреждение текстом или null. Число команд на редактировании неизвестно, поэтому смотрим на 2–3
 *  (минимум), 4 и 6 команд: `duelTrackCount(n, circles)` — тот же расчёт, что у игры. */
export function duelTracksNote(tracks: number, circles: number): string | null {
  const need = (n: number) => duelTrackCount(n, circles)
  const m = circles % 100, d = circles % 10
  const c = `${circles} ${m >= 11 && m <= 14 ? 'кругов' : d === 1 ? 'круг' : d >= 2 && d <= 4 ? 'круга' : 'кругов'}`
  if (tracks < need(2)) return `Треков ${tracks}, а на ${c} нужно минимум ${need(2)} (даже для двух команд) — раунд закончится раньше срока`
  if (tracks < need(4)) return `Треков ${tracks}: хватит на 2–3 команды; для 4 команд на ${c} нужно ${need(4)}`
  if (tracks < need(6)) return `Треков ${tracks}: хватит на 2–5 команд; для 6 команд на ${c} нужно ${need(6)}`
  return null
}

/** Предупреждения автопроверки: тот же анализ, что у «Угадай мелодию» (`variantCollisions`): вариант одного трека засчитался бы на другом. */
export function duelVariantWarnings(qs: readonly DuelTrackLike[]): string[] {
  const tracks = qs.map(q => q.answer.mode === 'free_text' ? { correct: q.answer.correct, accept: q.answer.accept } : { correct: '' })
  const seen = new Set<string>(), out: string[] = []
  for (const c of variantCollisions([{ tracks }])) {
    const k = `${c.from.i}|${c.to.i}|${c.text.toLowerCase()}`
    if (seen.has(k)) continue
    seen.add(k)
    out.push(`трек ${c.from.i + 1}: вариант «${c.text}» засчитался бы и на треке ${c.to.i + 1}`)
  }
  return out
}
