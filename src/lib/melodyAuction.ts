// ═══ «Угадай мелодию»: пять ставок, «топ-ставка», гашение одинаковых ставок (10.91) ═══
// Чистая логика без сети и без часов (время приходит параметрами). Состояние лежит в мешке `melody`
// (`top`, `lot`, `stars`) и пишется ТОЛЬКО через CAS (`updateMelodyBag`/`melodyClick` + `guardMelody`).
//
// Правила словами (решения ведущего, docs-dev/plans/2026-12-06-melody-top-bids.md):
//  • ставки 10 · 8 · 6 · 4 · 2 с; значение вне набора округляется ВВЕРХ (3→4, 5→6, 7→8, 9→10, <2→2, >10→10);
//  • «топ-ставка» = 2 и 4 с: у команды их не больше N за раунд НА КАЖДОЕ значение (счётчики 2 с и 4 с раздельные,
//    10.100; старое `topLimit: N` = N на каждое); кончились — ставка засчитывается как 6 (не отклоняется);
//    топ тратится, когда приём ставок по треку закрылся. Лимит значения 0 при включённом правиле (другое > 0) = это
//    значение топом ЗАПРЕЩЕНО (засчитывается как 6); оба 0 = правило выключено (10.103);
//  • гашение (`voidTies`): первой играет самая МАЛЕНЬКАЯ ставка, которая ни с кем не совпала; остальные — по
//    величине, при равных — кто раньше поставил; несовпавшей нет — первой играет самая малая из самых ранних;
//  • «кто раньше» = серверное `accepted_at` (без него `updated_at`), но не раньше начала приёма ставок;
//    ничья — по хешу ключа трека и команды (одинаково на всех экранах);
//  • обе настройки выключены (старые пакеты) — порядок и секунды ровно как раньше (`melodyOrderFromBids`).
// `totals.ts`/`scoring.ts` про это не знают: в `answers.stake` уходит готовое число очков.
import type { MelodyState } from '../types/quiz'
import { melodyIdle, melodyOrderFromBids, melodySpinSeed } from './melody'
import { isoMicros } from './anagram'
import { drawStarOnClose, starMultFor, starPoints } from './melodyStars'
import { melodyPointsFor } from './scoring'

export const MELODY_BIDS = [10, 8, 6, 4, 2] as const
export const TOP_BIDS = [2, 4] as const
export const TOP_FLOOR = 6

export const isTopBid = (sec: number): boolean => sec === 2 || sec === 4

export const MELODY_POINTS_LINE = '2 и 4 с — 2 балла · 6, 8, 10 с — 1 балл · вторая команда — ½'
export const MELODY_VOID_RULE = 'Совпавшие ставки гасятся: первой играет самая маленькая несовпавшая ставка, остальные — по величине, при равных — кто раньше поставил.'
export const MELODY_TOP_RULE = (n: number): string =>
  `Топ-ставки (2 и 4 с): не больше ${n} на каждое значение за раунд на команду, потом — минимум 6 с.`
/** «Авто»: число зависит от числа команд в игре, в правилах его не называем (остаток видно на телефоне). */
export const MELODY_TOP_RULE_AUTO = 'Топ-ставки (2 и 4 с): у каждой команды их немного за раунд (остаток — на телефоне), потом — минимум 6 с.'
/** Правило про топ-ставки по числам: равные — «по N на каждое значение», разные — раздельно, одно 0 — это значение топом нельзя
 *  (засчитывается как 6), оба 0 — правила нет (10.100, 10.103). */
