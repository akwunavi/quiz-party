import { useEffect, useMemo, useState } from 'react'
import { useTeams } from '../../hooks/useTeams'
import { listPacks } from '../../lib/packLoader'
import { sortTeamsForLobby } from '../../lib/teamOrder'
import { getRoomId } from '../../lib/room'
import type { Pack, GameState } from '../../types/quiz'

/** Список команд нужен и в самих раундах, например для «Последней темы».
 * Переход на правила и обратно не сбрасывает выбор пакета и составы. */
export function useProjectorLobby(gameState: GameState | null) {
  const [packs, setPacks] = useState<Pack[]>([])
  const [selectedId, setSelectedId] = useState('')
  useEffect(() => { void listPacks().then(setPacks).catch(() => setPacks([])) }, [])

  const teams = useTeams(gameState?.game_id ?? null)

  // Порядок команд в лобби ДОЛЖЕН быть стабильным между опросами — иначе
  // список «прыгает» (см. lib/teamOrder.ts). Сортируем здесь, а не в самом
  // хуке: `useTeams` используется много где ещё, и там нужен именно порядок
  // ответа сервера (например, поиск по id).
  const lobbyTeams = useMemo(() => sortTeamsForLobby(teams), [teams])

  // При смене комнаты с тем же пакетом ссылка должна следовать за комнатой.
  const base = `${location.origin}${location.pathname}#/player?room=${getRoomId() ?? ''}`
  const playerUrl = gameState?.pack_id ? `${base}&pack=${gameState.pack_id}` : base

  // Разбивка игроков по командам, опубликованная из админки.
  const roster = gameState as (GameState & { random_groups?: string[][] }) | null
  const groups = (roster?.random_groups ?? []).filter(g => Array.isArray(g) && g.length > 0)
  // Ключ по содержимому составов: перегенерировали — модалка открылась снова.
  const groupsKey = groups.map(g => g.join(',')).join('|')
  const [groupsOpen, setGroupsOpen] = useState(true)
  useEffect(() => { setGroupsOpen(true) }, [groupsKey])
  return { teams, lobbyTeams, packs, selectedId, setSelectedId, playerUrl, groups, groupsOpen, setGroupsOpen }
}
