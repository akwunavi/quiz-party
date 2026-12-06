import { I, ib, btn, help, menu, fld, text, sel, chk, seg, pill, note, fchip, acc, topbar, crumbs, bar, vsw, vp, mockctl, num } from '../lib.mjs'
import { rail, page, savest, lockNote } from '../shell.mjs'

const MECH = {
  standard: 'Обычный', test_stop: 'Тест со стопом', rebus: 'Ребусы', jeopardy: 'Своя игра', stakes_unique: 'Ставки 0–5', stakes_free: 'Ставки 0|2',
  thematic_x2: 'Тематический ×2', crossword: 'Кроссворд', sprint: '120 секунд', melody: 'Угадай мелодию', blitz: 'Блиц', race: 'Скачки', four_pics: '3 попытки', anagram: 'Скрэмбл',
}
const ROUNDS = [
  ['Разминка', 'standard', 8, 9, true], ['Ребусы', 'rebus', 6, 8], ['Угадай мелодию', 'melody', 18, 24], ['Своя игра', 'jeopardy', 20, 22], ['Кроссворд', 'crossword', 8, 7],
  ['120 секунд', 'sprint', 12, 5], ['Ставки', 'stakes_unique', 6, 11], ['Блиц «100 вопросов»', 'blitz', 100, 15], ['3 попытки', 'four_pics', 7, 9], ['Скрэмбл', 'anagram', 8, 8],
  ['Тематический ×2', 'thematic_x2', 9, 12], ['Тест со стопом', 'test_stop', 10, 9], ['Финальные ставки', 'stakes_free', 5, 8], ['Скачки бульдогов', 'race', 0, 3],
]

// ── 1. Вход ──
const login = {
  id: 'login', group: 'Общее', title: 'Вход в редактор', sub: 'email + пароль',
  body: () => `<div style="min-height:520px;display:grid;place-items:center;padding:24px 16px">
  <div class="card" style="width:min(340px,100%);display:flex;flex-direction:column;gap:12px;padding:18px">
    <h3 style="font:700 24px 'Rajdhani',sans-serif">Вход в редактор</h3>
    ${fld('Email', text('ivan@mail.ru', 'email'))}
    ${fld('Пароль', '<input id="{{id}}" type="password" value="••••••••">')}
    ${note('bad', 'warn', 'Неверный email или пароль. Проверь раскладку клавиатуры.')}
    ${btn('Войти', { pri: true, icon: 'user', cls: 'wide' })}
    <div class="hintline">${I('info', 'sm')}Пока идёт вход, кнопка показывает «…» и не нажимается; без email и пароля она серая.</div>
  </div></div>`,
  changes: ['Экран почти не менялся: поля с подписями-сверху, ошибка — плашкой под полями (раньше — красный текст без рамки).', 'Кнопка на телефоне во всю ширину карточки, поля 16 px (iOS не зумит).'],
  map: [['Email / пароль', 'два поля карточки'], ['Ошибка входа', 'красная плашка над кнопкой'], ['«Войти»', 'основная кнопка; серая, пока пусто']],
}

