/* global document, window, location, history, localStorage, sessionStorage, fetch, crypto, setInterval, setTimeout, clearTimeout, AbortController */
'use strict'

const $ = id => document.getElementById(id)
const root = $('stage')
const letters = 'АБВГ'
const escapeText = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const link = /^#(screen|host|join|team)=([0-9a-f]{48})$/.exec(location.hash)
if (link) history.replaceState(null, '', '/')

function randomId() {
  const b = crypto.getRandomValues(new Uint8Array(24))
  return Array.from(b, n => ('0' + n.toString(16)).slice(-2)).join('')
}

function credentials() {
  if (link && link[1] === 'screen') {
    sessionStorage.setItem('tv-display', link[2])
    return { id: link[2] }
  }
  if (!link && sessionStorage.getItem('tv-display')) return { id: sessionStorage.getItem('tv-display') }
  const memory = sessionStorage.getItem('quiz-tv') || localStorage.getItem('quiz-tv')
  const old = memory ? JSON.parse(memory) : null
  if (!link) return old
  if (old && old.last === link[2]) return old
  return { id: randomId(), last: link[2], pending: link[1] }
}

function remember() {
  sessionStorage.setItem('quiz-tv', JSON.stringify(auth))
  // A stale QR in another tab must not evict an already verified session.
  if (!auth.pending) localStorage.setItem('quiz-tv', JSON.stringify(auth))
}

let auth, state, timer, pending = false, busy = false
let lastRender = ''
let receivedAt = 0
let noticeTimer, networkHint
function notice(text, permanent = false) {
  clearTimeout(noticeTimer)
  $('notice').textContent = text
  if (!permanent) noticeTimer = setTimeout(() => { $('notice').textContent = '' }, 3200)
}

function enter() {
  if (link && link[1] === 'screen') document.body.className = 'screen'
  if (!window.AbortController || !window.fetch) {
    root.textContent = 'Для игры обнови браузер или Android System WebView.'
    return
  }
  try {
    auth = credentials()
    if (auth && auth.pending) remember()
  } catch (error) {
    root.textContent = error.name === 'SecurityError'
      ? 'Разреши хранение данных в браузере и открой QR-код заново.'
      : 'Не удалось открыть пульт. Отсканируй QR-код заново.'
    return
  }
  if (!auth) {
    root.innerHTML = '<h1>Отсканируй QR-код на телевизоре</h1>'
  } else if (auth.pending === 'join') {
    $('role').textContent = 'Команда'
    root.innerHTML = '<form><h1>Как вас зовут?</h1><input id="name" autocomplete="off" ' +
      'placeholder="Название команды" aria-label="Название команды" required maxlength="20">' +
      '<button id="join">Войти в игру</button></form>'
    root.querySelector('form').onsubmit = e => {
      e.preventDefault()
      const name = $('name').value.trim()
      if (name) request({ action: 'join', name, code: auth.last })
    }
  } else if (auth.pending === 'team') {
    const previous = JSON.parse(localStorage.getItem('quiz-tv') || 'null')
    request({ action: 'takeTeam', code: auth.last, previousId: previous && previous.id })
  } else if (auth.pending === 'host') {
    request({ action: 'pair', code: auth.last })
  } else request({ action: 'state' })
}

