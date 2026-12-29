// Launch against the Java pilot fixture only. Never print pairing fragments.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const teams = [
  ['Пять минут', [1, 2, 0], 3],
  ['Кофе & чай', [1, 2, 3], 2],
  ['Изподвыподверта', [2, 2, 1], 1],
  ['Пультики', [0, 0, 0], 1],
  ['Пятый элемент', [3, 0, 1], 0],
]
const tvSize = { width: 1280, height: 720 }
const phone = { width: 375, height: 667 }
const shots = process.env.SHOTS

async function run() {
  const screen = new URL(process.env.SCREEN_URL)
  assert.equal(screen.hostname, '127.0.0.1')
  fs.mkdirSync(shots, { recursive: true })
  const errors = []
  const browser = await chromium.launch()
  try {
    async function open(url, viewport) {
      assert.equal(new URL(url).origin, screen.origin)
      const mobile = viewport === phone
      const context = await browser.newContext({
        viewport, isMobile: mobile, hasTouch: mobile, serviceWorkers: 'block',
      })
      await context.route('**/*', route => {
        if (new URL(route.request().url()).origin === screen.origin) return route.continue()
        errors.push('External request')
        return route.abort()
      })
      const page = await context.newPage()
      page.setDefaultTimeout(9000)
      page.on('pageerror', e => errors.push(e.message))
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
      await page.goto(url)
      return page
    }

    async function checkLayout(page, label) {
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      const outside = await page.evaluate(() => {
        const view = document.documentElement
        if (view.scrollWidth > innerWidth + 1) return 'horizontal overflow'
        if (innerWidth > 1000 && view.scrollHeight > innerHeight + 1) return 'TV overflow'
        for (const el of document.querySelectorAll('button, input, #qr, #final tr, [data-choice]')) {
          const r = el.getBoundingClientRect()
          if (!r.width || !r.height) continue
          if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1) {
            return el.id || el.tagName
          }
        }
        return null
      })
      assert.equal(outside, null, label + ': ' + outside)
    }
    async function snapshot(page, name) {
      await checkLayout(page, name)
      assert.equal(await page.locator('#qr:visible').count(), 0, 'No QR in artifacts')
      await page.screenshot({ path: path.join(shots, name + '.png'), animations: 'disabled' })
    }

    const tv = await open(screen.href, tvSize)
    async function qr(role) {
      const qr = tv.locator('#qr[data-url*="#' + role + '="]')
      await qr.waitFor()
      await checkLayout(tv, role)
      return qr.getAttribute('data-url')
    }
    await qr('host')
    await tv.reload()
    await qr('host')
    const background = await tv.evaluate(async () => {
      const image = new Image()
      image.src = '/house.webp'
      await image.decode()
      await document.fonts.ready
      return [image.naturalWidth, image.naturalHeight, document.fonts.check('700 24px Lora', 'Игра')]
    })
    console.log('Theatre background', background)
    if (process.env.QUIZ_TV_PACKED) {
      assert.equal(background[0], 1280)
      assert.ok(Math.abs(background[1] - 720) < 2)
      assert.equal(background[2], true)
    }
    const host = await open(await qr('host'), phone)
    const join = await qr('join')
    const players = await Promise.all(teams.map(async ([name]) => {
      const player = await open(join, phone)
      await player.fill('#name', name)
      await player.click('#join')
      return player
    }))
    await host.waitForSelector('#count:text-is("5")')
    await host.reload()
    await host.waitForSelector('#count:text-is("5")')
    await host.click('#start')

    const pages = [tv, host, ...players]
    const phase = (name, i) => Promise.all(pages.map(page => page.waitForSelector(
      'body[data-phase="' + name + '"]' + (i == null ? '' : '[data-index="' + i + '"]')
    )))
    async function capture(name) {
      await snapshot(tv, 'tv-720-' + name)
      await tv.setViewportSize({ width: 1920, height: 1080 })
      await snapshot(tv, 'tv-1080-' + name)
      await tv.setViewportSize(tvSize)
      await snapshot(host, 'host-' + name)
      await snapshot(players[1], 'player-' + name)
    }
    for (let i = 0; i < 3; i++) {
      await phase('question', i)
      await Promise.all(players.map(async (page, k) => {
        const choice = '[data-choice="' + teams[k][1][i] + '"]'
        assert.equal(await page.locator('[data-choice]').count(), 4)
        await page.click(choice)
        await page.waitForSelector(choice + '[aria-pressed="true"] .receipt')
        if (k === 1 && i === 0) {
          await page.reload()
          await page.waitForSelector(choice + '[aria-pressed="true"] .receipt')
        }
        assert.equal(await page.locator('[data-choice][aria-pressed="true"]').count(), 1)
      }))
      await host.waitForSelector('#received:text-is("5")')
      if (i === 0) await capture('question')
      await host.click('#close')
      await phase('reveal', i)
      await host.click('#next')
      console.log('Question ' + (i + 1) + ' complete')
    }

    await phase('final')
    await capture('result')
    const rows = tv.locator('#final tr[data-name]')
    assert.equal(await rows.count(), teams.length)
    for (const [name, , expected] of teams) {
      const score = tv.locator('#final tr[data-name="' + name + '"] td.score')
      assert.equal((await score.innerText()).trim(), String(expected), name)
    }
    assert.deepEqual(errors, [])
    console.log('TV, host and five independent teams passed. All 15 answers and scores checked.')
  } finally {
    await browser.close()
  }
}
run().catch(error => {
  console.error(String(error.stack || error).replace(/#(host|screen|join)=[^\s"']+/g, '#[redacted]'))
  process.exitCode = 1
})
