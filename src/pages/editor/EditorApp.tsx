import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useEditorUser, signIn, signOut, type EditorUser } from '../../lib/auth'
import { Hint, useHint } from '../../components/Hint'
import { OwnerHealth } from '../../components/OwnerHealth'
import { canEditPack, isLiveNow, whyReadOnly } from '../../lib/packRights'
import { bankOrder, bankName, canCreateRubric } from '../../lib/editorBank'
import { loadPack, type LoadedPack } from '../../lib/packLoader'
import { estimateRoundMinutes } from '../../lib/duration'
import {
  createPack, renamePack, setPackStatus, setPackTheme, setPackSettings, duplicatePack,
  createRound,
  getOrCreateBank, listPacksForEditor, type PackListItem, exportPackJson, exportPackCsv, fetchPackGameData, fetchReport, listPackPlays,
} from '../../lib/editorApi'
import { MediaSlot } from './QuestionForm'
import { RoundTiles } from './RoundTiles'
import { QuestionReport } from './QuestionReport'
import { TvPublication } from './TvPublication'
import { ratingsByQuestion } from '../../lib/ratings'
import { packMediaSize, findOrphans, deleteOrphans, mediaLinks, findMissing, type Orphan } from '../../lib/mediaUpload'
import { supabase, signupClient } from '../../lib/supabase'
import { validatePack, type Problem } from '../../lib/validate'
import { RoundScreen } from './RoundScreen'
import type { MechanicKey, PackPlay } from '../../types/quiz'
import { InfoSlidesModal } from './InfoSlidesModal'
import { EdIcon, EdToolbar, EdTipLayer, InfoPop, Seg, ToolBtn, Chip, IconBtn, Field, Group } from './EdUi'


/** Уборка осиротевших файлов.
 *  Удаление вопроса стирает строку в базе, но файл в хранилище остаётся —
 *  Supabase не отслеживает ссылки. Эта кнопка находит такие файлы и удаляет. */
function MediaCleanup({ pack, onDone, owner }: { pack: LoadedPack; onDone: () => void; owner: boolean }) {
  const [found, setFound] = useState<Orphan[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const [missing, setMissing] = useState<string[] | null>(null)

  const scan = async () => {
    setBusy(true); setErr('')
    try {
      if (owner) setFound(await findOrphans(pack))
      // заодно проверяем обратное: ссылки, для которых файла УЖЕ НЕТ.
      // Это и есть «звук пропал»: путь в базе остался, файла нет.
      setMissing(await findMissing(pack))
    }
    catch (e) { setErr(e instanceof Error ? e.message : 'не удалось проверить') }
    finally { setBusy(false) }
  }
  const wipe = async () => {
    if (!found?.length) return
    const mb = (found.reduce((n, o) => n + o.size, 0) / 1048576).toFixed(1)
    if (!confirm(`Удалить ${found.length} файл(ов) на ${mb} МБ?\n\n`
      + 'Проверены ссылки во всех пакетах и банке вопросов. '
      + 'Действие необратимо.')) return
    setBusy(true)
    try { await deleteOrphans(found); setFound([]); onDone() }
    catch (e) { setFound(null); setErr(e instanceof Error ? e.message : 'не удалось удалить') }
    finally { setBusy(false) }
  }

  return (
    <>
      {found === null
        ? <ToolBtn icon="broom" onClick={() => void scan()} disabled={busy}>{busy ? 'Ищу…' : owner ? 'Проверить мусор' : 'Проверить файлы'}</ToolBtn>
        : found.length === 0
          ? <span className="ed-tool-ok"><EdIcon name="check" size={18} />Мусора нет</span>
          : <ToolBtn icon="trash" tone="danger" onClick={() => void wipe()} disabled={busy}>
              Удалить {found.length} лишних · {(found.reduce((n, o) => n + o.size, 0) / 1048576).toFixed(1)} МБ
            </ToolBtn>}
      {missing && missing.length > 0 && (
        <ToolBtn icon="warn" tone="warn"
          onClick={() => alert('НЕТ В ХРАНИЛИЩЕ (' + missing.length + '):\n\n'
            + missing.map(m => m.split('/').pop()).join('\n')
            + '\n\nЭти файлы надо загрузить заново в соответствующие вопросы и плитки.')}>
          Файлов нет в хранилище: {missing.length}
        </ToolBtn>
      )}
      {missing && missing.length === 0 && (!owner || found !== null) &&
        <span className="ed-tool-ok"><EdIcon name="check" size={18} />Все файлы на месте</span>}
      {err && <span className="ed-tool-note err">{err}</span>}
    </>
  )
}


/** Короткая дата отыгрыша для подписи в селекторе/имени файла: «08.09.2026». */
const playLabel = (iso: string) => {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso.slice(0, 10) : d.toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })
}

/** Выгрузка пакета: JSON со всеми вопросами + список медиа со ссылками +
 *  CSV-таблица с ответами. Нужна как страховка перед удалением медиа или
 *  раунда: место в хранилище кончается незаметно, а вопросы должны
 *  пережить чистку.
 *  Если пакет доигрывали больше одного раза (pack_plays, миграция 0013) —
 *  можно выбрать конкретный вечер или взять статистику по всем сразу;
 *  при одном отыгрыше (или их отсутствии) селектор не показываем — нечего
 *  выбирать. */
