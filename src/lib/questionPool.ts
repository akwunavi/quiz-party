// ═══ Банк вопросов: общее для рубрик «БЛИЦ» и «ДУЭЛЬ МЕЛОДИЙ» (10.126, HANDOFF §3hd) ═══
// Вынесено из blitzPool.ts без смены поведения: у банка (пакет со статусом 'bank') по рубрике на механику,
// рубрика — раунд с этой механикой. Здесь — запросы к базе и ключ «тот же вопрос»; правила «что вернуть/забрать» —
// у каждой механики свои (blitzPool.ts, duelPool.ts).
import { supabase } from './supabase'
import { getOrCreateBank } from './editorApi'
import type { Question } from '../types/quiz'

export type QRow = Pick<Question, 'id' | 'question_text' | 'media' | 'answer' | 'answer_note' | 'hidden'> & {
  service?: unknown; is_final_question?: boolean; played_at?: string | null; position?: number
}

/** Ключ «тот же вопрос»: текст без регистра/лишних пробелов + ответ + медиа. */
export function questionKey(q: Pick<QRow, 'question_text' | 'answer' | 'media'>): string {
  const text = (q.question_text ?? '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim()
  return `${text}|${JSON.stringify(q.answer ?? null)}|${JSON.stringify(q.media?.question ?? [])}`
}

/** Что забрать из банка в раунд: не скрытые и которых в раунде ещё нет (среди ВИДИМЫХ вопросов раунда — скрытый
 *  двойник в раунде не повод удалить вопрос из банка, не скопировав его). */
export function questionsToTake(bank: QRow[], round: QRow[]): QRow[] {
  const inRound = new Set(round.filter(q => !q.hidden).map(questionKey))
  const seen = new Set<string>()
  return bank.filter(q => {
    if (q.hidden) return false
    const k = questionKey(q)
    if (inRound.has(k) || seen.has(k)) return false
    seen.add(k)
    return true
  })
}

/** Что вернуть в банк (дуэль и лабиринт, 10.135): не скрытые, не угаданные (по id) и которых в банке ещё нет. Сыгранные неугаданные возвращаются. */
export function poolToReturn(round: QRow[], bank: QRow[], guessedIds: string[] = []): QRow[] {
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

/** Рубрика механики в банке, если она уже есть (без создания — просто открыть раунд в редакторе ничего не пишет). */
export async function findRubric(mechanic: string): Promise<string | null> {
  const { data: bank } = await supabase.from('packs').select('id')
    .eq('status', 'bank').limit(1).maybeSingle()
  if (!bank) return null
  const { data: found } = await supabase.from('pack_rounds').select('id')
    .eq('pack_id', (bank as { id: string }).id).eq('mechanic', mechanic).order('position').limit(1).maybeSingle()
  return found ? (found as { id: string }).id : null
}

/** Рубрика механики в банке — найти или завести. */
export async function getOrCreateRubric(
  mechanic: string, title: string, settings: Record<string, unknown>, timerSeconds: number,
): Promise<string> {
  const bank = await getOrCreateBank()
  const { data: found } = await supabase.from('pack_rounds').select('id')
    .eq('pack_id', bank.id).eq('mechanic', mechanic).order('position').limit(1).maybeSingle()
  if (found) return (found as { id: string }).id
  const { data: maxRow } = await supabase.from('pack_rounds').select('position')
    .eq('pack_id', bank.id).order('position', { ascending: false }).limit(1).maybeSingle()
  const { data, error } = await supabase.from('pack_rounds').insert({
    pack_id: bank.id, position: ((maxRow as { position?: number } | null)?.position ?? -1) + 1,
    mechanic, title_lines: [title], rules: [], settings, timer_seconds: timerSeconds,
  }).select('id').single()
  if (error) throw error
  return (data as { id: string }).id
}

export async function listQuestions(roundId: string): Promise<QRow[]> {
  const { data, error } = await supabase.from('pack_questions').select('*')
    .eq('round_id', roundId).order('position')
  if (error) throw error
  return (data ?? []) as QRow[]
}

export async function insertCopies(roundId: string, rows: QRow[]): Promise<void> {
  if (rows.length === 0) return
  const { data: maxRow } = await supabase.from('pack_questions').select('position')
    .eq('round_id', roundId).order('position', { ascending: false }).limit(1).maybeSingle()
  let pos = ((maxRow as { position?: number } | null)?.position ?? -1) + 1
  // одним запросом: позиции считаем сами подряд (unique round_id+position)
  const { error } = await supabase.from('pack_questions').insert(rows.map(q => ({
    round_id: roundId, position: pos++,
    question_text: q.question_text, media: q.media, answer: q.answer,
    answer_note: q.answer_note, service: q.service ?? {},
    is_final_question: q.is_final_question ?? false,
  })))
  if (error) throw error
}

/** Убрать вопросы из банка: удалить, а где удалить нельзя — скрыть. Отказ RLS приходит НЕ ошибкой, а пустым
 *  результатом, поэтому сверяем, что реально изменилось. Возвращает, сколько так и остались видимыми. */
export async function removeFromBank(ids: string[], rubricId: string): Promise<number> {
  if (ids.length === 0) return 0
  const { data: del } = await supabase.from('pack_questions').delete()
    .eq('round_id', rubricId).eq('hidden', false).in('id', ids).select('id')
  const deleted = new Set(((del ?? []) as { id: string }[]).map(r => r.id))
  const left = ids.filter(id => !deleted.has(id))
  if (left.length === 0) return 0
  const { data: upd, error } = await supabase.from('pack_questions')
    .update({ hidden: true }).eq('round_id', rubricId).eq('hidden', false).in('id', left).select('id')
  if (error) throw error
  const hidden = new Set(((upd ?? []) as { id: string }[]).map(r => r.id))
  return left.filter(id => !hidden.has(id)).length
}
