import type { Team } from '../types/quiz'
import type { Data } from './questionReport'
import { questionStats, shownKey, stakeRound, hasAnswerText } from './exportCsv'
import { displayRoundNumber, type LoadedPack } from './roundMeta'
import { standings } from './standings'
import { rankTeams } from './ranking'

export function eveningReport(pack: LoadedPack, data: Data & { teams: Team[] }, game: string) {
  const answers = data.answers.filter(a => a.game_id === game)
  const participants = new Set(answers.map(a => a.team_id))
  const teams = data.teams.filter(t => t.game_id === game || participants.has(t.id))
  const missing = [...participants].some(id => !teams.some(t => t.id === id))
  // Сохраняем индексы даже для внезачётных раундов и бумажных бланков.
  const current = { ...pack, rounds: pack.rounds.map(r => ({
    ...r, questions: r.questions.filter(q => !q.hidden),
  })) }
  const board = standings(current, teams, answers)
  const refs = new Set<string>()
  const skipTime = new Set<string>()
  const rounds = board.scored.flatMap(({ r, i }) => {
    const keys = new Set(r.questions.map(q => 'q-' + q.id))
    const recorded = answers.some(a => a.round_number === i || keys.has(a.question_ref))
      || [...keys].some(ref => data.shownAt.has(shownKey(game, ref)))
      || [...board.roundScores.values()].some(scores => scores[i] !== 0)
    if (!recorded) return []
    for (const key of keys) {
      refs.add(key)
      if (stakeRound(r.mechanic)) skipTime.add(key)
    }
    return [{ index: i, label: 'Р' + displayRoundNumber(current, i), title: r.title_lines.join(' '), keys }]
  })
  if (!rounds.length || !answers.length || missing) return { missing, teams: [], rounds: [] }

  const sums = new Map<string, number>()
  const stages = rounds.map((r, index) => {
    for (const team of teams) sums.set(team.id,
      (sums.get(team.id) ?? 0) + (board.roundScores.get(team.id)?.[r.index] ?? 0))
    // Итог берём с табло с его порядком суммирования дробных поправок.
    const rows = index === rounds.length - 1 ? board.rows : rankTeams(teams, sums,
      answers.filter(a => a.round_number <= r.index),
      new Map([...board.roundScores].map(([id, scores]) => [id, scores.slice(0, r.index + 1)])))
    return { ...r, rows }
  })
  const normal = answers.filter(a => refs.has(a.question_ref) && hasAnswerText(a))
  const only = new Map<string, number>()
  for (const a of normal) if (a.is_correct === true)
    only.set(a.question_ref, (only.get(a.question_ref) ?? 0) + 1)
  const results = board.rows.map(row => {
    const id = row.team.id
    const own = normal.filter(a => a.team_id === id)
    const stats = questionStats(own, data.shownAt, skipTime)
    const history = stages.map(r => {
      const now = r.rows.find(v => v.team.id === id)!
      const leader = r.rows[0]
      return {
        label: r.label, title: r.title, place: now.place, total: now.total,
        gap: now.place === 1 ? 0 : leader.total - now.total,
        score: board.roundScores.get(id)?.[r.index] ?? 0,
        ...questionStats(own.filter(a => r.keys.has(a.question_ref)), data.shownAt, skipTime),
      }
    })
    const worst = Math.max(...history.map(r => r.place))
    const solo = own.filter(a => a.is_correct && only.get(a.question_ref) === 1
      && normal.some(b => b.question_ref === a.question_ref && b.is_correct === false)
      && !normal.some(b => b.question_ref === a.question_ref && b.is_correct == null)).length
    const facts: string[] = []
    if (worst > row.place) facts.push('Подъём с ' + worst + '-го места на ' + row.place + '-е')
    if (solo) facts.push('Верно только у вас · ' + solo)
    if (stats.graded >= 3 && stats.correct === stats.graded && !stats.pending) facts.push('Точность по вопросам · 100%')
    return { ...row, ...stats, history, facts }
  })
  return { missing, teams: results, rounds: stages }
}

export type TeamReport = ReturnType<typeof eveningReport>['teams'][number]
export const points = (v: number) => v.toLocaleString('ru-RU', { maximumFractionDigits: 3 })

const plural = new Intl.PluralRules('ru')
export function scoreText(v: number) {
  const form = plural.select(v)
  return points(v) + ' ' + (form === 'one' ? 'балл' : form === 'few' ? 'балла' : form === 'many' ? 'баллов' : 'балла')
}
