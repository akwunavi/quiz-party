import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPortable } from '../../../scripts/tv-pilot/pack/portable.mjs'
import assets from '../../../scripts/tv-pilot/pack/decor.json'
import type { LoadedPack } from '../packLoader'
import { exportPackJson } from '../editorApi'
import { tvCatalog } from '../tvCatalog'
import { prepareTvEdition, rememberRevision, suggestedRevision } from '../tvPublication'

const { session, load } = vi.hoisted(() => ({ session: vi.fn(), load: vi.fn() }))
vi.mock('../supabase', () => ({ supabase: { auth: { getSession: session } } }))
vi.mock('../packLoader', () => ({ loadPack: load }))

const owner = 'owner'
const origin = 'https://quiz.example'
const api = origin + '/tv/v1/'
const ticket = 'c'.repeat(64)
const remote = { id: 'quiz', revision: 1, title: 'Игра', bytes: 42 }
const result = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status })
const fetcher = vi.fn<(url: string, init: RequestInit) => Promise<Response>>()
const signal = () => new AbortController().signal
const client = () => tvCatalog(owner, signal())

function fixture() {
  return {
    id: 'quiz', name: 'Игра', status: 'ready', theme: 'classic',
    settings: { play_mode: 'phones' },
    rounds: [{
      id: 'one', title_lines: ['Вопросы', 'зала'], mechanic: 'standard', rules: ['Играем'],
      timer_seconds: 30, rules_audio: 'pack-quiz/audio.mp3', answers_reveal: 'after_question',
      meta_line_override: 'Зал', settings: {}, questions: [
        { id: 'q1', position: 0, question_text: 'Город?', is_final_question: true, hidden: false,
          answer: { mode: 'free_text', correct: 'Москва', display: 'Москва' },
          media: { voice: 'pack-quiz/audio.mp3', question: ['pack-quiz/зал.webp'] },
          service: { note: 'INTERNAL', layout: { question: { imgs: ['pack-quiz/зал.webp'] } } } },
        { id: 'q2', hidden: true, question_text: 'ЗАКРЫТЫЙ', media: { question: ['missing.png'] } },
      ],
    }],
  } as unknown as LoadedPack
}

async function edition() {
  return createPortable(assets).compile(fixture(), {
    revision: 2, media: async name => new Blob([name]),
  })
}

