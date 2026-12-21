import { useState } from 'react'
import type { SnippetReport, SnippetStatus } from '../../types/quiz'
import { failedSnippet, stalledSnippet } from '../../lib/snippetRecovery'
import './snippet-recovery.css'

const explanation: Record<SnippetStatus, string> = {
  pending: 'Ждём запуска. Если ответа нет, проверьте связь с проектором.',
  interrupted: 'Отрывок прервался. Время на ответ ещё не идёт. Повторите запись или продолжите без музыки.',
  blocked: 'Браузер заблокировал звук. Нажмите на экран проектора, затем повторите отрывок.',
  missing: 'У задания нет аудиофайла. Время на ответ ещё не идёт.',
  failed: 'Не удалось воспроизвести файл. Проверьте подключение и повторите отрывок.',
  timeout: 'Проектор не подтвердил запуск вовремя. Можно повторить отрывок.',
  playing: 'Проектор подтвердил запуск. По окончании отрывка откроется приём ответов.',
}

export function snippetLabel(report?: SnippetReport) {
  if (stalledSnippet(report)) return 'Проверьте звук'
  if (report?.status === 'playing') return 'Отрывок · ' + report.listenSec + ' с'
  return failedSnippet(report) ? 'Сбой звука' : 'Ждём проектор'
}

export function SnippetRecovery({ report, onAction }: {
  report?: SnippetReport
  onAction: (action: 'retry' | 'skip') => void
}) {
  const [confirm, setConfirm] = useState(false)
  const status = stalledSnippet(report) ? 'timeout' : report?.status ?? 'pending'
  if (status === 'playing') return null
  return (
    <div className="snippet-recovery" role="status">
      <span>{confirm ? 'Открыть приём ответов сейчас без отрывка?' : stalledSnippet(report) ? 'Нет подтверждения конца отрывка. Проверьте проектор.' : explanation[status]}</span>
      <div>
        {confirm ? <>
          <button type="button" onClick={() => setConfirm(false)}>Отмена</button>
          <button type="button" onClick={() => { setConfirm(false); onAction('skip') }}>Открыть ответы</button>
        </> : <>
          {status !== 'pending' && status !== 'missing' &&
            <button type="button" onClick={() => onAction('retry')}>Повторить</button>}
          <button type="button" onClick={() => setConfirm(true)}>Без музыки…</button>
        </>}
      </div>
    </div>
  )
}