// Serialise all reads and writes to keep a late poll from overwriting a receipt.
let queued = null, uncertainAnswer = null
async function request(body) {
  if (busy) {
    // Keep only the most recent tap while a poll or answer is in flight.
    if (body.action === 'answer' || (body.action !== 'state' && !pending && !queued)) queued = body
    return
  }
  busy = true
  pending = body.action !== 'state'
  clearTimeout(timer)
  const controller = new AbortController()
  const abort = setTimeout(() => controller.abort(), 4500)
  let retry = null, delay = 700, poll = true, confirmed = false
  try {
    if (body.action === 'state' && state && state.role === 'host' && state.preview) {
      body = { ...body, knownPreview: state.rev }
    }
    const response = await fetch('/api', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Quiz': auth.id },
      body: JSON.stringify(body), signal: controller.signal,
    })
    const data = await response.json()
    if (!response.ok) {
      if (body.action === 'state' || body.action === 'pair' || body.action === 'takeTeam') {
        if (response.status >= 500) {
          if (queued && queued.action === 'answer') uncertainAnswer = queued
          $('notice').dataset.offline = '1'
          notice(data.error, true)
          retry = auth.pending ? body : { action: 'state' }
          delay = 3500
          return
        }
        if (auth.pending) sessionStorage.removeItem('quiz-tv')
        if (state && state.role === 'host') {
          if (window.tvRemote) window.tvRemote(root, null)
          if ($('shelf')) $('shelf').remove()
          document.documentElement.classList.remove('shelf-open')
          document.body.className = ''
        }
        if (state && state.role === 'player') {
          $('role').textContent = ''
          $('foot').textContent = ''
        }
        root.textContent = data.error
        poll = false
        state = null
      } else {
        notice(data.error)
        poll = !auth.pending
        delay = 100
      }
      return
    }
    if (auth.pending) {
      // A captain can return on the same origin with the same public team
      // but a different device key. Never send drafts from that old session.
      if (auth.pending === 'team') {
        localStorage.removeItem('qp-answer-queue')
        sessionStorage.removeItem('qp-answer-queue')
      }
      delete auth.pending
      remember()
    }
    if (data.live) {
      poll = false
      queued = null
      location.replace('/game#' + data.live)
      return
    }
    if ($('notice').dataset.offline) {
      delete $('notice').dataset.offline
      notice('')
    }
    if (data.role === 'host') {
      if (data.storageProblem) notice('Не удалось сохранить игру. Проверь место на ТВ.', true)
      else if (data.awaitingPhones && (!state ||
          JSON.stringify(data.awaitingPhones) !== JSON.stringify(state.awaitingPhones))) {
        notice('Выдай каждой команде свой QR. Ждут подключения · ' + data.awaitingPhones.join(', '), true)
      } else if (state && (state.storageProblem || (state.awaitingPhones && !data.awaitingPhones))) notice('')
    }
    if (uncertainAnswer && data.role === 'player') {
      if (uncertainAnswer.index !== data.index || (data.turn && uncertainAnswer.turn !== data.turn) || data.phase === 'final') {
        notice('Не удалось подтвердить прошлый ответ')
      } else if (uncertainAnswer.choice !== data.choice) {
        notice(data.phase === 'question' ? 'Ответ не пришёл. Нажми ещё раз' : 'Ответ не успел дойти')
      }
      uncertainAnswer = null
    }
    if (data.role === 'host' && !data.preview && state && state.role === 'host' &&
        data.rev === state.rev && data.packId === state.packId) data.preview = state.preview
    state = data
    confirmed = true
    receivedAt = Date.now()
    render(data)
  } catch (error) {
    // A failed poll can also have a tap waiting behind it. Reconcile
    // the last user intent, not just the first in-flight request.
    if (queued && queued.action === 'answer') uncertainAnswer = queued
    else if (body.action === 'answer') uncertainAnswer = body
    $('notice').dataset.offline = '1'
    notice(error.name === 'AbortError' ? 'ТВ не отвечает. Повторяем…' : 'Нет связи с ТВ. Подключаемся…', true)
    delay = 1500
    // A pairing or registration retry uses the very same device identity.
    // Never replay an operator command after losing the response.
    if (auth.pending) retry = body
  } finally {
    clearTimeout(abort)
    busy = false
    pending = false
    let next = queued
    queued = null
    if (next && next.action === 'answer') {
      // Only chain a change to our own durable receipt. Never carry a tap
      // into a new turn or apply an edit on top of a conflicting receipt.
      if (!confirmed || !state || state.turn !== next.turn || state.phase !== 'question' ||
          state.choice === next.choice) next = null
      else if (body.action === 'answer' && state.choice === body.choice) next.previous = state.choice
    }
    if (next && poll) request(next)
    else if (poll) timer = setTimeout(() => request(retry || { action: 'state' }), delay)
  }
}