export function melodyTopRule(n2: number, n4: number): string | null {
  if (n2 > 0 && n2 === n4) return MELODY_TOP_RULE(n2)
  if (n2 > 0 && n4 > 0) return `Топ-ставки: «2 с» — не больше ${n2}, «4 с» — не больше ${n4} за раунд на команду, потом — минимум 6 с.`
  if (n4 > 0) return `Топ-ставка «4 с»: не больше ${n4} за раунд на команду, потом — минимум 6 с; «2 с» топом ставить нельзя (засчитывается как 6 с).`
  if (n2 > 0) return `Топ-ставка «2 с»: не больше ${n2} за раунд на команду, потом — минимум 6 с; «4 с» топом ставить нельзя (засчитывается как 6 с).`
  return null
}
/** Строка правила про топ-ставки для настройки раунда (числа или 'auto'; старое `topLimit` — на оба значения); выключено — null. */
export function melodyTopRuleText(s: { topLimit?: unknown; topLimit2?: unknown; topLimit4?: unknown } | unknown): string | null {
  const st = (s !== null && typeof s === 'object' ? s : { topLimit: s }) as { topLimit?: unknown; topLimit2?: unknown; topLimit4?: unknown }
  const v2 = st.topLimit2 ?? st.topLimit, v4 = st.topLimit4 ?? st.topLimit
  if (v2 === 'auto' || v4 === 'auto') {
    const on = (v: unknown) => v === 'auto' || Number(v) > 0
    return on(v2) || on(v4) ? MELODY_TOP_RULE_AUTO : null
  }
  const { n2, n4 } = resolveTopLimits(st, 1, 1)
  return melodyTopRule(n2, n4)
}

/** Есть ли в правилах раунда строка про топ-ставки / гашение — ОДНА проверка на редактор («✓ уже есть») и валидацию (10.97). */
export const MELODY_TOP_RULE_RE = /топ-ставк|2 и 4 сек/i
export const MELODY_VOID_RULE_RE = /гасят|погашен|совпа/i
export const rulesMentionTop = (rules: string[]): boolean => rules.some(r => MELODY_TOP_RULE_RE.test(r))
export const rulesMentionVoid = (rules: string[]): boolean => rules.some(r => MELODY_VOID_RULE_RE.test(r))

type Top = NonNullable<MelodyState['top']>
type Lot = NonNullable<MelodyState['lot']>

/** Ставка → одно из 2/4/6/8/10; мусор, ноль и пустое — `null` («ставки нет»). */
export function normalizeBid(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null
  const n = typeof v === 'number' ? v : Number(String(v).trim().replace(',', '.'))
  if (!Number.isFinite(n) || n <= 0) return null
  if (n <= 2) return 2
  return Math.min(10, Math.ceil(n / 2) * 2)
}

/** Лимит «авто»: ⌈треков ÷ команд⌉, не меньше 1. */
export function topLimitAuto(tracks: number, teams: number): number {
  if (!(tracks > 0) || !(teams > 0)) return 1
  return Math.max(1, Math.ceil(tracks / teams))
}

/** Настройка → число (0 — выключено; нет настройки = выключено, старые пакеты). */
export function resolveTopLimit(setting: unknown, tracks: number, teams: number): number {
  // команд ещё нет (проектор/пульт открыты раньше загрузки списка) — «авто» не считаем: ⌈N÷0⌉ дало бы 1 на весь раунд
  if (setting === 'auto') return teams > 0 ? topLimitAuto(tracks, teams) : 0
  const n = Math.floor(Number(setting))
  return Number.isFinite(n) && n > 0 ? n : 0
}

/** Авто-лимит на конкретную топ-ставку (10.100): 4 с — ⌈треков÷команд÷2⌉, 2 с — ⌈треков÷команд÷4⌉, не меньше 1. */
export function topLimitAutoFor(value: 2 | 4, tracks: number, teams: number): number {
  if (!(tracks > 0) || !(teams > 0)) return 1
  return Math.max(1, Math.ceil(tracks / teams / (value === 4 ? 2 : 4)))
}

/** Лимиты из настроек раунда: `topLimit2`/`topLimit4`, нет — старое `topLimit` (на оба значения). Пока команд нет, «авто» = 0 (10.97). */
export function resolveTopLimits(s: { topLimit?: unknown; topLimit2?: unknown; topLimit4?: unknown }, tracks: number, teams: number): { n2: number; n4: number } {
  const one = (v: 2 | 4, setting: unknown): number => {
    if (setting === 'auto') return teams > 0 ? topLimitAutoFor(v, tracks, teams) : 0
    const n = Math.floor(Number(setting))
    return Number.isFinite(n) && n > 0 ? n : 0
  }
  return { n2: one(2, s.topLimit2 ?? s.topLimit), n4: one(4, s.topLimit4 ?? s.topLimit) }
}

