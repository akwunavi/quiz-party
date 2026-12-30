import type { GameState } from '../types/quiz'
import { blitzResults } from './blitz'
import { saveBlitzResults } from './blitzApi'
import { blitzResultFor } from './blitzRef'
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
  const readResults = async () => {
    const state = await room.readBlitz(game, round)
    if (!state?.finished || !state.order.length) throw new StaleNavError()
    return blitzResults(toResults(state), penalty)
  }
  await check()
  const expected = await readResults()
  // Запись в blitz_state не меняет ревизию сессии. Другой пульт мог
  // изменить итог, пока мы получали ответы или восстанавливали баллы.
  const checkResults = async () => {
    const current = await readResults()
    if (current.length !== expected.length || expected.some(r => {
      const now = current.find(a => a.teamId === r.teamId)
      return !now || now.score !== r.score || now.place !== r.place || now.points !== r.points
    })) throw new StaleNavError()
  }
  const missing = async () => {
    const rows = await room.listAnswers(game, round)
    return expected.filter(r => {
      const row = blitzResultFor(rows, r.teamId, round, game)
      return row?.stake == null || Number(row.stake) !== r.score || row.answer_text !== `место ${r.place}`
    })
  }
  const pending = await missing()
  if (pending.length) {
    await Promise.all([check(), checkResults()])
    await saveBlitzResults(game, round, pending)
    if ((await missing()).length) throw new Error('Баллы блица не подтверждены. Повторите переход.')
  }
  await checkResults()
}
