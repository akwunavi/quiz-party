// Из раунда выбираем вопросы банка. В обратную сторону выбираем рубрику.
// До явного выбора действия обе формы только показывают данные.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { EditorUser } from '../../lib/auth'
import { createRound, listBanks, getOrCreateBank, prepareTransfer } from '../../lib/editorApi'
import { loadPack, type LoadedPack, type LoadedRound } from '../../lib/packLoader'
import { canEditPack } from '../../lib/packRights'
import { bankKey, bankAnswer, bankName, fitsBankTarget, hasBankQuestions } from '../../lib/editorBank'
import type { Pack } from '../../types/quiz'

type Props = {
  game: Pack
  user: EditorUser
  round: LoadedRound
  sendId: string | null
  onClose: () => void
  onChanged: () => void
}
const title = (r: LoadedRound) => r.title_lines.join(' ') || 'Без названия'
export function BankPicker(props: Props) {
  const { game, user, round, sendId } = props
  // При смене пакета, вопроса или прав нельзя переносить старый выбор.
  const key = JSON.stringify([user.id, user.role, user.can_edit_all, game.id, game.is_private,
    round.id, round.mechanic, sendId])
  return <BankDialog key={key} {...props} />
}

async function readBank(id: string, owner: boolean) {
  // У редактора собственный свежий снимок без игрового офлайн-кеша.
  const bank = await loadPack(id, true, true)
  if (bank.id !== id || bank.status !== 'bank' || (bank.is_private && !owner)) throw new Error()
  return bank
}

