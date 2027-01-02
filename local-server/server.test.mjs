// ═══ Тесты локального сервера бара (Part B офлайн-устойчивости) ═══
//
// Прогоняет реальный http.createServer на эфемерном порту (`listen(0)`) —
// не мок, настоящий сетевой цикл Node. Данные — во временной папке
// scratch-каталога, вычищаемой после каждого теста.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pausePatch } from './gamePause.mjs'
import { createServer, safeDecode, sanitizePack, MAX_PLAYER_STAKE } from './server.mjs'

const TEST_PIN = '424242'

let server
let baseUrl
let dataDir
let appDir

beforeEach(async () => {
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'qp-local-data-'))
  appDir = fs.mkdtempSync(path.join(os.tmpdir(), 'qp-local-app-'))
  fs.writeFileSync(path.join(appDir, 'index.html'), '<html><head><title>t</title></head><body>app</body></html>')
  const created = createServer({ dataDir, appDir, pin: TEST_PIN })
  server = created.server
  await new Promise(resolve => server.listen(0, resolve))
  const { port } = server.address()
  baseUrl = `http://127.0.0.1:${port}`
})

afterEach(async () => {
  await new Promise(resolve => server.close(resolve))
  fs.rmSync(dataDir, { recursive: true, force: true })
  fs.rmSync(appDir, { recursive: true, force: true })
})

/** По умолчанию запрос идёт «от ведущего» (с PIN); `guest()` — как телефон игрока без PIN. */
const guest = async (p, init) => { const res = await fetch(`${baseUrl}/api/${p}`, init); const t = await res.text(); return { status: res.status, body: t ? JSON.parse(t) : undefined } }

async function api(pathAndQuery, init) {
  const res = await fetch(`${baseUrl}/api/${pathAndQuery}`, { ...init, headers: { 'x-qp-pin': TEST_PIN, ...(init?.headers ?? {}) } })
  const text = await res.text()
  const body = text ? JSON.parse(text) : undefined
  return { status: res.status, body, headers: res.headers }
}

describe('локальный сервер: холодный старт', () => {
  it('armed: false при первом запуске, health отдаёт версию и rev', async () => {
    const { status, body } = await api('health')
    expect(status).toBe(200)
    expect(body.ok).toBe(true)
    expect(body.armed).toBe(false)
    expect(typeof body.rev).toBe('number')
    expect(typeof body.gameId).toBe('string')
  })

  it('пока armed: false, PATCH/POST/PUT/DELETE отвечают 409', async () => {
    const patch = await api('session', { method: 'PATCH', body: JSON.stringify({ phase: 'lobby' }) })
    expect(patch.status).toBe(409)
    expect(patch.body.error).toMatch(/локальный режим выключен/i)

    const post = await api('teams', { method: 'POST', body: JSON.stringify({ name: 'Синие', color: '#123' }) })
    expect(post.status).toBe(409)
  })

  it('GET разрешён всегда, даже пока armed: false', async () => {
    const teams = await api('teams')
    expect(teams.status).toBe(200)
    expect(teams.body).toEqual([])
  })

  it('/api/arm включает запись, /api/disarm выключает обратно', async () => {
    const arm = await api('arm', { method: 'POST' })
    expect(arm.status).toBe(200)
    expect((await api('health')).body.armed).toBe(true)

    const patchOk = await api('session', { method: 'PATCH', body: JSON.stringify({ phase: 'lobby' }) })
    expect(patchOk.status).toBe(200)

    await api('disarm', { method: 'POST' })
    expect((await api('health')).body.armed).toBe(false)
    const patchBlocked = await api('session', { method: 'PATCH', body: JSON.stringify({ phase: 'x' }) })
    expect(patchBlocked.status).toBe(409)
  })
})

