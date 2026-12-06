import { I, ib, btn, help, menu, fld, text, sel, chk, seg, pill, note, fchip, acc, num, ta, vsw, vp, mockctl, bar } from '../lib.mjs'

const head = (n, round, extra = '') => `<div class="whead"><div class="t"><div class="h">Вопрос ${n}</div><div class="s">${round}</div></div>${extra}${ib('eye', 'Предпросмотр на весь экран', { d: true })}${ib('x', 'Закрыть без сохранения', { d: true, r: true })}</div>`
const foot = `<div class="wfoot">${btn('Закрыть без сохранения', { ghost: true })}<span class="sp"></span>${btn('Сохранить', { pri: true, icon: 'save' })}</div>`
const pbar = `${ib('eye', 'Предпросмотр')}${btn('Закрыть', { icon: 'x' })}${btn('Сохранить', { pri: true, icon: 'save' })}`
const win = (inner, o = {}) => `<div class="modalwrap"><div class="window">${inner}</div></div>${bar(o.bar || pbar)}`
const sect = (t, inner, right = '') => `<div class="sect"><div class="st">${t}<span class="sp"></span>${right}</div>${inner}</div>`
const th = (c) => ({ kind: 'image', thumb: c, name: 'photo.jpg' })
const aiRow = `<div class="ai" style="margin:0 16px 12px;flex-direction:row;align-items:center;gap:8px;flex-wrap:wrap">${I('wand')}<b style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--lbl)">Проверка ИИ</b><span class="mut" style="flex:1;font-size:12px;min-width:100px">вердикт, сложность, замечания</span>${btn('Проверить вопрос', { icon: 'wand' })}</div>`

const mediaToggles = `<div class="togs">
  ${ib('eyeoff', 'Не показывать видео/обложку на экране — только звук', { on: false })}
  ${ib('reverse', 'Играть звук вопроса задом наперёд («наоборот»). Файл тяжелее 12 МБ или длиннее 3 минут не развернётся — звука не будет, ведущий увидит пометку на пульте', { on: true })}
  <details class="menu"><summary class="ib" data-tip="Размер картинки на экране (файл не меняется)" aria-label="Размер картинки на экране">${I('sliders')}</summary><div class="menu-pop l" style="min-width:250px;padding:10px"><div class="mi-h" style="padding:0 0 6px">Размер картинки на экране</div><div style="display:flex;align-items:center;gap:8px"><input type="range" min="50" max="100" value="80" style="flex:1;min-height:0;padding:0" aria-label="Размер, %"><b>80%</b>${ib('reset', 'Сбросить до 100%', { sm: true })}</div><div class="mi-note" style="padding:6px 0 0">Меняется только вывод на проекторе. Файл остаётся как есть — качество не теряется.</div></div></details>
  <span class="hintline">${I('info', 'sm')}Показываются, когда в слоте есть видео/звук (первые два) или картинка (размер)</span></div>`

