// Render the shared web controls with React, then compare the same question
// with the APK's actual Preact adapter. No cloud session or TV is required.
const { chromium } = require('playwright')
const { buildSync } = require('esbuild')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname, '../..')
const { QUIZ_TV_PACKED: packed, SHOTS: shots } = process.env
const names = ['Команды', '← Назад', '↻ ПОВТОР ВОПРОСА', 'Ход игры', 'Время', 'Звук',
  'Пауза', 'Ещё', 'Просмотр назад', 'Показать ответ', 'Просмотр вперёд']
const state = {
  phase: 'question', index: 1, total: 3, packTitle: 'Разминка', packId: 'demo', ms: 22000,
  preview: [{}, { text: 'Какая планета ближе всего к Солнцу?', answer: 'В · Меркурий' }, {}],
  count: 5, teamStatus: ['Альфа', 'Бета', 'Вега', 'Гамма', 'Дельта'].map((name, i) => ({ name, id: name, done: i < 3 })),
}

const web = buildSync({
  stdin: { loader: 'tsx', resolveDir: root, contents: `
    import { useState } from 'react'
    import { createRoot } from 'react-dom/client'
    import { Dock } from './src/pages/admin/Dock'
    import { SecretAnswer } from './src/components/SecretAnswer'
    import { RemoteHead, RemoteDock, RemoteNav, RemotePauseButton,
      RemoteQuestion, RemoteReplies } from './src/pages/admin/RemoteParts'
    function Web({ s, send }) {
      const [dock, setDock] = useState(null)
      const q = s.preview[s.index]
      return <Dock.Provider value={dock}>
        <div className="cyber adm-root remote">
          <RemoteHead phase="Вопрос · 2 из 3" title={'Р1 · ' + s.packTitle} count={s.count}
            badge={<small className="link-badge">ОБЛАКО</small>} onTeams={send}/>
          <div className="adm-flex"><div className="adm-main">
            <div className="adm-mid">
              <RemoteQuestion index={s.index} total={s.total} text={q.text} answer={
                <SecretAnswer revealed={false} resetKey="demo"><b>{q.answer}</b></SecretAnswer>}/>
              <RemoteReplies teams={s.teamStatus}/>
            </div>
            <div className="adm-footer">
              <RemoteNav onBack={send} onRepeat={send} onAdvance={() => send('close')} reveal/>
            </div>
          </div></div>
          <RemoteDock setDock={setDock} onOverview={send} onTime={send} onSound={send} onMore={send}
            seconds={<span>22 с</span>} pause={<RemotePauseButton onClick={send}/>}
            onPrevious={send} onNext={send}/>
        </div>
      </Dock.Provider>
    }
    window.webRemote = (root, props) => createRoot(root).render(<Web {...props}/>)
  ` },
  bundle: true, write: false, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: [path.dirname(path.dirname(require.resolve('react/package.json')))],
}).outputFiles[0].text

async function render(browser, mode, width, height) {
  const tv = mode === 'tv'
  const page = await browser.newPage({ viewport: { width, height }, isMobile: true, hasTouch: true })
  page.setDefaultTimeout(5000)
  // Give localStorage a non-opaque origin. Nothing leaves the browser.
  await page.route('**/*', r => r.request().isNavigationRequest() ? r.fulfill({
    contentType: 'text/html; charset=utf-8',
    body: '<!doctype html><html lang="ru"><meta name="viewport" content="width=device-width, initial-scale=1"><body><div id="stage"></div>',
  }) : r.abort())
  await page.goto('https://phone.invalid/')
  if (tv) {
    await page.evaluate(() => { document.body.className = 'host' })
    for (const asset of ['app.css', 'remote.css']) await page.addStyleTag({ path: path.join(packed, asset) })
    await page.addScriptTag({ path: path.join(packed, 'remote.js') })
  } else {
    await page.addStyleTag({ content: '*{box-sizing:border-box}body{margin:0}' })
    for (const file of ['styles/parts/06-admin.css', 'styles/parts/26-admin.css', 'pages/admin/remote.css', 'pages/gamePause.css']) {
      await page.addStyleTag({ path: path.join(root, 'src', file) })
    }
    await page.addScriptTag({ content: web })
  }
  await page.evaluate(s => {
    window.actions = []
    const mount = window.tvRemote || window.webRemote
    mount(document.getElementById('stage'), { s, send: op => window.actions.push(op) })
  }, state)
  const primary = page.locator('.remote-slot button.primary')
  await primary.waitFor()
  const label = mode + ' ' + width
  assert.equal(await page.locator('button.primary').count(), 1, label)
  assert.equal(await page.locator('#qr').count(), 0, label)
  assert.match(await page.locator('.remote-replies summary').innerText(), /Ответили\s*3\s*\/\s*5/, label)
  const buttons = page.locator('button:visible')
  assert.equal(await buttons.count(), names.length, label)
  for (const [i, name] of names.entries()) {
    assert.equal(await buttons.nth(i).and(page.getByRole('button', { name, exact: true })).count(), 1, label + ' ' + name)
  }
  const boxes = await buttons.evaluateAll(nodes => nodes.map(el => {
    const { x, y, width, height } = el.getBoundingClientRect()
    if (el.disabled || x < 0 || y < 0 || x + width > innerWidth || y + height > innerHeight ||
        !el.contains(document.elementFromPoint(x + width / 2, y + height / 2))) throw Error(el.outerHTML)
    return [x, y, width, height]
  }))
  await page.screenshot({ path: path.join(shots, 'host-compare-' + width + '-' + mode + '.png') })
  await primary.tap()
  assert.deepEqual(await page.evaluate(() => window.actions), ['close'], label)
  await page.close()
  return boxes
}

async function run() {
  fs.mkdirSync(shots, { recursive: true })
  const browser = await chromium.launch()
  try {
    for (const [width, height] of [[320, 640], [375, 667], [430, 932]]) {
      const reference = await render(browser, 'web', width, height)
      const tv = await render(browser, 'tv', width, height)
      for (const [i, box] of tv.entries()) {
        assert.ok(box.every((v, j) => Math.abs(v - reference[i][j]) <= 1),
          width + ' ' + names[i] + ' web ' + reference[i] + ' vs TV ' + box)
      }
      console.log(width, names.length, 'controls matched in React and the TV APK within 1 CSS pixel')
    }
  } finally { await browser.close() }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