function PackExport({ pack, children }: { pack: LoadedPack; children?: React.ReactNode }) {
  const [busy, setBusy] = useState(false)
  const [plays, setPlays] = useState<PackPlay[]>([])
  const [gameSel, setGameSel] = useState('all')
  const [report, setReport] = useState<Awaited<ReturnType<typeof fetchReport>>>()
  const [reading, setReading] = useState(false)
  const [error, setError] = useState('')
  const toggleReport = async () => {
    if (report) { setReport(undefined); return }
    setReading(true)
    setError('')
    try {
      setReport(await fetchReport(pack, gameSel === 'all' ? undefined : gameSel))
    } catch { setError('Не удалось загрузить статистику. Попробуйте ещё раз.') }
    finally { setReading(false) }
  }

  useEffect(() => {
    let cancelled = false
    listPackPlays(pack.id).then(p => { if (!cancelled) setPlays(p) }).catch(() => {})
    return () => { cancelled = true }
  }, [pack.id])

  const download = (name: string, text: string, type = 'application/json') => {
    const url = URL.createObjectURL(new Blob([text], { type }))
    const a = document.createElement('a')
    a.href = url; a.download = name; a.click()
    URL.revokeObjectURL(url)
  }

  const exportAll = async () => {
    setError('')
    setBusy(true)
    try {
      const stamp = new Date().toISOString().slice(0, 10)
      const safe = pack.name.replace(/[^\wА-Яа-яЁё-]+/g, '_').slice(0, 40)
      const links = await mediaLinks(pack)
      const map = new Map(links.map(l => [l.path, l.url]))
      const selected = gameSel === 'all' ? undefined : [gameSel]
      // основной формат — таблица: открывается в Excel двойным кликом,
      // ссылки на медиа лежат прямо в ячейках, качать можно по клику.
      // Оценки собираем по ВСЕМ играм этого пакета: интересна не одна
      // вечеринка, а то, какие вопросы стабильно проседают. Ответы и
      // тайминг — по выбору ведущего: вся история пакета (по умолчанию)
      // или один конкретный вечер (issue #3 + история 0013).
      const [rated, gameData] = await Promise.all([
        ratingsByQuestion(pack.rounds.flatMap(r => r.questions.map(q => 'q-' + q.id))),
        fetchPackGameData(pack, selected),
      ])
      const selPlays = gameSel === 'all' ? gameData.plays : plays.filter(p => p.game_id === gameSel)
      const suffix = plays.length < 2 ? ''
        : gameSel === 'all' ? '_все-игры'
        : `_${(selPlays[0]?.played_at ?? '').slice(0, 10) || gameSel.slice(0, 6)}`
      download(`${safe}_${stamp}${suffix}.csv`,
        exportPackCsv(pack, map, rated, { ...gameData, plays: selPlays.length ? selPlays : undefined }), 'text/csv;charset=utf-8')
      // резервный слепок: из него можно восстановить структуру целиком
      download(`${safe}_${stamp}_резерв.json`, exportPackJson(pack))
    } catch { setError('Не удалось подготовить выгрузку. Попробуйте ещё раз.') }
    finally { setBusy(false) }
  }

  return (
    <>
      {plays.length >= 2 && (
        <Field label="Какие отыгрыши включить" wide help="В отчёте — выбранные игры. Оценки в Excel — за все игры.">
          <select className="pack-export-select" value={gameSel} aria-label="Какие отыгрыши включить в статистику ответов"
            disabled={busy || reading}
            onChange={e => { setGameSel(e.target.value); setReport(undefined); setError('') }}
            title="Какие отыгрыши включить в статистику ответов">
            <option value="all">все отыгрыши ({plays.length})</option>
            {plays.map(p => (
              <option key={p.game_id} value={p.game_id}>{playLabel(p.played_at)}</option>
            ))}
          </select>
        </Field>
      )}
      <div className="ed-expo wide">
        <ToolBtn icon="download" disabled={busy || reading} onClick={() => void exportAll()}
          title="Таблица CSV для Excel: вопросы, ответы, оценки и статистика игр пакета">
          {busy ? 'Готовлю…' : 'Excel + резервный JSON'}
        </ToolBtn>
        {children}
      </div>
      <div className="wide">
        <ToolBtn icon="list" disabled={busy || reading} onClick={() => void toggleReport()}>
          {reading ? 'Загружаю…' : report ? 'Скрыть статистику' : 'Статистика игры'}
        </ToolBtn>
      </div>
      {error && <div className="wide" role="alert">{error}</div>}
      {report && <QuestionReport pack={pack} data={report} />}
      <div className="ed-hintline wide"><EdIcon name="help" size={14} />PPTX может собираться долго и быть большим, если много аудио/видео.</div>
    </>
  )
}

/** Резервная презентация (.pptx) на случай «ведущего вообще нет» — файл
 *  полностью автономный, открывается на рабочем столе без сети/пароля/
 *  сервера, ведётся как обычная презентация с листочком для баллов. НЕ
 *  замена офлайн-устойчивости (issue #4/#5, там — «ведущий на месте, но
 *  упал интернет»): подробности — HANDOFF.md. Доступна независимо от прав
 *  на редактирование пакета — как и остальной экспорт (PackExport выше). */
function PptxExportButton({ pack }: { pack: LoadedPack }) {
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)
  const [err, setErr] = useState('')

  const run = async () => {
    setBusy(true); setErr(''); setProgress(null)
    try {
      const { renderBackupPptx } = await import('../../lib/pptxExport')
      const blob = await renderBackupPptx(pack, (done, total) => setProgress({ done, total }))
      const stamp = new Date().toISOString().slice(0, 10)
      const safe = pack.name.replace(/[^\wА-Яа-яЁё-]+/g, '_').slice(0, 40)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = `${safe}_${stamp}_резерв.pptx`; a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'не удалось собрать презентацию')
    } finally {
      setBusy(false); setProgress(null)
    }
  }

  return (
    <>
      <ToolBtn icon="download" disabled={busy} onClick={() => void run()}
        title="Полностью автономный .pptx: вопрос → клик → ответ, без сети и без приложения. На случай, если вести игру придётся кому-то без доступа к системе">
        {busy
          ? (progress ? `Скачиваю медиа… ${progress.done} / ${progress.total}` : 'Собираю…')
          : 'Презентация .pptx'}
      </ToolBtn>
      {err && <span className="ed-tool-note err">{err}</span>}
    </>
  )
}

// ═══ Редактор: вход → пакеты → пакет → раунд → вопрос ═══

export const MECHANIC_NAMES: Record<MechanicKey, string> = {
  standard: 'Обычный',
  test_stop: 'Тест со стопом (О, счастливчик)',
  rebus: 'Ребусы (2 картинки, 3+3)',
  jeopardy: 'Музыкальные темы × плитки',
  stakes_unique: 'Ставки уникальные (0–5)',
  stakes_free: 'Ставки финальные (0|2)',
  thematic_x2: 'Тематический ×2',
  crossword: 'Кроссворд',
  sprint: '120 секунд (все вопросы на слайде)',
  melody: 'Угадай мелодию (аукцион секунд)',
  blitz: 'Блиц «100 вопросов»',
  race: 'Скачки бульдогов (финал-лотерея)',
  four_pics: '3 попытки (картинки → слово)',
  anagram: 'Скрэмбл (анаграммы)',
  melody_duel: 'Дуэль мелодий (торг секундами)',
  wager: 'Последняя тема (тайная ставка)',
  spy: 'Шпион (узнай голос)',
  maze: 'Лабиринт (мелодии на развилках)',
}

/** Короткие названия механик — для чипов и подписей строк (макет); полные — `MECHANIC_NAMES` (выбор при создании). */
export const MECH_SHORT: Record<MechanicKey, string> = {
  standard: 'Обычный', test_stop: 'Тест со стопом', rebus: 'Ребусы', jeopardy: 'Своя игра', stakes_unique: 'Ставки 0–5', stakes_free: 'Ставки 0|2',
  thematic_x2: 'Тематический ×2', crossword: 'Кроссворд', sprint: '120 секунд', melody: 'Угадай мелодию', blitz: 'Блиц', race: 'Скачки', four_pics: '3 попытки', anagram: 'Скрэмбл', melody_duel: 'Дуэль мелодий', maze: 'Лабиринт', wager: 'Последняя тема', spy: 'Шпион',
}

export function EditorApp() {
  const { user, setUser, loading } = useEditorUser()
  if (loading) return <div className="cyber" style={{ padding: 24, minHeight: '100vh' }}>Загрузка…</div>
  if (!user) return <div className="cyber" style={{ minHeight: '100vh' }}><Login onDone={setUser} /></div>
  return <EditorMain user={user} onLogout={async () => { await signOut(); setUser(null) }} />
}

function Login({ onDone }: { onDone: (u: EditorUser) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <form onSubmit={async e => {
      e.preventDefault()
      if (busy || !email.trim() || !password) return
      setBusy(true); setErr('')
      try { onDone(await signIn(email.trim(), password)) }
      catch (e) { setErr(e instanceof Error ? e.message : 'Ошибка входа') }
      finally { setBusy(false) }
    }} style={{ maxWidth: 364, padding: 12, margin: '15vh auto', display: 'grid', gap: 8 }}>
      <h2>Вход в редактор</h2>
      <input placeholder="email" aria-label="Электронная почта" inputMode="email" value={email} onChange={e => setEmail(e.target.value)}
        style={{ padding: 8 }} autoComplete="username" />
      <input placeholder="пароль" aria-label="Пароль" type="password" value={password}
        onChange={e => setPassword(e.target.value)} style={{ padding: 8 }}
        autoComplete="current-password" />
      {err && <div role="alert" style={{ color: '#fb7185' }}>{err}</div>}
      <button type="submit" disabled={busy || !email.trim() || !password} style={{ minHeight: 44 }}>{busy ? 'Входим…' : 'Войти'}</button>
    </form>
  )
}

