// node e2e/editor/export-check.mjs — изолированный редактор на данных stand.mjs
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { start, USER } from './stand.mjs'

const stand = await start()
const { db } = stand
try {
  const pack = { id: 'p', created_by: USER.id, name: 'Проверка', theme: 'classic', settings: {}, status: 'draft', updated_at: new Date().toISOString() }
  const round = { id: 'r', position: 0, pack_id: 'p', title_lines: ['Города'], rules: [], mechanic: 'standard',
    settings: {}, timer_seconds: 30, answers_reveal: 'after_question', status: 'ready' }
  const question = { id: 'x', round_id: 'r', position: 0, question_text: 'Город', hidden: false, media: {},
    service: {}, status: 'ready', answer: { mode: 'free_text', correct: 'Париж', display: '' } }
  Object.assign(db, { packs: [pack], pack_rounds: [round], pack_questions: [question],
    pack_plays: ['a', 'b'].map((game_id, i) => ({ id: game_id, pack_id: 'p', game_id, played_at: '2026-01-0' + (i + 1) + 'T12:00:00Z' })),
    teams: [{ id: 't', name: 'Команда' }],
    answers: ['a', 'b'].map(game_id => ({ id: game_id, team_id: 't', game_id, question_ref: 'q-x',
      round_number: 0, answer_text: 'Вечер-' + game_id, is_correct: game_id === 'a' })),
  })
  for (const width of [320, 375, 390, 430, 1280]) {
    const page = await stand.newPage({ width, height: 800, touch: width < 600 })
    page.setDefaultTimeout(10000)
    try {
      await page.locator('.ed-pack-row .ed-row-open').first().click()
      await page.locator('.ed-round-open').first().click()
      await page.locator('.ed-q-open').first().click()
      const input = page.locator('.qm-window textarea').first()
      const title = 'Столица Франции? ' + width
      await input.fill(title)
      const widthOK = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
      assert(await widthOK(), 'question horizontal overflow')
      if (width === 320) {
        await page.route('**/rest/v1/pack_questions**', route =>
          route.request().method() === 'PATCH' ? route.fulfill({ status: 403, json: { message: 'denied' } }) : route.fallback())
        await page.locator('.qm-foot .save').click()
        await page.locator('.qm-window [role=alert]').first().waitFor()
        assert.equal(await input.inputValue(), title)
        await page.unroute('**/rest/v1/pack_questions**')
      }
      await page.locator('.qm-foot .save').click()
      await page.locator('.qm-window').waitFor({ state: 'hidden' })
      assert.equal(question.question_text, title)
      await page.locator('[aria-label="К пакету"]').first().click()
      await page.locator('.ed-tb-btn[aria-label="Настройки"]').first().click()
      await page.locator('.pack-export-select').selectOption('b')
      const downloads = []
      page.on('download', file => downloads.push(file))
      await page.getByText('Excel + резервный JSON', { exact: true }).click()
      for (let i = 0; i < 80 && downloads.length < 2; i++) await page.waitForTimeout(100)
      assert.equal(downloads.length, 2)
      const bytes = async ext => readFile(await downloads.find(d => d.suggestedFilename().endsWith(ext)).path())
      const csv = (await bytes('.csv')).toString()
      assert(csv.includes('Вечер-b') && !csv.includes('Вечер-a'))
      assert.equal(JSON.parse((await bytes('.json')).toString()).rounds[0].questions[0].text, title)
      assert(await widthOK(), 'settings horizontal overflow')
      await page.locator('.pack-export-select').selectOption('all')
      downloads.length = 0
      await page.getByText('Excel + резервный JSON', { exact: true }).click()
      for (let i = 0; i < 80 && downloads.length < 2; i++) await page.waitForTimeout(100)
      assert.equal(downloads.length, 2)
      const all = (await bytes('.csv')).toString()
      assert(all.includes('Вечер-a') && all.includes('Вечер-b'))
      const download = page.waitForEvent('download')
      await page.getByText('Презентация .pptx', { exact: true }).click()
      await download
      assert.equal((await bytes('.pptx')).subarray(0, 2).toString(), 'PK')
      assert.deepEqual(page.errs, [])
      console.log(width, 'save, filtered CSV, JSON, PPTX OK')
    } catch (error) {
      console.log(width, stand.log.slice(-12), page.errs, (await page.locator('body').innerText()).slice(0, 500))
      throw error
    } finally { await page.context().close() }
  }
} finally { await stand.close() }
