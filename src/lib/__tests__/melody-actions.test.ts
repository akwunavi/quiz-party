import { MELODY_LISTEN_SEC } from '../melodyCue'
import { describe, it, expect } from 'vitest'
import {
  melodySpin, melodyPick, melodyPlaySnippet, melodyAcceptAnswer, melodyClose, melodyPass, melodyRevealMiss, melodySpinPath, melodySpinAt, melodySpinSeed,
  melodyReveal, melodyToBoard, melodyPoints, melodyIdle, melodyFree, melodyKeys,
  melodyDeadline, melodyPreviewCeiling, melodyRandomStart,
  melodyMatches, guardMelody, melodyOrderFromBids, melodyBidSec,
  melodyPlaySnippetIfFresh, melodyEmergencyClose,
} from '../melody'
import type { MelodyState } from '../../types/quiz'

const themes = [{ tracks: [0, 1, 2] }, { tracks: [0, 1] }]
const T0 = Date.parse('2026-09-07T20:00:00.000Z')

describe('мелодия: доска', () => {
  it('ключи идут «тема-трек» по всем темам', () => {
    expect(melodyKeys(themes)).toEqual(['0-0', '0-1', '0-2', '1-0', '1-1'])
  })

  it('отыгранные ключи из свободных выпадают', () => {
    expect(melodyFree(themes, ['0-1', '1-0'])).toEqual(['0-0', '0-2', '1-1'])
  })

  it('доска активна на пустом состоянии, idle и done', () => {
    expect(melodyIdle({})).toBe(true)
    expect(melodyIdle({ stage: 'idle' })).toBe(true)
    expect(melodyIdle({ stage: 'done' })).toBe(true)
    expect(melodyIdle({ stage: 'bidding' })).toBe(false)
    expect(melodyIdle({ stage: 'reveal' })).toBe(false)
  })
})

describe('мелодия: рулетка', () => {
  it('несколько свободных треков — крутим барабан', () => {
    const n = melodySpin({ played: ['0-0'] }, '1-1', 4, 5, 30, T0)
    expect(n.stage).toBe('spinning')
    expect(n.key).toBe('1-1')
    expect(n.deadline).toBe(melodyDeadline(5, T0))
  })

  it('свободна одна плитка — крутить нечего, открываем сразу', () => {
    const n = melodySpin({}, '1-1', 1, 5, 30, T0)
    expect(n.stage).toBe('listen')
    expect(n.deadline).toBe(melodyDeadline(MELODY_LISTEN_SEC, T0))
  })

  it('барабан не крутится дольше восьми секунд', () => {
    const n = melodySpin({}, '0-0', 5, 30, 30, T0)
    expect(n.deadline).toBe(melodyDeadline(8, T0))
  })

  it('длительность барабана пишется в состояние — все экраны крутят одинаково (9.76)', () => {
    expect(melodySpin({}, '0-0', 5, 30, 30, T0).spinMs).toBe(8000)
    expect(melodySpin({}, '0-0', 5, 5, 30, T0).spinMs).toBe(5000)
  })

  it('очередь прошлого трека сбрасывается', () => {
    const n = melodySpin({ order: ['a', 'b'], turn: 1, chooser: 'a' }, '0-0', 3, 5, 30, T0)
    expect(n.order).toBeUndefined()
    expect(n.turn).toBe(0)
    expect(n.chooser).toBeUndefined()
  })

  it('выбирает случайную точку старта в пределах melodyPreviewCeiling(trackSec)', () => {
    for (let i = 0; i < 50; i++) {
      const n = melodySpin({}, '0-0', 5, 5, 30, T0)
      expect(n.startSec).toBeGreaterThanOrEqual(0)
      expect(n.startSec).toBeLessThanOrEqual(20) // 30 − максимальная ставка (10)
    }
  })
})

describe('мелодия: ручной выбор плитки (Р2)', () => {
  it('открывает трек сразу в listen со случайной точкой старта', () => {
    const n = melodyPick({ order: ['a'], turn: 1, chooser: 'x' }, '1-0', 30, T0)
    expect(n.stage).toBe('listen')
    expect(n.key).toBe('1-0')
    expect(n.deadline).toBe(melodyDeadline(MELODY_LISTEN_SEC, T0))
    expect(n.order).toBeUndefined()
    expect(n.turn).toBe(0)
    expect(n.chooser).toBeUndefined()
    expect(n.startSec).toBeGreaterThanOrEqual(0)
    expect(n.startSec).toBeLessThanOrEqual(20)
  })
})