function paintQr(s, canvas = $('qr')) {
  const ctx = canvas.getContext('2d')
  canvas.width = canvas.height = s.qr.length * 10
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#100d22'
  s.qr.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (row[x] === '1') ctx.fillRect(x * 10, y * 10, 10, 10)
  })
  canvas.dataset.url = s.link
}

function tick() {
  if (!state || state.role === 'host' || !$('time')) return
  const ms = state.ms - (state.paused ? 0 : Math.max(0, Date.now() - receivedAt))
  $('time').textContent = state.paused ? 'Пауза' : ms <= 0 ? 'Время вышло' : Math.ceil(ms / 1000) + ' сек'
  // After a temporary outage the TV can report positive time again
  // (e.g. the host added five seconds). The tile DOM may be unchanged.
  if (state.role === 'player' && state.phase === 'question') {
    root.querySelectorAll('button[data-choice]').forEach(el => {
      if (el.disabled !== (ms <= 0)) el.disabled = ms <= 0
    })
  }
}

function list(s) {
  return '<ul>' + (s.rows || []).map(t => '<li>' + escapeText(t.name) + '</li>').join('') + '</ul>'
}

function title(s) {
  return escapeText(s.packTitle) + (s.online ? ' · онлайн' : '')
}

function lobby(s) {
  if (s.role === 'screen') {
    return '<div class="connect"><div><p class="eyebrow">' + title(s) + ' · Вопросов ' + s.total + '</p><h1>' +
      (s.pairing ? 'Пульт ведущего' : 'Вход в игру') + '</h1><p>' +
      (s.pairing ? 'Ведущий, отсканируй код камерой телефона. Только своя сеть · HTTP без шифрования.' :
        'Один телефон на команду. Подключитесь к той же сети, что и телевизор.') +
      '</p>' + (s.pairing ? '' : list(s)) + '</div><canvas id="qr" aria-label="QR-код"></canvas></div>'
  }
  return '<p class="eyebrow">Команда в игре</p><h1>' + escapeText(s.name) + '</h1><p>Ждём первый вопрос</p>'
}

function question(s) {
  if (s.phase === 'loading') {
    return '<p class="eyebrow">Вопрос ' + (s.index + 1) + ' из ' + s.total + '</p><h1>' +
      (s.failed ? 'Не удалось открыть медиа' : 'Загружаем вопрос…') + '</h1>'
  }
  const reveal = s.phase === 'reveal'
  const player = s.role === 'player'
  const canAnswer = player && s.phase === 'question'
  const choices = s.options.map((text, i) => {
    const mine = player && i === s.choice
    const style = 'tile' + (mine ? ' mine' : '') + (i === s.correct ? ' correct' : '')
    const tag = canAnswer ? 'button' : 'div'
    return '<' + tag + ' class="' + style + '" data-choice="' + i + '" aria-pressed="' + mine + '">' +
      '<b>' + letters[i] + '</b><span>' + escapeText(text) + '</span>' +
      (mine ? '<small class="receipt" aria-label="Ответ доставлен">✓✓</small>' : '') + '</' + tag + '>'
  }).join('')
  return '<div class="strip"><span>Вопрос ' + (s.index + 1) + ' из ' + s.total + '</span>' +
    (reveal ? '<strong>Правильный ответ</strong>' : '<strong id="time"></strong>') +
    '</div><h1>' + escapeText(s.text) + '</h1><div class="options">' + choices + '</div>' +
    (player ? (reveal ? '<p>' + (s.choice === -1 ? 'Нет ответа' : s.credited ?
      'Верно · +1 балл' : 'Неверно') + '</p>' : '') :
      '<p class="stats">Ответили · <span id="received">' + s.received + '</span> из ' + s.count + '</p>')
}