const q1 = {
  id: 'q-text', group: 'Вопрос', title: 'Форма вопроса · основная', sub: 'текст, медиа, текстовый ответ',
  body: () => win(`${head(3, 'Разминка', `<span class="savest dirty hide-m"><i></i>не сохранено</span>`)}
    <div data-vg="qe" data-vp="err" style="padding:10px 16px 0">${note('bad', 'warn', 'Не заполнено: правильный ответ — сохранено как черновик.')}</div>
    <div class="wbody">
      <div class="wcol">
        ${fld('Текст вопроса', '<textarea id="{{id}}" rows="3">Какой город называют «Северной Венецией» и почему именно его?</textarea>')}
        ${sect('Медиа вопроса <i class="mut" style="font-style:normal;text-transform:none;letter-spacing:0">до 4</i>', `<div class="slot" style="flex-wrap:wrap">${fchip(th('linear-gradient(135deg,#2a5a7a,#7a2a5a)'))}${fchip(th('linear-gradient(135deg,#5a7a2a,#2a3a7a)'))}${fchip({ state: 'up', pct: 40, name: 'big-video.mp4', kind: 'video' })}${fchip({ state: 'empty', label: 'медиа' })}</div>${mediaToggles}`)}
        ${note('info', 'info', 'Ручная раскладка этого вопроса сброшена в авто: картинки изменились. Настроить заново — в предпросмотре, кнопка «Компоновка».')}
        <div class="togs"><div class="fld"><div class="l"><label>Озвучка вопроса</label></div>${fchip({ state: 'empty', label: 'mp3' })}</div><div class="fld"><div class="l"><label>Медиа ответа</label><i class="u">до 4</i></div><div class="slot">${fchip(th('linear-gradient(135deg,#7a5a2a,#2a7a5a)'))}${fchip({ state: 'empty', label: 'ответ' })}</div></div></div>
        ${fld('Пояснение к ответу', text('Город стоит на 42 островах', ''), { help: 'Короткий комментарий: почему такой ответ. Показывается на экране под ответом.' })}
      </div>
      <div class="wcol">
        ${fld('Тип вопроса', sel([['free_text', 'Текстовый вопрос'], ['choice', 'Вопрос с вариантами'], ['order', 'Порядок'], ['match', 'Сопоставление'], ['crossword_word', 'Кроссворд'], ['none', 'Ручная проверка']], 'free_text'), { help: 'Игрок пишет ответ словом. Можно указать несколько принимаемых вариантов через « / » — проверка автоматическая, с допуском на опечатки.', helpTitle: 'Текстовый вопрос' })}
        ${fld('Правильный ответ', text('Санкт-Петербург / Питер', ''), { unit: 'варианты через « / »', help: 'Доп. принимаемые варианты — через « / », на экране покажется первый.' })}
        <div class="mockctl"><b>Демонстрация состояния</b>${vsw('qe', [['ok', 'всё заполнено'], ['err', 'ошибка при сохранении']], 'err')}</div>
      </div>
    </div>${aiRow}${foot}`),
  changes: ['Форма в две колонки: слева «что видит зал» (текст, медиа, озвучка, пояснение), справа «ответ». Подписи над полями — 11 px, а не крупные блоки.', 'Три галочки про медиа («только звук», «наоборот», «размер на экране») стали иконками-переключателями; длинная фраза про 12 МБ — в тултипе; ползунок размера — в поповере.', 'Загруженные файлы — чипы-миниатюры (клик: заменить / по ссылке / убрать); загрузка, ошибка — цветом чипа; «+ файл с сайта» — в меню пустого слота.', 'Подсказка по типу вопроса — «?» рядом с селектом; ошибка «Не заполнено…» — плашка вверху, форма остаётся открытой.', 'На 360: полноэкранная форма, шапка липкая, внизу липкая панель Предпросмотр · Закрыть · Сохранить.'],
  map: [['Текст вопроса / подсказка к фразе (скрэмбл)', 'поле слева'], ['Медиа вопроса, подпись и лимит из механики', 'блок «Медиа вопроса»'], ['«Не показывать видео/обложку», «наоборот», размер картинки', 'иконки-переключатели под медиа'], ['Озвучка вопроса (mp3), Медиа ответа (до 4)', 'два файл-блока'], ['Пояснение к ответу', 'поле'], ['Тип вопроса + описание', 'селект справа + «?»'], ['Предупреждение «раскладка сброшена»', 'инфо-плашка'], ['Предпросмотр, Закрыть без сохранения, Сохранить', 'шапка окна / подвал / липкая панель'], ['Проверка ИИ', 'строка под формой (см. «Проверка ИИ»)']],
}