function EditorMain({ user, onLogout }: { user: EditorUser; onLogout: () => void }) {
  const [items, setItems] = useState<PackListItem[]>([])
  const [openPackId, setOpenPackId] = useState<string | null>(null)
  const [screen, setScreen] = useState<'list' | 'editors'>('list')

  const [listState, setListState] = useState<'loading' | 'ready' | 'error'>('loading')
  const latest = useRef(0)
  const reload = useCallback(() => {
    const id = ++latest.current
    setListState('loading')
    void listPacksForEditor().then(data => {
      if (latest.current !== id) return
      setItems(data)
      setListState('ready')
    }).catch(() => { if (latest.current === id) setListState('error') })
  }, [])
  useEffect(reload, [reload])

  return (
    <div className="cyber" style={{ minHeight: '100vh' }}>
    <div className="ed-page">
      <EdTipLayer />
      {openPackId
        ? <PackScreen packId={openPackId} user={user}
            onBack={() => { setOpenPackId(null); reload() }} />
        : screen === 'editors'
          ? <EditorsScreen me={user} onBack={() => setScreen('list')} />
          : <PackList listState={listState} items={items} user={user} onOpen={setOpenPackId} onChanged={reload}
              onEditors={() => setScreen('editors')} onLogout={onLogout} />}
    </div>
    </div>
  )
}

// ── Список пакетов ──
const STATUS_RU: Record<string, string> = {
  draft: 'черновик', ready: 'готов', active: 'ИДЁТ ИГРА', played: 'сыгран', archived: 'архив',
  bank: 'БАНК ВОПРОСОВ',
}

function PackList({ listState, items, user, onOpen, onChanged, onEditors, onLogout }: {
  listState: 'loading' | 'ready' | 'error'; items: PackListItem[]; user: EditorUser
  onOpen: (id: string) => void; onChanged: () => void; onEditors: () => void; onLogout: () => void
}) {
  const [name, setName] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)
  const hint = useHint()
  const [creating, setCreating] = useState(false)
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [search, setSearch] = useState('')
  const accessible = items.filter(it => user.role === 'owner' || !it.pack.is_private)
  const libraries = accessible.filter(it => it.pack.status === 'bank').sort((a, b) => bankOrder(a.pack, b.pack))
  const library = libraries[0]
  const archived = accessible.filter(it => it.pack.status === 'archived').length
  const visible = accessible.filter(({ pack }) =>
    pack.status !== 'bank' && (pack.status === 'archived') === archiveOpen &&
    pack.name.toLowerCase().includes(search.trim().toLowerCase()))
  const plural = (n: number, a: string, b: string, c: string) => {
    const m = n % 100, d = n % 10
    return `${n} ${m >= 11 && m <= 14 ? c : d === 1 ? a : d >= 2 && d <= 4 ? b : c}`
  }
  // защита от двойного клика: пока дубль пишется, второй не стартует (иначе в списке две копии)
  const dupBusy = useRef(false)
  const dup = async (id: string) => {
    if (dupBusy.current) return
    dupBusy.current = true
    try { await duplicatePack(id); onChanged() }
    catch (e) { alert(`Не удалось дублировать пакет: ${e instanceof Error ? e.message : 'ошибка базы'}`) }
    finally { dupBusy.current = false }
  }
  const archive = async (id: string, status: 'draft' | 'archived') => {
    try { await setPackStatus(id, status) }
    catch { alert('Не удалось изменить статус пакета. Проверьте соединение.') }
    onChanged()
  }
  const opening = useRef(false)
  const [pending, setPending] = useState(false)
  const openNew = async (bank: boolean) => {
    if (opening.current) return
    opening.current = true
    setPending(true)
    hint.clear()
    try {
      const p = bank ? library?.pack ?? await getOrCreateBank() : await createPack(name.trim())
      onOpen(p.id)
    } catch {
      hint.show(bank ? 'Не удалось открыть банк. Проверьте соединение.' :
        'Создание не подтверждено. Обновите список перед повтором.', nameRef.current)
      onChanged()
    } finally { opening.current = false; setPending(false) }
  }
  const create = async () => {
    if (!name.trim()) return hint.show(
      'Сначала впиши название пакета в поле выше — по нему ты найдёшь его в списке.',
      nameRef.current)
    await openNew(false)
  }
  return (
    <div className="ed-list">
      <header className="ed-hd">
        <div className="ed-hd-t"><div className="ed-h">Редактор пакетов</div></div>
        <div className="ed-hd-acts">
          <span className="ed-who"><EdIcon name="user" size={14} />{user.display_name} · {user.role === 'owner' ? 'владелец' : 'редактор'}</span>
          {user.role === 'owner' && <IconBtn icon="users" label="Редакторы и права доступа" onClick={onEditors} />}
          <IconBtn icon="logout" label="Выйти" onClick={onLogout} />
        </div>
      </header>
      <div className="ed-main">
        <section className="ed-card ed-newpack">
          <div className="ed-newpack-row">
            {creating ? <>
              <input autoFocus disabled={pending} ref={nameRef} placeholder="Название нового пакета" aria-label="Название нового пакета" value={name}
                onChange={e => { setName(e.target.value); hint.clear() }}
                onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) void create() }} />
              <button type="button" className="ed-btn pri" disabled={pending} onClick={() => void create()}>Создать пакет</button>
              <button type="button" className="ed-btn" disabled={pending} onClick={() => { setCreating(false); hint.clear() }}>Отмена</button>
            </> : <>
              <button type="button" className="ed-btn pri" disabled={pending} onClick={() => { setCreating(true); hint.clear() }}>Новый пакет</button>
              {libraries.length > 1 ? <select aria-label="Банк вопросов" value="" disabled={pending}
                onChange={e => { if (e.target.value) onOpen(e.target.value) }}>
                <option value="" disabled>Банк вопросов</option>
                {libraries.map(({ pack }, i) => <option key={pack.id} value={pack.id}>{bankName(pack, i)}</option>)}
              </select> : <button type="button" className="ed-btn" disabled={pending || listState !== 'ready'}
                onClick={() => void openNew(true)} title={library?.bankQuestions != null ? `Вопросов в банке · ${library.bankQuestions}` : undefined}>Банк вопросов</button>}
            </>}
          </div>
          <div className="ed-newpack-row ed-filter">
            <input type="search" aria-label="Поиск по названию" placeholder={archiveOpen ? 'Поиск в архиве' : 'Поиск по названию'}
              value={search} onChange={e => setSearch(e.target.value)} />
            <button type="button" className="ed-btn" aria-pressed={archiveOpen}
              onClick={() => {setArchiveOpen(!archiveOpen); setSearch('')}}>
              {archiveOpen ? 'К пакетам' : `Архив · ${archived}`}
            </button>
          </div>
          <Hint text={hint.text} />
        </section>
        {user.role === 'owner' && <OwnerHealth key={user.id} ownerId={user.id} />}
        {listState === 'loading' && <div role="status">Загружаем пакеты…</div>}
        {listState === 'error' && <section className="ed-card ed-retry" role="alert">
          <strong>Не удалось загрузить пакеты</strong>
          <span>Проверьте соединение и обновите список.</span>
          <button className="ed-btn" onClick={onChanged}>Обновить список</button>
        </section>}
        {listState === 'ready' && visible.length === 0 && <section className="ed-card ed-empty"><EdIcon name="pack" size={24} /><div>{search.trim() ? 'Ничего не найдено' : archiveOpen ? 'Архив пуст' : 'Нет активных пакетов'}</div></section>}
        <div className="ed-list-rows">
          {listState === 'ready' && visible.map(({ pack: p, rounds, plays }) => {
            const meta = [rounds === null ? 'раундов: —' : rounds ? plural(rounds, 'раунд', 'раунда', 'раундов') : '',
                 plays === null ? 'игр: —' : plays ? plural(plays, 'игра', 'игры', 'игр') : ''].filter(Boolean).join(' · ')
            return (
            <div key={p.id} className={`ed-row ed-pack-row${p.status === 'archived' ? ' archived dim' : ''}`}>
              <button type="button" className="ed-row-open" aria-label={`Открыть пакет «${p.name}»`} onClick={() => onOpen(p.id)}>
                <span className="ed-rowm">
                  <span className="ed-tt"><span className="ed-tn">{p.name}</span>
                    {p.is_private && <span className="ed-lock" aria-label="Приватный: виден только владельцам" data-tip="Приватный: виден только владельцам"><EdIcon name="lock" size={14} /></span>}</span>
                  <span className="ed-mt">
                    <span className={`pack-status st-${p.status}`}>{STATUS_RU[p.status]}</span>
                    <span>тема: {THEME_RU[p.theme] ?? p.theme}</span>
                    {meta && <span className="ed-mt-meta">{meta}</span>}
                  </span>
                </span>
              </button>
              <span className="ed-rowacts">
                <IconBtn icon="copy" label="Дублировать пакет" className="hide-m" onClick={() => void dup(p.id)} />
                {user.role === 'owner' && (p.status === 'archived'
                  ? <IconBtn icon="reset" label="Вернуть из архива" onClick={async () => { await archive(p.id, 'draft') }} />
                  : <IconBtn icon="archive" label="В архив: пакет не удаляется, просто пропадёт из выбора на игре" className="hide-m" onClick={async () => {
                      if (!confirm(`Убрать «${p.name}» в архив?\n\nПакет НЕ удаляется: он просто пропадает из выбора на игре. Вернуть можно в любой момент.`)) return
                      await archive(p.id, 'archived')
                    }} />)}
                <IconBtn icon="right" label="Открыть пакет" onClick={() => onOpen(p.id)} />
                <RowMenu className="show-m" label="Ещё: дублировать, в архив" items={[
                  { icon: 'copy', text: 'Дублировать', run: () => dup(p.id) },
                  ...(user.role === 'owner' && p.status !== 'archived' ? [{ icon: 'archive', text: 'В архив (не удаляется)', run: async () => {
                    if (!confirm(`Убрать «${p.name}» в архив?\n\nПакет НЕ удаляется: он просто пропадает из выбора на игре. Вернуть можно в любой момент.`)) return
                    await archive(p.id, 'archived') } }] : []),
                ]} />
              </span>
            </div>
          )})}
        </div>
      </div>
    </div>
  )
}

