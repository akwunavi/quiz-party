import { describe, expect, it, vi } from 'vitest'
import { historyByIds, historyPages } from '../historyPages'
import { csvCell, matchLines } from '../exportCells'
import { exportPackCsv, shownKey } from '../exportCsv'
import { exportAnswersCsv } from '../exportAnswers'
import { exportPackJson, fetchPackGameData } from '../editorApi'
import { ratingsByQuestion } from '../ratings'
import type { LoadedPack } from '../packLoader'
import type { MatchAnswer } from '../../types/quiz'

const tables: Record<string, Array<Record<string, unknown>>> = {}
vi.mock('../supabase', () => ({ supabase: {
  from(name: string) {
    let rows = tables[name]
    return {
      select() { return this },
      order() { return this },
      not() { return this },
      eq(key: string, value: string) { rows = rows.filter(r => r[key] === value); return this },
      in(key: string, values: string[]) { rows = rows.filter(r => values.includes(String(r[key]))); return this },
      async range(from: number, to: number) {
        return { count: rows.length, error: null, data: rows.slice(from, Math.min(to + 1, from + 300)) }
      },
    }
  },
} }))

const answer: MatchAnswer = {
  mode: 'match', left: ['1', '10'], right: ['А', 'Б'], right_labels: ['да', 'нет'],
  correct_pairs: ['1Б', '10А'], display: '',
}
const pack = { id: 'p', name: 'Пакет', rounds: [{
  id: 'r', title_lines: ['Вопросы', 'игры'], rules_audio: 'rules.mp3', answers_reveal: 'after_round',
  settings: {}, mechanic: 'standard', questions: [{
    id: 'x', answer, media: {}, service: { layout: { a: 1 } }, is_final_question: true, question_text: 'Текст',
  }],
}] } as unknown as LoadedPack

describe('история пакета', () => {
  it('обе игры со всеми страницами, отдельная игра, оценки, даты и CSV', async () => {
    tables.pack_plays = ['a', 'b'].map((game_id, i) => ({
      game_id, pack_id: 'p', played_at: '2026-01-0' + (i + 1) + 'T12:00:00Z',
    }))
    tables.answers = Array.from({ length: 1201 }, (_, i) => ({
      id: String(i), team_id: String(i), game_id: i < 1000 ? 'a' : 'b', question_ref: 'q-x',
      round_number: 0, answer_text: 'да', is_correct: i < 1000, created_at: '2026-01-02T12:00:09Z',
    }))
    tables.teams = tables.answers.map(a => ({ id: a.team_id, name: 'Команда ' + a.team_id }))
    tables.question_shown = ['a', 'b'].map(game_id => ({
      game_id, question_ref: 'q-x', shown_at: '2026-01-02T12:00:00Z',
    }))
    tables.question_ratings = tables.answers.map(a => ({ question_ref: a.question_ref, rating: 7 }))
    const all = await fetchPackGameData(pack)
    expect(all.answers).toHaveLength(1201)
    expect(all.teams).toHaveLength(1201)
    expect(all.plays).toHaveLength(2)
    expect(all.shownAt.get(shownKey('b', 'q-x'))).toBe('2026-01-02T12:00:00Z')
    const votes = await ratingsByQuestion(['q-x'])
    expect(votes.get('q-x')).toEqual({ avg: 7, votes: 1201 })
    const csv = exportPackCsv(pack, new Map(), votes, all)
    expect(csv).toContain('"2";"1201";"83";"9"')
    expect(csv).toContain('Команда 1200')
    expect(csv).toContain('1 → нет | 10 → да')
    const one = await fetchPackGameData(pack, ['b', 'b'])
    expect(one.answers).toHaveLength(201)
    expect(one.teams).toHaveLength(201)
    expect(exportPackCsv(pack, new Map(), votes, one)).toContain('"1";"201";"0";"9"')
    expect(exportAnswersCsv(pack, one.teams, one.answers.slice(0, 1))).toContain('1 → нет · 10 → да')
  })

  it('не выдаёт частичную историю за полную после ошибки второй страницы', async () => {
    await expect(historyPages(async from => from
      ? { data: null, count: null, error: new Error('offline') }
      : { data: [1], count: 2, error: null })).rejects.toThrow('offline')
  })

  it('обнаруживает изменение количества строк и преждевременный конец', async () => {
    for (const count of [2, 3]) {
      await expect(historyPages(async from => ({
        data: from ? [] : [1], count: from ? count : 2, error: null,
      }))).rejects.toThrow(/не полностью/)
    }
  })

  it('пропускает пустую выборку', async () => {
    const read = vi.fn()
    expect(await historyByIds([], read)).toEqual([])
    expect(read).not.toHaveBeenCalled()
  })

  it('в JSON сохраняются компоновка, режим разбора и аудио правил', () => {
    const round = JSON.parse(exportPackJson(pack)).rounds[0]
    expect(round).toMatchObject({ title_lines: ['Вопросы', 'игры'], rules_audio: 'rules.mp3', answers_reveal: 'after_round' })
    expect(round.questions[0]).toMatchObject({ id: 'x', is_final_question: true, service: { layout: { a: 1 } } })
  })

  it('сопоставляет полные ключи и не выполняет формулы из текста команды', () => {
    expect(matchLines(answer)).toEqual(['1 → нет', '10 → да'])
    expect(csvCell(' =1+1')).toBe('"\' =1+1"')
    expect(csvCell('-5')).toBe('"-5"')
    expect(csvCell('а"б')).toBe('"а""б"')
  })
})
