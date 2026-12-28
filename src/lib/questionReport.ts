import { questionStats } from './exportCsv'
import type { LoadedPack } from './packLoader'
import type { Answer } from '../types/quiz'

export type Data = { answers: Answer[]; shownAt: Map<string, string> }

export function buildReport(pack: LoadedPack, data: Data) {
  const groups = new Map<string, Answer[]>()
  for (const a of data.answers) {
    const group = groups.get(a.question_ref)
    if (group) group.push(a)
    else groups.set(a.question_ref, [a])
  }
  const shown = new Set([...data.shownAt.keys()].map(key => key.split('::')[1]))
  return pack.rounds.flatMap((r, ri) => r.questions.flatMap((q, qi) => {
    const ref = 'q-' + q.id
    const answers = groups.get(ref) ?? []
    if (!answers.length && !shown.has(ref)) return []
    return [{
      ref, round: ri + 1, title: r.title_lines.join(' '), number: qi + 1,
      text: q.question_text, total: answers.length, ...questionStats(answers, data.shownAt),
    }]
  }))
}