describe('локальный сервер: игровые данные (armed)', () => {
  beforeEach(async () => { await api('arm', { method: 'POST' }) })

  it('upsert команды по id не плодит дублей; одинаковое имя без id — две команды (10.80)', async () => {
    const first = await api('teams', { method: 'POST', body: JSON.stringify({ id: 'dev-1', name: 'Красные', color: '#f00' }) })
    expect(first.status).toBe(200)
    expect(first.body.id).toBe('dev-1')
    const second = await api('teams', {
      method: 'POST', body: JSON.stringify({ id: 'dev-1', name: 'Красные', color: '#f00', last_seen_at: '2026-01-01' }),
    })
    expect(second.body.id).toBe(first.body.id)
    expect((await api('teams')).body).toHaveLength(1)
    const other = await api('teams', { method: 'POST', body: JSON.stringify({ id: 'dev-2', name: 'Красные', color: '#00f' }) })
    expect(other.body.id).toBe('dev-2')
    const noId = await api('teams', { method: 'POST', body: JSON.stringify({ name: 'Красные', color: '#0f0' }) })
    expect(noId.body.id).not.toBe('dev-1')
    expect((await api('teams')).body).toHaveLength(3)
  })

  it('upsert ответа по team_id+question_ref не плодит дублей, ДРУГОЙ game_id заменяет строку', async () => {
    await api('answers', {
      method: 'POST',
      body: JSON.stringify([{ team_id: 't1', game_id: 'g1', question_ref: 'q-1', round_number: 0, answer_text: 'a', updated_at: 'x' }]),
    })
    await api('answers', {
      method: 'POST',
      body: JSON.stringify([{ team_id: 't1', game_id: 'g2', question_ref: 'q-1', round_number: 0, answer_text: 'b', updated_at: 'y' }]),
    })
    const list = await api('answers')
    expect(list.body).toHaveLength(1)
    expect(list.body[0].answer_text).toBe('b')
    expect(list.body[0].game_id).toBe('g2')
  })

  // 9.67 (миграция 0015, HANDOFF §3ca): accepted_at — зеркало триггера
  // облака. Двигается только сменой текста, клиентское значение игнорируется.
  it('accepted_at: повторный upsert того же текста не двигает, другой текст — двигает, клиентское значение игнорируется', async () => {
    const post = (text, extra = {}) => api('answers', {
      method: 'POST',
      body: JSON.stringify([{ team_id: 't1', game_id: 'g1', question_ref: 'q-1', round_number: 0, answer_text: text, updated_at: 'x', ...extra }]),
    })
    await post('кот', { accepted_at: '2000-01-01T00:00:00.000Z' })
    const a1 = (await api('answers')).body[0].accepted_at
    expect(a1).not.toBe('2000-01-01T00:00:00.000Z')
    expect(Date.parse(a1)).toBeGreaterThan(Date.parse('2020-01-01'))
    await new Promise(r => setTimeout(r, 5))
    await post('кот', { accepted_at: '2000-01-01T00:00:00.000Z' })
    expect((await api('answers')).body[0].accepted_at).toBe(a1)
    await new Promise(r => setTimeout(r, 5))
    await post('ток')
    const a3 = (await api('answers')).body[0].accepted_at
    expect(Date.parse(a3)).toBeGreaterThan(Date.parse(a1))
  })

  it('условная оценка не затрагивает новую попытку и ручную правку ведущего', async () => {
    const submit = text => api('answers', {
      method: 'POST',
      body: JSON.stringify([{ team_id: 't1', game_id: 'g1', question_ref: 'q-1', round_number: 1, answer_text: text, updated_at: 'x' }]),
    })
    await submit('Рим')
    const [first] = (await api('answers')).body
    await new Promise(r => setTimeout(r, 5))
    await submit('Париж')
    const [second] = (await api('answers')).body
    expect(second.id).toBe(first.id)
    expect(second.accepted_at).not.toBe(first.accepted_at)
    const grade = row => api(`answers/${row.id}?onlyUngraded=1&expectedAcceptedAt=${encodeURIComponent(row.accepted_at)}`, {
      method: 'PATCH', body: JSON.stringify({ is_correct: true }),
    })
    expect((await grade(first)).body.is_correct).toBeNull()
    expect((await grade(second)).body.is_correct).toBe(true)
    await api(`answers/${second.id}`, { method: 'PATCH', body: JSON.stringify({ is_correct: false }) })
    expect((await grade(second)).body.is_correct).toBe(false)
    expect((await api('answers')).body[0]).toMatchObject({ answer_text: 'Париж', is_correct: false })
  })

  it('accepted_at: PATCH is_correct не трогает и не принимает его из тела', async () => {
    await api('answers', {
      method: 'POST',
      body: JSON.stringify([{ team_id: 't1', game_id: 'g1', question_ref: 'q-1', round_number: 0, answer_text: 'кот', updated_at: 'x' }]),
    })
    const row = (await api('answers')).body[0]
    await new Promise(r => setTimeout(r, 5))
    const patched = await api(`answers/${row.id}`, {
      method: 'PATCH', body: JSON.stringify({ is_correct: true, accepted_at: '2000-01-01T00:00:00.000Z' }),
    })
    expect(patched.body.is_correct).toBe(true)
    expect(patched.body.accepted_at).toBe(row.accepted_at)
  })

  // 9.60 (миграция 0014, HANDOFF §3bw): melody заменяется ЦЕЛИКОМ, как в
  // облаке (Р1) — раньше здесь был merge по ключам верхнего уровня, и
  // этот тест был другим (проверял, что второй патч ДОПОЛНЯЕТ первый).
  // Смена поведения осознанная: merge по ключам не давал раунду мелодии
  // реально ОЧИСТИТЬ мешок между треками (`melody: {}` не срабатывал —
  // см. следующий тест, он ловил этот баг).
  it('PATCH /api/session: melody заменяется ЦЕЛИКОМ — второй патч стирает поля первого', async () => {
    await api('session', { method: 'PATCH', body: JSON.stringify({ melody: { stage: 'idle', turn: 0 } }) })
    await api('session', { method: 'PATCH', body: JSON.stringify({ melody: { jp: { tile: 3, answer: false } } }) })
    const session = await api('session?since=-1')
    expect(session.body.melody).toEqual({ jp: { tile: 3, answer: false } })
  })

  it('PATCH /api/session: melody:{} реально очищает предыдущий мешок (found by review, HANDOFF §3bw)', async () => {
    await api('session', {
      method: 'PATCH',
      body: JSON.stringify({ melody: { stage: 'snippet', key: '0-1', played: ['0-0'], deadline: 't1' } }),
    })
    await api('session', { method: 'PATCH', body: JSON.stringify({ melody: {} }) })
    const session = await api('session?since=-1')
    expect(session.body.melody).toEqual({})
    // поле deadline из старого мешка не должно "просочиться" обратно
    expect(session.body.melody.deadline).toBeUndefined()
  })

  it('PATCH /api/session?ifStateRev=<rev>: успешная CAS-запись растит state_rev', async () => {
    const before = await api('session?since=-1')
    const rev0 = before.body.state_rev ?? 0
    const r = await api(`session?ifStateRev=${rev0}`, { method: 'PATCH', body: JSON.stringify({ phase: 'question' }) })
    expect(r.status).toBe(200)
    expect(r.body.state_rev).toBe(rev0 + 1)
  })

  it('PATCH /api/session?ifStateRev=<rev>: несовпадение версии — 412 с session в теле, патч НЕ применяется', async () => {
    const before = await api('session?since=-1')
    const rev0 = before.body.state_rev ?? 0
    await api(`session?ifStateRev=${rev0}`, { method: 'PATCH', body: JSON.stringify({ phase: 'question' }) })
    // та же (уже устаревшая) версия ещё раз
    const conflict = await api(`session?ifStateRev=${rev0}`, { method: 'PATCH', body: JSON.stringify({ phase: 'show_answers' }) })
    expect(conflict.status).toBe(412)
    expect(conflict.body.error).toBe('conflict')
    expect(conflict.body.session.phase).toBe('question')  // патч НЕ применился
  })

  it('повторный ИДЕНТИЧНЫЙ патч не растит state_rev', async () => {
    await api('session', { method: 'PATCH', body: JSON.stringify({ phase: 'question' }) })
    const after1 = (await api('session?since=-1')).body.state_rev
    await api('session', { method: 'PATCH', body: JSON.stringify({ phase: 'question' }) })
    const after2 = (await api('session?since=-1')).body.state_rev
    expect(after2).toBe(after1)
  })

  it('клиент не может подделать state_rev телом запроса', async () => {
    await api('session', { method: 'PATCH', body: JSON.stringify({ phase: 'question', state_rev: 999 }) })
    const session = await api('session?since=-1')
    expect(session.body.state_rev).not.toBe(999)
  })

  it('?since=<rev> отдаёт 204, когда rev не изменился', async () => {
    const first = await api('session?since=-1')
    const rev = Number(first.headers.get('x-rev'))
    const res = await fetch(`${baseUrl}/api/session?since=${rev}`)
    expect(res.status).toBe(204)
  })

  it('GET /api/answers?since=<rev> отдаёт 204, когда rev не изменился, и полный список при изменении', async () => {
    const before = await api('answers?since=-1')
    const rev = Number(before.headers.get('x-rev'))
    const same = await fetch(`${baseUrl}/api/answers?since=${rev}`)
    expect(same.status).toBe(204)

    await api('answers', {
      method: 'POST',
      body: JSON.stringify([{ team_id: 't2', game_id: 'g1', question_ref: 'q-2', round_number: 0, answer_text: 'c', updated_at: 'z' }]),
    })
    const after = await fetch(`${baseUrl}/api/answers?since=${rev}`)
    expect(after.status).toBe(200)
  })

  it('PUT/GET /api/blitz по round хранит и отдаёт состояние', async () => {
    const state = { order: ['t1', 't2'], turn: 1, left: {}, correct: {}, missed: {}, used: [], current: null, finished: false }
    const put = await api('blitz?round=2', { method: 'PUT', body: JSON.stringify(state) })
    expect(put.status).toBe(200)
    const got = await api('blitz?round=2')
    expect(got.body.order).toEqual(['t1', 't2'])
    const empty = await api('blitz?round=5')
    expect(empty.body).toBeNull()
  })

  it('POST/GET /api/pack/:id хранит снимок пакета', async () => {
    const pack = { id: 'pack1', name: 'Тест', rounds: [] }
    await api('pack/pack1', { method: 'POST', body: JSON.stringify(pack) })
    const got = await api('pack/pack1')
    expect(got.body).toEqual(pack)
    const missing = await api('pack/missing')
    expect(missing.status).toBe(404)
  })

  it('экспорт изолирует игры на одном сервере и сохраняет исходные результаты', async () => {
    const write = async (path, method, data) => {
      const result = await api(path, { method, body: JSON.stringify(data) })
      expect(result.status).toBe(200)
    }
    const select = game_id => write('session', 'PATCH', { game_id })
    for (const [game_id, id, round] of [['g1', 't1', 1], ['g2', 't2', 2]]) {
      await select(game_id)
      await write('teams', 'POST', { id, game_id, name: 'Орлы' })
      await write('answers', 'POST', [{
        team_id: id, game_id, question_ref: 'q-1', round_number: 0,
        answer_text: id, stake: 0, is_correct: false,
      }])
      await write('blitz?round=' + round, 'PUT', { order: [id] })
    }
    // Одного фильтра по команде или только по игре недостаточно.
    await write('answers', 'POST', [
      { team_id: 't1', game_id: 'g2', question_ref: 'q-2', round_number: 0, answer_text: 'x' },
      { team_id: 't2', game_id: 'g1', question_ref: 'q-3', round_number: 0, answer_text: 'y' },
    ])
    const teams = (await api('teams')).body
    const answers = (await api('answers')).body
    expect(teams).toHaveLength(2)
    expect(answers).toHaveLength(4)
    for (const index of [1, 0]) {
      if (index === 0) await select('g1')
      const dump = await api('export')
      expect(dump.status).toBe(200)
      expect(dump.body.session.game_id).toBe(teams[index].game_id)
      expect(dump.body.teams).toEqual([teams[index]])
      expect(dump.body.answers).toEqual([answers[index]])
      expect(dump.body.blitz).toMatchObject([{ round_number: index + 1, state: { order: [teams[index].id] } }])
    }
    expect((await api('teams')).body).toEqual(teams)
    expect((await api('answers')).body).toEqual(answers)
  })

  it('GET /api/export отдаёт весь локальный прогон', async () => {
    await api('teams', { method: 'POST', body: JSON.stringify({ name: 'Жёлтые', color: '#ff0' }) })
    const dump = await api('export')
    expect(dump.status).toBe(200)
    expect(dump.body.teams).toHaveLength(1)
    expect(dump.body).toHaveProperty('session')
    expect(dump.body).toHaveProperty('answers')
    expect(dump.body).toHaveProperty('blitz')
  })
})