beforeEach(() => {
  vi.stubEnv('VITE_SUPABASE_URL', origin + '/')
  vi.stubGlobal('fetch', fetcher.mockReset())
  vi.stubGlobal('window', { location: { origin: 'https://editor.example' } })
  session.mockReset().mockResolvedValue({ data: { session: { user: { id: owner }, access_token: 'fixture' } } })
  load.mockReset().mockResolvedValue(fixture())
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('Экспорт полного пакета для ТВ', () => {
  it('резервный JSON и рабочий редактор дают одинаковые файлы, без скрытых вопросов и заметок', async () => {
    const source = fixture()
    const backup = JSON.parse(exportPackJson(source))
    const local = await createPortable(assets).compile(backup, {
      revision: 2, media: async name => new Blob([name]),
    })
    expect(local.warnings).toEqual([])
    expect(JSON.stringify(local.manifest)).not.toMatch(/INTERNAL|ЗАКРЫТЫЙ|missing/)
    expect(local.manifest.files).toHaveLength(2)
    expect(local.manifest.game.rounds[0]).toMatchObject({
      answers_reveal: 'after_question', title_lines: ['Вопросы', 'зала'], meta_line_override: 'Зал',
      questions: [{ id: 'q1', is_final_question: true }],
    })
    fetcher.mockImplementation(async url => new Response(decodeURIComponent(url.split('/quiz-media/')[1]), {
      headers: { 'Content-Type': 'application/octet-stream' },
    }))
    const web = await prepareTvEdition(source, 2, false, signal(), vi.fn())
    expect(new Uint8Array(await web.file.arrayBuffer())).toEqual(new Uint8Array(await local.file.arrayBuffer()))
    expect(fetcher).toHaveBeenCalledTimes(2)
    for (const [url, init] of fetcher.mock.calls) {
      expect(url.startsWith(origin + '/storage/v1/object/public/quiz-media/pack-quiz/')).toBe(true)
      expect(init).toMatchObject({ credentials: 'omit', redirect: 'error' })
      expect(init.headers).toBeUndefined()
    }
    expect(load).toHaveBeenCalledWith('quiz', true, true)
    expect(source).toEqual(fixture())
  })

  it('не заменяет отсутствующие файлы HTML-страницей и не берёт устаревшие вопросы', async () => {
    fetcher.mockResolvedValue(new Response('<html>', { headers: { 'Content-Type': 'text/html' } }))
    await expect(prepareTvEdition(fixture(), 2, false, signal(), vi.fn())).rejects.toThrow('файл')
    load.mockResolvedValue({ ...fixture(), name: 'Уже другой пакет' })
    await expect(prepareTvEdition(fixture(), 2, false, signal(), vi.fn())).rejects.toThrow('изменился')
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('не отправляет медиа из бумажного пакета, банка или незнакомой темы', async () => {
    for (const change of [{ settings: { play_mode: 'paper' } }, { status: 'bank' }, { theme: 'potter' }]) {
      const pack = Object.assign(fixture(), change)
      load.mockResolvedValue(pack)
      await expect(prepareTvEdition(pack, 2, false, signal(), vi.fn())).rejects.toThrow()
    }
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('берёт больший из номеров сохранения и публикации, учитывая владельца', () => {
    const saved = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => saved.get(key),
      setItem: (key: string, value: string) => saved.set(key, value),
    })
    rememberRevision(owner, 'quiz', 6)
    rememberRevision(owner, 'quiz', 4)
    expect(suggestedRevision(owner, 'quiz', 1)).toBe(7)
    expect(suggestedRevision(owner, 'quiz', 9)).toBe(10)
    expect(suggestedRevision('other', 'quiz', 0)).toBe(1)
  })
})

describe('Владелец каталога ТВ', () => {
  it('загружает один недостающий файл и перед фиксацией сверяет пакет', async () => {
    const edit = await edition()
    const { hash, bytes } = edit.manifest.files[1]
    fetcher.mockResolvedValueOnce(result({ items: [remote, { ...remote, id: 'other', revision: 7 }] }))
      .mockResolvedValueOnce(result({ ticket, missing: [hash], download: bytes }))
      .mockResolvedValueOnce(result({ ok: true }))
      .mockResolvedValueOnce(result({ id: 'quiz', revision: 2 }))
    const confirm = vi.fn(() => true)
    const verify = vi.fn(async () => { expect(fetcher).toHaveBeenCalledTimes(3) })
    expect(await client().publish(edit, 1, confirm, vi.fn(), verify)).toBe(true)
    expect(confirm).toHaveBeenCalledWith(1, bytes)
    expect(verify).toHaveBeenCalledTimes(1)
    expect(fetcher.mock.calls.map(([url]) => url)).toEqual(
      ['catalog', 'plan', 'files/' + hash, 'commit'].map(key => api + key))
    for (const [, init] of fetcher.mock.calls) {
      expect(init).toMatchObject({ redirect: 'error', credentials: 'omit', headers: { Authorization: 'Bearer fixture' } })
    }
    expect(fetcher.mock.calls[2][1]).toMatchObject({ method: 'PUT', headers: { 'X-Plan': ticket } })
    expect(fetcher.mock.calls[2][1].body).toBe(edit.blobs.get(hash))
    expect(fetcher.mock.calls[3][1].body).toBe(JSON.stringify({ ticket }))
  })

  it('при конкурирующей публикации, ошибке загрузки или подмене файла не фиксирует редакцию', async () => {
    const edit = await edition()
    const { hash, bytes } = edit.manifest.files[0]
    const publish = () => client().publish(edit, 1, () => true, vi.fn(), async () => {})
    fetcher.mockResolvedValueOnce(result({ items: [{ ...remote, revision: 2 }] }))
    await expect(publish()).rejects.toThrow('изменилась')
    for (const missing of [[hash, hash], ['../bad'], ['0'.repeat(64)], [hash]]) {
      fetcher.mockResolvedValueOnce(result({ items: [remote] }))
        .mockResolvedValueOnce(result({ ticket, missing, download: bytes }))
      if (missing.length === 1 && missing[0] === hash) fetcher.mockResolvedValueOnce(result({ error: 'failure' }, 500))
      await expect(publish()).rejects.toThrow()
    }
    expect(fetcher.mock.calls.map(([url]) => url).filter(u => u.includes('/files/'))).toEqual([api + 'files/' + hash])
    expect(fetcher.mock.calls.map(([url]) => url)).not.toContain(api + 'commit')
  })

  it('отмена, правка в процессе и отсутствие прав не завершают публикацию', async () => {
    const edit = await edition()
    const confirm = vi.fn(() => false)
    const verify = vi.fn(async () => { throw new Error('изменился') })
    for (const ok of [false, true]) {
      fetcher.mockResolvedValueOnce(result({ items: [remote] })).mockResolvedValueOnce(result({ ticket, missing: [], download: 0 }))
      const publish = client().publish(edit, 1, confirm.mockReturnValue(ok), vi.fn(), verify)
      if (ok) await expect(publish).rejects.toThrow('изменился')
      else expect(await publish).toBe(false)
    }
    session.mockResolvedValueOnce({ data: { session: null } })
    await expect(client().latest('quiz')).rejects.toThrow('владелец')
    vi.stubEnv('VITE_SUPABASE_URL', 'http://public.example')
    await expect(client().latest('quiz')).rejects.toThrow('недоступен')
    expect(fetcher).toHaveBeenCalledTimes(4)
    expect(verify).toHaveBeenCalledTimes(1)
  })

  it('откатывает копией без перезаписи, привязывает и отключает устройство, читает архив', async () => {
    const device = { id: 'tv', linked: 100, expires: 200 }
    fetcher.mockResolvedValueOnce(result({ items: [remote, { ...remote, revision: 2 }] }))
      .mockResolvedValueOnce(result({ items: [{ ...remote, revision: 2 }] }))
      .mockResolvedValueOnce(result({ id: 'quiz', revision: 3 }))
      .mockResolvedValueOnce(result({ ok: true }))
      .mockResolvedValueOnce(result({ items: [device] }))
      .mockResolvedValueOnce(result({ ok: true }))
      .mockResolvedValueOnce(result({ items: [], more: false }))
      .mockResolvedValueOnce(result({ error: 'missing' }, 404))
    const tv = client()
    expect((await tv.history('quiz')).map(v => v.revision)).toEqual([2, 1])
    expect(await tv.rollback('quiz', 1, 2)).toBe(3)
    expect(fetcher.mock.calls[2][1].body).toBe(JSON.stringify({ id: 'quiz', revision: 1, current: 2 }))
    await expect(tv.activate('IO123456')).rejects.toThrow('8 символов')
    await tv.activate('ABCD2345')
    expect(await tv.devices()).toEqual([device])
    await tv.revoke(device.id)
    expect(await tv.archive(4)).toEqual({ items: [], more: false })
    expect(fetcher.mock.calls[6][0]).toBe(api + 'results?offset=4')
    await expect(tv.devices()).rejects.toThrow('.qptv')
  })
})
