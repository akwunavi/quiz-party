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

// Only the local JVM fixture may reach this test origin. Browsers must use the TV proxy.
function packOrigin(folder, manifest) {
  const files = new Map([['/manifest.json', { mime: 'application/json', file: 'manifest.json' }]])
  for (const { hash, mime } of manifest.files) {
    assert.match(hash, /^[a-f0-9]{64}$/)
    files.set('/' + hash, { mime, file: hash })
  }
  const state = { broken: true, failed: 0, served: new Set() }
  state.server = require('node:http').createServer((req, res) => {
    const item = files.get(req.url)
    if (!item || !['HEAD', 'GET'].includes(req.method)) return res.writeHead(404).end()
    const { file, mime } = item
    if (file !== 'manifest.json' && state.broken) {
      state.failed++
      return res.writeHead(503, { 'Content-Length': 0, 'Cache-Control': 'no-store' }).end()
    }
    const source = path.join(folder, file)
    const length = fs.statSync(source).size
    let start = 0, end = length - 1
    const range = req.headers.range
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range)
      if (match && match[1]) {
        start = Number(match[1])
        if (match[2]) end = Math.min(end, Number(match[2]))
      } else if (match && match[2]) start = Math.max(0, length - Number(match[2]))
      else start = length
      if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + length }).end()
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + length)
    }
    res.writeHead(range ? 206 : 200, {
      'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1,
      'Content-Type': mime, 'Cache-Control': 'no-store',
    })
    if (req.method === 'HEAD') return res.end()
    if (file !== 'manifest.json') state.served.add(file)
    if (state.cut && file !== 'manifest.json') {
      state.cut = false
      state.expect = [file, Math.floor(length/2)]
      res.end(fs.readFileSync(source).subarray(0, state.expect[1]))
      return
    }
    if (state.expect && state.expect[0] === file) {
      state.correctRange = start === state.expect[1] && start > 0
      state.expect = null
    }
    fs.createReadStream(source, { start, end }).on('error', () => res.destroy()).pipe(res)
  })
  return state
}

