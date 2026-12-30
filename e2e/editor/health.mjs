import assert from 'node:assert/strict'
import { start, SB } from './stand.mjs'

const s = await start()
try {
  const stamp = Math.floor(Date.now()/1000)
  for (const width of [320, 390, 1280]) {
    const p = await s.newPage({ width, height: 812, touch: width < 600 })
    let backup = 'failed'
    let requests = 0
    await p.route(SB + '/rest/v1/rpc/is_owner', r => r.fulfill({ json: true }))
    await p.route(SB + '/quiz-health/v1', r => {
      requests++
      assert.equal(r.request().headers().authorization, 'Bearer tok')
      return r.fulfill({ json: { schema: 1, at: stamp, dump: stamp - 1800, media: stamp - 1600,
        check: stamp - 10, disk: 75, migration: '0028', replica: null, remote: 'disabled', backup } })
    })
    await p.reload()
    const block = p.locator('.qp-health')
    await block.locator('[role=alert]').waitFor()
    await block.getByRole('button', { name: 'Состояние системы' }).click()
    await block.getByText('0028').waitFor()
    assert.equal(await block.evaluate(el => [el, ...el.querySelectorAll('*')].every(node => {
      const r = node.getBoundingClientRect()
      return r.left >= -1 && r.right <= innerWidth+1 && (!node.clientWidth || node.scrollWidth <= node.clientWidth+1)
    })), true)
    await block.screenshot({path: 'owner-' + width + '.png'})
    backup = 'ok'
    await block.getByRole('button', { name: 'Обновить' }).click()
    await block.locator('[role=alert]').waitFor({ state: 'detached' })
    assert.ok(requests >= 2)
    assert.equal(p.errs.length, 0)
    await p.close()
    console.log('OWNER LAYOUT OK', width)
  }
  s.db.editor_roles[0].role = 'editor'
  const other = await s.newPage({ width: 360, height: 800 })
  await other.getByText('Владелец · редактор', { exact: false }).first().waitFor({ state: 'attached' })
  assert.equal(await other.locator('.qp-health').count(), 0)
  console.log('EDITOR HIDDEN OK')
} finally { await s.close() }
