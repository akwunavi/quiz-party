// Подставки для тестов штрафа за ставки (10.85): раунд stakes_unique и строка ответа.
import type { LoadedPack } from '../lib/packLoader'
import type { Answer } from '../types/quiz'

export type R = LoadedPack['rounds'][number]

/** Раунд «Ставки уникальные» с n вопросами режима `none` (автопроверки нет:
 *  вердикт задаёт только is_correct), штраф включён. */
export const mkRound = (n = 6, settings: Record<string, unknown> = {}, extra: Partial<R> = {}): R => ({
  id: 'r', mechanic: 'stakes_unique', off_scoreboard: false, answers_reveal: 'after_round',
  settings: { stakesValues: [0, 1, 2, 3, 4, 5], penalizeMissingStakes: true, ...settings },
  questions: Array.from({ length: n }, (_, i) => ({
    id: `q${i + 1}`, hidden: false, question_text: '?', media: {}, service: {},
    answer: { mode: 'none' },
  })),
  ...extra,
} as unknown as R)

export const mkAns = (o: Partial<Answer>): Answer => ({
  id: Math.random().toString(36), team_id: 't1', game_id: 'g', question_ref: 'q-x', round_number: 0,
  answer_text: '', stake: null, is_correct: null, updated_at: '2026-01-01T00:00:00Z', ...o,
} as Answer)
