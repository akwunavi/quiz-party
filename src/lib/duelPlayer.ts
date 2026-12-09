// ═══ «Дуэль мелодий»: что показывает ТЕЛЕФОН игрока — чистые решения без DOM, сети и часов (10.129, HANDOFF §3hd, этап 5) ═══
// Компонент `pages/player/DuelPlayer.tsx` только раскладывает готовое по разметке. Телефон состояние НЕ пишет: только две строки
// `answers` — ставка (`q-duel-<раунд>-<трек>-bid`, режим «с телефонов») и ответ (`q-duel-<раунд>-<трек>`). Всё остальное читает.
// Время приходит снаружи (серверные часы): дедлайн ответа — из состояния, не от нажатия.
import type { DuelBid, DuelState, Answer } from '../types/quiz'
import { DUEL_PASS_TEXT, duelActiveTeam, duelBidRef, duelMatchOf, duelRowRef, duelTrackWinner, duelTurnTeam } from './duel'
import { DUEL_MAX_BID, allowedBids, canBid, canPass } from './duelAuction'
import type { PendingAnswer } from './answerQueue'

export type DuelPlayerKind =
  | 'wait'          // между матчами / расписание ещё не создано
  | 'done'          // все круги сыграны
  | 'topic'         // моя пара: объявлена тема
  | 'bid_turn'      // торг с телефонов: мой ход — сетка ставок
  | 'bid_sent'      // я уже назвала (ставка принята / пас): ждём соперника
  | 'bid_wait'      // торг с телефонов: ход соперника, своей ставки ещё нет
  | 'bid_voice'     // торг вслух: «ваш ход» / «ход соперника» без кнопок
  | 'listen'        // отрывок играет (цвет — играющей команды: моей или соперника)
  | 'answer'        // моё время на ответ: таймер и поле
  | 'answer_sent'   // ответ принят — поле заблокировано
  | 'answer_late'   // время вышло, ничего не набрано — поле заблокировано
  | 'answer_wait'   // отвечает соперник
  | 'missed'        // я первая, не угадала: вторая слушает/отвечает
  | 'result'        // разбор матча моей пары
  | 'spect'         // не моя пара

export interface DuelPlayerInput {
  d: DuelState | null
  team: string
  /** режим торга «с телефонов» (`duelSettingsOf(settings, d.over).bidMode === 'phones'`) */
  phones: boolean
  /** моя ставка уже отправлена на ЭТОМ ходе (см. `duelBidSubmitted`) */
  bidSubmitted: boolean
  /** ответ уже отправлен (локально или строка на сервере) */
  answerSent: boolean
  /** секунд до дедлайна ответа (`answerLeft().left`) */
  left: number
}

export interface DuelPlayerScreen {
  kind: DuelPlayerKind
  /** моя команда играет в текущем матче */
  mine: boolean
  /** кто сейчас слушает/отвечает */
  actor: string | null
  /** чей ход торга */
  turn: string | null
}

export function duelPlayerScreen(i: DuelPlayerInput): DuelPlayerScreen {
  const { d, team } = i
  if (!d) return { kind: 'wait', mine: false, actor: null, turn: null }
  const match = duelMatchOf(d)
  const mine = !!match?.teams.includes(team)
  const actor = duelActiveTeam(d)
  const turn = duelTurnTeam(d)
  const out = (kind: DuelPlayerKind): DuelPlayerScreen => ({ kind, mine, actor, turn })
  if (d.stage === 'done') return out('done')
  if (d.stage === 'idle' || !match) return out('wait')
  if (!mine) return out('spect')
  switch (d.stage) {
    case 'topic': return out('topic')
    case 'bidding': {
      if (!i.phones) return out('bid_voice')
      if (turn === team) return out(i.bidSubmitted ? 'bid_sent' : 'bid_turn')
      return out(d.bids.some(b => b.team === team) || i.bidSubmitted ? 'bid_sent' : 'bid_wait')
    }
    case 'listen': case 'listen2': {
      if (d.stage === 'listen2' && d.order?.[0] === team) return out('missed')
      return out('listen')
    }
    case 'answering': case 'answering2': {
      if (d.stage === 'answering2' && d.order?.[0] === team) return out('missed')
      if (actor !== team) return out('answer_wait')
      return out(i.answerSent ? 'answer_sent' : i.left <= 0 ? 'answer_late' : 'answer')
    }
    default: return out('result')
  }
}

/** Состояние ставки с телефона: строка текущего хода годна (число строго меньше последней ставки или «пас» после первой). */
export function duelBidRowValid(d: DuelState, team: string, text: string | null | undefined, max = DUEL_MAX_BID): boolean {
  const m = duelMatchOf(d)
  const t = text?.trim().toLowerCase()
  if (d.stage !== 'bidding' || !m || !t) return false
  if ((d.voided ?? []).some(v => v.track === d.track && v.team === team && v.text === (/^\d+$/.test(t) ? String(Number(t)) : t))) return false   // отменена ведущим
  if (t === DUEL_PASS_TEXT) return canPass(m.teams, d.bids, team)
  return /^\d{1,3}$/.test(t) && canBid(m.teams, d.bids, team, Number(t), max)
}

/** Ставка уже отправлена на ЭТОМ ходе. Три источника: годная строка на сервере (после перезагрузки страницы и со второго телефона
 *  команды), письмо ещё в очереди (`pending`), либо недавняя отправка с этого телефона на том же числе ставок (`localLen`) — пока
 *  строка не доехала по опросу. Ход мог уйти назад (отмена ведущего): тогда число ставок другое, а строка очищена — кнопки снова живы. */