function BankDialog({ game, user, round, sendId, onClose, onChanged }: Props) {
  const sending = sendId !== null
  const source = round.questions.find(q => q.id === sendId && !q.hidden)
  const [bank, setBank] = useState<LoadedPack | null>()
  const [libraries, setLibraries] = useState<Pack[]>([])
  const [err, setErr] = useState('')
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState(new Set<string>())
  const [target, setTarget] = useState('')
  const [newName, setNewName] = useState('')
  const [busy, setBusy] = useState(false)
  const [uncertain, setUncertain] = useState(false)
  const working = useRef(false)
  const mounted = useRef(false)
  const owner = user.role === 'owner'
  const dialog = useRef<HTMLDivElement>(null)

  useEffect(() => {
    mounted.current = true
    let alive = true
    const before = document.activeElement
    dialog.current?.focus()
    void (async () => {
      try {
        const all = (await listBanks()).filter(p => !p.is_private || owner)
        if (!alive) return
        setLibraries(all)
        const p = all[0]
        if (!p) { if (alive) setBank(null); return }
        const full = await readBank(p.id, owner)
        if (alive) setBank(full)
      } catch {
        if (alive) setErr('Не удалось открыть банк. Проверьте соединение и откройте его снова.')
      }
    })()
    return () => {
      alive = false
      mounted.current = false
      if (before instanceof HTMLElement) before.focus()
    }
  }, [owner])

  const switchBank = async (id: string) => {
    if (working.current || uncertain) return
    working.current = true
    setBusy(true)
    setPicked(new Set())
    setTarget('')
    setQuery('')
    setNewName('')
    setErr('')
    try {
      setBank(await readBank(id, owner))
    } catch { setErr('Не удалось сменить банк. Предыдущий банк остаётся открытым.') }
    finally { working.current = false; setBusy(false) }
  }

  const close = () => {
    if (working.current) return
    if (uncertain) onChanged()
    onClose()
  }
  const editable = bank === null || (!!bank && canEditPack(user, bank))
  const sharing = sending ? game.is_private && !bank?.is_private : bank?.is_private && !game.is_private
  const disabled = busy || uncertain
  const rubrics = bank?.rounds.filter(r => hasBankQuestions(r.mechanic)) ?? []
  const compatible = (r: LoadedRound) => !!source && fitsBankTarget(source, r.mechanic, true)
  const canSend = rubrics.some(compatible)
  const inRound = new Set(round.questions.filter(q => !q.hidden).map(bankKey))
  const selected = new Set<string>()
  const byId = new Map(rubrics.flatMap(r => r.questions.filter(q => !q.hidden).map(q => [q.id, q] as const)))
  for (const id of picked) {
    const item = byId.get(id)
    if (item) selected.add(bankKey(item))
  }
  const hasCopy = (r: LoadedRound) => source && r.questions.some(q => !q.hidden && bankKey(q) === bankKey(source))
  const filter = query.trim().toLowerCase()
  const matches = (s: string) => s.toLowerCase().includes(filter)
  const visible = rubrics.map(r => ({
    r, items: r.questions.filter(q => !q.hidden &&
      (matches(title(r)) || matches(q.question_text || '') || matches(bankAnswer(q) || '') || matches(JSON.stringify(q.answer)))),
  })).filter(group => group.items.length)
  const toggle = (id: string) => setPicked(prev => {
    const next = new Set(prev)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return next
  })

  const addRubric = async () => {
    if (!editable || working.current || uncertain || !newName.trim()) return
    working.current = true
    setBusy(true)
    try {
      const current = await readBank(bank?.id ?? (await getOrCreateBank()).id, owner)
      if (!mounted.current || !canEditPack(user, current)) throw new Error()
      const created = await createRound(current.id, 0, round.mechanic, newName.trim())
      const updated = await readBank(current.id, owner)
      if (!updated.rounds.some(r => r.id === created.id)) throw new Error()
      setBank(updated)
      setTarget(created.id)
    } catch {
      setUncertain(true)
      setErr('Создание рубрики не подтверждено. Откройте банк заново.')
    } finally { working.current = false; setBusy(false) }
  }

  const destination = rubrics.find(r => r.id === target)
  const ready = canEditPack(user, game) && (sending
    ? !!(source && editable && destination && compatible(destination) && !hasCopy(destination))
    : picked.size > 0 && selected.size === picked.size && [...picked].every(id => {
        const q = byId.get(id)
        return !!q && fitsBankTarget(q, round.mechanic, false) && !inRound.has(bankKey(q))
      }))
  const submit = async (action: 'copy' | 'move') => {
    if (!bank || !ready || working.current || uncertain || (action === 'move' && !editable)) return
    const entries = sending && source ? [source] : [...picked].map(id => byId.get(id))
    if (sharing && !confirm('Вопросы из приватного пакета станут доступны другим редакторам. Продолжить?')) return
    working.current = true
    setBusy(true)
    let done = 0
    try {
      const sources = sending ? [round] : rubrics.filter(r => entries.some(q => q?.round_id === r.id))
      const transfer = await prepareTransfer(action, user.id, sources, sending ? destination! : round, bank, game)
      for (const q of entries) {
        // Пока ожидали предыдущую запись, редактор мог уйти из раунда.
        if (!mounted.current) return
        if (!q) throw new Error()
        await transfer(q)
        done++
      }
      if (!mounted.current) return
      onChanged()
      onClose()
    } catch {
      // Ответ на уже выполненную запись мог потеряться. Нельзя повторять
      // всю пачку или создавать копию повторно до перечитывания обеих сторон.
      setUncertain(true)
      setErr((entries.length > 1 ? `Подтверждено ${done} из ${entries.length}. ` : '') +
        'Не удалось подтвердить операцию. Обновите список и проверьте, где сейчас вопросы.')
    } finally { working.current = false; setBusy(false) }
  }

  const heading = sending ? 'В банк вопросов' : 'Из банка вопросов'
  return createPortal(
    <div className="cyber qm-backdrop bank-backdrop" onClick={e => { if (e.target === e.currentTarget) close() }}>
      <div className="qm-window bank-dialog" role="dialog" aria-modal="true" aria-label={heading} ref={dialog}
        tabIndex={-1} aria-busy={busy} onKeyDown={e => {
          if (e.key === 'Escape') { e.stopPropagation(); close() }
          if (e.key !== 'Tab') return
          const nodes = e.currentTarget.querySelectorAll<HTMLElement>('input:enabled,button:enabled,select:enabled')
          const first = nodes[0], last = nodes[nodes.length - 1]
          if (!first || (e.shiftKey && (e.target === first || e.target === dialog.current))) {
            e.preventDefault(); last?.focus()
          } else if (!e.shiftKey && e.target === last) { e.preventDefault(); first.focus() }
        }}>
        <div className="qm-head">
          <div className="bank-heading">
            <div className="ed-h">{heading}</div>
            <div className="ed-sub">{sending ? source?.question_text || 'Вопрос с медиа' : `В раунд «${title(round)}»`}</div>
          </div>
          <button type="button" className="ico" aria-label="Закрыть" disabled={busy} onClick={close}>✕</button>
        </div>
        {err && <div role="alert" className="qm-alert">{err}</div>}
        <div className="bank-body">
          {libraries.length > 1 && bank && <select aria-label="Банк вопросов" value={bank.id}
            disabled={disabled} onChange={e => void switchBank(e.target.value)}>
            {libraries.map((p, i) => <option key={p.id} value={p.id}>{bankName(p, i)}</option>)}
          </select>}
          {bank === undefined && !err && <div role="status">Загружаем банк…</div>}
          {bank !== undefined && sending && (!editable ? <div className="ed-hint">Банк доступен только для чтения.</div> :
            !source ? <div className="ed-hint">Вопрос больше не доступен. Обновите список.</div> : <>
              {canSend ? <div className="ed-hint">Выберите рубрику</div> : <>
                <input className="bank-search" aria-label="Название рубрики" placeholder="Название рубрики"
                  value={newName} disabled={disabled} onChange={e => setNewName(e.target.value)} />
                <button type="button" onClick={() => void addRubric()} disabled={disabled || !newName.trim()}>Создать рубрику</button>
              </>}
              {rubrics.filter(compatible).map(r => (
                <button key={r.id} type="button" className="bank-rubric-btn" aria-pressed={target === r.id}
                  disabled={disabled || !!hasCopy(r)} onClick={() => setTarget(r.id)}>
                  <span>{title(r)}</span>
                  <span>{hasCopy(r) ? 'Уже есть' : target === r.id ? '✓' : r.questions.filter(q => !q.hidden).length}</span>
                </button>
              ))}
            </>)}
          {bank !== undefined && !sending && (byId.size === 0 ?
            <div className="ed-hint">Здесь пока нет вопросов. В меню вопроса в раунде выберите «В банк».</div> : <>
              <input className="bank-search" type="search" aria-label="Поиск по банку" placeholder="Рубрика, вопрос или ответ"
                value={query} disabled={disabled} onChange={e => setQuery(e.target.value)} />
              {visible.map(({ r, items }) => (
                <div key={r.id} className="bank-rubric">
                  <div className="bank-rubric-name">{title(r)}</div>
                  {items.map(x => {
                    const checked = picked.has(x.id)
                    const mark = !fitsBankTarget(x, round.mechanic, false) ? 'Не подходит для этого раунда' :
                      inRound.has(bankKey(x)) ? 'Уже в раунде' :
                      !checked && selected.has(bankKey(x)) ? 'Уже выбран' : ''
                    return (
                      <label key={x.id} className={`bank-item${checked ? ' on' : ''}`}>
                        <input type="checkbox" checked={checked} disabled={disabled || (!checked && !!mark)} onChange={() => toggle(x.id)} />
                        <span className="bank-item-main">
                          <span className="bank-item-text">{x.question_text || <i>Только медиа</i>}</span>
                          <span className="ed-answer-chip">✓ <span>{bankAnswer(x) || '—'}</span></span>
                          {mark && <small>{mark}</small>}
                        </span>
                      </label>
                    )
                  })}
                </div>
              ))}
              {!visible.length && <div className="ed-hint">Ничего не найдено</div>}
            </>)}
        </div>
        {uncertain ? <div className="qm-foot"><button type="button" onClick={close}>Обновить список</button></div>
          : bank && (sending ? editable && source && canSend : byId.size > 0) &&
            <div className="qm-foot bank-foot">
              <div aria-live="polite">
                {!sending && <strong>Выбрано {picked.size}. </strong>}
                {editable ? `При переносе ${sending ? 'вопрос исчезнет из раунда' : picked.size === 1 ? 'вопрос исчезнет из банка' : 'вопросы исчезнут из банка'}.`
                  : 'Банк доступен только для чтения.'}
              </div>
              <button type="button" className="ghost" disabled={disabled || !ready} onClick={() => void submit('copy')}>Копировать</button>
              {editable && <button type="button" className="save" disabled={disabled || !ready} onClick={() => void submit('move')}>Перенести</button>}
            </div>}
      </div>
    </div>,
    document.body,
  )
}