// ── 2. Список пакетов ──
const packRow = (name, st, theme, o = {}) => {
  const stp = { draft: pill('черновик'), ready: pill('готов', 'ok'), active: pill('ИДЁТ ИГРА', 'live'), played: pill('сыгран'), archived: pill('архив'), bank: pill('БАНК ВОПРОСОВ', 'neon') }[st]
  return `<div class="row${st === 'archived' ? ' dim' : ''}"><div class="rowm"><div class="tt"><span style="overflow:hidden;text-overflow:ellipsis" title="${name}">${name}</span>${o.priv ? `<span data-tip="Приватный: виден только владельцам" style="position:relative;color:var(--amber);display:inline-flex">${I('lock', 'sm')}</span>` : ''}</div>
  <div class="mt">${stp}<span>тема: ${theme}</span>${o.meta ? `<span class="hide-m">${o.meta}</span>` : ''}</div></div>
  <span class="rowacts">${ib('copy', 'Дублировать пакет', { sm: true, cls: 'hide-m' })}${st === 'archived' ? ib('reset', 'Вернуть из архива', { sm: true }) : ib('archive', 'В архив: пакет не удаляется, просто пропадёт из выбора на игре', { sm: true, cls: 'hide-m' })}${ib('right', 'Открыть пакет', { sm: true })}${menu([{ icon: 'copy', t: 'Дублировать' }, { icon: 'archive', t: 'В архив (не удаляется)' }], { label: 'Ещё', sm: true, cls: '' }).replace('class="menu"', 'class="menu hide-d"')}</span></div>`
}
const packs = {
  id: 'packs', group: 'Общее', title: 'Список пакетов', sub: 'пакеты, банк, архив',
  body: () => page({
    top: topbar(`<div class="crumbs"><div class="t"><div class="h">Редактор пакетов</div></div></div>`,
      `<span class="who hide-m">${I('user', 'sm')}Иван · владелец</span>${ib('users', 'Редакторы и права доступа', { d: true, r: true })}${ib('logout', 'Выйти', { d: true, r: true })}`),
    cls: 'one',
    main: `
    <div class="card"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <input type="text" placeholder="Название нового пакета" style="flex:1 1 220px;height:36px" aria-label="Название нового пакета">
      ${btn('Новый пакет', { pri: true, icon: 'plus' })}
      ${btn('Банк', { icon: 'bank', tip: 'Хранилище вопросов для будущих игр' })}</div>
      <div data-vg="packs" data-vp="hint" hidden>${note('info', 'info', 'Сначала впиши название пакета в поле выше — по нему ты найдёшь его в списке.')}</div></div>
    <div data-vg="packs" data-vp="list hint">
      <div class="list">
        ${packRow('Банк вопросов', 'bank', '—', { meta: '184 вопроса в 9 рубриках' })}
        ${packRow('Пятничный квиз · 12 декабря', 'active', 'Новый год · Книга', { meta: '14 раундов' })}
        ${packRow('Квиз в «Маяке»: кино, музыка, спорт и очень длинное название, которое не должно ломать строку и уезжать за экран', 'ready', 'Классика', { priv: true })}
        ${packRow('Новогодний вечер', 'draft', 'Магия')}
        ${packRow('Вечер 90-х', 'played', 'Классика', { meta: '3 игры' })}
        ${packRow('Старый пробный пакет', 'archived', 'Классика')}
      </div></div>
    <div data-vg="packs" data-vp="empty" hidden class="card" style="text-align:center;padding:34px 16px;color:var(--muted)">${I('book')}<div style="margin:8px 0 12px">Пакетов пока нет — создай первый.</div>${btn('Новый пакет', { pri: true, icon: 'plus' })}</div>
    ${mockctl('Состояние', vsw('packs', [['list', 'есть пакеты'], ['empty', 'пусто'], ['hint', 'кнопка без названия']], 'list'))}`,
  }),
  changes: ['Строка пакета — одна: название · статус · тема · иконки. Было: три строки (название, статусы, ряд подписанных кнопок).', 'Открыть / Дублировать / В архив — иконки с тултипами; на 360 остаются «Открыть» и ⋯ (дублировать, в архив).', 'Блок «Редакторы (доступы)» убран из потока страницы: иконка в шапке открывает экран «Редакторы и права».', 'Кнопка без названия по-прежнему живая: показывает подсказку и ставит курсор в поле (правило CLAUDE.md §4).', 'Приватный пакет — иконка-замок вместо слов; длинное название обрезается, полное — по наведению.'],
  map: [['Новый пакет + название', 'верхняя карточка'], ['📚 Банк', 'кнопка «Банк» рядом'], ['Открыть / Дублировать', 'иконки в строке (на 360 — «Открыть» и ⋯)'], ['В архив / Вернуть из архива', 'иконка архива (владелец); у архивной — «вернуть»'], ['Редакторы и права', 'иконка «люди» в шапке (владелец)'], ['Пустой список', 'состояние «пусто»'], ['Выйти + имя/роль', 'шапка справа']],
}

