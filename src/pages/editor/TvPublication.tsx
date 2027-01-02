import { useCallback, useEffect, useRef, useState } from 'react'
import type { LoadedPack } from '../../lib/packLoader'
import { TelevisionArchive } from './TelevisionArchive'
import { isLocalMode } from '../../lib/transport/mode'
import { tvCatalog, validCode, validRevision, type TvDevice, type TvVersion } from '../../lib/tvCatalog'
import {
  assertCurrentPack, downloadEdition, prepareTvEdition, rememberRevision,
  requiresClassic, suggestedRevision, type TvEdition,
} from '../../lib/tvPublication'

// Локальная сборка .qptv доступна без сервиса каталога.
const catalogEnabled = import.meta.env.VITE_TV_CATALOG === 'true'

interface Props { pack: LoadedPack; ownerId: string }
type Action = (signal: AbortSignal) => Promise<void>
const message = (e: unknown) => e instanceof Error ? e.message : 'Не удалось получить пакет. Обновите страницу.'
const size = (n: number) => n < 1024 ? n + ' Б' : n < 1048576
  ? Math.ceil(n / 1024) + ' КиБ' : (n / 1048576).toFixed(1) + ' МиБ'
const date = (ms: number) => new Date(ms).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })

export function TvPublication(props: Props) {
  const [open, setOpen] = useState(false)
  if (isLocalMode()) return null
  return <div className="ed-expo wide" style={{ overflowWrap: 'anywhere' }}>
    <button type="button" className="ed-btn" aria-expanded={open} onClick={() => setOpen(v => !v)}>
      {open ? 'Свернуть' : 'Пакет для ТВ'}
    </button>
    {open && <TvPanel {...props} />}
  </div>
}

