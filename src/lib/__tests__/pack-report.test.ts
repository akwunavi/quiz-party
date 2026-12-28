import { expect, it } from 'vitest'
import type { LoadedPack } from '../packLoader'
import type { Answer } from '../../types/quiz'
import { buildReport } from '../questionReport'
import { statPages, statBatches } from '../statPages'
import { shownKey } from '../exportCsv'

it('дочитывает страницы даже при лимите сервера меньше запрошенного', async () => {
  const values = Array.from({ length: 1201 }, (_, i) => i)
  expect(await statPages(async from => ({
    data: values.slice(from, from + 200), count: values.length, error: null,
  }))).toEqual(values)
  const ids = values.map(String)
  expect(await statBatches([...ids, '0'], async batch => {
    expect(batch.length).toBeLessThanOrEqual(50)
    return batch
  })).toEqual(ids)
})

it('не выдаёт частичную статистику за полную', async () => {
  for (const last of [{ data: [], count: 2, error: null },
    { data: [2], count: 3, error: null }, { data: null, count: null, error: new Error() }]) {
    await expect(statPages<number>(async from => from ? last : { data: [1], count: 2, error: null })).rejects.toThrow()
  }
})

it('различает отсутствие показов, ответов и оценок, учитывает время каждого вечера', () => {
  const pack = { rounds: [{ title_lines: ['Тур'], questions: ['a','b','c','d'].map(id => ({ id })) }] } as unknown as LoadedPack
  const answer = (game_id: string, question_ref: string, is_correct: boolean | null) =>
    ({ game_id, question_ref, is_correct, answer_text: 'тест', created_at: '2026-01-01T10:00:10Z' }) as Answer
  const rows = buildReport(pack, {
    answers: [answer('1','q-a',true), answer('2','q-a',false), answer('2','q-b',null)],
    shownAt: new Map([[shownKey('1','q-a'),'2026-01-01T10:00:00Z'],
      [shownKey('2','q-a'),'2026-01-01T10:00:06Z'], [shownKey('2','q-c'),'2026-01-01T10:00:06Z']]),
  })
  expect(rows).toMatchObject([
    { number: 1, correctPct: 50, avgSpeed: 7 },
    { number: 2, correctPct: null, pending: 1, total: 1 },
    { number: 3, correctPct: null, pending: 0, total: 0 },
  ])
})

it('не считает ставки без текста и не подменяет время ответа моментом ставки', () => {
  const pack = { rounds: ['a','b'].map((id, i) => ({
    mechanic: 'stakes_unique', off_scoreboard: i === 0, questions: [{ id }], title_lines: ['Тур'],
  })) } as unknown as LoadedPack
  const answers = ['', '  ', 'Киев'].map((answer_text, i) => ({
    game_id: 'g', question_ref: i ? 'q-b' : 'q-a', is_correct: false, answer_text,
    created_at: '2026-01-01T10:00:10Z', stake: 2,
  } as Answer))
  expect(buildReport(pack, { answers, shownAt: new Map([[shownKey('g','q-b'),'2026-01-01T10:00:00Z']]) }))
    .toMatchObject([{round:0,total:0,correctPct:null},{round:1,total:1,avgSpeed:null}])
})