export function duelBidSubmitted(o: {
  d: DuelState; team: string; rowText: string | null | undefined; pending: boolean
  localLen: number | null; localAt: number; nowMs: number; max?: number; graceMs?: number
  /** сколько отмен моей ставки на этом треке было при отправке (`duelVoidCount`) — если стало больше, отправка отменена ведущим */
  localVoid?: number
}): boolean {
  if (duelTurnTeam(o.d) !== o.team) return false
  if (duelBidRowValid(o.d, o.team, o.rowText, o.max)) return true
  if (o.pending) return true
  if (duelVoidCount(o.d, o.team) > (o.localVoid ?? 0)) return false
  return o.localLen != null && o.localLen === o.d.bids.length && o.nowMs - o.localAt < (o.graceMs ?? 10_000)
}

/** Сколько ставок этой команды ведущий отменил на текущем треке. */
export const duelVoidCount = (d: DuelState, team: string): number => (d.voided ?? []).filter(v => v.track === d.track && v.team === team).length

export function lastBid(bids: DuelBid[]): number | null {
  for (let i = bids.length - 1; i >= 0; i--) if (bids[i].sec != null) return bids[i].sec
  return null
}

/** Что нажато в сетке и можно ли отправить — для подсказки вместо мёртвой кнопки. `null` — можно. */
export function duelBidProblem(d: DuelState, pick: number | 'pass' | null, max = DUEL_MAX_BID): string | null {
  const allowed = allowedBids(d.bids, max)
  const last = lastBid(d.bids)
  if (pick == null) return 'Выберите ставку — за сколько секунд узнаете'
  if (pick === 'pass') return last == null ? 'Пас до первой ставки нельзя: назовите секунды (10 — «не торгуюсь»)' : null
  if (!allowed.includes(pick)) return last == null ? `Ставка от 1 до ${max} с` : `Ставка должна быть меньше ${last} с`
  return null
}

/** Ставки: сетка max…1; `allowed` — ниже последней названной. */
export function duelPhoneGrid(d: Pick<DuelState, 'bids'>, max = DUEL_MAX_BID): { sec: number; allowed: boolean }[] {
  const ok = new Set(allowedBids(d.bids, max))
  return Array.from({ length: max }, (_, i) => max - i).map(sec => ({ sec, allowed: ok.has(sec) }))
}

type Ids = { team: string; game: string; round: number; track: number }
/** Строка очереди для ставки/паса: `answer_text` — секунды или `pass`. Ключа `stake` нет. */
export function duelBidRow(o: Ids, pick: number | 'pass'): PendingAnswer {
  return { team_id: o.team, game_id: o.game, question_ref: duelBidRef(o.round, o.track), round_number: o.round,
    answer_text: pick === 'pass' ? DUEL_PASS_TEXT : String(pick) }
}

/** Строка очереди для ответа. */
export function duelAnswerPending(o: Ids, text: string): PendingAnswer {
  return { team_id: o.team, game_id: o.game, question_ref: duelRowRef(o.round, o.track), round_number: o.round, answer_text: text }
}

/** Что отправить, когда время ответа вышло: набранное (непустое), если ещё ничего не отправлено; иначе null. */
export function duelAutoSubmit(draft: string, left: number, sent: boolean): string | null {
  if (sent || left > 0) return null
  const t = draft.trim()
  return t ? t : null
}

type Rows = Pick<Answer, 'team_id' | 'question_ref' | 'answer_text'>[]
/** Моя строка ответа на трек (текст) — для «ответ принят» и для разбора первой команды. */
export function duelMyAnswer(rows: Rows, team: string, round: number, track: number): string | null {
  const t = rows.find(r => r.team_id === team && r.question_ref === duelRowRef(round, track))?.answer_text?.trim()
  return t || null
}

/** Моя строка ставки на трек (текст). */
export function duelMyBidText(rows: Rows, team: string, round: number, track: number): string | null {
  return rows.find(r => r.team_id === team && r.question_ref === duelBidRef(round, track))?.answer_text ?? null
}

/** Итог матча для телефона: 'ok' — очко взяла я, 'bad' — играла и не взяла, 'none' — не играла (третья в тройке). */
export function duelPlayerResult(d: DuelState, team: string): { mine: 'ok' | 'bad' | 'none'; pts: number; winner: string | null; winPts: number } {
  const row = d.done.find(r => r.track === d.track)
  const me = row?.res.find(x => x.team === team)
  const winner = duelTrackWinner(d, d.track)
  const winPts = winner ? (row?.res.find(x => x.team === winner)?.pts ?? 0) : 0
  const mine = me?.correct === true ? 'ok' : me?.correct === false ? 'bad' : 'none'
  return { mine, pts: me?.pts ?? 0, winner, winPts }
}

// ─ черновик ответа: ключ ЖИВЁТ В САМОМ значении (CLAUDE.md §5, ловушка про черновики) ─
// Префикс `qp-answers-` — чтобы `forgetPlayerData` (новая игра) стирал и его.
export const DUEL_DRAFT_LS = 'qp-answers-duel-draft'
export const duelDraftKey = (game: string, round: number, track: number, team: string) => `${game}|${round}|${track}|${team}`

/** Прочитать черновик: чужой ключ (другой трек/раунд/игра) — пусто, не «переезжает». */
export function readDuelDraft(key: string, store?: Pick<Storage, 'getItem'>): string {
  try {
    const raw = (store ?? localStorage).getItem(DUEL_DRAFT_LS)
    const v = raw ? JSON.parse(raw) as { key?: string; text?: string } : null
    return v && v.key === key && typeof v.text === 'string' ? v.text : ''
  } catch { return '' }
}
export function writeDuelDraft(key: string, text: string, store?: Pick<Storage, 'setItem'>): void {
  try { (store ?? localStorage).setItem(DUEL_DRAFT_LS, JSON.stringify({ key, text })) } catch { /* приватный режим */ }
}
