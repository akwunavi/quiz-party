import { I, ib, btn, help, menu, fld, text, sel, chk, seg, pill, note, fchip, acc, topbar, num, vsw, vp, mockctl, bar } from '../lib.mjs'

// ── Просмотр ──
const STAGES = {
  std: ['Вопрос'], four: ['Фаза 1', 'Фаза 2', 'Фаза 3', 'Разбор'], jp: ['Доска', 'Плитка', 'С ответом'],
  mel: ['Доска', 'Слушаем', 'Ставки', 'Показ ставок', 'Отрывок', 'Ответ', 'Разбор', 'Никто не угадал'], ana: ['Вопрос', 'Подсказки', 'Ответ'], race: ['Ставки', 'Забег', 'Финиш'],
}
const stagePills = (k) => `<span class="seg stages" role="group" aria-label="Стадия экрана">${STAGES[k].map((t, i) => `<button type="button" class="${i === 0 ? 'on' : ''}">${t}</button>`).join('')}</span>`
const preview = {
  id: 'preview', group: 'Прочее', title: 'Просмотр', sub: 'экран зала по стадиям + «Компоновка»',
  body: () => `<div style="background:#000;min-height:560px;display:flex;flex-direction:column">
    <div style="display:flex;align-items:center;gap:8px;padding:10px 14px;flex-wrap:wrap">
      ${stagePills('mel')}
      ${btn('Компоновка', { icon: 'layout', tip: 'Ручная раскладка экрана вопроса и ответа (если тема её поддерживает)' })}
      <span style="flex:1"></span>${ib('x', 'Закрыть просмотр', { d: true, r: true })}</div>
    <div style="padding:6px 14px 14px;flex:1;display:flex;align-items:center"><div class="pvstage" style="width:100%"><div class="tm">30</div><div class="q">Какой город называют «Северной Венецией»?</div><div class="ha"><span>← Назад</span><span>Дальше →</span></div></div></div>
    <div style="padding:0 14px 14px"><div class="card"><div class="ch"><h4>Стадии по механикам</h4>${help('Сверху показаны стадии «Угадай мелодию». У остальных механик набор стадий свой — переключатель стадий строится по механике раунда автоматически.', 'Стадии')}</div><div class="stl-list">${Object.entries({ std: 'Обычные, блиц, 120 секунд', four: '3 попытки', jp: 'Своя игра', mel: 'Угадай мелодию', ana: 'Скрэмбл', race: 'Скачки' }).map(([k, n]) => `<div class="stl"><b>${n}</b><span>${STAGES[k].join(' · ')}</span></div>`).join('')}</div></div></div></div>`,
  changes: ['Просмотр остаётся полноэкранным и использует ТЕ ЖЕ компоненты, что проектор (как в коде). Меняется только панель управления: стадии — компактный сегмент-переключатель одной строкой (на 360 — переносится кнопками 40 px), «Компоновка» и ✕ — рядом; список стадий по механикам — справочной карточкой под экраном.', 'Кнопки ведущего на экране видны, но неактивны (как сейчас) — пометка «заморожены» не нужна.'],
  map: [['Стадии по механике (Доска, Слушаем, Ставки, Показ ставок, Отрывок, Ответ, Разбор…)', 'сегмент-переключатель вверху'], ['Компоновка', 'кнопка рядом со стадиями'], ['Закрыть', '✕ справа'], ['Блиц, 120 секунд, обычные: одна стадия', 'переключатель скрывается']],
}

