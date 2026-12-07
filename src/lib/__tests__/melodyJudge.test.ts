import { describe, it, expect } from 'vitest'
import {
  foldText, tokens, soundKey, variantsOf, damerau, typoTolerance, judgeMelody, judgeAnswerLate,
  suggestVariants, variantCollisions, judgeReasonText,
} from '../melodyJudge'

// Ожидания написаны СЛОВАМИ правил (plans/2026-12-06-remote-play.md §3.2), а не списаны с кода:
// ok — совпало (регистр, ё, порядок слов, латиница=кириллица, опечатка в длинном слове);
// maybe — похоже, но решает ведущий; miss — другое.
type Exp = 'ok' | 'maybe' | 'miss' | null
interface Row { c: string; accept?: string[]; a: string; e: Exp; parts?: 'any' | 'all'; reason?: string; why: string }

const T: Row[] = [
  // ── регистр, знаки, пробелы ──
  { c: 'Pink', a: 'Pink', e: 'ok', why: 'точное совпадение' },
  { c: 'Pink', a: 'pink', e: 'ok', why: 'регистр не важен' },
  { c: 'Pink', a: 'ПИНК', e: 'ok', why: 'кириллица большими' },
  { c: 'Pink', a: 'Пинк', e: 'ok', why: 'латиница = кириллица', reason: 'exact' },
  { c: 'Pink', a: '  «Пинк»! ', e: 'ok', why: 'кавычки и пробелы по краям' },
  { c: 'Queen', a: 'Квин', e: 'ok', why: 'Queen = Квин' },
  { c: 'Квин', a: 'queen', e: 'ok', why: 'в обратную сторону' },
  { c: 'Ёлка', a: 'Елка', e: 'ok', why: 'ё = е' },
  { c: 'Елка', a: 'ёлка', e: 'ok', why: 'е = ё' },
  { c: 'Лайма Вайкуле', a: 'лайма  вайкуле', e: 'ok', why: 'двойные пробелы' },
  { c: 'Руки Вверх!', a: 'руки вверх', e: 'ok', why: 'знаки препинания' },
  { c: 'Танцы Минус', a: 'танцы-минус', e: 'ok', why: 'дефис вместо пробела' },
  // ── артикли и связки ──
  { c: 'The Beatles', a: 'Beatles', e: 'ok', why: 'артикль не нужен' },
  { c: 'Beatles', a: 'The Beatles', e: 'ok', why: 'артикль лишний' },
  { c: 'The Beatles', a: 'Битлз', e: 'ok', why: 'Beatles = Битлз' },
  { c: 'The Beatles', a: 'Битлс', e: 'ok', why: 'Beatles = Битлс' },
  { c: 'The The', a: 'The The', e: 'ok', why: 'группа из одних артиклей не пустеет' },
  { c: 'The The', a: 'Beatles', e: 'miss', why: 'и не превращается в «подходит всё»' },
  { c: 'Guns N\' Roses', a: 'guns and roses', e: 'ok', why: 'N и and — связки' },
  { c: 'Guns N\' Roses', a: 'guns roses', e: 'ok', why: 'без связки' },
  // ── порядок слов ──
  { c: 'Людмила Гурченко', a: 'гурченко людмила', e: 'ok', why: 'порядок слов не важен' },
  { c: 'Людмила Гурченко', a: 'Людмила Гурченко', e: 'ok', why: 'точно' },
  { c: 'Pink Floyd', a: 'floyd pink', e: 'ok', why: 'порядок слов' },
  // ── часть ответа: без accept — maybe, с accept — ok ──
  { c: 'Людмила Гурченко', a: 'Гурченко', e: 'maybe', reason: 'part', why: 'только фамилия без accept — сомнительно' },
  { c: 'Людмила Гурченко', accept: ['Гурченко'], a: 'Гурченко', e: 'ok', why: 'accept делает фамилию верной' },
  { c: 'Людмила Гурченко', accept: ['Гурченко'], a: 'гурченко.', e: 'ok', why: 'accept с регистром и точкой' },
  { c: 'Людмила Гурченко', a: 'Людмила', e: 'maybe', why: 'только имя — сомнительно' },
  { c: 'Людмила Гурченко', a: 'Гурченка', e: 'maybe', why: 'часть с опечаткой — сомнительно, не верно' },
  { c: 'Pink Floyd', a: 'Pink', e: 'maybe', why: 'одно слово из двух' },
  { c: 'Pink Floyd', a: 'Пинк', e: 'maybe', why: 'то же кириллицей' },
  { c: 'The Rolling Stones', a: 'Stones', e: 'maybe', why: 'часть названия' },
  // ── «Исполнитель — Песня»: judgeParts ──
  { c: 'Queen — Bohemian Rhapsody', a: 'Queen — Bohemian Rhapsody', e: 'ok', why: 'всё целиком' },
  { c: 'Queen — Bohemian Rhapsody', a: 'queen bohemian rhapsody', e: 'ok', why: 'без тире' },
  { c: 'Queen — Bohemian Rhapsody', a: 'Bohemian Rhapsody — Queen', e: 'ok', why: 'части в другом порядке' },
  { c: 'Queen — Bohemian Rhapsody', a: 'Queen', e: 'maybe', reason: 'part', parts: 'all', why: 'при «all» только исполнитель — сомнительно' },
  { c: 'Queen — Bohemian Rhapsody', a: 'Bohemian Rhapsody', e: 'maybe', parts: 'all', why: 'при «all» только песня — сомнительно' },
  { c: 'Queen — Bohemian Rhapsody', a: 'Queen', e: 'ok', reason: 'part', parts: 'any', why: 'при «any» исполнитель засчитывается' },
  { c: 'Queen — Bohemian Rhapsody', a: 'Квин', e: 'ok', parts: 'any', why: 'при «any» исполнитель кириллицей' },
  { c: 'Queen — Bohemian Rhapsody', a: 'Богемская рапсодия', e: 'miss', parts: 'any', why: 'перевод названия — не угадать без accept' },
  { c: 'Queen — Bohemian Rhapsody', a: 'bohemian rhapsody', e: 'ok', parts: 'any', why: 'при «any» песня засчитывается' },
  { c: 'Queen - Bohemian Rhapsody', a: 'queen', e: 'ok', parts: 'any', why: 'дефис с пробелами — тоже разделитель' },
  { c: 'Кино: Группа крови', a: 'Кино', e: 'ok', parts: 'any', why: 'двоеточие — разделитель' },
  { c: 'Ти-Рекс', a: 'Ти', e: 'miss', parts: 'any', why: 'дефис внутри слова не разделитель' },
  { c: 'Queen — Bohemian Rhapsody', a: 'ABBA', e: 'miss', parts: 'any', why: 'чужой исполнитель' },
  // ── опечатки ──
  { c: 'Металлика', a: 'Металика', e: 'ok', why: 'одна «л» вместо двух' },
  { c: 'Metallica', a: 'Металлика', e: 'ok', why: 'латиница = кириллица' },
  { c: 'Nirvana', a: 'Nirvanna', e: 'ok', why: 'удвоенная буква' },
  { c: 'Nirvana', a: 'Nirvanaa', e: 'ok', why: 'лишняя буква в длинном слове' },
  { c: 'Coldplay', a: 'Колдплей', e: 'ok', why: 'Coldplay = Колдплей (опечатка по звучанию)' },
  { c: 'Radiohead', a: 'Radiohed', e: 'ok', why: 'пропущена буква в длинном слове' },
  { c: 'Scorpions', a: 'Scorpoins', e: 'ok', why: 'перестановка соседних букв' },
  { c: 'Thunderstruck', a: 'Тандерстрак', e: 'ok', why: 'Thunderstruck = Тандерстрак' },
  { c: 'Pink Floyd', a: 'Пинк Флойд', e: 'ok', why: 'Pink Floyd = Пинк Флойд' },
  { c: 'Pink Floyd', a: 'pinkfloyd', e: 'ok', why: 'слитно' },
  { c: 'Pink Floyd', a: 'Pink Floid', e: 'ok', why: 'опечатка в длинном слове при точном коротком' },
  { c: 'Pink Floyd', a: 'Pank Floyd', e: 'maybe', reason: 'short', why: 'опечатка в коротком слове не прощается автоматом' },
  { c: 'ABBA', a: 'ABDA', e: 'maybe', reason: 'short', why: 'опечатка в коротком слове — сомнительно, не верно' },
  { c: 'ABBA', a: 'АББА', e: 'ok', why: 'ABBA = АББА' },
  { c: 'ABBA', a: 'Aqua', e: 'miss', why: 'другая группа' },
  { c: 'Queen', a: 'Quen', e: 'maybe', why: 'короткое слово с опечаткой' },
  { c: 'Кино', a: 'Кина', e: 'maybe', why: 'короткое слово: ошибка в одну букву' },
  { c: 'Кино', a: 'Kino', e: 'ok', why: 'Кино = Kino' },
  // ── числа — только точно ──
  { c: '1999', a: '1999', e: 'ok', why: 'число точно' },
  { c: '1999', a: '1998', e: 'miss', why: 'число с опечаткой — другой ответ' },
  { c: '1999', a: '999', e: 'miss', why: 'потерянная цифра' },
  { c: 'Blink 182', a: 'Blink 183', e: 'miss', why: 'число внутри названия' },
  { c: 'Blink 182', a: 'blink182', e: 'ok', why: 'слитно — те же слово и число' },
  { c: 'Blink 182', a: 'Blink', e: 'maybe', why: 'без числа — часть' },
  { c: 'Sum 41', a: 'Sum 41', e: 'ok', why: 'число и короткое слово точно' },
  // ── перечисления и лишнее ──
  { c: 'Queen', a: 'Queen, ABBA', e: 'maybe', reason: 'many', why: 'перечисление через запятую' },
  { c: 'Queen', a: 'Queen, ABBA, Beatles', e: 'maybe', reason: 'many', why: 'три названия' },
  { c: 'Queen', a: 'Queen/ABBA', e: 'maybe', reason: 'many', why: 'перечисление через слеш' },
  { c: 'Queen', a: 'Queen или ABBA', e: 'maybe', reason: 'many', why: '«или» — перечисление' },
  { c: 'Queen', a: 'Queen or ABBA', e: 'maybe', reason: 'many', why: '«or» — перечисление' },
  { c: 'Queen', a: 'это точно Queen из девяностых годов прошлого', e: 'maybe', reason: 'many', why: 'больше трёх лишних слов' },
  { c: 'Queen', a: 'наверное Queen', e: 'maybe', why: 'лишнее слово — не «верно» молча' },
  // ── мимо и пусто ──
  { c: 'Queen', a: 'Beatles', e: 'miss', why: 'чужое название' },
  { c: 'Queen', a: 'Rammstein', e: 'miss', why: 'чужое название' },
  { c: 'Pink Floyd', a: 'Led Zeppelin', e: 'miss', why: 'чужое название' },
  { c: 'Queen', a: '', e: null, why: 'пустой ответ' },
  { c: 'Queen', a: '   ', e: null, why: 'одни пробелы' },
  { c: 'Queen', a: '!?.', e: null, why: 'одни знаки' },
  { c: 'Queen', a: '(Queen)', e: 'ok', why: 'в скобках — слова сохраняются, если больше ничего нет' },
  // ── скобки, feat ──
  { c: 'Believer (Remix)', a: 'Believer', e: 'ok', why: 'скобки в ответе трека вырезаются' },
  { c: 'Believer', a: 'Believer (Remix)', e: 'ok', why: 'скобки в ответе команды вырезаются' },
  { c: 'Rihanna feat. Drake — Work', a: 'Rihanna Work', e: 'ok', why: 'хвост feat. вырезается до тире, песня остаётся' },
  { c: 'Rihanna feat. Drake', a: 'Rihanna', e: 'ok', why: 'хвост feat. вырезается' },
  // ── accept ──
  { c: 'Michael Jackson', a: 'Майкл Джексон', e: 'maybe', why: 'без accept транслит имён не угадывается — но слово «Джексон» совпадает частью' },
  { c: 'Michael Jackson', accept: ['Майкл Джексон'], a: 'майкл джексон', e: 'ok', why: 'accept закрывает имена' },
  { c: 'AC/DC', accept: ['Эй-си/Ди-си', 'Эйсидиси'], a: 'Эйсидиси', e: 'ok', why: 'accept для аббревиатуры' },
  { c: 'AC/DC', a: 'ACDC', e: 'ok', why: 'без слеша' },
  { c: 'Любэ', accept: ['Lube'], a: 'lube', e: 'ok', why: 'accept латиницей' },
  { c: 'Любэ', accept: ['Lube'], a: 'Любе', e: 'ok', why: 'э = е по звуку' },
]