/** ОДНО место, где берутся действующие лимиты раунда (проектор, пульт, телефон, предпросмотр): запись в мешке главнее настройки
 *  (`topLimitsOf`), нет записи — из настроек раунда (`resolveTopLimits`; «авто» без команд = 0). */
export function currentTopLimits(m: MelodyState, round: number, game: string, settings: { topLimit?: unknown; topLimit2?: unknown; topLimit4?: unknown },
  tracks: number, teams: number): { n2: number; n4: number } {
  const t = topFor(m, round, game)
  return t ? topLimitsOf(t) : resolveTopLimits(settings, tracks, teams)
}

/** Счётчик топ-ставок ЭТОГО раунда и игры или null (чужая запись не прилипает). */
export function topFor(m: MelodyState, round: number, game: string): Top | null {
  const t = m.top
  if (!t || t.round !== round || t.game !== game || !t.spent || typeof t.spent !== 'object') return null
  return t
}

/** Лимиты записи: новая (`n2`/`n4`) или старая 10.91 (`n` на оба значения). */
export function topLimitsOf(t: Pick<Top, 'n' | 'n2' | 'n4'>): { n2: number; n4: number } {
  return { n2: t.n2 ?? t.n, n4: t.n4 ?? t.n }
}

/** Сколько топ-ставок команда потратила на ДРУГИХ треках по общему (старому) счёту — текущий не считается, на нём ставку можно менять. */
export function topSpentBefore(top: Pick<Top, 'spent'> | null, teamId: string, key: string | undefined): number {
  return (top?.spent?.[teamId] ?? []).filter(k => k !== key).length
}

/** То же по конкретному значению (2 или 4 с): общий старый счёт (запись 10.91 посреди раунда) + счёт этого значения. */
export function topSpentFor(top: Pick<Top, 'spent' | 'spent2' | 'spent4'> | null, teamId: string, key: string | undefined, value: 2 | 4): number {
  const per = (value === 2 ? top?.spent2 : top?.spent4)?.[teamId] ?? []
  return topSpentBefore(top, teamId, key) + per.filter(k => k !== key).length
}

/** Осталось топ-ставок на новый трек `key`. С `value` — по этому значению (2/4 с), без него — по общему счёту записи 10.91. */
export function topLeft(top: Pick<Top, 'n' | 'spent'> & Partial<Pick<Top, 'n2' | 'n4' | 'spent2' | 'spent4'>> | null,
  teamId: string, key: string | undefined, value?: number): number {
  if (!top) return 0
  if (value === 2 || value === 4) return Math.max(0, topLimitsOf(top)[value === 2 ? 'n2' : 'n4'] - topSpentFor(top, teamId, key, value))
  return Math.max(0, top.n - topSpentBefore(top, teamId, key))
}

/** Состояние кнопки на телефоне: 'off' — не топ-ставка (или правило выключено), 'free' — можно, 'spent' — кончились. */
export function topButtonState(top: Pick<Top, 'n' | 'spent'> & Partial<Pick<Top, 'n2' | 'n4' | 'spent2' | 'spent4'>> | null, teamId: string,
  key: string | undefined, value: number): 'off' | 'free' | 'spent' {
  if (!isTopBid(value) || !top) return 'off'
  const l = topLimitsOf(top)
  if (l.n2 <= 0 && l.n4 <= 0) return 'off'                   // оба 0 — правило выключено
  // лимит ЭТОГО значения 0 при включённом правиле — значение топом запрещено (10.103): кнопка «0 осталось»
  return topLeft(top, teamId, key, value) > 0 ? 'free' : 'spent'
}

/** Старт трека: записать счётчик раунда вместе с первой записью (как `withStarsOnStart`) — иначе лимит пришлось бы
 *  писать отдельным эффектом, и «первый трек без лимита» был бы возможен. Уже есть запись — не трогаем. */
export function withTopOnStart(cur: MelodyState, next: MelodyState | null, o: {
  round: number; game: string; limit?: number; limit2?: number; limit4?: number
}): MelodyState | null {
  if (!next) return next
  if (topFor(cur, o.round, o.game)) return next
  if (o.limit2 !== undefined || o.limit4 !== undefined) {
    const n2 = Math.max(0, Math.floor(o.limit2 ?? 0)), n4 = Math.max(0, Math.floor(o.limit4 ?? 0))
    if (n2 <= 0 && n4 <= 0) return next
    return { ...next, top: { round: o.round, game: o.game, n: Math.max(n2, n4), n2, n4, spent: {}, spent2: {}, spent4: {} } }
  }
  if (!(Number(o.limit) > 0)) return next
  return { ...next, top: { round: o.round, game: o.game, n: Math.floor(o.limit!), spent: {} } }
}