function result(s) {
  let rank = 0
  return '<p class="eyebrow">' + title(s) + '</p><h1>Итоги игры</h1><table id="final"><tbody>' +
    s.rows.map((t, i) => {
      if (!i || s.rows[i-1].score !== t.score) rank = i + 1
      return '<tr data-name="' + escapeText(t.name) + '"><td>' + rank + '</td><td>' +
        escapeText(t.name) + '</td><td class="score">' + t.score + '</td></tr>'
    }).join('') + '</tbody></table>'
}

// A receipt must not replay the clip or refetch it. Keep the element
// outside the polled view. Only the TV can acknowledge readiness.
let playing
function media(s) {
  const box = $('stage-media')
  const item = !s.failed && s.media
  if ((s.hidden || document.hidden || s.pairing) && item) {
    if (playing && playing.el.pause) playing.el.pause()
    return
  }
  if (playing && (!item || playing.key !== item.key)) {
    const { el, alarm } = playing
    playing = null
    clearTimeout(alarm)
    if (el.pause) el.pause()
    el.removeAttribute('src')
    if (el.load) el.load()
    box.textContent = ''
  }
  if (!item) return
  if (!playing) {
    const kind = item.mime.split('/')[0]
    const el = document.createElement(kind === 'image' ? 'img' : kind)
    const current = playing = { key: item.key, el, alarm: null, ready: false, error: false }
    function signal() {
      if (current !== playing) return
      clearTimeout(current.alarm)
      if (!state.hidden && !document.hidden && !state.pairing && (current.error || state.phase === 'loading' || state.recovering)) {
        request({ action: current.error ? 'problem' : 'ready', key: item.key, reason: current.reason })
      }
    }
    function fail(reason) {
      current.reason = typeof reason === 'string' ? reason : el.error ? 'media' + el.error.code : 'unknown'
      current.error = true
      signal()
    }
    current.fail = fail
    function watch(ms = 12000) {
      clearTimeout(current.alarm)
      current.alarm = setTimeout(() => fail(current.ready ? 'buffering' : 'timeout'), ms)
    }
    function ready() { current.ready = true; signal() }
    // Old Android WebView can also dispatch error for its built-in
    // poster, with no MediaError on the video. Use a same-origin poster.
    // Wait for canplay or the watchdog if the decoder has no error.
    if (kind === 'video') el.poster = '/poster.svg'
    el.onerror = event => {
      if (kind === 'video' && !el.error && el.networkState !== el.NETWORK_NO_SOURCE) return
      fail(event)
    }
    if (kind === 'image') el.onload = ready
    else {
      el.preload = 'auto'
      el.playsInline = true
      el.oncanplay = ready
      el.onwaiting = () => { if (!el.paused && current.ready) watch(el.currentTime > 0 ? 350 : 1800) }
      el.onplaying = () => clearTimeout(current.alarm)
      el.onended = () => clearTimeout(current.alarm)
      el.ontimeupdate = () => {
        if (current === playing && el.currentTime > 0 && state.phase === 'question' && !state.played) {
          request({ action: 'playing', key: item.key })
        }
      }
      if (kind === 'audio') box.textContent = '♫'
    }
    box.appendChild(el)
    watch()
    if (el.play) el.volume = s.volume / 100
    el.src = '/media/' + item.key
    return
  }
  const current = playing
  // A state poll retries a lost ready/problem acknowledgement.
  if (current.error || current.ready && (s.phase === 'loading' || s.recovering)) {
    request({ action: current.error ? 'problem' : 'ready', key: item.key, reason: current.reason })
    return
  }
  const el = current.el
  if (el.play && el.volume !== s.volume / 100) el.volume = s.volume / 100
  if (el.play && s.phase === 'question') {
    if (s.paused) {
      el.pause()
      if (current.ready) clearTimeout(current.alarm)
    } else if (el.paused && !el.ended && !current.starting) {
      current.starting = true
      el.play().catch(error => {
        if (error.name !== 'AbortError') current.fail(error.name)
      }).then(() => { current.starting = false })
    }
  }
}