describe('мелодия: окно случайного старта отрывка', () => {
  it('номинальные 30 секунд трека → потолок 20 (запас под ставку до 10 сек)', () => {
    expect(melodyPreviewCeiling(30)).toBe(20)
  })

  it('короче номинала (реальная длительность известна) → потолок ужимается', () => {
    expect(melodyPreviewCeiling(30, 22)).toBe(12)
  })

  it('длиннее номинала — не даём потолку вырасти сверх настройки раунда', () => {
    expect(melodyPreviewCeiling(30, 90)).toBe(20)
  })

  it('трек короче максимальной ставки — потолок не уходит в минус', () => {
    expect(melodyPreviewCeiling(8)).toBe(0)
    expect(melodyPreviewCeiling(30, 4)).toBe(0)
  })

  it('без реальной длительности (undefined/0/NaN) — доверяем номиналу', () => {
    expect(melodyPreviewCeiling(30, 0)).toBe(20)
    expect(melodyPreviewCeiling(30, undefined)).toBe(20)
  })

  it('melodyRandomStart не выходит за потолок и не уходит в минус', () => {
    for (let i = 0; i < 50; i++) {
      const r = melodyRandomStart(20)
      expect(r).toBeGreaterThanOrEqual(0)
      expect(r).toBeLessThan(20)
    }
    expect(melodyRandomStart(0)).toBe(0)
  })
})

describe('мелодия: ход трека', () => {
  it('ставка уходит в snippetSec, без ставки — пять секунд', () => {
    expect(melodyPlaySnippet({ stage: 'bids' }, 4).snippetSec).toBe(4)
    expect(melodyPlaySnippet({ stage: 'bids' }, 0).snippetSec).toBe(5)
    expect(melodyPlaySnippet({ stage: 'bids' }, 4).deadline).toBeUndefined()
  })

  it('приём ответа ставит окно на answerSec', () => {
    const n = melodyAcceptAnswer({ stage: 'snippet' }, 30, T0)
    expect(n.stage).toBe('answering')
    expect(n.deadline).toBe(melodyDeadline(30, T0))
  })
})

describe('мелодия: закрытие трека', () => {
  const base: MelodyState = { key: '0-2', stage: 'bids', played: ['0-0'], deadline: 'x' }

  it('закрытие уводит трек в отыгранные и снимает дедлайн', () => {
    const n = melodyClose(base)
    expect(n.stage).toBe('done')
    expect(n.played).toEqual(['0-0', '0-2'])
    expect(n.deadline).toBeUndefined()
  })

  it('повторное закрытие не задваивает ключ', () => {
    expect(melodyClose(melodyClose(base)).played).toEqual(['0-0', '0-2'])
  })

  it('без выбранного трека список отыгранных не меняется', () => {
    expect(melodyClose({ played: ['0-0'] }).played).toEqual(['0-0'])
  })
})

describe('мелодия: передача хода', () => {
  it('первая команда промахнулась, есть вторая — ход уходит ей', () => {
    const n = melodyPass({ key: '0-1', stage: 'answering', order: ['a', 'b'], turn: 0 })
    expect(n.stage).toBe('passed')
    expect(n.turn).toBe(1)
  })

  // 9.76: никто не угадал — ответ всё равно показывается залу (стадия
  // reveal без победителя), а не трек закрывается молча
  it('промахнулась вторая — показываем ответ без победителя', () => {
    const n = melodyPass({ key: '0-1', stage: 'passed', order: ['a', 'b'], turn: 1 })
    expect(n.stage).toBe('reveal')
    expect(n.wonTeam).toBeUndefined()
    expect(n.wonPts).toBe(0)
    expect(n.played).toEqual(['0-1'])
  })

  it('передавать некому (одна команда) — показываем ответ без победителя', () => {
    const n = melodyPass({ key: '0-1', stage: 'answering', order: ['a'], turn: 0 })
    expect(n.stage).toBe('reveal')
    expect(n.wonTeam).toBeUndefined()
  })

  it('ставок нет / трек пропущен — тоже показываем ответ', () => {
    const n = melodyRevealMiss({ key: '0-3', stage: 'bids', order: [], played: ['0-0'], deadline: 'x' })
    expect(n.stage).toBe('reveal')
    expect(n.wonTeam).toBeUndefined()
    expect(n.deadline).toBeUndefined()
    expect(n.played).toEqual(['0-0', '0-3'])
  })

  it('аварийное «Закрыть» по-прежнему закрывает сразу, без экрана ответа', () => {
    const n = melodyEmergencyClose('0-1')({ key: '0-1', stage: 'answering', order: ['a'] })
    expect(n?.stage).toBe('done')
  })
})

