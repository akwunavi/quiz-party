import { describe, it, expect } from 'vitest'
import {
  jeopardyRef, jeopardyRows, jeopardyTile, jpLocate, jpOpen, jpClose, jpShowAnswer, jpReplay, jpOpenTile, jpNextReplay,
} from '../jeopardyRef'
import { computeTotals, computeRoundScores } from '../totals'
import type { LoadedPack } from '../packLoader'
import type { Answer, Team } from '../../types/quiz'

// Ключ ответа на плитку «Своей игры» раньше не содержал номера раунда, и два
// таких раунда в одном паке перетирали ответы друг друга: уникальность в базе
// идёт по паре (team_id, question_ref). Тесты держат две вещи сразу — новый
// ключ разделяет раунды, старый по-прежнему читается.

const tiles = [0.5, 1, 1.5, 2].map((value, i) => ({ value, audio: `${i}.mp3`, correct: 'ответ' }))
const jeopardyRound = (id: string) => ({
  id, mechanic: 'jeopardy', off_scoreboard: false, questions: [],
  settings: { themes: [{ name: 'A', tiles }] },
})
// пак с ДВУМЯ раундами «Своей игры» — та самая ситуация, ради которой всё
const pack = { rounds: [jeopardyRound('r1'), jeopardyRound('r2')] } as unknown as LoadedPack
const team = { id: 't1', name: 'Команда', color: '#fff' } as unknown as Team

const answer = (ref: string, roundNumber: number): Answer =>
  ({ id: ref + roundNumber, team_id: 't1', game_id: 'g', question_ref: ref,
     round_number: roundNumber, answer_text: 'ответ', stake: null, is_correct: true,
     updated_at: '2026-01-01T00:00:00Z' } as Answer)

describe('цена плитки на экранах и в итогах', () => {
  const themes = [
    { name: 'А', tiles: tiles.slice(0, 1) },
    { name: 'Б', tiles: [] },
    { name: 'В', tiles: tiles.slice(1) },
  ]
  const uneven = { rounds: [{ ...jeopardyRound('r'), settings: { themes } }] } as unknown as LoadedPack

  it('после короткой и пустой темы стоимость совпадает с ручным зачётом', () => {
    const at = jpLocate(themes, 2)
    expect(at).toMatchObject({ key: '2-1', tile: { value: 1.5 } })
    const row = answer(jeopardyRef(0, 2), 0)
    expect(computeTotals(uneven, [team], [row]).get(team.id)).toBe(at?.tile.value)
    expect(computeTotals(uneven, [team], [{ ...row, is_correct: null }]).get(team.id)).toBe(0)
  })

  it('вне поля цена недоступна', () => {
    for (const index of [-1, 0.5, 4]) expect(jpLocate(themes, index)).toBeNull()
  })
})

describe('ключ плитки «Своей игры»', () => {
  it('новый ключ содержит раунд и плитку', () => {
    expect(jeopardyRef(1, 3)).toBe('q-t1-3')
    expect(jeopardyTile('q-t1-3', 1)).toBe(3)
  })

  it('ключ чужого раунда не читается как свой', () => {
    expect(jeopardyTile('q-t1-3', 0)).toBeNull()
  })

  it('старый ключ без раунда читается по-прежнему', () => {
    expect(jeopardyTile('q-t3', 0)).toBe(3)
    expect(jeopardyTile('q-t3', 1)).toBe(3)
  })

  it('чужие ключи игнорируются', () => {
    expect(jeopardyTile('q-blitz', 0)).toBeNull()
    expect(jeopardyTile('q-paper-0', 0)).toBeNull()
    expect(jeopardyTile('q-abc', 0)).toBeNull()
  })
})

