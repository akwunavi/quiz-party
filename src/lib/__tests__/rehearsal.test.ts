import { expect, it, vi } from 'vitest'
import type { LoadedPack, LoadedRound } from '../roundMeta'
import type { Question } from '../../types/quiz'
import { canFinish, inspectGame, visiblePack } from '../rehearsal/game'
import { inspectMedia, mediaList } from '../rehearsal/media'
import { manualNotes, scenes } from '../rehearsal/scenes'
import { validatePack } from '../validate'
import { MECH_SHORT } from '../../pages/editor/editorLabels'

const q = {
  id: 'q', round_id: 'r', position: 0, hidden: false, status: 'ready', is_final_question: false,
  question_text: 'Сколько сторон у квадрата?', media: {}, service: {}, answer_note: null,
  answer: { mode: 'free_text', correct: 'Четыре / 4', display: 'Четыре' },
} as Question
const r: LoadedRound = {
  id: 'r', pack_id: 'p', position: 4, title_lines: ['Вопросы'], settings: {}, rules: ['Ответьте'],
  rules_audio: null, mechanic: 'standard', timer_seconds: 30, off_scoreboard: false,
  answers_reveal: 'after_round', status: 'ready', meta_line_override: null, questions: [q],
}
const pack: LoadedPack = { id: 'p', name: 'Проба', theme: 'theatre', status: 'draft',
  created_at: '', updated_at: '', settings: {}, rounds: [r] }

it('скрытые черновики не попадают в проверку, экраны и загрузку файлов', () => {
  const hidden = { ...q, id: 'hidden', hidden: true, media: { voice: 'draft.mp3' } }
  const input = { ...pack, rounds: [{ ...r, questions: [hidden, q] }] }
  const before = JSON.stringify(input)
  const game = visiblePack(input)
  expect(inspectGame(game)).toEqual([])
  expect(mediaList(game)).toEqual([])
  expect(scenes(game).map(s => [s.key, s.questionIdx])).toEqual([['question', 0], ['review-answer', 0]])
  expect(JSON.stringify(input)).toBe(before)
})

it('переходы после табло и перерыва, разогрев и итоги пяти команд во всех механиках', () => {
  const rounds = Object.keys(MECH_SHORT).map((mechanic, i) => ({
    ...r, id: 'r' + i, mechanic, off_scoreboard: i === 0,
    settings: { show_scoreboard_after: true, break_after_minutes: 1, themes: [] },
    questions: [{ ...q, id: 'q' + i, question_text: 'Вопрос ' + i }],
  })) as unknown as LoadedRound[]
  const game = { ...pack, rounds }
  expect(rounds.every((_, i) => canFinish(game, i))).toBe(true)
  expect(new Set(scenes(game).map(s => s.roundIdx)).size).toBe(rounds.length)
  expect(inspectGame(game).filter(p => p.uncertain || /расходится|вычислить/.test(p.text))).toEqual([])
  const bad = { ...r, settings: { pointsPerQuestion: Number.NaN } }
  expect(inspectGame({ ...pack, rounds: [bad] })).toContainEqual({ roundIdx: 0, text: 'Не удалось вычислить баллы за раунд' })
})

it('бумажный режим отмечает пропуск игр на телефонах, а обычная проверка не блокирует таймер 5 секунд', () => {
  expect(validatePack({ ...pack, rounds: [{ ...r, timer_seconds: 5 }] })).toEqual([])
  const paper = { ...pack, settings: { play_mode: 'paper' as const }, rounds: [
    { ...r, mechanic: 'race' as const, questions: [], settings: { courseSec: 121 } },
    { ...r, mechanic: 'melody' as const, questions: [], settings: { themes: [] } },
  ] }
  const notes = inspectGame(paper).map(n => n.text).join(' ')
  expect(notes).toMatch(/ставка с телефона/)
  expect(notes).toMatch(/недоступен с пульта/)
  expect(notes).toMatch(/Время дистанции/)
})

it('повтор буквы в порядке и устаревшие рамки ведут к правильному вопросу', () => {
  const broken: Question = { ...q, service: { layout: { question: {} } }, answer: { mode: 'order',
    choices: [{key:'А', text:'Раз'}, {key:'Б', text:'Два'}], correct_order: 'АА', display: [] } }
  const game = { ...pack, rounds: [{ ...r, questions: [broken] }] }
  expect(inspectGame(game)).toContainEqual(expect.objectContaining({ questionIdx: 0, text: expect.stringMatching(/ровно один/) }))
  expect(manualNotes(game)).toContainEqual(expect.objectContaining({ questionIdx: 0, text: expect.stringMatching(/устарела/) }))
})

it('каждый файл проверяется один раз, ошибка остаётся у всех использований и не выдаёт URL', async () => {
  const path = 'https://fixture.invalid/a.mp3?private=123'
  const game = { ...pack, settings: { bg_music: path }, rounds: [{ ...r, rules_audio: path, questions: [
    { ...q, media: { voice: path, question: ['clip.mp4', 'banner.webp'], answer: ['ok.png'] } },
  ] }] }
  const files = mediaList(game)
  expect(files.map(m => m.kind)).toEqual(['audio', 'video', 'image', 'image'])
  const probe = vi.fn(async (m: typeof files[number]) => m.path === path ? { text: 'нет ответа', uncertain: true } : null)
  const notes = await inspectMedia(files, new AbortController().signal, vi.fn(), probe)
  expect(probe).toHaveBeenCalledTimes(4)
  expect(notes).toHaveLength(3)
  expect(notes.every(n => n.uncertain)).toBe(true)
  expect(notes[notes.length - 1]?.questionIdx).toBe(0)
  expect(JSON.stringify(notes)).not.toContain('private')
})

it('остановка снимает очередь и не публикует незавершённый результат', async () => {
  const ctrl = new AbortController()
  const files = mediaList({ ...pack, rounds: [{ ...r, questions: [{ ...q, media: {
    question: Array.from({length: 10}, (_, i) => i + '.webp'),
  } }] }] })
  const probe = vi.fn(async () => { ctrl.abort(); return { text: 'нет ответа' } })
  expect(await inspectMedia(files, ctrl.signal, vi.fn(), probe)).toEqual([])
  expect(probe).toHaveBeenCalledTimes(1)
})
