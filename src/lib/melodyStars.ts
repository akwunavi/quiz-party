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
import { melodyPointsFor } from './scoring'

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

/** Случайный выбор `count` ключей из `keys` (частичная тасовка Фишера—Йетса),
 *  результат — в исходном порядке плиток. `rnd` подменяется в тестах. */
export function pickStarKeys(keys: string[], count: number, rnd: () => number = Math.random): string[] {
  const n = clampStarCount(count, keys.length)
  if (n === 0) return []
  const pool = [...keys]
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(rnd() * (pool.length - i))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  const chosen = new Set(pool.slice(0, n))
  return keys.filter(k => chosen.has(k))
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

/** Звёзды в раунде включены? Записанные в мешке главнее настройки (ведущий мог
 *  переопределить с пульта, в том числе до 0); пока не записаны — смотрим на
 *  настройку. От этого зависит, прячется ли ручной выбор плитки. */
export function starsOn(m: MelodyState, round: number, game: string, settingCount: unknown): boolean {
  const s = starsFor(m, round, game)
  return s ? s.keys.length > 0 : Number(settingCount) > 0
}

/** Очки за плитку с множителем — ВСЕГДА от базовых очков (0.5 второй команды
 *  тоже умножается: ×2 → 1, ×3 → 1.5). */
export function starPoints(basePts: number, mult: number): number {
  return basePts * (mult > 1 ? mult : 1)
}

/** Первичная запись звёзд при входе на доску (идемпотентно): уже есть запись
 *  этого раунда и игры — `null`, НЕ перетираем (повтор эффекта, второй экран,
 *  повторный вход на доску дали бы другой случайный набор). Нечего писать
 *  (0 звёзд) — тоже `null`: «не выбирали» и «выбрали 0» для зала одно. */
export function ensureStars(cur: MelodyState, o: {
  round: number; game: string; allKeys: string[]; count: unknown; mult: unknown; rnd?: () => number
}): MelodyState | null {
  if (starsFor(cur, o.round, o.game)) return null
  const keys = pickStarKeys(o.allKeys, clampStarCount(o.count, o.allKeys.length), o.rnd)
  if (keys.length === 0) return null
  return { ...cur, stars: { round: o.round, game: o.game, mult: normStarMult(o.mult), keys } }
}

/** Ведущий с пульта выбрал число/множитель заново. Только пока ни один трек не
 *  сыгран и доска свободна — иначе звёзды «переезжали» бы посреди раунда.
 *  `count` = 0 пишет пустой набор (звёзды выключены осознанно — настройка
 *  раунда больше не воскресит их). */
export function redrawStars(cur: MelodyState, o: {
  round: number; game: string; allKeys: string[]; count: unknown; mult: unknown; rnd?: () => number
}): MelodyState | null {
  if (!melodyIdle(cur) || (cur.played ?? []).length > 0) return null
  const keys = pickStarKeys(o.allKeys, clampStarCount(o.count, o.allKeys.length), o.rnd)
  return { ...cur, stars: { round: o.round, game: o.game, mult: normStarMult(o.mult), keys } }
}

/** Подпись для ведущего: «★ ×2 · 3 плитки». */
export function starsLabel(s: Stars): string {
  const n = s.keys.length
  const word = n % 10 === 1 && n % 100 !== 11 ? 'плитка'
    : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'плитки' : 'плиток'
  return `★ ×${normStarMult(s.mult)} · ${n} ${word}`
}

/** Пульт: изменить число звёзд и/или множитель, СОХРАНИВ уже выбранные плитки (убрать — случайные из выбранных,
 *  добавить — случайные из остальных). Как и `redrawStars` — только пока доска свободна и ни один трек не сыгран.
 *  Ничего не поменялось (повторный клик по уже применённому) — `null`. */
export function setStars(cur: MelodyState, o: {
  round: number; game: string; allKeys: string[]; count?: unknown; mult?: unknown; rnd?: () => number
}): MelodyState | null {
  if (!melodyIdle(cur) || (cur.played ?? []).length > 0) return null
  const rnd = o.rnd ?? Math.random
  const have = starsFor(cur, o.round, o.game)
  let keys = (have?.keys ?? []).filter(k => o.allKeys.includes(k))
  const mult = normStarMult(o.mult ?? have?.mult)
  const target = o.count === undefined ? keys.length : clampStarCount(o.count, o.allKeys.length)
  while (keys.length > target) keys.splice(Math.floor(rnd() * keys.length), 1)
  if (keys.length < target) {
    const rest = o.allKeys.filter(k => !keys.includes(k))
    const add = pickStarKeys(rest, target - keys.length, rnd)
    keys = o.allKeys.filter(k => keys.includes(k) || add.includes(k))
  }
  if (have && have.mult === mult && have.keys.length === keys.length && have.keys.every((k, i) => k === keys[i])) return null
  if (!have && keys.length === 0) return null
  return { ...cur, stars: { round: o.round, game: o.game, mult, keys } }
}

/** Отметка «верно» на строке трека `q-mel-<ключ>` из ОБЩЕГО разбора (не из окна трека): ставки там нет, а `scoreMelody`
 *  пересчитал бы очки из секунд заявки БЕЗ множителя. Для звёздной плитки возвращает очки с множителем — их надо записать в `stake`
 *  вместе с отметкой (тогда `totals.ts` по-прежнему просто суммирует stake). `null` — ничего дописывать не надо (не трек,
 *  не звёздная плитка, ставка уже есть). Ревью 10.88. */
export function starStakeOnMark(o: {
  ref: string; stake: number | null | undefined; bidSeconds: number | null
  melody: MelodyState; round: number; game: string
}): number | null {
  const mm = /^q-mel-(\d+-\d+)$/.exec(o.ref)
  if (!mm || o.stake != null) return null
  const mult = starMultFor(o.melody, o.round, o.game, mm[1])
  return mult > 1 ? starPoints(melodyPointsFor(o.bidSeconds), mult) : null
}

/** Ревью 10.88: «СТАРТУЕМ» нажали раньше, чем хук `useEnsureMelodyStars` успел записать звёзды (а при `stage ≠ idle` он уже не
 *  пишет). Запуск рулетки ДОПИСЫВАЕТ звёзды в ту же CAS-запись, если их для этого раунда ещё нет, — набор гарантированно появляется
 *  не позже первого трека. `next` — результат перехода (`melodySpin`), `null` остаётся `null`; уже записанные звёзды не трогаем. */
export function withStarsOnStart(cur: MelodyState, next: MelodyState | null, o: {
  round: number; game: string; allKeys: string[]; count: unknown; mult: unknown; rnd?: () => number
}): MelodyState | null {
  if (!next) return next
  const drawn = ensureStars(cur, o)
  return drawn ? { ...next, stars: drawn.stars } : next
}
