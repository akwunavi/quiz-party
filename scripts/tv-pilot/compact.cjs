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

// Compare the artwork to the same scaled master. Using only one lossy
// encode as the reference penalizes changes to its compression artefacts.
// All text, borders, questions and QR codes are native overlays.
const reference = path.join(dest, 'house.webp')
const candidate = reference + '.tmp'
// cwebp rounds the resized height up, even for an odd number of rows.
// Force the reference to the actual packed dimensions for a valid comparison.
const probe = spawnSync('ffprobe', ['-v','error','-select_streams','v:0','-show_entries',
  'stream=width,height','-of','csv=p=0:s=x',reference],{encoding:'utf8'})
const dimensions = probe.stdout?.trim()
function similarity(a,b) {
  if (!/^1280x\d+$/.test(dimensions)) return NaN
  const test = spawnSync('ffmpeg', ['-nostdin','-hide_banner','-i',a,'-i',b,
    '-lavfi','[0:v]scale='+dimensions.replace('x',':')+':flags=lanczos,format=yuv420p[s];[s][1:v]ssim',
    '-f','null','-'], { encoding:'utf8' })
  return test.status === 0 ? Number(test.stderr?.match(/All:([.0-9]+)/)?.[1]) : NaN
}
try {
  const old = fs.statSync(reference).size
  const baseline = similarity(source,reference)
  console.log('TV reference', {dimensions, baseline})
  if (Number.isFinite(baseline)) for (const q of [72,74,76]) {
    const enc = spawnSync('cwebp', ['-quiet', '-resize','1280','0','-m','6','-q',String(q),
      '-metadata','none', source,'-o',candidate])
    if (enc.status !== 0) break
    const original = similarity(source,candidate)
    const previous = similarity(reference,candidate)
    const bytes = fs.statSync(candidate).size
    console.log('TV scenery', {q, old, bytes, baseline, original, previous})
    if (original >= baseline - .003 && previous >= .975 && bytes < old) {
      fs.renameSync(candidate,reference)
      break
    }
  }
} finally {
  fs.rmSync(candidate,{ force:true })
}
