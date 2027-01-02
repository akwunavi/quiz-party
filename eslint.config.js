// ═══ Линтер: одна задача — ловить хук после раннего return ═══
//
// React падает с ошибкой #310, когда хук (useState, useEffect и прочие)
// стоит НИЖЕ строки `if (...) return`. Ни `tsc`, ни тесты этого не видят:
// типы сходятся, тесты зелёные, а экран белеет уже в зале. Правило
// `rules-of-hooks` находит это на сборке — до деплоя.
//
// Конфиг намеренно узкий. Линтер, который ругается на сто мелочей,
// перестают читать, и он пропускает то единственное, ради чего заведён.
// Хочешь добавить правило — добавляй по одному и сразу чини найденное,
// иначе `npm run lint` станет красным навсегда и потеряет смысл.

import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'

export default tseslint.config(
  // docs/ — это собранный прод, dist — сборка. Линтить их нечего.
  // infra/ — операционные Node-скрипты (перенос на self-host, issue #5),
  // не часть приложения — конфиг ниже заточен под browser-код src/.
  // local-server/ — тот же случай: голый Node ESM (локальный сервер бара,
  // офлайн-устойчивость шаг 6/Part B), без браузерных глобалов, которые
  // этот конфиг не объявляет (`fetch`/`console`/`process`/`Buffer` дают
  // ложный no-undef). Он покрыт своими тестами (local-server/server.test.mjs
  // через vitest), которые и ловят реальные ошибки.
  // public/sw.js — Service Worker (офлайн-устойчивость шаг 8): плоский
  // classic-скрипт вне модульной системы, живёт в ServiceWorkerGlobalScope
  // (`self`/`caches`/`clients` — не браузерные `window`-глобалы, которых
  // этот конфиг тоже не объявляет). Копия его решающей функции проверяется
  // тестом `src/lib/__tests__/swStrategy.test.ts`, не линтером.
  // scripts/ — разовые Node-скрипты для разработчика (например калибровка
  // звука в headless Chromium, 9.59), тот же случай: голый Node/Playwright,
  // не браузерный код src/, не деплоится и не идёт в бандл.
  { ignores: ['docs/**', '.claude/**', 'dist/**', 'dist-demo/**', 'node_modules/**', 'infra/**', 'local-server/**', 'scripts/**', 'public/sw.js', 'src/lib/bulldog/vendor/**', 'e2e/bulldog/*.cjs',
    // e2e/book/ — стенд «Книги» (Node + Playwright + Python, docs-dev/book-redesign/STAND.md), тот же случай, что scripts/
    'e2e/book/**', 'e2e/hide-answers/**', 'e2e/editor/**', 'docs-dev/**', 'e2e/admin-phone/**', 'e2e/melody-stars/**', 'e2e/melody-top/**', 'e2e/melody-judge/**', 'e2e/melody-duel/**', 'e2e/maze/**', 'e2e/stakes/**', 'e2e/player-crossword/*.cjs'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Сервер каталога работает на Node 22. Сохраняем проверку неизвестных имён.
  {
    files: ['labs/android-tv/catalog/*.cjs'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { Buffer: 'readonly', URL: 'readonly', process: 'readonly', fetch: 'readonly',
        AbortSignal: 'readonly', module: 'readonly', require: 'readonly' },
    },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },

  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      // ─── ради этого всё и заводилось ───
      'react-hooks/rules-of-hooks': 'error',

      // Зависимости эффектов: предупреждение, не ошибка. Здесь есть места,
      // где список сокращён сознательно (иначе эффект крутится каждый кадр).
      'react-hooks/exhaustive-deps': 'warn',

      // ─── шум, выключенный осознанно ───
      // `any` в проекте есть в разборе ответов из БД, где форма данных
      // зависит от механики. Переписывать это ради линтера сейчас незачем.
      '@typescript-eslint/no-explicit-any': 'off',
      // Переменные с подчёркиванием — намеренно неиспользуемые.
      '@typescript-eslint/no-unused-vars': ['warn', {
        argsIgnorePattern: '^_', varsIgnorePattern: '^_',
      }],
    },
  },
)
