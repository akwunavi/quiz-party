import type { Answer, GameState, Question } from '../types/quiz'
import type { LoadedRound } from './roundMeta'

export const slots = Array.from({ length: 10 }, (_, i) => i)
export type Track = { artist: string; title: string; manual?: boolean }
export type Vote = 'Да' | 'Нет'
export type Sheet = Record<string, (Vote | null)[]>
export interface SpyState {
  game: string
  round: number
  id: string
  block: number
  rev: number
  phase: 'ready' | 'loading' | 'play' | 'pause' | 'error' | 'talk' | 'review' | 'done'
  seconds: number
  points: number
  volume: number
  openedAt?: number
  start: number
  offset: number
  ends: number[]
  deadline: number
  removed: number[]
  reveal: number
  sheet: Sheet
  error?: string
  failed?: number
}
export function spyConfig(settings: unknown) {
  const s = settings as { discussionSec?: number; spyPoints?: number } | undefined
  const clamp = (x: number | undefined, max: number, fallback: number) =>
    Number.isInteger(x) ? Math.min(max, Math.max(1, Number(x))) : fallback
  return { seconds: clamp(s?.discussionSec, 600, 60), points: clamp(s?.spyPoints, 100, 1) }
}
export function tracks(q: Question): Track[] {
  let data: Track[] = []
  try {
    data = JSON.parse(q.answer_note || '[]')
  } catch {
    /* новый блок */
  }
  return slots.map((i) => {
    const t = data?.[i]
    return {
      title: String(t?.title ?? ''),
      artist: String(t?.artist ?? ''),
      ...(typeof t?.manual === 'boolean' && { manual: t.manual }),
    }
  })
}
export function spyKey(name: string, t: Track): Vote {
  const norm = (v: string) => v.trim().toLowerCase().replace(/ё/g, 'е')
  return (t.manual ??
    (!!norm(name) && t.artist.split(/[,;&]|\s+(?:feat\.?|ft\.?|и)\s+/i).some((x) => norm(x) === norm(name))))
    ? 'Да'
    : 'Нет'
}
export function spyIssues(q: Question) {
  const bad = tracks(q).flatMap((t, i) =>
    !t.title.trim() || !t.artist.trim() || !q.media.answer?.[i] ? [i + 1] : [],
  )
  return !q.question_text.trim()
    ? 'Укажите исполнителя'
    : bad.length
      ? 'Проверьте звук, название и исполнителя в треках ' + bad.join(', ')
      : ''
}
export function spyState(gs: GameState, round: LoadedRound): SpyState {
  const d = gs.melody?.spy
  if (d && d.game === gs.game_id && d.round === gs.round_number && d.id === round.id) return d
  return {
    game: gs.game_id,
    round: gs.round_number,
    id: round.id,
    block: 0,
    rev: 0,
    phase: 'ready',
    ...spyConfig(round.settings),
    volume: 80,
    start: 0,
    offset: 0,
    ends: [],
    deadline: 0,
    removed: [],
    reveal: 0,
    sheet: {},
  }
}
export function spyPosition(d: SpyState, now: number) {
  return Math.max(0, d.offset + (d.phase === 'play' ? now - d.start : 0))
}
export function currentTrack(d: SpyState, now: number) {
  if (d.phase === 'review') return d.reveal
  if (d.phase === 'play' && now < d.start) return -1
  const ms = spyPosition(d, now)
  return d.ends.findIndex((end) => end > ms)
}
export function openSpy(d: SpyState, now: number) {
  return (d.phase === 'play' && now >= d.start) || d.phase === 'pause' || (d.phase === 'talk' && now < d.deadline)
}
// Каждая правка — отдельная запись. Опоздавшая после дедлайна не уничтожает предыдущий ответ.
export const votePrefix = (q: Question) => 'q-spy-' + q.id + '-'
// Защищённое пространство ручного начисления (0018 и local-server), отличный от q-paper-<номер> ключ.
export const spyResult = (id: string) => 'q-paper-spy-' + id
export function spySheet(d: SpyState, q: Question, rows: Answer[], ids: string[], until = Infinity): Sheet {
  const prefix = votePrefix(q)
  const sheet: Sheet = Object.fromEntries(ids.map((id) => [id, slots.map(() => null)]))
  const latest = new Map<string, { seq: number; at: number; i: number; a: Answer }>()
  const times = new Map<string, number>()
  for (const a of rows) {
    if (
      a.game_id !== d.game ||
      a.round_number !== d.round ||
      !Object.prototype.hasOwnProperty.call(sheet, a.team_id) ||
      !a.question_ref.startsWith(prefix)
    )
      continue
    const suffix = a.question_ref.slice(prefix.length)
    const match = /^([0-9])-([a-f0-9]+)-(\d+)$/.exec(suffix)
    if (!match || (a.answer_text !== 'Да' && a.answer_text !== 'Нет')) continue
    const i = Number(match[1]),
      at = Date.parse(a.accepted_at ?? a.updated_at),
      key = a.team_id + ':' + i + ':' + match[2]
    const seq = Number(match[3])
    if (
      !Number.isFinite(at) ||
      at < (d.openedAt ?? 0) ||
      at > until ||
      d.removed.includes(i) ||
      seq <= (latest.get(key)?.seq ?? -1)
    )
      continue
    latest.set(key, { seq, at, i, a })
  }
  for (const { at, i, a } of latest.values()) {
    const key = a.team_id + ':' + i
    if (at < (times.get(key) ?? 0)) continue
    times.set(key, at)
    sheet[a.team_id][i] = a.answer_text as Vote
  }
  return sheet
}
export function spyScore(q: Question, d: SpyState, team: string) {
  return tracks(q).reduce(
    (sum, t, i) =>
      sum + (!d.removed.includes(i) && d.sheet[team]?.[i] === spyKey(q.question_text, t) ? d.points : 0),
    0,
  )
}
