import { I, ib, btn, menu, topbar, crumbs, note, pill } from './lib.mjs'

export const savest = (dirty, n = 0) => dirty
  ? `<span class="savest dirty hide-m" data-tip="Правки лежат в черновике страницы, в базу не записаны" ><i></i>не сохранено${n ? ` · ${n}` : ''}</span>`
  : `<span class="savest hide-m"><i></i>всё сохранено</span>`

/** Блок «Настройки раунда»: СВЁРНУТ по умолчанию, стоит НАД списком; в свёрнутом виде — строка-сводка ключевых значений.
 *  Внутри — статичные группы (acc()). Открывается кнопкой «Настройки» тулбара или нажатием на заголовок. */
export const rail = (title, sum, inner) =>
  `<details class="card setbox"><summary><span class="ct">${I('sliders')}${title}</span>${I('chev', 'chev')}<span class="sum">${sum}</span></summary><div class="setgrid">${inner}<section class="grp"><div class="gt"><span class="at">Раунд</span></div><div class="ab"><div class="wide">${btn('Удалить раунд со всеми вопросами', { dng: true, icon: 'trash', tip: 'Необратимо: спросим подтверждение' })}</div></div></section></div></details>`

/** Единый ТУЛБАР: 1440 — строка под шапкой, 360 — липкая панель снизу. Одинаковые кнопки, названия, иконки и порядок на всех экранах.
 *  round: [＋ Вопрос|Тема|…] [Вопросы] [Правила] [Настройки] [Просмотр];  pack: [＋ Добавить раунд] [Пакет] [Настройки]. */
const TB = {
  add: (t) => ['plus', t, 'add', `Добавить: ${t.toLowerCase()}`],
  list: ['rules', 'Вопросы', 'list', 'Основной вид: вопросы раунда списком (настройки свёрнуты)'],
  rules: ['scroll', 'Правила', 'rules', 'Правила раунда: строки, генерация, озвучка и музыка правил'],
  set: ['sliders', 'Настройки', 'settings', 'Настройки раунда: таймер, ответы, музыка, удаление раунда'],
  pv: ['eye', 'Просмотр', 'preview', 'Просмотр экрана зала по стадиям'],
}
const tbBtn = ([ic, label, act, tip], on, go, io) => `<button type="button" class="tb${on ? ' on' : ''}${io ? ' io' : ''}" data-tip="${tip}" data-act="${act}"${go ? ` data-go="${go}"` : ''} aria-label="${label}">${I(ic)}<span>${label}</span></button>`
const mi = (ic, t, go) => `<button type="button" class="mi"${go ? ` data-go="${go}"` : ''}>${I(ic)}<span>${t}</span></button>`
export const toolbar = (kind, o = {}) => {
  const pk = kind === 'pack'
  const add = pk ? ['plus', 'Добавить раунд', 'add', 'Добавить раунд в пакет'] : TB.add(o.add || 'Вопрос')
  const set = pk ? ['sliders', 'Настройки', 'settings', 'Настройки пакета: статус, доступ, музыка, заставки, выгрузка, мусор'] : TB.set
  const mid = pk ? ['book', 'Пакет', 'pack', 'Информация о пакете и список раундов'] : TB.list
  const goAdd = pk ? 'round-add' : '', goMid = pk ? 'pack' : '', goSet = pk ? 'pack-settings' : ''
  const onMid = pk ? o.active === 'pack' : o.active !== 'rules', onSet = pk ? o.active === 'settings' : false
  const d = [o.noAdd ? '' : tbBtn(add, false, goAdd), tbBtn(mid, onMid, goMid), pk ? '' : tbBtn(TB.rules, o.active === 'rules', ''), tbBtn(set, onSet, goSet), pk ? '' : tbBtn(TB.pv, false, 'preview')].join('')
  // 360: подпись всегда в одну строку рядом с иконкой; «Добавить раунд» → «Раунд» (плюс говорит остальное), «Просмотр» — иконка-глаз в шапке
  const addM = pk ? ['plus', 'Раунд', 'add', 'Добавить раунд в пакет'] : add
  const more = ''
  // 360: у раунда вкладки — только иконки (тултип + aria-label), подпись видна у активной, если влезает
  const m = pk ? [o.noAdd ? '' : tbBtn(addM, false, goAdd), tbBtn(mid, onMid, goMid), tbBtn(set, onSet, goSet), more].join('') : [o.noAdd ? '' : tbBtn(addM, false, goAdd, true), tbBtn(mid, onMid, goMid, true), tbBtn(TB.rules, o.active === 'rules', '', true), tbBtn(set, onSet, goSet, true)].join('')
  return { d: `<nav class="tbar d" aria-label="Панель действий">${d}</nav>`, m: `<nav class="tbar m" aria-label="Панель действий">${m}</nav>` }
}

let TBK = { kind: 'round', add: 'Вопрос' }
/** Каркас экрана: topbar + тулбар (1440 — под шапкой) + контент; блок настроек раунда — первым в контенте; тулбар 360 — липкий снизу. */
export const page = ({ top, rail: r, main, pack, active, tb, notb }) => {
  if (notb) return `${top}<div class="page one"><div class="main">${r || ''}${main}</div></div>`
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
    `${savest(dirty, nDirty)}${ib('eye', 'Просмотр экрана зала по стадиям', { d: true, r: true, cls: 'hide-d' }).replace('<button', '<button data-go="preview"')}${save ? ib('save', dirty ? 'Сохранить: есть несохранённые правки' : 'Сохранить (правок нет)', { d: true, r: true, on: !!dirty, cls: 'savebtn' }) : ''}`)
}

export const stat = (t) => `<span class="kv">${t}</span>`