// ── 3. Редакторы и права ──
const editorRows = [['Иван', 'ivan@mail.ru', 'владелец', true], ['Толян', 'tolyan@mail.ru', 'редактор', false], ['Марина Сергеевна Очень-Длинная-Фамилия', 'marina.long.address.for.test@example.com', 'редактор', true]]
const editors = {
  id: 'editors', group: 'Общее', title: 'Редакторы и права', sub: 'только владелец',
  body: () => page({
    top: topbar(crumbs('Редакторы и права', 'доступ к редактору', { backTip: 'К списку пакетов' }), ''),
    cls: 'one',
    main: `<div class="card"><div class="ch"><h4>Кто может входить</h4><span class="sp"></span><span class="cnt">${editorRows.length}</span></div>
    <div class="wrapx"><table class="tbl cards"><thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th>Чужие пакеты</th><th></th></tr></thead><tbody>
    ${editorRows.map(([n, e, r, all]) => `<tr><td style="max-width:240px"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${n}</b></td><td class="mut" style="max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${e}</td><td>${r === 'владелец' ? pill('владелец', 'neon') : pill('редактор')}</td>
      <td>${r === 'владелец' ? '<span class="mut">все</span>' : `<label class="chk" data-tip="${all ? 'Может править чужие пакеты' : 'Правит только свои'}" style="position:relative"><input type="checkbox"${all ? ' checked' : ''} aria-label="Может править чужие пакеты"><span class="mut">${all ? 'может править' : 'только свои'}</span></label>`}</td>
      <td style="text-align:right">${r === 'владелец' ? '' : ib('trash', 'Убрать доступ: аккаунт останется, но в редактор не войдёт', { sm: true, danger: true, r: true })}</td></tr>`).join('')}
    </tbody></table></div></div>
    <div class="card"><div class="ch"><h4>Добавить редактора</h4><span class="sp"></span>${help('Приватные пакеты в любом случае видит только владелец. Если в Supabase включено подтверждение почты, новому редактору придёт письмо — до подтверждения он не войдёт (можно выключить: Auth → Email → Confirm email).', 'Важно')}</div>
    <div class="acc" style="border:0"><div class="ab" style="padding:0;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      ${fld('Email', text('', 'name@mail.ru'))}${fld('Временный пароль', text('', 'минимум 6 символов'))}${fld('Имя (видно в списке)', text('', 'Толян'))}
      <div class="fld"><div class="l"><label>Права</label></div>${chk('может править чужие пакеты', false, { help: 'Иначе — только созданные им.' })}</div></div></div>
    <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">${btn('Добавить редактора', { pri: true, icon: 'plus' })}<span class="hintline ok-t">${I('check', 'sm')}Готово: tolyan@mail.ru добавлен. Передай ему пароль лично.</span></div></div>`,
  }),
  changes: ['Таблица на телефоне превращается в карточки (раньше — горизонтальная прокрутка карточки).', 'Переключатель «чужие пакеты» — галочка с коротким текстом, корзина — иконка с тултипом-предупреждением.', 'Длинный абзац про подтверждение почты ушёл в «?»; сообщение «Готово…» — одна строка у кнопки.'],
  map: [['Таблица ролей', 'карточка «Кто может входить»'], ['Галочка «чужие пакеты»', 'колонка/строка карточки'], ['Убрать доступ', 'корзина (подтверждение остаётся)'], ['Форма добавления', 'карточка «Добавить редактора»'], ['Подсказка про Confirm email', '«?» в заголовке'], ['Подсказки при пустом email/коротком пароле', 'живая кнопка (как раньше)']],
}

// ── 4. Пакет ──
const rw = (i, [t, m, c, min, off]) => `<div class="row"><span class="no">${i + 1}</span><div class="rowm"><div class="tt">${t}${off ? pill('разогрев', 'warn') : ''}</div><div class="mt"><span>${MECH[m]}</span><span>≈ ${min} мин</span></div></div>
  <span class="cnt" data-tip="${m === 'melody' ? 'Треков в раунде' : m === 'jeopardy' ? 'Плиток в раунде' : 'Вопросов в раунде'}" style="position:relative">${c}</span>
  <span class="rowacts">${ib('up', 'Выше', { sm: true, cls: 'hide-m', off: i === 0 })}${ib('down', 'Ниже', { sm: true, cls: 'hide-m', off: i === ROUNDS.length - 1 })}${ib('pencil', 'Открыть раунд', { sm: true })}${menu([{ icon: 'up', t: 'Выше' }, { icon: 'down', t: 'Ниже' }, '-', { icon: 'trash', t: 'Удалить раунд со всеми вопросами', danger: true }], { label: 'Ещё: порядок, удалить', sm: true })}</span></div>`
