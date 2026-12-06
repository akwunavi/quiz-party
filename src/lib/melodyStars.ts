// ═══ «Угадай мелодию»: звёздные плитки (10.88) ═══
// Чистая логика, без сети и без времени. Часть плиток раунда — «звёздные»:
// выигрыш за такую плитку умножается на ×2 или ×3. Звёзды выбираются случайно
// ОДИН раз при входе на доску раунда, лежат в мешке `melody.stars` (запись —
// только через CAS, lib/sessionBag.ts) и видны залу заранее.
//
// Множитель применяется в gradeMelody ВНУТРИ CAS-условия, на свежем
// состоянии, и записывается в `answers.stake` УЖЕ умноженным — подсчёт
// (`totals.ts`) не знает про звёзды и просто суммирует stake. Поэтому
// «умножить дважды» можно только одним способом — взять за основу уже
// умноженное число; `starPoints` всегда считает от БАЗОВЫХ очков.
import type { MelodyState } from '../types/quiz'
import { melodyIdle } from './melody'

export type StarMult = 2 | 3
type Stars = NonNullable<MelodyState['stars']>

/** Множитель из настройки: всё, кроме 3, — это ×2 (по умолчанию). */
export function normStarMult(v: unknown): StarMult {
  return Number(v) === 3 ? 3 : 2
}

/** Число звёзд из настройки, приведённое к 0…total (мусор → 0). */
export function clampStarCount(v: unknown, total: number): number {
  const n = Math.floor(Number(v))
  if (!Number.isFinite(n) || n <= 0 || total <= 0) return 0
  return Math.min(n, total)
}

/** Звёзды ЭТОГО раунда этой игры или null. Запись другого раунда/игры (или
 *  старая без привязки) не считается — не прилипает к соседнему раунду. */
export function starsFor(m: MelodyState, round: number, game: string): Stars | null {
  const s = m.stars
  if (!s || s.round !== round || s.game !== game || !Array.isArray(s.keys)) return null
  return s
}

/** Множитель плитки: 1 — обычная, 2/3 — звёздная. */
export function starMultFor(m: MelodyState, round: number, game: string, key: string | undefined): number {
  const s = starsFor(m, round, game)
  return s && key !== undefined && s.keys.includes(key) ? normStarMult(s.mult) : 1
}

/** Звёзд в записи: новая запись (10.91) хранит `count`, старая (10.88) — сразу набор `keys`. */
export function starCountOf(s: Stars): number {
  return Array.isArray(s.drawn) ? (Number(s.count) || 0) : s.keys.length
}

/** Звёзды в раунде включены? Записанные в мешке главнее настройки (ведущий мог
 *  переопределить с пульта, в том числе до 0); пока не записаны — смотрим на
 *  настройку. От этого зависит, прячется ли ручной выбор плитки. */
export function starsOn(m: MelodyState, round: number, game: string, settingCount: unknown): boolean {
  const s = starsFor(m, round, game)
  return s ? starCountOf(s) > 0 : Number(settingCount) > 0
}

/** Видна ли звезда плитки `key` прямо сейчас (10.91): только если она выпала и ставки по этому треку УЖЕ закрыты —
 *  на доске, в рулетке, на «слушаем» и на приёме ставок её нет (иначе ставки подгоняли бы под звезду). Сыгранные
 *  плитки показывают звезду всегда. Старая запись 10.88 (нет `drawn`) — набор известен заранее, но показывается по тому же правилу (10.98). */
export function starVisible(m: MelodyState, round: number, game: string, key: string | undefined): boolean {
  const s = starsFor(m, round, game)
  if (!s || key === undefined || !s.keys.includes(key)) return false
  // старая запись 10.88 (нет `drawn`): набор был известен заранее, и до 10.98 его звёзды показывались на доске сразу — ведущий
  // с такой записью в сессии видел звёзды ДО закрытия ставок. Набор оставляем (множитель считается как раньше), но видимость
  // — по тому же правилу, что у новой записи: только после закрытия ставок или у сыгранных
  if (Array.isArray(s.drawn) && !s.drawn.includes(key)) return false
  if ((m.played ?? []).includes(key)) return true
  return m.key === key && ['bids', 'snippet', 'answering', 'passed', 'reveal'].includes(m.stage ?? '')
}

/** Розыгрыш звезды ЭТОГО трека при закрытии приёма ставок (10.91). Последовательная выборка: вероятность =
 *  звёзд осталось ÷ ещё не разыгранных треков (включая этот) — за раунд выпадает ровно N, а заранее набора
 *  не знает никто. Трек, закрытый до розыгрыша (пропуск на ставках), в «ещё не разыгранные» не входит. Уже
 *  разыграно / нет звёзд / старая запись — `null` (идемпотентно). Возвращает новую запись `stars`. */
