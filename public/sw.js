// ═══ Service Worker: кеш самого приложения (офлайн-устойчивость, шаг 8) ═══
//
// Шаги 1–7 плана (issue #4/#5, см. HANDOFF.md, раздел про офлайн-
// устойчивость) закрыли медиа и данные игры (IndexedDB, `packCache.ts`,
// локальный сервер бара). Этот файл — последний кусок: чтобы сама
// страница (HTML/JS/CSS/шрифты) открывалась даже без сети, а не только
// то, что она умеет показать после открытия.
//
// БЕЗ workbox / vite-plugin-pwa — эти инструменты переписывают сборку и
// конфликтуют с ручными `manualChunks` в vite.config.ts (см. CLAUDE.md).
// Файл лежит в `public/` и копируется Vite как есть, без обработки — то
// есть весь код ниже реально исполняется браузером, никакой транспиляции.
//
// ⚠ САМОЕ ВАЖНОЕ ПРАВИЛО ФАЙЛА, читай перед любой правкой стратегии:
// `index.html` — ТОЛЬКО network-first (сеть, и только при провале — кеш).
// Если сделать для него cache-first, то после каждого деплоя браузер
// продолжит отдавать СТАРЫЙ index.html — тот ссылается на уже не
// существующие хеш-чанки (`assets/HostScreen-<старый-хеш>.js`). Экран
// пробует их загрузить → падает → `ChunkBoundary` (`src/App.tsx`) ловит
// ошибку загрузки чанка и через 1.5 сек делает `location.reload()` →
// браузер СНОВА получает тот же старый index.html из кеша → снова падает.
// Бесконечный цикл перезагрузок на проекторе прямо посреди игры, без
// единого шанса на восстановление кнопкой пользователя. Не «оптимизируй»
// это в cache-first ради лишних миллисекунд — цена ошибки тут неприемлема.
//
// ⚠ ВТОРОЕ ПРАВИЛО: НЕ вызывать self.skipWaiting() автоматически. Если
// вызвать его сразу при получении новой версии SW, у уже открытой вкладки
// проектора/админки код подменится под ногами ПРЯМО ПОСРЕДИ ИГРЫ — новый
// SW начнёт перехватывать запросы раньше, чем страница готова к новому
// поведению. Новая версия ждёт закрытия последней управляемой вкладки.
//
// ⚠ ВЕРСИЯ ОБЯЗАНА СОВПАДАТЬ С src/version.ts. При каждом бампе версии в
// src/version.ts — синхронно бампай и константу ниже (см. CLAUDE.md,
// раздел 4). Разъедутся — старый кеш не инвалидируется, и на проде долго
// живёт версия, которую уже никто не собирал.
const VERSION = '10.202'
const CACHE = 'qp-' + VERSION
// ─── Библиотека собак «Скачек бульдогов» (public/bulldog, ~48 МБ) — СВОЙ кеш, со своей версией ───
// BULLDOG_V = первые 12 знаков sha256 файла public/bulldog/MANIFEST.json (тест swBulldog.test.ts сверяет — забыл бампнуть, красный прогон).
// Адреса файлов приложение просит с ?v=<та же версия> (src/lib/bulldog/config.ts): новый лист/атлас = новый адрес, поэтому старый
// кеш НЕ может подсунуть старый атлас новому коду, даже пока страница ещё под старым SW (новый SW ждёт закрытия вкладок — без skipWaiting).
// Отдельный кеш нужен, чтобы КАЖДЫЙ деплой приложения (бамп VERSION) не сбрасывал 48 МБ, которые не менялись: кеш живёт, пока не сменится BULLDOG_V.
const BULLDOG_V = 'ddfeee77f2bd'
const BULLDOG_CACHE = 'qp-bd-' + BULLDOG_V
const BULLDOG_PATH = '/quiz-party/bulldog/'
const BASE = '/quiz-party/'
const NETWORK_TIMEOUT_MS = 3500

// ─── classifyRequest — БУКВАЛЬНАЯ копия src/lib/swStrategy.ts ───
// sw.js не входит в сборку Vite (public/ копируется как есть) и намеренно
// без бандлера — импортировать TS-модуль отсюда нельзя. Канонический,
// протестированный текст этой функции лежит в `src/lib/swStrategy.ts`;
// тест `src/lib/__tests__/swStrategy.test.ts` читает ЭТОТ файл и гоняет
// те же кейсы по копии ниже — расхождение красит прогон красным. Меняешь
// стратегию — меняй сначала `swStrategy.ts`, потом копируй сюда СЛОВО В
// СЛОВО (порядок веток тоже важен, тест сверяет их построчно).
const MEDIA_EXT = /\.(mp3|mp4|ogg|wav|webm|png|jpe?g|webp|gif|svg|ico|woff2?|ttf)$/i

function classifyRequest(url, origin, base, mode) {
  let u
  try {
    u = new URL(url, origin)
  } catch {
    return 'bypass'
  }

  if (u.origin !== origin) return 'bypass'

  if (u.pathname.startsWith(base + 'api/') || u.pathname.startsWith('/api/')) return 'bypass'

  if (mode === 'navigate' || u.pathname === base || u.pathname === base + 'index.html' || u.pathname === '/') {
    return 'network-first'
  }

  if (u.pathname.includes('/assets/')) return 'cache-first'

  if (u.pathname.startsWith(base + 'fonts/')) return 'cache-first'
  if (MEDIA_EXT.test(u.pathname)) return 'cache-first'

  return 'network-first'
}
// ─── конец копии ───

