import { describe, it, expect, beforeEach, vi } from 'vitest'
import { hideFromUrl, readHideFlag, resetHideFlagForTests as load, setHideFlag, HIDE_KEY, HIDE_EVENT, PEEK_MS } from '../hideAnswers'
import { roomUrl } from '../room'
import { blitzAnswerVisible } from '../blitzState'

// jsdom в проекте нет — минимальные подставки window/localStorage
const store = new Map<string, string>()
let denied = false
const ls = {
  getItem: (k: string) => { if (denied) throw new Error('denied'); return store.get(k) ?? null },
  setItem: (k: string, v: string) => { if (denied) throw new Error('denied'); store.set(k, v) },
  removeItem: (k: string) => { if (denied) throw new Error('denied'); store.delete(k) },
  clear: () => store.clear(),
}
const listeners = new Map<string, Set<() => void>>()
const win = {
  location: { href: 'http://x/' },
  addEventListener: (t: string, f: () => void) => { (listeners.get(t) ?? listeners.set(t, new Set()).get(t)!).add(f) },
  removeEventListener: (t: string, f: () => void) => { listeners.get(t)?.delete(f) },
  dispatchEvent: (e: Event) => { listeners.get(e.type)?.forEach(f => f()); return true },
}
vi.stubGlobal('window', win)
vi.stubGlobal('localStorage', ls)
function setHref(hash: string) { win.location.href = 'http://x/' + hash }

describe('hideFromUrl', () => {
  it('разбирает hide=1/0 в hash-URL', () => {
    expect(hideFromUrl('http://x/#/admin?room=abc&hide=1')).toBe(true)
    expect(hideFromUrl('http://x/#/admin?hide=0&room=abc')).toBe(false)
    expect(hideFromUrl('http://x/?hide=1#/admin?room=abc')).toBe(true)
  })
  it('нет параметра или чужое значение — null', () => {
    expect(hideFromUrl('http://x/#/admin?room=abc')).toBeNull()
    expect(hideFromUrl('http://x/#/admin?hide=2')).toBeNull()
    expect(hideFromUrl('http://x/#/admin?overhide=1')).toBeNull()
  })
})

describe('readHideFlag / setHideFlag', () => {
  beforeEach(() => { denied = false; localStorage.clear(); setHref('#/admin?room=r'); load() })

  it('по умолчанию выключен', () => { expect(readHideFlag()).toBe(false) })
  it('?hide=1 включает и запоминает; адрес без параметра остаётся включённым', () => {
    setHref('#/admin?room=r&hide=1'); load()
    expect(readHideFlag()).toBe(true)
    expect(localStorage.getItem(HIDE_KEY)).toBe('1')
    setHref('#/admin?room=r')
    expect(readHideFlag()).toBe(true)
  })
  it('открыли с hide=1, нажали глаз — выключено и остаётся выключенным, пока адрес не менялся (10.115)', () => {
    setHref('#/admin?room=r&hide=1'); load()
    expect(readHideFlag()).toBe(true)
    setHideFlag(false)
    expect(readHideFlag()).toBe(false)
    setHideFlag(true)
    expect(readHideFlag()).toBe(true)
  })
  it('открыли с hide=0, нажали глаз — включено', () => {
    setHref('#/admin?room=r&hide=0'); load()
    expect(readHideFlag()).toBe(false)
    setHideFlag(true)
    expect(readHideFlag()).toBe(true)
  })
  it('?hide=0 выключает', () => {
    localStorage.setItem(HIDE_KEY, '1')
    setHref('#/admin?room=r&hide=0'); load()
    expect(readHideFlag()).toBe(false)
    setHref('#/admin?room=r')
    expect(readHideFlag()).toBe(false)
  })
  it('setHideFlag пишет и шлёт событие', () => {
    const h = vi.fn(); window.addEventListener(HIDE_EVENT, h)
    setHideFlag(true)
    expect(readHideFlag()).toBe(true)
    setHideFlag(false)
    expect(readHideFlag()).toBe(false)
    expect(h).toHaveBeenCalledTimes(2)
    window.removeEventListener(HIDE_EVENT, h)
  })
  it('без localStorage работает только URL', () => {
    denied = true
    setHref('#/admin?room=r&hide=1'); load()
    expect(readHideFlag()).toBe(true)
    setHideFlag(false)
    expect(readHideFlag()).toBe(false)
    expect(() => setHideFlag(true)).not.toThrow()
    denied = false
  })
  it('подглядывание — 1,5 с', () => { expect(PEEK_MS).toBe(1500) })
})

describe('roomUrl переносит текущее значение флага', () => {
  beforeEach(() => { denied = false; localStorage.clear(); load() })
  it('включён — hide=1; выключен — без параметра', () => {
    setHref('#/admin?room=a&hide=1'); load()
    expect(roomUrl('/admin', 'b')).toBe('#/admin?room=b&hide=1')
    setHref('#/admin?room=a&hide=0'); load()
    expect(roomUrl('/admin', 'b')).toBe('#/admin?room=b')
    setHref('#/admin?room=a'); load()
    expect(roomUrl('/admin', 'b')).toBe('#/admin?room=b')
  })
  it('после нажатия глаза переносится новое значение, а не то, что в адресе', () => {
    setHref('#/admin?room=a&hide=1'); load()
    setHideFlag(false)
    expect(roomUrl('/admin', 'b')).toBe('#/admin?room=b')
  })
  it('dev=1 по-прежнему переносится', () => {
    setHref('#/admin?room=a&dev=1&hide=1'); load()
    expect(roomUrl('/admin', 'b')).toBe('#/admin?room=b&dev=1&hide=1')
  })
})

describe('blitzAnswerVisible', () => {
  it('нет хода — нет', () => { expect(blitzAnswerVisible(null)).toBe(false); expect(blitzAnswerVisible(undefined)).toBe(false) })
  it('без вердикта — скрыт', () => { expect(blitzAnswerVisible({ attempts: 0 })).toBe(false) })
  it('верно — виден', () => { expect(blitzAnswerVisible({ verdict: 'ok', attempts: 0 })).toBe(true) })
  it('неверно, попытки есть — скрыт', () => {
    expect(blitzAnswerVisible({ verdict: 'no', attempts: 0 })).toBe(false)
    expect(blitzAnswerVisible({ verdict: 'no', attempts: 1 })).toBe(false)
  })
  it('неверно, третья попытка — виден', () => { expect(blitzAnswerVisible({ verdict: 'no', attempts: 2 })).toBe(true) })
})
