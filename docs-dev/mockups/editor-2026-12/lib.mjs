// Помощники разметки макетов. Только строки HTML — никакой логики приложения.
let uid = 0
export const id = (p = 'f') => `${p}${++uid}`

// ── иконки: один спрайт, stroke=currentColor, цвет задаёт кнопка ──
const S = {
  grip: '<circle cx="9" cy="6" r="1.5" class="f"/><circle cx="15" cy="6" r="1.5" class="f"/><circle cx="9" cy="12" r="1.5" class="f"/><circle cx="15" cy="12" r="1.5" class="f"/><circle cx="9" cy="18" r="1.5" class="f"/><circle cx="15" cy="18" r="1.5" class="f"/>',
  up: '<path d="m18 15-6-6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', chev: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>', more: '<circle cx="5" cy="12" r="1.7" class="f"/><circle cx="12" cy="12" r="1.7" class="f"/><circle cx="19" cy="12" r="1.7" class="f"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>', download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><path d="M4 4l16 16"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5L5 20"/>',
  video: '<rect x="3" y="6" width="14" height="12" rx="2"/><path d="m17 10 4-2v8l-4-2"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.2l-5.5 3 1-6.2L3 9.6l6.2-.9z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 1.8M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  save: '<path d="M5 3h11l4 4v14H5zM8 3v6h8V3M8 21v-7h8v7"/>',
  check: '<path d="m5 12 5 5 9-10"/>', warn: '<path d="M12 3 22 21H2zM12 10v5M12 18h.01"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  sliders: '<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  wand: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  archive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v12h14V8M10 12h4"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  bank: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  play: '<path d="M7 4l13 8-13 8z" class="f"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  rules: '<path d="M4 6h16M4 12h16M4 18h10"/>', scroll: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6"/>', grid: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
  logout: '<path d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9"/>', shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>', reverse: '<path d="M3 12h13M11 6l-6 6 6 6M21 6v12"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6"/>',
  slides: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  broom: '<path d="M19 3 11 11M9 9l6 6-4 6H3l2-5zM6 17l1 1"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 7M18 14a7 7 0 0 1 4 7"/>',
  dog: '<path d="M4 14c0-4 3-7 8-7s8 3 8 7v3H4zM7 7 5 3M17 7l2-4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/>',
  tile: '<rect x="4" y="4" width="16" height="16" rx="3"/>', hash: '<path d="M5 9h14M5 15h14M10 3 8 21M16 3l-2 18"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  align: '<path d="M4 4v16M8 7h12M8 12h8M8 17h10"/>', book: '<path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4zM4 16a4 4 0 0 1 4-4h10"/>',
  doc: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
  moveth: '<path d="M4 7h10M4 12h6M4 17h10M17 8l3 4-3 4"/>',
}
export const symbols = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${
  Object.entries(S).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')
}</defs></svg>`
export const I = (n, c = '') => `<svg class="ic ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`

// ── кнопки и тултипы: у каждой иконки есть и aria-label, и видимая подсказка ──
export const ib = (icon, tip, o = {}) =>
  `<button type="button" class="ib${o.sm ? ' sm' : ''}${o.danger ? ' danger' : ''}${o.on ? ' on' : ''}${o.flat ? ' flat' : ''}${o.cls ? ' ' + o.cls : ''}${o.d ? ' tip-d' : ''}${o.r ? ' tip-r' : ''}" data-tip="${tip}" aria-label="${tip}"${o.off ? ' disabled' : ''}>${I(icon)}</button>`
export const btn = (text, o = {}) =>
  `<button type="button" class="btn${o.pri ? ' pri' : ''}${o.ghost ? ' ghost' : ''}${o.dng ? ' dng' : ''}${o.cls ? ' ' + o.cls : ''}"${o.tip ? ` data-tip="${o.tip}"` : ''}${o.off ? ' disabled' : ''}>${o.icon ? I(o.icon) : ''}${text ? `<span>${text}</span>` : ''}</button>`
export const help = (text, title = '') =>
  `<details class="help"><summary class="ib xs" data-tip="Подсказка" aria-label="Подсказка">${I('help')}</summary><div class="pop">${title ? `<b>${title}</b>` : ''}${text}</div></details>`