// 9.60 (миграция 0014, HANDOFF §3bw): старый state.json (записанный до этого
// коммита) не знает про state_rev — сервер должен грузиться, трактуя
// отсутствующее поле как версию 0, а не падать/терять данные.
describe('локальный сервер: старый state.json без state_rev', () => {
  it.each([false, true])('не теряет ответы без меток игры, есть другая игра = %s', async mixed => {
    await new Promise(resolve => server.close(resolve))
    const team = { id: 'a', name: 'Орлы' }
    const answer = { team_id: 'a', question_ref: 'q-1', stake: 0, is_correct: false }
    const state = {
      gameId: 'old-game', armed: true, rev: 3, session: { game_id: 'old-game', phase: 'lobby' },
      teams: mixed ? [team, { id: 'b', game_id: 'other' }] : [team], answers: [answer], blitz: {}, packs: {},
    }
    fs.writeFileSync(path.join(dataDir, 'state.json'), JSON.stringify(state))
    server = createServer({ dataDir, appDir, pin: TEST_PIN }).server
    await new Promise(resolve => server.listen(0, resolve))
    baseUrl = `http://127.0.0.1:${server.address().port}`
    const dump = await api('export')
    if (mixed) {
      expect(dump.status).toBe(409)
    } else {
      expect(dump.status).toBe(200)
      expect(dump.body).toMatchObject({ teams: [team], answers: [answer] })
    }
  })

  it('грузится нормально, state_rev трактуется как 0', async () => {
    await new Promise(resolve => server.close(resolve))
    const oldState = {
      gameId: 'old-game', armed: true, rev: 3,
      session: {
        id: 1, game_id: 'old-game', pack_id: null, phase: 'lobby', round_number: 0,
        question_index: 0, timer_started_at: null, reveal: false,
        completed_rounds: [], melody: {}, updated_at: new Date().toISOString(),
        // НЕТ state_rev — как в файлах, записанных до 9.60
      },
      teams: [], answers: [], blitz: {}, packs: {},
    }
    fs.writeFileSync(path.join(dataDir, 'state.json'), JSON.stringify(oldState))

    const created = createServer({ dataDir, appDir, pin: TEST_PIN })
    server = created.server
    await new Promise(resolve => server.listen(0, resolve))
    baseUrl = `http://127.0.0.1:${server.address().port}`

    const session = await api('session?since=-1')
    expect(session.status).toBe(200)
    expect(session.body).toMatchObject({ state_rev: 0, paused_at: null, pause_ms: 0 })

    // и CAS с версией 0 должен нормально сработать дальше
    const r = await api('session?ifStateRev=0', { method: 'PATCH', body: JSON.stringify({ phase: 'question' }) })
    expect(r.status).toBe(200)
    expect(r.body.state_rev).toBe(1)
  })
})