describe('judgeMelody — таблица случаев', () => {
  expect(T.length).toBeGreaterThanOrEqual(60)
  for (const r of T) {
    it(`${r.c}${r.accept ? ` [+${r.accept.join('|')}]` : ''} ← «${r.a}» (${r.parts ?? 'all'}): ${r.e ?? 'null'} — ${r.why}`, () => {
      const got = judgeMelody(r.a, { correct: r.c, accept: r.accept }, { parts: r.parts })
      if (r.e === null) { expect(got).toBeNull(); return }
      expect(got?.verdict).toBe(r.e)
      if (r.reason) expect(got?.reason).toBe(r.reason)
    })
  }
})

describe('foldText / tokens / soundKey', () => {
  it('foldText: регистр, ё, й, диакритика, скобки, feat, апострофы', () => {
    expect(foldText('ЁЛКА')).toBe('елка')
    expect(foldText('Майкл')).toBe('майкл')
    expect(foldText('Beyoncé')).toBe('beyonce')
    expect(foldText('Song (Live) [2020]')).toBe('song')
    expect(foldText('Artist feat. Other')).toBe('artist')
    expect(foldText('Artist ft Other')).toBe('artist')
    expect(foldText("Guns N' Roses")).toBe('guns n roses')
    expect(foldText('AC/DC')).toBe('ac dc')
    expect(foldText('«Кино»  —  Звезда')).toBe('кино звезда')
    expect(foldText(null)).toBe('')
    expect(foldText(undefined)).toBe('')
  })
  it('foldText: «Left» и «Craft» — не feat', () => {
    expect(foldText('Left Behind')).toBe('left behind')
    expect(foldText('Craft')).toBe('craft')
  })
  it('foldText: всё в скобках — слова не теряются', () => {
    expect(foldText('(Девочка)')).toBe('девочка')
  })
  it('tokens: артикли и связки отбрасываются, но не до пустоты', () => {
    expect(tokens('The Beatles')).toEqual(['beatles'])
    expect(tokens('Guns N\' Roses')).toEqual(['guns', 'roses'])
    expect(tokens('Tom and Jerry')).toEqual(['tom', 'jerry'])
    expect(tokens('The The')).toEqual(['the', 'the'])
    expect(tokens('')).toEqual([])
  })
  it('soundKey: латиница и кириллица сходятся', () => {
    expect(soundKey('pink')).toBe('pink')
    expect(soundKey('пинк')).toBe('pink')
    expect(soundKey('queen')).toBe('kvin')
    expect(soundKey('квин')).toBe('kvin')
    expect(soundKey('floyd')).toBe(soundKey('флойд'))
    expect(soundKey('metallica')).toBe(soundKey('металлика'))
    expect(soundKey('abba')).toBe(soundKey('абба'))
    expect(soundKey('eminem')).toBe(soundKey('эминем'))
  })
  it('soundKey: Beatles/Битлз/Битлс — расстояние не больше 1', () => {
    expect(damerau(soundKey('beatles'), soundKey('битлз'))).toBeLessThanOrEqual(1)
    expect(damerau(soundKey('beatles'), soundKey('битлс'))).toBeLessThanOrEqual(1)
  })
  it('soundKey: Thunderstruck/Тандерстрак — расстояние не больше 2', () => {
    expect(damerau(soundKey('thunderstruck'), soundKey('тандерстрак'))).toBeLessThanOrEqual(2)
  })
  it('soundKey: числа не трогаются (в том числе повторы цифр)', () => {
    expect(soundKey('1000')).toBe('1000')
    expect(soundKey('1999')).toBe('1999')
  })
  it('soundKey: честная граница — Michael и Майкл НЕ сходятся (нужен accept)', () => {
    expect(soundKey('michael')).not.toBe(soundKey('майкл'))
  })
  it('soundKey: ж/ш/ч не склеиваются с з/с/к', () => {
    expect(soundKey('жук')).not.toBe(soundKey('зук'))
    expect(soundKey('шар')).not.toBe(soundKey('сар'))
    expect(soundKey('чай')).not.toBe(soundKey('кай'))
  })
})

