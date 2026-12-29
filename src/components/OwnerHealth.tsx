import { useEffect, useState } from 'react'
import { inspectHealth, warnings, type Health, type Report } from '../lib/ownerHealth'
import { isLocalMode } from '../lib/transport/mode'
import './ownerHealth.css'

const when = (seconds: number | null) => seconds === null ? 'Нет данных' :
  new Date(seconds * 1000).toLocaleString('ru-RU', {
    day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit',
  })

function BackupRows({ report: r }: { report: Report }) {
  const local = r.backup === 'disabled' ? 'Выключено' : r.backup === 'failed' ? 'Ошибка' :
    r.check && r.media && r.check >= r.media && r.backup === 'ok' ? when(r.check) : 'Не подтверждена'
  const remote = r.remote === 'disabled' ? 'Выключена' : r.remote === 'failed' ? 'Ошибка' :
    r.remote === 'ok' ? when(r.replica) : 'Нет данных'
  return <>
    <dt>Копия БД</dt><dd>{when(r.dump)}</dd>
    <dt>БД и медиа</dt><dd>{when(r.media)}</dd>
    <dt>Проверка копии</dt><dd>{local}</dd>
    <dt>Внешняя копия</dt><dd>{remote}</dd>
    <dt>Свободно на диске</dt><dd>{r.disk === null ? 'Нет данных' : r.disk + '%'}</dd>
    <dt>Миграция БД</dt><dd>{r.migration || 'Нет данных'}</dd>
  </>
}

export function OwnerHealth({ ownerId }: { ownerId: string }) {
  return isLocalMode() ? null : <Panel key={ownerId} ownerId={ownerId} />
}

function Panel({ ownerId }: { ownerId: string }) {
  const [result, setResult] = useState<Health | null>(null)
  const [refresh, setRefresh] = useState(0)
  const [busy, setBusy] = useState(true)
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    let stop = () => {}
    function check() {
      stop()
      if (document.hidden) {
        setResult(null)
        setBusy(true)
        return
      }
      const ctrl = new AbortController()
      setBusy(true)
      const timer = window.setTimeout(() => {
        ctrl.abort()
        setResult({ kind: 'unavailable' })
        setBusy(false)
      }, 8000)
      stop = () => { ctrl.abort(); window.clearTimeout(timer) }
      void inspectHealth(ownerId, ctrl.signal).then(status => {
        if (ctrl.signal.aborted) return
        window.clearTimeout(timer)
        setResult(status)
        setBusy(false)
      })
    }
    check()
    const poll = window.setInterval(check, 5 * 60 * 1000)
    document.addEventListener('visibilitychange', check)
    return () => {
      stop()
      window.clearInterval(poll)
      document.removeEventListener('visibilitychange', check)
    }
  }, [ownerId, refresh])

  if (result?.kind === 'forbidden') return null
  const owner = result?.kind === 'owner' ? result : null
  const report = owner?.report
  const issues = report ? warnings(report) : []
  if (owner && !owner.storage) issues.push('Медиатека не отвечает')
  return (
    <section className="qp-health">
      <button type="button" className="qp-health-open" aria-expanded={expanded}
        onClick={() => setExpanded(prev => !prev)}>
        <span>Состояние системы</span>
        <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      {issues.length > 0 && <div role="alert" className="qp-health-alert">{issues.join(' · ')}</div>}
      {expanded && <div className="qp-health-body">
        {owner ? <>
          <dl>
            <dt>База данных</dt><dd>Доступна</dd>
            <dt>Список медиа</dt><dd>{owner.storage ? 'Доступен' : 'Нет связи'}</dd>
            {report && <BackupRows report={report} />}
          </dl>
          {report ? <p>Отчёт сервера от {when(report.at)}. Время на этом устройстве.</p> :
            <p>Нет данных о копиях, диске и миграциях. Серверный отчёт недоступен.</p>}
        </> : !busy && <p role="status">Не удалось проверить доступ. Попробуйте ещё раз.</p>}
        <div className="qp-health-footer">
          <span role="status">{busy ? 'Проверяем…' : owner ?
            'Связь проверена в ' + new Date(owner.checked).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : ''}</span>
          <button type="button" disabled={busy} onClick={() => setRefresh(x => x + 1)}>Обновить</button>
        </div>
      </div>}
    </section>
  )
}