export function drawStarOnClose(cur: MelodyState, o: {
  round: number; game: string; allKeys: string[]; rnd?: () => number
}): Stars | null {
  const s = starsFor(cur, o.round, o.game)
  const key = cur.key
  if (!s || key === undefined || !Array.isArray(s.drawn) || s.drawn.includes(key)) return null
  const left = (Number(s.count) || 0) - s.keys.length
  const played = cur.played ?? []
  const remaining = new Set([key, ...o.allKeys.filter(k => !s.drawn!.includes(k) && !played.includes(k))]).size
  const hit = left > 0 && (left >= remaining || (o.rnd ?? Math.random)() < left / remaining)
  return { ...s, drawn: [...s.drawn, key], keys: hit ? [...s.keys, key] : s.keys }
}

/** Очки за плитку с множителем — ВСЕГДА от базовых очков (0.5 второй команды
 *  тоже умножается: ×2 → 1, ×3 → 1.5). */
export function starPoints(basePts: number, mult: number): number {
  return basePts * (mult > 1 ? mult : 1)
}

/** Первичная запись звёзд при входе на доску (идемпотентно): уже есть запись
 *  этого раунда и игры — `null`, НЕ перетираем. Нечего писать (0 звёзд) — тоже `null`: «не выбирали» и
 *  «выбрали 0» для зала одно. С 10.91 пишется только ЧИСЛО и множитель: какие плитки звёздные, решается
 *  при закрытии ставок каждого трека (`drawStarOnClose`). */
export function ensureStars(cur: MelodyState, o: {
  round: number; game: string; allKeys: string[]; count: unknown; mult: unknown
}): MelodyState | null {
  if (starsFor(cur, o.round, o.game)) return null
  const count = clampStarCount(o.count, o.allKeys.length)
  if (count === 0) return null
  return { ...cur, stars: { round: o.round, game: o.game, mult: normStarMult(o.mult), count, keys: [], drawn: [] } }
}

/** Подпись для ведущего: «★ ×2 · 3 плитки». */
export function starsLabel(s: Stars): string {
  const n = starCountOf(s)
  const word = n % 10 === 1 && n % 100 !== 11 ? 'плитка'
    : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'плитки' : 'плиток'
  return `★ ×${normStarMult(s.mult)} · ${n} ${word}`
}

/** Пульт: изменить число звёзд и/или множитель. Только пока ни один трек не сыгран и доска свободна —
 *  иначе число «переезжало» бы посреди раунда. `count` = 0 пишет пустую запись (звёзды выключены осознанно —
 *  настройка раунда больше не воскресит их). Ничего не поменялось — `null`. */
export function setStars(cur: MelodyState, o: {
  round: number; game: string; allKeys: string[]; count?: unknown; mult?: unknown
  /** сколько звёзд даёт настройка раунда, пока записи ещё нет (10.98): без неё «выключить» (0) звёзды из настройки было невозможно —
   *  `!have && target === 0` считалось «ничего не поменялось», хотя настройка уже давала звёзды */
  fallbackCount?: number
  fallbackMult?: unknown
}): MelodyState | null {
  if (!melodyIdle(cur) || (cur.played ?? []).length > 0) return null
  const have = starsFor(cur, o.round, o.game)
  const mult = normStarMult(o.mult ?? have?.mult)
  const fallback = clampStarCount(o.fallbackCount, o.allKeys.length)
  const target = o.count === undefined ? (have ? starCountOf(have) : fallback) : clampStarCount(o.count, o.allKeys.length)
  if (have && Array.isArray(have.drawn) && have.count === target && have.mult === mult) return null
  if (!have && target === fallback && normStarMult(o.mult) === normStarMult(o.fallbackMult)) return null
  return { ...cur, stars: { round: o.round, game: o.game, mult, count: target, keys: [], drawn: [] } }
}

/** Ревью 10.88: «СТАРТУЕМ» нажали раньше, чем хук `useEnsureMelodyStars` успел записать звёзды (а при `stage ≠ idle` он уже не
 *  пишет). Запуск рулетки ДОПИСЫВАЕТ звёзды в ту же CAS-запись, если их для этого раунда ещё нет, — набор гарантированно появляется
 *  не позже первого трека. `next` — результат перехода (`melodySpin`), `null` остаётся `null`; уже записанные звёзды не трогаем. */
export function withStarsOnStart(cur: MelodyState, next: MelodyState | null, o: {
  round: number; game: string; allKeys: string[]; count: unknown; mult: unknown
}): MelodyState | null {
  if (!next) return next
  const drawn = ensureStars(cur, o)
  return drawn ? { ...next, stars: drawn.stars } : next
}

/** Сколько звёзд в раунде СЕЙЧАС с точки зрения ведущего (10.98): записанные главнее, пока записи нет — настройка раунда.
 *  Раньше пульт показывал «0 из N» и считал «+» от нуля, хотя настройка уже давала звёзды. */
export function starsCountNow(m: MelodyState, round: number, game: string, settingCount: unknown, total: number): number {
  const s = starsFor(m, round, game)
  return s ? starCountOf(s) : clampStarCount(settingCount, total)
}
