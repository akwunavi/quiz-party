import { DraftNote } from './DraftNote'
import type { textDrafts } from './textDrafts'
import { useEffect, useState } from 'react'
import { ChoiceOption } from '../../components/ChoiceOption'
import { choicesHaveText, orderPosition, choiceLayout } from '../../lib/choiceOptions'
import type { AnswerSpec } from '../../types/quiz'

type InputProps = {
  drafts: ReturnType<typeof textDrafts>
  question: string
  value: string
  locked: boolean
  onChange: (v: string) => void
}

/** Ввод по типу ответа (перенос MatchPicker/OrderPicker/choices старого проекта). */
export function AnswerPicker({ spec, ...input }: InputProps & { spec: AnswerSpec }) {
  const { value, locked, onChange } = input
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
              <ChoiceOption key={c.key} badge={pos ? String(pos) : c.key} text={c.text} done={pos > 0}
                disabled={locked || pos > 0} onClick={() => onChange(value + c.key)} />
            )
          })}
        </div>
      </div>
    )
  }
  if (spec.mode === 'order') {
    const seq = value.split('')
    const left = spec.choices.map(c => c.key).filter(k => !seq.includes(k))
    return (
      <div>
        <div className="pl-slot">{seq.length ? seq.join(' → ') : 'Тапай по порядку'}</div>
        <div className="pl-choices">
          {left.map(k => <button key={k} disabled={locked} onClick={() => onChange(value + k)}>{k}</button>)}
        </div>
        {spec.choices.map(c => <div key={c.key} className="pl-legend"><b>{c.key}</b> {c.text}</div>)}
      </div>
    )
  }
  if (spec.mode === 'match') {
    return <MatchPicker spec={spec} value={value} locked={locked} onChange={onChange} />
  }
  // free_text / crossword_word / none
  return <TextInput {...input} />
}

function TextInput({ value, locked, onChange, drafts, question }: InputProps) {
  const restore = () => locked ? value : drafts.read(question, value)
  const [draft, setDraft] = useState(restore)
  useEffect(() => {
    setDraft(locked ? value : drafts.read(question, value))
  }, [drafts, question, value, locked])
  return (
    <div className="pl-input-col">
      <input value={draft} disabled={locked} onChange={e => {
        setDraft(e.target.value)
        drafts.write(question, value, e.target.value)
      }}
        placeholder="Ответ" />
      <button className="pl-send" disabled={locked || !draft.trim() || draft.trim() === value}
        onClick={() => onChange(draft.trim())}>
        {locked ? 'Нет правок' : value && value === draft.trim() ? 'Без изменений' : value ? 'Изменить ответ' : 'Отправить'}
      </button>
      {draft.trim() !== value && !locked && <DraftNote />}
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
