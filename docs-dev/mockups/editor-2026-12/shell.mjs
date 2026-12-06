import { I, ib, btn, menu, topbar, crumbs, note, pill } from './lib.mjs'

export const savest = (dirty, n = 0) => dirty
  ? `<span class="savest dirty hide-m" data-tip="Правки лежат в черновике страницы, в базу не записаны" ><i></i>не сохранено${n ? ` · ${n}` : ''}</span>`
  : `<span class="savest hide-m"><i></i>всё сохранено</span>`

/** Блок «Настройки раунда»: СВЁРНУТ по умолчанию, стоит НАД списком; в свёрнутом виде — строка-сводка ключевых значений.
 *  Внутри — статичные группы (acc()). Открывается кнопкой «Настройки» тулбара или нажатием на заголовок. */
export const rail = (title, sum, inner) =>
  `<details class="card setbox"><summary><span class="ct">${I('sliders')}${title}</span>${I('chev', 'chev')}<span class="sum">${sum}</span></summary><div class="setgrid">${inner}<section class="grp"><div class="gt"><span class="at">Раунд</span></div><div class="ab"><div class="wide">${btn('Удалить раунд со всеми вопросами', { dng: true, icon: 'trash', tip: 'Необратимо: спросим подтверждение' })}</div></div></section></div></details>`

/** Единый ТУЛБАР: 1440 — строка под шапкой, 360 — липкая панель снизу. Одинаковые кнопки, названия, иконки и порядок на всех экранах.
 *  round: [＋ Вопрос|Тема|…] [Список] [Настройки] [Просмотр];  pack: [＋ Добавить раунд] [Пакет] [Настройки]. */
const TB = {
  add: (t) => ['plus', t, 'add', `Добавить: ${t.toLowerCase()}`],
  list: ['rules', 'Список', 'list', 'Основной вид: список раунда (настройки свёрнуты)'],
  set: ['sliders', 'Настройки', 'settings', 'Настройки раунда: таймер, ответы, музыка, правила, удаление раунда'],
  pv: ['eye', 'Просмотр', 'preview', 'Просмотр экрана зала по стадиям'],
}
const tbBtn = ([ic, label, act, tip], on, go) => `<button type="button" class="tb${on ? ' on' : ''}" data-tip="${tip}" data-act="${act}"${go ? ` data-go="${go}"` : ''} aria-label="${label}">${I(ic)}<span>${label}</span></button>`
export const toolbar = (kind, o = {}) => {
  const items = kind === 'pack'
    ? [tbBtn(['plus', 'Добавить раунд', 'add', 'Добавить раунд в пакет'], false, 'round-add'), tbBtn(['book', 'Пакет', 'pack', 'Информация о пакете и список раундов'], o.active === 'pack', 'pack'), tbBtn(['sliders', 'Настройки', 'settings', 'Настройки пакета: статус, доступ, музыка, заставки, выгрузка, мусор'], o.active === 'settings', 'pack-settings')]
    : [o.noAdd ? '' : tbBtn(TB.add(o.add || 'Вопрос'), false), tbBtn(TB.list, true), tbBtn(TB.set, false), tbBtn(TB.pv, false, 'preview')]
  const h = items.join('')
  return { d: `<nav class="tbar d" aria-label="Панель действий">${h}</nav>`, m: `<nav class="tbar m" aria-label="Панель действий">${h}</nav>` }
}

let TBK = { kind: 'round', add: 'Вопрос' }
/** Каркас экрана: topbar + тулбар (1440 — под шапкой) + контент; блок настроек раунда — первым в контенте; тулбар 360 — липкий снизу. */
export const page = ({ top, rail: r, main, pack, active, tb }) => {
  const k = pack ? { kind: 'pack', active } : { ...TBK, ...(tb || {}) }
  const { d, m } = toolbar(k.kind, k)
  return `${top}${d}<div class="page one"><div class="main">${r || ''}${main}</div></div>${m}`
}

export const lockNote = (kind) => kind === 'lock'
  ? note('lock', 'lock', 'Правки закрыты: пакет чужой, а у тебя права «только свои». Просмотр работает.')
  : note('live', 'play', 'Пакет сейчас в игре — правки видны на проекторе сразу. Лучше дождаться конца игры.')

/** Шапка экрана раунда: название, метка механики (статичная), «Сохранить» (иконка; горит, когда есть правки). Тулбар задаёт роль кнопок ниже. */
export const roundTop = (n, title, mech, { dirty, nDirty, save = true } = {}) => {
  TBK = { kind: 'round', add: /мелоди|Своя/i.test(mech) ? 'Тема' : 'Вопрос', noAdd: /Скачки/i.test(mech) }
  return topbar(crumbs(`Раунд ${n} · ${title}`, `<span class="pill neon" data-tip="Механика раунда (задаётся при создании)">${mech}</span>`, { backTip: 'К пакету' }),
    `${savest(dirty, nDirty)}${save ? ib('save', dirty ? 'Сохранить: есть несохранённые правки' : 'Сохранить (правок нет)', { d: true, r: true, on: !!dirty, cls: 'savebtn' }) : ''}`)
}

export const stat = (t) => `<span class="kv">${t}</span>`
