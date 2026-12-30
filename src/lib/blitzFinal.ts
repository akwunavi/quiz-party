import type { GameState } from '../types/quiz'
import { blitzResults } from './blitz'
import { saveBlitzResults } from './blitzApi'
import { toResults } from './blitzState'
import { exactScreen, navMatches, StaleNavError } from './navGuard'
import { getRoomId } from './room'
import { room } from './transport'

// Раунд и его очки записываются отдельно. Сбой второй операции не должен
// позволить уйти с доски с нулями, в том числе с другого пульта.
export async function confirmBlitzResults(gs: GameState, penalty: number) {
  const { game_id: game, round_number: round } = gs
  const screen = exactScreen(gs)
  const check = async () => {
    const current = await room.readSession(getRoomId())
    if (!current || !navMatches(current, screen)) throw new StaleNavError()
  }
  await check()
  const state = await room.readBlitz(game, round)
  if (!state?.finished || !state.order.length) throw new StaleNavError()
  const expected = blitzResults(toResults(state), penalty)
  const missing = async () => {
    const rows = await room.listAnswers(game, round)
    return expected.filter(r => !rows.some(a => a.team_id === r.teamId &&
      a.game_id === game && a.round_number === round && a.question_ref === 'q-blitz' &&
      a.stake != null && Number(a.stake) === r.score && a.answer_text === `место ${r.place}`))
  }
  const pending = await missing()
  if (pending.length) {
    await check()
    await saveBlitzResults(game, round, pending)
    if ((await missing()).length) throw new Error('Баллы блица не подтверждены. Повторите переход.')
  }
}
