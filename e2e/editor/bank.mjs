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
    if (width === 390) await shot('list')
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
    await page.getByRole('menuitem', { name: 'Скрыть из подбора' }).click()
    await row.getByText('скрыт в банке').waitFor()
    await row.getByText('Действия').click()
    await page.getByRole('menuitem', { name: 'Вернуть в подбор' }).click()
    await row.getByText('скрыт в банке').waitFor({ state: 'hidden' })
    await row.getByText('Действия').click()
    await page.getByRole('menuitem', { name: 'Удалить из банка' }).click()
    await row.waitFor({ state: 'hidden' })
    assert.equal(rows('src').length, 1)
    assert.equal(rows('dst').length, 2)
    assert.deepEqual(page.errs, [])
    console.log('BANK OK', width, height)
    await page.context().close()
  }
  // Два видимых банка. Сначала общий, независимо от даты правки и порядка данных.
  s.db.packs.push({ ...library, id: 'private', name: 'Личные', status: 'bank', is_private: true })
  s.db.pack_questions = structuredClone(initial)
  s.db.pack_questions[0].answer.correct = 'Москва / Столица'
  s.db.pack_rounds[0].mechanic = 'crossword'
  page = await s.newPage({ width: 390, height: 844 })
  page.setDefaultTimeout(5000)
  const banks = page.locator('select[aria-label="Банк вопросов"]')
  await banks.waitFor()
  assert.equal(await banks.locator('option').count(), 3)
  await page.locator('.ed-pack-row .ed-row-open').click()
  await page.locator('.ed-round-open').first().click()
  const pick = page.locator('.bank-dialog')
  const openBank = async () => {
    await page.getByRole('button', { name: 'Из банка', exact: true }).click()
    await pick.locator('.bank-item').first().waitFor()
  }
  await openBank()
  assert.ok(await pick.locator('input[type=checkbox]').first().isDisabled())
  await banks.selectOption('private')
  await pick.getByText(/Здесь пока нет вопросов/).waitFor()
  await banks.selectOption(library.id)
  await pick.locator('input[type=search]').fill('столица')
  assert.equal(await pick.locator('.bank-item').count(), 1)
  await page.keyboard.press('Escape')
  s.db.pack_rounds[0].mechanic = 'standard'
  await page.reload()
  await page.locator('.ed-pack-row .ed-row-open').click()
  await page.locator('.ed-round-open').first().click()
  await openBank()
  await pick.getByText('Два', { exact: true }).click()
  s.db.pack_questions.push({ ...initial[1], id: 'other-copy', round_id: 'dst', position: 11 })
  await pick.getByText('Перенести', { exact: true }).click()
  await pick.getByText(/Не удалось подтвердить/).waitFor()
  assert.equal(rows('dst').length, 1)
  assert.equal(rows('src').length, 4)
  await pick.getByText('Обновить список').click()
  const q2 = page.locator('.ed-qrow').filter({ hasText: 'Два' })
  await q2.waitFor()
  await openBank()
  await pick.getByText('Три', { exact: true }).click()
  s.db.packs[0].is_private = true
  await pick.getByText('Перенести', { exact: true }).click()
  await pick.getByText(/Не удалось подтвердить/).waitFor()
  assert.equal(rows('src').length, 4)
  s.db.packs[0].is_private = false
  await pick.getByText('Обновить список').click()
  await q2.locator('.ed-q-open').click()
  await page.locator('.qm-body textarea').first().fill('Мои правки')
  rows('dst')[0].round_id = 'elsewhere'
  await page.locator('.qm-foot .save').click()
  await page.getByText(/Сохранение не подтверждено/).waitFor()
  assert.equal(await page.getByText(/сохранено как черновик/).count(), 0)
  assert.equal(rows('elsewhere')[0].question_text, 'Два')
  assert.deepEqual(page.errs, [])
  console.log('BANK OK two banks, compatibility, synonyms, changed access, stale copies and edits')
  await page.context().close()
  // Пустой банк при просмотре не создаётся. Создание рубрики отдельно от отправки.
  s.db.packs = s.db.packs.slice(0, 1)
  s.db.pack_rounds = s.db.pack_rounds.slice(0, 1)
  s.db.pack_questions = [make('empty', 'dst', 0, 'Озеро')]
  page = await s.newPage({ width: 390, height: 844 })
  page.setDefaultTimeout(5000)
  const openGame = async () => {
    await page.locator('.ed-pack-row .ed-row-open').click()
    await page.locator('.ed-round-open').first().click()
    await page.getByRole('button', { name: 'Из банка', exact: true }).click()
  }
  await openGame()
  await page.getByText(/Здесь пока нет вопросов/).waitFor()
  await page.keyboard.press('Escape')
  assert.equal(s.db.packs.length, 1)
  await page.getByText('Действия', { exact: true }).click()
  await page.getByRole('menuitem', { name: /В банк/ }).click()
  await page.getByPlaceholder('Название рубрики').fill('Новая рубрика')
  await page.getByRole('button', { name: 'Создать рубрику' }).click()
  await page.locator('.bank-rubric-btn[aria-pressed=true]').waitFor()
  assert.equal(s.db.pack_questions.length, 1)
  await page.getByRole('button', { name: 'Копировать', exact: true }).click()
  await page.locator('.bank-dialog').waitFor({ state: 'hidden' })
  assert.equal(s.db.pack_questions.length, 2)
  assert.equal(rows('dst').length, 1)
  assert.equal(s.db.packs.length, 2)
  assert.equal(s.db.packs[1].status, 'bank')
  console.log('BANK OK empty, create rubric, copy to bank')
  s.db.editor_roles[0].role = 'editor'
  s.db.editor_roles[0].can_edit_all = false
  s.db.packs[0].created_by = s.db.editor_roles[0].user_id
  s.db.packs[1].created_by = 'another'
  s.db.pack_questions[1].question_text = 'Другой вопрос'
  await page.reload()
  await page.locator('.ed-who').filter({ hasText: /· редактор/ }).waitFor({ state: 'attached' })
  await openGame()
  await page.getByText('Другой вопрос', { exact: true }).click()
  assert.equal(await page.getByRole('button', { name: 'Перенести' }).count(), 0)
  assert.ok(await page.getByRole('button', { name: 'Копировать', exact: true }).isEnabled())
  assert.deepEqual(page.errs, [])
  await page.keyboard.press('Escape')
  await page.reload()
  await page.getByRole('button', { name: 'Банк вопросов', exact: true }).click()
  await page.locator('.ed-round-open').first().click()
  await page.locator('.ed-q-open').first().click()
  await page.locator('.pv-backdrop').waitFor()
  assert.equal(await page.locator('.qm-foot .save').count(), 0)
  console.log('BANK OK read-only bank')
} catch (e) {
  console.error('BANK FAILED', e, s.log.slice(-9), page?.errs)
  if (page && !page.isClosed()) await shot('failure')
  throw e
} finally { await s.close() }
