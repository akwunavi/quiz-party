import { expect, it } from 'vitest'
import ts from 'typescript'

// #60. Считаем места создания плитки, без комментариев и селекторов редактора.
// При удалении копии уменьшаем реестр в том же изменении.
const choicePlates = {
  '../components/ManualLayout.tsx': 1,
  '../components/screens/AnswerBody.tsx': 3,
  '../components/screens/QuestionScreen.tsx': 2,
}

const sources = import.meta.glob<string>(['../**/*.tsx', '!../**/*.test.tsx', '!../**/__tests__/**'], {
  query: '?raw', import: 'default', eager: true,
})

it('фиксирует места с литералом choice-plate в JSX до перехода на единый компонент', () => {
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