/** Пульт: поменять лимит (0 — выкл). Только на свободной доске. Ничего не поменялось — null (повторный клик/CAS-повтор).
 *  Старый вид (`n`) — один лимит на оба значения; новый (`n2` и/или `n4`, 10.100) — раздельно, второе значение остаётся как есть. */
export function setTopLimit(cur: MelodyState, o: {
  round: number; game: string; n?: number; fallbackN?: number
  n2?: number; n4?: number; fallback2?: number; fallback4?: number
}): MelodyState | null {
  if (!melodyIdle(cur)) return null
  const have = topFor(cur, o.round, o.game)
  const clamp = (v: number) => Math.max(0, Math.floor(Number(v)) || 0)
  if (o.n2 === undefined && o.n4 === undefined) {
    const n = clamp(o.n ?? 0)
    if (have ? have.n === n && have.n2 === undefined && have.n4 === undefined : n === (o.fallbackN ?? 0)) return null
    return { ...cur, top: { round: o.round, game: o.game, n, spent: have?.spent ?? {} } }
  }
  const was = have ? topLimitsOf(have) : { n2: o.fallback2 ?? o.fallbackN ?? 0, n4: o.fallback4 ?? o.fallbackN ?? 0 }
  const n2 = o.n2 === undefined ? was.n2 : clamp(o.n2)
  const n4 = o.n4 === undefined ? was.n4 : clamp(o.n4)
  if (have ? (have.n2 === n2 && have.n4 === n4) : (n2 === was.n2 && n4 === was.n4)) return null
  return { ...cur, top: { round: o.round, game: o.game, n: Math.max(n2, n4), n2, n4,
    spent: have?.spent ?? {}, spent2: have?.spent2 ?? {}, spent4: have?.spent4 ?? {} } }
}

export type BidRow = { team_id: string; answer_text: string; updated_at: string; accepted_at?: string }

export type AuctionInput = {
  bids: BidRow[]; teamIds: string[]; key: string; openAt: string
  /** сколько топ-ставок команда потратила на других треках */
  spentBefore: Record<string, number>
  /** лимит (0 — топ-ставок нет); старый вид — один на оба значения */
  n: number
  /** раздельные лимиты и счёт (10.100); нет — берутся `n` и `spentBefore` */
  n2?: number; n4?: number
  spentBefore2?: Record<string, number>; spentBefore4?: Record<string, number>
  voidTies: boolean
}
export type AuctionResult = { order: string[]; lot: Lot; spentTeams: string[]; spentBy: { 2: string[]; 4: string[] } }

