// Воспроизводим путь ведущего без боевой БД. Один вопрос, две независимые рамки.
import { start } from './stand.mjs'
import assert from 'node:assert/strict'
const stand = await start({ noBuild: !!process.env.NB })
let page
try {
  const { packs, pack_rounds, pack_questions } = stand.db
  const pack = { ...packs[0], theme: 'theatre', name: 'Театр' }
  const round = { ...pack_rounds[0], mechanic: 'standard', pack_id: pack.id, title_lines: ['Разминка'] }
  const q = { ...pack_questions[0], round_id: round.id, question_text: 'Вопрос о театре', hidden: false,
    answer: { mode: 'free_text', correct: 'Сцена', display: 'Сцена' }, answer_note: 'Пояснение',
    media: { question: [] }, service: { note: 'Сохранить' } }
  stand.db.packs = [pack]
  stand.db.pack_rounds = [round]
  stand.db.pack_questions = [q]
  for (const [width, height] of [[1280,720],[1920,1080]]) {
    q.service = { note: 'Сохранить' }
    page = await stand.newPage({ width, height })
    page.setDefaultTimeout(6000)
    const preview = async () => {
      await page.locator('.ed-pack-row .ed-row-open').click()
      await page.locator('.ed-round-open').first().click()
      await page.locator('.ed-tb-btn[aria-label="Просмотр"]:visible, .ed-hd-eye:visible').first().click()
      await page.locator('.lay-open').click()
    }
    const tab = label => page.getByRole('button', { name: label, exact: true }).last().click()
    const frame = page.locator('.th-manual [data-lay="text"]').first()
    await preview()
    await tab('Вручную')
    await frame.waitFor()
    await page.locator('button[title="Правим экран ответа"]').click()
    await tab('Вручную')
    await frame.waitFor()
    await page.locator('.lay-btn.ok').click()
    await page.locator('.lay-open').waitFor()
    assert.ok(q.service.layout?.question?.text && q.service.layout?.answer?.text)
    assert.equal(q.service.note, 'Сохранить')
    await page.reload()
    await preview()
    await frame.waitFor()
    await page.locator('button[title="Правим экран ответа"]').click()
    await frame.waitFor()
    assert.equal(await frame.innerText().then(s => s.toLowerCase().includes('сцена')), true)
    const saved = structuredClone(q.service)
    await tab('Авто')
    q.round_id = 'transferred'
    await page.locator('.lay-btn.ok').click()
    await page.getByText(/Не удалось сохранить компоновку/).waitFor()
    assert.deepEqual(q.service, saved)
    q.round_id = round.id
    // Другое окно изменило только эту вкладку после открытия.
    q.service.layout.answer.text.x = q.service.layout.answer.text.x === 0.1 ? 0.2 : 0.1
    const parallel = structuredClone(q.service)
    await page.locator('.lay-btn.ok').click()
    await page.getByText(/Компоновка изменилась в другом окне/).waitFor()
    assert.deepEqual(q.service, parallel)
    // Повтор после восстановления прежней версии. Параллельная правка
    // текста из формы между чтением и RPC должна остаться нетронутой.
    q.service = saved
    await page.route('**/rest/v1/rpc/save_editor_layout*', async route => {
      q.service.note = 'Новая пометка'
      await route.fallback()
    })
    await page.locator('.lay-btn.ok').click()
    await page.locator('.lay-open').waitFor()
    assert.equal(q.service.note, 'Новая пометка')
    assert.ok(q.service.layout.question.text)
    assert.equal(q.service.layout.answer, undefined)
    assert.deepEqual(page.errs, [])
    console.log('LAYOUT OK', width, height)
    await page.context().close()
  }
} catch (e) {
  console.error('LAYOUT FAILED', e, page?.errs, (await page?.locator('body').innerText())?.slice(-500))
  throw e
} finally { await stand.close() }
