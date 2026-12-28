// ═══ «3 попытки»: запись состояния ═══
// Чистые переходы — в lib/reveal.ts; здесь только запись, общая для
// проектора и пульта ведущего (тот же приём, что у мелодии — melodyActions.ts).
//
// КРИТИЧНО: пишем ВЕСЬ мешок `melody`, никогда только `{ rv }` — в облачном
// транспорте нет merge на уровне jsonb-ключей (только в local-server/server.mjs),
// запись одного rv стёрла бы played/jp/race, если бы они были в том же
// объекте (см. CLAUDE.md/HANDOFF.md про мешок механик).
import { updateMelodyBag } from './sessionBag'
import type { GameState, RevealState } from '../types/quiz'

function samePhase(a?: RevealState, b?: RevealState) {
  return a?.qid === b?.qid && a?.phase === b?.phase && a?.startedAt === b?.startedAt
    && a?.phaseSec === b?.phaseSec && a?.short === b?.short
}

function sameQuestion(a: GameState, b: GameState) {
  return a.phase === b.phase && a.round_number === b.round_number && a.question_index === b.question_index
}

// Проверяем исходную фазу и после конфликта записи. Второй экран не должен
// перезапускать таймер или возвращать уже пройденную подсказку.
export async function saveReveal(base: GameState, next: RevealState) {
  const result = await updateMelodyBag(null, cur =>
    !samePhase(cur.rv, base.melody?.rv) || samePhase(cur.rv, next) ? null : { ...cur, rv: next },
  3, current => current.game_id === base.game_id && current.pack_id === base.pack_id
    && current.phase === 'question' && sameQuestion(current, base) && !current.paused_at
    && current.pause_ms === base.pause_ms && current.timer_started_at === base.timer_started_at)
  if (result.status === 'conflict') throw new Error('Фаза не сохранена')
}

export async function clearReveal(base: GameState, onExit = false) {
  await updateMelodyBag(null, cur => !cur.rv || !samePhase(cur.rv, base.melody?.rv)
    ? null : { ...cur, rv: undefined },
  3, current => current.game_id === base.game_id && current.pack_id === base.pack_id
    && !current.paused_at && current.pause_ms === base.pause_ms
    && (onExit ? !sameQuestion(current, base) : sameQuestion(current, base)))
}