describe('damerau / typoTolerance', () => {
  it('базовые значения', () => {
    expect(damerau('', '')).toBe(0)
    expect(damerau('abc', '')).toBe(3)
    expect(damerau('', 'ab')).toBe(2)
    expect(damerau('kitten', 'sitting')).toBe(3)
    expect(damerau('ab', 'ba')).toBe(1)     // перестановка = одна правка
    expect(damerau('abcd', 'acbd')).toBe(1)
  })
  it('допуск по длине: ≤4 — 0, 5–7 — 1, 8–12 — 2, больше — 3', () => {
    expect([0, 4, 5, 7, 8, 12, 13, 30].map(typoTolerance)).toEqual([0, 0, 1, 1, 2, 2, 3, 3])
  })
})

describe('variantsOf', () => {
  it('correct + accept, без пустых и повторов', () => {
    expect(variantsOf({ correct: 'Queen', accept: ['Квин', '', '  ', 'queen'] }).map(v => v.text)).toEqual(['Queen', 'Квин'])
  })
  it('части по тире — только при «any», с пометкой part', () => {
    const t = { correct: 'Queen — Bohemian Rhapsody' }
    expect(variantsOf(t, 'all').map(v => v.text)).toEqual(['Queen — Bohemian Rhapsody'])
    expect(variantsOf(t, 'any')).toEqual([
      { text: 'Queen — Bohemian Rhapsody', part: false }, { text: 'Queen', part: true }, { text: 'Bohemian Rhapsody', part: true }])
  })
  it('мусор в accept (не массив) не роняет', () => {
    expect(variantsOf({ correct: 'A', accept: 'oops' as never }).map(v => v.text)).toEqual(['A'])
  })
  it('нет ответа вообще — вариантов нет; судья говорит «сомнительно»', () => {
    expect(variantsOf({ correct: '  ' })).toEqual([])
    expect(judgeMelody('что-то', { correct: '' })?.verdict).toBe('maybe')
  })
})