const packScreen = {
  id: 'pack', group: 'Общее', title: 'Экран пакета', sub: 'настройки, раунды, выгрузка, проверка',
  body: () => page({
    top: topbar(`<div class="crumbs">${ib('back', 'К списку пакетов', { d: true })}<div class="t"><div class="h"><span style="overflow:hidden;text-overflow:ellipsis">Пятничный квиз · 12 декабря</span>${ib('pencil', 'Переименовать пакет', { sm: true, flat: true, d: true })}</div><div class="s">${'готов'} · тема: Новый год · Книга</div></div></div>`,
      `<span class="savest hide-m" data-tip="Размер всех медиа пакета в хранилище"><i></i>медиа 412 МБ</span>${ib('check', 'Проверить пакет: ищет проблемы в любой момент, даже если пакет готов', { d: true })}
      ${menu([{ icon: 'doc', t: 'Панель выгрузки и обслуживания…', k: 'статусы' }, '-', { h: 'Выгрузка' }, { icon: 'download', t: 'Таблица Excel + резервный JSON' }, { icon: 'slides', t: 'Резервная презентация .pptx' }, { note: 'Отыгрыши для статистики: <select aria-label="Какие отыгрыши включить" style="margin-top:4px;width:100%"><option>все отыгрыши (3)</option><option>08.09.2026</option><option>29.09.2026</option></select><br>PPTX может собираться долго и быть большим, если много аудио/видео.' }, '-', { h: 'Обслуживание' }, { icon: 'broom', t: 'Проверить мусор в хранилище', k: 'ищет сироты' }, { icon: 'reset', t: 'Вернуть в черновик' }], { label: 'Выгрузка и обслуживание', icon: 'more', d: true, r: true })}`),
    main: `
    ${lockNote('live')}
    <div class="card"><div class="ch"><h4>Проблемы · 3</h4><span class="sp"></span>${ib('x', 'Закрыть список', { sm: true, flat: true })}</div><div class="list" style="gap:2px">
      ${[['Раунд 3, вопрос 2', 'нет правильного ответа'], ['Раунд 4', 'в теме «Кино» нет аудио у плитки 1.5'], ['Раунд 9, вопрос 5', 'в слове меньше двух картинок']].map(([w, t]) => `<div class="bank-item" tabindex="0"><span class="warn-t">${I('warn', 'sm')}</span><span class="tx"><b>${w}:</b> ${t}</span>${I('right', 'sm')}</div>`).join('')}</div></div>
    <div class="card"><div class="ch"><h4>Раунды · 14</h4><span class="cnt" data-tip="Сумма по раундам, без перерывов и финала" style="position:relative">≈ 3 ч 05 мин</span><span class="sp"></span>${btn('Раунд', { icon: 'plus', cls: 'ghost hide-m', tip: 'Добавить раунд' })}</div>
      <div class="list">${ROUNDS.map((r, i) => rw(i, r)).join('')}</div>
      <div class="note info" style="margin-top:10px;flex-wrap:wrap">${I('plus')}<span style="flex:1 1 140px;display:flex;gap:8px;flex-wrap:wrap">${sel(Object.entries(MECH).map(([k, v]) => [k, v]), 'melody').replace('<select', '<select style="flex:1 1 150px" aria-label="Механика раунда"')}<input type="text" placeholder="Название раунда" style="flex:1 1 140px" aria-label="Название нового раунда"></span>${btn('Создать', { pri: true })}${btn('', { ghost: true, icon: 'x', tip: 'Отмена' })}</div></div>`,
    rail: rail('Настройки пакета', 'Книга · телефоны · 4 трека музыки', `
      ${acc('Основное', 'готов · Книга · телефоны', `
        <div class="fld wide"><div class="l"><label>Статус</label></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${pill('готов', 'ok')}${btn('Проверить', { icon: 'check' })}${btn('В черновик', { ghost: true, icon: 'reset' })}</div></div>
        ${chk('приватный пакет', false, { help: 'Виден только владельцам; редакторы его не увидят в списке и не откроют. Жёсткое серверное ограничение (RLS) добавим вместе со входом хоста.' }).replace('<label', '<label style="grid-column:1/-1"')}
        ${fld('Тема оформления', sel([['classic', 'Классика'], ['new_year', 'Новый год'], ['potter', 'Магия'], ['ny_book', 'Новый год · Книга (в разработке)'], ['ny_home', 'Новый год · Тёплый дом (в разработке)'], ['enchanted_forest', 'Волшебный лес']], 'ny_book'), { cls: 'wide' })}
        ${fld('Как играем', sel([['phones', 'на телефонах'], ['paper', 'на бумаге']], 'phones'), { cls: 'wide', help: 'Бумага: блок «ответы команд» скрыт, баллы вводит ведущий вручную в админке; раунды «Своя игра» и «Угадай мелодию» в этом режиме пропускаются (им нужны телефоны).' })}`)}
      ${acc('Ответы по умолчанию', 'в конце раунда · 2 правки', `
        ${fld('Показ ответов', sel([['after_question', 'сразу после вопроса'], ['after_round', 'в конце раунда'], ['never', 'не показывать']], 'after_round'), { cls: 'wide' })}
        ${fld('Правок ответа', sel([[0, 'без правок'], [1, '1'], [2, '2'], [3, '3'], [-1, 'без ограничений']], 2), { cls: 'wide' })}`, { open: false })}
      ${acc('Музыка', '3 из 4 заданы', `
        ${fld('Фон вопросов', fchip({ name: 'bg-loop.mp3' }), { help: 'Один трек на весь пакет — экономит место. Раунд может переопределить.' })}
        ${fld('Лобби', fchip({ name: 'lobby.mp3' }), { help: 'Играет на экране ожидания. Если пусто — общая фоновая музыка.' })}
        ${fld('Титульный экран', fchip({ name: 'title.mp3' }))}
        ${fld('Финал / табло', fchip({ state: 'empty' }), { help: 'Если пусто — играет общая фоновая музыка.' })}`, { open: false })}
      ${acc('Заставки и слайды', 'интро · финал · 3 слайда', `
        ${chk('Интро перед первым раундом', true, { help: 'Отсчёт, пролёт по фразам, разлом экрана — киберпанк-заставка на весь экран. Идёт один раз, после лобби и перед слайдом «lobby» (если он есть) или раундом 1.' }).replace('<label', '<label style="grid-column:1/-1"')}
        ${chk('Финальная заставка перед финалом', false, { help: 'Дрон летит через киберпанк-пространство мимо надписей, врезается в последнюю — экран трескается. Идёт один раз, после последнего вопроса, ДО ретроспективы и показа победителя.' }).replace('<label', '<label style="grid-column:1/-1"')}
        <div class="fld wide"><div class="l"><label>Слайды-брифинги</label>${help('Правила, туториал, реклама. Показываются кнопкой из админки в любой момент игры — к раундам не привязаны.')}</div>${btn('Открыть редактор · 3', { icon: 'slides' })}</div>`, { open: false })}`),
    phoneBar: `${ib('check', 'Проверить пакет')}${btn('Раунд', { icon: 'plus' })}${btn('Выгрузка', { icon: 'download', pri: true })}`,
  }),
  changes: ['Все 12 «полей-колонок» с подписями и длинными подсказками свёрнуты в 4 группы-аккордеона; в свёрнутом виде в строке видна сводка («Книга · телефоны»).', 'Выгрузка Excel, резервный PPTX, «Проверить мусор» и выбор отыгрыша — в одном меню ⋯ в шапке (раньше — три кнопки и абзац серого текста в заголовке карточки).', 'Раунд: одна строка (номер · название · механика · время · счётчик · ↑ ↓ ✏ ⋯). Удаление — в ⋯ (подтверждение остаётся).', 'Список проблем — отдельная закрываемая карточка, строки кликабельны (переход в раунд).', 'Баннеры «закрыто / в игре» — одна строка (тут показан «в игре»; «🔒 закрыто» — тот же стиль).', 'На 360 настройки — сворачиваемая шапка «Настройки пакета ▸» со сводкой; внизу липкая панель: Проверить · Раунд · Выгрузка.'],
  map: [['Переименование пакета', '✏ рядом с названием в шапке'], ['Статус / Проверить / В черновик', 'аккордеон «Основное» + иконка ✔ в шапке'], ['Приватный пакет (владелец)', 'галочка в «Основное»'], ['Тема, Как играем', '«Основное»'], ['Показ ответов, Правок по умолчанию', '«Ответы по умолчанию»'], ['Музыка: фон, лобби, титульный, финал', '«Музыка» — 4 файл-чипа'], ['Интро, финальная заставка, слайды-брифинги', '«Заставки и слайды»'], ['Выгрузка CSV+JSON (+выбор отыгрыша), PPTX, мусор', 'меню ⋯ в шапке'], ['Размер медиа', 'метка «медиа 412 МБ» в шапке'], ['Раунды: ↑ ↓ ✏ 🗑, сумма времени, +раунд', 'карточка «Раунды»'], ['Проблемы валидации', 'карточка «Проблемы»'], ['Банк / приватность / замок / «в игре»', 'баннеры и список пакетов']],
}

