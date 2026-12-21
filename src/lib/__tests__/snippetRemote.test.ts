import { afterEach, describe, expect, it, vi } from 'vitest'
import type { GameState, SnippetReport } from '../../types/quiz'
import { newDuel } from '../duel'
import { newMaze } from '../maze'
import { snippetRemote } from '../snippetRemote'

const scope = { game: 'g1', round: 1 }
const teams = ['a', 'b']
const rng = () => 0.4
const clip: SnippetReport = { status: 'playing', attempt: 1, startSec: 2, listenSec: 8, until: 10000 }

function session(snippet?: SnippetReport): GameState {
  return {
    id: 1, game_id: scope.game, pack_id: 'p', phase: 'question', round_number: scope.round,
    question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [], updated_at: 't',
    melody: {
      duel: { ...newDuel(scope, teams, {}, 1, rng), stage: 'listen', snippet },
      maze: { ...newMaze(scope, teams, {}, rng), stage: 'listen', snippet },
    },
  }
}

afterEach(() => { vi.useRealTimers() })

describe.each(['duel', 'maze'] as const)('пульт отрывка %s', round => {
  it('граница запаса 8 секунд одинакова для панели и кнопки', () => {
    vi.useFakeTimers({ now: 18000 })
    const gs = session(clip)
    expect(snippetRemote(gs, round)).toMatchObject({ label: 'Отрывок · 8 с', live: true, status: 'playing' })
    vi.advanceTimersByTime(1)
    expect(snippetRemote(gs, round)).toMatchObject({ label: 'Проверьте звук', live: false, status: 'stalled' })
  })

  it('повторный запуск с тем же номером требует нового подтверждения', () => {
    vi.useFakeTimers({ now: 30000 })
    const gs = session(clip)
    const key = snippetRemote(gs, round).key
    expect(snippetRemote({ ...gs, state_rev: 9 }, round).key).toBe(key)
    expect(snippetRemote(session({ ...clip, until: 11000 }), round).key).not.toBe(key)
    expect(snippetRemote(session({ ...clip, attempt: 2 }), round).key).not.toBe(key)
    expect(snippetRemote({ ...gs, game_id: 'g2' }, round).key).not.toBe(key)
  })

  it('ожидание запуска и отказ различаются, оба без признака воспроизведения', () => {
    expect(snippetRemote(session(), round)).toMatchObject({ label: 'Ждём проектор', live: false })
    expect(snippetRemote(session({ ...clip, status: 'blocked' }), round)).toMatchObject({ label: 'Сбой звука', live: false })
  })
})
