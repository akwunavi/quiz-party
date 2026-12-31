import type { LoadedPack } from '../roundMeta'
import type { Note } from './game'
import { previewStages } from '../previewState'
import { answerLayoutImgs, theatreAnswerImages } from '../answerImages'
import { isPackPicture } from '../packMediaKind'
import { answerTileCount, isStagedAnswer, layoutStatus, layoutWarnings, QUESTION_SCREEN_MECHANICS, screenLayout, tileCount } from '../layoutRects'

export interface Scene { roundIdx: number; questionIdx?: number; key: string; label: string }

/** Индексы соответствуют игровому пакету, уже без скрытых черновиков.
 * У досок редактор показывает один пример на стадию. Треки проверяем поштучно в mediaList. */
export function scenes(pack: LoadedPack) {
  const list: Scene[] = []
  pack.rounds.forEach((r, roundIdx) => {
    const m = r.mechanic
    const stages = previewStages(m, r.settings)
    if ((QUESTION_SCREEN_MECHANICS.has(m) || m === 'sprint') && r.answers_reveal !== 'never')
      stages.push({ key: 'review-answer', label: 'Разбор' })
    const board = ['race', 'jeopardy', 'melody', 'sprint'].includes(m)
    const count = board && m !== 'sprint' ? 1 : r.questions.length
    for (let i = 0; i < count; i++) {
      for (const { key, label } of stages) {
        if (i && m === 'sprint' && key === 'question') continue
        if (i && (key === 'topics' || key === 'preview' || key === 'done')) continue
        list.push({ roundIdx, questionIdx: board && key !== 'review-answer' ? undefined : i, key, label })
      }
    }
  })
  return list
}

export function manualNotes(pack: LoadedPack) {
  const notes: Note[] = []
  pack.rounds.forEach(({ questions, mechanic }, roundIdx) => questions.forEach((q, questionIdx) => {
    if (!q.service?.layout) return
    const pics = (q.media.question ?? []).filter(isPackPicture)
    for (const screen of ['question', 'answer'] as const) {
      const first = screen === 'question'
      const imgs = first || mechanic === 'four_pics' ? pics : pack.theme === 'theatre'
        ? theatreAnswerImages(q, mechanic) : answerLayoutImgs(q.media, isStagedAnswer(q), mechanic)
      const n = mechanic === 'four_pics' ? 0 : first ? tileCount(q, pics.length) : answerTileCount(q)
      const layout = screenLayout(q.service, screen, imgs, pack.theme, n)
      const issues = layout ? layoutWarnings(layout, pack.theme)
        : layoutStatus(q.service, screen, imgs, pack.theme, n) === 'stale'
          ? ['Сохранённая компоновка устарела, включена автоматическая'] : []
      for (const issue of issues) notes.push({ roundIdx, questionIdx, text: (first ? 'Вопрос' : 'Ответ') + ' · ' + issue })
    }
  }))
  return notes
}
