import { expect, it } from 'vitest'
import JSZip from 'jszip'
import { renderBackupPptx } from '../pptxExport'
import type { LoadedPack } from '../roundMeta'

it('в настоящем PPTX скрытый вопрос отсутствует, ответы never остаются только в заметках', async () => {
  const q = { id: 'a', media: {}, question_text: 'Город на Неве?', answer: { mode: 'free_text', display: '', correct: 'Петербург' } }
  const pack = {
    name: 'Проверка', theme: 'classic',
    rounds: [{
      title_lines: ['Города'], rules: [], settings: {}, mechanic: 'standard', answers_reveal: 'never',
      questions: [q, { ...q, id: 'b', hidden: true, question_text: 'Удалённый вопрос' }],
    }],
  } as unknown as LoadedPack
  const blob = await renderBackupPptx(pack)
  const zip = await JSZip.loadAsync(await blob.arrayBuffer(), { checkCRC32: true })
  const slides = (await Promise.all(zip.file(/^ppt\/slides\/slide\d+\.xml$/).map(f => f.async('string')))).join('')
  const notes = (await Promise.all(zip.file(/^ppt\/notesSlides\/notesSlide\d+\.xml$/).map(f => f.async('string')))).join('')
  expect(slides).toContain('Город на Неве?')
  expect(slides).not.toContain('Удалённый вопрос')
  expect(slides).not.toContain('Петербург')
  expect(notes).toContain('Петербург')
})
