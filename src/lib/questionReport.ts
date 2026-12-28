import { displayRoundNumber } from './roundMeta'
import { questionStats, hasAnswerText, stakeRound } from './exportCsv'
import type { LoadedPack } from './packLoader'
import type { Answer } from '../types/quiz'

import type { RatingRow } from './ratings'

export type Data = { ratings?: RatingRow[]; answers: Answer[]; shownAt: Map<string, string> }

export function buildReport(pack: LoadedPack, data: Data) {
  const groups = new Map<string, Answer[]>()
  for (const a of data.answers) {
    const group = groups.get(a.question_ref)
    if (group) group.push(a)
    else groups.set(a.question_ref, [a])
  }
  const votes = new Map<string, number[]>()
  for (const { question_ref, rating } of data.ratings ?? []) {
    if (rating == null) continue
    const list = votes.get(question_ref) ?? []
    list.push(rating)
    votes.set(question_ref, list)
  }
  const shown = new Set([...data.shownAt.keys()].map(key => key.split('::')[1]))
  return pack.rounds.flatMap((r, ri) => r.questions.flatMap((q, qi) => {
    const ref = 'q-' + q.id
    const answers = (groups.get(ref) ?? []).filter(hasAnswerText)
    const scores = votes.get(ref) ?? []
    if (!groups.has(ref) && !shown.has(ref) && !scores.length) return []
    const average = scores.length ? scores.reduce((sum, v) => sum + v, 0) / scores.length : null
    const split = scores.some(v => v <= 4) && scores.some(v => v >= 8)
    const wrong = new Map<string, number>()
    for (const a of answers) {
      if (a.is_correct !== false) continue
      const value = a.answer_text?.trim().toLocaleLowerCase('ru').replace(/\s+/g, ' ')
      if (value) wrong.set(value, (wrong.get(value) ?? 0) + 1)
    }
    const frequent = [...wrong].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1])[0]
    const flags: string[] = []
    if (split) flags.push('Разброс оценок')
    if (average != null && average < 6 && scores.length >= 3) flags.push('Низкая оценка')
    if (frequent) flags.push('Повтор ошибки')
    return [{
      votes: scores.length, average, flags, frequent,
      ref, round: Number(displayRoundNumber(pack, ri)), title: r.title_lines.join(' '), number: qi + 1,
      text: q.question_text, total: answers.length, ...questionStats(answers, stakeRound(r.mechanic) ? undefined : data.shownAt),
    }]
  }))
}
