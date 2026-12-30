import { mediaScaleVar, mediaUrl } from '../lib/media'
import type { Question } from '../types/quiz'
import { FitImg } from './FitImg'

// Файлы уже отобраны экраном. Сетка не открывает скрытые фото и не решает,
// в какой момент заменить картинки вопроса собственными картинками ответа.
type Layout = 'question' | 'split' | 'rebus' | 'answer-own' | 'answer-recall' | 'attempt' | 'attempt-review'

function gridClasses(layout: Layout, count: number) {
  // У «Трёх попыток» на каждом шаге видна своя часть картинок.
  if (layout === 'attempt') return count <= 3 ? `n${count} eq-row` : 'rv-2x2'
  const columns = `n${Math.min(count, 4)}`
  const equal = count > 1 ? ' eq-row' : ''
  if (layout === 'attempt-review') return 'rv-pics ' + columns + equal
  if (layout === 'split') return count === 1 ? 'n1' : 'n2 eq-row split-pair'

  // До четырёх изображений ставим в один ряд с одинаковой высотой,
  // пять и шесть раскладываем в два ряда.
  const row = columns + (layout === 'rebus' ? ' rebus' : '') + equal + (count > 4 ? ' wrap2' : '')
  if (layout === 'answer-own') return 'answer-media ' + row + ' is-own'
  if (layout === 'answer-recall') return 'answer-media ' + row + ' is-recall'
  return row
}

export function PictureGrid({ q, files, layout = 'question' }: {
  q: Question
  files: string[]
  layout?: Layout
}) {
  const answer = layout === 'answer-own' || layout === 'answer-recall'
  const single = layout === 'split' && files.length === 1
  return (
    <div className={`q-media-grid ${gridClasses(layout, files.length)}`} style={answer ? undefined : mediaScaleVar(q)}>
      {files.map((file, i) => single
        ? <figure key={i} className="q-img"><img src={mediaUrl(file)} alt="" />
            {q.answer.mode === 'match' && <figcaption>{i + 1}</figcaption>}</figure>
        : <FitImg key={i} src={mediaUrl(file)} />)}
    </div>
  )
}