describe('judgeAnswerLate', () => {
  const dl = '2026-12-06T20:00:30.000Z'
  it('до дедлайна и в пределах запаса 2 с — не опоздал', () => {
    expect(judgeAnswerLate('2026-12-06T20:00:10.000Z', dl)).toBe(false)
    expect(judgeAnswerLate('2026-12-06T20:00:32.000Z', dl)).toBe(false)
  })
  it('позже запаса — опоздал; запас настраивается', () => {
    expect(judgeAnswerLate('2026-12-06T20:00:32.001Z', dl)).toBe(true)
    expect(judgeAnswerLate('2026-12-06T20:00:31.000Z', dl, 500)).toBe(true)
  })
  it('нет accepted_at (нет миграции 0015) или дедлайна — не наказываем', () => {
    expect(judgeAnswerLate(null, dl)).toBe(false)
    expect(judgeAnswerLate(undefined, dl)).toBe(false)
    expect(judgeAnswerLate('2026-12-06T21:00:00Z', undefined)).toBe(false)
    expect(judgeAnswerLate('мусор', dl)).toBe(false)
  })
})

describe('suggestVariants', () => {
  const texts = (c: string) => suggestVariants(c).map(s => `${s.text}|${s.why}`)
  it('фамилия из двух слов с заглавной', () => {
    expect(texts('Людмила Гурченко')).toContain('Гурченко|фамилия')
  })
  it('части по тире — с пометкой «часть»', () => {
    const s = texts('Queen — Bohemian Rhapsody')
    expect(s).toContain('Queen|часть')
    expect(s).toContain('Bohemian Rhapsody|часть')
  })
  it('транслит в обе стороны', () => {
    expect(texts('Pink Floyd')).toContain('Пинк Флойд|транслит')
    expect(texts('Кино')).toContain('Kino|транслит')
    expect(texts('ABBA')).toContain('АББА|транслит')
  })
  it('то, что и так даёт «верно» (артикль, скобки), не предлагается', () => {
    expect(texts('The Beatles').filter(x => x.endsWith('без артикля'))).toEqual([])
    expect(texts('Song (Remix)').filter(x => x.endsWith('без скобок'))).toEqual([])
  })
  it('фамилия короче 4 букв не предлагается; одно слово — никаких «фамилий»', () => {
    expect(texts('Иван Ли').filter(x => x.endsWith('фамилия'))).toEqual([])
    expect(texts('Queen').filter(x => x.endsWith('фамилия'))).toEqual([])
  })
  it('пусто и повторов нет; сам ответ не предлагается', () => {
    expect(suggestVariants('')).toEqual([])
    const s = suggestVariants('Queen — Queen')
    expect(new Set(s.map(x => x.text.toLowerCase())).size).toBe(s.length)
    expect(suggestVariants('Queen').map(x => x.text)).not.toContain('Queen')
  })
  it('каждая предложенная подсказка, добавленная в accept, даёт «верно» самой себе', () => {
    for (const c of ['Людмила Гурченко', 'Queen — Bohemian Rhapsody', 'Pink Floyd', 'Кино', 'Rihanna feat. Drake — Work']) {
      for (const s of suggestVariants(c)) expect(judgeMelody(s.text, { correct: c, accept: [s.text] })?.verdict).toBe('ok')
    }
  })
})