/** Разбор ставок трека: очередь, засчитанные секунды и кто потратил топ-ставку. Без побочных эффектов. */
export function melodyAuction(i: AuctionInput): AuctionResult {
  const open = isoMicros(i.openAt)
  const openMicros = Number.isFinite(open) ? open : 0
  type E = { team: string; raw: number; eff: number; capped: boolean; at: number; h: number }
  const latest = new Map<string, { row: BidRow; at: number }>()
  for (const row of i.bids) {
    if (!i.teamIds.includes(row.team_id)) continue
    const t = isoMicros(row.accepted_at ?? row.updated_at)
    const at = Math.max(Number.isFinite(t) ? t : openMicros, openMicros)
    const prev = latest.get(row.team_id)
    if (!prev || at >= prev.at) latest.set(row.team_id, { row, at })
  }
  const topOn = (i.n2 ?? i.n) > 0 || (i.n4 ?? i.n) > 0
  const entries: E[] = []
  for (const team of i.teamIds) {
    const got = latest.get(team)
    const raw = got ? normalizeBid(got.row.answer_text) : null
    if (!got || raw === null) continue
    const lim = raw === 2 ? (i.n2 ?? i.n) : raw === 4 ? (i.n4 ?? i.n) : 0
    const spentV = raw === 2 ? (i.spentBefore2 ?? i.spentBefore) : (i.spentBefore4 ?? i.spentBefore)
    // страховка расчёта: пришедшая сверх лимита топ-ставка (старая вкладка, гонка) засчитывается как 6, а не отклоняется;
    // лимит значения 0 при включённом правиле (другое > 0) — значение запрещено (10.103)
    const capped = topOn && isTopBid(raw) && (lim <= 0 || (spentV[team] ?? 0) >= lim)
    entries.push({ team, raw, eff: capped ? TOP_FLOOR : raw, capped, at: got.at, h: melodySpinSeed(`${i.key}|${team}`) })
  }
  const cmp = (a: E, b: E) => a.eff - b.eff || a.at - b.at || a.h - b.h || (a.team < b.team ? -1 : a.team > b.team ? 1 : 0)
  const count = new Map<number, number>()
  for (const e of entries) count.set(e.eff, (count.get(e.eff) ?? 0) + 1)
  const dup = (e: E) => (count.get(e.eff) ?? 0) > 1
  let sorted: E[]
  let noUnique = false
  const voided = i.voidTies ? entries.filter(dup).map(e => e.team) : []
  if (i.voidTies) {
    const uniq = entries.filter(e => !dup(e)).sort(cmp)
    if (uniq.length > 0) {
      sorted = [uniq[0], ...entries.filter(e => e !== uniq[0]).sort(cmp)]
    } else {
      sorted = [...entries].sort(cmp)
      noUnique = entries.length > 0
    }
  } else {
    sorted = [...entries].sort(cmp)
  }
  const bidders = sorted.map(e => e.team)
  const lot: Lot = {
    key: i.key, openAt: i.openAt,
    eff: Object.fromEntries(entries.map(e => [e.team, e.eff])),
    raw: Object.fromEntries(entries.map(e => [e.team, e.raw])),
    capped: entries.filter(e => e.capped).map(e => e.team),
    void: voided,
  }
  if (noUnique) lot.noUnique = true
  return {
    order: [...bidders, ...i.teamIds.filter(t => !bidders.includes(t))],
    lot,
    spentTeams: entries.filter(e => topOn && isTopBid(e.raw) && !e.capped).map(e => e.team),
    spentBy: {
      2: entries.filter(e => topOn && e.raw === 2 && !e.capped).map(e => e.team),
      4: entries.filter(e => topOn && e.raw === 4 && !e.capped).map(e => e.team),
    },
  }
}

export type AuctionCtx = {
  bids: BidRow[]; teamIds: string[]; round: number; game: string
  /** лимит из настройки раунда (число, 0 — выкл); если в мешке уже есть счётчик раунда — главнее он */
  topN: number
  /** раздельные лимиты из настройки раунда (10.100); заданы — запись пишется в новом виде */
  topN2?: number; topN4?: number
  voidTies: boolean
  /** длительность приёма ставок (для `openAt = deadline − bidSec`) */
  bidSec: number
  /** ключи всех треков раунда (для розыгрыша звезды) */
  allKeys: string[]
  rnd?: () => number
}

/** Канонический вид: ключи по порядку, `undefined` пропущен — jsonb в базе переставляет ключи объектов,
 *  сравнение «как строки» после круга через базу врало бы. */
