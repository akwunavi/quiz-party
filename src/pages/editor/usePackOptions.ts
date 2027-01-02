import { useRef, useState } from 'react'
import type { LoadedPack } from '../../lib/packLoader'
import { renamePack } from '../../lib/editorApi'

// Настройки живут вместе с пакетом. При переходе между вкладками
// черновик названия и ожидание записи не должны начинаться заново.
export function usePackOptions(pack: LoadedPack | null, locked: boolean, reloadP: () => Promise<void>) {
  const [slidesOpen, setSlidesOpen] = useState(false)
  // Снимок пакета обновляется и по посторонним причинам. Пока автор
  // набирает название, отдаём приоритет его вводу.
  const [edited, setEdited] = useState<string | null>(null)
  const nameDraft = edited ?? pack?.name ?? ''
  const revision = useRef(0)
  const queued = useRef<number | null>(null)
  const setNameDraft = (value: string) => {
    revision.current++
    setEdited(value)
    setNameErr('')
  }
  const [nameErr, setNameErr] = useState('')
  const renameP = useRef<Promise<void> | null>(null)   // идущая запись названия: «назад» дожидается её, а не гонится с blur
  const [savingOption, setSavingOption] = useState(false)
  const writingOption = useRef(false)

  const saveOption = async (write: () => Promise<unknown>) => {
    if (writingOption.current || locked) return
    writingOption.current = true
    setSavingOption(true)
    try { await write() }
    catch { alert('Изменение не подтверждено. Проверьте настройку после обновления пакета.') }
    try { await reloadP() }
    finally { writingOption.current = false; setSavingOption(false) }
  }

  const saveName = () => {
    const id = revision.current
    if (!pack || locked || edited === null || queued.current === id) return
    const v = edited.trim()
    const previous = renameP.current
    if (!v || (!previous && v === pack.name)) { setEdited(null); return }
    // Последний blur дожидается всех предыдущих, в том числе при уходе
    // к списку. Запоздалый ответ не имеет права сбросить следующий ввод.
    queued.current = id
    setNameErr('')
    const w = (async () => {
      if (previous) await previous
      try {
        await renamePack(pack.id, v)
        await reloadP()
        if (revision.current === id) setEdited(null)
      } catch (e) {
        if (revision.current === id) setNameErr(`Название не сохранено: ${e instanceof Error ? e.message : 'ошибка базы'}`)
      }
    })()
    renameP.current = w
    void w.finally(() => {
      if (renameP.current === w) { renameP.current = null; queued.current = null }
    })
  }

  return { slidesOpen, setSlidesOpen, nameDraft, setNameDraft, nameErr, saveName, renameP, savingOption, saveOption }
}
