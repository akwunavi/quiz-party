// После npm ci установите playwright-core и укажите CHROME, если google-chrome не в PATH.
// node e2e/bulldog/night-arena.cjs [каталог снимков]
// Реальный компонент проектора с локальными ставками preview. Никаких записей в игру.
const { chromium } = require('playwright-core')
const { execFileSync } = require('node:child_process')
const { mkdirSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')
const assert = require('node:assert/strict')
const output = process.argv[2] || join(tmpdir(), 'night-arena')
const night = '/arena/night-stadium.webp'
const winter = '/arena/stands_crowd.webp'

async function verify(page, origin, fallback) {
  const errors = [], resources = []
  page.on('pageerror', e => { errors.push(e.message); console.error(e.message) })
  // Даже при случайном отключении preview реальный сервер недоступен.
  await page.route('**/*', route => {
    const req = route.request(), url = new URL(req.url())
    if (req.method() !== 'GET' || url.origin !== origin || url.pathname.startsWith('/rest/')) {
      if (['fetch', 'xhr'].includes(req.resourceType()) || req.method() !== 'GET') errors.push(req.method() + ' ' + url.pathname)
      return route.abort()
    }
    if (url.pathname.endsWith(night) && fallback) return route.fulfill({ status: 404, body: '' })
    return route.continue()
  })
  page.on('response', r => {
    const path = new URL(r.url()).pathname
    for (const id of [night, winter]) if (path.endsWith(id)) resources.push([id, r.status()])
  })
  // Фиксируем Date.now, но не rAF и не декодирование. Сравниваем одинаковое время гонки.
  await page.clock.setFixedTime(new Date('2026-07-01T12:00:00Z'))
  await page.goto(origin + '/quiz-party/e2e/bulldog/harness.html')
  await page.waitForSelector('canvas.bulldog-canvas')
  page.on('framenavigated', frame => { if (frame === page.mainFrame()) errors.push('Стенд перезагрузился') })
  const times = await page.evaluate(async () => {
    const { raceFor } = await import('/quiz-party/src/lib/bulldog/engine.ts')
    const { T } = await import('/quiz-party/src/lib/bulldog/config.ts')
    const race = raceFor(328, 42), start = T.transition + T.countdown
    return { race: start + 16, finish: start + race.end + 2, podium: start + race.end + T.finishHold + T.podiumTransition + 7 }
  })
  const phase = async (target, cfg) => {
    await page.evaluate(c => window.harness.set(c), cfg)
    await page.waitForFunction(t => {
      const s = window.__stats
      return s?.phase === t && !s.loading && s.bitmaps >= 5 && (!['preparing', 'race'].includes(t) || s.raceReady)
    }, target, { timeout: 60000 })
  }
  async function shot(kind, label, width) {
    await page.evaluate(() => document.fonts.ready.then(() => true))
    // Проверяем отрисованные кадры разных атласов, включая временный холст зимней арены.
    const metrics = await page.evaluate(async () => {
      const images = new Set(), ctx = CanvasRenderingContext2D.prototype, draw = ctx.drawImage
      ctx.drawImage = function (...args) {
        if (args.length === 9 && args[0] instanceof ImageBitmap && args[3] < 320 && args[4] < 320) images.add(args[0])
        return draw.apply(this, args)
      }
      try {
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      } finally { ctx.drawImage = draw }
      const canvas = document.querySelector('.bulldog-canvas'), rect = canvas.getBoundingClientRect()
      const sample = document.createElement('canvas')
      sample.width = 100; sample.height = 30
      const g = sample.getContext('2d')
      g.drawImage(canvas, 0, canvas.height / 2, canvas.width, canvas.height / 2, 0, 0, 100, 30)
      const data = g.getImageData(0, 0, 100, 30).data
      let blue = 0, snow = 0
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 2] > 100 && data[i + 2] - data[i] > 75 && data[i] < 100) blue++
        if (data[i + 2] > 145 && data[i] > 110 && data[i + 1] > 105) snow++
      }
      return { dogs: images.size, blue, snow, full: rect.width >= innerWidth - 1 && rect.height >= innerHeight - 1, fits: rect.width > innerWidth * .7 && rect.height > innerHeight * .6 &&
        rect.left >= -1 && rect.right <= innerWidth + 1 && rect.top >= -1 && rect.bottom <= innerHeight + 1 }
    })
    const name = kind + '-' + label + '-' + width
    await page.screenshot({ path: join(output, name + '.jpg'), quality: 93 })
    console.log(name, metrics)
    assert(metrics.fits, name)
    if (kind === 'night') assert(metrics.full, name + ' • сцена не заполняет проектор')
    if (label === 'race') {
      assert(metrics.dogs >= 5, name + ' • нужны все пять собак')
      // Широкие допуски для света и теней. Один успешный HTTP-ответ не гарантирует, что сменился холст.
      if (kind === 'night') assert(metrics.blue > 1500, name + ' • не видно синей дорожки')
      if (kind === 'winter') assert(metrics.snow > 1100, name + ' • не видно снега')
      if (kind === 'fallback') assert(metrics.blue < 1500, name + ' • осталась ночная дорожка')
    }
    if (label === 'podium') assert(metrics.dogs >= 3, name + ' • пустые тумбы')
  }
  async function run(arenaId, width) {
    const kind = fallback ? 'fallback' : arenaId || 'night'
    await page.setViewportSize({ width, height: width * 9 / 16 })
    await phase('select', {
      arenaId, seed: 328, courseSec: 42, stage: 'betting',
      teams: ['Север', 'Волна', 'Искра', 'Маяк', 'Ветер'].map((name, i) => ({ name, dog: i + 1 })),
    })
    await phase('preparing', { stage: 'preparing' })
    for (const label of ['race', 'finish', 'podium']) {
      await phase(label, { stage: 'running', startOffsetSec: times[label] })
      await shot(kind, label, width)
    }
    const asset = kind === 'winter' ? winter : night
    assert(resources.some(([id, status]) => id === asset && status === (fallback ? 404 : 200)), JSON.stringify(resources))
  }
  await run(undefined, 1280) // прежний пакет без выбора арены
  assert(!resources.some(([id]) => id === winter), 'Зимняя графика запрошена для ночной арены')
  if (!fallback) {
    await run('winter', 1280)
    await run('night', 1920) // возврат к ночной арене на том же экране, с теми же seed и D
  }
  assert.deepEqual(errors, [])
}

async function main() {
  mkdirSync(output, { recursive: true })
  const { createServer } = await import('vite')
  const vite = await createServer({
    server: { host: '127.0.0.1', port: 0, hmr: false },
    optimizeDeps: { include: ['react-router-dom'], entries: ['e2e/bulldog/harness.html'] },
  })
  let browser
  try {
    await vite.listen()
    const origin = 'http://127.0.0.1:' + vite.httpServer.address().port
    browser = await chromium.launch({ executablePath: process.env.CHROME || execFileSync('which', ['google-chrome'], { encoding: 'utf8' }).trim() })
    for (const fallback of [false, true]) {
      const page = await browser.newPage({ serviceWorkers: 'block' })
      try { await verify(page, origin, fallback) }
      finally { await page.close() }
    }
  } finally {
    await browser?.close()
    await vite.close()
  }
}
main().catch(e => { console.error(e); process.exitCode = 1 })
