import { useEffect, useRef, useState } from 'react'
import { loadPack, type LoadedPack } from '../../lib/packLoader'
import type { Note, Progress } from '../../lib/rehearsal/game'
import { displayRoundNumber } from '../../lib/roundMeta'
import { EdIcon } from './EdUi'
import './rehearsal.css'

export const checkSignature = (pack: LoadedPack) => JSON.stringify([pack.id, pack.name, pack.theme, pack.settings, pack.rounds])

export interface Report {
  signature: string
  notes: Note[]
  screens: number
  files: number
  questions: number
}

type Props = {
  source: LoadedPack; signature: string; disabled: boolean
  report: Report | null; save: (report: Report | null) => void
  onBusy: (busy: boolean) => void; open: (note: Note) => void
  reload: () => void
}

export function Rehearsal({ source, signature, disabled, report, save, onBusy, open, reload }: Props) {
  const running = useRef<AbortController | null>(null)
  const [progress, setProgress] = useState<Progress>()
  const [error, setError] = useState('')
  useEffect(() => {
    setProgress(undefined)
    return () => {
      running.current?.abort()
      running.current = null
      onBusy(false)
    }
  }, [onBusy, signature])

  function stop() {
    running.current?.abort()
    running.current = null
    setProgress(undefined)
    onBusy(false)
  }

  async function start() {
    if (disabled || running.current) return
    const controller = new AbortController()
    running.current = controller
    const { signal } = controller
    const update = (p: Progress) => { if (!signal.aborted) setProgress(p) }
    onBusy(true)
    setError('')
    save(null)
    update({ phase: 'Читаем пакет', done: 0, total: 0 })
    try {
      // Проверка не переводит пакет в «Готов», не записывает команды или баллы.
      const [current, game, media, scenes, layout] = await Promise.all([
        loadPack(source.id, true, true), import('../../lib/rehearsal/game'),
        import('../../lib/rehearsal/media'), import('../../lib/rehearsal/scenes'), import('./rehearsalScreens'),
      ])
      if (signal.aborted) return
      const matches = (p: LoadedPack) => p.status !== 'bank' && checkSignature(p) === signature
      if (!matches(current)) { setError('Пакет изменился. Запустите проверку заново.'); reload(); return }
      const pack = game.visiblePack(current)
      const notes = [...game.inspectGame(pack), ...scenes.manualNotes(pack)]
      const files = media.mediaList(pack)
      notes.push(...await media.inspectMedia(files, signal, update))
      if (signal.aborted) return
      const screens = await layout.inspectScreens(pack, signal, update)
      if (signal.aborted) return
      notes.push(...screens.notes)
      update({ phase: 'Сверяем изменения', done: 0, total: 0 })
      const latest = await loadPack(source.id, true, true)
      if (signal.aborted) return
      if (!matches(latest)) { setError('За время проверки пакет изменился. Запустите её заново.'); reload(); return }
      const questions = pack.rounds.reduce((n, r) => n + r.questions.length, 0)
      save({ signature, notes, files: files.length, screens: screens.done, questions })
    } catch {
      if (!signal.aborted) setError('Проверку не удалось завершить. Обновите пакет и повторите.')
    } finally { if (running.current === controller) stop() }
  }

  const result = report?.signature === signature ? report : null
  const issues = result?.notes.filter(n => !n.readability && !n.uncertain) ?? []
  const missed = result?.notes.filter(n => n.uncertain) ?? []
  const small = result?.notes.filter(n => n.readability) ?? []
  const attention = issues.length + missed.length
  const links = (items: Note[]) => (
    <ul className="ed-prob-list">
      {items.map((note, i) => <li key={i}>
        <button type="button" className="ed-prob" onClick={() => open(note)}>
          <EdIcon name="warn" size={16} />
          <span className="ed-prob-t"><b>{note.roundIdx < 0 ? 'Пакет' : 'Раунд ' + displayRoundNumber(source, note.roundIdx)}
          {note.questionIdx != null && ' · вопрос ' + (note.questionIdx + 1)}</b> {note.text}</span>
          <EdIcon name="right" size={16} />
        </button>
      </li>)}
    </ul>
  )
  return <section className="ed-card ed-rehearsal" aria-label="Перед игрой">
    <div className="ed-run-bar">
      {progress
        ? <button className="ed-btn" type="button" onClick={stop}>Остановить</button>
        : <button className="ed-btn" type="button" disabled={disabled} onClick={() => void start()}>
            <EdIcon name="check" />Проверить игру</button>}
      <span className="ed-hintline" role="status">{progress
        ? progress.phase + (progress.total ? ' · ' + progress.done + ' / ' + progress.total : '…')
        : result ? (attention ? 'Проверьте · ' + attention : small.length ? 'Проверьте размер текста' : 'Проверка пройдена')
          : 'Проверит экраны, медиа и баллы без запуска игры'}</span>
    </div>
    {progress && progress.total > 0 && <progress aria-label={progress.phase} value={progress.done} max={progress.total} />}
    {error && <div role="alert">{error}</div>}
    {result && <div className="ed-run-report">
      <div className="ed-hintline">Раундов {source.rounds.length} · вопросов {result.questions} · файлов {result.files} · экранов {result.screens}</div>
      <details>
        <summary>Что проверено</summary>
        <p>Проверяем настройки и переходы после раундов. Сверяем общий счёт пяти тестовых команд с разбивкой по раундам.</p>
        <p>Изображения открываем, у звука и видео проверяем начало без воспроизведения. Экраны измеряем в 720p и 1080p на этом устройстве. Для досок берём примеры из предпросмотра. Скрытые вопросы пропускаем.</p>
        <p>Перед игрой проверьте звук в зале и плавность анимации на проекторе.</p>
      </details>
      {issues.length > 0 && <div><h4>Обратите внимание · {issues.length}</h4>{links(issues)}</div>}
      {missed.length > 0 && <div><h4>Не удалось проверить · {missed.length}</h4>{links(missed)}</div>}
      {small.length > 0 && <details className="ed-readability">
        <summary>Мелкий текст · {small.length}</summary>
        <p>Проверьте, видны ли эти надписи с последних мест. В список могут попасть и подписи самой темы.</p>
        {links(small)}
      </details>}
    </div>}
  </section>
}