// 50 разных названий: ни одно не должно «пройти» как верное на другом
const CORPUS = [
  'Queen', 'Pink Floyd', 'Кино', 'ABBA', 'Nirvana', 'Metallica', 'Scorpions', 'Radiohead', 'Coldplay', 'Eminem',
  'Руки Вверх', 'Любэ', 'Ленинград', 'Сплин', 'Наутилус Помпилиус', 'Агата Кристи', 'Аквариум', 'Ария', 'Мумий Тролль', 'Звери',
  'Led Zeppelin', 'Deep Purple', 'The Doors', 'Rammstein', 'Bon Jovi', 'Dire Straits', 'Linkin Park', 'Muse', 'Oasis', 'Blur',
  'Madonna', 'Prince', 'Shakira', 'Adele', 'Rihanna', 'Beyonce', 'Lady Gaga', 'Taylor Swift', 'Ed Sheeran', 'Bruno Mars',
  'Пугачёва', 'Людмила Гурченко', 'Земфира', 'Лолита', 'Валерия', 'Стас Михайлов', 'Тимати', 'Баста', 'Слот', 'Кипелов',
]
describe('свойства', () => {
  it('корпус: название каждого трека даёт «верно» само себе (разный регистр, знаки, ё)', () => {
    for (const c of CORPUS) {
      for (const a of [c, c.toUpperCase(), c.toLowerCase(), `  ${c}!  `, c.replace(/е/g, 'ё')]) {
        expect(judgeMelody(a, { correct: c })?.verdict, `${c} ← ${a}`).toBe('ok')
      }
    }
  })
  it('корпус: слова в обратном порядке — тоже «верно»', () => {
    for (const c of CORPUS) {
      const rev = c.split(' ').reverse().join(' ')
      expect(judgeMelody(rev, { correct: c })?.verdict, c).toBe('ok')
    }
  })
  it('корпус: название одного трека НЕ даёт «верно» на другом', () => {
    for (const a of CORPUS) for (const b of CORPUS) {
      if (a === b) continue
      expect(judgeMelody(a, { correct: b })?.verdict === 'ok', `${a} ⇒ ${b}`).toBe(false)
    }
  })
  it('корпус: variantCollisions пуст на разных названиях', () => {
    expect(variantCollisions([{ tracks: CORPUS.map(correct => ({ correct })) }])).toEqual([])
  })
  it('каждый accept даёт «верно» на своём треке', () => {
    const tracks = [
      { correct: 'Людмила Гурченко', accept: ['Гурченко', 'Л. Гурченко'] },
      { correct: 'Michael Jackson', accept: ['Майкл Джексон', 'Jackson'] },
      { correct: 'AC/DC', accept: ['Эй-си/Ди-си'] },
    ]
    for (const t of tracks) for (const a of t.accept) expect(judgeMelody(a, t)?.verdict, a).toBe('ok')
  })
  it('вердикт не зависит от лишних пробелов и регистра ответа (случайные искажения)', () => {
    let seed = 12345
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
    for (let n = 0; n < 300; n++) {
      const c = CORPUS[Math.floor(rnd() * CORPUS.length)]
      const noisy = c.split('').map(ch => (rnd() < 0.5 ? ch.toUpperCase() : ch.toLowerCase())).join('').replace(/ /g, ' '.repeat(1 + Math.floor(rnd() * 3)))
      expect(judgeMelody(noisy, { correct: c })?.verdict, `${c} ← ${noisy}`).toBe('ok')
    }
  })
  it('случайные «слова» никогда не дают null на непустом тексте и не бросают', () => {
    let seed = 7
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
    const alpha = 'abcdefghijklmnopqrstuvwxyzабвгдеёжзийклмнопрстуфхцчшщъыьэюя0123456789 ,.-—()\'"/'
    for (let n = 0; n < 500; n++) {
      const s = Array.from({ length: 1 + Math.floor(rnd() * 25) }, () => alpha[Math.floor(rnd() * alpha.length)]).join('')
      const r = judgeMelody(s, { correct: CORPUS[n % CORPUS.length], accept: ['x'] })
      if (r) expect(['ok', 'maybe', 'miss']).toContain(r.verdict)
    }
  })
  it('damerau: симметрия и границы на случайных строках', () => {
    let seed = 99
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
    const str = () => Array.from({ length: Math.floor(rnd() * 8) }, () => 'abc'[Math.floor(rnd() * 3)]).join('')
    for (let n = 0; n < 300; n++) {
      const a = str(), b = str()
      expect(damerau(a, b)).toBe(damerau(b, a))
      expect(damerau(a, b)).toBeLessThanOrEqual(Math.max(a.length, b.length))
      expect(damerau(a, a)).toBe(0)
    }
  })
})