export const menu = (items, o = {}) => {
  const label = o.label || 'Действия'
  const body = items.map(it => it === '-' ? '<div class="mi-sep"></div>'
    : it.h ? `<div class="mi-h">${it.h}</div>`
    : it.note ? `<div class="mi-note">${it.note}</div>`
    : `<button type="button" class="mi${it.danger ? ' danger' : ''}">${it.icon ? I(it.icon) : ''}<span>${it.t}</span>${it.k ? `<small>${it.k}</small>` : ''}</button>`).join('')
  const sum = o.summary || `<summary class="ib${o.sm ? ' sm' : ''}${o.d ? ' tip-d' : ''}${o.r ? ' tip-r' : ''}" data-tip="${label}" aria-label="${label}">${I(o.icon || 'more')}</summary>`
  return `<details class="menu${o.cls ? ' ' + o.cls : ''}"${o.open ? ' open' : ''}>${sum}<div class="menu-pop${o.l ? ' l' : ''}">${body}</div></details>`
}

// ── поля ──
export const fld = (label, ctl, o = {}) => {
  const i = id()
  return `<div class="fld${o.cls ? ' ' + o.cls : ''}"><div class="l"><label for="${i}">${label}</label>${o.unit ? `<i class="u">${o.unit}</i>` : ''}${o.help ? help(o.help, o.helpTitle) : ''}</div>${ctl.replaceAll('{{id}}', i)}</div>`
}
export const ta = (v, ph = '', label = '', cls = 'ans') => `<textarea class="${cls}" rows="1" placeholder="${ph}" aria-label="${label || ph}">${v}</textarea>`
export const num = (v, o = {}) => `<span class="numw"><input id="{{id}}" class="num" type="text" inputmode="numeric" value="${v}"${o.off ? ' disabled' : ''}>${o.unit ? `<i>${o.unit}</i>` : ''}</span>`
export const stepper = (v, tipMinus = 'Меньше', tipPlus = 'Больше') => `<span class="step"><button type="button" aria-label="${tipMinus}">−</button><input id="{{id}}" type="text" inputmode="numeric" value="${v}"><button type="button" aria-label="${tipPlus}">+</button></span>`
export const sel = (opts, val, o = {}) => `<select id="{{id}}"${o.off ? ' disabled' : ''}${o.vsel ? ` data-vsel="${o.vsel}"` : ''}>${opts.map(x => { const [v, t] = Array.isArray(x) ? x : [x, x]; return `<option value="${v}"${String(v) === String(val) ? ' selected' : ''}>${t}</option>` }).join('')}</select>`
export const text = (v, ph = '', o = {}) => `<input id="{{id}}" type="text" value="${v}" placeholder="${ph}"${o.cls ? ` class="${o.cls}"` : ''}${o.off ? ' disabled' : ''}>`
export const chk = (label, on, o = {}) => `<label class="chk"><input type="checkbox"${on ? ' checked' : ''}${o.off ? ' disabled' : ''}><span>${label}</span>${o.help ? help(o.help, o.helpTitle) : ''}</label>`
export const seg = (items, on, o = {}) => `<span class="seg" role="group"${o.vsw ? ` data-vsw="${o.vsw}"` : ''}>${items.map(([k, t, ic]) => `<button type="button"${o.vsw ? ` data-v="${k}"` : ''} class="${k === on ? 'on' : ''}" aria-pressed="${k === on}">${ic ? I(ic) : ''}${t}</button>`).join('')}</span>`
export const pill = (t, k = '') => `<span class="pill ${k}">${t}</span>`
export const note = (kind, icon, html, x) => `<div class="note ${kind}">${I(icon)}<span>${html}</span>${x ? ib('x', 'Скрыть', { sm: true, flat: true, cls: 'x' }) : ''}</div>`

// ── группа настроек: статичный блок с заголовком (сворачивается весь блок «Настройки», а не группы внутри) ──
export const acc = (title, summary, body, o = {}) =>
  `<section class="grp"><div class="gt">${o.icon ? I(o.icon) : ''}<span class="at">${title}</span></div><div class="ab">${body}</div></section>`