const IB = (n, t, o = {}) => ib(n, t, { sm: true, ...o })
const layout = {
  id: 'layout', group: 'Прочее', title: 'Компоновка экрана', sub: 'панель ручной раскладки',
  body: () => `<div style="background:#000;min-height:640px;position:relative;display:flex;flex-direction:column;justify-content:space-between;padding:14px">
    <div class="pvstage" style="width:100%"><div class="lf" style="left:8%;top:30%;width:52%;height:34%">вопрос</div><div class="lf" style="right:6%;top:18%;width:28%;height:46%">картинка</div><div class="lf" style="left:44%;top:6%;width:12%;height:20%">таймер</div><div class="q">Какой город называют «Северной Венецией»?</div></div>
    <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px">
    <div class="laypanel">${IB('up', 'Развернуть панель: выравнивание, режимы, подсказки')}<span class="seg" role="group" aria-label="Какой экран правим"><button type="button" class="on">Вопрос</button><button type="button">Ответ</button></span><span class="seg" role="group" aria-label="Режим раскладки"><button type="button">Авто</button><button type="button" class="on">Вручную</button></span><span class="vsep"></span>${IB('reset', 'Сбросить этот экран в авто-раскладку')}<span style="flex:1"></span>${btn('Сохранить', { pri: true, icon: 'save', tip: 'Сохранить раскладку вопроса и ответа' })}${btn('', { dng: true, icon: 'x', tip: 'Закрыть без сохранения' })}${IB('layout', 'Перенести панель наверх')}</div>
    <div class="laypanel" style="flex-direction:column;align-items:stretch;gap:8px"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="kv" data-tip="Выровнять выбранные рамки" style="position:relative">${['align', 'align', 'align', 'align', 'align', 'align'].map((n, i) => IB(n, ['По левому краю', 'По центру (гор.)', 'По правому краю', 'По верху', 'По середине (верт.)', 'По низу'][i])).join('')}</span><span class="vsep"></span>${IB('hash', 'Одинаковая ширина — как у первой выбранной')}${IB('hash', 'Одинаковая высота — как у первой выбранной')}<span class="vsep"></span>${IB('moveth', 'Равные промежутки по горизонтали (от трёх рамок)')}${IB('moveth', 'Равные промежутки по вертикали (от трёх рамок)')}<span class="pill neon" data-tip="Shift/Ctrl-клик или обведи мышью на пустом месте" style="position:relative">Выбрано: 2</span></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="mut" style="font-size:11px;letter-spacing:.1em;text-transform:uppercase">Вручную / авто</span><button type="button" class="btn on" style="height:30px;border-color:var(--neon)" data-tip="Варианты двигаются вручную. Нажми — вернуть на штатные места" aria-pressed="true">${I('tile')}Варианты</button><button type="button" class="btn" style="height:30px" data-tip="Таймер на своём месте. Нажми — двигать вручную">${I('clock')}Таймер</button></div>
      <details class="note lock" style="display:block"><summary style="cursor:pointer">${I('warn', 'sm')} Перекрытия: 1 — можно оставить, если так задумано</summary><div style="padding-top:6px">«вопрос» заходит на «картинка» на 4%</div></details>
      <details class="note info" style="display:block"><summary style="cursor:pointer">${I('help', 'sm')} Подсказки</summary><ul style="margin:6px 0 0;padding-left:18px;font-size:12px"><li>Перетаскивай рамку — двигается, угол — размер.</li><li>Рамки прилипают к краям и центрам; <b>Alt</b> — без прилипания, <b>Shift</b> при растягивании — сохранить пропорции.</li><li>Несколько рамок: Shift/Ctrl-клик или обводка мышью.</li></ul></details></div></div></div>`,
  changes: ['Панель уже иконочная — оставлена как образец; добавлено: сводка перекрытий и «Подсказки» остаются сворачиваемыми, а на 360 панель переносится строками (все иконки ≥ 40 px).', 'Единственное изменение: подписи «Вручную / авто» объединены с кнопками Варианты / Таймер в одну строку.'],
  map: [['Вопрос / Ответ, Авто / Вручную', 'сегменты в первой строке'], ['Сбросить, Сохранить, Отменить, перенос панели', 'правый край первой строки'], ['Выравнивание ×6, размеры ×2, равные промежутки ×2, «Выбрано N»', 'вторая строка панели'], ['Вручную/авто: варианты, таймер (вопрос); текст вопроса, колонка команд (ответ)', 'третья строка'], ['Перекрытия, подсказки', 'сворачиваемые блоки']],
}