describe('два раунда «Своей игры» в одном паке', () => {
  it('баллы раундов не смешиваются', () => {
    const answers = [answer(jeopardyRef(0, 3), 0), answer(jeopardyRef(1, 0), 1)]
    expect(computeTotals(pack, [team], answers).get('t1')).toBe(2 + 0.5)
    expect(computeRoundScores(pack, [team], answers).get('t1')).toEqual([2, 0.5])
  })

  it('плитка второго раунда не начисляется в первый', () => {
    const answers = [answer(jeopardyRef(1, 3), 1)]
    expect(computeRoundScores(pack, [team], answers).get('t1')).toEqual([0, 2])
  })

  it('игра, сыгранная на старом ключе, считается как раньше', () => {
    const answers = [answer('q-t3', 0), answer('q-t0', 1)]
    expect(computeTotals(pack, [team], answers).get('t1')).toBe(2 + 0.5)
  })
})

// ── Состояние открытой плитки (8.86) — общее для проектора и пульта ──
describe('«Своя игра»: состояние открытой плитки', () => {
  it('закрытая плитка — null, чем бы она ни была записана', () => {
    expect(jpOpenTile(undefined)).toBeNull()
    expect(jpOpenTile({})).toBeNull()
    expect(jpOpenTile({ jp: {} })).toBeNull()
    expect(jpOpenTile({ jp: { tile: null } })).toBeNull()
  })

  it('нулевая плитка — это плитка, а не «закрыто»', () => {
    expect(jpOpenTile({ jp: { tile: 0 } })).toBe(0)
  })

  it('открытие сбрасывает показ ответа и перезапускает трек', () => {
    const n = jpOpen({ jp: { tile: 2, answer: true, replay: 4 } }, 7)
    expect(n.jp).toEqual({ tile: 7, answer: false, replay: 5 })
  })

  it('открытие не затирает соседние механики в том же поле', () => {
    const n = jpOpen({ played: ['0-0'], race: { stage: 'done' } }, 1)
    expect(n.played).toEqual(['0-0'])
    expect(n.race).toEqual({ stage: 'done' })
  })

  it('закрытие гасит и плитку, и показ ответа', () => {
    const n = jpClose({ jp: { tile: 3, answer: true, replay: 2 } })
    expect(jpOpenTile(n)).toBeNull()
    expect(n.jp?.answer).toBe(false)
  })

  it('«показать ответ» не трогает номер плитки', () => {
    const n = jpShowAnswer({ jp: { tile: 3, answer: false, replay: 1 } })
    expect(n.jp).toEqual({ tile: 3, answer: true, replay: 1 })
  })

  it('«переслушать» каждый раз меняет число — иначе повтор не сработает', () => {
    const a = jpReplay({ jp: { tile: 1, replay: 0 } })
    const b = jpReplay(a)
    expect(a.jp?.replay).toBe(1)
    expect(b.jp?.replay).toBe(2)
    expect(b.jp?.tile).toBe(1)
  })

  // Регрессия 9.36. Открытие меняет счётчик ровно один раз, чтобы
  // очередной опрос не воспринимался как дополнительное «переслушать».
  it('предсказанный jpNextReplay совпадает с тем, что даст jpOpen', () => {
    const before = { jp: { tile: 2, answer: true, replay: 4 } }
    expect(jpNextReplay(before)).toBe(jpOpen(before, 7).jp?.replay)
  })

  it('jpNextReplay для пустого состояния — 1, как и первый jpOpen', () => {
    expect(jpNextReplay(undefined)).toBe(1)
    expect(jpNextReplay({})).toBe(1)
    expect(jpOpen({}, 0).jp?.replay).toBe(1)
  })
})

describe('общий список ответов на плитку', () => {
  it('оценка первой команды не меняет порядок, старый ключ читается только в своём раунде', () => {
    const first = { ...answer('q-t1-0', 1), created_at: '2026-01-01T00:00:01Z', updated_at: '2026-01-01T00:00:08Z' }
    const second = { ...answer('q-t0', 1), updated_at: '2026-01-01T00:00:04Z' }
    const rows = [second, answer('q-t0', 2), first, answer('q-t1-1', 1), { ...first, game_id: 'old' }]
    const game = { game_id: 'g', round_number: 1 }
    expect(jeopardyRows(rows, game, 0)).toEqual([first, second])
    expect(jeopardyRows(rows, game, null)).toEqual([])
    expect(rows[0]).toBe(second)
  })
})
