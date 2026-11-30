// Строка варианта ответа на телефоне: значок (буква или номер) + текст, во всю ширину.
// Общая для «выбери один» и «Порядка» — оформление по темам лежит в CSS (.pl-opt).
interface Props {
  badge: string
  text: string
  selected?: boolean
  /** уже выбран в «Порядке»: остаётся на месте, но приглушён (список не «прыгает» под пальцем) */
  done?: boolean
  disabled?: boolean
  onClick: () => void
}

export function ChoiceOption({ badge, text, selected, done, disabled, onClick }: Props) {
  return (
    <button type="button" disabled={disabled} onClick={onClick}
      className={'pl-opt' + (selected ? ' sel' : '') + (done ? ' done' : '')}>
      <b className="pl-opt-key">{badge}</b>
      <span className="pl-opt-text">{text}</span>
    </button>
  )
}
