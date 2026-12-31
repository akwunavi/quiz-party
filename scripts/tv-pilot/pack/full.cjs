// The same converter runs in Node 22 and inside full.html with no requests.
// The HTML tool is distributed with the samples. Nothing here enters the APK.
const fs = require('node:fs')
const path = require('node:path')
const { pipeline } = require('node:stream/promises')
const tvFormat = require('./encode.cjs')
const decor = require('./decor.json')

function fullFormat({ check, mimeFor }, assets) {
  const mechanics = 'standard test_stop rebus jeopardy stakes_unique stakes_free thematic_x2 crossword sprint melody race blitz four_pics anagram melody_duel wager spy maze'.split(' ')
  const themes = ['classic', 'theatre', 'ny_book', 'enchanted_forest']
  const MiB = 1048576
  const defined = s => typeof s === 'string' && s.trim() !== ''
  const array = x => Array.isArray(x) && x.length > 0
  const pick = (obj, keys) => Object.fromEntries(keys.split(' ').filter(k => Object.hasOwn(obj, k)).map(k => [k, obj[k]]))
  const reveal = mode => ['after_question','after_round','never'].includes(mode)
  function bounded(n, min, max, label) {
    check(Number.isSafeInteger(n) && n >= min && n <= max, label + ' — целое число от ' + min + ' до ' + max)
    return n
  }
  function clean(value, level = 0) {
    check(level < 20, 'Слишком много уровней вложенности в JSON.')
    if (typeof value === 'number') check(Number.isFinite(value), 'Неверное число в JSON.')
    if (!value || typeof value !== 'object') return value
    if (Array.isArray(value)) return value.map(v => clean(v, level + 1))
    return Object.fromEntries(Object.entries(value).map(([k, v]) => {
      check(!/^(?:__proto__|constructor|prototype|token|password|secret|access_token|refresh_token|api_key)$/i.test(k),
        'В файле есть служебные поля. Выберите экспорт редактора.')
      return [k, clean(v, level + 1)]
    }))
  }
  function relative(key) {
    check(defined(key), 'Нужен путь к файлу.')
    let s = key
    if (/^https:\/\//i.test(s)) {
      const url = new URL(s)
      const prefix = '/storage/v1/object/public/quiz-media/'
      check(!url.username && !url.password && url.pathname.startsWith(prefix), 'Внешняя ссылка. Используйте локальную копию медиа.')
      s = decodeURIComponent(url.pathname.slice(prefix.length))
    } else if (s.startsWith('/api/media/')) s = decodeURIComponent(s.slice(11))
    check(!/[\\:#?%\p{Cc}]/u.test(s) && s.split('/').every(part => !!part && part !== '.' && part !== '..'),
      'Медиафайлы должны находиться внутри выбранной папки.')
    return s
  }
  function browserFolder(files) {
    const index = new Map()
    for (const file of files) {
      const p = file.webkitRelativePath || file.name
      const key = p.slice(p.indexOf('/') + 1)
      check(!index.has(key), 'Повтор пути ' + key)
      index.set(key, file)
    }
    return name => {
      check(index.has(name), 'Не найден файл ' + name)
      return index.get(name)
    }
  }
  // Existing manual layouts can store either a media path or the short key
  // used by src/lib/layoutRects.ts. Keep the layout aligned with the new name.
  function imgKey(value) {
    let n = 0x811c9dc5
    for (let i = 0; i < value.length; i++) n = Math.imul(n ^ value.charCodeAt(i), 0x01000193) >>> 0
    return '#' + n.toString(16).padStart(8, '0')
  }
  function answer(a, where) {
    check(a && typeof a === 'object', where + 'Нет ответа.')
    const list = a.choices
    switch (a.mode) {
      case 'choice':
      case 'order': {
        check(array(list) && list.length > 1 && list.every(c => defined(c.key) && typeof c.text === 'string'), where + 'Проверьте варианты.')
        const keys = new Set(list.map(c => c.key))
        check(keys.size === list.length, where + 'Повтор буквы варианта.')
        if (a.mode === 'choice') check(keys.has(a.correct_choice), where + 'Нет правильного варианта.')
        else {
          const order = Array.from(a.correct_order ?? '')
          check(order.length === keys.size && new Set(order).size === keys.size && order.every(k => keys.has(k)), where + 'Неверный порядок.')
        }
        break
      }
      case 'match':
        check(array(a.left) && array(a.right) && array(a.correct_pairs) &&
          a.left.length === a.correct_pairs.length && a.correct_pairs.every(defined), where + 'Проверьте пары.')
        break
      case 'free_text':
        check(defined(a.correct), where + 'Укажите ответ.')
        a.display ??= a.correct.split('/')[0].trim()
        break
      case 'crossword_word':
        check(defined(a.word), where + 'Нет слова для разгадки.')
        break
      case 'anagram': {
        const n = (a.phrase || '').match(/[A-Za-zА-Яа-яЁё]/g)?.length
        check(n && array(a.order) && a.order.length === n && new Set(a.order).size === n &&
          a.order.every(i => Number.isInteger(i) && i >= 0 && i < n), where + 'Проверьте буквы.')
        break
      }
      case 'none': break
      default: throw new Error(where + 'Неизвестный тип ответа.')
    }
    return a
  }
  function prepare(source, opts = {}) {
    const src = clean(source)
    const p = src.pack ?? src
    check(p && p.status !== 'bank' && array(src.rounds), 'Выберите пакет с раундами.')
    check(src.rounds.length <= 100, 'До 100 раундов на пакет.')
    const id = opts.id || p.id
    check(typeof id === 'string' && /^[a-z0-9][a-z0-9_-]{0,47}$/.test(id) && !['demo','constructor'].includes(id),
      'Укажите код квиза. До 48 строчных латинских букв, цифр, дефисов и подчёркиваний. Первый знак — буква или цифра.')
    const revision = bounded(opts.revision ?? 1, 1, 1000000, 'Редакция')
    const title = p.name?.trim()
    check(defined(title) && title.length <= 50 && !/[\p{Cc}]/u.test(title), 'Название должно содержать от 1 до 50 символов.')
    const theme = opts.theme || p.theme || 'classic'
    check(themes.includes(theme), 'Тема пока не поддерживается. Выберите «Классику».')
    const settings = pick(p.settings || {}, 'bg_music lobby_music title_music finale_music timer_seconds max_edits answers_reveal play_mode info_slides show_intro show_final_cinematic')
    check((settings.play_mode ?? 'phones') === 'phones', 'Укажите режим с телефонами в редакторе.')
    settings.play_mode = 'phones'
    const game = { id, name: title, theme, status: 'ready', settings, rounds: [] }
    const ids = new Set()
    const questions = []
    function unique(key) {
      check(defined(key) && /^[a-zA-Z0-9_-]{1,96}$/.test(key) && !ids.has(key), 'Проверьте идентификаторы вопросов и раундов.')
      ids.add(key)
      return key
    }
    for (const [i, r] of src.rounds.entries()) {
      const prefix = 'Раунд ' + (i + 1) + '. '
      const m = r.mechanic
      check(mechanics.includes(m), prefix + 'Неизвестная механика.')
      const rid = unique(r.id ?? 'round-' + (i + 1))
      const mode = r.answers_reveal ?? settings.answers_reveal ?? 'after_round'
      const title_lines = r.title_lines ?? [r.title]
      check(array(title_lines) && title_lines.every(t => typeof t === 'string') && title_lines.some(defined), prefix + 'Нет названия.')
      check(reveal(mode), prefix + 'Проверьте показ ответов.')
      check(Array.isArray(r.questions) && Array.isArray(r.rules ?? []), prefix + 'Проверьте правила и вопросы.')
      const round = { id: rid, pack_id: id, position: i, mechanic: m, title_lines, rules: r.rules ?? [],
        rules_audio: r.rules_audio ?? null, settings: {...r.settings}, answers_reveal: mode,
        timer_seconds: bounded(r.timer_seconds ?? settings.timer_seconds ?? 30, 0, 3600, prefix + 'Таймер'),
        off_scoreboard: !!r.off_scoreboard, meta_line_override: r.meta_line_override ?? null, status: 'ready', questions: [] }
      for (const [j, q] of r.questions.entries()) {
        if (q.hidden) continue
        const where = prefix + 'Вопрос ' + (j + 1) + '. '
        const qid = unique(q.id ?? 'r' + (i + 1) + '-q' + (j + 1))
        const media = pick(q.media || {}, 'question answer voice hidden reverse scale')
        const service = pick(q.service || {}, 'topic word1 word2 openLetters layout')
        const question_text = q.question_text ?? q.text ?? ''
        const a = answer(q.answer, where)
        const note = q.answer_note ?? q.note ?? null
        check(typeof question_text === 'string' && (defined(question_text) || array(media.question) || a.mode === 'anagram'), where + 'Пустой вопрос.')
        if (m === 'four_pics') check(a.mode === 'crossword_word' &&
          (media.question || []).filter(key => mimeFor(relative(key)).startsWith('image/')).length >= 2, where + 'Проверьте картинки и слово.')
        if (m === 'anagram') check(a.mode === 'anagram', where + 'Нужна фраза.')
        if (m === 'rebus') check(defined(service.word1) && defined(service.word2) && media.question?.length === 2,
          where + 'Нужны слова ребуса и две картинки. Используйте полный JSON из редактора.')
        if (m === 'melody_duel' || m === 'maze')
          check(a.mode === 'free_text' && array(media.question) && mimeFor(relative(media.question[0])).startsWith('audio/') &&
            (m === 'maze' || defined(question_text)), where + 'Проверьте аудио и ответ.')
        if (m === 'spy') {
          let tracks
          try { tracks = JSON.parse(note) } catch { tracks = null }
          check(defined(question_text) && media.answer?.length === 10 && array(tracks) && tracks.length === 10 &&
            tracks.every(t => defined(t.title) && defined(t.artist)), where + 'Нужны 10 треков с исполнителями и названиями.')
        }
        round.questions.push({ id: qid, round_id: rid, position: round.questions.length, question_text, media, answer: a,
          answer_note: note, service, hidden: false, status: 'ready', is_final_question: !!q.is_final_question })
        questions.push(qid)
        check(questions.length <= 1000, 'До 1000 открытых вопросов на пакет.')
      }
      if (!['jeopardy','melody','race'].includes(m)) check(array(round.questions), prefix + 'Нет открытых вопросов.')
      if (m === 'crossword') check(array(round.settings.grid?.words) && round.questions.every(q =>
        q.answer.mode === 'crossword_word'), prefix + 'Проверьте сетку и слова.')
      if (m === 'stakes_unique') {
        // Match stakeValuesOf in the shared scorer. Old exports may omit
        // the scale; preserve custom scales including an explicit zero.
        const stakes = round.settings.stakesValues ?? [0,1,2,3,4,5]
        check(array(stakes) && new Set(stakes).size === stakes.length &&
          stakes.every(v => Number.isInteger(v) && v >= 0 && v <= 100),prefix + 'Проверьте значения ставок.')
        round.settings.stakesValues = stakes
      }
      if (m === 'wager') {
        const names = round.questions.map(q => q.service.topic?.trim().toLowerCase())
        check(!round.off_scoreboard && !game.rounds.some(r => r.mechanic === m) &&
          names.length === 10 && names.every(k => k && k.length <= 42) && new Set(names).size === 10 &&
          round.questions.every(q => q.answer.mode === 'free_text' && defined(q.question_text)),
        prefix + 'Нужны 10 разных тем с вопросами и ответами. Используйте полный JSON из редактора.')
      }
      game.rounds.push(round)
    }
    return { format: 2, id, revision, title, seconds: 30, questions: questions.length ? questions : ['board'], files: [], game, decor: {} }
  }

  async function compile(source, opts = {}) {
    const manifest = prepare(source, opts)
    const { game } = manifest
    const blobs = new Map(), hashes = new Map(), paths = new Map(), warnings = []
    const race = game.rounds.some(r => r.mechanic === 'race')
    // The final topic uses Stage in every theme, including Classic.
    const topic = game.rounds.some(r => r.mechanic === 'wager')
    const stage = topic ? ['night','drape','timer','team-sign'].map(k=>'theatre/'+k+'.webp') : []
    const decor = [...new Set([...(race ? assets.race : []), ...(assets[game.theme] || []), ...stage])]
    check(!decor.length || opts.decor, race
      ? 'Для забега выберите папку public с декорациями и бульдогами.'
      : topic ? 'Для «Последней темы» выберите папку public с декорациями.'
      : 'Для этой темы выберите папку public с декорациями или перейдите на «Классику».')
    if (source.pack && !source.pack.id)
      warnings.push('Старая выгрузка. Проверьте озвучку правил, последние вопросы и ручную компоновку в игре.')
    let total = 0
    async function add(name, read, kind) {
      check(typeof read === 'function', 'Выберите папку с медиафайлами.')
      const mime = mimeFor(name)
      check(!kind || mime.startsWith(kind + '/'), 'Проверьте тип файла ' + name)
      opts.progress?.(name)
      const blob = await read(name)
      const limit = mime.startsWith('image/') ? 6 : 128
      check(blob instanceof Blob && blob.size && blob.size <= limit * MiB,
        'Нужен непустой файл до ' + limit + ' МиБ. Проверьте ' + name)
      check(globalThis.crypto?.subtle, 'Браузер не разрешил проверку файла.')
      const hash = opts.hash ? await opts.hash(blob) :
        Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer())),
          x => x.toString(16).padStart(2, '0')).join('')
      if (!hashes.has(hash)) {
        total += blob.size
        check(total <= 1024 * MiB, 'Объём медиа превышает 1 ГиБ.')
        check(blobs.size < 1000, 'В пакете больше тысячи разных файлов.')
        manifest.files.push({ hash, mime, bytes: blob.size })
        hashes.set(hash, mime)
        blobs.set(hash, blob)
      } else check(hashes.get(hash) === mime, 'Один файл указан в разных форматах. Проверьте ' + name)
      return hash
    }
    async function media(key, kind) {
      const name = relative(key)
      if (!paths.has(name)) paths.set(name, await add(name, opts.media, kind))
      const hash = paths.get(name)
      check(!kind || hashes.get(hash).startsWith(kind + '/'), 'Проверьте тип файла ' + name)
      return hash + '.' + name.split('.').pop().toLowerCase()
    }
    async function music(obj, keys) {
      for (const k of keys) if (obj[k]) obj[k] = await media(obj[k], 'audio')
    }
    async function mediaArray(obj, key, kind, layout) {
      if (obj[key] == null) return
      check(Array.isArray(obj[key]), 'Нужен список медиафайлов.')
      for (const [i, old] of obj[key].entries()) {
        const name = await media(old, kind)
        if (layout) {
          layout.set(old, name)
          layout.set(imgKey(old), imgKey(name))
        }
        obj[key][i] = name
      }
    }
    await music(game.settings, ['bg_music','lobby_music','title_music','finale_music'])
    for (const slide of game.settings.info_slides || []) await mediaArray(slide, 'images', 'image')
    for (const r of game.rounds) {
      await music(r, ['rules_audio'])
      await music(r.settings, ['bg_music','race_music'])
      const entries = r.mechanic === 'melody' ? 'tracks' : r.mechanic === 'jeopardy' ? 'tiles' : null
      if (entries) {
        check(array(r.settings.themes), 'Нет музыкальных тем в раунде ' + r.title_lines.join(' '))
        for (const t of r.settings.themes) {
          check(defined(t.name) && array(t[entries]), 'Проверьте названия тем и список треков.')
          for (const tr of t[entries]) {
            check(defined(tr.audio) && defined(tr.correct), 'Проверьте трек и ответ в теме «' + t.name + '».')
            await music(tr, ['audio'])
          }
        }
      }
      for (const q of r.questions) {
        const layout = new Map()
        await music(q.media, ['voice'])
        await mediaArray(q.media, 'question', r.mechanic === 'rebus' ? 'image' : null, layout)
        await mediaArray(q.media, 'answer', r.mechanic === 'spy' ? 'audio' : null, layout)
        for (const screen of ['question', 'answer']) {
          const rects = q.service.layout?.[screen]
          if (!rects) continue
          if (!Array.isArray(rects.imgs) || !rects.imgs.every(name => layout.has(name))) {
            delete q.service.layout[screen]
            warnings.push('Автоматическая компоновка, исходные изображения изменились. ' + r.title_lines.join(' ') + ', вопрос ' + (q.position + 1))
          } else rects.imgs = rects.imgs.map(name => layout.get(name))
        }
      }
    }
    for (const name of decor) manifest.decor[name] = await add(name, opts.decor, 'image')
    const header = new TextEncoder().encode(JSON.stringify(manifest))
    check(header.length <= MiB, 'Описание квиза превышает 1 МиБ.')
    const prefix = new Uint8Array(4)
    new DataView(prefix.buffer).setUint32(0, header.length, true)
    const file = new Blob([prefix, header, ...blobs.values()], {type: 'application/octet-stream'})
    return { file, manifest, warnings }
  }
  return { compile, prepare, browserFolder, relative, imgKey, mechanics }
}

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
  const usage = 'node full.cjs pack.json media-directory out.qptv [--id slug] [--revision 2] [--theme classic] [--decor public]'
  if (!out || !out.endsWith('.qptv') || args.length % 2) throw new Error(usage)
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].slice(2)
    if (!['--id','--revision','--theme','--decor'].includes(args[i])) throw new Error(usage)
    const v = args[i + 1]
    options[key] = key === 'revision' ? Number(v) : key === 'decor' ? folder(v) : v
  }
  if (fs.statSync(json).size > 16 * 1048576) throw new Error('Слишком большой исходный JSON.')
  const source = JSON.parse(fs.readFileSync(json, 'utf8'))
  const {file, manifest, warnings} = await format.compile(source, { ...options, media: folder(media) })
  // Publish only after the full stream succeeds. Existing user files win.
  const part = out + '.' + require('node:crypto').randomUUID() + '.part'
  try {
    await pipeline(file.stream(), fs.createWriteStream(part, { flags: 'wx', mode: 0o600 }))
    fs.linkSync(part, out)
  } finally { fs.rmSync(part, { force: true }) }
  for (const warning of warnings) console.warn(warning)
  console.log('Готово. Раундов', manifest.game.rounds.length, 'файлов', manifest.files.length, 'байт', file.size)
}

module.exports = { ...format, html, folder, hash }
if (require.main === module) main(process.argv.slice(2)).catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
