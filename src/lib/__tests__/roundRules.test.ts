import { describe, it, expect } from 'vitest'
import { generateRoundRules, mergeRules, moveRule, rulesMention } from '../roundRules'
import { MELODY_POINTS_LINE, MELODY_VOID_RULE, MELODY_TOP_RULE, MELODY_TOP_RULE_AUTO, melodyRuleLines, melodyTopRuleText } from '../melodyAuction'
import { STAKES_PENALTY_RULE } from '../stakesPenalty'

const mel = (settings: object) => ({ mechanic: 'melody', timer_seconds: 0, settings })

describe('«Сгенерировать правила»', () => {
  it('мелодия: тексты — те же константы, что и на экране приёма ставок (один источник)', () => {
    const lines = generateRoundRules(mel({ topLimit: 2, voidTies: true, starCount: 2, starMult: 3 })).map(l => l.text)
    expect(lines).toContain(MELODY_POINTS_LINE)
    for (const l of melodyRuleLines(2, true)) expect(lines).toContain(l)
    expect(lines).toContain(MELODY_TOP_RULE(2))
    expect(lines).toContain(MELODY_VOID_RULE)
    expect(lines.some(l => /×3/.test(l) && /Звёздных плиток в раунде — 2/.test(l))).toBe(true)
  })
  it('мелодия: правила выключены — строк про топ/гашение/звёзды нет; «авто» — текст без числа', () => {
    const off = generateRoundRules(mel({})).map(l => l.topic)
    expect(off).not.toContain('top'); expect(off).not.toContain('void'); expect(off).not.toContain('stars')
    expect(generateRoundRules(mel({ topLimit: 'auto' })).find(l => l.topic === 'top')?.text).toBe(MELODY_TOP_RULE_AUTO)
    expect(melodyTopRuleText(0)).toBeNull()
  })
  it('ставки: уникальные со штрафом / свободные; обычный — время и балл; спринт — значения по умолчанию', () => {
    const st = generateRoundRules({ mechanic: 'stakes_unique', timer_seconds: 30, settings: { stakesValues: [0, 1, 2], penalizeMissingStakes: true } })
    expect(st.map(l => l.text)).toContain(STAKES_PENALTY_RULE)
    expect(st.find(l => l.topic === 'time')?.text).toBe('Время на вопрос — 30 сек.')
    expect(generateRoundRules({ mechanic: 'stakes_unique', timer_seconds: 30, settings: { stakesValues: [0, 1] } }).some(l => l.topic === 'penalty')).toBe(false)
    expect(generateRoundRules({ mechanic: 'standard', timer_seconds: 0, settings: { pointsPerQuestion: 3 } })[0].text).toBe('Верный ответ — 3 балл.')
    expect(generateRoundRules({ mechanic: 'sprint', timer_seconds: 120, settings: {} }).map(l => l.text).join(' ')).toMatch(/2 балла.*5 баллов/)
  })
  it('неизвестная механика без таймера — пусто', () => { expect(generateRoundRules({ mechanic: 'zzz', timer_seconds: 0 })).toEqual([]) })
})

describe('слияние с ручными строками', () => {
  const gen = generateRoundRules(mel({ topLimit: 2, voidTies: true }))
  it('«заменить» — только сгенерированные', () => {
    expect(mergeRules(['моё'], gen, 'replace')).toEqual(gen.map(g => g.text))
  })
  it('«дописать» — ручные остаются первыми; темы, уже упомянутые вручную, не дублируются; повтор ничего не добавляет', () => {
    const mine = ['Своё правило', 'У вас не больше трёх топ-ставки на раунд', 'Совпавшие ставки сгорают (погашены)']
    const out = mergeRules(mine, gen, 'append')
    expect(out.slice(0, 3)).toEqual(mine)
    expect(out.some(r => r === MELODY_VOID_RULE)).toBe(false)
    expect(out.some(r => r === MELODY_TOP_RULE(2))).toBe(false)
    expect(out).toContain(MELODY_POINTS_LINE)
    expect(mergeRules(out, gen, 'append')).toEqual(out)
  })
  it('пустые строки отбрасываются', () => { expect(mergeRules(['', '  '], [], 'append')).toEqual([]) })
  it('rulesMention — по теме', () => {
    expect(rulesMention(['Топ-ставки у каждой команды'], 'top')).toBe(true)
    expect(rulesMention(['Просто'], 'void')).toBe(false)
  })
})

describe('порядок строк правил', () => {
  it('moveRule: вверх/вниз/границы, ничего не теряется', () => {
    expect(moveRule(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b'])
    expect(moveRule(['a', 'b', 'c'], 0, 1)).toEqual(['b', 'a', 'c'])
    expect(moveRule(['a', 'b', 'c'], 0, 99)).toEqual(['b', 'c', 'a'])
    expect(moveRule(['a'], 5, 0)).toEqual(['a'])
  })
})
