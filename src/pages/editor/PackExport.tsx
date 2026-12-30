import { useEffect, useState } from 'react'
import type { LoadedPack } from '../../lib/packLoader'
import { exportPackJson, exportPackCsv, fetchPackGameData, fetchReport, listPackPlays } from '../../lib/editorApi'
import { QuestionReport } from './QuestionReport'
import { ratingsByQuestion } from '../../lib/ratings'
import { mediaLinks } from '../../lib/mediaUpload'
import type { PackPlay } from '../../types/quiz'
import { EdIcon, ToolBtn, Field } from './EdUi'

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
export function PackExport({ pack }: { pack: LoadedPack }) {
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
        <PptxExportButton pack={pack} />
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