describe('локальный сервер: /api/media Range', () => {
  it('Range: bytes=2-5 отдаёт 206 и правильный Content-Range/тело', async () => {
    const mediaDir = path.join(dataDir, 'media')
    fs.mkdirSync(mediaDir, { recursive: true })
    const content = Buffer.from('0123456789')
    fs.writeFileSync(path.join(mediaDir, 'track.mp3'), content)

    const res = await fetch(`${baseUrl}/api/media/track.mp3`, { headers: { Range: 'bytes=2-5' } })
    expect(res.status).toBe(206)
    expect(res.headers.get('content-range')).toBe('bytes 2-5/10')
    expect(res.headers.get('content-length')).toBe('4')
    const body = Buffer.from(await res.arrayBuffer())
    expect(body.toString('utf8')).toBe('2345')
  })

  it('без Range отдаёт весь файл с кодом 200', async () => {
    const mediaDir = path.join(dataDir, 'media')
    fs.mkdirSync(mediaDir, { recursive: true })
    fs.writeFileSync(path.join(mediaDir, 'pic.png'), Buffer.from('abc'))
    const res = await fetch(`${baseUrl}/api/media/pic.png`)
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('abc')
  })

  it('несуществующий файл — 404', async () => {
    const res = await fetch(`${baseUrl}/api/media/nope.mp3`)
    expect(res.status).toBe(404)
  })
})

describe('локальный сервер: статика приложения', () => {
  it('/ редиректит на APP_BASE, index.html получает метку qp-local', async () => {
    const redirect = await fetch(`${baseUrl}/`, { redirect: 'manual' })
    expect(redirect.status).toBe(302)
    expect(redirect.headers.get('location')).toBe('/quiz-party/')

    const html = await fetch(`${baseUrl}/quiz-party/`)
    expect(html.status).toBe(200)
    const text = await html.text()
    expect(text).toContain('<meta name="qp-local" content="1">')
  })

  // ставки гонки (зеркало миграции 0017): текст ставки меняется только в стадии betting своего раунда
  it('ставки гонки: до старта меняются, после — нет; очки проектора пишутся и после старта', async () => {
    await api('arm', { method: 'POST' })
    const setRace = race => api('session', { method: 'PATCH', body: JSON.stringify({ round_number: 2, melody: { race } }) })
    const post = row => api('answers', { method: 'POST', body: JSON.stringify([{ game_id: 'g', question_ref: 'q-race-2', round_number: 2, ...row }]) })
    const text = async team => (await api('answers')).body.find(a => a.team_id === team)
    await setRace({ stage: 'betting' })
    await post({ team_id: 't1', answer_text: '1' }); await post({ team_id: 't1', answer_text: '3' })
    expect((await text('t1')).answer_text).toBe('3')
    await setRace({ stage: 'preparing', seed: 1 })                               // «Старт» уже нажат, гонка ещё не идёт — ставки закрыты сразу
    await post({ team_id: 't1', answer_text: '5' }); await post({ team_id: 't2', answer_text: '2' })
    expect((await text('t1')).answer_text).toBe('3'); expect(await text('t2')).toBeUndefined()
    await setRace({ stage: 'running', seed: 1 })
    await post({ team_id: 't1', answer_text: '5' }); await post({ team_id: 't2', answer_text: '2' })
    expect((await text('t1')).answer_text).toBe('3')
    expect(await text('t2')).toBeUndefined()
    const row = await text('t1')
    await api(`answers/${row.id}`, { method: 'PATCH', body: JSON.stringify({ answer_text: '4' }) })
    expect((await text('t1')).answer_text).toBe('3')
    await post({ team_id: 't1', answer_text: '3', stake: 4, is_correct: true })
    expect(await text('t1')).toMatchObject({ answer_text: '3', stake: 4, is_correct: true })
    await post({ team_id: 't1', answer_text: '3', stake: 4, is_correct: true })
    expect(await text('t1')).toMatchObject({ stake: 4 })
  })

  it('ставки гонки: личность строки не переопределяется (ref/раунд/команда), ref обязан совпадать с раундом', async () => {
    await api('arm', { method: 'POST' })
    await api('session', { method: 'PATCH', body: JSON.stringify({ round_number: 2, melody: { race: { stage: 'betting' } } }) })
    const post = row => api('answers', { method: 'POST', body: JSON.stringify([row]) })
    await post({ team_id: 't1', game_id: 'g', question_ref: 'q-race-2', round_number: 2, answer_text: '3' })
    await post({ team_id: 't2', game_id: 'g', question_ref: 'q-race-2', round_number: 3, answer_text: '5' })   // ref раунда 2 под round_number 3
    const rows = () => api('answers').then(r => r.body)
    expect((await rows()).map(a => a.team_id)).toEqual(['t1'])
    const row = (await rows())[0]
    await api(`answers/${row.id}`, { method: 'PATCH', body: JSON.stringify({ question_ref: 'q-x', team_id: 't9', round_number: 7, stake: 4 }) })
    expect((await rows())[0]).toMatchObject({ question_ref: 'q-race-2', team_id: 't1', round_number: 2, stake: 4 })   // очки (stake) ведущий пишет, личность — нет
  })
})


