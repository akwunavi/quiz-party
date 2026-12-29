// Node 22. No application server, credentials or production content is needed.
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { pipeline } = require('node:stream/promises')
const tvFormat = require('./encode.cjs')
const { encode, decode, mimeFor, keys, check } = tvFormat()

// Project one explicitly selected round from src/lib/roundMeta.ts LoadedPack.
// Preserve loader order. Never spread pack data or service notes into the file.
function project(pack, roundNumber, revision) {
  const round = pack.rounds?.[roundNumber - 1]
  check(pack.status !== 'bank' && Number.isInteger(roundNumber) && roundNumber >= 1 && round?.mechanic === 'standard',
    'Выберите обычный раунд standard в игровом пакете.')
  check(!round.off_scoreboard && (round.settings?.pointsPerQuestion ?? 1) === 1 &&
    !round.settings?.autoAdvance && !round.settings?.useTts && pack.settings?.play_mode !== 'paper',
  'Поддерживается раунд для телефонов с ручным переходом и одним баллом за ответ.')
  check((round.answers_reveal ?? pack.settings?.answers_reveal ?? 'after_question') === 'after_question',
    'Выбранный раунд не разрешает показ правильного ответа после вопроса.')
  const questions = round.questions.filter(q => !q.hidden).map((q, i) => {
    const { answer, media = {} } = q
    const prefix = 'Вопрос ' + (i + 1) + '. '
    check(!q.is_final_question && answer.mode === 'choice' && answer.choices.length === 4 &&
      keys.includes(answer.correct_choice) && answer.correct_choice.length === 1,
    prefix + 'Нужны четыре варианта с ключами А, Б, В, Г и один правильный ответ.')
    const options = [...keys].map(key => {
      const row = answer.choices.find(c => c.key === key)
      check(row, prefix + 'Отсутствует вариант ' + key + '.')
      return row.text
    })
    const files = media.question ?? []
    check(Array.isArray(files) && files.length <= 1 && (!files.length || typeof files[0] === 'string') &&
      !media.hidden && !media.reverse && !media.voice && !media.answer?.length,
    prefix + 'Поддерживается один обычный медиафайл вопроса.')
    return { text: q.question_text, options, correct: keys.indexOf(answer.correct_choice), media: files[0] }
  })
  // Distinct IDs prevent two rounds of one package from overwriting one another.
  const id = pack.rounds.length === 1 ? pack.id : round.id
  const title = pack.rounds.length === 1 ? pack.name :
    ('Р' + roundNumber + ' · ' + pack.name).slice(0, 50).replace(/[\uD800-\uDBFF]$/, '').trim()
  return { id, revision, title, seconds: round.timer_seconds ?? pack.settings?.timer_seconds ?? 30, questions }
}

function reader(directory) {
  const root = fs.realpathSync(directory)
  return async name => {
    check(name && !path.isAbsolute(name) && !name.includes('\\') && !name.split('/').includes('..'),
      'Медиафайл должен находиться в локальной папке пакета.')
    const absolute = fs.realpathSync(path.join(root, name))
    const relative = path.relative(root, absolute)
    check(!relative.startsWith('..') && !path.isAbsolute(relative) && fs.statSync(absolute).isFile(),
      'Недоступный путь к медиафайлу.')
    return { mime: mimeFor(name), blob: await fs.openAsBlob(absolute) }
  }
}

async function write(file, destination) {
  await pipeline(file.stream(), fs.createWriteStream(destination, { flags: 'wx' }))
}

const prompts = [
  ['Какую фигуру вы видите?', ['Круг', 'Квадрат', 'Треугольник', 'Ромб'], 1, 'shape.webp'],
  ['Как меняется громкость шума к концу записи?', ['Растёт', 'Звук прерывается', 'Плавно стихает', 'Не меняется'], 2, 'noise.wav'],
  ['Какой цвет появляется в ролике последним?', ['Зелёный', 'Синий', 'Красный', 'Жёлтый'], 0, 'color.webm'],
]

