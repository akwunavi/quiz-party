// ═══ Ребус на экране ответа: две картинки вопроса с подписями слов (3 последние буквы первого и 3 первые второго подсвечены) ═══
// Общий для проектора (HostScreen, скрытое видео) и AnswerScreen (проектор + предпросмотр редактора + ручная раскладка).
import type { CSSProperties, ReactNode } from 'react'
import { mediaUrl } from '../../lib/media'

/** Ребус: подсвечиваем 3 последние буквы первого слова и 3 первые второго. */
export function rebusCaption(word: string | undefined, isFirst: boolean): ReactNode {
  const w = (word ?? '').trim()
  if (!w) return null
  const cut = isFirst ? Math.max(0, w.length - 3) : 3
  const plain = isFirst ? w.slice(0, cut) : w.slice(cut)
  const hot = isFirst ? w.slice(cut) : w.slice(0, cut)
  return isFirst
    ? <>{plain}<b className="rebus-hot">{hot}</b></>
    : <><b className="rebus-hot">{hot}</b>{plain}</>
}

/** Длина слова подписи — для кегля «по ширине» (переменная --n в CSS). */
export const rebusWordLen = (word: string | undefined): number => Math.max(4, (word ?? '').trim().length)

/** Авто-вид: две картинки в ряд, подпись слова под каждой. */
export function RebusPics({ paths, words }: { paths: string[]; words: (string | undefined)[] }) {
  return (
    <div className="rebus-answer">
      {paths.slice(0, 2).map((m, i) => (
        <figure key={i} className="q-img" style={{ '--n': rebusWordLen(words[i]) } as CSSProperties}>
          <img src={mediaUrl(m)} alt="" />
          <figcaption>{rebusCaption(words[i], i === 0)}</figcaption>
        </figure>
      ))}
    </div>
  )
}