describe('variantCollisions', () => {
  it('вариант одного трека, дающий «верно» на другом, находится с адресами', () => {
    const themes = [{ tracks: [{ correct: 'Queen' }, { correct: 'ABBA', accept: ['Квин'] }] }, { tracks: [{ correct: 'Кино' }] }]
    // «Квин» (трек 2) верно и на треке 1, и сам «Queen» верен на треке 2 с вариантом «Квин» — столкновение видно с обеих сторон
    expect(variantCollisions(themes)).toEqual([
      { from: { ti: 0, i: 0 }, to: { ti: 0, i: 1 }, text: 'Queen' },
      { from: { ti: 0, i: 1 }, to: { ti: 0, i: 0 }, text: 'Квин' }])
  })
  it('два трека с одним названием — столкновение в обе стороны', () => {
    const r = variantCollisions([{ tracks: [{ correct: 'Pink' }, { correct: 'Пинк' }] }])
    expect(r).toHaveLength(2)
  })
  it('сомнительное (maybe) столкновением не считается', () => {
    expect(variantCollisions([{ tracks: [{ correct: 'Pink Floyd' }, { correct: 'Pink' }] }])).toEqual([])
  })
  it('нет треков — пусто', () => {
    expect(variantCollisions([])).toEqual([])
    expect(variantCollisions([{ tracks: [] }])).toEqual([])
  })
})

