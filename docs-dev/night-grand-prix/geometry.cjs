// Проверка всех непустых ячеек гоночных атласов. Запуск из корня с установленным playwright.
const fs = require('node:fs')
const { chromium } = require('playwright')
async function measure(page, name) {
  const root = 'public/bulldog/' + name + '/'
  const atlas = JSON.parse(fs.readFileSync(root + 'race/atlas.json'))
  const files = Object.values(atlas.sheets ?? atlas.clips).map(item => item.sheet ?? item)
  const result = { name, cells:0, up:0, down:0 }
  for (const file of new Set(files)) {
    const data = fs.readFileSync(root + file).toString('base64')
    const box = await page.evaluate(async ({ data, w, h }) => {
      const img = new Image()
      img.src = 'data:image/webp;base64,' + data
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = 207
      canvas.height = 116
      const ctx = canvas.getContext('2d', { willReadFrequently:true })
      let up = 0, down = 0, cells = 0
      for (let y=0; y+h<=img.height; y+=h) for (let x=0; x+w<=img.width; x+=w) {
        ctx.clearRect(0,0,207,116)
        ctx.drawImage(img,x,y,w,h,0,0,207,116)
        const p = ctx.getImageData(0,0,207,116).data
        let first = 3, last = p.length-1
        while (first<p.length && p[first]<128) first+=4
        if (first>=p.length) continue
        while (last>first && p[last]<128) last-=4
        cells++
        up = Math.max(up,110-Math.floor(first/828))
        down = Math.max(down,Math.floor(last/828)-110)
      }
      return { cells, up, down }
    }, { data, w:atlas.cellWidth, h:atlas.cellHeight })
    result.cells += box.cells
    result.up = Math.max(result.up,box.up)
    result.down = Math.max(result.down,box.down)
  }
  return result
}
async function run() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'})
  try {
    const page = await browser.newPage()
    await page.context().setOffline(true)
    const boxes = []
    for (const name of ['frenk','zefir','rocky','pups','luna']) boxes.push(await measure(page,name))
    const k = [0.97,0.99,1.01,1.02,1.025]
    const rows = []
    for (const [layout,Y] of Object.entries({ winter:[570,677,795,917,1040], night:[480,616,754,895,1040] })) {
      for (const scale of [1,1.10,1.15]) {
        const gaps = boxes.slice(1).map((b,i) => +(Y[i+1]-Y[i] - (k[i+1]*b.up + k[i]*boxes[i].down)*scale).toFixed(2))
        rows.push({layout,scale,gaps,min:Math.min(...gaps)})
      }
    }
    console.log(JSON.stringify({ boxes, rows },null,2))
    if (rows.some(row => row.layout === 'night' && row.min < 7.5)) process.exitCode = 1
  } finally { await browser.close() }
}
run()
