// The same converter runs in Node 22 and inside full.html with no requests.
// The HTML tool is distributed with the samples. Nothing here enters the APK.
const fs = require('node:fs')
const path = require('node:path')
const { pipeline } = require('node:stream/promises')
const tvFormat = require('./encode.cjs')
const decor = require('./decor.json')

const {fullFormat} = require('./portable.mjs')

const format = fullFormat(tvFormat(), decor)

function folder(dir) {
  const root = fs.realpathSync(dir)
  if (!fs.statSync(root).isDirectory()) throw new Error('Нужна папка с медиафайлами.')
  return async name => {
    const local = format.relative(name)
    let target
    try { target = fs.realpathSync(path.resolve(root, local)) }
    catch { throw new Error('Не найден файл ' + local) }
    const p = path.relative(root, target)
    if (!p || p === '..' || p.startsWith('..' + path.sep) || path.isAbsolute(p) || !fs.statSync(target).isFile())
      throw new Error('Недоступный путь ' + local)
    return fs.openAsBlob(target)
  }
}

async function hash(blob) {
  const digest = require('node:crypto').createHash('sha256')
  for await (const chunk of blob.stream()) digest.update(chunk)
  return digest.digest('hex')
}

function html() {
  const template = fs.readFileSync(path.join(__dirname, 'full.template.html'), 'utf8')
  return template.replace('/* CONVERTER */', () =>
    'const converter = (' + fullFormat.toString() + ')((' + tvFormat.toString() + ')(),' + JSON.stringify(decor) + ')')
}

async function main([json, media, out, ...args]) {
  const options = {hash}
  if (args.at(-1) === '--compact') {
    args.pop()
    options.optimize = require('./compact.cjs').optimize
  }
  const usage = 'node full.cjs pack.json media-directory out.qptv [--id slug] [--revision 2] [--theme classic] [--decor public] [--compact]'
  if (!out || !out.endsWith('.qptv') || args.length % 2) throw new Error(usage)
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].slice(2)
    if (!['--id','--revision','--theme','--decor'].includes(args[i])) throw new Error(usage)
    const v = args[i + 1]
    options[key] = key === 'revision' ? Number(v) : key === 'decor' ? folder(v) : v
  }
  if (fs.statSync(json).size > 16 * 1048576) throw new Error('Слишком большой исходный JSON.')
  const source = JSON.parse(fs.readFileSync(json, 'utf8'))
  const {file, manifest, warnings, saved} = await format.compile(source, { ...options, media: folder(media) })
  // Publish only after the full stream succeeds. Existing user files win.
  const part = out + '.' + require('node:crypto').randomUUID() + '.part'
  try {
    await pipeline(file.stream(), fs.createWriteStream(part, { flags: 'wx', mode: 0o600 }))
    fs.linkSync(part, out)
  } finally { fs.rmSync(part, { force: true }) }
  for (const warning of warnings) console.warn(warning)
  if (options.optimize) console.log('Сэкономлено при перекодировании, байт', saved)
  console.log('Готово. Раундов', manifest.game.rounds.length, 'файлов', manifest.files.length, 'байт', file.size)
}

module.exports = { ...format, html, folder, hash }
if (require.main === module) main(process.argv.slice(2)).catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