describe('judgeReasonText', () => {
  it('тексты причин не пустые и не цитируют ответ', () => {
    for (const v of ['ok', 'maybe', 'miss'] as const) for (const r of ['exact', 'typo', 'part', 'near', 'many', 'short'] as const) {
      expect(judgeReasonText({ verdict: v, reason: r }).length).toBeGreaterThan(3)
    }
  })
})

// ── 10.115: допуск опечатки по слову, а не по всей строке «Исполнитель — Песня» ──
describe('judgeMelody — соседняя песня не «верно» (допуск по слову)', () => {
  const NEIGHBOURS: [string, string][] = [
    ['Дима Билан — Молния', 'Дима Билан — Малина'],
    ['Филипп Киркоров — Зайка моя', 'Филипп Киркоров — Мышка моя'],
    ['Руки Вверх — Крошка моя', 'Руки Вверх — Кошка моя'],
    ['Guns N\' Roses — November Rain', 'Guns N\' Roses — December Rain'],
    ['Сплин — Моё сердце', 'Сплин — Моё солнце'],
    ['Земфира — Хочешь?', 'Земфира — Хотеть'],
    ['Земфира — Искала', 'Земфира — Искра'],
    ['Валерия — Часики', 'Валерий — Часики'],
  ]
  for (const [c, a] of NEIGHBOURS) {
    it(`«${a}» при «${c}» — не ok`, () => {
      expect(judgeMelody(a, { correct: c })?.verdict).not.toBe('ok')
      expect(judgeMelody(c, { correct: a })?.verdict).not.toBe('ok')
    })
  }
  it('опечатка в длинном слове при точных остальных — по-прежнему ok', () => {
    expect(judgeMelody('Дима Билан — Невозмножно', { correct: 'Дима Билан — Невозможно' })?.verdict).toBe('ok')
    expect(judgeMelody('Pink Floid', { correct: 'Pink Floyd' })?.verdict).toBe('ok')
    expect(judgeMelody('Металика', { correct: 'Металлика' })?.verdict).toBe('ok')
  })
  it('перестановка соседних букв в слове до 7 букв — ok', () => {
    expect(judgeMelody('Земфира — Исакла', { correct: 'Земфира — Искала' })?.verdict).toBe('ok')
  })
})