function TvPanel({ pack, ownerId }: Props) {
  const task = useRef<AbortController | null>(null)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [code, setCode] = useState('')
  const [devices, setDevices] = useState<TvDevice[]>([])
  const [history, setHistory] = useState<TvVersion[]>([])
  const [current, setCurrent] = useState<number | null>(null)
  const [revision, setRevision] = useState(() => String(suggestedRevision(ownerId, pack.id, 0)))
  const [asClassic, setClassic] = useState(false)
  const [slim, setSlim] = useState(false)
  const [edition, setEdition] = useState<TvEdition | null>(null)
  const needsClassic = requiresClassic(pack)
  const number = Number(revision)
  const canBuild = !busy && validRevision(number) && (!needsClassic || asClassic)

  const run = useCallback(async (label: string, action: Action) => {
    if (task.current) return
    const controller = new AbortController()
    task.current = controller
    setBusy(label)
    setError('')
    setNotice('')
    try { await action(controller.signal) }
    catch (e) { if (!controller.signal.aborted) setError(message(e)) }
    finally {
      if (task.current === controller) {
        task.current = null
        setBusy('')
      }
    }
  }, [])

  const refresh = useCallback((signal: AbortSignal) => {
    setCurrent(null)
    setHistory([])
    setDevices([])
    const api = tvCatalog(ownerId, signal)
    return Promise.allSettled([api.latest(pack.id), api.devices()]).then(([catalog, linked]) => {
      if (signal.aborted) return
      if (linked.status === 'fulfilled') setDevices(linked.value)
      if (catalog.status === 'rejected') throw catalog.reason
      setCurrent(catalog.value)
      setRevision(String(suggestedRevision(ownerId, pack.id, catalog.value)))
      if (linked.status === 'rejected') setError('Не удалось получить список ТВ.')
    })
  }, [ownerId, pack.id])

  useEffect(() => {
    setEdition(null)
    setClassic(false)
    setSlim(false)
    setBusy('')
    setError('')
    setNotice('')
    if (catalogEnabled) void run('Проверяю каталог…', refresh)
    return () => {
      task.current?.abort()
      task.current = null
    }
  }, [pack, refresh, run])

  function build() {
    if (!canBuild) return
    void run('Подготовка…', async signal => {
      setEdition(null)
      const result = await prepareTvEdition(pack, number, asClassic, signal, n => setBusy('Проверяю файл ' + n + '…'), slim)
      if (!signal.aborted) setEdition(result)
    })
  }

  function acknowledge(version: number) {
    rememberRevision(ownerId, pack.id, version)
    setRevision(String(suggestedRevision(ownerId, pack.id, version)))
    setCurrent(version)
    setEdition(null)
    setHistory([])
    setNotice('В каталоге доступна редакция ' + version + '.')
  }

  function publish() {
    if (!edition || current === null) return
    const { title, revision: value } = edition.manifest
    void run('Проверяю файлы…', async signal => {
      const checkPack = () => assertCurrentPack(pack, signal)
      await checkPack()
      try {
        const published = await tvCatalog(ownerId, signal).publish(edition, current,
          (files, bytes) => !signal.aborted && window.confirm('Опубликовать «' + title + '», редакция ' + value +
            ', для подключённых ТВ?\n' + (pack.is_private ? 'Приватный пакет станет доступен на этих устройствах.\n' : '') +
            'Новых файлов — ' + files + ' (' + size(bytes) + ').'),
          (sent, total) => setBusy(sent === total ? 'Проверяю редакцию…' : 'Загружено ' + sent + ' из ' + total),
          checkPack)
        if (!signal.aborted && published) acknowledge(value)
      } catch (e) {
        if (!signal.aborted) setCurrent(null)
        throw e
      }
    })
  }

  function restore(item: TvVersion) {
    if (current === null || !window.confirm('Вернуть «' + item.title + '», редакция ' + item.revision +
      ', в каталог ТВ под новым номером? Веб-пакет останется прежним.')) return
    void run('Возвращаю редакцию…', async signal => {
      setCurrent(null)
      const restored = await tvCatalog(ownerId, signal).rollback(pack.id, item.revision, current)
      if (!signal.aborted) acknowledge(restored)
    })
  }

  function link(device?: TvDevice) {
    if (device && !window.confirm('Отключить ТВ …' + device.id.slice(-8) + ' от каталога?')) return
    void run('Проверяю ТВ…', async signal => {
      const api = tvCatalog(ownerId, signal)
      if (device) await api.revoke(device.id)
      else await api.activate(code)
      if (signal.aborted) return
      setNotice(device ? 'Доступ к каталогу отключён.' : 'ТВ подключён к каталогу.')
      setCode('')
      setDevices([])
      const updated = await api.devices()
      if (!signal.aborted) setDevices(updated)
    })
  }

  return <>
    <div className="ed-tool-note">
      {catalogEnabled && (current === null ? 'Каталог не проверен.' : current ? 'В каталоге редакция ' + current + '.' : 'В каталоге этого пакета ещё нет.') + ' '}
      Файл .qptv содержит ответы. Передавайте его только ведущему.
    </div>
    {pack.settings?.play_mode === 'paper'
      ? <div className="ed-tool-note">Для ТВ нужен режим игры с телефонами.</div>
      : <>
        {needsClassic && <label className="ed-tool-note">
          <input type="checkbox" checked={asClassic} disabled={!!busy}
            onChange={e => { setClassic(e.target.checked); setEdition(null) }} />
          Использовать «Классику» только для ТВ. Текущее оформление пока недоступно.
        </label>}
        <label className="ed-tool-note">
          <input type="checkbox" checked={slim} disabled={!!busy}
            onChange={e => { setSlim(e.target.checked); setEdition(null) }} />
          Сжать фото для ТВ до Full HD. Оригиналы останутся в пакете.
        </label>
        <label className="ed-fld">Новая редакция
          <input type="number" inputMode="numeric" min="1" max="1000000" step="1" value={revision} disabled={!!busy}
            onChange={e => { setRevision(e.target.value); setEdition(null) }} />
        </label>
        {!validRevision(number) && <div className="ed-tool-note err">Введите номер от 1 до 1 000 000.</div>}
        <button type="button" className="ed-btn" disabled={!canBuild} onClick={build}>Подготовить пакет</button>
        {edition && <>
          <div className="ed-tool-note">
            {edition.manifest.title} · №{edition.manifest.revision} · {edition.manifest.game.rounds.length} раундов
            {' · '}{edition.manifest.files.length} файлов · {size(edition.file.size)}
            {slim && (edition.saved ? ' · сэкономлено ' + size(edition.saved) : ' · фото оставлены без изменений')}
          </div>
          {edition.warnings.map((w, index) => <div key={index} className="ed-tool-note err">{w}</div>)}
          <button type="button" className="ed-btn" disabled={!!busy}
            onClick={() => {
              downloadEdition(ownerId, edition)
              if (!catalogEnabled) {
                setRevision(String(suggestedRevision(ownerId, pack.id, edition.manifest.revision)))
                setEdition(null)
              }
            }}>Скачать .qptv</button>
          {catalogEnabled && current !== null && (number <= current
            ? <div className="ed-tool-note">Для публикации нужен номер больше {current}.</div>
            : <button type="button" className="ed-btn pri" disabled={!!busy} onClick={publish}>Опубликовать на ТВ</button>)}
        </>}
      </>}
    {catalogEnabled && current !== null && current > 1 && <>
      <button type="button" className="ed-btn" disabled={!!busy} onClick={() => void run('Получаю историю…', async signal => {
        const versions = await tvCatalog(ownerId, signal).history(pack.id)
        if (signal.aborted) return
        const past = versions.filter(v => v.revision < current)
        setHistory(past)
        if (!past.length) setNotice('Прежних редакций в каталоге нет.')
      })}>История редакций</button>
      {history.map(v => <button key={v.revision} type="button" className="ed-btn" title={v.title}
        disabled={!!busy} onClick={() => restore(v)}>Вернуть №{v.revision} · {size(v.bytes)}</button>)}
    </>}
    {catalogEnabled && <>
      <label className="ed-fld">Код с пульта ведущего
        <input type="text" autoCapitalize="characters" autoComplete="off" spellCheck={false} value={code}
          disabled={!!busy} onChange={e => setCode(e.target.value.toUpperCase().replace(/[\s-]/g, ''))} />
      </label>
      {code && !validCode(code) && <div className="ed-tool-note">Нужны 8 латинских букв или цифр без I, O, 0 и 1.</div>}
      <button type="button" className="ed-btn" disabled={!!busy || !validCode(code)} onClick={() => link()}>Подключить ТВ</button>
      {devices.map(d => <div key={d.id} className="ed-expo">
        <div className="ed-tool-note">ТВ …{d.id.slice(-8)} · с {date(d.linked)} до {date(d.expires)}</div>
        <button type="button" className="ed-btn" disabled={!!busy} onClick={() => link(d)}>Отключить ТВ</button>
      </div>)}
      <button type="button" className="ed-btn" disabled={!!busy} onClick={() => {
        setEdition(null)
        void run('Обновляю…', refresh)
      }}>Обновить список</button>
    </>}
    {(busy || notice) && <div className="ed-tool-note" role="status">{busy || notice}</div>}
    {error && <div className="ed-tool-note err" role="alert">{error}</div>}
    {catalogEnabled && <TelevisionArchive ownerId={ownerId} />}
  </>
}
