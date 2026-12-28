// ═══ Банк «Лабиринта» (10.135): что возвращается, что убирается ═══
// Правила словами: в банк уходит всё НЕ угаданное (и не сыгранное, и сыгранное, но неугаданное), не скрытое, которого там ещё нет;
// угаданное в банк не идёт, а его копии из банка убираются; повтор ничего не задваивает; в ?dev=1 — ничего.
import { describe, it, expect, vi, beforeEach } from 'vitest'

const db = vi.hoisted(() => ({
  round: [] as unknown[], bank: [] as unknown[], dev: false,
  asked: [] as string[], inserted: [] as { roundId: string; rows: { id: string }[] }[], removed: [] as string[][], stuck: 0,
}))
vi.mock('../supabase', () => ({ supabase: {} }))
vi.mock('../editorApi', () => ({ getOrCreateBank: vi.fn() }))
vi.mock('../devSeed', () => ({ isDevMode: () => db.dev }))
vi.mock('../questionPool', async () => {
  const actual = await vi.importActual<typeof import('../questionPool')>('../questionPool')
  return {
    ...actual,
    findRubric: async (m: string) => { db.asked.push(`find:${m}`); return 'rubric' },
    getOrCreateRubric: async (m: string, title: string) => { db.asked.push(`make:${m}:${title}`); return 'rubric' },
    listQuestions: async (id: string) => (id === 'rubric' ? db.bank : db.round),
    insertCopies: async (roundId: string, rows: { id: string }[]) => { db.inserted.push({ roundId, rows }) },
    removeFromBank: async (ids: string[], rubricId: string) => { expect(rubricId).toBe('rubric'); db.removed.push(ids); return db.stuck },
  }
})
const { afterMazeFinished, takeMazeFromBank, mazeBankCount, mazeGuessedTracks } = await import('../mazePool')
const { poolToReturn } = await import('../questionPool')
const duelPoolMod = await import('../duelPool')

const q = (id: string, text: string, extra: Record<string, unknown> = {}) => ({
  id, question_text: text, media: { question: [`${id}.mp3`] },
  answer: { mode: 'free_text', correct: text.toUpperCase() }, answer_note: null, hidden: false, ...extra,
}) as never
const ids = (xs: { id: string }[]) => xs.map(x => x.id)

beforeEach(() => { db.round = []; db.bank = []; db.dev = false; db.inserted.length = 0; db.removed.length = 0; db.asked.length = 0; db.stuck = 0 })

describe('poolToReturn (общий с дуэлью)', () => {
  it('неугаданные возвращаются — и неигранные, и сыгранные без верного ответа; угаданные и скрытые — нет', () => {
    const round = [q('a', 'Трек А'), q('b', 'Трек Б'), q('c', 'Трек В'), q('h', 'Скрытый', { hidden: true })]
    expect(ids(poolToReturn(round, [], ['b']))).toEqual(['a', 'c'])
  })
  it('то, что уже лежит в банке (текст/ответ/аудио совпали), не задваивается; дубли внутри раунда — один раз', () => {
    const round = [q('a', 'Трек А'), q('a2', 'трек   а', { media: { question: ['a.mp3'] }, answer: { mode: 'free_text', correct: 'ТРЕК А' } })]
    expect(ids(poolToReturn(round, [q('z', 'Трек А', { media: { question: ['a.mp3'] } })]))).toEqual([])
    expect(ids(poolToReturn(round, []))).toEqual(['a'])
  })
  it('скрытая копия в банке не мешает вернуть вопрос', () => {
    expect(ids(poolToReturn([q('a', 'Трек А')], [q('z', 'Трек А', { hidden: true, media: { question: ['a.mp3'] } })]))).toEqual(['a'])
  })
})


