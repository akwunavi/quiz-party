// ═══ «Угадай мелодию»: варианты ответа трека («принимаем также»), подсказки и песочница проверки (10.113, этап Б2) ═══
// Правка идёт в тот же черновик тем, что и ответ трека (кнопка «Сохранить темы»). Судья — `lib/melodyJudge.ts`.
// В игре автопроверка включается галочкой раунда (`autoJudge`); эта панель работает всегда: варианты — просто данные трека,
// песочница показывает, что сказал бы судья, без записи куда-либо.
import { useState } from 'react'
import { judgeMelody, judgeReasonText, suggestVariants, foldText, type JudgeResult } from '../../lib/melodyJudge'
import { EdIcon, InfoPop, Chip } from './EdUi'

const VERDICT: Record<JudgeResult['verdict'], { tone: 'ok' | 'amber' | 'warn'; text: string }> = {
  ok: { tone: 'ok', text: '✓ верно' },
  maybe: { tone: 'amber', text: '? сомнительно' },
  miss: { tone: 'warn', text: '✗ мимо' },
}

export function MelodyVariants({ trackNo, correct, accept, parts, locked, onAccept }: {
  trackNo: number; correct: string; accept: string[]; parts: 'any' | 'all'; locked: boolean
  /** новый список вариантов (пустой — поле `accept` у трека убирается) */
  onAccept: (next: string[]) => void
}) {
  const [draft, setDraft] = useState('')
  const [note, setNote] = useState('')
  const [test, setTest] = useState('')
  const have = new Set([foldText(correct), ...accept.map(foldText)])
  const sugg = suggestVariants(correct).filter(s => !have.has(foldText(s.text)))
  const add = (raw: string): boolean => {
    const t = raw.replace(/\s+/g, ' ').trim()
    if (!t) return false
    if (have.has(foldText(t))) { setNote('Такой вариант уже есть'); return false }
    setNote(''); onAccept([...accept, t]); return true
  }
  const res = test.trim() ? judgeMelody(test, { correct, accept }, { parts }) : null
  const noAnswer = !correct.trim()
  return (
    <div className="ed-vars" data-testid={`ed-vars-${trackNo}`}>
      <div className="ed-vars-h">
        <span className="ed-vars-t">Принимаем также</span>
        <InfoPop title="Варианты ответа">
          <p>Регистр, «ё/е», порядок слов, опечатки в длинных словах и латиница/кириллица (Pink = Пинк, Queen = Квин) проверка
            понимает сама. Здесь добавляйте то, что иначе не угадать: «Гурченко» без имени, «Майкл Джексон» к Michael Jackson.</p>
          <p>Варианты не видны на экранах. Чтобы они работали в игре, включите «Автопроверка ответов с телефонов» в настройках раунда.</p>
        </InfoPop>
      </div>
      {noAnswer && <span className="ed-hintline">Сначала впишите правильный ответ трека.</span>}
      {accept.length > 0 && (
        <div className="ed-vchips">
          {accept.map((a, k) => (
            <span className="ed-vchip" key={`${a}-${k}`}><span>{a}</span>
              <button type="button" className="ed-vx" disabled={locked} aria-label={`Убрать вариант «${a}»`} title="Убрать вариант"
                onClick={() => onAccept(accept.filter((_, j) => j !== k))}><EdIcon name="close" size={14} /></button>
            </span>
          ))}
        </div>
      )}
      {!locked && (
        <div className="ed-vadd">
          <input value={draft} placeholder="ещё один верный ответ (Enter)" aria-label={`Новый вариант ответа, трек ${trackNo}`}
            onChange={e => { setDraft(e.target.value); setNote('') }}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (add(draft)) setDraft('') } }} />
          <button type="button" className="ico ed-ib ed-vplus" aria-label="Добавить вариант" data-tip="Добавить вариант"
            onClick={() => { if (add(draft)) setDraft('') }}><EdIcon name="plus" size={18} /></button>
        </div>
      )}
      {note && <span className="ed-hintline" role="status">{note}</span>}
      {!locked && sugg.length > 0 && (
        <div className="ed-vsugs" aria-label="Подсказки">
          {sugg.map(s => (
            <button type="button" className="ed-vsug" key={`${s.why}-${s.text}`} title={`Добавить «${s.text}» (${s.why})`}
              onClick={() => add(s.text)}><EdIcon name="plus" size={14} /><b>{s.text}</b><i>{s.why}</i></button>
          ))}
        </div>
      )}
      <div className="ed-vtest">
        <label className="ed-vtest-l" htmlFor={`ed-vt-${trackNo}`}>Проверить ответ</label>
        <input id={`ed-vt-${trackNo}`} value={test} placeholder="что напишет команда" onChange={e => setTest(e.target.value)} />
        <span className="ed-vres" aria-live="polite" data-testid={`ed-vres-${trackNo}`}>
          {res && <><Chip tone={VERDICT[res.verdict].tone}>{VERDICT[res.verdict].text}</Chip><span className="ed-hintline">{judgeReasonText(res)}</span></>}
        </span>
      </div>
    </div>
  )
}
