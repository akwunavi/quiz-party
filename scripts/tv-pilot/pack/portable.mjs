// These factories run in the editor, Node and the standalone offline HTML
// tools. Each function must be self-contained for serialization by .toString().
export function tvFormat() {
  const keys = 'АБВГ'
  const MiB = 1024 * 1024
  const types = {
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
    mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4',
    mp4: 'video/mp4', webm: 'video/webm',
  }

  function check(condition, message) {
    if (!condition) throw new Error(message)
  }

  function text(value, limit, field) {
    check(typeof value === 'string' && value.trim() && value.trim().length <= limit &&
      !/[\p{Cc}\p{Cf}\p{Cs}]/u.test(value), field + ' должно содержать от 1 до ' + limit + ' символов без переносов строк.')
    return value.trim()
  }

  function number(value, min, max, field) {
    check(Number.isInteger(value) && value >= min && value <= max, field + ' должно быть целым числом от ' + min + ' до ' + max + '.')
    return value
  }

  function mimeFor(name) {
    const ext = name.split('.').pop().toLowerCase()
    check(Object.hasOwn(types, ext), 'Неподдерживаемый тип медиафайла.')
    return types[ext]
  }

  async function digest(file) {
    check(globalThis.crypto?.subtle, 'Браузер не разрешил проверку файла. Откройте редактор в современном браузере.')
    const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
    return Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('')
  }

  function checkFile(mime, bytes) {
    check(Object.values(types).includes(mime), 'Медиафайл имеет неподдерживаемый формат.')
    const max = mime.startsWith('image/') ? 6 : 128
    check(Number.isSafeInteger(bytes) && bytes > 0 && bytes <= max * MiB,
      'Выберите непустой файл до ' + max + ' МиБ.')
  }

  function header(id, revision, title, seconds) {
    check(typeof id === 'string' && /^[a-z0-9][a-z0-9_-]{0,47}$/.test(id) && id !== 'demo',
      'Для ID используйте до 48 строчных латинских букв, цифры, дефис и подчёркивание. Начните с буквы или цифры. ID demo зарезервирован.')
    return {
      format: 1, id, revision: number(revision, 1, 1000000, 'Поле «Редакция»'),
      title: text(title, 50, 'Название'), seconds: number(seconds, 10, 180, 'Время на вопрос'),
      questions: [], files: [],
    }
  }

  function question(input, n) {
    check(Array.isArray(input.options) && input.options.length === 4, 'Нужны четыре варианта для вопроса ' + n + '.')
    const options = input.options.map((v, i) => text(v, 52, 'Поле ' + keys[i] + ' в вопросе ' + n))
    return { text: text(input.text, 180, 'Поле вопроса ' + n), options,
      correct: number(input.correct, 0, 3, 'Поле ответа ' + n) }
  }

  // readMedia(key) -> {blob, mime}. Keep Blob references instead of copying
  // a complete second set of media into a byte array.
  async function encode(input, readMedia) {
    const manifest = header(input.id, input.revision, input.title, input.seconds)
    number(input.questions.length, 1, 30, 'Количество вопросов')
    const blobs = new Map(), hashes = new Map()
    let total = 0
    for (const [i, source] of input.questions.entries()) {
      const row = question(source, i + 1)
      if (source.media != null) {
        if (!hashes.has(source.media)) {
          const { blob, mime } = await readMedia(source.media)
          checkFile(mime, blob.size)
          const hash = await digest(blob)
          const prior = manifest.files.find(file => file.hash === hash)
          if (prior) {
            check(prior.mime === mime, 'Один файл указан в разных форматах.')
          } else {
            total += blob.size
            check(total <= 1024 * MiB, 'Общий объём медиа превышает 1 ГиБ.')
            manifest.files.push({ hash, bytes: blob.size, mime })
            blobs.set(hash, blob)
          }
          hashes.set(source.media, hash)
        }
        row.media = hashes.get(source.media)
      }
      manifest.questions.push(row)
    }
    const meta = new TextEncoder().encode(JSON.stringify(manifest))
    check(meta.length <= 65536, 'Описание квиза превышает 64 КиБ.')
    const prefix = new Uint8Array(4)
    new DataView(prefix.buffer).setUint32(0, meta.length, true)
    return { manifest, blobs, file: new Blob([prefix, meta, ...blobs.values()], {type: 'application/octet-stream'}) }
  }

  // Read only a bounded manifest and one media file at a time. Do not silently
  // repackage a corrupt question or overwrite the user's current form on error.
  async function decode(file) {
    check(file.size >= 6, 'Не удалось прочитать пакет.')
    const length = new DataView(await file.slice(0, 4).arrayBuffer()).getUint32(0, true)
    check(length > 0 && length <= 65536 && 4 + length <= file.size, 'Повреждено описание пакета.')
    let offset = 4 + length
    const input = JSON.parse(await file.slice(4, offset).text())
    check(input?.format === 1 && Array.isArray(input.files) && input.files.length <= 30 &&
      Array.isArray(input.questions), 'Ожидается пакет Quiz Party TV первого формата.')
    const result = header(input.id, input.revision, input.title, input.seconds)
    number(input.questions.length, 1, 30, 'Количество вопросов')
    const media = new Map(), used = new Set()
    for (const {hash, bytes, mime} of input.files) {
      checkFile(mime, bytes)
      check(typeof hash === 'string' && /^[0-9a-f]{64}$/.test(hash) && !media.has(hash) &&
        offset + bytes <= file.size && offset + bytes - 4 - length <= 1024 * MiB, 'Повреждён список файлов.')
      const blob = file.slice(offset, offset + bytes, mime)
      check(await digest(blob) === hash, 'Медиафайл повреждён.')
      media.set(hash, {blob, mime})
      offset += bytes
    }
    for (const [i, row] of input.questions.entries()) {
      const q = question(row, i + 1)
      if (row.media !== undefined) {
        check(media.has(row.media), 'Нет медиа для вопроса ' + (i + 1) + '.')
        used.add(row.media)
        q.media = media.get(row.media)
      }
      result.questions.push(q)
    }
    check(used.size === media.size && offset === file.size, 'Лишние данные в пакете.')
    return result
  }

  // Project one explicitly selected round from src/lib/roundMeta.ts LoadedPack.
  // Preserve loader order. Never spread pack data or service notes into the file.
  function project(pack, roundNumber, revision) {
    const round = pack.rounds?.[roundNumber - 1]
    check(pack.status !== 'bank' && Number.isInteger(roundNumber) && roundNumber >= 1 && round?.mechanic === 'standard',
      'Выберите обычный раунд standard в игровом пакете.')
    check(!round.off_scoreboard && (round.settings?.pointsPerQuestion ?? 1) === 1 &&
      !round.settings?.autoAdvance && (round.settings?.autoAdvanceSec ?? 0) === 0 &&
      !round.settings?.useTts && pack.settings?.play_mode !== 'paper',
    'Поддерживается раунд для телефонов с ручным переходом и одним баллом за ответ.')
    check((round.answers_reveal ?? pack.settings?.answers_reveal ?? 'after_round') === 'after_question',
      'Выбранный раунд не разрешает показ правильного ответа после вопроса.')
    const questions = round.questions.filter(q => !q.hidden).map((q, i) => {
      const { answer } = q
      const media = q.media ?? {}
      const prefix = 'Вопрос ' + (i + 1) + '. '
      check(!q.is_final_question && answer?.mode === 'choice' && Array.isArray(answer.choices) && answer.choices.length === 4 &&
        typeof answer.correct_choice === 'string' && keys.includes(answer.correct_choice) && answer.correct_choice.length === 1,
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

  // Older *_резерв.json exports have no database IDs.
  // Import one visible standard round as a new independent TV packet.
  function fromBackup(source, number, id) {
    check(source?.pack && Array.isArray(source.rounds) && typeof source.pack.name === 'string',
      'Выберите резервный JSON из редактора квиза.')
    const selected = source.rounds[number-1]
    check(selected?.mechanic === 'standard' && Array.isArray(selected.questions),
      'Для ТВ пока подходит только обычный раунд с вариантами.')
    const reveal = selected.answers_reveal ?? source.pack.settings?.answers_reveal ?? 'after_round'
    check(['after_question','after_round'].includes(reveal),'В пакете не разрешён показ ответов на ТВ.')
    // Old editor backups omit per-round reveal and per-question finale flags.
    // The form explicitly confirms this adaptation before replacing any fields.
    const round = {
      ...selected, id, answers_reveal:'after_question',
      questions: selected.questions.map(q=>({
        question_text:q.text, answer:q.answer, media:q.media,
        hidden:q.hidden, is_final_question:q.is_final_question,
      })),
    }
    const rounds = source.rounds.map((_,i)=>i===number-1 ? round : null)
    const input = project({id,name:source.pack.name,settings:source.pack.settings,rounds}, number, 1)
    const result = header(id, 1, input.title, input.seconds)
    check(input.questions.length>0 && input.questions.length<=30,'Для ТВ нужен раунд из 1–30 видимых вопросов.')
    for (const [i,row] of input.questions.entries()) {
      const q = question(row,i+1)
      if (row.media !== undefined) {
        const name = row.media.split(/[?#]/)[0].split('/').pop()
        check(name, 'Проверьте медиа вопроса '+(i+1)+'.')
        q.missing = name
      }
      result.questions.push(q)
    }
    return result
  }

  return { encode, decode, mimeFor, keys, check, project, fromBackup }
}

export function fullFormat({ check, mimeFor }, assets) {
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
    const converted = new Map()
    let saved = 0
    // Same selection as arenaUrls. A quiz can use different arenas across
    // rounds. Keep the whole cast, but only the sets used by this edition.
    const arenas = new Set(game.rounds.filter(r => r.mechanic === 'race').map(r =>
      r.settings.arenaId === 'winter' ? 'winter' : game.theme === 'theatre' ? 'theatre' : 'night'))
    const race = arenas.size > 0
    const raceAssets = race ? assets.race.filter(name => {
      if (name.startsWith('bulldog/') || name === 'arena/butterfly.webp') return true
      if (name.startsWith('arena/theatre/')) return arenas.has('theatre')
      return arenas.has(name === 'arena/night-stadium.webp' ? 'night' : 'winter')
    }) : []
    // The final topic uses Stage in every theme, including Classic.
    const topic = game.rounds.some(r => r.mechanic === 'wager')
    const stage = topic ? ['night','drape','timer','team-sign'].map(k=>'theatre/'+k+'.webp') : []
    const themed = (assets[game.theme] || []).filter(name => {
      if (name === 'theatre/piano.png') return game.rounds.some(r => r.mechanic === 'melody_duel')
      if (name === 'theatre/passage.png') return game.rounds.some(r => r.mechanic === 'maze')
      return true
    })
    const decor = [...new Set([...raceAssets, ...themed, ...stage])]
    check(!decor.length || opts.decor, race
      ? 'Для забега выберите папку public с декорациями и бульдогами.'
      : topic ? 'Для «Последней темы» выберите папку public с декорациями.'
      : 'Для этой темы выберите папку public с декорациями или перейдите на «Классику».')
    if (source.pack && !source.pack.id)
      warnings.push('Старая выгрузка. Проверьте озвучку правил, последние вопросы и ручную компоновку в игре.')
    let total = 0
    async function add(name, read, kind, playable = false) {
      check(typeof read === 'function', 'Выберите папку с медиафайлами.')
      let mime = mimeFor(name)
      check(!kind || mime.startsWith(kind + '/'), 'Проверьте тип файла ' + name)
      opts.progress?.(name)
      let blob = await read(name)
      const limit = mime.startsWith('image/') ? 6 : 128
      check(blob instanceof Blob && blob.size && blob.size <= limit * MiB,
        'Нужен непустой файл до ' + limit + ' МиБ. Проверьте ' + name)
      if (playable && opts.optimize && ['image/jpeg', 'video/mp4', 'video/webm'].includes(mime)) {
        const small = await opts.optimize(blob, mime)
        const target = mime === 'image/jpeg' ? 'image/webp' : 'video/mp4'
        if (small instanceof Blob && small.type === target && small.size > 0 && small.size < blob.size * 0.92) {
          converted.set(name, target === 'image/webp' ? 'webp' : 'mp4')
          saved += blob.size - small.size
          mime = target
          blob = small
        }
      }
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
      if (!paths.has(name)) paths.set(name, await add(name, opts.media, kind, true))
      const hash = paths.get(name)
      check(!kind || hashes.get(hash).startsWith(kind + '/'), 'Проверьте тип файла ' + name)
      return hash + '.' + (converted.get(name) || name.split('.').pop().toLowerCase())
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
    return { file, manifest, warnings, blobs, saved }
  }
  return { compile, prepare, browserFolder, relative, imgKey, mechanics }
}

export function createPortable(assets) {
  return fullFormat(tvFormat(), assets)
}
