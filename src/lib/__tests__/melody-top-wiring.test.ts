// Топ-ставки мелодии (10.91): предпросмотр редактора, проверки пакета, старые настройки играют как раньше
import { describe, it, expect } from 'vitest'
import { previewGameState, previewAnswers, previewTeams } from '../previewState'
import { validatePack } from '../validate'
import { starVisible, starMultFor } from '../melodyStars'
import { bidView, melodyRuleLines, melodyVoidNote } from '../melodyAuction'
import type { LoadedPack, LoadedRound } from '../packLoader'

const mel = (settings: Record<string, unknown>, rules: string[] = ['Ставки']): LoadedRound => ({
  id: 'r1', pack_id: 'p1', position: 1, mechanic: 'melody', title_lines: ['М'], rules, rules_audio: null,
  timer_seconds: 30, settings, off_scoreboard: false, answers_reveal: 'after_round', meta_line_override: null,
  status: 'ready', questions: [],
}) as unknown as LoadedRound
const pk = (rounds: LoadedRound[], play_mode = 'phones') => ({ id: 'p1', name: 'T', theme: 'classic', status: 'ready', settings: { play_mode }, rounds }) as unknown as LoadedPack
const tr = (n: number) => Array.from({ length: n }, () => ({ audio: 'a', correct: 'x' }))
const themes = [{ name: 'A', tracks: tr(3) }, { name: 'B', tracks: tr(2) }]

describe('предпросмотр: звезда и лот', () => {
  it('звезда открывается только со стадии «Показ ставок» — на ставках её нет', () => {
    const r = mel({ themes, starCount: 2, starMult: 3 })
    const at = (st: string) => previewGameState(pk([r]), r, 0, 0, st)
    const vis = (st: string) => { const g = at(st); return starVisible(g.melody!, g.round_number, g.game_id, '0-0') }
    expect(vis('bidding')).toBe(false)
    expect(vis('listen')).toBe(false)
    for (const st of ['bids', 'snippet', 'answering', 'reveal']) expect(vis(st), st).toBe(true)
    const g = at('bids'); expect(starMultFor(g.melody!, g.round_number, g.game_id, '0-0')).toBe(3)
  })
  it('правила включены: на «Показ ставок» есть лот с урезанной ставкой и совпавшими; выкл — лота нет', () => {
    const on = mel({ themes, topLimit: 'auto', voidTies: true })
    const g = previewGameState(pk([on]), on, 0, 0, 'bids')
    const m = g.melody!
    expect(m.order).toHaveLength(4)
    expect(m.lot?.capped).toHaveLength(1)
    expect(m.lot?.void).toHaveLength(2)
    expect(melodyVoidNote(m)).toBeTruthy()
    const teams = previewTeams()
    const bids = previewAnswers(on, 0, 'bids', teams, g.round_number)
    expect(bids.every(a => a.round_number === g.round_number)).toBe(true)
    expect(bids).toHaveLength(4)
    const capped = bidView(m, bids, m.lot!.capped[0])
    expect(capped).toMatchObject({ sec: 6, was: 2 })
    const off = mel({ themes })
    expect(previewGameState(pk([off]), off, 0, 0, 'bids').melody?.lot).toBeUndefined()
  })
  it('строки правил на приёме ставок только у включённых правил', () => {
    expect(melodyRuleLines(0, false)).toEqual([])
    expect(melodyRuleLines(3, false)).toHaveLength(1)
    expect(melodyRuleLines(3, true)).toHaveLength(2)
    expect(melodyRuleLines(0, true)).toHaveLength(1)
  })
})

describe('проверки пакета: топ-ставки и гашение', () => {
  const texts = (r: LoadedRound, mode = 'phones') => validatePack(pk([r], mode)).map(p => p.text).filter(t => t.startsWith('Мелодия'))
  it('старый раунд без настроек — ни одного нового замечания', () => {
    expect(texts(mel({ themes }))).toEqual([])
  })
  it('лимит больше числа треков — замечание', () => {
    // старое общее `topLimit` действует на оба значения — замечание по каждому
    expect(texts(mel({ themes, topLimit: 9 }, ['топ-ставки']))).toEqual([expect.stringContaining('«2 с»'), expect.stringContaining('«4 с»')])
    expect(texts(mel({ themes, topLimit2: 2, topLimit4: 9 }, ['топ-ставки']))).toEqual([expect.stringContaining('«4 с»')])
    expect(texts(mel({ themes, topLimit: 5 }, ['топ-ставки']))).toEqual([])      // ровно по числу треков — можно
  })
  it('на бумаге правила не действуют — замечание', () => {
    expect(texts(mel({ themes, topLimit: 'auto', voidTies: true }, ['топ-ставки гасятся']), 'paper')).toEqual([expect.stringContaining('на бумаге')])
  })
  it('включено, а в правилах про это нет — замечание на каждое правило', () => {
    const t = texts(mel({ themes, topLimit: 'auto', voidTies: true }, ['Ставки секундами']))
    expect(t).toHaveLength(2)
    expect(texts(mel({ themes, topLimit: 'auto', voidTies: true }, ['Топ-ставки 2 и 4 сек', 'Совпавшие ставки гасятся']))).toEqual([])
  })
})