function canon(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(canon).join(',')}]`
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    return `{${Object.keys(o).filter(k => o[k] !== undefined).sort().map(k => `${JSON.stringify(k)}:${canon(o[k])}`).join(',')}}`
  }
  return JSON.stringify(v) ?? 'null'
}
const same = (a: unknown, b: unknown) => canon(a) === canon(b)

/** Закрытие приёма ставок (`mode: 'close'`, было `bidding`) и идемпотентная пересборка при опоздавшей ставке
 *  (`mode: 'rebuild'`, уже `bids`). Одна запись: очередь, лот, потраченные топ-ставки, розыгрыш звезды.
 *  Повтор на уже применённом состоянии — `null`. */
export function applyAuction(cur: MelodyState, ctx: AuctionCtx, mode: 'close' | 'rebuild'): MelodyState | null {
  const key = cur.key
  if (key === undefined) return null
  if (mode === 'close' ? cur.stage !== 'bidding' : cur.stage !== 'bids') return null
  const have = topFor(cur, ctx.round, ctx.game)
  // новый вид записи (раздельные лимиты) — если он уже в мешке или его принёс экран; запись 10.91 дописывается в старом виде
  const split = have ? have.n2 !== undefined || have.n4 !== undefined : ctx.topN2 !== undefined || ctx.topN4 !== undefined
  const lim = have ? topLimitsOf(have) : { n2: ctx.topN2 ?? ctx.topN, n4: ctx.topN4 ?? ctx.topN }
  const n = have ? have.n : ctx.topN
  const rules = (split ? lim.n2 > 0 || lim.n4 > 0 : n > 0) || ctx.voidTies

  let next: MelodyState
  if (!rules) {
    const order = melodyOrderFromBids(ctx.bids, ctx.teamIds)
    next = mode === 'close' ? { ...cur, stage: 'bids', order, turn: 0, deadline: undefined } : { ...cur, order, turn: 0 }
  } else {
    const openAt = mode === 'rebuild' && cur.lot?.key === key ? cur.lot.openAt
      : cur.bidOpensAt && Number.isFinite(Date.parse(cur.bidOpensAt)) ? cur.bidOpensAt
      : cur.deadline && Number.isFinite(Date.parse(cur.deadline))
        ? new Date(Date.parse(cur.deadline) - ctx.bidSec * 1000).toISOString()
        : '1970-01-01T00:00:00.000Z'
    const sb = (v?: 2 | 4) => Object.fromEntries(ctx.teamIds.map(t => [t, v ? topSpentFor(have, t, key, v) : topSpentBefore(have, t, key)]))
    const r = split
      ? melodyAuction({ bids: ctx.bids, teamIds: ctx.teamIds, key, openAt, spentBefore: sb(), n: Math.max(lim.n2, lim.n4), n2: lim.n2, n4: lim.n4, spentBefore2: sb(2), spentBefore4: sb(4), voidTies: ctx.voidTies })
      : melodyAuction({ bids: ctx.bids, teamIds: ctx.teamIds, key, openAt, spentBefore: sb(), n, voidTies: ctx.voidTies })
    const upd = (src: Record<string, string[]> | undefined, who: string[]) => {
      const spent: Record<string, string[]> = { ...(src ?? {}) }
      for (const t of ctx.teamIds) {
        const rest = (spent[t] ?? []).filter(k => k !== key)
        const list = who.includes(t) ? [...rest, key] : rest
        if (list.length > 0 || spent[t]) spent[t] = list
      }
      return spent
    }
    let top: Top | undefined
    if (split) {
      top = lim.n2 > 0 || lim.n4 > 0
        ? { round: ctx.round, game: ctx.game, n: Math.max(lim.n2, lim.n4), n2: lim.n2, n4: lim.n4, spent: have?.spent ?? {},
          spent2: lim.n2 > 0 ? upd(have?.spent2, r.spentBy[2]) : have?.spent2 ?? {}, spent4: lim.n4 > 0 ? upd(have?.spent4, r.spentBy[4]) : have?.spent4 ?? {} }
        : have ?? undefined
    } else {
      top = n > 0 ? { round: ctx.round, game: ctx.game, n, spent: upd(have?.spent, r.spentTeams) } : have ?? undefined
    }
    next = mode === 'close'
      ? { ...cur, stage: 'bids', order: r.order, turn: 0, deadline: undefined, lot: r.lot }
      : { ...cur, order: r.order, turn: 0, lot: r.lot }
    if (top) next.top = top
  }
  // итог ставок трека — переживает смену трека (10.97): «верно» из общего разбора позже знает очередь и секунды
  const effNow: Record<string, number> = {}
  if (next.lot && next.lot.key === key) Object.assign(effNow, next.lot.eff)
  else for (const t of ctx.teamIds) { const b = ctx.bids.find(x => x.team_id === t); const v = Number(b?.answer_text); if (b && v > 0) effNow[t] = v }
  next.res = { ...(cur.res ?? {}), [key]: { order: next.order ?? [], eff: effNow } }
  const st = drawStarOnClose(cur, { round: ctx.round, game: ctx.game, allKeys: ctx.allKeys, rnd: ctx.rnd })
  if (st) next.stars = st
  if (mode === 'rebuild' && same(next, cur)) return null
  return next
}

/** Секунды команды в разборе этого трека: из лота; нет лота (правила выключены) — как раньше, из сырой ставки. */
export function effSec(cur: MelodyState, bids: { team_id: string; answer_text: string }[], teamId: string | undefined): number {
  if (!teamId) return 0
  if (cur.lot && cur.lot.key === cur.key && cur.lot.eff[teamId] !== undefined) return cur.lot.eff[teamId]
  return Number(bids.find(b => b.team_id === teamId)?.answer_text) || 0
}

/** Что показать в строке ставки команды: засчитанные секунды, «было» (если урезана до 6), совпала ли (погашена). */
export function bidView(m: MelodyState, bids: { team_id: string; answer_text: string }[], teamId: string): {
  sec: number | null; was: number | null; void: boolean
} {
  const lot = m.lot && m.lot.key === m.key ? m.lot : null
  const eff = lot?.eff[teamId]
  if (lot && eff !== undefined) {
    return { sec: eff, was: lot.capped.includes(teamId) ? (lot.raw[teamId] ?? null) : null, void: lot.void.includes(teamId) }
  }
  return { sec: Number(bids.find(b => b.team_id === teamId)?.answer_text) || null, was: null, void: false }
}

/** Строки правил на экране приёма ставок (только включённые правила). */
export function melodyRuleLines(top: number | { n2: number; n4: number }, voidTies: boolean): string[] {
  const out: string[] = []
  const t = typeof top === 'number' ? melodyTopRule(top, top) : melodyTopRule(top.n2, top.n4)
  if (t) out.push(t)
  if (voidTies) out.push(MELODY_VOID_RULE)
  return out
}

/** Баннер на экране «ставки»: поясняет, почему первой играет не самая маленькая ставка. null — пояснять нечего. */
export function melodyVoidNote(m: MelodyState): string | null {
  const lot = m.lot && m.lot.key === m.key ? m.lot : null
  if (!lot || lot.void.length === 0) return null
  return lot.noUnique
    ? 'Все ставки совпали и погашены — первой играет самая маленькая, из равных — самая ранняя.'
    : 'Совпавшие ставки погашены — первой играет самая маленькая из несовпавших.'
}

/** Отметка «верно» на строке трека `q-mel-<ключ>` из ОБЩЕГО разбора (не из окна трека), 10.91 (было `starStakeOnMark`, 10.88).
 *  Раньше stake оставался пустым, и `scoreMelody` пересчитывал очки из СЫРОЙ ставки без звезды, без урезания топ-ставки и без ½
 *  второй команды; а `passMelody` писал `stake: 0`, и «верно» из разбора не поднимало его. Теперь «верно» ВСЕГДА пишет готовые
 *  очки: засчитанные секунды из лота (иначе сырая ставка) → очки первой/второй команды → множитель выпавшей звезды.
 *  `stake > 0` не трогаем (уже посчитано в окне трека, повтор не умножает умноженное). `null` — это не трек. */
export function melodyStakeOnMark(o: {
  ref: string; teamId: string; stake: number | null | undefined; bidSeconds: number | null
  melody: MelodyState; round: number; game: string
}): number | null {
  const mm = /^q-mel-(\d+-\d+)$/.exec(o.ref)
  if (!mm || (o.stake ?? 0) > 0) return null
  const key = mm[1]
  const m = o.melody
  // секунды и очередь: сперва лот/очередь текущего трека, иначе сохранённый итог `res[key]` (трек уже ушёл)
  const live = m.key === key
  const res = m.res?.[key]
  const sec = (live && m.lot && m.lot.key === key ? m.lot.eff[o.teamId] : undefined) ?? res?.eff[o.teamId] ?? o.bidSeconds
  const order = live && (m.order?.length ?? 0) > 0 ? m.order! : res?.order ?? []
  // не первая в очереди — получает ½ (как при передаче хода); очереди нет вовсе — как первая
  const second = order.length > 1 && order[0] !== o.teamId && order.includes(o.teamId)
  const base = second ? 0.5 : melodyPointsFor(sec && sec > 0 ? sec : null)
  return starPoints(base, starMultFor(m, o.round, o.game, key))
}
