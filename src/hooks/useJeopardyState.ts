import { useState } from 'react'
import { jeopardyView } from '../lib/jeopardyActions'
import type { GameState } from '../types/quiz'

/** Обновляем доску после подтверждения команды, не дожидаясь опроса.
 *  Отклонённая команда не запускает звук и не гасит плитку на проекторе. */
export function useJeopardyState(polled: GameState, preview = false) {
  const [saved, setSaved] = useState<GameState | null>(null)
  const gameState = preview ? polled : jeopardyView(polled, saved)

  const apply = async (command: (base: GameState) => Promise<GameState>) => {
    if (preview) return
    const result = await command(gameState)
    setSaved(previous => jeopardyView(result, previous))
  }
  return { gameState, apply }
}