describe('mazeGuessedTracks и рубрика', () => {
  it('угаданные — верные ответы, по возрастанию и без повторов', () => {
    const d = { guessed: [4, 1, 4, 7] } as never
    expect(mazeGuessedTracks(d)).toEqual([1, 4, 7])
  })
  it('дуэль по-прежнему экспортирует duelToReturn — тот же общий poolToReturn', async () => {
    expect(duelPoolMod.duelToReturn).toBe(poolToReturn)
  })
  it('рубрика «ЛАБИРИНТ» — механика maze (не melody_duel): и при возврате, и при чтении счётчика', async () => {
    db.round = [q('a', 'Трек А')]
    await afterMazeFinished('r0', [])
    expect(db.asked).toEqual(['make:maze:ЛАБИРИНТ'])
    db.asked.length = 0
    await mazeBankCount()
    expect(db.asked).toEqual(['find:maze'])
  })
})

describe('afterMazeFinished', () => {
  it('угаданный трек (N-й видимый вопрос) не возвращается и его копия убирается из банка; остальное возвращается', async () => {
    db.round = [q('h', 'Скрытый', { hidden: true }), q('a', 'Трек А'), q('b', 'Трек Б'), q('c', 'Трек В')]
    db.bank = [q('bankA', 'Трек А', { media: { question: ['a.mp3'] } })]   // копия угаданного (после прошлой игры/репетиции)
    // видимые: a(0), b(1), c(2) — угадан трек 0 = «a» (скрытый в нумерацию не входит)
    await afterMazeFinished('r0', [0])
    expect(db.removed).toEqual([['bankA']])
    expect(db.inserted.map(x => ids(x.rows))).toEqual([['b', 'c']])
  })
  it('идемпотентна: повторный вызов на уже обновлённом банке ничего не добавляет', async () => {
    db.round = [q('a', 'Трек А'), q('b', 'Трек Б')]
    db.bank = [q('bankB', 'Трек Б', { media: { question: ['b.mp3'] } })]
    await afterMazeFinished('r0', [0])
    expect(db.inserted.flatMap(x => x.rows)).toEqual([])
    expect(db.removed.flat()).toEqual([])
  })
  it('?dev=1 — ничего; сам банк в банк не возвращается; нет прав на удаление — ошибка вызывающему', async () => {
    db.round = [q('a', 'Трек А')]
    db.dev = true
    await afterMazeFinished('r0', [])
    expect(db.inserted).toHaveLength(0)
    db.dev = false
    await afterMazeFinished('rubric', [])
    expect(db.inserted).toHaveLength(0)
    db.bank = [q('bankA', 'Трек А', { media: { question: ['a.mp3'] } })]; db.stuck = 1
    await expect(afterMazeFinished('r0', [0])).rejects.toThrow(/нет прав/)
  })
  it('индекс угаданного трека вне раунда (расписание длиннее вопросов) игнорируется', async () => {
    db.round = [q('a', 'Трек А')]
    await afterMazeFinished('r0', [5])
    expect(db.inserted.map(x => ids(x.rows))).toEqual([['a']])
  })
})

describe('takeMazeFromBank / mazeBankCount', () => {
  it('забирает не скрытые, которых в раунде ещё нет, и убирает их из банка (переезд)', async () => {
    db.bank = [q('x', 'Трек Х'), q('y', 'Трек Б', { media: { question: ['b.mp3'] } }), q('h', 'Убран', { hidden: true })]
    db.round = [q('b', 'Трек Б')]
    expect(await takeMazeFromBank('r0')).toBe(1)
    expect(db.inserted).toHaveLength(1); expect(ids(db.inserted[0].rows)).toEqual(['x'])
    expect(db.removed[0].sort()).toEqual(['x', 'y'])         // и скопированное, и дубликат уже лежащего в раунде
  })
  it('сам банк не забирается в себя; счётчик не считает скрытые', async () => {
    expect(await takeMazeFromBank('rubric')).toBe(0)
    db.bank = [q('x', 'Трек Х'), q('h', 'Убран', { hidden: true })]
    expect(await mazeBankCount()).toBe(1)
  })
})