function fitStage() {
  const max = window.innerHeight * .74
  if (root.offsetHeight <= max) return
  root.classList.add('dense')
  if (root.offsetHeight > max) root.classList.add('compact')
}

// Only the paired phone loads the operator's interface. A slow asset
// response must never resurrect the previous host after a transfer.
const remoteFiles = new Map()
let loadingRemote = false, remoteReady = false
let retryAfter = 0
function loadRemote(path) {
  if (!remoteFiles.has(path)) remoteFiles.set(path, new Promise((ok, fail) => {
    const css = path.endsWith('.css')
    const tag = document.createElement(css ? 'link' : 'script')
    if (css) { tag.rel = 'stylesheet'; tag.href = path } else tag.src = path
    tag.onload = ok
    tag.onerror = () => {
      tag.remove()
      remoteFiles.delete(path)
      fail()
    }
    document.head.appendChild(tag)
  }))
  return remoteFiles.get(path)
}
function hostView(s) {
  if (loadingRemote || Date.now() < retryAfter) return
  if (remoteReady) {
    window.tvRemote(root, {
      s, paintQr,
      send(action, fields) {
        if (!state || state.role !== 'host') return
        if (pending || queued) return notice('Дождитесь ответа ТВ и повторите команду')
        request({ action, rev: s.rev, ...fields })
      },
      async history(offset, signal) {
        const response = await fetch('/api', {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Quiz': auth.id },
          body: JSON.stringify({ action: 'history', offset }), signal,
        })
        if (!response.ok) throw Error('Нет доступа к истории')
        return response.json()
      },
      packets() {
        window.openShelf(auth.id, s.rev, () => request({ action: 'state' }))
      },
    })
    return
  }
  loadingRemote = true
  Promise.all(['/remote.css', '/remote.js', '/library.js'].map(loadRemote)).then(() => {
    if (!window.tvRemote || !window.openShelf) throw Error('Remote failed to initialise')
    loadingRemote = false
    remoteReady = true
    if (!state || state.role !== 'host') return
    root.textContent = ''
    hostView(state)
  }).catch(() => {
    loadingRemote = false
    retryAfter = Date.now() + 1200
    if (state && state.role === 'host') root.textContent = 'Загружаем пульт повторно…'
  })
}
function render(s) {
  if (s.role === 'host') {
    document.body.className = s.role
    document.body.dataset.phase = s.phase
    document.body.dataset.index = String(s.index)
    hostView(s)
    return
  }
  const key = JSON.stringify({ ...s, ms: undefined, qr: undefined })
  if (key !== lastRender) {
    lastRender = key
    document.body.className = s.role
    root.className = ''
    document.body.dataset.phase = s.phase
    document.body.dataset.index = String(s.index)
    $('role').textContent = s.role === 'screen' ? 'TV' : s.name
    $('foot').textContent = s.role === 'screen' ?
      (s.phase === 'lobby' ? '← → Пакеты на ТВ　 ·　 ' : '') +
      (s.pairing ? (s.paired ? 'ОК на пульте ТВ — скрыть код' : 'Телевизор и телефон должны быть в одной сети') :
        'ОК на пульте ТВ — сменить ведущего') : ''
    if (browse && (s.phase !== 'lobby' || browse.rev !== s.rev)) hideShelf()
    if (s.phase === 'lobby' || s.pairing) root.innerHTML = lobby(s)
    else if (s.phase === 'round_intro') root.innerHTML =
      '<p class="eyebrow">Раунд 1</p><h1>' + title(s) + '</h1><p>Вопросов · ' + s.total + '</p>'
    else if (s.phase === 'final') root.innerHTML = result(s)
    else root.innerHTML = question(s)
    if ($('qr')) paintQr(s)
    clearTimeout(networkHint)
    if (s.role === 'screen' && s.pairing && !s.paired) {
      networkHint = setTimeout(() => {
        $('foot').textContent = 'QR не открывается? Подключи телефон к тому же Wi-Fi без изоляции устройств.'
      }, 15000)
    }
    if (s.role === 'screen' && s.media && !s.pairing && !s.failed)
      document.body.classList.add(s.recovering || s.phase === 'loading' ? 'preload' : 'has-media')
    if (s.role === 'screen') fitStage()
  }
  if (s.role === 'screen') {
    media(s)
    window.tvRendered = true
  }
  tick()
}

