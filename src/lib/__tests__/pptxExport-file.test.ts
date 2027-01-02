import JSZip from 'jszip'
import { expect, it, vi } from 'vitest'
import { fetchMediaBlob } from '../media'
import { renderBackupPptx } from '../pptxExport'
import type { LoadedPack } from '../packLoader'

// Подменяем только сеть. Обе картинки 1×1 должны попасть внутрь настоящего файла.
vi.mock('../media', () => ({ fetchMediaBlob: vi.fn() }))
const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
const jpeg = '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAALCAABAAEBAREA/8QAJgABAAAAAAAAAAAAAAAAAAAAABABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQAAPwA//9k='

const pack: LoadedPack = {
  id: 'p1', name: 'Проверка экспорта', theme: 'classic', status: 'ready', created_at: '', updated_at: '',
  rounds: [{
    id: 'r1', pack_id: 'p1', position: 0, mechanic: 'standard', title_lines: ['Вопросы'],
    rules: [], rules_audio: null, timer_seconds: 30, settings: {}, off_scoreboard: false,
    answers_reveal: 'after_question', meta_line_override: null, status: 'ready',
    questions: [{
      id: 'q1', round_id: 'r1', position: 0, question_text: 'Что на фото?',
      media: { question: ['q.png', 'missing.png'], answer: ['a.jpg'] },
      answer: { mode: 'free_text', correct: 'Круг', display: 'Круг' },
      answer_note: null, service: {}, is_final_question: false, status: 'ready', hidden: false,
    }],
  }] as LoadedPack['rounds'],
}

it('в резервном PPTX у вопроса и ответа свои встроенные картинки даже при потере одного фото', async () => {
  vi.mocked(fetchMediaBlob).mockImplementation(async path => {
    if (path === 'missing.png') throw new Error('Нет файла')
    return new Blob([Buffer.from(path === 'q.png' ? png : jpeg, 'base64')])
  })

  const pptx = await renderBackupPptx(pack)
  const zip = await JSZip.loadAsync(await pptx.arrayBuffer(), { checkCRC32: true })
  const xml = (name: string) => zip.file(name)!.async('string')
  expect(zip.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(5)
  const types = await xml('[Content_Types].xml')
  expect(types).toContain('image/png')
  expect(types).toContain('image/jpeg')

  // Проверяем цепочку от картинки на слайде через связь к её байтам в архиве.
  for (const [n, data] of [[3, png], [4, jpeg]] as const) {
    const slide = await xml(`ppt/slides/slide${n}.xml`)
    const rels = await xml(`ppt/slides/_rels/slide${n}.xml.rels`)
    expect(slide).toContain(n === 3 ? 'Что на фото?' : 'Круг')
    if (n === 3) {
      expect(slide).toContain('missing.png')
      expect(slide).not.toContain('Круг')
    }
    const ids = [...slide.matchAll(/<a:blip\b[^>]*r:embed="([^"]+)"/g)]
    expect(ids).toHaveLength(1)
    const rel = rels.match(/<Relationship\b[^>]+>/g)?.find(r => r.includes(`Id="${ids[0][1]}"`))
    expect(rel).toContain('/relationships/image"')
    expect(rel).not.toContain('TargetMode="External"')
    const file = rel?.match(/Target="\.\.\/media\/([^"]+)"/)?.[1]
    expect(await zip.file(`ppt/media/${file}`)?.async('base64')).toBe(data)
  }
})