// ═══ 10.64: безопасность (аудит К3/В4/В1) ═══
describe('локальный сервер: устойчивость и PIN ведущего', () => {
  it('кривой адрес (%, %00, обход каталога) — 400/404, а не падение процесса; сервер потом отвечает', async () => {
    for (const p of ['/quiz-party/%', '/quiz-party/%E0%A4%A', '/api/media/%', '/quiz-party/..%2fapp-secret%2fx.txt', '/quiz-party/%00', '/api/media/..%2f..%2fstate.json']) {
      const r = await fetch(baseUrl + p); expect([400, 404]).toContain(r.status); await r.text()
    }
    expect((await api('health')).status).toBe(200)
  })
  it('соседняя папка с тем же началом имени не отдаётся (проверка пути с разделителем)', async () => {
    const sibling = appDir + '-secret'; fs.mkdirSync(sibling); fs.writeFileSync(path.join(sibling, 'x.txt'), 'секрет')
    try { const r = await fetch(`${baseUrl}/quiz-party/..%2f${encodeURIComponent(path.basename(sibling))}%2fx.txt`); expect(await r.text()).not.toContain('секрет') } finally { fs.rmSync(sibling, { recursive: true, force: true }) }
  })
  it('без PIN нельзя: включить/выключить запись, сменить фазу, удалить команду, править ответ, писать блиц, грузить пакет, выгружать игру', async () => {
    await api('arm', { method: 'POST' })
    for (const [p, m] of [['disarm', 'POST'], ['arm', 'POST'], ['session', 'PATCH'], ['teams/x', 'DELETE'], ['answers/x', 'PATCH'], ['blitz?round=0', 'PUT'], ['pack/p1', 'POST'], ['export', 'GET']]) {
      const r = await guest(p, { method: m, body: m === 'GET' ? undefined : '{}' }); expect(r.status, `${m} ${p}`).toBe(403)
    }
    expect((await api('health')).body.armed).toBe(true)                 // запись по-прежнему включена
  })
  it('с неверным PIN — тоже 403; с верным — работает', async () => {
    const bad = await fetch(`${baseUrl}/api/disarm`, { method: 'POST', headers: { 'x-qp-pin': '000000' } }); expect(bad.status).toBe(403); await bad.text()
    expect((await api('arm', { method: 'POST' })).status).toBe(200)
  })
  it('игрок без PIN по-прежнему может: читать состояние, зарегистрировать команду, писать свой ответ', async () => {
    await api('arm', { method: 'POST' })
    expect((await guest('session')).status).toBe(200)
    expect((await guest('teams', { method: 'POST', body: JSON.stringify({ name: 'Синие', color: '#123', game_id: 'g' }) })).status).toBe(200)
    expect((await guest('answers', { method: 'POST', body: JSON.stringify([{ team_id: 't1', game_id: 'g', question_ref: 'q-abc', round_number: 0, answer_text: '42' }]) })).status).toBe(200)
    expect((await api('answers')).body.find(a => a.team_id === 't1').answer_text).toBe('42')
  })
  it('игрок без PIN не пишет служебные очки (q-paper/q-adjust/q-blitz), не ставит себе is_correct и безумный stake', async () => {
    await api('arm', { method: 'POST' })
    const rows = [
      { team_id: 't1', game_id: 'g', question_ref: 'q-adjust-0', round_number: 0, answer_text: '', stake: 999 },
      { team_id: 't2', game_id: 'g', question_ref: 'q-paper-1', round_number: 1, answer_text: '', stake: 0 },
      { team_id: 't3', game_id: 'g', question_ref: 'q-blitz', round_number: 2, answer_text: '', stake: 50 },
      { team_id: 't3', game_id: 'g', question_ref: 'q-blitz-2', round_number: 2, answer_text: '', stake: 10 },
      { team_id: 't4', game_id: 'g', question_ref: 'q-x', round_number: 3, answer_text: 'a', stake: 1000, is_correct: true },
    ]
    await guest('answers', { method: 'POST', body: JSON.stringify(rows) })
    const all = (await api('answers')).body
    expect(all.map(a => a.question_ref)).toEqual(['q-x'])
    expect(all[0].stake).toBe(null); expect(all[0].is_correct).toBe(null); expect(MAX_PLAYER_STAKE).toBe(100)
    // ведущий (с PIN) те же служебные строки пишет
    await api('answers', { method: 'POST', body: JSON.stringify([rows[0]]) }); expect((await api('answers')).body.some(a => a.question_ref === 'q-adjust-0' && a.stake === 999)).toBe(true)
  })
  it('штраф за ставки (10.85): игрок не пишет маркер/отмену; ответ без ключа stake не затирает ставку', async () => {
    await api('arm', { method: 'POST' })
    const mk = ref => ({ team_id: 't1', game_id: 'g', question_ref: ref, round_number: 0, answer_text: 'waive', stake: 0 })
    await guest('answers', { method: 'POST', body: JSON.stringify([mk('q-adjust-stk-0'), mk('q-adjust-stkoff-0')]) })
    expect((await api('answers')).body).toEqual([])                                  // служебные ключи — только ведущему
    await api('answers', { method: 'POST', body: JSON.stringify([mk('q-adjust-stk-0')]) })
    expect((await api('answers')).body.map(a => a.question_ref)).toEqual(['q-adjust-stk-0'])
    const row = { team_id: 't1', game_id: 'g', question_ref: 'q-q1', round_number: 0 }
    await guest('answers', { method: 'POST', body: JSON.stringify([{ ...row, answer_text: 'a', stake: 3 }]) })
    await guest('answers', { method: 'POST', body: JSON.stringify([{ ...row, answer_text: 'b' }]) })   // другой телефон команды: ключа stake нет
    expect((await api('answers')).body.find(a => a.question_ref === 'q-q1')).toMatchObject({ answer_text: 'b', stake: 3 })
  })
  it('пакет: ведущему целиком, игроку — без ответов (кроме слова кроссворда и фразы «Скрэмбла»)', async () => {
    await api('arm', { method: 'POST' })
    const pack = { id: 'p1', rounds: [{ id: 'r1', questions: [
      { id: 'q1', answer: { mode: 'free_text', correct: 'ОТВЕТ', display: 'ОТВЕТ' }, media: { question: ['a.png'], answer: ['b.png'] }, answer_note: 'секрет' },
      { id: 'q2', answer: { mode: 'choice', choices: [{ key: 'А', text: 'x' }], correct_choice: 'А', display: 'x' } },
      { id: 'q3', answer: { mode: 'crossword_word', word: 'СЛОВО' } }] }] }
    await api('pack/p1', { method: 'POST', body: JSON.stringify(pack) })
    const host = (await api('pack/p1')).body, g = (await guest('pack/p1')).body
    expect(host.rounds[0].questions[0].answer.correct).toBe('ОТВЕТ')
    const q = g.rounds[0].questions
    expect(q[0].answer.correct).toBeUndefined(); expect(q[0].answer.display).toBeUndefined(); expect(q[0].media.answer).toBeUndefined(); expect(q[0].answer_note).toBe(null); expect(q[0].media.question).toEqual(['a.png'])
    expect(q[1].answer.correct_choice).toBeUndefined(); expect(q[1].answer.choices).toHaveLength(1); expect(q[2].answer.word).toBe('СЛОВО')
    expect(JSON.stringify(g)).not.toContain('ОТВЕТ"')
  })
  it('утилиты: safeDecode не бросает, sanitizePack не трогает исходник', () => {
    expect(safeDecode('%')).toBe(null); expect(safeDecode('%D0%B0')).toBe('а')
    const p = { rounds: [{ questions: [{ answer: { correct: 'x' } }] }] }; sanitizePack(p); expect(p.rounds[0].questions[0].answer.correct).toBe('x')
  })
})