/** Меню «⋯»: редкие действия строки (макет: `menu()`); закрывается по клику вне/Esc/выбору пункта. */
export function RowMenu({ items, label, caption, className, icon = 'dots', disabled }: {
  items: { icon?: string; text: string; run: () => void | Promise<void>; danger?: boolean; /** доп. класс пункта (`only-m` — только на телефоне) */ cls?: string }[]; label: string; caption?: string; className?: string; icon?: string; disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!open) return
    const down = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); setOpen(false) } }
    document.addEventListener('pointerdown', down); document.addEventListener('keydown', key, true)
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key, true) }
  }, [open])
  if (items.length === 0) return null
  return (
    <span className={`ed-menu${className ? ` ${className}` : ''}`} ref={ref}>
      {caption ? <button type="button" className="ed-btn" disabled={disabled} aria-expanded={open} onClick={() => setOpen(o => !o)}>{caption}</button>
        : <IconBtn icon={icon} label={label} disabled={disabled} onClick={() => setOpen(o => !o)} />}
      {open && <div className="ed-menu-pop" role="menu">
        {items.map((it, i) => (
          <button key={i} type="button" role="menuitem" className={`ed-mi${it.danger ? ' danger' : ''}${it.cls ? ` ${it.cls}` : ''}`}
            onClick={() => { setOpen(false); void it.run() }}>{it.icon && <EdIcon name={it.icon} size={18} />}<span>{it.text}</span></button>
        ))}
      </div>}
    </span>
  )
}

