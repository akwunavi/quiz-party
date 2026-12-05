// Подключения звёзд и «наоборот»: редактор (галочка), предпросмотр, резервная презентация
import { describe, it, expect } from 'vitest'
import { reverseAllowed, hasQuestionAudio } from '../questionFields'
import { previewGameState } from '../previewState'
import { starMultFor, starsOn } from '../melodyStars'
import { buildSlidePlan } from '../pptxExport'
import type { LoadedPack, LoadedRound } from '../packLoader'
import type { MechanicKey, Question } from '../../types/quiz'

const mel = (settings: Record<string, unknown>): LoadedRound => ({
  id: 'r1', pack_id: 'p1', position: 1, mechanic: 'melody', title_lines: ['М'], rules: [], rules_audio: null,
  timer_seconds: 30, settings, off_scoreboard: false, answers_reveal: 'after_round', meta_line_override: null,
  status: 'ready', questions: [],
}) as unknown as LoadedRound
const pk = (rounds: LoadedRound[]) => ({ id: 'p1', name: 'T', theme: 'classic', status: 'ready', settings: {}, rounds }) as unknown as LoadedPack
const themes = [{ name: 'A', tracks: [{ audio: 'a', correct: 'x' }, { audio: 'b', correct: 'y' }, { audio: 'c', correct: 'z' }] },
  { name: 'B', tracks: [{ audio: 'd', correct: 'w' }, { audio: 'e', correct: 'v' }] }]

describe('«наоборот» в редакторе: когда галочка видна', () => {
  it('есть аудио + обычная механика — видна', () => {
    for (const m of ['standard', 'test_stop', 'rebus', 'stakes_unique', 'stakes_free', 'thematic_x2', 'crossword', 'anagram'] as MechanicKey[])
      expect(reverseAllowed(m, ['pack/a.mp3'])).toBe(true)
  })
  it('нет аудио (картинки, видео) — не видна', () => {
    expect(reverseAllowed('standard', ['pack/a.png', 'pack/b.mp4'])).toBe(false)
    expect(reverseAllowed('standard', [])).toBe(false)
    expect(reverseAllowed('standard', undefined)).toBe(false)
  })
  it('«Угадай мелодию» и механики с чужим звуком — не видна даже с аудио', () => {
    for (const m of ['melody', 'jeopardy', 'blitz', 'race', 'sprint', 'four_pics'] as MechanicKey[])
      expect(reverseAllowed(m, ['pack/a.mp3'])).toBe(false)
  })
  it('распознаёт wav/m4a/ogg так же, как проектор', () => {
    for (const e of ['mp3', 'wav', 'm4a', 'ogg', 'MP3']) expect(hasQuestionAudio([`x.${e}`])).toBe(true)
    expect(hasQuestionAudio(['x.mp4'])).toBe(false)
  })
})

describe('предпросмотр «Угадай мелодию» показывает звёзды из настроек', () => {
  it('N звёзд, множитель, привязка к раунду предпросмотра и пустой игре', () => {
    const r = mel({ themes, starCount: 2, starMult: 3 })
    const gs = previewGameState(pk([r]), r, 0, 0, 'bidding')
    expect(gs.melody?.stars).toMatchObject({ round: 0, game: '', mult: 3, keys: ['0-0', '0-1'] })
    expect(starMultFor(gs.melody!, gs.round_number, gs.game_id, '0-0')).toBe(3)
    expect(starsOn(gs.melody!, gs.round_number, gs.game_id, 0)).toBe(true)
  })
  it('на доске (без стадии) тоже; без настройки звёзд нет; число зажато числом плиток', () => {
    const r = mel({ themes, starCount: 99 })
    expect(previewGameState(pk([r]), r, 0, 0).melody?.stars?.keys).toHaveLength(5)
    const none = mel({ themes })
    expect(previewGameState(pk([none]), none, 0, 0).melody?.stars).toBeUndefined()
  })
})

describe('резервная презентация и «наоборот»', () => {
  const q = (reverse: boolean): Question => ({
    id: 'q1', round_id: 'r1', position: 0, question_text: 'Что за песня?',
    media: { question: ['pack/song.mp3', 'pack/pic.png'], answer: [], reverse },
    answer: { mode: 'free_text', correct: 'да', display: 'да' }, answer_note: null, service: {},
    is_final_question: false, status: 'ready', hidden: false,
  })
  const std = (reverse: boolean) => ({ ...mel({}), mechanic: 'standard', questions: [q(reverse)] }) as unknown as LoadedRound
  const mediaOf = (reverse: boolean) => buildSlidePlan(pk([std(reverse)])).slides.flatMap(s => s.media ?? [])
  it('прямой звук в презентацию кладётся, «наоборот» — нет (картинка остаётся)', () => {
    expect(mediaOf(false).some(m => m.kind === 'audio')).toBe(true)
    const rev = mediaOf(true)
    expect(rev.some(m => m.kind === 'audio')).toBe(false)
    expect(rev.some(m => m.kind === 'image')).toBe(true)
  })
})