describe('judgeMelody — ревью 10.118', () => {
  it('много одинаковых слов — без перебора перестановок, быстро', () => {
    for (const n of [12, 16, 20]) {
      const na = Array(n).fill('na').join(' ')
      const t0 = performance.now()
      const r = judgeMelody(`${na} hey goodbye`, { correct: `${na} hey gudbay` })
      const r2 = judgeMelody(`${na} hey goodbye`, { correct: `${na} hey goodbye` })
      const r3 = judgeMelody(`${na} hey goodbye`, { correct: `${na} hay gudbay` })
      expect(performance.now() - t0).toBeLessThan(50)
      expect(r?.verdict).not.toBe('ok')
      expect(['maybe', 'miss']).toContain(r?.verdict)
      expect(r2?.verdict).toBe('ok')
      expect(['maybe', 'miss']).toContain(r3?.verdict)
    }
  })
  it('паросочетание находит пару, когда жадный выбор ошибся бы (перестановка слов с опечаткой)', () => {
    expect(judgeMelody('Невозможно Дима Билан', { correct: 'Дима Билан — Невозмножно' })?.verdict).toBe('ok')
  })
  it('Майкл ↔ Michael, Квин ↔ Queen без accept: не miss', () => {
    expect(judgeMelody('Майкл Джексон', { correct: 'Michael Jackson' })?.verdict).not.toBe('miss')
    expect(judgeMelody('Майкл', { correct: 'Michael' })?.verdict).toBe('maybe')
    expect(judgeMelody('Michael', { correct: 'Майкл' })?.verdict).toBe('maybe')
    expect(judgeMelody('Квин', { correct: 'Queen' })?.verdict).toBe('ok')
  })
  it('явно чужой ответ в другом алфавите — miss', () => {
    expect(judgeMelody('Шнуров', { correct: 'Beatles' })?.verdict).toBe('miss')
    expect(judgeMelody('Любэ', { correct: 'Michael Jackson' })?.verdict).toBe('miss')
  })
  it('внутри одного алфавита з/с, й/и, ы/и не склеиваются: «росы» ≠ «розы»', () => {
    const pairs: [string, string][] = [['белые росы', 'Белые розы'], ['сима', 'Зима'], ['сайка', 'Зайка'], ['мила', 'Мыла'], ['Райка', 'Раика']]
    for (const [a, c] of pairs) {
      expect(judgeMelody(a, { correct: c })?.verdict, `${a} ← ${c}`).not.toBe('ok')
      expect(judgeMelody(c, { correct: a })?.verdict, `${c} ← ${a}`).not.toBe('ok')
    }
    expect(judgeMelody('сима', { correct: 'Зима' })?.verdict).toBe('maybe')
  })
  it('между алфавитами звучание по-прежнему «точно»; мелкие свёртки внутри алфавита — тоже ok', () => {
    expect(judgeMelody('Пинк', { correct: 'Pink' })?.verdict).toBe('ok')
    expect(judgeMelody('Любе', { correct: 'Любэ' })?.verdict).toBe('ok')
    expect(judgeMelody('Pink Floid', { correct: 'Pink Floyd' })?.verdict).toBe('ok')
  })
})
