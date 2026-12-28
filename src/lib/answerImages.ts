import { isPackPicture } from './packMediaKind'
// ═══ Картинки на экране показа ответа — ЧИСТОЕ правило (общее для всех тем) ═══
// Есть своя картинка у ответа → показываем ТОЛЬКО её, картинки вопроса на экране ответа убираются (мешали и перекрывали ответ, 14.11).
// Своей нет → на разборе показываем картинки вопроса (они нужнее текста вопроса, который уже прозвучал). Звук/видео сюда не входят.
export function answerScreenImages(media: { question?: string[]; answer?: string[] } | undefined): { answerImgs: string[]; questionImgs: string[]; revealImgs: string[] } {
  const answerImgs = (media?.answer ?? []).filter(isPackPicture)
  const questionImgs = (media?.question ?? []).filter(isPackPicture)
  const revealImgs = answerImgs.length ? answerImgs : questionImgs
  return { answerImgs, questionImgs, revealImgs }
}

/** Картинки, которые участвуют в раскладке ЭКРАНА ОТВЕТА. Для вариантов/порядка/пар — никаких (картинки-варианты и пары рисуются внутри плиток по ступеням показа).
 *  Ребус: на ответе всегда ДВЕ картинки ВОПРОСА (с подписями слов), своих картинок ответа у ребуса нет. */
export function answerLayoutImgs(media: { question?: string[]; answer?: string[] } | undefined, staged: boolean, mechanic?: string): string[] {
  if (mechanic === 'rebus') return answerScreenImages(media).questionImgs.slice(0, 2)
  return staged ? [] : answerScreenImages(media).revealImgs
}

/** In Theatre only actual photo choices are embedded in tiles. */
export function theatreAnswerImages(q: { media: { question?: string[]; answer?: string[] }; answer: { mode: string; choices?: unknown[] } }, mechanic: string) {
  if (mechanic === 'rebus') return answerLayoutImgs(q.media, false, mechanic)
  const { questionImgs, answerImgs, revealImgs } = answerScreenImages(q.media)
  const photoChoices = q.answer.mode === 'choice' && questionImgs.length > 1 && questionImgs.length === q.answer.choices?.length
  return photoChoices ? answerImgs : revealImgs
}
