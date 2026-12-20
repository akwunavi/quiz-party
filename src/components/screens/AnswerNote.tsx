import { useFitText } from '../../hooks/useFitText'
import { noteClass } from '../../lib/questionLayout'
import { BookNote } from '../../ny/book/BookNote'

/** Момент раскрытия и место пояснения задаёт экран, здесь только оформление. */
export function AnswerNote({ text, isBook, manual = false }: { text: string; isBook: boolean; manual?: boolean }) {
  // В ручной рамке ширина и высота заданы редактором. В «Книге» подгон уже делает BookNote.
  const fit = useFitText<HTMLDivElement>([text, manual, isBook])
  const size = noteClass(text)
  return isBook
    ? <BookNote text={text} className={size.trim()} />
    : <div ref={manual ? fit : undefined} className={`answer-note${size}`}>{text}</div>
}
