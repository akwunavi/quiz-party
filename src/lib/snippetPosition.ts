import type { SnippetReport } from '../types/quiz'

// Сервер уже сдвинул until на длительность паузы. В отчёте оставляем
// исходную точку и полную длину, иначе вторая команда услышит другой фрагмент.
export function snippetPosition(report: SnippetReport | undefined, now: number,
  start: number, seconds: number, tail = seconds) {
  if (report?.status !== 'playing' || report.until == null || !Number.isFinite(report.until)
      || !Number.isFinite(report.startSec) || !(report.listenSec > 0)) {
    return { origin: start, startAt: start, remaining: seconds, keepTail: tail, resumed: false }
  }
  const remaining = Math.max(0, Math.min(report.listenSec, (report.until - now) / 1000))
  const elapsed = report.listenSec - remaining
  return { origin: report.startSec, startAt: report.startSec + elapsed, remaining,
    keepTail: Math.max(0, tail - elapsed), resumed: true }
}
