import { useLayoutEffect, useRef, useState } from 'react'
import type { EditorUser } from '../../lib/auth'
import { Hint, useHint } from '../../components/Hint'
import { OwnerHealth } from '../../components/OwnerHealth'
import { bankOrder, bankName } from '../../lib/editorBank'
import { createPack, setPackStatus, duplicatePack, getOrCreateBank, type PackListItem } from '../../lib/editorApi'
import { EdIcon, IconBtn } from './EdUi'
import { STATUS_RU, THEME_RU } from './editorLabels'
import { RowMenu } from './RowMenu'

// ── Список пакетов ──
export function PackList({ listState, items, user, onOpen, onChanged, onEditors, onLogout }: {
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
    try { await duplicatePack(id) }
    catch {
      // При потере ответа транзакция уже могла завершиться. Не повторяем запись.
      alert('Создание копии не подтверждено. Перед повтором проверьте обновлённый список пакетов.')
    } finally {
      dupBusy.current = false
      onChanged()
    }
  }
  const archive = async (id: string, status: 'draft' | 'archived') => {
    try { await setPackStatus(id, status) }
    catch { alert('Не удалось изменить статус пакета. Проверьте соединение.') }
    onChanged()
  }
  const opening = useRef(false)
  // Если во время создания выбрали другой пакет, поздний ответ не должен
  // переключить редактор с уже открытого экрана.
  useLayoutEffect(() => () => { opening.current = false }, [])
  const [pending, setPending] = useState(false)
  const openNew = async (bank: boolean) => {
    if (opening.current) return
    opening.current = true
    setPending(true)
    hint.clear()
    try {
      const p = bank ? library?.pack ?? await getOrCreateBank() : await createPack(name.trim())
      if (opening.current) onOpen(p.id)
    } catch {
      if (!opening.current) return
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
