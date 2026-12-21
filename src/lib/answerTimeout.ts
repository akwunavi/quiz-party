import { serverNow } from './serverClock'
import { room } from './transport'
import type { Answer, GameState } from '../types/quiz'

// Запас для ответа, отправленного в последнюю секунду.
const ANSWER_GRACE_MS = 6000
const RETRY_MS = 2500
const MAX_RETRIES = 20

/** Автопас только после успешной проверки строки текущей команды.
 * Если проектор не видит ответы, пустой кеш не доказывает, что команда
 * промолчала. После исчерпания повторов решение остаётся у ведущего. */
export function scheduleAutoPass(
  game: Pick<GameState, 'game_id' | 'round_number'>,
  deadline: string,
  team: string,
  ref: string,
  pass: (row: Answer | undefined) => Promise<unknown>,
) {
  const end = Date.parse(deadline)
  if (!Number.isFinite(end)) return
  let cancelled = false
  let timer = setTimeout(() => void check(MAX_RETRIES), Math.max(0, end + ANSWER_GRACE_MS - serverNow()))

  function retry(left: number) {
    if (!cancelled && left > 0) timer = setTimeout(() => void check(left - 1), RETRY_MS)
  }

  async function check(left: number) {
    if (cancelled) return
    let rows: Answer[]
    try {
      rows = await room.listAnswers(game.game_id, game.round_number)
    } catch {
      retry(left)
      return
    }
    if (cancelled) return
    const mine = rows.find(a => a.team_id === team && a.question_ref === ref)
    if (mine?.is_correct != null || mine?.answer_text?.trim()) return
    try {
      await pass(mine)
    } catch (e) {
      if (e instanceof Error && /устарела|перешёл/.test(e.message)) return
      retry(left)
    }
  }

  return () => {
    cancelled = true
    clearTimeout(timer)
  }
}
