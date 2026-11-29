# Аудит сквозных компонентов Quiz Party (версия 10.77, 28.11.2026)

Автор — субагент-архитектор. Метод: чтение кода и grep по `src/` (без `labs/`, без `__tests__`).
Рендер НЕ запускался — все утверждения о «виде» по коду, не по кадрам. Цифры и строки лично мной
(координатором) НЕ перепроверены: перед каждым этапом пересчитывать grep-ом.

Темы (`types/quiz.ts:8`): `classic` (киберпанк), `new_year`, `potter` (Magic), `ny_book`, `ny_home`, `enchanted_forest`.

## 1. Карта «элемент — где живёт»

Обозначения: **С** — один сквозной компонент/класс; **К×N** — N копий разметки; **Т** — тема своей веткой JSX внутри общего экрана; **М** — отдельный мир (своя сцена).

| Элемент | Сквозной компонент | Копии / ветки (файл:строка) | Итог |
|---|---|---|---|
| Колонка «ОТВЕТЫ КОМАНД» (проектор) | `components/screens/TeamAnswers.tsx` | дословная копия `pages/HostScreen.tsx:1993-2018` (ShowAnswers) | **К×2** |
| Экран правильного ответа | `components/screens/AnswerScreen.tsx` | `HostScreen.tsx:1902-2022` (ShowAnswers); `pages/rounds/ForestAnswers.tsx` | **К×2 + М** |
| Плашка «ПРАВИЛЬНЫЙ ОТВЕТ» | `components/screens/AnswerPlate.tsx` | голая разметка `.answer-label`+`.answer-main`: `HostScreen.tsx:1952`, `JeopardyRound.tsx:359-360`, `MelodyRound.tsx:698-699, 742-743`, `ManualLayout.tsx:104-105`, `AnswerScreen.tsx:66` | **С + К×6** |
| Шкала «длина ответа → кегль» | — | `AnswerPlate.tsx:40`, `JeopardyRound.tsx:360`, `MelodyRound.tsx:79` `lenStep`, `lib/media.ts:102` `lenClass`, `ny/book/answerPlate.ts` | **К×5** |
| Пояснение к ответу | `ny/book/BookNote.tsx` (только Книга) | выбор `isBook ? BookNote : .answer-note`: `HostScreen.tsx:1972`, `AnswerScreen.tsx:46`, `RevealRound.tsx:197`, `AnagramRound.tsx:225` (свой `.an-res-note`), `ManualLayout.tsx:112` | **К×5** |
| Имя команды (цвет + значок + имя) | `components/TeamMark.tsx` — только значок | inline `style={{color}}` + `{icon && <TeamMark/>}`: `AdminPage.tsx:909,1039,1086,1214,1379,1498,1866,2197`; БЕЗ значка: `AdminPage.tsx:1595,1984,2328,2362`, `HostScreen.tsx:1742,2008,2233-2234,2606`, `JeopardyRound.tsx:379`; `PlayerPage.tsx:1307,1392`; `AnagramRound.tsx:180,211,221,542`; `HomeScene.tsx:91`; `BookScene.tsx:162`; `BookResults.tsx:30`; `HostScreen.tsx:352`. Лес: значков нет вообще | **К×~20** |
| Плитка-свиток команды «Книги» | `ny/book/BookTeamCard.tsx` | 16 вызовов с ручным `ch` (`HostScreen.tsx:1740,1998,2234,2552,2604,2628,2656`; `BlitzRound.tsx:47,174`; `JeopardyRound.tsx:380`; `MelodyRound.tsx:634,648`; `TeamAnswers.tsx:30`; `BookGroupsModal.tsx:47`; `BookLobby.tsx:34`; `AnagramRound.tsx:170`) | **С**, размер — копии |
| Плашка «Р1 · ВОПРОС N / M» | CSS-класс | разметка ×7: `QuestionScreen.tsx:216`, `AnagramRound.tsx:376,485`, `RevealRound.tsx:203,232`, `AnswerScreen.tsx:57`, `HostScreen.tsx:1907`; повтор `HostScreen.tsx:1013`; Лес `SprintScene.tsx:215`. Три формата | **К×7, 3 формата** |
| Номер раунда `.round-badge` | CSS-класс | `HostScreen.tsx:427, 451, 465` | **К×3** |
| Таймер вопроса | `components/Timer.tsx` | в обход: `JeopardyRound.tsx:352-354`, `MelodyRound.tsx:612-619`, `BlitzRound.tsx:48`, `SprintRound.tsx:67`; Лес — `forest/useTimer.ts` + `stage1/timers.tsx` | **С + К×4 + М** |
| «Сейчас» с тиком | `lib/serverClock.ts` | свой `setInterval(setNow(serverNow()))` ×8: `AdminPage.tsx:1063,1955,2312`, `BlitzRound.tsx:80`, `RaceRound.tsx:86`, `MelodyRound.tsx:138`, `PlayerPage.tsx:1113`, `RevealRound.tsx:98` | **К×8** (нет `useNow`) |
| Заголовок раунда | `Title` в `HostScreen.tsx:757` | `BookRoundTitle.tsx`, ветка new_year в `Title`, `Deco` `HostScreen.tsx:173-175`, Лес `ForestRoundIntro` | **Т×3 + М** |
| Правила раунда | `components/RulesFrame.tsx` | тернарники `minScale`/`delay` `HostScreen.tsx:481-485`; Лес `ForestRules` | **С + М** |
| Модалка на свитке | `ny/book/ScrollModal.tsx` | содержимое — ветки `ny_book`: `MelodyRound.tsx:612,634,648,678,707,724,747`, `JeopardyRound.tsx:352,380` | **С**, содержимое **Т×9** |
| «СОСТАВЫ КОМАНД» | — | `GroupsModal` `HostScreen.tsx:903` → `BookGroupsModal.tsx`; Лес — своя в `ForestLobby` | **К×3** |
| Плитка варианта `.choice-plate` | CSS-класс | JSX ×6: `QuestionScreen.tsx:317,326`, `AnswerBody.tsx:90,113,173`, `ManualLayout.tsx:20`; CSS — 14 файлов, 136 правил | **К×6, CSS×14** |
| Кнопки ведущего `.host-actions` | CSS-класс | разметка ×23 в `HostScreen.tsx` | **К×23** |
| Лобби | — | classic/new_year/potter inline `HostScreen.tsx:~341-360`; `ny/NyLobby.tsx` → `BookLobby`/`HomeScene`; Лес `ForestLobby` | **К×3 + М** |
| Промежуточное табло | — | `HostScreen.tsx:2192-2250`; Книга `BookInterim`; Лес `ForestBoard` | **К×2 + М** |
| Финал | — | `FinalCinematic` (цвета киберпанка зашиты: `FinalCinematic.tsx:53,376,670`, темы не знает); таблица + `fireworks` `HostScreen.tsx:2504`; Книга `BookFinal`/`BookRecap`; Лес `ForestFin` | **К×2 + М** |
| Медали | `AwardMedal.tsx`/`FinMedal.tsx` | — | **С** |
| Телефон игрока | `PlayerPage.tsx` | тема только в CSS: ny_book 81 правило, ny_home 15, potter 13, остальные 0 | **С** |
| Админка | без тем (осознанно) | дубли строк «ВОПРОС N / M» `AdminPage.tsx:883,1009`; хардкод цветов `:844,905,1034,1078,1085,1904,1925` | — |

