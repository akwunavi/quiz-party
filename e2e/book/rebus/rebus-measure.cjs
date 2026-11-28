// ═══ Замер ребуса «Книги»: картинки и подписи на экране ответа (08h) и вопроса (08g2) ═══
// usage: QP_BOOK_PORT=… QP_BOOK_SCRATCH=… NODE_PATH=… node e2e/book/rebus/rebus-measure.cjs [--no-build]
'use strict'
const { chromium } = require('playwright')
const argv = process.argv.slice(2)
const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * r + .7152 * g + .0722 * b }
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) }
const rgb = s => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number)
async function main() {
  const { startStand, ORIGIN, PIN } = await import('../stand.mjs'); const { makeApi, SCENES } = await import('../scenes.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const b = await chromium.launch(); let bad = 0
  for (const id of ['08h-a-rebus', '08g2-q-rebus-ar']) {
    await SCENES.find(s => s.id === id).setup(api)
    for (const [w, h] of [[1920, 1080], [1366, 768], [1280, 720], [1899, 905]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); const p = await ctx.newPage()
      await p.goto(`${ORIGIN}/quiz-party/#/?room=stand`); await p.waitForSelector('.host-screen', { timeout: 15000 }); await p.waitForTimeout(4500)
      const r = await p.evaluate(() => {
        const R = e => { const x = e.getBoundingClientRect(); return { x: x.x, y: x.y, r: x.right, b: x.bottom, w: x.width, h: x.height } }
        const imgs = [...document.querySelectorAll('.rebus-answer img, .q-media-grid.rebus img')].map(R)
        const caps = [...document.querySelectorAll('.rebus-answer figcaption')].map(c => ({ ...R(c), fs: parseFloat(getComputedStyle(c).fontSize), ff: getComputedStyle(c).fontFamily.slice(0, 30), bg: getComputedStyle(c).backgroundColor,
          plain: getComputedStyle(c).color, hot: getComputedStyle(c.querySelector('.rebus-hot')).color, hotbg: getComputedStyle(c.querySelector('.rebus-hot')).backgroundImage.slice(0, 60),
          hotR: R(c.querySelector('.rebus-hot')), n: c.textContent }))
        const team = document.querySelector('.team-answers'); const page = document.querySelector('.host-screen')
        return { imgs, caps, team: team && R(team), u: parseFloat(getComputedStyle(page).getPropertyValue('--u')) || 0 }
      })
      const f = []
      if (r.imgs.length !== 2) f.push('картинок ' + r.imgs.length)
      r.imgs.forEach((i, k) => { if (i.w < 20 || i.h < 20) f.push(`img${k} ${Math.round(i.w)}x${Math.round(i.h)}`); if (i.b > h * 0.86) f.push(`img${k} ниже 0.86h (${Math.round(i.b)})`); if (r.team && i.r > r.team.x) f.push(`img${k} залез на команды`) })
      if (r.imgs[0] && r.imgs[1] && r.imgs[0].r > r.imgs[1].x) f.push('картинки пересекаются')
      const cs = r.caps.map(c => ({ fs: Math.round(c.fs * 10) / 10, vsU: r.u ? Math.round(c.fs / r.u) : null, ff: c.ff, bg: c.bg, hotbg: c.hotbg, base: Math.abs(c.hotR.b - c.b) < 8, cp: Math.round(ratio(rgb(c.plain), [240, 224, 190]) * 10) / 10, ch: Math.round(ratio(rgb(c.hot), [230, 196, 109]) * 10) / 10 }))
      cs.forEach(c => { if (c.cp < 4.5 || c.ch < 4.5) f.push('контраст ' + JSON.stringify(c)); if (c.bg !== 'rgba(0, 0, 0, 0)') f.push('фон подписи ' + c.bg) })
      if (id === '08h-a-rebus') r.caps.forEach((c, k) => { if (c.b > h * 0.92) f.push(`подпись${k} ниже 0.92h`) })
      console.log(id, `${w}x${h}`, f.length ? 'FAIL ' + f.join('; ') : 'ok', JSON.stringify({ imgs: r.imgs.map(i => [Math.round(i.x), Math.round(i.y), Math.round(i.w), Math.round(i.h)]), caps: cs }))
      if (f.length) bad++
      await ctx.close()
    }
  }
  await b.close(); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
