import { expect, it } from 'vitest'
import ts from 'typescript'

// #60. Считаем места создания разметки без комментариев и селекторов редактора.
const owners = {
  // У гонки своя панель. В спринте и гонке qnum — название, в повторе — короткий счётчик.
  'host-actions': { '../components/screens/ProjectorControls.tsx': 1, '../pages/rounds/RaceRound.tsx': 3 },
  qnum: { '../components/screens/ProjectorControls.tsx': 1, '../pages/HostScreen.tsx': 1,
    '../pages/rounds/RaceRound.tsx': 1, '../pages/rounds/SprintRound.tsx': 1 },
  'choice-plate': { '../components/ChoicePlate.tsx': 1 },
  'team-answers': { '../components/screens/TeamAnswers.tsx': 1 },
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
