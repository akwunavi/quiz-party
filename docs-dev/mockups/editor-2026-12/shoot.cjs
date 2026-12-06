// node shoot.cjs [id ...] — скриншоты в SCRATCH (по умолчанию все экраны). Playwright, chromium, dpr 2.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path')
const OUT = process.env.OUT || '/tmp/claude-0/-home-user-quiz-party/32f8ecfe-7b77-5373-8c6d-c1e5a6cf01d8/scratchpad/mockups'
const dir = path.join(__dirname, 'dist/screens'); fs.mkdirSync(OUT, { recursive: true })
const ids = process.argv.slice(2); const files = fs.readdirSync(dir).filter(f => !ids.length || ids.some(i => f.startsWith(i + '-')))
;(async () => {
  const b = await chromium.launch(); const report = []
  for (const f of files) {
    const m = f.match(/-(1440|360v|360)\.html$/)[1]; const vw = m === '1440' ? 1440 : 360
    const p = await b.newPage({ viewport: { width: vw, height: m === '360v' ? 760 : 900 }, deviceScaleFactor: 2 })
    p.on('pageerror', e => report.push(f + ' PAGEERR ' + e.message))
    await p.goto('file://' + path.join(dir, f)); await p.waitForTimeout(400)
    const ov = await p.evaluate(() => { const fr = document.querySelector('.frame'); const W = fr.clientWidth; let bad = []; fr.querySelectorAll('*').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.right > fr.getBoundingClientRect().left + W + 1 && !e.closest('.wrapx') && !e.closest('.menu-pop') && !e.closest('.pop') && !e.closest('.slidechips')) bad.push((e.className && e.className.baseVal === undefined ? e.className : e.tagName) + ':' + Math.round(r.right - W)) }); return { sw: fr.scrollWidth, W, bad: bad.slice(0, 5) } })
    if (ov.sw > ov.W + 1 || ov.bad.length) report.push(`${f}: scrollWidth ${ov.sw} > ${ov.W}; ${ov.bad.join(', ')}`)
    const el = await p.$('.frame'); await el.screenshot({ path: path.join(OUT, f.replace('.html', '.png')) })
    await p.close()
  }
  await b.close(); console.log(report.length ? report.join('\n') : 'ok, no overflow'); console.log(files.length, 'shots ->', OUT)
})()
