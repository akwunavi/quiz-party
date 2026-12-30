import { useState } from 'react'
import type { LoadedPack } from '../../lib/packLoader'
import { findOrphans, deleteOrphans, findMissing, type Orphan } from '../../lib/mediaUpload'
import { EdIcon, ToolBtn } from './EdUi'

/** Уборка осиротевших файлов.
 *  Удаление вопроса стирает строку в базе, но файл в хранилище остаётся —
 *  Supabase не отслеживает ссылки. Эта кнопка находит такие файлы и удаляет. */
export function MediaCleanup({ pack, onDone, owner }: { pack: LoadedPack; onDone: () => void; owner: boolean }) {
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