async function run() {
  const screen = new URL(process.env.SCREEN_URL)
  assert.equal(screen.hostname, '127.0.0.1')
  fs.mkdirSync(shots, { recursive: true })
  const errors = []
  let testingOutage = false, missingLibrary = false, retiringPhone
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] })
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
      page.on('console', m => {
        if (m.type() !== 'error') return
        if (page === retiringPhone && m.location().url.endsWith('/api') &&
            /^Failed to load resource:.*409/.test(m.text())) return
        if (missingLibrary && page === host && m.location().url.endsWith('/library.js') &&
            /^Failed to load resource:/.test(m.text())) return
        if (!mobile && testingOutage && /^Failed to load resource:/.test(m.text())) return
        errors.push(m.text())
      })
      await page.goto(url)
      return page
    }

    let host
    async function checkLayout(page, label) {
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      const outside = await page.evaluate(({ isHost, width }) => {
        const view = document.documentElement
        if (view.scrollWidth > innerWidth + 1) return 'horizontal overflow'
        if (innerWidth > 1000 && view.scrollHeight > innerHeight + 1) return 'TV overflow'
        const shelf = document.getElementById('shelf')
        if (shelf && shelf.scrollWidth > shelf.clientWidth + 1) return 'library overflow'
        const panel = document.querySelector('.adm-ov-panel')
        if (isHost) {
          if (innerWidth > width + 1) return 'phone viewport expanded'
          if (panel) {
            const box = panel.getBoundingClientRect()
            if (box.top < -1 || box.bottom > innerHeight + 1) return 'dialog too tall'
            if (box.left < -1 || box.right > innerWidth + 1 || panel.scrollWidth > panel.clientWidth + 1) {
              const edges = Array.from(panel.children, el=>{
                const rect=el.getBoundingClientRect()
                return [el.id || el.className || el.nodeName, rect.left, rect.right, el.scrollWidth]
              })
              return 'dialog horizontal overflow '+JSON.stringify([panel.scrollWidth,panel.clientWidth,edges])
            }
          }
        }
        for (const el of (shelf || panel || document).querySelectorAll('button, input, #qr, #final tr, [data-choice], #stage-media img, #stage-media video')) {
          const r = el.getBoundingClientRect()
          if (!r.width || !r.height) continue
          // Only the scrollable phone content can extend below the fold.
          const fixed = isHost && !shelf && (panel ? el.matches('[aria-label="Закрыть"]') :
            el.closest('.remote-dock, .remote-tools, .remote-actions'))
          const name = el.id || el.getAttribute('aria-label') || el.tagName
          if (r.left < -1 || r.right > innerWidth + 1) return name
          if ((!isHost || fixed) && (r.top < -1 || r.bottom > innerHeight + 1)) return name
          if (fixed && !el.disabled && !el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))) {
            return name + ' covered'
          }
        }
        return null
      }, { isHost: page === host, width: page.viewportSize().width })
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
    const firstPair = await qr('host')
    host = await open(firstPair, phone)
    async function joinTeams() {
      const join = await qr('join')
      return Promise.all(teams.map(async ([name]) => {
        const player = await open(join, phone)
        await player.fill('#name', name)
        await player.click('#join')
        return player
      }))
    }
    let players = await joinTeams()
    await host.waitForSelector('#count:text-is("5")')
    await players[0].waitForSelector('body.player[data-phase="lobby"]')
    const wrongTab = await players[0].context().newPage()
    await wrongTab.goto(firstPair)
    await wrongTab.getByText('Код уже использован').waitFor({timeout:5000})
    await wrongTab.close()
    const restored = await players[0].context().newPage()
    await restored.goto(screen.origin)
    await restored.waitForSelector('body.player[data-phase="lobby"]', {timeout:5000})
    assert.equal(await restored.locator('#role').textContent(),teams[0][0])
    await restored.close()
    // A single missing script must not strand the remote or double-load its other assets.
    const requests = []
    host.on('request', req => requests.push(new URL(req.url()).pathname))
    missingLibrary = true
    await host.route('**/library.js', route => route.fulfill({ status:503, body:'' }), { times:1 })
    await host.reload()
    await host.waitForSelector('#count:text-is("5")')
    missingLibrary = false
    assert.equal(requests.filter(p => p === '/library.js').length, 2)
    assert.equal(requests.filter(p => p === '/remote.js').length, 1)
    console.log('The phone restored a missing library script without a manual reload.')

    const phase = (name, i) => Promise.all([tv, host, ...players].map(page => page.waitForSelector(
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
    const widths = [{width: 320, height: 640}, phone, {width: 430, height: 932}]
    const panel = '.adm-ov-panel'
    const tool = name => (name === 'Команды' ? '.remote-head' : '.remote-tools') + ' [aria-label="' + name + '"]'
    async function waitApi(action) {
      const res = await host.waitForResponse(r => r.request().method() === 'POST' &&
        new URL(r.url()).pathname === '/api' && r.request().postDataJSON().action === action)
      assert.ok(res.ok(), 'Host API rejected ' + action)
      return res.json()
    }
    async function openPanel(name) {
      await host.click(tool(name))
      await host.waitForSelector(panel + ' [aria-label="Закрыть"]')
      await host.locator(panel).evaluate(el => Promise.all(el.getAnimations()
        .filter(anim => anim.effect?.getTiming().iterations === 1)
        .map(anim => anim.finished.catch(() => {}))))
    }
    async function closePanel() {
      await host.click(panel + ' [aria-label="Закрыть"]')
      await host.waitForSelector(panel, { state: 'hidden' })
    }
    async function hostLobby() {
      const joining = await qr('join')
      for (const viewport of widths) {
        await host.setViewportSize(viewport)
        await snapshot(host, 'host-lobby-' + viewport.width)
        await library()
        await snapshot(host, 'host-library-' + viewport.width)
        await host.click('#shelf-close')
        await host.waitForSelector('#shelf', { state: 'detached' })
        await openPanel('Команды')
        await snapshot(host, 'host-teams-' + viewport.width)
        await closePanel()
        await openPanel('Ещё')
        await snapshot(host, 'host-more-' + viewport.width)
        await closePanel()
      }
      await host.setViewportSize(phone)
      await openPanel('Ещё')
      host.once('dialog', d => d.accept())
      await host.click('#change-host')
      await host.waitForSelector('#cancel-host')
      await host.waitForSelector('#qr[data-url*="#host="]')
      const privateLink = await host.locator('#qr').getAttribute('data-url')
      assert.ok(privateLink && privateLink !== firstPair, 'Replacement QR must rotate')
      assert.ok((await qr('join')) === joining, 'Private handover must leave team registration on the TV')
      await host.click('#cancel-host')
      assert.ok((await qr('join')) === joining, 'Cancelling replacement must keep the original team QR')
      await host.waitForSelector('#count:text-is("5")')
      await host.waitForSelector(panel, { state: 'hidden' })
      await openPanel('Ещё')
      host.once('dialog', d=>d.accept())
      await host.click('#change-host')
      await host.waitForSelector('#qr[data-url*="#host="]')
      const nextLink = await host.locator('#qr').getAttribute('data-url')
      assert.ok(nextLink && nextLink !== privateLink)
      const previous = host
      retiringPhone = previous
      host = await open(nextLink, phone)
      await host.waitForSelector('#count:text-is("5")')
      await previous.waitForSelector('#stage:text-is("Подключись по QR-коду заново")')
      await previous.context().close()
      retiringPhone = undefined
      assert.ok((await qr('join'))===joining)
      console.log('Private host QR, cancellation, transfer, revocation of the previous phone and all five registrations passed.')
    }
    async function hostQuestion() {
      await host.waitForSelector('#time')
      const before = await waitApi('state')
      for (const viewport of widths) {
        await host.setViewportSize(viewport)
        await host.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
        await checkLayout(host, 'scrolled remote ' + viewport.width)
        await host.evaluate(() => window.scrollTo(0, 0))
        await snapshot(host, 'host-question-' + viewport.width)
        for (const [name, id] of [['Ход игры', 'overview'], ['Время', 'clock'], ['Звук', 'sound']]) {
          await openPanel(name)
          if (id === 'overview' && viewport.width === 320) {
            const previous = await host.locator(panel).innerText()
            await host.click(panel + ' .remote-numbers button:nth-child(2)')
            await host.waitForFunction(([selector, old]) => {
              const view = document.querySelector(selector)
              return view && view.innerText !== old
            }, [panel, previous])
          }
          await snapshot(host, 'host-' + id + '-' + viewport.width)
          await closePanel()
        }
      }
      await host.setViewportSize(phone)
      const after = await waitApi('state')
      for (const key of ['phase', 'index', 'rev', 'received', 'paused']) {
        assert.equal(after[key], before[key], 'Opening controls changed ' + key)
      }
      assert.ok(after.ms > 0 && after.ms < before.ms, 'The question clock should keep running during preview')
      await phase('question', 0)
      assert.equal(after.preview, undefined, 'Unchanged host previews should stay on the phone')
      console.log('Phone controls at 320, 375 and 430 passed. Preview did not change the live question.')

      // Simulate a phone reaching the old deadline before its next successful
      // poll receives a positive time extension for the same question.
      const phoneWithLag = players[0]
      await phoneWithLag.route('**/api', async route=>{
        const response = await route.fetch()
        const data = await response.json()
        assert.equal(data.phase,'question')
        await route.fulfill({response,json:{...data,ms:0}})
      }, {times:1})
      await phoneWithLag.waitForSelector('button[data-choice]:disabled')
      await phoneWithLag.waitForSelector('button[data-choice]:enabled')
      console.log('The phone reopened answering on a positive server clock for the same question.')
    }
    async function repeatQuestion() {
      const before = await waitApi('state')
      const [after] = await Promise.all([waitApi('repeat'), host.click('#repeat')])
      assert.ok(after.rev > before.rev && after.ms > before.ms, 'Repeat should restart the question clock')
      assert.equal(after.index, before.index)
      assert.equal(after.received, teams.length)
      await phase('question', 0)
      for (const [k, player] of players.entries()) {
        await player.waitForSelector('[data-choice="' + teams[k][1][0] + '"][aria-pressed="true"] .receipt')
      }
      console.log('Repeat restarted the timer without dropping the five receipts.')
    }
    async function revisitAnswer() {
      await host.click('#back')
      await phase('reveal', 0)
      await host.waitForSelector('#received:text-is("5")')
      for (const player of players) {
        assert.equal(await player.locator('button[data-choice]:enabled').count(), 0, 'Revealed question must stay sealed')
      }
      await host.click('#next')
      await phase('question', 1)
      console.log('Back showed the sealed answer and Next returned to the next question.')
    }
    async function volumeFromPhone() {
      await openPanel('Звук')
      const volume = host.locator('#volume[type="range"]')
      const [after] = await Promise.all([waitApi('volume'), volume.evaluate(el => {
        el.value = '65'
        el.dispatchEvent(new Event('change', { bubbles: true }))
      })])
      assert.equal(after.volume, 65)
      await tv.waitForFunction(() => {
        const audio = document.querySelector('#stage-media audio')
        return audio && Math.abs(audio.volume - .65) < .001
      })
      const mute = panel+' button:has-text("Приглушить медиа")'
      await host.waitForSelector(mute)
      const [muted] = await Promise.all([waitApi('volume'), host.click(mute)])
      assert.equal(muted.volume,0)
      await host.waitForSelector(panel+' button:has-text("Вернуть звук медиа")')
      await closePanel()
      await openPanel('Звук')
      const [restored] = await Promise.all([waitApi('volume'), host.click(panel+' button:has-text("Вернуть звук медиа")')])
      assert.equal(restored.volume,65)
      await closePanel()
      console.log('The host phone adjusted the volume on the active TV audio element.')
    }
    async function play(mode, manifest, origin) {
      if (manifest) {
        players = await joinTeams()
        await host.waitForSelector('#count:text-is("5")')
      } else await hostLobby()
      await host.click('#start')
      await phase('round_intro')
      if (!manifest) await capture('round-intro')
      if (origin) testingOutage = true
      await host.click('#next')
      if (origin) {
        await host.waitForSelector('#retry', { timeout: 20000 })
        assert.ok(origin.failed > 0, 'First online media failed at the origin')
        await snapshot(host, 'host-online-retry')
        origin.broken = false
        await host.click('#retry')
      }
      for (let i = 0; i < 3; i++) {
        await phase('question', i)
        testingOutage = false
        if (mode === 'demo' && i === 0) await hostQuestion()
        if (mode === 'demo' && i === 1) await revisitAnswer()
        if (manifest) {
          const hash = manifest.questions[i].media
          if (hash) {
            const file = manifest.files.find(f => f.hash === hash)
            const tag = file.mime.startsWith('image/') ? 'img' : file.mime.split('/')[0]
            await tv.waitForFunction(selector => {
              const el = document.querySelector(selector)
              return el && (el.tagName === 'IMG' ? el.naturalWidth > 0 : el.readyState >= 2)
            }, '#stage-media ' + tag)
            if (tag !== 'img') {
              await tv.waitForFunction(t => document.querySelector('#stage-media ' + t)?.currentTime > 0, tag)
            }
          }
          for (const phone of [host, ...players]) {
            assert.equal(await phone.locator('#stage-media img, audio, video').count(), 0)
          }
          if (mode === 'offline' && i === 1) await volumeFromPhone()
          if (origin && i === 2) {
            // Different from the 503 on first load. Force a decoder error
            // during playback and check that recovery keeps the timer paused.
            await tv.locator('#stage-media video').evaluate(el => {
              el.dispatchEvent(new Event('error')) // Poster error has no MediaError.
            })
            await tv.waitForTimeout(800)
            assert.equal(await host.locator('#retry').count(), 0)
            await tv.locator('#stage-media video').evaluate(el => {
              Object.defineProperty(el, 'error', { value: { code: 3 } }) // MEDIA_ERR_DECODE
              el.dispatchEvent(new Event('error'))
            })
            await host.waitForSelector('#retry')
            assert.equal(await host.locator('.game-pause-screen h1').innerText(), 'Пауза')
            await snapshot(host, 'host-video-recovery')
            await host.click('#retry')
            await host.waitForSelector('#resume')
            await tv.waitForFunction(() => {
              const video = document.querySelector('#stage-media video')
              return video && video.readyState >= 2 && video.paused
            })
            await host.click('#resume')
            await tv.waitForFunction(() => document.querySelector('#stage-media video')?.currentTime > 0)
            console.log('TV resumed playback only after media recovery and host confirmation.')
          }
          await capture(mode + '-q' + (i + 1))
          if (i === 0) {
            await host.click('#pause')
            await host.waitForSelector('#resume')
            assert.match(await host.locator('#resume').innerText(), /продолжить игру/i)
            await snapshot(host, 'host-' + mode + '-pause')
          }
        }
        if (mode === 'offline' && i === 0) {
          const rapid = players[3]
          let received
          const saved = new Promise(resolve=>{received=resolve})
          let release
          const wait = new Promise(resolve=>{release=resolve})
          const delayFirst = async route=>{
            if(route.request().postDataJSON().action!=='answer') return route.continue()
            const response = await route.fetch()
            received()
            await wait
            await route.fulfill({response})
          }
          await rapid.route('**/api',delayFirst)
          await rapid.click('button[data-choice="2"]')
          await saved
          assert.equal(await rapid.locator('.receipt').count(),0)
          await rapid.click('button[data-choice="1"]')
          await rapid.click('button[data-choice="0"]')
          assert.equal(await rapid.locator('#notice').textContent(),'')
          release()
          await rapid.waitForSelector('[data-choice="0"] .receipt')
          await rapid.unroute('**/api',delayFirst)
          console.log('Rapid edits: only confirmed answers received ticks and the last choice won.')

          // Simulate an interrupted JSON receipt after the TV accepted an
          // earlier choice. The last tap must not vanish behind that receipt.
          let accepted, interrupt
          const uploaded = new Promise(resolve=>{accepted=resolve})
          const disconnect = new Promise(resolve=>{interrupt=resolve})
          const lost = async route=>{
            if (route.request().postDataJSON().action!=='answer') return route.continue()
            await route.fetch()
            accepted()
            await disconnect
            await route.fulfill({status:200,contentType:'application/json',body:'{'})
          }
          await rapid.route('**/api',lost)
          await rapid.click('button[data-choice="2"]')
          await uploaded
          await rapid.click('button[data-choice="0"]')
          interrupt()
          await rapid.waitForSelector('#notice:text-matches("Ответ не пришёл")')
          await rapid.waitForSelector('[data-choice="2"] .receipt')
          await rapid.unroute('**/api',lost)
          console.log('Lost receipt: confirmed server choice restored, undelivered edit reported.')
        }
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
        if (mode === 'offline' && i === 0) {
          const prior = players[0]
          await host.click('#paused-teams')
          await host.click('[data-transfer="' + teams[0][0] + '"]')
          await host.waitForSelector('#qr[data-url*="#team="]')
          assert.equal(await tv.locator('#qr').count(), 0)
          const transfer = await host.locator('#qr').getAttribute('data-url')
          const occupied = await players[1].context().newPage()
          await occupied.goto(transfer)
          await occupied.getByText('Этот телефон уже в игре. Возьми другой телефон').waitFor({timeout:5000})
          await occupied.close()
          retiringPhone = prior
          players[0] = await open(transfer, phone)
          const receipt = '[data-choice="' + teams[0][1][i] + '"][aria-pressed="true"] .receipt'
          await players[0].waitForSelector(receipt)
          await players[0].reload()
          await players[0].waitForSelector(receipt)
          assert.equal(await players[0].locator('#role').textContent(),teams[0][0])
          await prior.waitForSelector('#stage:text-is("Подключись по QR-коду заново")')
          await prior.context().close()
          retiringPhone = undefined
          await host.waitForSelector('#received:text-is("5")')
          await host.waitForSelector('#resume')
          console.log('Private team handoff: same saved answer and pause, five teams, previous phone retired.')
        }
        if (manifest && i === 0) {
          await host.click('#resume')
          await host.waitForSelector('#pause')
        }
        await host.waitForSelector('#received:text-is("5")')
        if (!manifest && i === 0) {
          await capture('question')
          await repeatQuestion()
        }
        await host.click('#close')
        await phase('reveal', i)
        if (!manifest && i === 0) await capture('answer')
        await host.click('#next')
        console.log(mode + ' question ' + (i + 1) + ' complete')
      }
      await phase('final')
      await capture(manifest ? mode + '-result' : 'result')
      const rows = tv.locator('#final tr[data-name]')
      assert.equal(await rows.count(), teams.length)
      for (const [name, , expected] of teams) {
        const score = tv.locator('#final tr[data-name="' + name + '"] td.score')
        assert.equal((await score.innerText()).trim(), String(expected), name)
      }
      await host.click('#results')
      const games = host.locator('[data-result]')
      const expectedGames = {demo:1, offline:2, online:3}[mode]
      await host.waitForFunction(n => document.querySelectorAll('[data-result]').length === n, expectedGames)
      assert.equal(new Set(await games.evaluateAll(rows=>rows.map(r=>r.dataset.result))).size, expectedGames)
      await snapshot(host, 'host-history-'+mode)
      const download = async label=>{
        const [file] = await Promise.all([host.waitForEvent('download'),games.first().getByText(label,{exact:true}).click()])
        return fs.readFileSync(await file.path(), 'utf8')
      }
      const result = JSON.parse(await download('JSON'))
      assert.equal(result.teams.length,5)
      assert.equal(result.revision, mode==='offline'?2:1)
      assert.equal(result.id,await games.first().getAttribute('data-result'))
      const csv = await download('Скачать CSV')
      assert.equal(csv.trim().split(/\r?\n/).length,16)
      for (const [name,answers,score] of teams) {
        const saved = result.teams.find(t=>t.name===name)
        assert.deepEqual(saved.answers,answers)
        assert.equal(saved.score,score)
        assert.ok(csv.includes(name))
      }
      await closePanel()
      assert.deepEqual(errors, [])
      console.log(mode + ': TV, host and five independent teams passed. All 15 answers and scores checked.')
    }

    await play('demo')
    const packs = process.env.QUIZ_TV_PACKS
    if (!packs) return
    const online = path.join(packs, 'online')
    const manifest = JSON.parse(fs.readFileSync(path.join(online, 'manifest.json'), 'utf8'))
    assert.equal(manifest.id, 'tv-senses')
    assert.deepEqual(manifest.questions.map(q => q.correct), [1, 2, 0])
    const pack = '[data-select="tv-senses"]'
    const remove = '[data-remove="tv-senses"]'
    const uploads = []
    host.on('request', request => {
      const url = new URL(request.url())
      if (url.pathname.startsWith('/file/')) uploads.push(url.pathname.slice(6))
    })

    async function library() {
      await host.click('#library')
      await host.waitForSelector('#shelf-url')
    }
    async function again() {
      await Promise.all(players.map(page => page.context().close()))
      host.once('dialog', d => d.accept())
      await host.click('#again')
      await host.waitForSelector('#count:text-is("0")')
      await tv.waitForSelector('body[data-phase="lobby"] #qr')
      await library()
    }
    async function select(selector) {
      await host.click(selector)
      await host.waitForSelector('#shelf', { state: 'detached' })
      await host.reload()
      await host.waitForSelector('#library')
    }
    async function install(revision) {
      const listing = host.waitForResponse(r => new URL(r.url()).pathname === '/library' &&
        r.request().postDataJSON().action === 'list')
      if (revision === 2) host.once('dialog', d => d.accept())
      await host.click('#shelf-download')
      const result = await (await listing).json()
      const item = result.items.find(it => it.id === 'tv-senses')
      assert.ok(item)
      if (revision) assert.equal(item.revision, revision)
      await host.waitForSelector(pack)
      assert.equal(await host.locator('#shelf h3 + section').first().locator(pack).count(), 1,
        'Show the latest saved quiz first in the local list')
    }
    async function link() {
      await host.fill('#shelf-url', 'http://127.0.0.1:17332/manifest.json')
      await host.click('#shelf-plan')
      await host.waitForSelector('#shelf-online')
    }

    await again()
    await host.setInputFiles('#shelf-file', path.join(packs, 'sample.qptv'))
    await host.waitForSelector('#shelf-download')
    assert.equal(await host.locator('#shelf-online').count(), 0)
    await install(1)
    const hashes = manifest.files.map(f => f.hash).sort()
    assert.deepEqual(uploads.slice().sort(), hashes)
    await snapshot(host, 'host-library')
    await host.setInputFiles('#shelf-file', path.join(packs, 'update.qptv'))
    await install(2)
    assert.deepEqual(uploads.slice().sort(), hashes, 'Same media must not be sent twice')
    await select(pack)
    await host.waitForSelector('.remote-head b:has-text("Цвет и звук")')
    await library()
    await host.click('[data-verify="tv-senses"]')
    await host.waitForSelector('#shelf-status:text-matches("Проверено файлов · 3")')
    await host.click('#shelf-close')
    await host.waitForSelector('#shelf', { state:'detached' })
    assert.deepEqual(uploads.slice().sort(), hashes, 'Local verification does not transfer media')
    await play('offline', manifest)

    await again()
    assert.equal(await host.locator(remove).count(), 0, 'Active package is protected')
    await select('[data-select="demo"]')
    await library()

    const origin = packOrigin(online, manifest)
    await new Promise((resolve, reject) => {
      origin.server.once('error', reject)
      origin.server.listen(17332, '127.0.0.1', resolve)
    })
    try {
      await link()
      assert.equal(await host.locator('#shelf-download').count(), 0, 'No downgrade of local v2 from v1 URL')
      await snapshot(host, 'host-library-older')
      await select('#shelf-online')
      assert.equal(origin.failed, 0, 'Selecting online must not download media')
      await play('online', manifest, origin)
      assert.deepEqual([...origin.served].sort(), hashes)

      await again()
      await host.waitForSelector(remove)
      assert.match(await host.locator('#shelf').innerText(), /редакция 2/, 'Online play preserved local revision')
      host.once('dialog', d => d.accept())
      await host.click(remove)
      await host.waitForSelector('#shelf-status:text-is("Пакет удалён")')
      assert.equal(await host.locator(pack).count(), 0)
      origin.served.clear()
      await link()
      await snapshot(host, 'host-library-choice')
      origin.cut = true
      await install()
      assert.equal(origin.correctRange, true, 'Interrupted media resumed at the next byte')
      console.log('Truncated file recovered via Range and verified before commit.')
      assert.deepEqual([...origin.served].sort(), hashes, 'Full offline copy downloaded from link')
      assert.deepEqual(uploads.slice().sort(), hashes, 'No media relayed via phone')
      await snapshot(host, 'host-library-downloaded')
      await select(pack)
      await host.waitForSelector('.remote-head b:has-text("Цвет и звук")')
      assert.doesNotMatch(await host.locator('.remote-head b').first().innerText(), /онлайн/i)
      assert.deepEqual(errors, [])
      console.log('Offline repeats, recovery from 503, streaming and explicit download passed.')
    } finally {
      await new Promise(resolve => {
        origin.server.close(resolve)
        origin.server.closeAllConnections?.()
      })
    }
  } finally {
    await browser.close()
  }
}
run().catch(error => {
  console.error(String(error.stack || error).replace(/#(host|screen|join)=[^\s"']+/g, '#[redacted]'))
  process.exitCode = 1
})
