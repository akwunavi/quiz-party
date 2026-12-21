type MusicRound = 'duel' | 'maze'

interface StepsProps {
  round: MusicRound
  labels: readonly string[]
  step: number
}

export function RoundSteps({ round, labels, step }: StepsProps) {
  const duel = round === 'duel'
  const prefix = duel ? 'dla' : 'mza'
  return (
    <div className={`${prefix}-steps`} role="group" aria-label={duel ? 'стадия матча' : 'стадия хода'}>
      <div className={`${prefix}-bar`} aria-hidden="true">
        {labels.map((label, i) => <i key={label} className={i < step ? 'd' : i === step ? 'c' : ''} />)}
      </div>
      <div className={`${prefix}-lab`}>
        {labels.map((label, i) => (
          <span key={label} className={i === step ? 'c' : ''} aria-current={i === step ? 'step' : undefined}>{label}</span>
        ))}
      </div>
    </div>
  )
}

interface ModeProps {
  round: MusicRound
  phones: boolean
  onChange: (mode: 'voice' | 'phones') => void
}

export function RoundMode({ round, phones, onChange }: ModeProps) {
  const duel = round === 'duel'
  return (
    <div className={duel ? 'dla-seg' : 'mza-seg'} role="group" aria-label={duel ? 'режим торга' : 'режим выбора двери'}>
      <button type="button" aria-pressed={!phones} data-testid={`${round}-mode-voice`} onClick={() => onChange('voice')}>вслух</button>
      <button type="button" aria-pressed={phones} data-testid={`${round}-mode-phones`} onClick={() => onChange('phones')}>с телефонов</button>
    </div>
  )
}

/** Действие и длительность всегда на первой строке. Полное имя остаётся
 * в доступном названии кнопки и в списке команд даже при узком экране. */
export function RoundActionLabel({ action, team }: { action: string; team?: string }) {
  return (
    <span className="round-action-label">
      <span>{action}</span>
      <span className="round-action-team">{team || '—'}</span>
    </span>
  )
}
