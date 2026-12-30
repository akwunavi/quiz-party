// Compact build only. Use the same esbuild that already bundles the host UI.
const { transformSync } = require('esbuild')
const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')
const [dest, source] = process.argv.slice(2)
for (const name of ['app.js', 'library.js', 'app.css']) {
  const script = name.endsWith('.js')
  const raw = fs.readFileSync(path.resolve('src/main/assets', name), 'utf8')
  const result = transformSync(raw, {
    loader: script ? 'js' : 'css', minify: true, charset: 'utf8',
    ...(script ? { format: 'iife' } : {}), target: 'chrome80'
  })
  fs.writeFileSync(path.join(dest, name), result.code)
}

// Preserve the 1280px stage and the original typed overlays. Compare only
// the static scenery to the existing q78 output, never copy a second image.
const reference = path.join(dest, 'house.webp')
const candidate = reference + '.tmp'
try {
  const old = fs.statSync(reference).size
  for (const q of [66, 72]) {
    const enc = spawnSync('cwebp', ['-quiet', '-resize','1280','0','-m','6','-q',String(q),
      '-metadata','none', source,'-o',candidate])
    if (enc.status !== 0) break
    const test = spawnSync('ffmpeg', ['-nostdin','-hide_banner','-i',reference,'-i',candidate,
      '-lavfi','ssim','-f','null','-'], { encoding:'utf8' })
    const metric = Number(test.stderr?.match(/All:([.0-9]+)/)?.[1])
    const bytes = fs.statSync(candidate).size
    console.log('TV scenery', {q, old, bytes, ssim:metric})
    if (test.status === 0 && metric >= 0.99 && bytes < old) {
      fs.renameSync(candidate,reference)
      break
    }
  }
} finally {
  fs.rmSync(candidate,{ force:true })
}