describe('мелодия: барабан рулетки (9.83 — случайные прыжки)', () => {
  it('останавливается ровно на выбранной плитке при любом размере доски', () => {
    for (const len of [2, 3, 5, 12, 30]) {
      for (let target = 0; target < len; target++) {
        for (const ms of [2000, 5000, 8000]) {
          const sp = melodySpinPath(len, target, ms, melodySpinSeed(`${len}-${target}-${ms}`))
          expect(melodySpinAt(sp, ms)).toBe(target)
          expect(melodySpinAt(sp, 1e9)).toBe(target)
        }
      }
    }
  })

  it('прыжки случайные, а не по порядку: одна плитка не горит два раза подряд', () => {
    const sp = melodySpinPath(12, 7, 5000, melodySpinSeed('a'))
    const seq = [sp.path0, ...sp.path]
    for (let i = 1; i < seq.length; i++) expect(seq[i]).not.toBe(seq[i - 1])
    // «по порядку» дал бы шаг +1 почти всегда — у случайного пути таких мало
    const consecutive = seq.slice(1).filter((v, i) => v === (seq[i] + 1) % 12).length
    expect(consecutive).toBeLessThan(seq.length / 2)
  })

  it('замедляется к концу, финал — заметно до конца стадии', () => {
    const { times } = melodySpinPath(12, 7, 5000, 1)
    for (let i = 1; i < times.length; i++) expect(times[i]).toBeGreaterThan(times[i - 1])
    expect(times[times.length - 1] - times[times.length - 2]).toBeGreaterThan((times[1] - times[0]) * 3)
    expect(times[times.length - 1]).toBeLessThanOrEqual(5000 - 500)
  })

  it('одно зерно — один путь на всех экранах', () => {
    const s = melodySpinSeed('1-2|1759500000000')
    expect(melodySpinPath(9, 4, 5000, s)).toEqual(melodySpinPath(9, 4, 5000, s))
  })

  it('до старта подсвечена не цель, одна плитка — крутить нечего', () => {
    const sp = melodySpinPath(5, 3, 5000, 7)
    expect(melodySpinAt(sp, 0)).not.toBe(3)
    expect(melodySpinPath(1, 0, 5000, 7).times).toEqual([])
  })
})

describe('мелодия: очки и результат', () => {
  it('быстрая ставка дороже медленной, передача хода — половина балла', () => {
    expect(melodyPoints(2, true)).toBe(2)
    expect(melodyPoints(5, true)).toBe(2)
    expect(melodyPoints(6, true)).toBe(1)
    expect(melodyPoints(10, true)).toBe(1)
    expect(melodyPoints(3, false)).toBe(0.5)
  })

  it('reveal закрывает трек как отыгранный и помнит, кто забрал', () => {
    const n = melodyReveal({ key: '1-0', stage: 'answering', played: [] }, 2, 'team-1')
    expect(n.stage).toBe('reveal')
    expect(n.played).toEqual(['1-0'])
    expect(n.wonPts).toBe(2)
    expect(n.wonTeam).toBe('team-1')
  })

  it('с экрана результата возвращаемся к доске, не трогая отыгранные', () => {
    const n = melodyToBoard({ key: '1-0', stage: 'reveal', played: ['1-0'] })
    expect(n.stage).toBe('done')
    expect(n.played).toEqual(['1-0'])
  })
})