Хорошие образцы: `Timer`, `AnswerPlate`, `TeamAnswers`, `ScrollModal`, `RulesFrame`, `TeamMark`, `AwardMedal`, `PlayerPage`.

## 2. Проблемные места по числу мест правки

| # | Что | Мест правки | Тип |
|---|---|---|---|
| 1 | `.choice-plate` | 6 JSX + 136 CSS-правил в 14 файлах (в `41-ny-book.css` 57 правил, стр. 106–1659, `.key` переопределён ≥3 раз, часть через `!important`) | дубль CSS по темам |
| 2 | Имя команды | ~20 JSX-копий, 4 потеряли значок, у Леса значков нет | дубль разметки |
| 3 | Кнопки `.host-actions` | 23 копии в HostScreen | дубль разметки |
| 4 | `41-ny-book.css` | 1663 строки, 216 `!important`, 184 hex + 203 rgb; селекторы под механику (`.fin` 116, `.an-` 100, `.mel-` 98, `.bz-` 53, `.jp-` 50, `.info-` 42) | селекторы под экран |
| 5 | Хардкод пергамента Книги | `#fbf3e2` ×13, `#fffdf6` ×11, `#fffaf0` ×11, `#b9a77f` ×10, `#2f7a47` ×9 (это `--ok`), `#f6e8c8` ×8… | хардкод цвета |
| 6 | Проверки темы в JSX | `theme === 'ny_book'` ≈50 (HostScreen 44, MelodyRound 13, QuestionScreen 11, AnswerScreen 9) + 46 протяжек `book` пропсом | тема-ветки в экране |
| 7 | Плашка «ВОПРОС N/M» | 7 копий, 3 формата | дубль разметки |
| 8 | Тики «сейчас» | 8 копий `setInterval` | дубль логики |
| 9 | Плашка ответа в модалках | 4 копии мимо `AnswerPlate` + 5 шкал длины | дубль разметки |
| 10 | Пояснение | 5 копий выбора | дубль разметки |
| 11 | Экран ответа | `ShowAnswers` ≈120 строк копией `AnswerScreen`+`TeamAnswers` (опасно: предпросмотр ≠ прод) | дубль разметки |
| 12 | Прототип-флаги Книги | `?bkfin` (26 правил `bk-fin-v1..3`), `?bktm`, `?bkteam`, `?bkfont`/`?bkqn`/`?bkrules` (`ny/book/copy.ts`) — ≥39 вариантных правил | варианты в проде |
| 13 | Вероятно мёртвые ветки | `HostScreen.tsx:2234`, `:2552`, `:2673` — **проверить** | мёртвый код |
| 14 | Хардкод цветов в TSX | `FinalCinematic.tsx` ×6, `IntroScreen.tsx` ×5, `HostScreen.tsx:2504`, `ConnectionDot.tsx`, редактор | хардкод |
| 15 | Лес | ≈1150 строк своего CSS, ≈700 hex, `var(--accent)` только в `stage3/crossword.css` | отдельный мир |