describe('восстановление локальной игры', () => {
  const file = (name = 'state.json') => path.join(dataDir, name)
  const open = (recover = false) => createServer({ dataDir, appDir, pin: TEST_PIN, recover })
  const backup = () => file('state.backup.json')

  it.each(['', '{', '{}', 'null', '{"teams":[]}'])('не затирает непригодный файл %j при запуске', raw => {
    fs.writeFileSync(file(), raw)
    expect(() => open()).toThrow('Игра не сброшена')
    expect(() => open(true)).toThrow('Восстановление остановлено')
    expect(fs.readFileSync(file(), 'utf8')).toBe(raw)
  })

  it('ошибка чтения не означает первый запуск', () => {
    fs.mkdirSync(file())
    expect(() => open()).toThrow()
    expect(fs.statSync(file()).isDirectory()).toBe(true)
  })

  it('восстанавливает пакет, сессию, команду, ответ и блиц без смены ревизии', async () => {
    await api('arm', { method: 'POST' })
    const post = (url, body, method = 'POST') => api(url, { method, body: JSON.stringify(body) })
    await post('pack/p', { id: 'p', rounds: [{ id: 'r', questions: [] }] })
    await post('session', { phase: 'question', game_id: 'g', pack_id: 'p' }, 'PATCH')
    const { body: team } = await post('teams', { name: 'Ёлки' })
    await post('answers', [{ team_id: team.id, game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'Свет' }])
    await post('blitz', { step: 7 }, 'PUT')
    const saved = fs.readFileSync(file())
    const before = JSON.parse(saved)
    expect(before.rev).toBe(6)
    expect(before.answers[0].answer_text).toBe('Свет')
    expect(before.packs.p.rounds[0].id).toBe('r')
    expect(before.blitz[0].state.step).toBe(7)
    await new Promise(resolve => server.close(resolve))
    const broken = Buffer.from([255, 0, 1])
    fs.writeFileSync(file(), broken)
    expect(() => open()).toThrow('Игра не сброшена')
    server = open(true).server
    expect(fs.readFileSync(file())).toEqual(saved)
    const bad = fs.readdirSync(dataDir).find(n => n.startsWith('state.json.bad-'))
    expect(fs.readFileSync(file(bad))).toEqual(broken)
    await new Promise(resolve => server.listen(0, resolve))
    baseUrl = `http://127.0.0.1:${server.address().port}`
    expect((await api('health')).body.rev).toBe(before.rev)
    expect((await api('teams')).body[0].id).toBe(team.id)
    expect((await api('session?since=-1')).body.state_rev).toBe(before.session.state_rev)
    await post('disarm', {})
    expect(JSON.parse(fs.readFileSync(backup())).rev).toBe(before.rev + 1)
  })

  it('пропажа основного файла при наличии журнала не открывает пустую игру', async () => {
    await api('arm', { method: 'POST' })
    const bytes = fs.readFileSync(file())
    fs.unlinkSync(file())
    expect(() => open()).toThrow('Игра не сброшена')
    open(true)
    expect(fs.readFileSync(file())).toEqual(bytes)
  })

  it.each(['устаревшая', 'подменённая', 'обрыв журнала', 'чужой журнал', 'старый журнал'])('отказ без перезаписи — %s', async mode => {
    await api('arm', { method: 'POST' })
    const first = fs.readFileSync(backup())
    await api('disarm', { method: 'POST' })
    const state = JSON.parse(fs.readFileSync(file()))
    const log = file(`game-${state.gameId}.jsonl`)
    if (mode === 'устаревшая') fs.writeFileSync(backup(), first)
    if (mode === 'подменённая') fs.writeFileSync(backup(), JSON.stringify({ ...state, armed: true }))
    if (mode === 'обрыв журнала') fs.appendFileSync(log, '{"rev":')
    if (mode === 'чужой журнал') fs.renameSync(log, file('game-other.jsonl'))
    if (mode === 'старый журнал') fs.writeFileSync(log, '{"rev":2,"op":"disarm","payload":{}}\n')
    fs.writeFileSync(file(), 'broken')
    expect(() => open(true)).toThrow('Восстановление остановлено')
    expect(fs.readFileSync(file(), 'utf8')).toBe('broken')
  })
})