// ── файл-чип: ok / empty / up (загрузка) / err / miss (нет в хранилище) ──
export const fchip = (o = {}) => {
  const kind = o.kind || 'audio'
  const ico = kind === 'image' ? 'image' : kind === 'video' ? 'video' : 'music'
  const st = o.state || 'ok'
  const rm = [
    { icon: 'upload', t: 'Заменить файл', k: 'один шаг' },
    { icon: 'link', t: 'Файл с сайта: имя или ссылка' },
    '-', { icon: 'x', t: 'Убрать из слота', danger: true },
    { note: 'Файл остаётся в хранилище — освободить место: «Мусор» в меню пакета.' },
  ]
  if (st === 'empty') return `<details class="menu"><summary class="fchip empty" data-tip="${o.tip || 'Добавить файл: с компьютера или по имени/ссылке'}" aria-label="Добавить файл">${I('upload')}<span class="fn">${o.label || 'файл'}</span>${I('chev', 'sm x')}</summary><div class="menu-pop l"><button type="button" class="mi">${I('upload')}<span>Загрузить с компьютера</span><small>или перетащить</small></button><button type="button" class="mi">${I('link')}<span>Файл с сайта: имя или ссылка</span></button></div></details>`
  if (st === 'up') return `<span class="fchip up" style="--p:${o.pct || 55}%" role="status" aria-label="Загрузка файла">${I('upload')}<span class="fn">${o.name || 'track.mp3'} · ${o.pct || 55}%</span></span>`
  if (st === 'err') return `<span class="slot"><span class="fchip err" data-tip="${o.err || 'Не удалось загрузить: нет связи. Нажми, чтобы повторить'}">${I('warn')}<span class="fn">ошибка</span></span>${ib('reset', 'Повторить загрузку', { sm: true })}</span>`
  if (st === 'miss') return `<details class="menu"><summary class="fchip miss" data-tip="Файла нет в хранилище — загрузи заново" aria-label="Файла нет в хранилище">${I('warn')}<span class="fn">${o.name || 'lost.mp3'}</span></summary><div class="menu-pop l">${rm.map(it => it === '-' ? '<div class="mi-sep"></div>' : it.note ? `<div class="mi-note">${it.note}</div>` : `<button type="button" class="mi${it.danger ? ' danger' : ''}">${I(it.icon)}<span>${it.t}</span></button>`).join('')}</div></details>`
  if (kind === 'image' && o.thumb) return `<details class="menu"><summary class="fchip thumb" data-tip="${o.name || 'img.jpg'}" aria-label="Картинка ${o.name || ''}"><span class="th" style="--th:${o.thumb}"></span></summary><div class="menu-pop l">${rm.map(it => it === '-' ? '<div class="mi-sep"></div>' : it.note ? `<div class="mi-note">${it.note}</div>` : `<button type="button" class="mi${it.danger ? ' danger' : ''}">${I(it.icon)}<span>${it.t}</span></button>`).join('')}</div></details>`
  return `<details class="menu"><summary class="fchip ok" data-tip="${o.name || 'track.mp3'} — нажми: заменить или убрать" aria-label="Файл ${o.name || ''}">${I(ico)}<span class="fn">${o.name || 'track.mp3'}</span>${I('chev', 'sm x')}</summary><div class="menu-pop l">${rm.map(it => it === '-' ? '<div class="mi-sep"></div>' : it.note ? `<div class="mi-note">${it.note}</div>` : `<button type="button" class="mi${it.danger ? ' danger' : ''}">${I(it.icon)}<span>${it.t}</span></button>`).join('')}</div></details>`
}

// ── каркасы ──
export const topbar = (crumbs, right = '') => `<header class="topbar">${crumbs}<div class="acts">${right}</div></header>`
export const crumbs = (title, sub, o = {}) =>
  `<div class="crumbs">${ib('back', o.backTip || 'Назад', { d: true })}<div class="t"><div class="h">${title}</div>${sub ? `<div class="s">${sub}</div>` : ''}</div></div>`
export const bar = (inner) => `<div class="bar">${inner}</div>`
export const mockctl = (label, inner) => `<div class="mockctl"><b>${label}</b>${inner}</div>`
// переключатель вариантов внутри макета (JS в галерее/странице): панели помечены data-vp="a b"
export const vsw = (name, items, first) => `<span class="vsw seg" role="group" aria-label="Переключатель варианта макета" data-vsw="${name}">${items.map(([k, t]) => `<button type="button" data-v="${k}" class="${k === first ? 'on' : ''}">${t}</button>`).join('')}</span>`
export const vp = (g, v, html, cls = '') => `<div data-vg="${g}" data-vp="${v}"${cls ? ` class="${cls}"` : ''}>${html}</div>`

