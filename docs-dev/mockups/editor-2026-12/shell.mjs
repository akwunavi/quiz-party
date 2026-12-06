import { I, ib, menu, topbar, crumbs, bar, note, pill } from './lib.mjs'

export const savest = (dirty, n = 0) => dirty
  ? `<span class="savest dirty hide-m" data-tip="Правки лежат в черновике страницы, в базу не записаны" ><i></i>не сохранено${n ? ` · ${n}` : ''}</span>`
  : `<span class="savest hide-m"><i></i>всё сохранено</span>`

/** Колонка настроек: десктоп — справа, телефон — под основным содержимым. Группы раскрыты; свёрнуты только редкие. */
export const rail = (title, sum, inner) =>
  `<aside class="rail"><div class="card railbox"><div class="ch"><h4>${title}</h4><span class="meta">${sum}</span></div>${inner}</div></aside>`

/** Каркас экрана: topbar + .page (рельса справа) + нижняя панель телефона. */
export const page = ({ top, rail: r, main, phoneBar, cls = '' }) =>
  `${top}<div class="page ${cls}">${r || ''}<div class="main">${main}</div></div>${phoneBar ? bar(phoneBar) : ''}`

export const lockNote = (kind) => kind === 'lock'
  ? note('lock', 'lock', 'Правки закрыты: пакет чужой, а у тебя права «только свои». Просмотр и предпросмотр работают.')
  : note('live', 'play', 'Пакет сейчас в игре — правки видны на проекторе сразу. Лучше дождаться конца игры.')

export const roundTop = (n, title, mech, { dirty, nDirty, eye = false, extra = '' } = {}) =>
  topbar(crumbs(`Раунд ${n} · ${title}`, `<span class="pill neon" data-tip="Механика раунда (задаётся при создании)">${mech}</span>`, { backTip: 'К пакету' }),
    `${savest(dirty, nDirty)}${eye ? ib('eye', 'Предпросмотр экрана раунда', { d: true }) : ''}${extra}`)

export const stat = (t) => `<span class="kv">${t}</span>`
