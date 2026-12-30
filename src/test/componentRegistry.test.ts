import { expect, it } from 'vitest'
import ts from 'typescript'

// #60. Считаем места создания разметки без комментариев и селекторов редактора.
const owners = {
  'answer-reveal': { '../components/screens/RoundModalParts.tsx': 1, '../components/screens/QuestionScreen.tsx': 1 },
  // У гонки своя панель. В спринте и гонке qnum — название, в повторе — короткий счётчик.
  'host-actions': { '../components/screens/ProjectorControls.tsx': 1, '../pages/rounds/RaceRound.tsx': 3 },
  qnum: { '../components/screens/ProjectorControls.tsx': 1, '../pages/host/RoundClosing.tsx': 1,
    '../pages/rounds/RaceRound.tsx': 1, '../pages/rounds/SprintRound.tsx': 1 },
  // Подпись ответа со звуком и отдельный слайд показывают обычные img.
  // Все ряды с выравниванием по высоте принадлежат PictureGrid.
  'q-media-grid': { '../components/PictureGrid.tsx': 1, '../components/InfoSlideView.tsx': 1,
    '../components/screens/QuestionScreen.tsx': 1 },
  'cf-hud-corner': { '../components/screens/QuestionScreen.tsx': 1 },
  'choice-plate': { '../components/ChoicePlate.tsx': 1 },
  'team-answers': { '../components/screens/TeamAnswers.tsx': 1 },
  // Один узел подсказки, фотографий и ответов в игре и предпросмотре Театра.
  'th-question-cast': { '../theatre/Question.tsx': 1 },
  'th-photos': { '../theatre/Question.tsx': 1 },
  'th-prompt': { '../theatre/Question.tsx': 1 },
  // BookNote и BookNoteStatic используют разные способы подгонки текста.
  'answer-note': { '../components/screens/AnswerNote.tsx': 1, '../ny/book/BookNote.tsx': 2 },
}

const sources = import.meta.glob<string>(['../**/*.tsx', '!../**/*.test.tsx', '!../**/__tests__/**'], {
  query: '?raw', import: 'default', eager: true,
})

it.each(Object.entries(owners))('разметка .%s остаётся в общих компонентах', (token, expected) => {
  const pattern = new RegExp(`(?<![\\w-])${token}(?![\\w-])`)
  const found: Record<string, number> = {}
  for (const [path, source] of Object.entries(sources)) {
    if (!source.includes(token)) continue
    const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest)
    function visit(node: ts.Node) {
      if (ts.isJsxAttribute(node) && node.name.getText(file) === 'className' &&
          pattern.test(node.initializer?.getText(file) ?? '')) {
        found[path] = (found[path] ?? 0) + 1
      }
      ts.forEachChild(node, visit)
    }
    visit(file)
  }
  expect(found).toEqual(expected)
})

it('периодическое чтение серверных часов остаётся в useNow', () => {
  const hooks = import.meta.glob<string>('../{hooks,forest}/**/*.ts', {
    query: '?raw', import: 'default', eager: true,
  })
  const clocks: string[] = []
  for (const [path, source] of Object.entries({ ...sources, ...hooks })) {
    if (!source.includes('setInterval') || !/(server|player)Now/.test(source)) continue
    const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest)
    function visit(node: ts.Node) {
      // Не включаем условные таймеры, которые сами завершают игровую фазу.
      if (ts.isCallExpression(node) && node.expression.getText(file).endsWith('setInterval') &&
          /=>\s*\w+\(\s*(?:server|player)Now\(\)\s*\)/.test(node.arguments[0]?.getText(file) ?? '')) {
        clocks.push(path)
      }
      ts.forEachChild(node, visit)
    }
    visit(file)
  }
  expect(clocks).toEqual(['../hooks/useNow.ts'])
})

it('значок перед обычным именем команды создаёт TeamName', () => {
  // У карточек Книги и у Дуэли есть самостоятельные жетоны без имени.
  const copies = Object.entries(sources)
    .filter(([, source]) => /<TeamMark\b[^>]*\/>\s*\}\s*\{\w+\??\.name\b/.test(source))
    .map(([path]) => path)
  expect(copies).toEqual([])
})
