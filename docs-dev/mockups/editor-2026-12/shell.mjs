import { I, ib, menu, topbar, crumbs, bar, note, pill } from './lib.mjs'

export const savest = (dirty, n = 0) => dirty
  ? `<span class="savest dirty hide-m" data-tip="Правки лежат в черновике страницы, в базу не записаны" ><i></i>не сохранено${n ? ` · ${n}` : ''}</span>`
  : `<span class="savest hide-m"><i></i>всё сохранено</span>`

/** Сворачиваемая «рельса» настроек: десктоп — правая колонка, телефон — сворачиваемая шапка со сводкой значений. */
export const rail = (title, sum, inner, o = {}) =>
  `<aside class="rail"><details class="railwrap card"${o.closedM ? ' data-m="closed"' : ''} open><summary><span class="ct">${title}</span><span class="sum">${sum}</span>${I('chev', 'chev')}</summary>${inner}</details></aside>`

/** Каркас экрана: topbar + .page (рельса справа) + нижняя панель телефона. */
export const page = ({ top, rail: r, main, phoneBar, cls = '' }) =>
  `${top}<div class="page ${cls}">${r || ''}<div class="main">${main}</div></div>${phoneBar ? bar(phoneBar) : ''}`

export const lockNote = (kind) => kind === 'lock'
  ? note('lock', 'lock', 'Правки закрыты: пакет чужой, а у тебя права «только свои». Просмотр и предпросмотр работают.')
  : note('live', 'play', 'Пакет сейчас в игре — правки видны на проекторе сразу. Лучше дождаться конца игры.')

export const roundTop = (n, title, mech, { dirty, nDirty, eye = false, extra = '' } = {}) =>
  topbar(crumbs(`Раунд ${n} · ${title}`, mech, { backTip: 'К пакету' }),
    `${savest(dirty, nDirty)}${eye ? ib('eye', 'Предпросмотр экрана раунда', { d: true }) : ''}${extra}`)

export const stat = (t) => `<span class="kv">${t}</span>`