root.addEventListener('click', e => {
  const el = e.target.closest('button')
  if (!el || !state || el.disabled) return
  if (state.role === 'host') return
  if (el.dataset.choice != null) {
    request({ action: 'answer', choice: Number(el.dataset.choice), previous: state.choice, index: state.index, turn: state.turn })
  }
})
// Viewing and choosing installed packs is safe with just the D-pad.
let browse, browsing = false, hideTimer
function hideShelf() {
  clearTimeout(hideTimer)
  browse = null
  $('tv-shelf').hidden = true
}
async function tvLibrary(action, rev, data) {
  const response = await fetch('/library', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Quiz': auth.id },
    body: JSON.stringify({ action, rev, ...data }),
  })
  const value = await response.json()
  if (!response.ok) throw new Error(value.error)
  return value
}
window.tvBrowse = async step => {
  if (!state || state.role !== 'screen' || state.phase !== 'lobby' || browsing) return
  const rev = state.rev
  browsing = true
  try {
    if (!browse) {
      const library = await tvLibrary('list', rev)
      if (!state || state.phase !== 'lobby' || rev !== state.rev) return
      const items = library.items
      if (library.online) items.unshift({ title: library.title, online: true })
      const index = library.online ? 0 : items.findIndex(item => item.id === library.selected)
      browse = { items, index, rev, free: library.free }
    }
    const items = browse.items
    browse.index = (browse.index + step + items.length) % items.length
    const item = items[browse.index], box = $('tv-shelf')
    box.innerHTML = '<div><p class="eyebrow">Пакеты · ' + (browse.index + 1) + ' из ' + items.length +
      '</p><h1>‹　' + escapeText(item.title) + '　›</h1><p>' + (item.online ? 'Онлайн' :
        (item.id === 'demo' ? 'Встроенный' : 'На ТВ · ' + (item.bytes / 1048576).toFixed(1) + ' МБ') +
        ' · Вопросов ' + item.count) + '</p><p>Свободно ' + Math.floor(browse.free / 1048576) +
        ' МБ</p><strong>← → Листать　 ·　 ОК ' + (item.online || !state.online && item.id === state.packId ?
          'Вернуться' : 'Выбрать') + '</strong></div>'
    box.hidden = false
    clearTimeout(hideTimer)
    hideTimer = setTimeout(hideShelf, 10000)
  } catch (e) { notice(e.message) } finally { browsing = false }
}
window.tvOk = async () => {
  if (browsing) return
  if (browse) {
    const { items, index, rev } = browse
    const item = items[index]
    hideShelf()
    if (item.online || !state || !state.online && item.id === state.packId) return
    browsing = true
    try {
      await tvLibrary('select', rev, { id: item.id, revision: item.revision })
      request({ action: 'state' })
    } catch (e) { notice(e.message) } finally { browsing = false }
    return
  }
  if (state && state.role === 'screen' && state.paired) {
    request({ action: state.pairing ? 'cancelPair' : 'reconnect' })
  }
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && state) request({ action: 'state' })
})
setInterval(tick, 200)
enter()