describe('пакеты одной локальной сессии', () => {
  const pack = { id: 'demo', name: 'Тест', rounds: [{
    settings: { themes: [{ tracks: [{ audio: 'a', correct: 'секрет', accept: ['секрет'] }], tiles: [{ value: 5, correct: 'секрет' }] }] },
    questions: [{ answer: { mode: 'free_text', correct: 'секрет', accept: ['секрет'] } }],
  }] }
  beforeEach(async () => {
    await api('arm', { method: 'POST' })
    await api('pack/demo', { method: 'POST', body: JSON.stringify(pack) })
  })
  it('список доступен ведущему, без содержимого раундов, архива и банка', async () => {
    for (const status of ['archived', 'bank']) {
      await api('pack/' + status, { method: 'POST', body: JSON.stringify({ id: status, status }) })
    }
    expect((await guest('pack')).status).toBe(403)
    expect((await api('pack')).body).toEqual([{ id: 'demo', name: 'Тест' }])
  })
  it('телефон с сохранённым PIN тоже получает версию игрока', async () => {
    expect((await guest('pack/demo?role=host')).status).toBe(403)
    const result = await api('pack/demo?role=player')
    expect(result.status).toBe(200)
    expect(result.body).toEqual((await guest('pack/demo')).body)
    expect(JSON.stringify(result.body)).not.toContain('секрет')
    expect(result.body.rounds[0].settings.themes[0].tiles).toEqual([{ value: 5 }])
    expect((await api('pack/demo?role=host')).body).toEqual(pack)
  })
})

it('спринт закрывается по серверным часам с учётом времени пульта и текущего запуска', async () => {
  const post = body => ({ method: 'POST', body: JSON.stringify(body) })
  await api('arm', post({}))
  await api('pack/p', post({ id: 'p', rounds: [{ id: 'r', mechanic: 'sprint', timer_seconds: 120 }] }))
  const timer_started_at = new Date(Date.now() - 15000).toISOString()
  const timing = { game: 'g', rounds: { r: { timer_seconds: 10 } } }
  const session = { game_id: 'g', pack_id: 'p', phase: 'question', round_number: 0, timer_started_at }
  const patch = remoteTiming => api('session', { ...post({ ...session, melody: { remoteTiming } }), method: 'PATCH' })
  const send = answer_text => guest('answers', post([{ team_id: 'a', round_number: 0, game_id: 'g', question_ref: 'q-one', answer_text }]))
  await patch({ ...timing, hold: { id: 'r', started: timer_started_at, values: { timer_seconds: 120 } } })
  expect((await send('Рим')).status).toBe(200)
  await patch(timing)
  expect((await send('Париж')).status).toBe(410)
  expect((await api('answers')).body.map(a => a.answer_text)).toEqual(['Рим'])
})