// ── повторяющиеся блоки ──
const UD = (up, down, what = '') => `<span class="ud">${ib('up', 'Выше' + what, { sm: true, off: up })}${ib('down', 'Ниже' + what, { sm: true, off: down })}</span>`
export const trackRow = (n, o = {}) => {
  const f = o.file === undefined ? {} : o.file
  return `<div class="trow${o.cls ? ' ' + o.cls : ''}"><span class="grip hide-m" data-tip="Перетащить трек (в другую строку или тему)" aria-label="Перетащить трек">${I('grip')}</span><span class="no">${n}</span>${fchip(f)}${ta(o.ans ?? '', 'правильный ответ', 'Правильный ответ, трек ' + n)}${UD(o.first, o.last, ' (с края темы — в соседнюю)')}<span class="ops">${o.noTheme ? '' : menu([{ h: 'Перенести в тему' }, { icon: 'moveth', t: 'Разминка' }, { icon: 'moveth', t: 'Хиты 90-х' }, { icon: 'moveth', t: 'Кино и сериалы' }], { label: 'Перенести в другую тему', icon: 'moveth', sm: true, cls: 'hide-m' })}${menu([{ icon: 'moveth', t: 'В другую тему…' }, { icon: 'upload', t: 'Заменить файл' }, '-', { icon: 'trash', t: 'Удалить трек', danger: true }], { label: 'Ещё: в другую тему, заменить файл, удалить', sm: true })}</span></div>`
}
export const tileRow = (value, o = {}) => `<div class="trow${o.cls ? ' ' + o.cls : ''}"><span class="grip hide-m" data-tip="Перетащить плитку на другую (содержимое меняется местами, цена остаётся)" aria-label="Перетащить плитку">${I('grip')}</span><span class="val">${value}</span>${fchip(o.file || {})}${ta(o.ans ?? '', 'ответ', 'Ответ плитки ' + value)}${UD(o.first, o.last, ' (обмен с соседней)')}<span class="ops">${menu([{ h: 'Обменять с плиткой той же цены' }, { icon: 'swap', t: 'Тема «Кино»' }, { icon: 'swap', t: 'Тема «Спорт»' }], { label: 'Обменять с плиткой другой темы', icon: 'swap', sm: true, cls: 'hide-m' })}${menu([{ icon: 'swap', t: 'Обменять с другой темой…' }, { icon: 'upload', t: 'Заменить аудио' }], { label: 'Ещё: обменять с другой темой, заменить аудио', sm: true })}</span></div>`

export const themeCard = (name, tracks, o = {}) => `<div class="tcard${o.col ? ' col' : ''}"><div class="thead"><button type="button" class="ib sm flat tgl" data-tip="${o.col ? 'Развернуть' : 'Свернуть'} тему" aria-label="${o.col ? 'Развернуть' : 'Свернуть'} тему">${I(o.col ? 'right' : 'down')}</button>${ta(name, 'Тема', 'Название темы', 'nm')}<span class="cnt" data-tip="Треков в теме">${o.col ? o.count : tracks.length}</span><span class="tops">${ib('up', 'Тему выше', { sm: true })}${ib('down', 'Тему ниже', { sm: true })}${ib('trash', 'Удалить тему целиком', { sm: true, danger: true })}</span></div><div class="tracks">${tracks.join('')}</div><div class="addt"><button type="button" class="addb">${I('plus')}<span>трек</span></button><span class="drophint hide-m">сюда можно бросить трек</span></div></div>`

export const rulesEditor = (rules, o = {}) => `<div class="list" style="gap:3px">${rules.map((r, i) => `<div class="trow r"><span class="grip hide-m" data-tip="Перетащить строку" aria-label="Перетащить строку">${I('grip')}</span><span class="no">${i + 1}</span>${ta(r, '', 'Правило ' + (i + 1))}${UD(i === 0, i === rules.length - 1, ' (строку правила)')}<span class="ops">${menu([{ icon: 'trash', t: 'Удалить строку', danger: true }], { label: 'Ещё: удалить строку', sm: true })}</span></div>`).join('')}
<div class="addt" style="flex-wrap:wrap">${ib('plus', 'Добавить строку правила', { sm: true })}${menu([{ icon: 'wand', t: 'Собрать заново (заменить все)' }, { icon: 'plus', t: 'Дописать недостающие' }, { note: 'Если в раунде уже есть ручные строки — спрашиваем, что сделать.' }], { label: 'Сгенерировать правила из настроек раунда', icon: 'wand', sm: true, l: true })}${o.dirty ? `<button type="button" class="btn pri" style="height:30px">${I('save')}<span>Сохранить правила</span></button>` : ''}${o.note ? `<span class="hintline">${I('info', 'sm')}${o.note}</span>` : ''}</div></div>`

