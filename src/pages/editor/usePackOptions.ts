import { useEffect, useRef, useState } from 'react'
import type { LoadedPack } from '../../lib/packLoader'
import { renamePack } from '../../lib/editorApi'

// Настройки живут вместе с пакетом. При переходе между вкладками
// черновик названия и ожидание записи не должны начинаться заново.
export function usePackOptions(pack: LoadedPack | null, locked: boolean, reloadP: () => Promise<void>) {
  const [slidesOpen, setSlidesOpen] = useState(false)
  const [nameDraft, setNameDraft] = useState('')
  const [nameErr, setNameErr] = useState('')
  const renameP = useRef<Promise<void> | null>(null)   // идущая запись названия: «назад» дожидается её, а не гонится с blur
  const [savingOption, setSavingOption] = useState(false)
  useEffect(() => { setNameDraft(pack?.name ?? '') }, [pack?.name])

  const saveOption = async (write: () => Promise<unknown>) => {
    if (savingOption || locked) return
    setSavingOption(true)
    try { await write() }
    catch { alert('Изменение не подтверждено. Проверьте настройку после обновления пакета.') }
    await reloadP()
    setSavingOption(false)
  }

  const saveName = () => {
    if (!pack || locked) return
    const v = nameDraft.trim()
    if (!v || v === pack.name) { setNameDraft(pack.name); return }
    setNameErr('')
    const w = (async () => {
      try { await renamePack(pack.id, v); void reloadP() }
      catch (e) { setNameDraft(pack.name); setNameErr(`Название не сохранено: ${e instanceof Error ? e.message : 'ошибка базы'}`) }
    })()
    renameP.current = w
    void w.finally(() => { if (renameP.current === w) renameP.current = null })
  }

  return { slidesOpen, setSlidesOpen, nameDraft, setNameDraft, nameErr, saveName, renameP, savingOption, saveOption }
}
