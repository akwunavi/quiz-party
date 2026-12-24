import { historyPages, historyByIds } from './historyPages'
import { supabase } from './supabase'

// ═══ ОЦЕНКИ ВОПРОСОВ И КОММЕНТАРИИ К РАУНДУ ═══
//
// Оценка ставится КАЖДОМУ вопросу по шкале 1..10 и в любой момент, пока
// идёт раунд. Комментарий — один на раунд, поле под списком вопросов.
//
// Всё живёт в одной таблице question_ratings. Комментарий отличается от
// оценки видом ключа: `r<номер>-comment` и rating = null. Так не пришлось
// заводить вторую таблицу ради одного текстового поля, а уникальность
// (team_id, question_ref) сама не даёт задвоить ни оценку, ни комментарий.

export type RatingRow = {
  team_id: string
  game_id: string | null
  round_number: number | null
  question_ref: string
  rating: number | null
  comment: string | null
}

export const commentRef = (roundNumber: number) => `r${roundNumber}-comment`

type Feedback = { teamId: string; gameId: string; roundNumber: number }

async function submitFeedback(args: Feedback, ref: string, rating: number | null, note: string | null) {
  const ticket = localStorage.getItem('qp-ticket-' + args.gameId + '-' + args.teamId)
  if (!ticket) throw Error('Нет подтверждения устройства команды')
  const { data, error } = await supabase.rpc('team_feedback', {
    p_game: args.gameId, p_team: args.teamId, p_ticket: ticket,
    p_round: args.roundNumber, p_ref: ref, p_rating: rating, p_note: note,
  })
  if (error || data !== true) throw Error(error?.message || 'Нет подтверждения отзыва')
}

export function rateQuestion(args: Feedback & { questionRef: string; rating: number }) {
  return submitFeedback(args, args.questionRef, Math.max(1, Math.min(10, Math.round(args.rating))), null)
}

export function saveRoundComment(args: Feedback & { comment: string }) {
  return submitFeedback(args, commentRef(args.roundNumber), null, args.comment.trim())
}

/** Все оценки игры — для админки и выгрузки. */
export async function loadRatings(gameId: string): Promise<RatingRow[]> {
  return historyPages<RatingRow>((from, to) => supabase.from('question_ratings')
    .select('team_id, game_id, round_number, question_ref, rating, comment', { count: 'exact' })
    .eq('game_id', gameId).order('team_id').order('question_ref').range(from, to))
}

export type RoundSummary = {
  roundNumber: number
  avg: number | null
  votes: number
  comments: string[]
  /** Средняя по каждому вопросу: ключ — question_ref. */
  byQuestion: Map<string, { avg: number; votes: number }>
}

/** Свод по раундам: средняя оценка, число голосов, комментарии.
 *  Считается на клиенте — данных мало, а лишний запрос к базе на каждый
 *  пересчёт во время игры не нужен. */
export function summarize(rows: RatingRow[]): Map<number, RoundSummary> {
  const out = new Map<number, RoundSummary>()
  for (const r of rows) {
    const rn = r.round_number ?? 0
    let s = out.get(rn)
    if (!s) {
      s = { roundNumber: rn, avg: null, votes: 0, comments: [], byQuestion: new Map() }
      out.set(rn, s)
    }
    if (r.comment?.trim()) s.comments.push(r.comment.trim())
    if (r.rating == null) continue
    s.votes++
    const q = s.byQuestion.get(r.question_ref) ?? { avg: 0, votes: 0 }
    q.avg = (q.avg * q.votes + r.rating) / (q.votes + 1)
    q.votes++
    s.byQuestion.set(r.question_ref, q)
  }
  for (const s of out.values()) {
    if (s.votes === 0) { s.avg = null; continue }
    let sum = 0, n = 0
    for (const q of s.byQuestion.values()) { sum += q.avg * q.votes; n += q.votes }
    s.avg = n ? +(sum / n).toFixed(2) : null
  }
  return out
}

/** Средние оценки по вопросам за ВСЕ игры — для выгрузки пакета.
 *  Смысл именно в накоплении: одна вечеринка ничего не доказывает, а вот
 *  вопрос, который стабильно получает четвёрки, стоит переписать. */
export async function ratingsByQuestion(refs?: string[]): Promise<Map<string, { avg: number; votes: number }>> {
  type Vote = { question_ref: string; rating: number }
  const read = (batch?: string[]) => historyPages<Vote>((from, to) => {
    let query = supabase.from('question_ratings')
      .select('question_ref, rating', { count: 'exact' }).not('rating', 'is', null)
    if (batch) query = query.in('question_ref', batch)
    return query.order('question_ref').order('team_id').range(from, to)
  })
  const data = refs ? await historyByIds(refs, read) : await read()
  const out = new Map<string, { avg: number; votes: number }>()
  for (const r of data) {
    const cur = out.get(r.question_ref) ?? { avg: 0, votes: 0 }
    cur.avg = (cur.avg * cur.votes + r.rating) / (cur.votes + 1)
    cur.votes++
    out.set(r.question_ref, cur)
  }
  return out
}