// ── Экран пакета ──
function PackScreen({ packId, user, onBack }: {
  packId: string; user: EditorUser; onBack: () => void
}) {
  const [pack, setPack] = useState<LoadedPack | null>(null)
  const [openRoundIdx, setOpenRoundIdx] = useState<number | null>(null)
  const [problems, setProblems] = useState<Problem[] | null>(null)
  const [adding, setAdding] = useState(false)
  const [slidesOpen, setSlidesOpen] = useState(false)
  const [view, setView] = useState<'pack' | 'settings'>('pack')
  // «Проверить» должна отвечать у самой кнопки: idle → «проверяем…» → итог строкой рядом (замечание ведущего 10.109)
  const [checkPhase, setCheckPhase] = useState<'idle' | 'running' | 'done'>('idle')
  const [playsN, setPlaysN] = useState(0)
  const [nameDraft, setNameDraft] = useState('')
  const [nameErr, setNameErr] = useState('')
  const renameP = useRef<Promise<void> | null>(null)   // идущая запись названия: «назад» дожидается её, а не гонится с blur
  // результат «Проверить» привязан к содержимому пакета: любая сохранённая правка делает его устаревшим
  const [checkedSig, setCheckedSig] = useState<string | null>(null)
  const packSig = useMemo(() => pack ? JSON.stringify([pack.name, pack.settings, pack.rounds]) : '', [pack])

  const [savingOption, setSavingOption] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const latest = useRef(0)
  const reloadP = useCallback(async () => {
    const id = ++latest.current
    try {
      const data = await loadPack(packId, true, true)
      if (id !== latest.current) return
      setPack(data)
      setLoadError(false)
    } catch { if (id === latest.current) setLoadError(true) }
  }, [packId])
  const reload = useCallback(() => void reloadP(), [reloadP])
  useEffect(reload, [reload])
  useEffect(() => { setNameDraft(pack?.name ?? '') }, [pack?.name])
  useEffect(() => {
    if (checkedSig !== null && checkedSig !== packSig) { setProblems(null); setCheckPhase('idle'); setCheckedSig(null) }
  }, [packSig, checkedSig])
  useEffect(() => {
    let off = false
    listPackPlays(packId).then(p => { if (!off) setPlaysN(p.length) }).catch(() => {})
    return () => { off = true }
  }, [packId])

  // суммарный объём медиа пакета в Storage
  const [mediaSizeMb, setMediaSizeMb] = useState<number | null | undefined>()
  useEffect(() => {
    let off = false
    void packMediaSize(packId).then(mb => { if (!off) setMediaSizeMb(mb) }).catch(() => { if (!off) setMediaSizeMb(null) })
    return () => { off = true }
  }, [packId, pack?.updated_at])

  if (!pack) return loadError ? <section role="alert" className="ed-card ed-retry">
    <strong>Не удалось открыть пакет</strong>
    <button className="ed-btn pri" onClick={() => { setLoadError(false); reload() }}>Повторить</button>
    <button className="ed-btn" onClick={onBack}>К списку пакетов</button>
  </section> : <div role="status">Загрузка пакета…</div>
  // Право правки считает общий модуль — то же условие, что в политиках базы.
  // Раньше здесь стояло `pack.status === 'active' && user.role !== 'owner'`:
  // у редактора пропадали кнопки удаления, стрелки порядка и «добавить
  // вопрос», как только пакет попадал в статус «идёт игра» — а он залипает
  // и после игры. Человек видел свой пакет и не мог с ним ничего сделать.
  const locked = loadError || !canEditPack(user, pack)
  const liveNow = isLiveNow(pack)
  const readOnlyWhy = whyReadOnly(user, pack)
  // банк — хранилище, а не игра: игровые настройки в нём бессмысленны
  const isBank = pack.status === 'bank'

  if (openRoundIdx !== null && pack.rounds[openRoundIdx]) {
    return <RoundScreen key={pack.rounds[openRoundIdx].id} pack={pack} roundIdx={openRoundIdx} user={user} loadError={loadError}
      onBack={() => { setOpenRoundIdx(null); reload() }} onChanged={reload} />
  }

  const saveOption = async (write: () => Promise<unknown>) => {
    if (savingOption || locked) return
    setSavingOption(true)
    try { await write() }
    catch { alert('Изменение не подтверждено. Проверьте настройку после обновления пакета.') }
    await reloadP()
    setSavingOption(false)
  }
  const runCheck = async () => {
    setCheckPhase('running')
    // короткая пауза: проверка мгновенная, а человеку нужно УВИДЕТЬ, что кнопка сработала
    await new Promise(r => setTimeout(r, 350))
    const probs = validatePack(pack)
    setProblems(probs); setCheckedSig(packSig)
    try {
      if (probs.length === 0 && pack.status === 'draft') { await setPackStatus(pack.id, 'ready'); reload() }
    } catch {
      alert('Проверка завершена, но статус пакета не сохранён.')
      setCheckPhase('idle')
      setProblems(null)
      setCheckedSig(null)
      return
    }
    setCheckPhase('done')
  }
  const openProblems = () => {
    setView('pack')
    setTimeout(() => document.getElementById('ed-problems')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }
  const fmtMin = (m: number) => m >= 60 ? `${Math.floor(m / 60)} ч ${String(m % 60).padStart(2, '0')} мин` : `${m} мин`
  const playsWord = (n: number) => `${n} ${n % 100 >= 11 && n % 100 <= 14 ? 'отыгрышей' : n % 10 === 1 ? 'отыгрыш' : n % 10 >= 2 && n % 10 <= 4 ? 'отыгрыша' : 'отыгрышей'}`
  const total = pack.rounds.reduce((n, r) => n + estimateRoundMinutes(r), 0)
  const playLbl = (pack.settings?.play_mode ?? 'phones') === 'paper' ? 'на бумаге' : 'на телефонах'
  const revealLbl = { after_question: 'ответы сразу', after_round: 'ответы в конце раунда', never: 'ответы не показываются' }[pack.settings?.answers_reveal ?? 'after_round']
  const editsN = pack.settings?.max_edits ?? 2
  const themeRu = THEME_RU[pack.theme] ?? pack.theme

  return (
    <div className="ed-pack">
      <header className="ed-hd">
        <IconBtn icon="back" label="К списку пакетов" onClick={() => void (renameP.current ?? Promise.resolve()).then(onBack)} className="ed-hd-back" />
        <div className="ed-hd-t">
          <div className="ed-h">{pack.name}</div>
          <div className="ed-sub">{isBank ? pack.is_private ? 'Приватная библиотека' : 'Общая библиотека' : view === 'settings' ? 'настройки пакета' : `${STATUS_RU[pack.status]} · тема: ${themeRu}`}</div>
        </div>
      </header>
      <EdToolbar label="Пакет" items={[
        { key: 'add', icon: 'plus', label: isBank ? 'Добавить рубрику' : 'Добавить раунд', short: isBank ? 'Рубрика' : 'Раунд', hidden: locked, onClick: () => setAdding(true) },
        { key: 'pack', icon: 'pack', label: isBank ? 'Рубрики' : 'Пакет', active: view === 'pack', onClick: () => setView('pack') },
        { key: 'settings', icon: 'sliders', label: 'Настройки', active: view === 'settings', onClick: () => setView('settings') },
      ]} />
      <div className="ed-main">
      {loadError && <div className="ed-card ed-retry" role="alert">Не удалось обновить пакет. На экране прежние данные.
        <button className="ed-btn" onClick={reload}>Обновить пакет</button></div>}
      {/* Молчаливой серости больше нет: если правки закрыты — сказано, почему.
          Если пакет прямо сейчас играется — предупреждение, а не блокировка. */}
      {readOnlyWhy && <div className="ed-note ed-note-lock"><EdIcon name="lock" /><span>{readOnlyWhy}</span></div>}
      {!readOnlyWhy && liveNow &&
        <div className="ed-note ed-note-live"><EdIcon name="play" /><span>Пакет сейчас в игре — правки видны на
          проекторе сразу. Лучше дождаться конца игры.</span></div>}
      {adding && <AddRound isBank={isBank} packId={pack.id} nextPos={pack.rounds.length}
        onDone={created => { setAdding(false); if (created) reload() }} />}

      {view === 'settings' ? (
        <section className="ed-card ed-settings" aria-busy={savingOption}>
          <fieldset className="ed-setgrid" disabled={savingOption || locked}>
            <Group title="Пакет">
              <Field label="Название пакета" wide>
                <input value={nameDraft} disabled={locked} aria-label="Название пакета" onChange={e => setNameDraft(e.target.value)}
                  onBlur={() => {
                    const v = nameDraft.trim()
                    if (!v || v === pack.name) { setNameDraft(pack.name); return }
                    setNameErr('')
                    const w = (async () => {
                      try { await renamePack(pack.id, v); reload() }
                      catch (e) { setNameDraft(pack.name); setNameErr(`Название не сохранено: ${e instanceof Error ? e.message : 'ошибка базы'}`) }
                    })()
                    renameP.current = w
                    void w.finally(() => { if (renameP.current === w) renameP.current = null })
                  }}
                  onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }} />
                {nameErr && <div className="ed-hint" style={{ color: 'var(--danger, #f87171)' }} role="alert">{nameErr}</div>}
              </Field>
              <Field label="Статус" wide help="«Проверить» ищет проблемы в любой момент, даже если пакет готов. «Готов» ставится, только если проблем нет. «Черновик» можно вернуть в любой момент." helpTitle="Статус пакета">
                {user.role === 'owner'
                  ? <>
                      <div className="ed-stt">
                        <Seg label="Статус пакета" value={pack.status === 'draft' || pack.status === 'ready' ? pack.status : null} disabled={isBank}
                          options={[{ v: 'draft', label: 'Черновик' }, { v: 'ready', label: 'Готов', icon: 'check' }]}
                          onChange={v => {
                            if (v === 'ready') return void runCheck()
                            // пакет «в игре» нельзя тихо уронить в черновик — спрашиваем
                            if (pack.status === 'active' && !confirm('Пакет сейчас помечен «идёт игра». Перевести в черновик?')) return
                            setCheckPhase('idle'); void saveOption(() => setPackStatus(pack.id, 'draft'))
                          }} />
                        <button type="button" className="ed-btn" disabled={checkPhase === 'running'} onClick={() => void runCheck()}
                          title="Ищет проблемы в любой момент, даже если пакет готов">
                          <EdIcon name={checkPhase === 'running' ? 'reset' : 'check'} /><span>{checkPhase === 'running' ? 'Проверяем…' : 'Проверить'}</span></button>
                      </div>
                      <div className="ed-check-res" role="status" aria-live="polite">
                        {checkPhase === 'running' && <span className="ed-hintline">Проверяем пакет…</span>}
                        {checkPhase === 'done' && problems && problems.length === 0 &&
                          <span className="ed-check-ok"><EdIcon name="check" size={16} />Проверка пройдена — проблем нет</span>}
                        {checkPhase === 'done' && problems && problems.length > 0 &&
                          <button type="button" className="ed-check-bad" onClick={openProblems}><EdIcon name="warn" size={16} /><span>Проблем: {problems.length} — открыть список</span></button>}
                      </div>
                      {isBank && <div className="ed-hint">Это банк вопросов — статус не меняется (иначе он перестанет быть банком).</div>}
                      {!isBank && pack.status !== 'draft' && pack.status !== 'ready' && <div className="ed-hint">Сейчас: {STATUS_RU[pack.status]}</div>}
                    </>
                  : <b>{STATUS_RU[pack.status]}</b>}
              </Field>
              {user.role === 'owner' && (
                <Field label="Доступ" wide help="Приватный пакет виден только владельцам: редакторы его не увидят в списке и не откроют. «Для редакторов» — виден всем, кто входит в редактор. Жёсткое серверное ограничение (RLS) добавим вместе со входом хоста." helpTitle="Кто видит пакет">
                  <Seg label="Доступ к пакету" value={pack.is_private ? 'private' : 'editors'}
                    options={[{ v: 'editors', label: 'Для редакторов', icon: 'users' }, { v: 'private', label: 'Приватный', icon: 'lock' }]}
                    onChange={v => void saveOption(async () => {
                      const { error } = await supabase.from('packs').update({ is_private: v === 'private' }).eq('id', pack.id)
                      if (error) throw error
                    })} />
                </Field>
              )}
              <div className="ed-pair wide">
              <Field label="Тема оформления">
                <select value={pack.theme} disabled={locked} aria-label="Тема оформления"
                  onChange={e => void saveOption(() => setPackTheme(pack.id, e.target.value))}>
                  <option value="classic">Классика</option>
                  <option value="new_year">Новый год</option>
                  <option value="potter">Магия</option>
                  <option value="ny_book">Новый год · Книга (в разработке)</option>
                  <option value="ny_home">Новый год · Тёплый дом (в разработке)</option>
                  <option value="enchanted_forest">Волшебный лес</option>
                  <option value="theatre">Театр</option>
                </select>
              </Field>
              <Field label="Как играем" help="Бумага: блок «ответы команд» скрыт, баллы вводит ведущий вручную в админке; раунды «Своя игра» и «Угадай мелодию» в этом режиме пропускаются (им нужны телефоны).">
                <select value={pack.settings?.play_mode ?? 'phones'} aria-label="Как играем"
                  onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), play_mode: ev.target.value as never }))}>
                  <option value="phones">на телефонах</option>
                  <option value="paper">на бумаге</option>
                </select>
              </Field>
              </div>
            </Group>

            <Group title="Ответы по умолчанию">
              <Field label="Показ ответов" wide help="Настройка по умолчанию для раундов; в раунде можно переопределить.">
                <select value={pack.settings?.answers_reveal ?? 'after_round'} aria-label="Показ ответов (по умолчанию)"
                  onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), answers_reveal: ev.target.value as never }))}>
                  <option value="after_question">сразу после вопроса</option>
                  <option value="after_round">в конце раунда</option>
                  <option value="never">не показывать</option>
                </select>
              </Field>
              <Field label="Правок ответа" wide help="Сколько раз команда может переписать ответ. Стереть ответ можно всегда.">
                <select value={pack.settings?.max_edits ?? 2} aria-label="Правок ответа (по умолчанию)"
                  onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), max_edits: Number(ev.target.value) }))}>
                  <option value={0}>без правок</option><option value={1}>1</option>
                  <option value={2}>2</option><option value={3}>3</option>
                  <option value={-1}>без ограничений</option>
                </select>
              </Field>
            </Group>

            <Group title="Музыка" className="ed-music">
              {([
                ['bg_music', 'Фоновая', 'Один трек на весь пакет — экономит место. Раунд может переопределить.'],
                ['lobby_music', 'Лобби', 'Играет на экране ожидания, пока собираются команды. Если пусто — общая фоновая музыка.'],
                ['title_music', 'Титульный экран', undefined],
                ['finale_music', 'Финал / табло', 'Если пусто — играет общая фоновая музыка.'],
              ] as const).map(([key, label, help]) => (
                <Field key={key} label={label} help={help}>
                  <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} compact
                    paths={pack.settings?.[key] ? [pack.settings[key] as string] : []}
                    onChange={async paths => {
                      await setPackSettings(pack.id, { ...(pack.settings ?? {}), [key]: paths[0] })
                      reload()
                    }} />
                </Field>
              ))}
            </Group>

            <Group title="Заставки и слайды">
              <Field plain wide label={<label className="ed-chk"><input type="checkbox" checked={!!pack.settings?.show_intro}
                  onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), show_intro: ev.target.checked }))} />
                  <span>Интро перед 1-м раундом</span></label>} help="Отсчёт, пролёт по фразам, разлом экрана — киберпанк-заставка на весь экран. Идёт один раз, сразу после лобби и перед слайдом «lobby» (если он есть) или раундом 1." />
              <Field plain wide label={<label className="ed-chk"><input type="checkbox" checked={!!pack.settings?.show_final_cinematic}
                  onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), show_final_cinematic: ev.target.checked }))} />
                  <span>Финальная заставка перед финалом</span></label>} help="Дрон летит через киберпанк-пространство мимо надписей, врезается в последнюю — экран трескается и рассыпается. Идёт один раз, сразу после последнего вопроса, ДО ретроспективы по раундам и показа победителя." />
              <Field label="Слайды-брифинги" wide help="Правила, туториал, реклама. Показываются кнопкой из админки в любой момент игры — к раундам не привязаны.">
                <button type="button" className="ed-btn wide" onClick={() => setSlidesOpen(true)}>
                  <EdIcon name="slides" /><span>Открыть редактор слайдов · {(pack.settings?.info_slides ?? []).length}</span></button>
              </Field>
              {slidesOpen && (
                <InfoSlidesModal pack={pack} loaded={pack} reload={reload}
                  onClose={() => setSlidesOpen(false)} />
              )}
            </Group>

          </fieldset>
          <fieldset className="ed-setgrid" disabled={savingOption || loadError}>
            <Group title="Выгрузка">
              <PackExport key={pack.id} pack={pack}><PptxExportButton pack={pack} /></PackExport>
              {user.role === 'owner' && !isBank &&
                <TvPublication key={user.id + ':' + pack.id} pack={pack} ownerId={user.id} />}
            </Group>

            <Group title="Хранилище">
              <div className="ed-hintline wide"><EdIcon name="help" size={14} />Медиа пакета в хранилище: <b>{mediaSizeMb === undefined ? '…' : mediaSizeMb === null ? 'нет данных' : `${mediaSizeMb} МБ`}</b></div>
              <div className="ed-expo wide"><MediaCleanup pack={pack} owner={user.role === 'owner'} onDone={reload} /></div>
            </Group>
          </fieldset>
        </section>
      ) : (<>
        {isBank ? <div className="ed-note">Чтобы добавить вопросы в игру, откройте нужный раунд и нажмите «Из банка».</div> :
        <section className="ed-card ed-sum"><div className="ed-ch"><h4>Пакет</h4><span className="ed-hintline ed-hide-m">настройки, статус, выгрузка — кнопка «Настройки» в панели</span></div>
          <p className="ed-hintline ed-show-m">настройки, статус, выгрузка — кнопка «Настройки» в панели</p>
          <div className="ed-chips">
            <Chip tone={pack.status === 'ready' ? 'ok' : pack.status === 'active' ? 'amber' : undefined}>{STATUS_RU[pack.status]}</Chip>
            {user.role === 'owner' && <Chip>{pack.is_private ? 'приватный' : 'для редакторов'}</Chip>}
            <Chip tone="accent">{themeRu}</Chip>
            <Chip>{playLbl}</Chip>
            <Chip>{revealLbl}</Chip>
            <Chip>{editsN === -1 ? 'правок без ограничений' : `правок: ${editsN}`}</Chip>
            <Chip>медиа {mediaSizeMb === undefined ? '…' : mediaSizeMb === null ? 'нет данных' : `${mediaSizeMb} МБ`}</Chip>
            {playsN > 0 && <Chip>{playsWord(playsN)}</Chip>}
          </div>
        </section>}

        {problems && (
          <section id="ed-problems" className={`ed-card ed-problems${problems.length ? '' : ' ok'}`}>
            <div className="ed-ch"><h4>{problems.length === 0 ? 'Проблем нет' : `Проблемы · ${problems.length}`}</h4>
              <IconBtn icon="close" label="Закрыть список" className="ed-x" onClick={() => setProblems(null)} /></div>
            {problems.length === 0 ? <div className="ed-prob-ok"><EdIcon name="check" />Проверка пройдена — проблем нет{pack.status === 'ready' ? ' (пакет готов)' : ''}.</div> : (
              <ul className="ed-prob-list">
                {problems.map((p, i) => (
                  <li key={i}><button type="button" className="ed-prob" disabled={p.roundIdx < 0}
                    onClick={() => p.roundIdx >= 0 && setOpenRoundIdx(p.roundIdx)}>
                    <EdIcon name="warn" size={16} />
                    <span className="ed-prob-t">{p.roundIdx >= 0 && <b>Раунд {p.roundIdx + 1}{p.questionIdx !== undefined && <>, вопрос {p.questionIdx + 1}</>}: </b>}{p.text}</span>
                    {p.roundIdx >= 0 && <EdIcon name="right" size={16} />}
                  </button></li>
                ))}
              </ul>
            )}
          </section>
        )}

        <section className="ed-card"><div className="ed-ch"><h4>{isBank ? 'Рубрики' : 'Раунды'} · {pack.rounds.length}</h4>
          {!isBank && total > 0 && <span className="ed-cnt" title="Сумма по раундам, без перерывов и финала">≈ {fmtMin(total)}</span>}
          <span className="ed-sp" />{!isBank && <span className="ed-hintline ed-hide-m">нажми на раунд, чтобы открыть · перетащи, чтобы поменять порядок (на телефоне — удержи) · порядок: сверху вниз по колонкам</span>}</div>
        <RoundTiles pack={pack} problems={problems} locked={locked} mechShort={MECH_SHORT} onOpen={setOpenRoundIdx} onChanged={reloadP} />
        </section>
      </>)}
      </div>
    </div>
  )
}

