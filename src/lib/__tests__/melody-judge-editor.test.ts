// Автопроверка мелодии, этап Б2 (10.113): настройки раунда, проверки пакета, правила, предпросмотр, перенос варианта вместе с треком
import { describe, it, expect } from 'vitest'
import { validatePack } from '../validate'
import { generateRoundRules, MELODY_JUDGE_RULE, mergeRules } from '../roundRules'
import { previewStages, previewGameState, previewAnswers, previewTeams } from '../previewState'
import { moveTrack } from '../trackMove'
import type { LoadedPack, LoadedRound } from '../packLoader'

type Track = { audio: string; correct: string; accept?: string[] }
const mel = (settings: Record<string, unknown>, rules: string[] = ['Правила']): LoadedRound => ({
  id: 'r1', pack_id: 'p1', position: 1, mechanic: 'melody', title_lines: ['М'], rules, rules_audio: null,
  timer_seconds: 30, settings, off_scoreboard: false, answers_reveal: 'after_round', meta_line_override: null,
  status: 'ready', questions: [],
}) as unknown as LoadedRound
const pk = (r: LoadedRound) => ({ id: 'p1', name: 'T', theme: 'classic', status: 'ready', settings: { play_mode: 'phones' }, rounds: [r] }) as unknown as LoadedPack
const t = (correct: string, accept?: string[]): Track => ({ audio: 'a.mp3', correct, ...(accept ? { accept } : {}) })
const problems = (settings: Record<string, unknown>) => validatePack(pk(mel(settings))).map(p => p.text).filter(x => x.startsWith('Мелодия'))

describe('проверка пакета: автопроверка мелодии', () => {
  it('выключена (по умолчанию) — новых замечаний нет, даже на «Исполнитель — Песня» латиницей', () => {
    expect(problems({ themes: [{ name: 'A', tracks: [t('Queen — Bohemian Rhapsody')] }] })).toEqual([])
  })
  it('включена, «целиком»: тире без вариантов — замечание; с вариантом — нет', () => {
    const on = (tracks: Track[], extra = {}) => problems({ autoJudge: true, themes: [{ name: 'A', tracks }], ...extra })
    expect(on([t('Кино — Группа крови')]).some(x => /двух частей/.test(x))).toBe(true)
    expect(on([t('Кино — Группа крови', ['Кино'])]).some(x => /двух частей/.test(x))).toBe(false)
    expect(on([t('Кино — Группа крови')], { judgeParts: 'any' }).some(x => /двух частей/.test(x))).toBe(false)
  })
  it('латиница без кириллического варианта — одно сводное замечание со списком треков', () => {
    const p = problems({ autoJudge: true, themes: [{ name: 'A', tracks: [t('Queen'), t('Кино'), t('Pink Floyd', ['Пинк Флойд']), t('ABBA')] }] })
    const lat = p.filter(x => /латиницей/.test(x))
    expect(lat).toHaveLength(1)
    expect(lat[0]).toContain('1-1')
    expect(lat[0]).toContain('1-4')
    expect(lat[0]).not.toContain('1-3')
  })
  it('вариант одного трека подходит другому — замечание с адресами', () => {
    const p = problems({ autoJudge: true, themes: [{ name: 'A', tracks: [t('Кино'), t('Агата Кристи', ['Kino'])] }] })
    expect(p.some(x => /засчитался бы и на треке/.test(x))).toBe(true)
  })
  it('чистый раунд с вариантами — без замечаний автопроверки', () => {
    const p = problems({ autoJudge: true, themes: [{ name: 'A', tracks: [t('Кино'), t('Агата Кристи'), t('Людмила Гурченко', ['Гурченко'])] }] })
    expect(p).toEqual([])
  })
})

describe('правила раунда: строка про автопроверку', () => {
  const lines = (settings: Record<string, unknown>) => generateRoundRules({ mechanic: 'melody', timer_seconds: 30, settings }).map(l => l.text)
  it('включена — строка есть; выключена — нет', () => {
    expect(lines({ autoJudge: true })).toContain(MELODY_JUDGE_RULE)
    expect(lines({})).not.toContain(MELODY_JUDGE_RULE)
    expect(lines({ autoJudge: false })).not.toContain(MELODY_JUDGE_RULE)
  })
  it('«дописать недостающие» не дублирует строку, если ведущий уже написал про опечатки по-своему', () => {
    const gen = generateRoundRules({ mechanic: 'melody', timer_seconds: 30, settings: { autoJudge: true } })
    const out = mergeRules(['Пишите без опечаток! (они прощаются)'], gen, 'append')
    expect(out.filter(x => /опечатк/i.test(x))).toHaveLength(1)
    expect(mergeRules([], gen, 'append')).toContain(MELODY_JUDGE_RULE)
  })
})

describe('предпросмотр: стадия «Проверка ответа»', () => {
  const r = mel({ autoJudge: true, themes: [{ name: 'A', tracks: [t('Кино')] }] })
  it('есть только при включённой автопроверке', () => {
    expect(previewStages('melody', r.settings).some(s => s.key === 'answering-check')).toBe(true)
    expect(previewStages('melody', {}).some(s => s.key === 'answering-check')).toBe(false)
    expect(previewStages('melody').some(s => s.key === 'answering-check')).toBe(false)
  })
  it('стадия игры — «answering» с вердиктом «сомнительно» для первой команды; ответ фиктивный', () => {
    const g = previewGameState(pk(r), r, 0, 0, 'answering-check')
    expect(g.melody?.stage).toBe('answering')
    expect(g.melody?.judge?.verdict).toBe('maybe')
    expect(g.game_id).toBe('')
    const teams = previewTeams()
    expect(g.melody?.judge?.team).toBe(teams[0].id)
    const a = previewAnswers(r, 0, 'answering-check', teams, g.round_number)
    expect(a[0].round_number).toBe(g.round_number)
    expect(a).toHaveLength(1)
    expect(a[0].team_id).toBe(teams[0].id)
    expect(a[0].game_id).toBe('')
  })
  it('обычная стадия «Ответ» вердикта не получает', () => {
    expect(previewGameState(pk(r), r, 0, 0, 'answering').melody?.judge).toBeUndefined()
  })
})

describe('перенос треков не теряет варианты', () => {
  it('moveTrack переносит запись трека целиком, включая accept', () => {
    const themes = [{ name: 'A', tracks: [t('Кино', ['Kino']), t('ABBA')] }, { name: 'B', tracks: [t('Queen', ['Квин'])] }]
    const out = moveTrack(themes, { ti: 1, i: 0 }, { ti: 0, i: 0 })
    expect(out[0].tracks[0]).toEqual({ audio: 'a.mp3', correct: 'Queen', accept: ['Квин'] })
    expect(out[0].tracks[1].accept).toEqual(['Kino'])
  })
})
