// This factory runs both in Node 22 and inside the single-file offline editor.
// Only vocabulary that the first standard/choice round can faithfully represent
// is accepted. No browser APIs other than Blob, TextEncoder and Web Crypto.
function tvFormat() {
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

  // The web editor's *_резерв.json deliberately contains no database IDs.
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
module.exports = tvFormat
