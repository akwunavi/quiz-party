import { pingTeam } from '../../lib/transport/teamDevice'
import { useEffect, useState } from 'react'
import { forgetQueue } from '../../lib/answerQueue'
import { heartbeat } from '../../lib/gameActions'
import { supabase } from '../../lib/supabase'
import { room } from '../../lib/transport'
import { isLocalMode } from '../../lib/transport/mode'
import type { Team } from '../../types/quiz'

const TEAM_LS = 'qp-team'

/** Полная очистка следов прошлой игры в телефоне.
 *  Удалять одну лишь команду мало: рядом лежат неотправленная очередь
 *  ответов и черновики по каждому раунду (`qp-answers-<игра>-<раунд>`).
 *  Без них на новой игре всплывали старые ответы. */
function forgetPlayerData() {
  forgetQueue()
  try {
    localStorage.removeItem(TEAM_LS)
    for (const k of Object.keys(localStorage)) {
      if (k.startsWith('qp-answers-')) localStorage.removeItem(k)
    }
  } catch { /* приватный режим — не критично */ }
}

export function usePlayerTeam(gameId: string | undefined) {
  const [team, setTeam] = useState<Team | null>(() => {
    try { return JSON.parse(localStorage.getItem(TEAM_LS) ?? 'null') } catch { return null }
  })


  const [disconnected, setDisconnected] = useState<string | null>(null)
  const teamId = team?.id
  // Команда, сохранённая в телефоне, действительна только пока она ЕСТЬ в базе.
  // Раньше при новой игре телефон просто перепривязывал старую команду к новому
  // game_id — поэтому после полной очистки на экране снова всплывало старое
  // название, и помогал только сброс кеша браузера.
  useEffect(() => {
    if (!teamId || gameId === undefined) return
    let alive = true
    let timer: ReturnType<typeof setTimeout> | undefined
    // 10.80 (ревью): «связи нет» ≠ «команды нет». На ошибке запроса ничего не
    // забываем и ПОВТОРЯЕМ проверку с нарастающей паузой, пока не придёт
    // определённый ответ — иначе телефон со старой командой молча доживал бы
    // игру, а его ответы никто не видел.
    const check = async (attempt: number) => {
      let row: { id: string; game_id: string | null } | null = null
      try {
        if (isLocalMode()) {
          // бар без облака: команды лежат на локальном сервере, а не в облаке
          row = (await room.listTeams(gameId)).find(t => t.id === teamId) ?? null
        } else {
          const { data, error } = await supabase.from('teams')
            .select('id, game_id').eq('id', teamId).maybeSingle()
          if (error) throw error
          row = data
        }
      } catch {
        if (alive) timer = setTimeout(() => { void check(attempt + 1) }, Math.min(30000, 2000 * 2 ** attempt))
        return
      }
      if (!alive) return
      if (!row || row.game_id !== gameId) {
        forgetPlayerData()
        setTeam(null)
      } else {
        // У старой записи мог отсутствовать game_id. Восстанавливаем его
        // только после подтверждения команды сервером.
        setTeam(current => current?.id === teamId && current.game_id !== gameId
          ? { ...current, game_id: gameId } : current)
      }
    }
    void check(0)
    return () => { alive = false; if (timer) clearTimeout(timer) }
  }, [teamId, gameId])

  useEffect(() => {
    if (!teamId || !gameId || team?.game_id !== gameId) return
    let alive = true
    const ping = () => {
      const request = isLocalMode() ? heartbeat(teamId) : pingTeam(gameId, teamId)
      void request.catch(error => {
        if (!alive || error?.code !== 'QT403') return
        // Только явный отзыв устройства. Сетевой сбой не сбрасывает игру.
        forgetPlayerData()
        setTeam(null)
        setDisconnected(gameId)
      })
    }
    ping()
    const t = setInterval(ping, 5000)
    return () => { alive = false; clearInterval(t) }
  }, [teamId, gameId, team?.game_id])

  function remember(t: Team) {
    // Сервер уже зарегистрировал команду. При недоступном хранилище
    // оставляем её в текущей вкладке, не повторяем регистрацию.
    try { localStorage.setItem(TEAM_LS, JSON.stringify(t)) } catch { /* приватный режим */ }
    setDisconnected(null)
    setTeam(t)
  }
  return { team, remember, reconnect: disconnected === gameId }
}
