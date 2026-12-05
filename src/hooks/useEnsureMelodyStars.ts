import { useEffect } from 'react'
import { updateMelody } from '../lib/melodyActions'
import { melodyFree, melodyIdle } from '../lib/melody'
import { ensureStars, starsFor } from '../lib/melodyStars'
import type { GameState, MelodySettings } from '../types/quiz'

/** «Звёздные плитки» (10.88): при входе на доску раунда один раз выбирает случайные звёздные плитки и пишет их в
 *  `melody.stars` (CAS, `ensureStars` идемпотентна: уже выбранное не перетирается). Зовут проектор и пульт — кто
 *  первый, тот и выбрал, второй увидит запись и ничего не напишет. Хук без условных вызовов (React #310) —
 *  отключение через `enabled`. */
export function useEnsureMelodyStars(gameState: GameState, settings: MelodySettings, enabled: boolean) {
  const m = gameState.melody ?? {}
  const have = !!starsFor(m, gameState.round_number, gameState.game_id)
  const want = Number(settings.starCount) > 0
  const idle = melodyIdle(m)
  useEffect(() => {
    if (!enabled || have || !want || !idle) return
    void updateMelody(gameState, cur => !melodyIdle(cur) ? null : ensureStars(cur, {
      round: gameState.round_number, game: gameState.game_id,
      allKeys: melodyFree(settings.themes ?? [], cur.played ?? []),
      count: settings.starCount, mult: settings.starMult,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, have, want, idle, gameState.round_number, gameState.game_id])
}