// ═══ 9.61 (HANDOFF §3bw): условия для CAS-записи (lib/sessionBag.ts) ═══
describe('мелодия: melodyMatches/guardMelody (условия для CAS)', () => {
  it('совпадает: тот же key и стадия входит в список ожидаемых', () => {
    const cur: MelodyState = { key: '0-1', stage: 'bids', turn: 0 }
    expect(melodyMatches(cur, { key: '0-1', stage: 'bids' })).toBe(true)
    expect(melodyMatches(cur, { key: '0-1', stage: ['bidding', 'bids'] })).toBe(true)
  })

  it('не совпадает: другой key, другая стадия или другой turn', () => {
    const cur: MelodyState = { key: '0-1', stage: 'bids', turn: 1 }
    expect(melodyMatches(cur, { key: '0-2', stage: 'bids' })).toBe(false)
    expect(melodyMatches(cur, { key: '0-1', stage: 'snippet' })).toBe(false)
    expect(melodyMatches(cur, { key: '0-1', stage: 'bids', turn: 0 })).toBe(false)
  })

  it('guardMelody: пишет только когда условие держится, иначе null (не откатывает)', () => {
    const fn = guardMelody({ key: '0-1', stage: 'bids' }, cur => ({ ...cur, stage: 'snippet' }))
    expect(fn({ key: '0-1', stage: 'bids' })?.stage).toBe('snippet')
    // кто-то уже увёл игру дальше — не пишем, не откатываем на bids
    expect(fn({ key: '0-1', stage: 'snippet' })).toBeNull()
    expect(fn({ key: '0-2', stage: 'bids' })).toBeNull()
  })

  it('guardMelody идемпотентен, если переход-функция идемпотентна: повторный вызов ' +
    'на уже применённом состоянии не пишет снова', () => {
    // условие проверяет 'bids' — как только применили переход (стадия стала
    // 'snippet'), условие больше не совпадает, повтор возвращает null
    const fn = guardMelody({ key: '0-1', stage: 'bids' }, cur => ({ ...cur, stage: 'snippet' }))
    const once = fn({ key: '0-1', stage: 'bids' })
    expect(once).not.toBeNull()
    expect(fn(once!)).toBeNull()
  })
})

describe('мелодия: melodyOrderFromBids', () => {
  it('меньшая ставка играет раньше', () => {
    const bids = [
      { team_id: 'a', answer_text: '8', updated_at: 't1' },
      { team_id: 'b', answer_text: '3', updated_at: 't2' },
    ]
    expect(melodyOrderFromBids(bids, ['a', 'b'])).toEqual(['b', 'a'])
  })

  it('при равенстве секунд решает время ставки (кто раньше поставил)', () => {
    const bids = [
      { team_id: 'a', answer_text: '5', updated_at: '2026-01-01T00:00:02.000Z' },
      { team_id: 'b', answer_text: '5', updated_at: '2026-01-01T00:00:01.000Z' },
    ]
    expect(melodyOrderFromBids(bids, ['a', 'b'])).toEqual(['b', 'a'])
  })

  it('команды без ставки уходят в конец очереди, не выпадают совсем', () => {
    const bids = [{ team_id: 'a', answer_text: '4', updated_at: 't1' }]
    expect(melodyOrderFromBids(bids, ['a', 'b', 'c'])).toEqual(['a', 'b', 'c'])
  })
})

describe('мелодия: melodyBidSec — секунды по ставке ТЕКУЩЕГО (турна) в order', () => {
  it('берёт ставку команды на позиции m.turn в m.order', () => {
    const bids = [
      { team_id: 'a', answer_text: '7' },
      { team_id: 'b', answer_text: '4' },
    ]
    expect(melodyBidSec(bids, { order: ['b', 'a'], turn: 0 })).toBe(4)
    expect(melodyBidSec(bids, { order: ['b', 'a'], turn: 1 })).toBe(7)
  })

  it('нет ставки/нет текущей команды — 0', () => {
    expect(melodyBidSec([], { order: [], turn: 0 })).toBe(0)
  })
})

