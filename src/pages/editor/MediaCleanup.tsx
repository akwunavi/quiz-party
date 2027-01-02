import { useState } from 'react'
import type { LoadedPack } from '../../lib/packLoader'
import { findOrphans, deleteOrphans, inspectMedia, type Orphan } from '../../lib/mediaUpload'
import { EdIcon, ToolBtn } from './EdUi'

/** Уборка осиротевших файлов.
 *  Удаление вопроса стирает строку в базе, но файл в хранилище остаётся —
 *  Supabase не отслеживает ссылки. Эта кнопка находит такие файлы и удаляет. */
export function MediaCleanup({ pack, onDone, owner }: { pack: LoadedPack; onDone: () => void; owner: boolean }) {
  const [report, setReport] = useState<{
    pack: LoadedPack; owner: boolean; found: Orphan[] | null; missing: string[]; usedMb: number | null
  } | null>(null)
  const current = report?.pack === pack && report.owner === owner ? report : null
  const found = current?.found ?? null
  const missing = current?.missing
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const scan = async () => {
    setBusy(true); setErr(''); setReport(null)
    try {
      const candidates = owner ? await findOrphans(pack) : null
      const media = await inspectMedia(pack)
      setReport({ pack, owner, found: candidates, ...media })
    }
    catch (e) { setErr(e instanceof Error ? e.message : 'не удалось проверить') }
    finally { setBusy(false) }
  }
  const wipe = async () => {
    if (!owner || !found?.length) return
    const mb = (found.reduce((n, o) => n + o.size, 0) / 1048576).toFixed(1)
    if (!confirm(`Удалить ${found.length} файл(ов) на ${mb} МБ?\n\n`
      + 'Проверены ссылки во всех пакетах и банке вопросов. '
      + 'Действие необратимо.')) return
    setBusy(true)
    try { await deleteOrphans(found); setReport(null); onDone() }
    catch (e) { setReport(null); setErr(e instanceof Error ? e.message : 'не удалось удалить') }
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
      {current && <span className="ed-tool-note">
        Используется в пакете {current.usedMb === null ? '— нет данных' : `${current.usedMb} МБ`}
      </span>}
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