describe('общая пауза на локальном сервере', () => {
  const post = data => ({ method: 'POST', body: JSON.stringify(data) })
  const patch = (data, rev) => api('session' + (rev == null ? '' : '?ifStateRev=' + rev), { ...post(data), method: 'PATCH' })
  const state = async () => (await api('session')).body
  const pause = async () => patch({ paused_at: iso(-6000) }, (await state()).state_rev)
  const resume = async () => patch({ paused_at: null }, (await state()).state_rev)
  const send = (question_ref, answer_text, team_id = 'a') => guest('answers', post([{
    game_id: 'g', round_number: 0, team_id, question_ref, answer_text,
  }]))
  const now = 1700000000000
  const iso = delta => new Date(now + delta).toISOString()
  let clock
  beforeEach(async () => {
    await api('arm', post({}))
    await patch({ game_id: 'g', phase: 'question', pack_id: 'p' })
    clock = vi.spyOn(Date, 'now').mockReturnValue(now)
  })
  afterEach(() => clock?.mockRestore())

  it('только ведущий с актуальной ревизией может остановить часы и продолжить игру', async () => {
    const rev = (await state()).state_rev
    const freeze = { paused_at: iso(0) }
    expect((await guest('session?ifStateRev=' + rev, { ...post(freeze), method: 'PATCH' })).status).toBe(403)
    expect((await patch(freeze)).status).toBe(409)
    expect((await pause()).status).toBe(200)
    expect((await state()).paused_at).toBe(iso(0))
    expect((await patch({ paused_at: null }, rev)).status).toBe(412)
    expect((await patch({ phase: 'finale' })).status).toBe(409)
    expect((await pause()).status).toBe(409)
    clock.mockReturnValue(now + 9000)
    expect((await patch({ paused_at: null, pause_ms: 0, melody: { fake: true } }, rev + 1)).status).toBe(200)
    expect(await state()).toMatchObject({ pause_ms: 9000, paused_at: null, state_rev: rev + 2 })
    expect((await state()).melody).toEqual({})
  })

  it('спринт сохраняет время текущего запуска при перезагрузке, после нуля окно закрыто', async () => {
    await api('pack/p', post({ id: 'p', rounds: [{ id: 'r', mechanic: 'sprint', timer_seconds: 5 }] }))
    const hold = { id: 'r', started: iso(-7000).replace('Z', '+00:00'), values: { timer_seconds: 10 } }
    await patch({ timer_started_at: iso(-7000), melody: { remoteTiming: { game: 'g', hold } } })
    await pause()
    await new Promise(resolve => server.close(resolve))
    server = createServer({ dataDir, appDir, pin: TEST_PIN }).server
    await new Promise(resolve => server.listen(0, resolve))
    baseUrl = 'http://127.0.0.1:' + server.address().port
    expect((await state()).paused_at).toBe(iso(0))
    clock.mockReturnValue(now + 60000)
    expect((await send('q-one', 'А')).status).toBe(200)
    await resume()
    expect((await state()).melody.remoteTiming.hold.started).toBe(iso(53000))
    clock.mockReturnValue(now + 62999)
    expect((await send('q-one', 'Б')).status).toBe(200)
    clock.mockReturnValue(now + 63000)
    await pause()
    expect((await send('q-one', 'В')).status).toBe(410)
    clock.mockReturnValue(now + 90000)
    await resume()
    expect((await state()).pause_ms).toBe(87000)
    expect((await send('q-one', 'Г')).status).toBe(410)
    expect((await api('answers')).body.map(a => a.answer_text)).toEqual(['Б'])
  })

  it('правила 0028 сохраняют ход, закрытие ведущим и границу времени мелодии', async () => {
    const melody = { key: '0-1', stage: 'answering', deadline: iso(2000), order: ['a', 'b'], turn: 0 }
    const answer = (text, team) => send('q-mel-0-1', text, team)
    await patch({ melody })
    await pause()
    clock.mockReturnValue(now + 20000)
    await answer('раньше срока')
    await answer('чужая очередь', 'b')
    const rows = (await api('answers')).body
    expect(rows.map(a => a.answer_text)).toEqual(['раньше срока'])
    await resume()
    expect((await state()).melody.deadline).toBe(iso(22000))
    clock.mockReturnValue(now + 22000)
    await pause()
    await answer('слишком поздно')
    clock.mockReturnValue(now + 30000)
    await resume()
    await answer('срок уже истёк')
    await patch({ melody: { ...melody, deadline: iso(60000), answerClosed: true } })
    await pause()
    await answer('закрыто вручную')
    expect((await api('answers')).body).toEqual(rows)
    await resume()
    await patch({ melody: { ...melody, stage: 'passed', turn: 1, deadline: undefined } })
    await pause()
    await answer('полное прослушивание', 'b')
    expect((await api('answers')).body[1].answer_text).toBe('полное прослушивание')
  })

  it('Блиц не тратит время проверки, устаревшие команды не перезаписывают состояние', async () => {
    const route = 'blitz?round=0&game=g'
    const put = (data, url = route) => api(url, { ...post(data), method: 'PUT' })
    const current = { shownAt: now - 900, pausedAt: now - 100, verdict: 'no' }
    await put({ current, __pauseMs: 0 })
    await pause()
    expect((await put({ current: null })).status).toBe(409)
    clock.mockReturnValue(now + 20000)
    await resume()
    expect((await put({ __pauseMs: 0 })).status).toBe(409)
    expect((await put({}, 'blitz?round=0&game=old')).status).toBe(409)
    expect((await put({}, route + '&init=1')).status).toBe(200)
    expect((await api(route)).body).toEqual({ current: {
      shownAt: current.shownAt + 20000, pausedAt: current.pausedAt + 20000, verdict: 'no',
    } })
  })

  it('приём ставок до старта и закрытие после старта сохраняются вместе с ареной', async () => {
    const race = { game: 'g', round: 0, arenaId: 'winter' }
    await patch({ melody: { race: { ...race, stage: 'betting' } } })
    await pause()
    await send('q-race-0', '3')
    await resume()
    const run = { ...race, stage: 'running', seed: 328, D: 42, preparingAt: iso(-4000), startedAt: iso(-2000) }
    await patch({ melody: { race: run } })
    await pause()
    clock.mockReturnValue(now + 8000)
    await send('q-race-0', '5')
    await resume()
    expect((await api('answers')).body.map(a => a.answer_text)).toEqual(['3'])
    expect((await state()).melody.race).toEqual({ ...run, preparingAt: iso(4000), startedAt: iso(6000) })
  })
})

it('сдвигает только текущие игровые часы и конец играющего фрагмента, не трогает историю', () => {
  const iso = t => new Date(t).toISOString()
  const snippet = { attempt: 2, status: 'playing', until: 6000, startSec: 8, listenSec: 3 }
  const game = { game_id: 'g', round_number: 1, state_rev: 1, paused_at: iso(3000), timer_started_at: null }
  const melody = {
    bidOpensAt: iso(2000), rv: { startedAt: iso(1000) },
    duel: { game: 'g', deadline: iso(3000), snippet },
    maze: { round: 1, cur: { nextAt: iso(4000) }, snippet: { ...snippet, status: 'interrupted' } },
    race: { round: 0, startedAt: iso(1000) }, raceDone: { old: { startedAt: iso(200) } },
    spy: { game: 'g', round: 1, start: 2000, deadline: 0, ends: [600] },
    wagers: { 0: { game: 'g', deadline: 50 }, 1: { game: 'g', deadline: 5000 } },
  }
  const next = pausePatch({ ...game, melody }, 13000).melody
  expect(next).toEqual({
    ...melody, rv: { startedAt: iso(11000) },
    duel: { ...melody.duel, deadline: iso(13000), snippet: { ...snippet, until: 16000 } },
    maze: { ...melody.maze, cur: { nextAt: iso(14000) } }, spy: { ...melody.spy, start: 12000 },
    wagers: { 0: melody.wagers[0], 1: { game: 'g', deadline: 15000 } },
  })
  expect(melody.duel.snippet.until).toBe(6000)
  expect(pausePatch({ ...game, melody: { bidOpensAt: iso(5000) } }, 13000).melody.bidOpensAt).toBe(iso(15000))
})