// ── Банк ──
const bank = {
  id: 'bank', group: 'Прочее', title: 'Банк вопросов', sub: 'взять из банка · перенести в банк',
  body: () => `<div class="modalwrap"><div class="window narrow">
    <div class="whead"><div class="t"><div class="h" data-vg="bk" data-vp="pick">Банк вопросов</div><div class="h" data-vg="bk" data-vp="send" hidden>Перенести в банк</div><div class="s" data-vg="bk" data-vp="pick">184 вопроса · выбрано 3</div><div class="s" data-vg="bk" data-vp="send" hidden>вопрос уйдёт из раунда и ляжет в рубрику</div></div>${ib('x', 'Закрыть', { d: true, r: true })}</div>
    <div style="padding:10px 16px 0"><div class="mockctl"><b>Демонстрация состояния</b>${vsw('bk', [['pick', 'взять из банка'], ['send', 'перенести в банк'], ['empty', 'пусто']], 'pick')}</div></div>
    <div class="wbody one" style="gap:8px" data-vg="bk" data-vp="pick">
      <div style="position:relative"><input type="text" placeholder="Поиск по тексту и ответу" style="width:100%;padding-left:34px" aria-label="Поиск"><span style="position:absolute;left:10px;top:9px;color:var(--muted)">${I('search')}</span></div>
      ${[['Кино', [['Кто снял «Начало»?', 'Нолан', 1], ['Как зовут пса в «Маске»?', 'Майло', 0], ['Фильм с Томом Хэнксом про остров', 'Изгой', 1]]], ['Про город', [['Сколько мостов в Петербурге, если считать только разводные и самые известные из них?', '342', 1], ['Самая длинная улица', 'Невский', 0]]]].map(([r, items]) => `<div><div class="rub">${r}<span class="cnt">${items.length}</span></div>${items.map(([q, a, on]) => `<label class="bank-item${on ? ' on' : ''}"><input type="checkbox"${on ? ' checked' : ''} aria-label="Выбрать"><span class="tx">${q}</span><span class="achip"><span>${a}</span></span></label>`).join('')}</div>`).join('')}
    </div>
    <div class="wbody one" style="gap:6px" data-vg="bk" data-vp="send" hidden>${['Кино · 42', 'Музыка · 31', 'Про город · 26', 'Блиц · 85'].map(r => `<button type="button" class="btn" style="justify-content:space-between;width:100%;min-height:44px"><span>${r.split(' · ')[0]}</span><span class="cnt">${r.split(' · ')[1]}</span></button>`).join('')}</div>
    <div class="wbody one" data-vg="bk" data-vp="empty" hidden>${note('info', 'info', 'Банк пока пуст. Открой пакет «Банк вопросов» из списка пакетов, заведи в нём раунды-рубрики («кино», «музыка», «про город») и складывай туда вопросы — отсюда их можно брать в любую игру.')}</div>
    <div class="wfoot" data-vg="bk" data-vp="pick">${btn('Отмена', { ghost: true })}<span class="sp"></span>${btn('Добавить в раунд · 3', { pri: true, icon: 'plus' })}</div></div></div>${bar(`${btn('Отмена', { icon: 'x' })}${btn('Добавить · 3', { pri: true, icon: 'plus' })}`)}`,
  changes: ['Строка вопроса банка — одна: галочка · текст · ✓ ответ; рубрика — заголовок со счётчиком.', 'Окно «перенести в банк» — список рубрик-кнопок со счётчиками (как сейчас, один тап = перенос).', 'На 360 — полноэкранное окно с липкой нижней панелью.'],
  map: [['Поиск по тексту и ответу', 'поле вверху'], ['Рубрики, выбор вопросов, счётчик выбранных', 'список и заголовок'], ['Добавить в раунд (копирует, оригинал остаётся)', 'кнопка внизу'], ['Перенести вопрос в банк (рубрика)', 'состояние «перенести в банк»'], ['Пустой банк / «ничего не нашлось»', 'состояние «пусто»']],
}

