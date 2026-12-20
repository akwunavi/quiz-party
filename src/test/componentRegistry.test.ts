import { expect, it } from 'vitest'
import ts from 'typescript'

// #60. Считаем места создания плитки, без комментариев и селекторов редактора.
// У текстовых вариантов один владелец разметки во всех темах.
const choicePlates = { '../components/ChoicePlate.tsx': 1 }

const sources = import.meta.glob<string>(['../**/*.tsx', '!../**/*.test.tsx', '!../**/__tests__/**'], {
  query: '?raw', import: 'default', eager: true,
})

it('только ChoicePlate создаёт разметку текстовых вариантов в JSX', () => {
  const found: Record<string, number> = {}
  for (const [path, source] of Object.entries(sources)) {
    if (!source.includes('choice-plate')) continue
    const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest)
    function visit(node: ts.Node) {
      if (ts.isJsxAttribute(node) && node.name.getText(file) === 'className' &&
          /(?<![\w-])choice-plate(?![\w-])/.test(node.initializer?.getText(file) ?? '')) {
        found[path] = (found[path] ?? 0) + 1
      }
      ts.forEachChild(node, visit)
    }
    visit(file)
  }
  expect(found).toEqual(choicePlates)
})
