import { useEffect, useState } from 'react'
import { room } from '../lib/transport'
import { createPollLoop } from '../lib/pollLoop'
import type { Answer } from '../types/quiz'

const EMPTY = { rows: [] as Answer[], counts: [] as number[], ready: false, readRevision: 0 }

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

export function useAnswerSheet(gameId: string | null, roundNumber: number | undefined, intervalMs: number, teamId?: string, race = false, revision?: () => number) {
  // Пустая ведомость и ещё не завершившееся первое чтение — разные состояния.
  // Эффекты выполняются после рендера. До первого чтения нового раунда
  // нельзя даже на один кадр отдавать строки и ставки предыдущего.
  const scope = JSON.stringify([gameId, roundNumber, teamId, race])
  const [sheet, setSheet] = useState({ ...EMPTY, scope: '' })
  useEffect(() => {
    if (!gameId) return
    const loop = createPollLoop(
      async () => {
        const readRevision = revision?.() ?? 0
        if (teamId && roundNumber !== undefined) {
          return { ...await room.playerSheet(gameId, roundNumber, teamId, race), readRevision }
        }
        return { rows: await room.listAnswers(gameId, roundNumber), counts: [], readRevision }
      },
      data => setSheet({ ...data, ready: true, scope }),
      { intervalMs, backoffStepsMs: BACKOFF_STEPS },
    )
    void loop.poll()
    return () => loop.stop()
  }, [gameId, roundNumber, intervalMs, teamId, race, scope, revision])
  return sheet.scope === scope && gameId ? sheet : EMPTY
}