// ═══ 9.62 (ревью, HANDOFF §3bx, находка 4): «Играем N сек» — не писать по
// ЯВНО устаревшим локальным bids ═══
describe('мелодия: melodyPlaySnippetIfFresh — защита от устаревших ЛОКАЛЬНЫХ bids (находка 4)', () => {
  it('лидер свежего order есть в локальных bids — считает секунды и пишет как обычно', () => {
    const bids = [{ team_id: 'a', answer_text: '7' }, { team_id: 'b', answer_text: '4' }]
    const cur = { order: ['b', 'a'], turn: 0 }
    const n = melodyPlaySnippetIfFresh(cur, bids)
    expect(n).not.toBeNull()
    expect(n!.stage).toBe('snippet')
    expect(n!.snippetSec).toBe(4) // ставка команды 'b' — лидера очереди
  })

  // Сценарий из находки 4: команда меняет ставку 7→3 ПОСЛЕ дедлайна,
  // проектор пересобирает order по СВЕЖИМ данным, но ПУЛЬТ (независимый
  // REST-поллер) ещё не увидел нового лидера в своих локальных bids —
  // жмёт "Играем N сек" по старым данным. Раньше секунды считались бы по
  // случайно найденной/нулевой ставке; теперь запись просто не проходит.
  it('лидера свежего order НЕТ в локальных bids (устарели) — не пишет вовсе', () => {
    const staleBids = [{ team_id: 'a', answer_text: '7' }] // команда 'b' ещё не видна пульту
    const cur = { order: ['b', 'a'], turn: 0 } // но свежий order уже знает про 'b'
    expect(melodyPlaySnippetIfFresh(cur, staleBids)).toBeNull()
  })

  it('нет лидера (order пуст) — не падает, ведёт себя как melodyBidSec(0)', () => {
    const n = melodyPlaySnippetIfFresh({ order: [], turn: 0 }, [])
    expect(n).not.toBeNull()
    expect(n!.snippetSec).toBe(5) // дефолт без ставки
  })
})

// ═══ 9.62 (ревью, HANDOFF §3bx, находка 5): аварийное «Закрыть» — любая
// активная стадия ТОГО ЖЕ трека, не конкретно та, что была на клике ═══
describe('мелодия: melodyEmergencyClose — закрывает при ЛЮБОЙ активной стадии (находка 5)', () => {
  it('закрывает трек на стадии, отличной от той, что читал ведущий на клике', () => {
    const close = melodyEmergencyClose('0-0')
    // ведущий кликнул на 'listen', confirm() провис — стадия уже 'bidding'
    const n = close({ key: '0-0', stage: 'bidding' })
    expect(n).not.toBeNull()
    expect(n!.stage).toBe('done')
  })

  it('не закрывает чужой трек (другой key)', () => {
    const close = melodyEmergencyClose('0-0')
    expect(close({ key: '1-1', stage: 'bidding' })).toBeNull()
  })

  it('не пишет на idle/done — нечего закрывать', () => {
    const close = melodyEmergencyClose('0-0')
    expect(close({ key: '0-0', stage: 'idle' })).toBeNull()
    expect(close({ key: '0-0', stage: 'done' })).toBeNull()
    expect(close({ key: '0-0' })).toBeNull()
  })
})

describe('мелодия: рулетка на двух свободных плитках (ревью 9.83)', () => {
  it('подсветка не стоит на месте перед финалом ни при какой длительности', () => {
    for (const ms of [2000, 3000, 4000, 5000, 6000, 8000]) {
      for (const t of [0, 1]) {
        const sp = melodySpinPath(2, t, ms, melodySpinSeed(`${ms}-${t}`))
        const seq = [sp.path0, ...sp.path]
        for (let i = 1; i < seq.length; i++) expect(seq[i]).not.toBe(seq[i - 1])
        expect(melodySpinAt(sp, ms)).toBe(t)
      }
    }
  })
})

it('при равных ставках решает серверное время с микросекундами, даже если часы телефонов расходятся', () => {
  const bids = [
    {team_id:'a',answer_text:'4',updated_at:'2026-01-01T00:00:01Z',accepted_at:'2026-01-01T00:00:04.000002Z'},
    {team_id:'b',answer_text:'4',updated_at:'2026-01-01T00:00:07Z',accepted_at:'2026-01-01T00:00:04.000001Z'},
  ]
  expect(melodyOrderFromBids(bids, ['a','b'])).toEqual(['b','a'])
  const same = bids.map(b => ({...b,accepted_at:bids[0].accepted_at}))
  expect(melodyOrderFromBids(same, ['a','b'])).toEqual(melodyOrderFromBids([...same].reverse(), ['b','a']))
  expect(melodyOrderFromBids(bids, ['a','c'])).toEqual(['a','c'])
})
