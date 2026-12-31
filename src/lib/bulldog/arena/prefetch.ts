import type { RaceArenaId, RaceSettings, RoundBase } from '../../../types/quiz'
import { raceArenaId } from '../config'

export const NIGHT_STADIUM_FILE = 'night-stadium.webp'
export const ARENA_FILES: Record<RaceArenaId, string[]> = {
  night: [NIGHT_STADIUM_FILE, 'butterfly.webp'],
  winter: ['stands_crowd.webp', 'village_mid.webp', 'village_2.webp', 'spruce_set.webp', 'butterfly.webp'],
}

export const THEATRE_FILES = ['theatre/city.jpg', 'theatre/spectators.png', 'theatre/track.jpg'] as const

type ArenaRound = Pick<RoundBase, 'mechanic' | 'settings'>

/** Статика приложения. Путь берём из каталога, даже для импортированного пакета. */
export function arenaUrls(base: string, rounds: readonly ArenaRound[], theme?: string): string[] {
  const urls = new Set<string>()
  for (const round of rounds) {
    if (round.mechanic !== 'race') continue
    const id = raceArenaId(round.settings as RaceSettings)
    const files = id === 'night' && theme === 'theatre' ? [...THEATRE_FILES, 'butterfly.webp'] : ARENA_FILES[id]
    for (const file of files) urls.add(`${base}arena/${file}`)
  }
  return [...urls]
}

// Прогрев не задерживает игру. Общую бабочку качаем один раз, неудачный файл повторим при смене раунда.
const requested = new Set<string>()
export function prefetchArena(base: string, rounds: readonly ArenaRound[], fetchFn: typeof fetch = fetch, theme?: string): void {
  for (const url of arenaUrls(base, rounds, theme)) {
    if (requested.has(url)) continue
    requested.add(url)
    void fetchFn(url).then(async response => {
      if (!response.ok) requested.delete(url)
      else await response.blob()
    }).catch(() => { requested.delete(url) })
  }
}
export const resetPrefetchForTests = () => requested.clear()
