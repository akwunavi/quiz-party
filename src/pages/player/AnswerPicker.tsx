import { useEffect, useRef, useState } from 'react'
import { ChoiceOption } from '../../components/ChoiceOption'
import { choicesHaveText, orderPosition, choiceLayout } from '../../lib/choiceOptions'
import type { AnswerSpec } from '../../types/quiz'

/** Ввод по типу ответа (перенос MatchPicker/OrderPicker/choices старого проекта). */
export function AnswerPicker({ spec, value, locked, onChange }: {
  spec: AnswerSpec; value: string; locked: boolean; onChange: (v: string) => void
}) {
  const [draft, setDraft] = useState(value)
  const previous = useRef(value)
  useEffect(() => {
    // Сверка с ведомостью может обновить уже показанный ответ, пока
    // игрок печатает следующий. Черновик ещё не отправлен.
    const before = previous.current
    previous.current = value
    setDraft(current => current.trim() && current.trim() !== before && current.trim() !== value ? current : value)
  }, [value])

  if (spec.mode === 'choice' && choicesHaveText(spec.choices)) {
    return (
      <div className="pl-opts" data-choice-grid="" data-cols={choiceLayout(spec.choices).cols} data-size={choiceLayout(spec.choices).size}>
        {spec.choices.map(c => (
          <ChoiceOption key={c.key} badge={c.key} text={c.text} selected={value === c.key}
            disabled={locked} onClick={() => value !== c.key && onChange(c.key)} />
        ))}
      </div>
    )
  }
  if (spec.mode === 'choice') {
    return (
      <div className="pl-choices">
        {spec.choices.map(c => (
          <button key={c.key} disabled={locked}
            className={value === c.key ? 'sel' : ''}
            onClick={() => value !== c.key && onChange(c.key)}>{c.key}</button>
        ))}
      </div>
    )
  }
  if (spec.mode === 'order' && choicesHaveText(spec.choices)) {
    const seq = value.split('')
    return (
      <div>
        <div className="pl-slot">{seq.length ? seq.join(' → ') : 'Тапай по порядку'}</div>
        <div className="pl-opts" data-cols={choiceLayout(spec.choices).cols} data-size={choiceLayout(spec.choices).size}>
          {spec.choices.map(c => {
            const pos = orderPosition(value, c.key)
            return (
              <ChoiceOption key={c.key} badge={c.key} text={c.text} done={pos > 0}
                disabled={locked || pos > 0} onClick={() => onChange(value + c.key)} />
            )
          })}
        </div>
      </div>
    )
  }
  if (spec.mode === 'order') {
    const seq = value.split('')
    const left = spec.choices.map(c => c.key)
    return (
      <div>
        <div className="pl-slot">{seq.length ? seq.join(' → ') : 'Тапай по порядку'}</div>
        <div className="pl-choices">
          {left.map(k => <button key={k} className={seq.includes(k) ? 'sel' : ''} disabled={locked || seq.includes(k)} onClick={() => onChange(value + k)}>{k}</button>)}
        </div>
        {spec.choices.map(c => <div key={c.key} className="pl-legend"><b>{c.key}</b> {c.text}</div>)}
      </div>
    )
  }
  if (spec.mode === 'match') {
    return <MatchPicker spec={spec} value={value} locked={locked} onChange={onChange} />
  }
  // free_text / crossword_word / none
  return <TextAnswer value={value} draft={draft} setDraft={setDraft} locked={locked} onChange={onChange} />
}

export function TextAnswer({ value, draft, setDraft, locked, onChange, pending, issue, maxLength }: {
  value: string; draft: string; setDraft: (v: string) => void; locked: boolean; onChange: (v: string) => void
  pending?: boolean; issue?: boolean; maxLength?: number
}) {
  const unchanged = draft.trim() === value && !issue
  return (
    <div className="pl-input-col">
      <input value={draft} disabled={locked || pending} onChange={e => setDraft(e.target.value)}
        aria-label="Ответ" placeholder="Ответ" maxLength={maxLength} />
      <button className="pl-send" disabled={locked || pending || !draft.trim() || unchanged}
        onClick={() => onChange(draft.trim())}>
        {locked ? 'Нет правок' : value && unchanged ? 'Без изменений' : value ? 'Изменить ответ' : 'Отправить'}
      </button>
      {!unchanged && !locked && !pending && !issue && <small className="pl-draft">Черновик · не отправлен</small>}
    </div>
  )
}

function MatchPicker({ spec, value, locked, onChange }: {
  spec: Extract<AnswerSpec, { mode: 'match' }>; value: string; locked: boolean; onChange: (v: string) => void
}) {
  const pairs = Object.fromEntries(value.split(',').filter(Boolean).map(p => [p[0], p.slice(1)]))
  const [sel, setSel] = useState<string | null>(null)
  const used = new Set(Object.values(pairs))
  return (
    <div>
      <div className="pl-match">
        <div>{spec.left.map(l => (
          <button key={l} disabled={locked} className={sel === l ? 'sel' : pairs[l] ? 'done' : ''}
            onClick={() => setSel(l)}>{l}{pairs[l] ? `–${pairs[l]}` : ''}</button>
        ))}</div>
        <div>{spec.right.map(r => (
          <button key={r} disabled={locked || !sel || used.has(r)}
            onClick={() => {
              if (!sel) return
              const next = { ...pairs, [sel]: r }
              onChange(Object.entries(next).map(([k, v]) => `${k}${v}`).join(','))
              setSel(null)
            }}>{r}</button>
        ))}</div>
      </div>
      {value && <button className="ghost" onClick={() => onChange('')}>сброс</button>}
    </div>
  )
}
