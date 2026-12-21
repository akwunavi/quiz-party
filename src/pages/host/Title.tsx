import { forwardRef, type CSSProperties } from 'react'
import { useScrambleReveal } from '../../hooks/useScrambleReveal'

export function Deco({ theme }: { theme: string }) {
  if (theme === 'new_year') return <div className="title-deco">🎄 ❄ 🎁 ❄ 🎄</div>
  if (theme === 'potter') return <div className="title-deco mg-glow">✧ ◆ ✦ ◆ ✧</div>
  return null
}

/** Длина самого длинного слова заголовка. Переносить длинное слово некуда,
 *  поэтому по этой длине CSS выбирает кегль — иначе «ЭЛЕКТРОЭНЦЕФАЛОГРАФИЯ»
 *  уезжает за край колонки и наползает на правила раунда. */
function longestWord(lines: string[]): number {
  const words = lines.join(' ').split(/\s+/).filter(Boolean)
  return Math.min(20, words.reduce((m, w) => Math.max(m, w.length), 0))
}

// forwardRef: экран полной таблицы итогов (Finale) ужимает этот заголовок,
// когда таблице не хватает места даже на минимальном кегле — см.
// useFitText/shrinkBefore и вызов в fullTable.
export const Title = forwardRef<HTMLHeadingElement, { theme: string; lines: string[] }>(
  function Title({ theme, lines }, ref) {
  const longest = longestWord(lines)
  // «Взлом терминала»: заголовок дешифруется посимвольно, только в классике.
  // Длина строки не меняется (см. lib/scramble.ts) — кегль, посчитанный по
  // --longest, не прыгает во время дешифровки. Хук стоит ДО раннего return
  // ниже — иначе разное число хуков между темами уронило бы React (#310).
  const joined = lines.join('\n')
  const scrambled = useScrambleReveal(joined, theme === 'classic')
  const shown = theme === 'classic' ? scrambled.split('\n') : lines
  if (theme !== 'new_year') {
    return (
      <h1 ref={ref} className="neon-title title-anim" data-longest={longest}
        style={{ '--longest': longest, '--lines': lines.length } as CSSProperties}>
        {lines.map((l, i) => (
          <span key={i} style={i === lines.length - 1 && lines.length > 1 ? { color: 'var(--accent)' } : {}}>{shown[i] ?? l}<br /></span>
        ))}
      </h1>
    )
  }
  let n = 0
  return (
    <h1 ref={ref} className="neon-title" data-longest={longest}
      style={{ '--longest': longest, '--lines': lines.length } as CSSProperties}>
      {lines.map((line, li) => (
        <span key={li} style={{ display: 'block' }}>
          {[...line].map((ch, i) => ch === ' '
            ? <span key={i}>&nbsp;</span>
            : <span key={i} className="ny-letter" style={{ animationDelay: `${0.06 * n++}s` }}>{ch}</span>)}
        </span>
      ))}
    </h1>
  )
  })
