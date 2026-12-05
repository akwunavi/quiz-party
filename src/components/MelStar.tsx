/** Звезда «звёздной плитки» «Угадай мелодии» (10.88): золотая пятиконечная с «×N» внутри. Чисто презентационный
 *  компонент, без хуков. Цвета — только переменные (`--mstar-*`, 49-melody-stars.css), поэтому тема красит её сама.
 *  Корень — `<i>`, а не `<span>`: на плитках «Книги» есть правила `.bk-cov-tile span`, звезда под них попасть не должна. */
export function MelStar({ mult, className = '' }: { mult: number; className?: string }) {
  return (
    <i className={`mstar ${className}`.trim()} aria-label={`звёздная плитка, баллы ×${mult}`} role="img">
      <svg viewBox="0 0 100 96" aria-hidden="true" focusable="false">
        <polygon className="mstar-body"
          points="50,3 62,34 96,36 69,57 78,91 50,72 22,91 31,57 4,36 38,34" />
      </svg>
      <b>×{mult}</b>
    </i>
  )
}
