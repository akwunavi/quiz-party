import { useEffect, useRef, useState } from 'react'
import { room } from '../lib/transport'
import { createPollLoop } from '../lib/pollLoop'
import type { Answer } from '../types/quiz'

const BACKOFF_STEPS = [5000, 10000]

/** @param intervalMs Период опроса. По умолчанию 2000 — обычным экранам
 *  этого достаточно. Блиц — исключение: там таймер команды продолжает
 *  тикать, ПОКА проектор не заметил присланный ответ (пауза на проверку
 *  ставится в момент, когда HostScreen увидел новую строку в answers, а
 *  не в момент, когда команда её отправила) — на редком опросе секунды
 *  команды сгорали впустую на ожидание, хотя ждать было нечего. BlitzScreen
 *  передаёт интервал короче. */
export function useAnswers(gameId: string | null, roundNumber?: number, intervalMs = 2000, teamId?: string) {
  return useAnswerSheet(gameId, roundNumber, intervalMs, teamId).rows
}

export function useAnswerSheet(gameId: string | null, roundNumber: number | undefined, intervalMs: number, teamId?: string, race = false) {
  const [sheet, setSheet] = useState<{rows: Answer[]; counts: number[]}>({ rows: [], counts: [] })
  const refreshLoop = useRef<(() => void) | undefined>(undefined)
  const generation = useRef(0)
  const [refreshing, setRefreshing] = useState(false)
  const refresh = () => {
    generation.current++
    setRefreshing(true)
    refreshLoop.current?.()
  }
  useEffect(() => {
    if (!gameId) return
    const loop = createPollLoop(
      async () => {
        // Чтение, начатое до сохранения, не подтверждает новую версию оценки.
        const started = generation.current
        const data = teamId && roundNumber !== undefined
          ? await room.playerSheet(gameId, roundNumber, teamId, race)
          : { rows: await room.listAnswers(gameId, roundNumber), counts: [] }
        return { started, data }
      },
      ({ started, data }) => {
        if (started !== generation.current) return
        setSheet(data)
        setRefreshing(false)
      },
      { intervalMs, backoffStepsMs: BACKOFF_STEPS },
    )
    refreshLoop.current = loop.refresh
    void loop.poll()
    return () => { refreshLoop.current = undefined; loop.stop() }
  }, [gameId, roundNumber, intervalMs, teamId, race])
  return { ...sheet, refresh, refreshing }
}
