import type { GameState, SnippetReport } from '../types/quiz'
import { serverNow } from './serverClock'

// Проектор мог закрыться или перезагрузиться после успешного старта.
// По истечении запаса ведущему снова доступны действия, без автоперехода.
export function stalledSnippet(report?: SnippetReport) {
  return report?.status === 'playing' && report.until != null && serverNow() > report.until + 8000
}

/** Одна оценка времени для панели и кнопки. Другой проектор может подтвердить
 * новый запуск с тем же attempt. Тогда меняется until и прежнее согласие
 * продолжить без музыки больше не относится к текущему отрывку. */
export function snippetRemote(gs: GameState, round: 'duel' | 'maze') {
  const state = gs.melody?.[round]
  const report = state?.snippet
  const status = stalledSnippet(report) ? 'stalled' : report?.status ?? 'pending'
  const track = round === 'duel' ? gs.melody?.duel?.track : gs.melody?.maze?.cur?.track
  const key = JSON.stringify([
    gs.game_id, gs.pack_id, gs.round_number, round, state?.stage, state?.turn, track,
    report?.attempt, report?.status, report?.until, report?.startSec, report?.listenSec,
  ])
  const label = status === 'playing' ? `Отрывок · ${report?.listenSec} с`
    : status === 'stalled' ? 'Проверьте звук'
    : status === 'pending' ? 'Ждём проектор' : 'Сбой звука'
  return { status, key, label, live: status === 'playing' } as const
}