function fixture(dir) {
  // Synthetic colour test patterns and one non-musical pink-noise fade.
  function render(file, source, options) {
    execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-f', 'lavfi', '-i', source,
      ...options, '-threads', '1', path.join(dir, file)])
  }
  render('shape.webp', 'color=c=0x1c2040:s=480x270:d=1,drawbox=x=156:y=51:w=168:h=168:c=0xffcf66:t=fill',
    ['-frames:v', '1', '-c:v', 'libwebp', '-lossless', '1'])
  render('noise.wav', 'anoisesrc=c=pink:a=0.35:d=2:r=16000:s=42,afade=t=out:st=0.4:d=1.6',
    ['-ac', '1', '-c:a', 'pcm_s16le'])
  render('color.webm', 'color=c=red:s=320x192:r=16:d=1[r];color=c=blue:s=320x192:r=16:d=1[b];' +
    'color=c=lime:s=320x192:r=16:d=1[g];[r][b][g]concat=n=3:v=1:a=0',
    ['-an', '-c:v', 'libvpx', '-pix_fmt', 'yuv420p', '-b:v', '75k', '-g', '16', '-lag-in-frames', '0', '-auto-alt-ref', '0'])

  const questions = prompts.map(([question_text, options, correct, media], i) => ({
    id: 'q' + i, round_id: 'r1', position: i, question_text, hidden: false, status: 'ready',
    media: {question: [media]}, answer_note: null, is_final_question: false, service: {note: 'NEVER_EXPORT'},
    answer: {mode: 'choice', correct_choice: keys[correct], display: options[correct],
      choices: options.map((text, j) => ({key: keys[j], text}))},
  }))
  return {
    id: 'tv-senses', name: 'Цвет и звук', theme: 'theatre', status: 'ready',
    created_by: 'NEVER_EXPORT', created_at: '2026-01-01', updated_at: '2026-01-01', settings: {play_mode: 'phones'},
    rounds: [{ id: 'r1', pack_id: 'tv-senses', position: 0, mechanic: 'standard', title_lines: ['Цвет и звук'],
      rules: [], rules_audio: null, settings: {pointsPerQuestion: 1}, timer_seconds: 30, off_scoreboard: false,
      answers_reveal: 'after_question', meta_line_override: null, status: 'ready', questions }],
  }
}

async function verify(source, read, sample, updated) {
  const restored = await decode(sample.file)
  assert.deepEqual(restored.questions.map(q => q.correct), [1, 2, 0])
  assert.deepEqual(sample.manifest.files.map(f => f.mime), ['image/webp', 'audio/wav', 'video/webm'])
  assert.deepEqual(sample.manifest.files, updated.manifest.files)
  assert.notEqual(sample.manifest.questions[0].text, updated.manifest.questions[0].text)
  assert.ok(!JSON.stringify(sample.manifest).includes('NEVER_EXPORT'))
  const raw = Buffer.from(await sample.file.arrayBuffer())
  let offset = 4 + raw.readUInt32LE(0)
  assert.deepEqual(JSON.parse(raw.subarray(4, offset)), sample.manifest)
  for (const {hash, bytes} of sample.manifest.files) {
    assert.equal(createHash('sha256').update(raw.subarray(offset, offset + bytes)).digest('hex'), hash)
    offset += bytes
  }
  assert.equal(offset, raw.length)
  raw[raw.length - 1] ^= 1
  await assert.rejects(decode(new Blob([raw])), /повреждён/)
  await assert.rejects(decode(sample.file.slice(0, -1)))
  const unsupported = structuredClone(source)
  unsupported.rounds[0].questions[0].media.hidden = true
  assert.throws(() => project(unsupported, 1, 1))
  const repeated = project(source, 1, 1)
  repeated.questions[1].media = repeated.questions[0].media
  assert.equal((await encode(repeated, read)).manifest.files.length, 2)
  await assert.rejects(read('../private.png'))
}