// Новая версия должна открываться даже когда все вкладки закрыли до
// следующего запуска без сети. Сбой установки оставляет прежний SW активным.
async function installShell() {
  const options = { cache: 'no-store', redirect: 'error' }
  const [manifest, html] = await Promise.all([fetch(BASE + 'shell.json', options), fetch(BASE, options)])
  if (!manifest.ok || !html.ok) throw new Error('Shell unavailable')
  const { version, entry, assets } = await manifest.json()
  if (version !== VERSION || !Array.isArray(assets) || !assets.includes(entry)
      || !assets.every(f => typeof f === 'string' && /^assets\/[\w.-]+\.(js|css)$/.test(f))
      || !(await html.clone().text()).includes('src="' + BASE + entry + '"')) {
    throw new Error('Inconsistent shell')
  }
  const cache = await caches.open(CACHE)
  await cache.addAll(assets.map(f => BASE + f))
  await cache.put(BASE, html)
}

self.addEventListener('install', event => {
  event.waitUntil(installShell())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Удалить все кеши прежних версий — иначе они копятся вечно на диске
    // проектора/телефона ведущего.
    const keys = await caches.keys()
    await Promise.all(
      keys.filter(k => k !== CACHE && k !== BULLDOG_CACHE && k.startsWith('qp-')).map(k => caches.delete(k)),
    )
    await self.clients.claim()
  })())
})

async function networkFirst(request) {
  const { pathname } = new URL(request.url)
  const shell = pathname === BASE || pathname === BASE + 'index.html'
  const cache = await caches.open(CACHE)
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS)
    let response
    try {
      response = await fetch(request, { signal: controller.signal })
    } finally {
      clearTimeout(timer)
    }
    // Онлайн всегда показываем свежий HTML. Для офлайна оставляем только
    // проверенную пару HTML + чанки, без ключей и параметров из адреса.
    if (shell) {
      if (response.status === 408 || response.status >= 500) return (await cache.match(BASE)) || response
      return response
    }
    if (response && response.ok) {
      // Не ждём запись в кеш — страница не должна тормозить об это.
      cache.put(request, response.clone()).catch(() => {})
    }
    return response
  } catch {
    // Сеть недоступна или не успела за NETWORK_TIMEOUT_MS — фолбэк в кеш.
    const cached = await cache.match(shell ? BASE : request)
    if (cached) return cached
    // Ни сети, ни кеша (самый первый заход без интернета вообще) — честная
    // сетевая ошибка наружу, а не тихая заглушка.
    throw new Error('офлайн, и в кеше ничего нет: ' + request.url)
  }
}

async function cacheFirst(request, cacheName = CACHE) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response && response.ok) {
    cache.put(request, response.clone()).catch(() => {})
  }
  return response
}

self.addEventListener('fetch', event => {
  const req = event.request
  // Только чтение: POST/PATCH/PUT/DELETE (запись очков, ответов и т.д.)
  // вообще не проходят через классификацию ниже — и так не должны, это
  // либо другой origin (Supabase/локальный сервер), либо не GET.
  if (req.method !== 'GET') return

  // Библиотека собак: ВСЁ (и .json, и .webp) — cache-first в её собственном кеше; запрос с чужой версией ?v= в кеше не найдётся → сеть.
  // Телефоны игроков просят только still.webp (5 файлов ≈ 100 КБ): листы выбора/гонки грузит один проектор.
  if (new URL(req.url, self.location.origin).pathname.startsWith(BULLDOG_PATH) && new URL(req.url).origin === self.location.origin) {
    event.respondWith(cacheFirst(req, BULLDOG_CACHE))
    return
  }

  const strategy = classifyRequest(req.url, self.location.origin, BASE, req.mode)
  if (strategy === 'bypass') return // не вызываем respondWith — запрос идёт мимо SW как обычно

  if (strategy === 'network-first') {
    event.respondWith(networkFirst(req))
    return
  }
  event.respondWith(cacheFirst(req))
})

// «Прогрев»: страница просит закешировать то, что уже успела загрузить
// сама (ссылка на существующий, реально скачанный ответ — здесь не нужно
// заново дёргать сеть, если браузер уже это отдал по HTTP-кешу/сети).
self.addEventListener('message', event => {
  const data = event.data
  if (!data || data.type !== 'warm') return
  const urls = Array.isArray(data.urls) ? data.urls : []
  event.waitUntil((async () => {
    await Promise.all(urls.map(async u => {
      try {
        const url = new URL(u)
        if (!url.pathname.startsWith(BASE) || classifyRequest(u, self.location.origin, BASE, '') !== 'cache-first') return
        const cache = await caches.open(url.pathname.startsWith(BULLDOG_PATH) ? BULLDOG_CACHE : CACHE)
        const already = await cache.match(u)
        if (already) return
        const res = await fetch(u, { redirect: 'error' })
        if (res && res.ok) await cache.put(u, res)
      } catch {
        // лучшая попытка — один неудачный файл не должен ронять остальные
      }
    }))
  })())
})
