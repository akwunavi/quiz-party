// Редактор с локальной подменой REST, без доступа к играм или Storage.
import assert from 'node:assert/strict'
import { start } from './stand.mjs'
import fs from 'node:fs'

const s = await start({ noBuild: !!process.env.NB })
const { packs: [game, library], pack_rounds, pack_questions } = s.db
const base = pack_rounds.find(r => r.mechanic === 'standard') ?? pack_rounds[0]
const template = pack_questions[0]
const make = (id, round_id, position, question_text, hidden = false) => ({
  ...template, id, round_id, position, question_text, hidden, answer: { mode: 'free_text', correct: 'Москва', display: 'Москва' },
  media: { question: ['pack-demo/photo.png'] }, service: { note: 'bank' }, answer_note: 'note', is_final_question: false,
})
const initial = [
  make('q1', 'src', 0, 'Один'), make('q2', 'src', 1, 'Два'),
  make('q3', 'src', 2, 'Три'), make('q4', 'src', 3, 'Четыре'),
  make('hide', 'src', 4, 'Не показывать', true), make('gap', 'dst', 9, 'Источник', true),
]
s.db.packs = [{ ...game, name: 'Игра' }, { ...library, status: 'bank', name: 'Банк вопросов' }]
s.db.pack_rounds = ['dst', 'src'].map((id, i) => ({
  ...base, id, mechanic: 'standard', pack_id: s.db.packs[i].id, title_lines: [i ? 'Города' : 'Разминка'], position: 0,
}))
const rows = id => s.db.pack_questions.filter(q => q.round_id === id && !q.hidden)
let page
const shot = async name => {
  if (!process.env.OUT) return
  fs.mkdirSync(process.env.OUT, { recursive: true })
  await page.screenshot({ path: process.env.OUT + '/' + name + '.jpg', quality: 72 })
}
try {
  for (const [width, height] of [[390, 844], [320, 568], [1440, 900]]) {
    s.db.pack_questions = structuredClone(initial)
    page = await s.newPage({ width, height, touch: width < 500 })
    page.setDefaultTimeout(5000)
    const button = name => page.getByRole('button', { name, exact: true })
    const picker = page.locator('.bank-dialog')
    const open = async () => {
      await button('Из банка').click()
      await page.locator('.bank-item').first().waitFor()
    }
    const finish = async name => {
      await button(name).click()
      await picker.waitFor({ state: 'hidden' })
    }
    const fit = async () => {
      const ok = await picker.evaluate(el => el.scrollWidth <= el.clientWidth + 1 &&
        [...el.querySelectorAll('.qm-foot button')].every(b => b.getBoundingClientRect().bottom <= innerHeight + 1 &&
          b.getBoundingClientRect().right <= innerWidth + 1 && b.scrollWidth <= b.clientWidth + 1))
      assert.ok(ok, 'кнопки вне экрана')
    }
    await button('Открыть пакет «Игра»').waitFor()
    assert.equal(await page.locator('.ed-pack-row').count(), 1)
    await button('Открыть пакет «Игра»').click()
    await page.locator('.ed-round-open').first().click()
    await open()
    assert.equal(await picker.locator('.bank-item').count(), 4)
    await picker.locator('input[type=search]').fill('города')
    await picker.getByText('Два', { exact: true }).click()
    await fit()
    if (width === 390) await shot('pick')
    await finish('Перенести')
    await page.locator('.ed-qrow').filter({ hasText: 'Два' }).waitFor()
    assert.deepEqual(rows('dst'), [{ ...initial[1], round_id: 'dst', position: 10 }])
    assert.equal(rows('src').length, 3)
    await open()
    assert.equal(await picker.locator('.bank-item').count(), 3)
    await picker.getByText('Один', { exact: true }).click()
    await finish('Копировать')
    await page.locator('.ed-qrow').filter({ hasText: 'Один' }).waitFor()
    assert.equal(rows('src').length, 3)
    assert.equal(rows('dst').length, 2)
    assert.notEqual(rows('dst').at(-1).id, 'q1')
    assert.deepEqual(rows('dst').at(-1).media, initial[0].media)
    await open()
    assert.equal(await picker.locator('.bank-item input:disabled').count(), 1)
    await page.keyboard.press('Escape')
    const row = page.locator('.ed-qrow').filter({ hasText: 'Два' })
    await row.getByText('Действия').click()
    await page.getByRole('menuitem', { name: /В банк/ }).click()
    await picker.getByText('Города', { exact: true }).click()
    assert.equal(rows('dst').length, 2)
    await fit()
    if (width === 390) await shot('send')
    await finish('Перенести')
    await row.waitFor({ state: 'hidden' })
    assert.equal(rows('src').find(q => q.id === 'q2').position, 5)
    assert.equal(rows('dst').length, 1)
    await open()
    await picker.getByText('Три', { exact: true }).click()
    await picker.getByText('Четыре', { exact: true }).click()
    // Другая вкладка успела забрать второй из отмеченных вопросов.
    rows('src').find(q => q.id === 'q4').round_id = 'elsewhere'
    await button('Перенести').click()
    await picker.getByText(/Подтверждено 1 из 2/).waitFor()
    await finish('Обновить список')
    await page.locator('.ed-qrow').filter({ hasText: 'Три' }).waitFor()
    assert.equal(rows('dst').length, 2)
    assert.equal(rows('elsewhere').length, 1)
    await page.reload()
    await button('Банк вопросов').click()
    await page.locator('.ed-round-open').first().click()
    await row.waitFor()
    assert.equal(await button('Из банка').count(), 0)
    await row.getByText('Действия').click()
    await page.getByRole('menuitem', { name: 'Удалить из банка' }).click()
    await row.waitFor({ state: 'hidden' })
    assert.equal(rows('src').length, 1)
    assert.equal(rows('dst').length, 2)
    assert.deepEqual(page.errs, [])
    console.log('BANK OK', width, height)
    await page.context().close()
  }
} catch (e) {
  console.error('BANK FAILED', e, s.log.slice(-9), page?.errs)
  if (page && !page.isClosed()) await shot('failure')
  throw e
} finally { await s.close() }
