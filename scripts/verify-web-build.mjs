// Общая проверка после сборки в CI и перед публикацией.
import { readFileSync, readdirSync, appendFileSync } from 'node:fs'

function version(path) {
  const match = readFileSync(path, 'utf8').match(/^(?:export )?const VERSION = '([0-9]+\.[0-9]+\.[0-9]+)'/m)
  if (!match) throw Error('Версия не найдена в ' + path)
  return match[1]
}

const app = version('src/version.ts')
for (const path of ['public/sw.js', 'dist/sw.js']) {
  if (version(path) !== app) throw Error('Версия ' + path + ' отличается от версии приложения ' + app)
}
const inBuild = readdirSync('dist/assets').some(file => file.endsWith('.js') &&
  readFileSync('dist/assets/' + file, 'utf8').includes(app))
if (!inBuild) throw Error('Не найдена версия приложения в собранных модулях')
console.log('Проверена сборка ' + app)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, 'Сборка ' + app + '\n')