export const qRow = (n, text, ans, o = {}) => `<div class="row${o.hidden ? ' dim' : ''}"><span class="no">${n}</span><div class="rowm"><div class="tx">${text || '<i class="mut">(текст не задан — только медиа)</i>'}</div><div class="mt">${ans ? `<span class="achip">${I('check', 'sm')}<span>${ans}</span></span>` : '<span class="achip empty"><span>ответ не задан</span></span>'}${o.media ? `<span>${I('image', 'sm')} ${o.media}</span>` : ''}${o.hidden ? '<span>скрыт из игры</span>' : ''}${o.tag ? `<span class="pill neon">${o.tag}</span>` : ''}${o.played ? `<span class="warn-t">отыгран ${o.played}</span>` : ''}</div></div><span class="rowacts">${ib('eye', 'Просмотр на весь экран', { sm: true, cls: 'hide-m' })}${ib('pencil', 'Редактировать (или нажми на строку)', { sm: true, cls: 'hide-m' })}${ib('up', 'Выше', { sm: true, off: o.first })}${ib('down', 'Ниже', { sm: true, off: o.last })}${menu(o.hidden ? [{ icon: 'eye', t: 'Вернуть в игру' }, { icon: 'trash', t: 'Удалить безвозвратно', danger: true }] : [{ icon: 'pencil', t: 'Редактировать' }, { icon: 'eye', t: 'Просмотр' }, '-', { icon: 'eyeoff', t: 'Скрыть из игры' }, { icon: 'bank', t: 'Перенести в банк' }, '-', { icon: 'trash', t: 'Удалить безвозвратно', danger: true }], { label: 'Ещё: просмотр, скрыть, в банк, удалить', sm: true })}</span></div>`

// ── страница-макет (используется и галереей, и скриншотами) ──
export const ROUND_TITLES = {}

// ── 360: слот медиа = квадрат-превью + ряд из трёх одинаковых иконок-кнопок; секция = сетка 2 колонки ──
const mact = (st) => `<div class="ma">${ib(st === 'err' ? 'reset' : 'upload', st === 'err' ? 'Повторить загрузку' : st === 'up' ? 'Идёт загрузка…' : 'Заменить файл', { off: st === 'up' })}${ib('link', 'Файл с сайта: имя или ссылка', { off: st === 'up' })}${ib('x', st === 'up' ? 'Отменить загрузку' : st === 'empty' ? 'Нечего убирать' : 'Убрать из вопроса', { danger: st !== 'empty', off: st === 'empty' })}</div>`
export const mslot = (o = {}) => {
  const st = o.state || (o.thumb ? 'img' : 'file')
  const ico = o.kind === 'video' ? 'video' : 'music'
  const pv = st === 'img' ? `<span class="th" style="--th:${o.thumb}"></span>`
    : st === 'empty' ? `${I('plus')}<span class="fn">${o.label || 'Добавить'}</span>`
    : st === 'up' ? `<span class="bar" style="--p:${o.pct || 40}%"></span>${I('upload')}<span class="fn">${o.name || 'big-video.mp4'}</span><b>${o.pct || 40}%</b>`
    : st === 'err' ? `${I('warn')}<span class="fn">ошибка загрузки</span>`
    : st === 'miss' ? `${I('warn')}<span class="fn">${o.name || 'lost.mp3'}: файла нет</span>`
    : `${I(ico)}<span class="fn">${o.name || 'track.mp3'}</span>`
  return `<div class="ms ${st}"><${st === 'empty' ? 'button type="button"' : 'div'} class="mp" ${st === 'img' ? `data-tip="${o.name || 'photo.jpg'}"` : ''}>${pv}</${st === 'empty' ? 'button' : 'div'}>${mact(st)}</div>`
}
export const msec = (title, slots, o = {}) => `<div class="sect msec hide-d"><div class="st">${title}<span class="sp"></span>${o.count ? `<span class="pill">${o.count}</span>` : ''}${o.help ? help(o.help, o.helpTitle) : ''}</div><div class="mgrid">${slots.join('')}</div>${o.after || ''}</div>`
/** ряд опции: иконка · подпись · переключатель/контрол, высота 40 */
export const mopt = (icon, label, ctl, o = {}) => `<div class="mopt">${I(icon)}<span class="ml">${label}</span>${o.help ? help(o.help, o.helpTitle) : ''}${ctl}</div>`
export const sw = (on, tip) => `<button type="button" class="swb${on ? ' on' : ''}" role="switch" aria-checked="${on}" aria-label="${tip}"><i></i></button>`
