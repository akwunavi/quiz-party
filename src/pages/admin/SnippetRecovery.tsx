import { useRef, useState, type RefObject } from 'react'
import type { GameState, SnippetStatus } from '../../types/quiz'
import { recoverSnippet } from '../../lib/snippetRecovery'
import { snippetRemote } from '../../lib/snippetRemote'
import './snippet-recovery.css'

type PanelStatus = Exclude<SnippetStatus, 'playing'> | 'stalled'
const explanation: Record<PanelStatus, string> = {
  pending: 'Ждём запуска. Если ответа нет, проверьте связь с проектором.',
  interrupted: 'Отрывок прервался. Время на ответ ещё не идёт. Повторите запись или продолжите без музыки.',
  blocked: 'Браузер заблокировал звук. Нажмите на экран проектора, затем повторите отрывок.',
  missing: 'У задания нет аудиофайла. Время на ответ ещё не идёт.',
  failed: 'Не удалось воспроизвести файл. Проверьте подключение и повторите отрывок.',
  timeout: 'Проектор не подтвердил запуск вовремя. Можно повторить отрывок.',
  stalled: 'Нет подтверждения конца отрывка. Проверьте проектор.',
}

interface Options {
  gameState: GameState
  round: 'duel' | 'maze'
  answerSec: number
  go: (label: string, action: () => Promise<void>) => void
  showHint: (text: string) => void
}

export function useSnippetControls({ gameState, round, answerSec, go, showHint }: Options) {
  const panelRef = useRef<HTMLDivElement>(null)
  const { status, key, live, label } = snippetRemote(gameState, round)
  const panel = status === 'playing' ? null : (
    <SnippetRecovery key={key} panelRef={panelRef} status={status}
      onAction={action => go(action === 'retry' ? 'Повтор отрывка' : 'Приём ответов',
        () => recoverSnippet(gameState, round, action, answerSec))}
    />
  )
  const onMain = () => {
    if (status === 'playing') showHint('Проектор подтвердил запуск. После отрывка откроется приём ответов.')
    else if (status === 'pending') showHint('Время на ответ ещё не идёт. Проверьте звук в панели раунда.')
    else panelRef.current?.scrollIntoView({ block: 'center' })
  }
  return { label, live, panel, onMain }
}

function SnippetRecovery({ status, panelRef, onAction }: {
  status: PanelStatus
  panelRef: RefObject<HTMLDivElement>
  onAction: (action: 'retry' | 'skip') => void
}) {
  const [confirm, setConfirm] = useState(false)
  return (
    <div ref={panelRef} className="snippet-recovery" role="status">
      <span>{confirm ? 'Открыть приём ответов сейчас без отрывка?' : explanation[status]}</span>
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