async function checkForm(output) {
  const browser = await require('playwright').chromium.launch()
  try {
    const page = await browser.newPage({ viewport: {width: 375, height: 667}, isMobile: true })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('request', r => { if (/^https?:/.test(r.url())) errors.push('Network request in local form') })
    page.setDefaultTimeout(10000)
    await page.goto(require('node:url').pathToFileURL(path.join(output, 'builder.html')).href)
    await page.setInputFiles('#open', path.join(output, 'sample.qptv'))
    await page.waitForFunction(() => document.getElementById('revision').value === '2')
    assert.equal(await page.locator('.question').count(), 3)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    await page.locator('.prompt').first().fill('Какая фигура показана на экране?')
    await page.click('#build')
    const download = page.waitForEvent('download')
    await page.click('#save')
    const saved = fs.readFileSync(await (await download).path())
    assert.deepEqual(saved, fs.readFileSync(path.join(output, 'update.qptv')))
    // A second visit exercises authoring from scratch and local attachments.
    await page.reload()
    await page.fill('#title', 'Мой раунд')
    await page.fill('.prompt', 'Квадрат или круг?')
    const options = ['Линия', 'Квадрат', 'Круг', 'Овал']
    for (const [i, text] of options.entries()) await page.locator('.answer').nth(i).fill(text)
    await page.locator('.pick').nth(1).click()
    const sample = await decode(new Blob([fs.readFileSync(path.join(output, 'sample.qptv'))]))
    const image = sample.questions[0].media.blob
    await page.setInputFiles('.file', { name: 'image.webp', mimeType: 'image/webp',
      buffer: Buffer.from(await image.arrayBuffer()) })
    await page.click('#build')
    const result = page.waitForEvent('download')
    await page.click('#save')
    const own = await decode(new Blob([fs.readFileSync(await (await result).path())]))
    assert.equal(own.title, 'Мой раунд')
    assert.deepEqual(own.questions[0].options, options)
    assert.equal(own.questions[0].correct, 1)
    assert.equal(own.questions[0].media.blob.size, image.size)
    await page.fill('.prompt', 'Другой вопрос')
    assert.equal(await page.isHidden('#save'), true)
    assert.deepEqual(errors, [])
    console.log('Offline HTML pack editor: load, edit, save and binary comparison passed.')
  } finally { await browser.close() }
}

async function main() {
  const [out, mode, jsonFile, dir, ordinal, revision] = process.argv.slice(2)
  check(out, 'Укажите выходную папку.')
  fs.mkdirSync(out, { recursive: true })
  if (mode) {
    check(mode === '--from' && jsonFile && dir && ordinal && revision,
      'Использование: node build.cjs <папка> --from <pack.json> <медиа> <номер раунда> <редакция>')
    const input = project(JSON.parse(fs.readFileSync(jsonFile, 'utf8')), Number(ordinal), Number(revision))
    const {file} = await encode(input, reader(dir))
    const destination = path.join(out, input.id + '-' + input.revision + '.qptv')
    await write(file, destination)
    console.log('Пакет сохранён. Размер в байтах', file.size)
    return
  }
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'qp-tv-'))
  try {
    const source = fixture(temp), read = reader(temp)
    const sample = await encode(project(source, 1, 1), read)
    source.rounds[0].questions[0].question_text = 'Какая фигура показана на экране?'
    const updated = await encode(project(source, 1, 2), read)
    await verify(source, read, sample, updated)
    await write(sample.file, path.join(out, 'sample.qptv'))
    await write(updated.file, path.join(out, 'update.qptv'))
    const online = path.join(out, 'online')
    fs.mkdirSync(online)
    fs.writeFileSync(path.join(online, 'manifest.json'), JSON.stringify(sample.manifest))
    for (const [hash, blob] of sample.blobs) await write(blob, path.join(online, hash))
    const html = fs.readFileSync(path.join(__dirname, 'editor.template.html'), 'utf8')
    fs.writeFileSync(path.join(out, 'builder.html'), html.replace('/* TV_FORMAT */', () => tvFormat.toString()))
    fs.copyFileSync(path.join(__dirname, 'README.md'), path.join(out, 'README.md'))
    console.log('QPTV samples passed. Package bytes', sample.file.size, updated.file.size)
    if (process.env.NODE_PATH) await checkForm(out)
  } finally { fs.rmSync(temp, {recursive: true, force: true}) }
}

main().catch(e => { console.error(e.message); process.exitCode = 1 })