const THEME_RU: Record<string, string> = {
  classic: 'Классика', new_year: 'Новый год', potter: 'Магия', ny_book: 'Новый год · Книга', ny_home: 'Новый год · Тёплый дом', enchanted_forest: 'Волшебный лес', theatre: 'Театр',
}

/** Окно «Добавить раунд» (10.104): механика + название; Esc/клик по фону — отмена. */
function AddRound({ isBank, packId, nextPos, onDone }: {
  isBank: boolean; packId: string; nextPos: number; onDone: (created: boolean) => void
}) {
  const [mechanic, setMechanic] = useState<MechanicKey>('standard')
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const titleRef = useRef<HTMLInputElement>(null)
  const hint = useHint()
  useEffect(() => {
    titleRef.current?.focus()
    // capture + stopImmediatePropagation: Esc закрывает только верхний слой (окно), а не заодно и открытую «?» под ним
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented) { e.stopImmediatePropagation(); onDone(false) } }
    document.addEventListener('keydown', k, true); return () => document.removeEventListener('keydown', k, true)
  }, [])  // eslint-disable-line react-hooks/exhaustive-deps
  const create = async () => {
    if (busy) return   // Enter/двойной клик не должны создать дубль
    if (!title.trim()) return hint.show(
      isBank ? 'Введите название рубрики.' : 'У раунда должно быть название — оно показывается залу на заставке.', titleRef.current)
    setBusy(true)
    try { await createRound(packId, nextPos, mechanic, title.trim()); onDone(true) }
    catch (ex) { hint.show(`Раунд не создан: ${ex instanceof Error ? ex.message : 'ошибка базы'}. Попробуйте ещё раз.`, titleRef.current) }
    finally { setBusy(false) }
  }
  return (
    <div className="ed-modal-bd" onPointerDown={e => { if (e.target === e.currentTarget) onDone(false) }}>
      <div className="ed-modal" role="dialog" aria-modal="true" aria-label={isBank ? 'Добавить рубрику' : 'Добавить раунд'}>
        <h4>{isBank ? 'Добавить рубрику' : 'Добавить раунд'}</h4>
        <div className="ed-field"><label>Механика</label>
          <select value={mechanic} onChange={e => setMechanic(e.target.value as MechanicKey)}>
            {(Object.keys(MECHANIC_NAMES) as MechanicKey[]).filter(k => !isBank || canCreateRubric(k)).map(k =>
              <option key={k} value={k}>{MECHANIC_NAMES[k]}</option>)}
          </select></div>
        <div className="ed-field"><label>{isBank ? 'Название рубрики' : 'Название раунда'}</label>
          <input ref={titleRef} placeholder={isBank ? 'Название рубрики' : 'Название раунда'} value={title}
            onChange={e => { setTitle(e.target.value); hint.clear() }}
            onKeyDown={e => { if (e.key === 'Enter') void create() }} /></div>
        <Hint text={hint.text} />
        <div className="ed-modal-foot">
          <ToolBtn icon="plus" disabled={busy} onClick={() => void create()}>Создать</ToolBtn>
          <ToolBtn icon="close" onClick={() => onDone(false)}>Отмена</ToolBtn>
        </div>
      </div>
    </div>
  )
}