// ── ИИ ──
const ai = {
  id: 'ai', group: 'Прочее', title: 'Проверка ИИ', sub: 'вопрос и раунд целиком',
  body: () => `<div class="modalwrap"><div class="window narrow"><div class="wbody one" style="gap:10px">
    <div class="mockctl"><b>Демонстрация состояния</b>${vsw('ai', [['q', 'вопрос'], ['r', 'раунд'], ['e', 'ошибка']], 'q')}</div>
    ${vp('ai', 'q', `<div class="ai"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${I('wand')}<b style="letter-spacing:.08em;text-transform:uppercase;font-size:12px;color:var(--lbl)">Проверка ИИ</b><span class="mut" style="font-size:11.5px">разбор сохранён с прошлого раза</span><span style="flex:1"></span>${btn('Заново', { icon: 'reset', tip: 'Проверить заново' })}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span class="pill warn">есть замечания</span><span class="metric">${I('star', 'sm')}сложность 3 из 5</span><span class="metric bad-t">${I('clock', 'sm')}~38 сек при таймере 30</span></div>
      <div class="note warn lock">${I('warn')}<span>Не укладывается в таймер: командам нужно около 38 секунд.</span></div>
      <div class="mut" style="font-size:12.5px">Как думает команда: сначала вспоминают города на воде, затем сравнивают с «Северной Венецией».</div>
      ${[['неоднозн.', 'Ответ «Питер» и «Санкт-Петербург» — оба принимаются, но не оба указаны.', 1], ['подсказка', 'Слово «Северной» в вопросе почти выдаёт ответ.', 0]].map(([k, t, d]) => `<div class="issue"><span class="k">${k}</span><span class="tx">${t}</span><span style="display:flex;gap:4px;flex:none">${ib('check', 'Учтено: полезное замечание', { sm: true, on: !!d })}${ib('x', 'Отклонить: такое больше не предложит', { sm: true })}</span></div>`).join('')}
      <div class="ai" style="background:var(--ed-card)"><div class="mi-h" style="padding:0">как переформулировать</div>Какой город называют «Северной Венецией» и почему?</div></div>`)}
    ${vp('ai', 'r', `<div class="ai"><div style="display:flex;align-items:center;gap:8px">${I('wand')}<b style="letter-spacing:.08em;text-transform:uppercase;font-size:12px;color:var(--lbl)">Разбор раунда целиком</b><span style="flex:1"></span>${btn('Разобрать', { icon: 'wand' })}</div><div style="font-size:13px;color:var(--txt2)">Раунд собран равномерно: 5 лёгких, 3 средних. Два вопроса про Петербург подряд — можно разнести.</div><div class="bars" aria-label="Время по вопросам">${[10, 14, 18, 12, 28, 16, 12, 24].map((h, i) => `<i class="${i === 4 ? 'over' : i === 7 ? 'warn' : ''}" style="height:${h}px" data-tip="Вопрос ${i + 1}" ></i>`).join('')}</div><div class="hintline">красный — не укладывается в таймер</div></div>`, '')}
    ${vp('ai', 'e', `<div class="ai"><div style="display:flex;gap:8px;align-items:center">${I('wand')}<b style="letter-spacing:.08em;text-transform:uppercase;font-size:12px;color:var(--lbl)">Проверка ИИ</b><span style="flex:1"></span>${btn('Проверить вопрос', { icon: 'wand' })}</div>${note('bad', 'warn', 'нет связи с функцией')}<div>${btn('Проверить связь и ключ', { ghost: true, icon: 'link' })}</div></div>`)}
  </div></div></div>`,
  changes: ['Одна панель вместо двух крупных блоков: вердикт, сложность и время — пилюли в одну строку; замечания — строки «тип · текст · ✓ ✕».', '«Учтено» / «Отклонить» — иконки с тултипами (раньше две текстовые кнопки на каждое замечание).', 'Разбор раунда — абзац + мини-диаграмма по вопросам (красный = не успевают).'],
  map: [['Проверить вопрос / заново', 'кнопка в шапке панели'], ['Вердикт, сложность, время vs таймер', 'пилюли'], ['Как думает команда, замечания, «как переформулировать»', 'тело панели'], ['Учесть / отклонить замечание', '✓ ✕ в строке замечания'], ['Разбор раунда + времена по вопросам', 'вариант «раунд»'], ['Проверить связь и ключ', 'кнопка при ошибке']],
}

