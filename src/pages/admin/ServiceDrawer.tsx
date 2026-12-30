import { useState } from 'react'
import { useGameState } from '../../hooks/useGameState'
import { type LoadedPack } from '../../lib/packLoader'
import { resetGame } from '../../lib/gameActions'
import { runAction, runHostAction } from '../../lib/actionStatus'
import { navFrom, patchSessionFrom, exactScreen } from '../../lib/navGuard'
import { casEnabled } from '../../lib/sessionBag'
import { usePackOffline } from '../../hooks/usePackOffline'
import { OfflineDownloadPanel } from '../../components/OfflineDownload'
import { parseLocalExport, summarizeLocalImport, summaryText, importLocalGame } from '../../lib/importLocalGame'
import { clearReveal } from '../../lib/revealActions'
import { PackPicker } from './PackPicker'
import { resetQuizCache } from '../../lib/resetQuizCache'

export function ServiceDrawer({ pack, round, gameState, offline }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  offline: ReturnType<typeof usePackOffline>
}) {
  return (
    <>
      <details className="remote-group">
        <summary>Пакет и офлайн</summary>
        <OfflineDownloadPanel pack={pack} offline={offline} />
        <ImportLocalGamePanel />
        {gameState.phase === 'lobby' ? (
          <details className="remote-group">
            <summary>Сменить пакет</summary>
            <PackPicker key={gameState.game_id} current={gameState} />
          </details>
        ) : <div className="adm-dim">Сменить пакет можно в лобби.</div>}
      </details>
      {!casEnabled(gameState) && <div role="alert">Защита от одновременных нажатий отключена. Обратитесь к администратору.</div>}
      <details className="remote-group remote-danger">
        <summary>Сброс игры и кеша</summary>
          {round.mechanic === 'melody' && (
            <button className="adm-link" onClick={() => {
              if (!confirm('Сбросить раунд «Угадай мелодию»: все плитки снова доступны?\n\nСтавки, потраченные топ-ставки и звёздные плитки тоже обнулятся — звёзды разыграются заново.')) return
              const { key, stage, turn } = gameState.melody ?? {}
              runHostAction('сброс плиток мелодии', () => patchSessionFrom({
                ...navFrom(gameState), clearMelody: { key, stage, turn },
              }, {}))
            }}>↻ СБРОСИТЬ ПЛИТКИ МЕЛОДИИ</button>
          )}
          {round.mechanic === 'four_pics' && (
            <button className="adm-link" onClick={() => {
              if (!confirm('Сбросить текущую фазу «3 попыток»: вопрос начнётся заново с фазы 1?')) return
              runHostAction('сброс фазы «3 попыток»', () => clearReveal(gameState))
            }}>↻ СБРОСИТЬ ФАЗУ «3 ПОПЫТКИ»</button>
          )}
          <button className="adm-link danger" onClick={() => {
            if (confirm('НОВАЯ ИГРА: сбросить состояние игры? Ответы останутся в БД.'))
              runHostAction('новая игра', () => resetGame(gameState.game_id, exactScreen(gameState)))
          }}>⟲ НОВАЯ ИГРА (ПОЛНЫЙ СБРОС)</button>
        <ResetServiceWorkerButton />
      </details>
    </>
  )
}

/** Шаг 8 плана офлайн-устойчивости: аварийный выход, если Service Worker
 *  (кеш самого приложения — `public/sw.js`) начал мешать, а не помогать —
 *  например отдаёт что-то устаревшее. Без этой кнопки чинится только через
 *  DevTools на чужом ноутбуке, а ведущий в этот момент стоит с микрофоном.
 *  Снимает регистрацию SW, чистит только кеши приложения и
 *  перезагружает страницу. Игру и ответы команд не трогает — это только
 *  кеш статики в браузере, не данные на сервере. */
function ResetServiceWorkerButton() {
  const [busy, setBusy] = useState(false)
  return (
    <button className="adm-link danger" disabled={busy} onClick={async () => {
      if (!confirm('Сбросить кеш приложения (Service Worker) и перезагрузить страницу?\n\n'
        + 'Игра и ответы команд на сервере не пострадают — это только кеш файлов в браузере.')) return
      setBusy(true)
      try {
        await resetQuizCache()
      } finally {
        location.reload()
      }
    }}>{busy ? 'сбрасываю…' : '⚠ СБРОСИТЬ КЕШ ПРИЛОЖЕНИЯ И ПЕРЕЗАГРУЗИТЬ'}</button>
  )
}

/** Шаг 7 плана офлайн-устойчивости: приём файла экспорта локального
 *  сервера бара (`GET /api/export` на `local-server/server.mjs`, скачанного
 *  ведущим со страницы `/local`) и заливка его в облако — одноразово,
 *  ручным подтверждением, без автомерджа (см. `lib/importLocalGame.ts`). */
function ImportLocalGamePanel() {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setErr(null)
    setBusy(true)
    try {
      const text = await file.text()
      const data = parseLocalExport(text)
      const summary = await summarizeLocalImport(data)
      const ok = confirm(
        `Залить локальную игру «${file.name}» в облако?\n\n${summaryText(summary)}\n\n`
        + 'Заливка одноразовая и необратимая: перезаписанные записи не восстановить.',
      )
      if (!ok) return
      await runAction('заливка локальной игры в облако', () => importLocalGame(data))
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'не удалось разобрать файл')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="adm-box">
      <label className="adm-link" style={{ display: 'block', cursor: busy ? 'wait' : 'pointer' }}>
        ⇧ ЗАЛИТЬ ЛОКАЛЬНУЮ ИГРУ В ОБЛАКО
        <input type="file" accept=".json" disabled={busy}
          style={{ display: 'block', marginTop: 6, fontSize: 12 }}
          onChange={e => void onPick(e)} />
      </label>
      {busy && <div className="adm-dim">разбираю файл…</div>}
      {err && <div className="adm-dim" style={{ color: '#ef4444' }}>{err}</div>}
    </div>
  )
}
