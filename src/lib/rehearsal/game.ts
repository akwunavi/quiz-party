import type { Answer, AnswerSpec, JeopardySettings, MelodySettings, Team } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../roundMeta'
import { afterRoundStep } from '../flow'
import { autocheck } from '../autocheck'
import { computeRoundScores, computeTotals } from '../totals'
import { stakeValuesOf } from '../stakesPenalty'
import { blitzRef } from '../blitzRef'
import { jeopardyRef } from '../jeopardyRef'
import { raceRef } from '../bulldog/bets'
import { spyResult } from '../spy'
import { previewTeams } from '../previewState'
import { validatePack, type Problem } from '../validate'

export type Note = Problem & { uncertain?: boolean }
export type Progress = { phase: string; done: number; total: number }

export function visiblePack(pack: LoadedPack): LoadedPack {
  return { ...pack, rounds: pack.rounds.map(r => ({ ...r, questions: r.questions.filter(q => !q.hidden) })) }
}

/** Проверяем маршрут пульта, не вызывая ни одной команды перехода. */
export function canFinish(pack: LoadedPack, ri: number) {
  const seen = new Set<string>()
  let phase = 'show_answers'
  while (!seen.has(phase)) {
    seen.add(phase)
    const { kind } = afterRoundStep(pack, ri, phase)
    if (kind === 'next' || kind === 'finale') return (kind === 'finale') === (ri === pack.rounds.length - 1)
    phase = kind
  }
  return false
}

function solution(a: AnswerSpec) {
  switch (a.mode) {
    case 'free_text': return a.correct.split('/').find(v => v.trim())?.trim() ?? ''
    case 'choice': return a.correct_choice
    case 'order': return a.correct_order
    case 'match': return a.correct_pairs.join(',')
    case 'crossword_word': return a.word
    case 'anagram': return a.phrase
    case 'none': return ''
  }
}

// Только локальные записи в памяти. Для спецраундов используем формат результата
// ведущего, а не пытаемся разыгрывать действия настоящей команды в комнате.
function simulate(r: LoadedRound, ri: number, teams: Team[], paper: boolean, rows: Answer[], notes: Note[]) {
  const keys = r.questions.map((q, qi) => {
    const key = solution(q.answer)
    if (key && autocheck(q.answer, key) === false)
      notes.push({ roundIdx: ri, questionIdx: qi, text: 'Автопроверка отклоняет сохранённый ответ' })
    return key
  })
  const stakes = r.mechanic === 'stakes_unique' ? stakeValuesOf(r) : []
  teams.forEach((team, ti) => {
    const at = new Date(Date.UTC(2025, 0, 1, 0, 0, ti)).toISOString()
    function add(ref: string, stake: number | null, right = true, text = '') {
      rows.push({ id: String(rows.length), team_id: team.id, game_id: '', round_number: ri,
        question_ref: ref, is_correct: right, answer_text: text, stake, created_at: at, updated_at: at, accepted_at: at })
    }
    const points = teams.length - ti
    if (paper) return add('q-paper-' + ri, points)
    switch (r.mechanic) {
      case 'race': return add(raceRef(ri), points, true, String(ti + 1))
      case 'blitz': return add(blitzRef(ri), points)
      case 'wager': return add('q-paper-wager-' + ri, ti % 2 ? -1 : 1)
      case 'maze': return add('q-maze-res-' + ri, points)
      case 'spy': return r.questions.forEach(q => add(spyResult(q.id), points))
      case 'melody_duel': return r.questions.forEach((_, i) => add('q-duel-' + ri + '-' + i, 2, ti === i % teams.length))
      case 'melody': return (r.settings as MelodySettings).themes?.forEach((t, i) =>
        t.tracks.forEach((_, j) => { if (ti === j % teams.length) add('q-mel-' + i + '-' + j, 2) }))
      case 'jeopardy': return (r.settings as JeopardySettings).themes?.flatMap(t => t.tiles)
        .forEach((_, i) => add(jeopardyRef(ri, i), null, ti === i % teams.length))
      default:
        r.questions.forEach((q, i) => {
          const stake = r.mechanic === 'four_pics' ? ti % 3 + 1 : r.mechanic === 'stakes_free' ? ti % 2 * 2 : stakes[i] ?? null
          const ok = ti === 0 || (ti < teams.length - 1 && (ti + i) % 2 === 0)
          add('q-' + q.id, stake, ok, ok ? keys[i] : '—')
        })
    }
    if (ti === 2) add('q-adjust-' + ri, -1)
  })
}

export function inspectGame(pack: LoadedPack): Note[] {
  const notes: Note[] = []
  const teams = previewTeams(5), rows: Answer[] = []
  const paper = pack.settings?.play_mode === 'paper'
  try { notes.push(...validatePack(pack)) }
  catch { notes.push({ roundIdx: -1, uncertain: true, text: 'Не удалось прочитать все настройки пакета' }) }
  pack.rounds.forEach((round, roundIdx) => {
    try {
      if (!canFinish(pack, roundIdx)) notes.push({ roundIdx, text: 'Не найден переход к следующему раунду или финалу' })
      if (paper && ['jeopardy', 'melody'].includes(round.mechanic))
        notes.push({ roundIdx, text: 'В бумажной игре этот раунд недоступен с пульта' })
      if (paper && round.mechanic === 'race')
        notes.push({ roundIdx, text: 'Для старта забега нужна ставка с телефона' })
      const settings = round.settings as { break_after_minutes?: number }
      const minutes = settings.break_after_minutes
      if (minutes != null && (!Number.isFinite(minutes) || minutes < 0))
        notes.push({ roundIdx, text: 'Проверьте длительность перерыва' })
      simulate(round, roundIdx, teams, paper, rows, notes)
    } catch { notes.push({ roundIdx, uncertain: true, text: 'Не удалось воспроизвести результаты раунда' }) }
  })
  try {
    const totals = computeTotals(pack, teams, rows), breakdown = computeRoundScores(pack, teams, rows)
    const invalid = pack.rounds.map((_, ri) => teams.some(t => !Number.isFinite(breakdown.get(t.id)?.[ri])))
    invalid.forEach((bad, roundIdx) => { if (bad) notes.push({ roundIdx, text: 'Не удалось вычислить баллы за раунд' }) })
    if (!invalid.some(Boolean) && teams.some(t => {
      const expected = breakdown.get(t.id)!.reduce((sum, n, i) => pack.rounds[i].off_scoreboard ? sum : sum + n, 0)
      const actual = totals.get(t.id)
      return actual == null || !Number.isFinite(actual) || Math.abs(actual - expected) > 1e-7
    })) notes.push({ roundIdx: -1, text: 'Общий результат расходится с суммой зачётных раундов' })
  } catch { notes.push({ roundIdx: -1, uncertain: true, text: 'Не удалось сверить итоги пяти команд' }) }
  return notes
}