// ── 5. Слайды-брифинги ──
const slidesScreen = {
  id: 'slides', group: 'Общее', title: 'Слайды-брифинги', sub: 'окно редактора слайдов',
  body: () => `<div class="modalwrap"><div class="window">
    <div class="whead"><div class="t"><div class="h">Слайды-брифинги</div><div class="s">пакет «Пятничный квиз»</div></div><span class="savest dirty"><i></i>есть несохранённые</span>${btn('Сохранить', { pri: true, icon: 'save', cls: 'hide-m' })}${ib('x', 'Закрыть', { d: true, r: true })}</div>
    <div class="slides">
      <div class="sm-list"><div class="mi-h" style="padding-left:2px">Слайды · 3</div>${['КАК ИГРАЕМ', 'Реклама коктейля «Мартини-квиз»', 'без названия'].map((t, i) => `<button class="sm-item${i === 0 ? ' on' : ''}" type="button"><span class="no">${i + 1}</span><span class="t">${t}</span></button>`).join('')}${btn('слайд', { icon: 'plus', ghost: true })}</div>
      <div class="slidechips">${[1, 2, 3].map(i => `<button type="button" class="${i === 1 ? 'on' : ''}" style="min-width:44px">${i}</button>`).join('')}${ib('plus', 'Добавить слайд')}</div>
      <div class="wcol">
        ${fld('Заголовок', text('КАК ИГРАЕМ', 'КАК ИГРАЕМ'))}
        ${fld('Пункты', '<textarea id="{{id}}" rows="5">Отвечаем с телефона\nОдин ответ от команды\nОшибка не обнуляет раунд</textarea>', { help: 'Каждая строка — отдельный пункт.' })}
        <div class="fld"><div class="l"><label>Расположение</label></div>${seg([['l', 'текст слева', 'align'], ['r', 'текст справа'], ['f', 'вся ширина']], 'l')}</div>
        ${fld('Когда показывать', sel([['manual', 'только по кнопке в админке'], ['lobby', 'сразу после лобби, перед первым раундом'], ['r1', 'после раунда 1 · Разминка'], ['finale', 'после последнего раунда, перед итогами']], 'manual'))}
        <div class="togs">${chk('список раундов с числом вопросов', false)}${chk('статистика пакета (раунды, вопросы, музыка, время игры)', true)}</div>
        <div class="fld"><div class="l"><label>Картинки</label><i class="u">до 4</i></div><div class="slot">${fchip({ kind: 'image', name: 'bar.jpg', thumb: 'linear-gradient(135deg,#2a5a7a,#7a2a5a)' })}${fchip({ kind: 'image', state: 'empty', label: 'картинка' })}</div></div>
        ${fld('Дополнительный текст внизу', text('', 'сноска, условие акции, что угодно'))}
        <div style="display:flex;gap:6px">${ib('up', 'Слайд выше', { off: true })}${ib('down', 'Слайд ниже')}<span style="flex:1"></span>${btn('Удалить слайд', { dng: true, icon: 'trash' })}</div>
      </div>
      <div class="sm-pv"><div class="mockctl" style="margin-bottom:6px"><b>Так увидит зал</b></div><div class="pvstage" style="aspect-ratio:16/9"><div class="q" style="font-size:clamp(16px,2.4cqw,28px)">КАК ИГРАЕМ<br><span style="font:400 .55em 'Inter';opacity:.8">Отвечаем с телефона · Один ответ от команды · Ошибка не обнуляет раунд</span></div></div></div>
    </div>
    <div class="bar" style="position:sticky">${ib('up', 'Выше')}${ib('down', 'Ниже')}${btn('Сохранить', { pri: true, icon: 'save' })}</div></div></div>`,
  changes: ['Заголовок окна — одна строка: состояние сохранения, «Сохранить», ✕. «Закрыть» — иконкой.', 'Расположение — компактный переключатель; две галочки в один ряд (на 360 — столбцом).', '↑ выше / ↓ ниже — иконки, «Удалить слайд» — красная кнопка отдельно.', 'Живое превью «так увидит зал» остаётся; на 360 список слайдов — горизонтальная лента номеров.'],
  map: [['Список слайдов + «+ слайд»', 'левая колонка / лента номеров на 360'], ['Заголовок, Пункты, Расположение', 'поля формы'], ['Когда показывать (вкл. «после раунда N»)', 'выпадающий список'], ['Галочки «список раундов», «статистика»', 'ряд галочек'], ['Картинки (до 4), доп. текст', 'файл-чипы + поле'], ['↑ ↓ Удалить слайд', 'нижний ряд кнопок'], ['Сохранить / Закрыть / статус', 'шапка окна']],
}

export default [login, packs, editors, packScreen, slidesScreen]