const rowLetter = (k, t, o = {}) => `<div class="trow r" style="padding:2px 0"><b class="lt">${k}</b>${o.th ? fchip({ kind: 'image', thumb: o.th, name: 'img' }).replace('fchip thumb', 'fchip thumb sq') : ''}${ta(t, o.th ? '(картинка)' : 'текст варианта', 'Вариант ' + k)}${o.ok !== undefined ? `<button type="button" class="ib${o.ok ? ' on' : ''}" data-tip="${o.ok ? 'Верный вариант' : 'Сделать верным'}" aria-label="${o.ok ? 'Верный' : 'Сделать верным'}" style="${o.ok ? 'color:var(--ok);border-color:var(--ok)' : ''}">${I('check')}</button>` : ''}${ib('x', 'Убрать вариант', { sm: true, flat: true })}</div>`
const q2 = {
  id: 'q-answers', group: 'Вопрос', title: 'Форма вопроса · типы ответа', sub: 'варианты · порядок · сопоставление · ручная',
  body: () => win(`${head(5, 'Разминка')}
    <div class="wbody">
      <div class="wcol">${fld('Текст вопроса', '<textarea id="{{id}}" rows="3">Расположите планеты по удалённости от Солнца, начиная с ближайшей</textarea>')}
        ${sect('Медиа вопроса', `<div class="slot">${fchip({ kind: 'image', thumb: 'linear-gradient(135deg,#2a5a7a,#7a2a5a)', name: 'a.jpg' })}${fchip({ kind: 'image', thumb: 'linear-gradient(135deg,#5a2a7a,#2a7a5a)', name: 'b.jpg' })}${fchip({ kind: 'image', thumb: 'linear-gradient(135deg,#7a5a2a,#2a5a7a)', name: 'c.jpg' })}${fchip({ kind: 'image', thumb: 'linear-gradient(135deg,#2a7a5a,#7a2a2a)', name: 'd.jpg' })}</div>`)}
        ${fld('Пояснение к ответу', text('', ''))}
      </div>
      <div class="wcol">
        ${fld('Тип вопроса', sel([['choice', 'Вопрос с вариантами'], ['order', 'Порядок'], ['match', 'Сопоставление'], ['none', 'Ручная проверка']], 'choice', { vsel: 'qa' }), { help: 'Вариант выбирается типом: игрок жмёт букву А–Г / расставляет тапами / соединяет пары / ответ проверяет ведущий вручную.' })}
        ${vp('qa', 'choice', `${sect('Варианты', `<div class="hintline">${I('info', 'sm')}Варианты-картинки: тексты оставь пустыми, буква = картинка по порядку.</div>${rowLetter('А', '', { th: 'linear-gradient(135deg,#2a5a7a,#7a2a5a)', ok: false })}${rowLetter('Б', 'Венера', { ok: true })}${rowLetter('В', '', { th: 'linear-gradient(135deg,#5a2a7a,#2a7a5a)', ok: false })}${rowLetter('Г', 'Земля', { ok: false })}<div>${btn('вариант', { icon: 'plus', ghost: true })}</div>`)}`)}
        ${vp('qa', 'order', `${sect('Варианты', `${['А', 'Б', 'В', 'Г'].map((k, i) => rowLetter(k, ['Меркурий', 'Венера', 'Земля', 'Марс'][i])).join('')}`)}${sect('Правильный порядок: тапай по буквам', `<div class="tiles">${['А', 'Б'].map(k => `<span class="tile sel">${k}</span>`).join('')}${['В', 'Г'].map(k => `<button type="button" class="tile">${k}</button>`).join('')}${ib('reset', 'Сбросить порядок')}</div><div>Порядок: <b class="ok-t">А → Б</b> <span class="mut">(осталось: В, Г)</span></div>`)}`)}
        ${vp('qa', 'match', `${sect('Пары', `<div class="kv"><span class="seg"><button type="button" aria-label="Меньше пар">−</button><button type="button" class="on" style="pointer-events:none">4 пары</button><button type="button" aria-label="Больше пар">+</button></span><span class="hintline">от 2 до 6; картинок — столько же, по одной на пару</span></div>`)}${sect('Подписи вариантов (на экране вопроса)', ['А', 'Б', 'В', 'Г'].map((k, i) => rowLetter(k, ['Лувр', 'Колизей', 'Акрополь', ''][i]).replace(/<button[^>]*aria-label="Убрать вариант".*?<\/button>/, '')).join(''))}${sect('Связи: слева номер, справа буква', `<div style="display:flex;gap:30px"><div class="tiles" style="flex-direction:column">${['1–Б', '2', '3–А', '4'].map((t, i) => `<button type="button" class="tile${i === 1 ? ' sel' : ''}" style="min-width:64px">${t}</button>`).join('')}</div><div class="tiles" style="flex-direction:column">${['А', 'Б', 'В', 'Г'].map(k => `<button type="button" class="tile">${k}</button>`).join('')}</div><div style="align-self:center">Пары: <b class="ok-t">1Б, 3А</b><br>${btn('сброс пар', { ghost: true })}</div></div>`)}`)}
        ${vp('qa', 'none', `${fld('Как показать ответ на проекторе', '<textarea id="{{id}}" rows="2">Ответ придумывают команды — верность отмечает ведущий</textarea>', { help: 'Автопроверки нет: ответ показывается на экране, а верность каждой команды ты отмечаешь вручную в админке.' })}`)}
      </div>
    </div>${aiRow}${foot}`),
  changes: ['Варианты — строки по 36 px: буква · миниатюра (если картинки) · текст · ✓ (зелёная иконка «верный») · ✕. Раньше — текстовая кнопка «верный?» на каждой строке.', '«Порядок»: буквы-плитки и результат «А → Б» в одну строку, сброс — иконка.', '«Сопоставление»: счётчик пар (− 4 +), подписи вариантов и две колонки связей; «сброс пар» — рядом с результатом.', 'Длинные пояснения (про картинки-варианты, про связи) — одна строка-подсказка или «?».'],
  map: [['Варианты: буква, текст, миниатюра, «верный», удалить, + вариант', 'тип «варианты»'], ['Правильный порядок: тап по буквам, сброс', 'тип «порядок»'], ['Число пар 2–6, подписи, связи левые/правые, сброс пар', 'тип «сопоставление»'], ['Текст ответа для ручной проверки', 'тип «ручная»'], ['Картинки вопроса как миниатюры вариантов/пар', 'слот медиа + строки вариантов']],
}