## 3. Проверка тем

### 3.1 Токены
- `--accent/--accent2/--glow` объявлены для всех тем (`01-base.css`, `14`, `33-magic-tokens.css`, `41-ny-book.css`, `43-ny-home.css`, `44-forest-shell.css`).
- Книга живёт на двух поколениях токенов: `--bk-*` (39) и `--nb-*` (7 алиасов, 191 использование) — слой совместимости, убрать.
- Литералы рядом с токенами — см. п.5 выше. Совпадение `#2f7a47` и `--ok` по всем местам не проверено.

### 3.2 Матрица «экран/механика × тема»
О — общий компонент (тема только CSS); Т — ветка JSX внутри общего; К — своя копия; М — своя сцена; ? — не проверено.

| Экран / механика | classic | new_year | potter | ny_book | ny_home | forest |
|---|---|---|---|---|---|---|
| Лобби | О | О | О | К | К | М |
| Составы команд | О | О | О | К | О | М |
| Заставка: заголовок | О | Т | Т | К | О | М |
| Заставка: правила | О | О | О | О | О | М |
| Вопрос | О | О | О | Т | О | М |
| Таймер | О | Т | Т | Т | О? | М |
| Ответ (обычный) | К | К | К | К+Т | К | М |
| Колонка ответов | К×2 | К×2 | К×2 | К×2 | К×2 | М |
| Пояснение | К | К | К | Т | К | М |
| Табло | О | О | О | К | О | М |
| Финал | О | О* | О* | К | О* | М |
| Блиц | О | О | О | Т | О | М |
| Своя игра | О | О | О | Т | О | М (предпросмотр — классика) |
| Мелодия | О | О | Т | Т×13 | О | М (предпросмотр — классика) |
| 3 попытки | О | О | О | Т | О | М |
| Скрэмбл | О | О | О | К | О | М |
| Кроссворд | О | О | О | Т | О | М |
| Скачки | О | О | О | Т? | О | ? |
| Телефон | О | О | О | О | О | О |
| Предпросмотр | = боевому | = | = | = | = | **≠** для Своей игры/Мелодии/ответа |