export function EditableText({ value, onSave, disabled }: {
  value: string; onSave: (v: string) => void; disabled?: boolean
}) {
  const [editing, setEditing] = useState(false)
  const [v, setV] = useState(value)
  useEffect(() => setV(value), [value])
  if (!editing) return <span onClick={() => !disabled && setEditing(true)}
    style={{ cursor: disabled ? undefined : 'pointer', borderBottom: disabled ? undefined : '1px dashed #999' }}>
    {value || '(нажми, чтобы задать)'}</span>
  return (
    <span>
      <input value={v} onChange={e => setV(e.target.value)} style={{ padding: 4 }} />
      <button onClick={() => { onSave(v); setEditing(false) }}>✓</button>
      <button onClick={() => { setV(value); setEditing(false) }}>✕</button>
    </span>
  )
}


// ── Управление редакторами (только владелец) ──
// Добавление без SQL: аккаунт создаётся отдельным клиентом (signupClient),
// чтобы не подменить сессию владельца, затем строка прав пишется в editor_roles.
interface RoleRow {
  user_id: string; role: 'owner' | 'editor'; display_name: string
  email: string; can_edit_all: boolean
}

function EditorsScreen({ me, onBack }: { me: EditorUser; onBack: () => void }) {
  const [rows, setRows] = useState<RoleRow[]>([])
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [dname, setDname] = useState('')
  const [canAll, setCanAll] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  const passRef = useRef<HTMLInputElement>(null)
  const hint = useHint()

  const [loadError, setLoadError] = useState(false)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('editor_roles').select('*').order('role')
    setLoadError(!!error)
    if (!error) setRows((data ?? []) as RoleRow[])
  }, [])
  useEffect(() => { void load() }, [load])

  const add = async () => {
    setBusy(true); setMsg('')
    try {
      const { data, error } = await signupClient.auth.signUp({
        email: email.trim(), password: pass,
      })
      if (error) throw error
      const uid = data.user?.id
      if (!uid) throw new Error('Аккаунт не создался — проверь настройки Auth')
      const { error: e2 } = await supabase.from('editor_roles').insert({
        user_id: uid, role: 'editor', display_name: dname.trim() || email.trim(),
        email: email.trim(), can_edit_all: canAll,
      })
      if (e2) throw e2
      setMsg(`Готово: ${email.trim()} добавлен. Передай ему пароль лично.`)
      setEmail(''); setPass(''); setDname(''); setCanAll(false)
      void load()
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Не получилось')
    } finally { setBusy(false) }
  }

  const toggleAll = async (r: RoleRow) => {
    const { error } = await supabase.from('editor_roles')
      .update({ can_edit_all: !r.can_edit_all }).eq('user_id', r.user_id)
    if (error) alert('Изменение доступа не подтверждено. Проверьте соединение.')
    void load()
  }
  const remove = async (r: RoleRow) => {
    if (!confirm(`Убрать доступ у «${r.display_name}»? Аккаунт останется, но в редактор он не войдёт.`)) return
    const { error } = await supabase.from('editor_roles').delete().eq('user_id', r.user_id)
    if (error) alert('Изменение доступа не подтверждено. Проверьте соединение.')
    void load()
  }

  return (
    <div className="ed-list">
      <header className="ed-hd">
        <IconBtn icon="back" label="К списку пакетов" onClick={onBack} className="ed-hd-back" />
        <div className="ed-hd-t"><div className="ed-h">Редакторы и права</div><div className="ed-sub">доступ к редактору</div></div>
      </header>
      <div className="ed-main">
        {loadError && <div className="ed-card ed-retry" role="alert">Не удалось загрузить права редакторов.
          <button className="ed-btn" onClick={() => void load()}>Повторить</button></div>}
        <section className="ed-card" hidden={loadError}><div className="ed-ch"><h4>Кто может входить</h4><span className="ed-cnt">{rows.length}</span></div>
          <div className="ed-wrapx"><table className="ed-tbl cards">
            <thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th>Чужие пакеты</th><th /></tr></thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.user_id}>
                  <td className="c-name"><b>{r.display_name}</b></td>
                  <td className="c-mail mut">{r.email || '—'}</td>
                  <td className="c-role"><span className={`ed-pill${r.role === 'owner' ? ' neon' : ''}`}>{r.role === 'owner' ? 'владелец' : 'редактор'}</span></td>
                  <td className="c-all">
                    {r.role === 'owner' ? <span className="mut">все пакеты</span> : (
                      <label className="ed-chk">
                        <input type="checkbox" checked={r.can_edit_all} aria-label="Может править чужие пакеты"
                          onChange={() => void toggleAll(r)} />
                        <span className="mut">{r.can_edit_all ? 'может править чужие' : 'только свои'}</span>
                      </label>
                    )}
                  </td>
                  <td className="c-del">{r.role !== 'owner' && r.user_id !== me.id &&
                    <IconBtn icon="trash" danger label="Убрать доступ: аккаунт останется, но в редактор не войдёт" onClick={() => void remove(r)} />}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </section>

        <section className="ed-card"><div className="ed-ch"><h4>Добавить редактора</h4>
          <InfoPop title="Важно">Приватные пакеты в любом случае видит только владелец. Если в Supabase включено подтверждение почты, новому редактору придёт письмо — до подтверждения он не войдёт (можно выключить: Auth → Email → Confirm email).</InfoPop></div>
          <div className="ed-form-grid">
            <Field label="Email"><input ref={emailRef} value={email} onChange={ev => { setEmail(ev.target.value); hint.clear() }}
              placeholder="name@mail.ru" aria-label="Email" /></Field>
            <Field label="Временный пароль"><input ref={passRef} value={pass} onChange={ev => { setPass(ev.target.value); hint.clear() }}
              placeholder="минимум 6 символов" aria-label="Временный пароль" /></Field>
            <Field label="Имя (видно в списке)"><input value={dname} onChange={ev => setDname(ev.target.value)} placeholder="Толян" aria-label="Имя" /></Field>
            <Field label="Права" help="Иначе — только созданные им.">
              <label className="ed-chk"><input type="checkbox" checked={canAll} onChange={ev => setCanAll(ev.target.checked)} />
                <span>может править чужие пакеты</span></label>
            </Field>
          </div>
          <Hint text={hint.text} />
          <div className="ed-form-foot">
            <button type="button" className="ed-btn pri" disabled={busy} onClick={() => {
              // Требования к паролю знает только Supabase — скажем о них до отправки,
              // иначе кнопка просто серая и непонятно, чего ей не хватает.
              if (!email.trim()) return hint.show('Нужен email — на него редактор будет входить.', emailRef.current)
              if (pass.length < 6) return hint.show('Временный пароль — минимум 6 символов. Редактор сменит его сам.', passRef.current)
              hint.clear()
              void add()
            }}><EdIcon name="plus" /><span>{busy ? 'Создаём…' : 'Добавить редактора'}</span></button>
            {msg && <span className="ed-hintline">{msg}</span>}
          </div>
        </section>
      </div>
    </div>
  )
}