// ── Инструменты пакета ──
const tool = (ic, t, d, act) => `<div class="row flex" style="cursor:default"><span style="color:var(--lbl)">${I(ic)}</span><div class="rowm"><div class="tt" style="font:600 14px 'Inter'">${t}</div><div class="mt" style="white-space:normal">${d}</div></div><span class="rowacts">${act}</span></div>`
const tools = {
  id: 'tools', group: 'Прочее', title: 'Выгрузка и мусор · панель', sub: 'открывается из «Настройки» пакета · состояния',
  body: () => `<div class="modalwrap"><div class="window narrow"><div class="whead"><div class="t"><div class="h">Выгрузка и обслуживание</div><div class="s">пакет «Пятничный квиз» · медиа 412 МБ</div></div>${ib('x', 'Закрыть', { d: true, r: true })}</div>
    <div class="wbody one" style="gap:8px">
    <div class="mockctl"><b>Демонстрация состояния</b>${vsw('tl', [['idle', 'в покое'], ['busy', 'идёт'], ['found', 'найдены лишние'], ['err', 'ошибка']], 'idle')}</div>
    <div class="list">
      ${tool('download', 'Таблица Excel + резервный JSON', 'Вопросы, ответы, оценки и статистика игр пакета. Импорта в редакторе нет — JSON хранится как страховка.', `<select aria-label="Какие отыгрыши включить" style="max-width:170px"><option>все отыгрыши (3)</option><option>08.09.2026</option></select>${vp('tl', 'idle found err', btn('Выгрузить', { icon: 'download' }), 'hide-d-x')}${vp('tl', 'busy', btn('готовлю…', { off: true }))}`)}
      ${tool('slides', 'Резервная презентация (.pptx)', 'Автономный файл: вопрос → клик → ответ. Может собираться долго и быть большим, если много аудио/видео.', `${vp('tl', 'idle found err', btn('Скачать', { icon: 'download' }))}${vp('tl', 'busy', btn('скачиваю медиа… 7 / 20', { off: true }))}`)}
      ${tool('broom', 'Мусор в хранилище', 'Файлы удалённых вопросов остаются в хранилище — здесь их можно найти и удалить.', `${vp('tl', 'idle busy err', btn('Проверить', { icon: 'search' }))}${vp('tl', 'found', btn('Удалить 5 лишних · 38,2 МБ', { dng: true, icon: 'trash' }))}`)}
    </div>
    ${vp('tl', 'found', `${note('lock', 'warn', '2 файла есть в базе, но нет в хранилище: sport4.mp3, lost.mp3 — загрузи заново в нужные вопросы.')}<div class="hintline">Удаление необратимо: спросим подтверждение с числом файлов и МБ.</div>`)}
    ${vp('tl', 'idle', `<div class="hintline ok-t">${I('check', 'sm')}Мусора нет · все файлы на месте</div>`)}
    ${vp('tl', 'err', note('bad', 'warn', 'не удалось собрать презентацию: нет связи с хранилищем'))}
    <div class="mi-h" style="padding-left:0">Статус пакета (владелец)</div><div class="kv">${pill('готов', 'ok')}${btn('Проверить', { icon: 'check' })}${btn('В черновик', { ghost: true, icon: 'reset' })}</div>
    </div></div></div>${bar(btn('Закрыть', { icon: 'x' }))}`,
  changes: ['Три действия, которые раньше жили в заголовке карточки «Пакет» (кнопки, абзац серого текста, селектор отыгрыша), — теперь три строки одной панели с состоянием справа.', 'Результаты («мусора нет», «найдено 5 · 38,2 МБ», «файлов нет в хранилище», ошибка) — рядом с действием, без alert().'],
  map: [['Выгрузить в Excel (+ резервный JSON, выбор отыгрыша)', 'строка 1'], ['Резервная презентация PPTX (прогресс N / M, ошибка)', 'строка 2'], ['Проверить мусор / Удалить лишние / «файлов нет в хранилище»', 'строка 3 + плашка'], ['Статус пакета, Проверить, В черновик', 'нижний ряд'], ['Импорт: в редакторе не предусмотрен', 'нет — решение ведущего (см. вопросы)']],
}
export default [preview, layout, bank, ai, tools]