// ── Служебные поля механик: у каждой механики СВОЙ экран (без переключателя) ──
const ph = (t) => `<div class="hintline">${I('info', 'sm')}${t}</div>`
const qsWin = (o) => ({
  id: o.id, group: 'Вопрос', title: o.title, sub: o.sub,
  body: () => win(`${head(o.n, o.round)}<div class="wbody"><div class="wcol">${o.left}${fld('Пояснение к ответу', text('', ''))}</div><div class="wcol">${o.right}</div></div>${foot}`),
  changes: o.changes, map: o.map,
})
const qRebus = qsWin({ id: 'q-rebus', title: 'Вопрос · ребус', sub: 'rebus · две картинки и слова', n: 2, round: 'Ребусы',
  left: `${fld('Текст вопроса', '<textarea id="{{id}}" rows="2">Угадай слово по двум картинкам</textarea>')}${sect('Две картинки ребуса', `<div class="slot">${fchip({ kind: 'image', thumb: 'linear-gradient(135deg,#7a2a2a,#2a2a7a)', name: 'r1.png' })}${fchip({ kind: 'image', thumb: 'linear-gradient(135deg,#2a7a2a,#7a7a2a)', name: 'r2.png' })}</div>`)}`,
  right: `${sect('Ребус (служебное)', `<div class="togs wide2">${fld('Слово картинки 1', text('кот', 'слово 1'))}${fld('Слово картинки 2', text('лето', 'слово 2'))}</div><div class="ok-t">кот + лето → <b>КОТЛЕТО</b> ${I('check', 'sm')} сходится с ответом</div>`)}${fld('Правильный ответ', text('котлето', ''))}`,
  changes: ['Служебные поля ребуса — тот же стиль, что у обычных полей, без пунктирных рамок-«заплаток».', 'Сверка «слово 1 + слово 2 → ОТВЕТ» — зелёная/красная строка под полями.'],
  map: [['Две картинки (ровно 2)', 'блок «Две картинки ребуса»'], ['Слова картинок 1/2', 'два поля в блоке «Ребус»'], ['Сверка с ответом', 'строка под полями'], ['Правильный ответ', 'поле справа']] })
const qFour = qsWin({ id: 'q-four', title: 'Вопрос · 3 попытки', sub: 'four_pics · 2–4 картинки → слово', n: 5, round: '3 попытки',
  left: `${fld('Текст вопроса', '<textarea id="{{id}}" rows="2">Назови океан по картинкам</textarea>')}${sect('Картинки · 2–4', `${ph('порядок = порядок показа по фазам')}<div class="slot">${[1, 2, 3].map(i => fchip({ kind: 'image', thumb: `linear-gradient(135deg,#${i}a5a7a,#7a2a${i}a)`, name: `p${i}.jpg` })).join('')}${fchip({ state: 'empty', label: 'картинка' })}</div>`)}`,
  right: `${fld('Слово ответа', text('ТИХИЙ ОКЕАН', ''), { help: 'Определение — текст вопроса слева. Несколько слов — через пробел, он сохранится (нужен для разбивки на группы букв).' })}${sect('Открытые буквы в фазе 1', `${ph('Тапни буквы, видимые залу сразу (обычно 1–2).')}<div><span class="wordgrp">${['Т', 'И', 'Х', 'И', 'Й'].map((c, i) => `<button type="button" class="tile${i === 0 ? ' open' : ''}">${c}</button>`).join('')}</span><span class="wordgrp">${['О', 'К', 'Е', 'А', 'Н'].map((c, i) => `<button type="button" class="tile${i === 3 ? ' open' : ''}">${c}</button>`).join('')}</span></div>`)}`,
  changes: ['Открытые буквы — тапабельные плитки 40 px, слова разбиты на группы.', 'Картинки 2–4 — файл-чипы с миниатюрами; подсказка в одну строку.'],
  map: [['Картинки 2–4', 'блок «Картинки»'], ['Слово ответа', 'поле справа + «?»'], ['Открытые буквы фазы 1', 'плитки']] })
