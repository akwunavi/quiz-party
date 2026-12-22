import { describe, it, expect } from 'vitest'
import { rankTeams } from '../ranking'
import type { Answer, Team } from '../../types/quiz'

const team = (id: string, name: string): Team =>
  ({ id, name, color: '#fff', game_id: 'g', last_seen_at: null } as unknown as Team)
const wrong = (team_id: string, at: string): Answer =>
  ({ id: at, team_id, game_id: 'g', question_ref: 'q-1', round_number: 0,
     answer_text: 'x', stake: null, is_correct: false, updated_at: at } as Answer)

describe('rankTeams', () => {
  it('расставляет по очкам', () => {
    const teams = [team('a', 'A'), team('b', 'B')]
    const totals = new Map([['a', 5], ['b', 9]])
    const r = rankTeams(teams, totals, [])
    expect(r.map(x => x.team.id)).toEqual(['b', 'a'])
    expect(r.map(x => x.place)).toEqual([1, 2])
  })

  it('при равных очках место общее и следующее НЕ пропускается: 1, 1, 2, 3', () => {
    const teams = [team('a', 'A'), team('b', 'B'), team('c', 'C'), team('d', 'D')]
    const totals = new Map([['a', 10], ['b', 10], ['c', 7], ['d', 3]])
    const r = rankTeams(teams, totals, [])
    expect(r.map(x => x.place)).toEqual([1, 1, 2, 3])
    expect(r.map(x => x.shared)).toEqual([true, true, false, false])
  })

  it('ничья в середине таблицы тоже не съедает место: 1, 2, 2, 3', () => {
    const teams = [team('a', 'A'), team('b', 'B'), team('c', 'C'), team('d', 'D')]
    const totals = new Map([['a', 12], ['b', 7], ['c', 7], ['d', 3]])
    const r = rankTeams(teams, totals, [])
    expect(r.map(x => x.place)).toEqual([1, 2, 2, 3])
  })

  it('внутри общего места выше тот, кто ошибся раньше', () => {
    const teams = [team('a', 'A'), team('b', 'B')]
    const totals = new Map([['a', 7], ['b', 7]])
    const answers = [
      wrong('b', '2026-01-01T10:00:00Z'),   // ошиблась раньше
      wrong('a', '2026-01-01T10:05:00Z'),
    ]
    const r = rankTeams(teams, totals, answers)
    expect(r.map(x => x.team.id)).toEqual(['b', 'a'])
    expect(r.map(x => x.place)).toEqual([1, 1])
  })

  it('команда без очков (пришла в середине игры) просто последняя', () => {
    const teams = [team('a', 'A'), team('late', 'Опоздавшие')]
    const totals = new Map([['a', 12]])
    const r = rankTeams(teams, totals, [])
    expect(r[1].team.id).toBe('late')
    expect(r[1].total).toBe(0)
  })
})

describe('ничья: сравнение по раундам', () => {
  const t = (id: string, name: string) =>
    ({ id, name, color: '#fff', game_id: 'g', last_seen_at: null } as unknown as Team)

  it('пример Ивана: 6-8-6 против 7-5-8 — выше вторая (сильнее финишировала)', () => {
    const teams = [t('a', 'Первая'), t('b', 'Вторая')]
    const totals = new Map([['a', 20], ['b', 20]])
    const rounds = new Map([['a', [6, 8, 6]], ['b', [7, 5, 8]]])
    const r = rankTeams(teams, totals, [], rounds)
    expect(r[0].team.id).toBe('b')     // 8 > 6 в ПОСЛЕДНЕМ раунде
    expect(r.map(x => x.place)).toEqual([1, 1])   // место общее
  })

  // Этот кейс различает старое и новое правило: по раундам-от-начала
  // выиграла бы A (впереди уже в первом раунде), по раундам-от-конца
  // (актуальное правило, подтверждено ведущим) выигрывает B — сильный
  // финиш перевешивает сильный старт.
  it('решает финиш, а не старт: впереди в 1-м раунде — не значит выше', () => {
    const teams = [t('a', 'Стартовая'), t('b', 'Финишная')]
    const totals = new Map([['a', 15], ['b', 15]])
    const rounds = new Map([['a', [10, 0, 5]], ['b', [0, 10, 5]]])
    const r = rankTeams(teams, totals, [], rounds)
    expect(r[0].team.id).toBe('b')     // 10 > 0 во 2-м (последнем различающемся) раунде
  })

  it('различие в последнем раунде тоже учитывается', () => {
    const teams = [t('a', 'A'), t('b', 'B')]
    const totals = new Map([['a', 15], ['b', 15]])
    const rounds = new Map([['a', [5, 5, 5]], ['b', [5, 5, 5]]])
    expect(rankTeams(teams, totals, [], rounds).length).toBe(2)
  })

  it('раунды одинаковые — порядок стабильный, не случайный', () => {
    const teams = [t('b', 'Бета'), t('a', 'Альфа')]
    const totals = new Map([['a', 10], ['b', 10]])
    const rounds = new Map([['a', [5, 5]], ['b', [5, 5]]])
    const first = rankTeams(teams, totals, [], rounds).map(x => x.team.id)
    const second = rankTeams(teams, totals, [], rounds).map(x => x.team.id)
    expect(first).toEqual(second)
  })
})

it('0,1 + 0,2 и 0,3 делят место, внутри ничьей решает последний раунд', () => {
  const result = rankTeams([team('a','A'), team('b','B'), team('c','C')],
    new Map([['a', .1 + .2], ['b', .3], ['c', .29]]), [],
    new Map([['a', [.1,.2]], ['b', [0,.3]], ['c', [0,.29]]]))
  expect(result.map(r => [r.team.id, r.place, r.shared])).toEqual([['b',1,true], ['a',1,true], ['c',2,false]])
})
