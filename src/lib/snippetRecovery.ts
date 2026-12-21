import type { GameState, SnippetReport, SnippetStatus } from '../types/quiz'
import { duelSetStart, duelStartAnswer } from './duel'
import { updateDuel } from './duelActions'
import { updateMaze } from './mazeActions'
import { mazeStartListen, mazeListenDone } from './maze'
import { serverNow } from './serverClock'
import { retryRoundTransition } from './roundTransition'

type Round = 'duel' | 'maze'
type Clip = Pick<SnippetReport, 'startSec' | 'listenSec' | 'until'>

// Проектор мог закрыться или перезагрузиться после успешного старта.
// По истечении запаса ведущему снова доступны действия, без автоперехода.
export function stalledSnippet(report?: SnippetReport) {
  return report?.status === 'playing' && report.until != null && serverNow() > report.until + 8000
}

export function failedSnippet(report?: SnippetReport) {
  return !!report && report.status !== 'pending' && report.status !== 'playing'
}

// Снимок привязан к началу попытки. updateDuel/updateMaze сверяют её номер
// при каждом конфликте. Успешный запуск на другом проекторе важнее отказа.
export function reportSnippet(gs: GameState, round: Round, status: Exclude<SnippetStatus, 'pending'>, clip: Clip) {
  function next(previous?: SnippetReport): SnippetReport | null {
    if (previous?.status === 'playing') {
      // Ошибка чужого отрывка не отменяет подтверждение этого проектора.
      const interrupted = status === 'interrupted' && previous.until === clip.until
      const newStart = status === 'playing' && previous.until !== clip.until
      if (!interrupted && !newStart) return null
    }
    if (previous?.status === 'interrupted' && previous.until === clip.until) return null
    if (failedSnippet(previous) && status !== 'playing') return null
    return { ...clip, attempt: previous?.attempt ?? 0, status }
  }

  return retryRoundTransition(() => round === 'duel'
    ? updateDuel(gs, d => {
      const snippet = next(d.snippet)
      return snippet && (d.stage === 'listen' || d.stage === 'listen2') ? { ...d, snippet } : null
    })
    : updateMaze(gs, d => {
      const snippet = next(d.snippet)
      const current = d.stage === 'pause' ? mazeStartListen(d, clip.startSec, clip.listenSec) : d
      return snippet && current?.stage === 'listen' ? { ...current, snippet } : null
    }, { clip: true }))
}

export async function recoverSnippet(gs: GameState, round: Round, action: 'retry' | 'skip', answerSec: number) {
  const snapshot = gs.melody?.[round]?.snippet
  const deadline = new Date(serverNow() + answerSec * 1000).toISOString()
  const pending: SnippetReport | undefined = snapshot && (failedSnippet(snapshot) || stalledSnippet(snapshot)) && snapshot.status !== 'missing'
    ? { ...snapshot, until: undefined, status: 'pending', attempt: snapshot.attempt + 1 }
    : undefined
  // Даже при прежнем номере попытки нельзя прерывать запуск, который
  // второй проектор успел подтвердить, пока ведущий читал предупреждение.
  const allowed = (current?: SnippetReport) => current?.status === snapshot?.status
    && (current?.status !== 'playing' || (stalledSnippet(current) && current.until === snapshot?.until))
  const result = round === 'duel'
    ? await updateDuel(gs, d => {
      if (!allowed(d.snippet) || (d.stage !== 'listen' && d.stage !== 'listen2')) return null
      if (action === 'retry') return pending ? { ...d, snippet: pending } : null
      const ready = snapshot ? duelSetStart(d, snapshot.startSec) ?? d : d
      return duelStartAnswer(ready, deadline)
    })
    : await updateMaze(gs, d => {
      if (!allowed(d.snippet) || d.stage !== 'listen') return null
      if (action === 'retry') return pending ? { ...d, snippet: pending } : null
      return mazeListenDone(d, deadline)
    })
  if (result.status !== 'written') throw new Error('Попытка изменилась. Проверьте состояние отрывка.')
}