const qAna = qsWin({ id: 'q-ana', title: 'Вопрос · скрэмбл', sub: 'anagram · фраза и плитки', n: 3, round: 'Скрэмбл',
  left: `${fld('Подсказка к фразе', text('Город в России', 'необязательно'))}${sect('Картинка (необязательно)', `<div class="slot">${fchip({ state: 'empty', label: 'картинка' })}</div>`)}`,
  right: `${fld('Фраза-ответ', text('Великий Новгород', ''), { help: 'Буквы перемешиваются на плитках. Цифры, дефисы и знаки стоят на своих местах. Ё на экране остаётся Ё, в проверке Ё = Е. Проверка точная: опечатка = неверный ответ.', helpTitle: 'Скрэмбл' })}${sect('Плитки · 14', `<div class="tiles">${'ЕОГРВКИЛДОНВОР'.split('').map((c, i) => `<button type="button" class="tile${i === 2 ? ' sel' : ''}">${c}</button>`).join('')}</div>${ph('Тапни две плитки — поменяются местами.')}`, `${btn('Перемешать', { icon: 'shuffle', ghost: true, tip: 'Перемешать заново' })}`)}<div class="hintline bad-t" data-vg="anaerr" hidden>${I('warn', 'sm')}Первая буква фразы стоит первой — перемешай.</div>${sect('Клетки на экране', `<div><span class="wordgrp">${'ВЕЛИКИЙ'.split('').map(() => '<span class="tile empty"></span>').join('')}</span><span class="wordgrp">${'НОВГОРОД'.split('').map(() => '<span class="tile empty"></span>').join('')}</span></div>`)}`,
  changes: ['Плитки, подсказка про обмен, причина невалидного перемешивания и клетки экрана — в одном блоке; «Перемешать» — в заголовке блока.'],
  map: [['Подсказка, картинка', 'левая колонка'], ['Фраза-ответ + «?»', 'поле справа'], ['Плитки, перемешать', 'блок «Плитки»'], ['Клетки на экране', 'нижний блок']] })
const qCross = qsWin({ id: 'q-cross', title: 'Вопрос · кроссворд', sub: 'crossword · слово в сетку', n: 2, round: 'Кроссворд',
  left: `${fld('Определение (текст вопроса)', '<textarea id="{{id}}" rows="2">Столица России</textarea>')}`,
  right: `${fld('Слово (ответ в сетке)', text('МОСКВА', ''), { help: 'Определение — текст вопроса слева. Пробелы и дефисы убираются автоматически: «Куала-Лумпур» → «КУАЛАЛУМПУР».' })}`,
  changes: ['Два поля: определение и слово; нормализация слова — в «?».'], map: [['Определение', 'текст вопроса'], ['Слово в сетку', 'поле справа']] })
const qX2 = qsWin({ id: 'q-x2', title: 'Вопрос · ×2', sub: 'thematic_x2 · финальный вопрос-тема', n: 4, round: 'Тематический ×2',
  left: `${fld('Текст вопроса', '<textarea id="{{id}}" rows="2">Назовите страну по контуру</textarea>')}`,
  right: `${chk('Это финальный вопрос-тема (×2)', true, { help: 'Очки за него удваиваются.' })}${fld('Правильный ответ', text('Италия', ''))}`,
  changes: ['Одна галочка и ответ.'], map: [['«Финальный вопрос-тема (×2)»', 'галочка'], ['Правильный ответ', 'поле']] })
export default [q1, q2, qRebus, qFour, qAna, qCross, qX2]