\* финальная заставка с цветами киберпанка во всех темах, кроме Леса.

## 4. План доработок (каждый этап — отдельная версия)

Общая проверка: эталонные кадры до правки (`e2e/book/regress.sh before`, `shoot.cjs`), после — `after` + `regress-compare.py`, разница 0 (кроме этапов с намеренной сменой вида); замеры `getBoundingClientRect`; `tsc`, `eslint`, `vitest` (сверить число), `vite build`; бамп версии (две строки); HANDOFF; `reviewer` на дифф перед деплоем.

| Этап | Что | Размер | Риск для игры |
|---|---|---|---|
| 0 | Тест-реестр `src/test/componentRegistry.test.ts`: падает при новой копии `answer-label`/`team-answers`/`qnum`/inline цвет рядом с `TeamMark` вне списка разрешённых файлов | S | нет |
| 1 | `ShowAnswers` → `AnswerScreen`; колонка → `TeamAnswers` (проп `revealed`); удалить копию | M | средний (самый частый экран) |
| 2 | `components/TeamName.tsx`, замена ~20 копий; значок вернуть в админке/табло/финале (вид меняется — согласовать) | M | низкий |
| 3 | `<AnswerNote>`, `<QuestionBadge>`, `<HostActions>`, `useNow` | M | низкий |
| 4 | Плашка ответа в модалках «Своей игры»/«Мелодии» → `AnswerPlate`; одна шкала длины | S–M | средний |
| 5 | Таймер в модалках через `Timer variant="modal"` | S | средний |
| 6 | По решению ведущего удалить проигравшие `?bk*` варианты | S | низкий |
| 7 | Токены пергамента `--bk-paper-1..4`, убрать `--nb-*` | M | низкий при регрессе |
| 8 | `.choice-plate`: `<ChoicePlate>` + свести CSS Книги в один блок, снять `!important` по одному | L | высокий — последним |
| 9 | Лес: `TeamMark`, общая логика таймера, лесной предпросмотр | M–L | средний |
| 10 | Финал и `IntroScreen` — цвета из `var(--accent)` | S | низкий (вид меняется) |

Решить ведущему до старта: (а) выбранные варианты по каждому `?bk*`; (б) единый формат «Р1 · ВОПРОС N / M»; (в) значок команды в админке и на классическом табло; (г) Лес — общий набор компонентов или отдельный мир.

## 5. Планирование
- Бэклог: GitHub Issues + Projects. Метки: `ui-dedup`, `theme:<id>`, `surface:projector|admin|player|editor`, `risk:live`.
- Формат задачи: «Элемент → сколько копий (файл:строка) → во что сводим → как проверяем → что меняется на вид».
- Приоритет = (число мест правки) × (как часто элемент на экране за вечер); риск для игры — понижающий множитель.
- Ритм: один этап — одна версия, не больше одного рискового этапа между играми.
- Карта, которая не устаревает: источник правды — тест-реестр этапа 0; плюс скрипт `scripts/ui-dup-report.mjs` (правил на класс по файлам, `theme ===` по файлам, hex по файлам).

## Что не проверено
- Ни одного рендера; «вид меняется/не меняется» — по коду.
- `src/forest/*` прочитан поверхностно.
- Мёртвость веток `HostScreen.tsx:2234/2552/2673` — по чтению потока.
- Темизация «Скачек» в Лесу и `ny_home`, спринт в Книге — не проверено.
