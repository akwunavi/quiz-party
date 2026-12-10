# CLAUDE.md — инструктаж для Claude Code

Этот файл читается автоматически в начале каждой сессии. Он не описывает
архитектуру «вообще» — он про то, как здесь принято работать и на чём тут
уже обжигались. Подробности живут в `HANDOFF.md` (старые разделы §3h…§3cy и 0a/0b — в `docs-dev/history/`, оглавление в HANDOFF); **прочитай его целиком
перед первой правкой** — там разбор каждой ловушки.

Правило про сам файл: тот, кто вносит изменение, обновляет `HANDOFF.md` в
том же коммите. Устаревшая память хуже отсутствующей — ей верят.

---

## 1. Что это

Живая викторина для вечеринок в баре. Ведущий — один человек, он же
разработчик, тестировщик и автор вопросов. Играют команды: с телефонов
(`play_mode: online`) или на бумаге (`paper`).

Одновременно работают четыре поверхности:

- **Проектор** (`src/pages/HostScreen.tsx`) — то, что видит зал;
- **Админка** (`src/pages/AdminPage.tsx`) — пульт ведущего с телефона;
- **Телефон игрока** (`src/pages/PlayerPage.tsx`) — приём ответов;
- **Редактор** (`src/pages/editor/*`) — подготовка пакетов между играми.

Ошибка здесь стоит не «упавшего теста», а испорченного вечера у полного
бара людей, причём чинить некому: ведущий в этот момент стоит с
микрофоном. Отсюда весь тон этого файла.

## 2. Стек

React + TypeScript + Vite, Supabase (**только REST-поллинг, без
вебсокетов** — их режут мобильные операторы у части гостей), GitHub Pages,
тесты на Vitest.

Ключевые модули:

| файл | за что отвечает |
|---|---|
| `lib/totals.ts` | подсчёт баллов, ветка на КАЖДУЮ механику |
| `lib/scoring.ts` | формулы очков |
| `lib/flow.ts` | маршрут после раунда (табло, перерыв, финал) |
| `lib/blitz.ts` + `blitzState.ts` + `blitzApi.ts` | блиц целиком |
| `lib/answerQueue.ts` | очередь ответов с ретраями |
| `lib/ratings.ts` | оценки вопросов командами |
| `lib/devSeed.ts` | режим репетиции (`?dev=1`) и сверка начислений |
| `lib/jeopardyRef.ts` | ключ ответа на плитку «Своей игры» (оба формата) + состояние открытой плитки |
| `lib/jeopardyActions.ts` | открыть/закрыть плитку — общее для проектора и пульта |
| `lib/melody.ts` + `melodyActions.ts` | стадии мелодии: чистые переходы + условия (`guardMelody`/`melodyMatches`) и запись (`updateMelody`/`melodyClick` — CAS через `sessionBag.ts`, `saveMelody` — только для «Своей игры» и осознанного жёсткого сброса, HANDOFF §3bw) |
| `lib/melodyStars.ts` + `hooks/useEnsureMelodyStars.ts` + `components/MelStar.tsx` | «звёздные плитки» мелодии: набор в `melody.stars`, пишется один раз через CAS; множитель применяет `gradeMelody` внутри CAS (stake уже умножен, `totals.ts` не знает про звёзды) — 10.88, HANDOFF §3gp |
| `lib/melodyJudge.ts` | автопроверка ответа на трек «Угадай мелодию» (10.113, план `docs-dev/plans/2026-12-06-remote-play.md`, HANDOFF §3gu): чистая логика без сети/часов — `foldText`/`tokens`/`soundKey` (латиница и кириллица в один «ключ звучания»: Pink=Пинк, Queen=Квин; Michael≠Майкл — для этого `accept`), `damerau`, `judgeMelody(answer, {correct, accept}, {parts}) → ok\|maybe\|miss + причина` (ok — только строго; пограничное — maybe), `judgeAnswerLate`, `suggestVariants` и `variantCollisions` для редактора. Данные: `tracks[].accept`, `autoJudge`/`judgeParts` раунда (Б2: редактор `pages/editor/MelodyVariants.tsx`, `validate.ts`, `roundRules.ts`, предпросмотр `answering-check`). Игра пока НЕ подключена (этап Б3) |
| `lib/duel.ts` + `duelAuction.ts` + `duelSchedule.ts` + `duelJudgeFlow.ts` | «Дуэль мелодий» (`melody_duel`, 10.125, план `docs-dev/plans/2026-12-07-melody-duel.md`, HANDOFF §3hd), **этап 1: только чистая логика + подсчёт, игра НЕ подключена**. `duelAuction` — торг (ставки 1…10 строго вниз, «Пас» только после первой ставки, итог/очередь `[победитель, продержавшаяся дольше, …]`, тройка по кругу); `duelSchedule` — круги (первый 1–2/3–4 по баллам на начало раунда, дальше по очкам раунда без повтора соперника, нечётное — тройка слабейших, жребий приходит как `rng`); `duel` — переходы `melody.duel` (каждый возвращает новое состояние или null = нечего писать; `duelOf` сверяет раунд/игру; строки для подсчёта `q-duel-<раунд>-<трек>`); `duelJudgeFlow` — вердикт автопроверки (`melodyJudge`) для дуэли. `scoreDuel` (зажим stake 1–2, БЕЗ отката на autocheck) — ветка в ОБЕИХ функциях `totals.ts` |
| `lib/duelActions.ts` + `duelPool.ts` + `questionPool.ts` | «Дуэль мелодий», **этап 2: запись и банк, экраны НЕ подключены** (10.126, HANDOFF §3hd): `updateDuel`/`duelClick` — обёртка над `updateMelodyBag` с `guardSession` (тот же раунд и игра на КАЖДОЙ попытке CAS) и условием «откуда жали» (трек/стадия/ход/число ставок); `ensureDuelSeed`, `openNextMatch`, `duelBidAction`, `foldPhoneBids` (ставка с телефона = строка `q-duel-<раунд>-<трек>-bid`, `duelFoldBids`), `duelUndoAction`, `startDuelSnippet`/`duelSnippetDone`, `autoJudgeDuel`/`gradeDuel`/`passDuel` (CAS → только потом `patchAnswer`/`upsertAnswers`), `overrideDuelMiss` (вторая взяла очко → `'taken'`, решение 5), `markDuelAfterTheFact`, `healDuelWin`, `finishDuelRound` (`patchSessionFrom` + банк после перехода). Банк: `questionPool.ts` — общее с `blitzPool.ts` (запросы, `questionKey`), `duelPool.ts` — рубрика «ДУЭЛЬ МЕЛОДИЙ» (`melody_duel`): возвращается всё неугаданное, угаданное убирается, `?dev=1` — ничего |
| `pages/rounds/DuelRound.tsx` + `lib/duelView.ts` + `hooks/useEnsureDuelSeed.ts` + `styles/parts/54-duel-round.css` | «Дуэль мелодий», **этап 3: экран проектора** (10.127, HANDOFF §3hd): 16:9-сцена `.duel-stage` (все размеры в `cqw` от ширины сцены, `.duel-board` — контейнер `size`), баннер темы, карточки команд по бокам циферблата (пара) или три равные карточки под уменьшенным циферблатом (тройка), циферблат-секундомер, шкала отрывка, монета «+N» в карточку победителя. `duelView` — чистая модель экрана из `DuelState`; проектор пишет ТОЛЬКО через `duelActions`: сев состояния (`useEnsureDuelSeed`, баллы на начало раунда — свежим чтением всех ответов), отрывок + точка старта + дедлайн ответа ОДНОЙ записью (`duelSnippetDoneAt`), «Пас» по истёкшему времени без ответа (+3 с запаса на опрос), разбор ставок с телефонов (`bidMode: phones`), кнопки ведущего (`Стартуем!`/`К торгу`/`Дальше`/`Завершить раунд`). Пульт/телефон/редактор — этапы 4–6; в админке и на телефоне стоят заглушки. `DuelSettings.answerSec` (по умолчанию и минимум 20) |
| `lib/duelAdmin.ts` + `hooks/useDuelAutoJudge.ts` + `pages/admin/DuelControls.tsx` + `styles/parts/55-duel-admin.css` | «Дуэль мелодий», **этап 4: пульт ведущего** (10.128, HANDOFF §3hd): `duelAdmin` — чистые решения (лента стадий `duelStep`, главная кнопка `duelMain`, сетка ставок `duelBidChoices`, «всё-таки верно» `duelOverrideTeams`, время ответа, `duelNeedsHeal`); `useDuelAutoJudge` — автопроверка + автопередача хода после промаха + починка, ОДНА на проектор (сразу) и пульт (запасной путь с задержкой); `DuelControls` — ставки вслух (одна сетка цветом команды, «Пас»/«Отмена», «Закрыть торг» = остальные пасуют), панель ответа, ✓/✗, настройки на теме (`DuelState.over`: время на ответ и режим торга — запись `setDuelOver` без «откуда жали» по стадии). После КАЖДОГО нажатия пульт перечитывает сессию (`fresh`): опрос раз в 2 с отставал бы от быстрого ввода ставок, и защита `sameSpot` отклоняла бы вторую ставку подряд |
| `lib/duelPlayer.ts` + `pages/player/DuelPlayer.tsx` + `styles/parts/56-duel-player.css` | «Дуэль мелодий», **этап 5: телефон игрока** (10.129, HANDOFF §3hd): чистые решения экрана `duelPlayerScreen` (какой экран по стадии: ждём / тема / ставка / слушайте / ответ / «не угадали» / разбор / «не ваша пара»), `duelBidSubmitted` (ставка уже ушла: строка на сервере / очередь / недавняя отправка на том же числе ставок), `duelBidProblem` (подсказка вместо мёртвой кнопки), `duelAutoSubmit` (на нуле уходит набранное), черновик с ключом ВНУТРИ значения (`qp-answers-duel-draft`). Телефон пишет ТОЛЬКО две строки через `answerQueue`: ставку `q-duel-<раунд>-<трек>-bid` (режим `bidMode: 'phones'`) и ответ `q-duel-<раунд>-<трек>`; таймер — по серверному `d.deadline`. Текст ответа соперника не показывается никогда; правильный ответ после разбора — только если он есть в пакете игрока (на защищённой базе его там нет, HANDOFF §3hd) |
| `lib/duelEditor.ts` + `lib/previewDuel.ts` + `pages/editor/DuelEditor.tsx` + `styles/parts/57-editor-duel.css` | «Дуэль мелодий», **этап 6: редактор и предпросмотр** (10.130, HANDOFF §3hd): `duelEditor` — шаблон нового раунда (`DUEL_ROUND_DEFAULTS`, `autoJudge: true` — рекомендация, решение ведущего не принято), границы настроек `DUEL_LIMITS`/`fitDuelSetting` (время на ответ ≥ 20 с, торг 2–30, кругов 1–20: записывается ближайшее допустимое, подсказка ОБЪЯСНЯЕТ почему), проверки трека/тем/числа треков/вариантов; `previewDuel` — подставное `melody.duel` по семи стадиям макета для боевого `DuelBoard` (`preview`: ни звука, ни записи); `DuelEditor` — настройки и строки треков (один трек = один вопрос раунда: тема `question_text`, звук `media.question[0]`, ответ `answer.correct`, `accept`; варианты — общий `MelodyVariants`), банк `takeDuelFromBank`. Ветки в `validate`/`roundRules`/`roundMeta`/`duration`/`roundTile`/`questionFields`/`pptxExport`/`devSeed`/`previewState`/`QuestionPreview`; стенд `e2e/editor/duel.mjs` |
| `lib/afterRound.ts` | ЕДИНЫЙ маршрут после раунда (`afterRoundPlan`): пульт и «Дуэль» зовут его, не копируют (слайды, `nav`/штраф за ставки) — 10.132, HANDOFF §3hd «правки ревью». Там же: повтор записи при сбое сети (отрывок/«Пас»/сев), `voided` — отменённые ставки с телефона, аварийное «Завершить дуэль» |
| paper-режим дуэли (10.131, HANDOFF §3hd, этап 7) | `duelSettingsOf(…, paper)` — торг только вслух; проектор НЕ делает автопас по времени; «всё-таки верно» без строки ответа (`OverrideTarget`, строка «(вслух)» создаётся после CAS); `PaperScores` предупреждает, что `q-paper` заменит счёт дуэли; миграция 0021 (`answer.accept` скрыт от телефонов) — ТОЛЬКО файл, прогнать вручную; стенд `e2e/melody-duel/duel-paper-check.cjs` |
| `lib/mazeGen.ts` + `maze.ts` + `mazeView.ts` + `mazeJudgeFlow.ts` | «Лабиринт» (`maze`, 10.133, план `docs-dev/plans/2026-12-09-maze.md` — РАЗДЕЛЫ 12/12а приоритетнее остального, HANDOFF §3he), **этап 1: только чистая логика + подсчёт, игра НЕ подключена**. `mazeGen` — лабиринт выводится из сидов (в состоянии лежат только `seed`/`teamSeeds`/факты ходов): профиль развилок от (seed, i) общий → одинаковая сложность, геометрия/цифры дверей от `teamSeed`; карта строится ОДИН раз на 30 развилок (извилистая самонепересекающаяся дорога по холсту 100×56, тупики-коридоры с изгибами и отростками), а лабиринт на N — её обрезка (стабильность префикса по построению, 10.134, HANDOFF §3he); `mazeSignature` по готовой сетке (BFS), запасная «прямая» раскладка (в замерах 0 из 1000); `maze` — переходы `melody.maze` (каждый возвращает новое состояние или null; исходы `forward`/`dead`/`miss`: неверный ответ НИЧЕГО не закрывает, закрывается только дверь-тупик после верного), `mazeSettingsOf`, `mazePlaces`/`mazeScores`, `fitMazePathLen`; `mazeView` — туман (`mazeVisible`) и модель экрана БЕЗ N и пипсов; `mazeJudgeFlow` — автопроверка по ходу. Очки раунда в подсчёт идут строкой `q-maze-res-<раунд>` (`stake` 0…100, ветка `scoreMazeRound` в ОБЕИХ функциях `totals.ts`, `q-maze-res-` в `isServiceRef`) |
| `lib/mazeActions.ts` + `mazePool.ts` + `startScores.ts` | «Лабиринт», **этап 2: запись и банк, экраны НЕ подключены** (10.135, HANDOFF §3he): `mazeActions` — копия каркаса `duelActions`: `updateMaze`/`mazeClick` (CAS через `updateMelodyBag` + `guardSession` + `sameSpot` по стадии/ходу/команде/двери), `ensureMazeSeed(Fresh)` (сев ОДИН раз, rng внутри CAS-функции), `openMazeTurn`/`finishMazePreview`/`skipMazePreview` (показ карты перед ПЕРВЫМ ходом команды, `previewSec`, 12в), `chooseDoor`, `foldPhoneDoor` (строка `q-maze-<раунд>-<ход>-door`, `voided`), `mazeUndoChoiceAction`, `startMazeListen`/`mazeListenDoneAt`, `gradeMaze`/`passMaze`/`autoJudgeMaze` (CAS → ТОЛЬКО потом `patchAnswer`/`upsertAnswers`; в строках ходов `stake` НЕТ), `overrideMazeMiss` (ход ушёл → `late`: только строка, позиция не переписывается), `setMazeOver` (в `done` после CAS переписывает итоги), `writeMazeResults`/`healMazeResults` (строка-итог `q-maze-res-<раунд>` одним upsert, чистые `mazeResultRows`/`mazeResultsStale` — в `maze.ts`), `finishMaze` (аварийное), `finishMazeRound` (CAS в `done` → итоги → навигация `afterRoundPlan` → банк; сбой итогов — читаемая ошибка и НЕ уходить). `mazePool` — рубрика «ЛАБИРИНТ» (`maze`), общий `poolToReturn` вынесен в `questionPool` (`duelToReturn` — его реэкспорт); `startScoresOf` вынесен в `lib/startScores.ts` (хук дуэли реэкспортирует). Миграция 0022 (`q-maze-res-` — служебный префикс триггера 0018) — ТОЛЬКО файл, необязательная, прогнать вручную **Paper (10.140, этап 7, HANDOFF §3he)**: выбор двери только вслух (`chooseDoor` с пульта), проектор НЕ пасует по времени ответа (`paper` в условии эффекта автопаса `MazeRound`, страж — `maze-round-source.test.ts`), модалка проектора вместо «•••» с курсором — значок микрофона `.mz-mic`, ✓ вслух и «Всё-таки верно» без строки создают «(вслух)» ПОСЛЕ CAS, `PaperScores` предупреждает про замену `q-paper`; стенд `e2e/maze/maze-paper-check.cjs` |
| `pages/rounds/MazeRound.tsx` + `components/maze/MazeTable.tsx` + `lib/mazeScene.ts` + `pages/rounds/maze/MazeModal.tsx` + `hooks/useGrowFrom.ts`/`useModalPresence.ts`/`useEnsureMazeSeed.ts`/`useMazeAutoJudge.ts` + `styles/parts/58-maze-round.css` | «Лабиринт», **этап 3: экран проектора** (10.136, HANDOFF §3he): всегда в классике (`.mz-board.theme-classic` внутри любой темы), голографический стол — `perspective`+`rotateX`, камера только `transform`, стены растром на канвасе, туман маской, маяки-цифры ставятся ТОЙ ЖЕ проекцией (`mazeScene.ts`, единственное место математики сцены); режим `lite` (`?lite=1`, авто при кадре > 40 мс). Модалка вопроса — `ScrollModal kind="mz"`, растёт из цифры-маяка и сворачивается обратно (`useGrowFrom`, `--qt-dx/--qt-dy`; общий с «Своей игрой»), оверлей `z-index: 60` ниже `.host-actions` (70). Пишет только через `mazeActions`, эффекты с записью/звуком начинаются с `if (preview || …)`. Пульт/телефон/редактор/paper — этапы 4–7; стенд `e2e/maze/maze-check.cjs` (порт 7611, `QP_MAZE=1`) |
| `lib/mazeAdmin.ts` + `pages/admin/MazeControls.tsx` + `styles/parts/59-maze-admin.css` | «Лабиринт», **этап 4: пульт ведущего** (10.137, HANDOFF §3he): `mazeAdmin` — чистые решения (лента стадий `mazeStep`, номер круга `mazeCircle` = ходы команды + 1, главная кнопка `mazeMain`, сетка дверей `mazeDoorChoices` — число/цифры как у `forkOf(buildMaze)` (сверено тестом), БЕЗ вида двери вперёд/тупик; «всё-таки верно» `mazeOverrideTarget` — только вердикт-промах этого хода, до ухода хода; настройки `mazeSettingDefs`/`fitMazeSetting`/`mazePatchFor` — границы совпадают с `mazeSetOver`, объяснение в `note` → `useHint`); `MazeControls` — шапка, лента, карточки, двери равными колонками цветом команды (режим `phones`: подпись + запасной выбор за команду), показ карты («Пропустить»), панель ответа (верный — только `SecretAnswer`), ✓/✗, «Всё-таки верно», раскрывающиеся настройки в ЛЮБОЙ стадии (`setMazeOver`), «Завершить лабиринт» (два нажатия), главная кнопка; запасной судья — `useMazeAutoJudge({who: 'admin'})`. После КАЖДОГО нажатия пульт перечитывает сессию (`fresh`, как у дуэли). Стенд `e2e/maze/maze-admin-check.cjs` |
| `lib/mazePlayer.ts` + `pages/player/MazePlayer.tsx` + `styles/parts/60-maze-player.css` | «Лабиринт», **этап 5: телефон игрока** (10.138, HANDOFF §3he): `mazePlayerScreen` (какой экран по стадии: ждём / показ карты «смотрите на экран» / выбор двери (phones: сетка дверей, вслух: «ваш ход») / дверь ушла / пауза / слушайте (поле ответа УЖЕ открыто) / ответ / принят / время вышло / верно / тупик / мимо / вышли / «ходит другая» / итог), `mazePhoneDoors` (цифры из `mazeDoors`, закрытые тупики серые; лабиринта и N на телефоне НЕТ), `mazeDoorSubmitted` (дверь уже ушла: строка на сервере / очередь / недавняя отправка на том же ходе, отмена ведущего `voided` снова оживляет кнопки), `mazeAutoSubmit` (на нуле уходит набранное), черновик с ключом ВНУТРИ значения (`qp-answers-maze-draft`, ключ по ХОДУ). Телефон пишет ТОЛЬКО две строки через `answerQueue`: `q-maze-<раунд>-<ход>-door` и `q-maze-<раунд>-<ход>`, поля `stake` нет; таймер — по серверному `cur.deadline`. Правильный ответ и текст ответа соперников не показываются никогда |
| `lib/mazeEditor.ts` + `lib/previewMaze.ts` + `lib/mazeSeed.ts` + `pages/editor/MazeEditor.tsx` + `styles/parts/61-editor-maze.css` | «Лабиринт», **этап 6: редактор и предпросмотр** (10.139, HANDOFF §3he): `mazeEditor` — шаблон нового раунда (`MAZE_ROUND_DEFAULTS`, `autoJudge: true` — рекомендация, как у дуэли), границы настроек `MAZE_EDIT_LIMITS` = `MAZE_LIMITS` игры, зажим `fitMazeSetting` — это `mazeAdmin.fitMazeSetting` на пустом состоянии (ОДНА копия правил с пультом, тест гоняет весь диапазон против `mazeSettingsOf` и `mazeSetOver`), проверки трека (аудио + верный ответ, ТЕМЫ НЕТ), нехватка треков (`mazeTracksNote`: меньше команды×N — жёстко, меньше ×1,75 — мягко, рекомендация ×2,5; число команд — подсказка `MAZE_TEAMS_HINT` = 3), «только для классики», paper; `previewMaze` — подставное `melody.maze` по девяти стадиям (показ карты · выбор · пауза · отрывок · ответ · верно-вперёд · верно-тупик · неверно · конец) для БОЕВОГО `MazeBoard` с `preview` (в предпросмотре вердикт начинается НЕсвёрнутым — видна вся хореография); `MazeEditor` — настройки (`NumField step={0.5}` для очков) и строки треков (`ed-trow-m ed-trow-maze`, значок файла, ответ `flex: 1`, `MelodyVariants`), банк `takeMazeFromBank`; `mazeSeed` — репетиция чистыми переходами, независимая сверка `expectedMaze` в `devSeedCheck`. Ветки в `validate`/`roundRules`/`roundMeta`/`duration`/`roundTile`/`questionFields`/`exportAnswers`/`previewState`/`QuestionPreview`/`RoundScreen`/`editorApi`/`density`; в `pptxExport` раунд ПРОПУСКАЕТСЯ (как мелодия); стенд `e2e/editor/maze.mjs` |
| `lib/melodyAuction.ts` | «Угадай мелодию»: пять ставок 10·8·6·4·2, «топ-ставка» (2 и 4 с, ОТДЕЛЬНЫЙ лимит на «2 с» и на «4 с» — `topLimit2`/`topLimit4`, старое `topLimit` — на оба; сверх лимита значения засчитывается как 6), гашение одинаковых ставок (первой играет самая малая НЕсовпавшая, остальные по величине и скорости — серверное `accepted_at`). Чистая логика: `normalizeBid`, `melodyAuction`, `applyAuction(cur, ctx, 'close'\|'rebuild')` (закрытие приёма + идемпотентная пересборка + розыгрыш звезды в ОДНОЙ CAS-записи), `withTopOnStart`/`setTopLimit`, `bidView`/`melodyRuleLines`/`melodyVoidNote` (общие тексты экранов), `melodyStakeOnMark` («верно» из общего разбора). Состояние в мешке `melody`: `top`, `lot`, `stars{count,keys,drawn}`; правила выключены (старые пакеты) — порядок и секунды как раньше. 10.91, HANDOFF §3gq |
| `lib/wavReverse.ts` + `reverseAudio.ts` + `reversePlay.ts` | «наоборот» у вопроса (`media.reverse`): декодирование → разворот → WAV-blob; отказ/лимит = тишина, оригинал не играет никогда — 10.88, HANDOFF §3gp |
| `lib/sessionBag.ts` | защищённая (CAS) запись мешка `melody`: read-modify-CAS-retry через `state_rev` + триггер БД (миграция 0014), запасной путь на слепой `patchSession`, если миграция ещё не прогнана — `updateMelodyBag`/`casEnabled`; 4-й параметр `guardSession(snap)` — условие на сессию на каждой попытке, `false` → `skipped` (10.126) (9.61, HANDOFF §3bw) |
| `lib/anagram.ts` | «Скрэмбл» целиком без сети: шаблон клеток, перемешивание, подсказки по таймеру, доска игрока, точная проверка (Ё=Е, опечатки не прощаются), победитель гонки по серверному `accepted_at`; `anagramWordScramble`/`anagramBookCellPlan` — ТОЛЬКО визуальные буквы в клетках слов «Книги» (HANDOFF §3fj) — одна логика для проектора (`pages/rounds/AnagramRound.tsx`), пульта, телефона, `totals.ts` и редактора (HANDOFF §3ca) |
| `lib/reveal.ts` + `revealActions.ts` | «3 попытки»: фазы 1→2→3→разбор, чистые переходы и запись — HANDOFF §3bn (на CAS ещё не переведено — бэклог P2b) |
| `lib/sharedAudio.ts` | общий аудио-элемент «Угадай мелодии»: контроллер вытеснения (`playShared`/`stopShared`/`unlockAudio`, `SharedPlayback` с `isCurrent()/stop()/on()/result`) поверх `AbortController`, а не счётчик поколений — переписан в 9.59 (HANDOFF §3bw) после того, как нашлась настоящая причина гонки (не VPN — `AbortError` из `play()` штатно значит «прервали») |
| `lib/bulldog/*` + `public/bulldog/` | «Скачки бульдогов» на Race V3 (10.41): `config` (D, клички, тайминги T), `phases` (ЧИСТЫЕ фазы от `startedAt`), `bets` (счётчики/очки), `engine` (Race V3 + загрузка собак + `BitmapPool`), `stage` (canvas-сцена), `vendor/*.mjs` (Race V3/P3/адаптер/правила IDLE — копии из ветки библиотеки, sha в `VENDOR.json`, руками не править), каталог ассетов собирается `scripts/bulldog/build-assets.py` — HANDOFF §3dr |
| `lib/bulldog/pawAnchor.ts` | постоянный якорь собаки на тумбе пьедестала (медиана подошвы/центра по клипу IDLE, целые координаты) — раньше якорь брался по кадру и собаки «дрыгались», HANDOFF §3ew |
| `lib/raceActions.ts` | ставки и старт «Скачек»: открыть/старт/«забег окончен» пишутся через CAS (`sessionBag`), повтор идемпотентен; **серверное закрытие ставок — миграция 0017** (`scripts/db-test/race-bets.sh` — проверка на живом PostgreSQL), HANDOFF §3dt |
| `lib/loudWindows.ts` + `loudAnalysis.ts` | «Угадай мелодию»: точка старта отрывка — случайная, но ТОЛЬКО среди звучащих участков трека (огибающая RMS 100 мс, порог относительный к самому треку, голова 1 с без пауз). Чистая математика отдельно от WebAudio; нет анализа/ошибка — старая случайная точка. HANDOFF §3ew |
| `lib/stakesPenalty.ts` + `stakesPenaltyActions.ts` + `devSeedCheck.ts` | штраф за непоставленную ставку в `stakes_unique` (галочка `penalizeMissingStakes`, по умолчанию выкл): чистая логика (`computeStakesPenalty`, `stakesRoundClosed`, `markersToWrite`), подключена в ОБЕ функции `totals.ts`; размер штрафа не хранится, хранятся маркер закрытия `q-adjust-stk-<раунд>` (пишется в общем `gameActions.nav` после проверки `from`) и отмена `q-adjust-stkoff-<раунд>` (под защитой триггера 0018); независимая сверка репетиции — `devSeedCheck.ts` — 10.85, HANDOFF §3gn |
| `lib/blitzPool.ts` | банк блица: неотыгранные вопросы в конце блица возвращаются в рубрику «БЛИЦ» банка, в новый квиз забираются одной кнопкой (переезд, без дублей) — 9.80, HANDOFF §3cd |
| `lib/serverClock.ts` | общее «сейчас» по часам БАЗЫ: `serverNow()`/`serverIso()` вместо `Date.now()`/`new Date()` везде, где время одного устройства сравнивается с записанным другим (таймеры, дедлайны, last_seen). Источник — `server_now()` (миграция 0016) или `/api/server-now` локального сервера; нет ответа — свои часы (10.31, HANDOFF §3di) |
| `lib/navGuard.ts` | переходы по игре «откуда жали»: пишутся, только если свежее состояние в базе всё ещё на той фазе/вопросе, что видел экран (CAS по `state_rev`) — замороженный телефон не откатит раунд (9.78, HANDOFF §3cc) |
| `lib/audioKeepAlive.ts` | держит звуковой выход проектора открытым тихим шумом (≈ −80 дБ), чтобы ТВ/колонки не засыпали в паузах и не съедали начало озвучки и секундный отрывок мелодии (9.76, HANDOFF §3cb) |
| `components/LobbyMusic.tsx` | фоновая музыка экрана лобби — вынесена из `HostScreen.tsx` в 9.57 вместе с фиксом гонки `play()`/cleanup (HANDOFF §3bu) |
| `components/FitImg.tsx` | картинка в выключном ряду (flex-grow по пропорции) — общая для всех экранов вопроса, вынесена из `HostScreen.tsx` в 9.45 |
| `lib/layoutSnap.ts` | умные направляющие редактора компоновки без DOM: привязка краёв/центров/размеров/равных интервалов (`snapMove`/`snapResize`), `pageLines`, выравнивание/распределение (`alignRects`/`sameSize`/`distribute`) — HANDOFF §3et |
| `lib/teamIcon.ts` + `components/TeamMark.tsx` + `public/emoji/` | значок команды ОДНИМ набором картинок (Twemoji SVG, 45 штук = список `teamEmoji.ts`) на телефоне, в админке и на проекторе всех тем; `TeamMark` = кольцо выбранного цвета + значок. Эмодзи текстом НЕ рисовать — шрифт устройства даёт разный вид (HANDOFF §3ew) |
| `lib/crosswordFit.ts` + `components/PlayerCrossword.tsx` | кроссворд на телефоне игрока: клетка по измеренной области, `position: sticky`-панель, высота от `visualViewport`, зум (щипок/двойной тап/+/−), автоподкрутка к слову; математика без DOM — HANDOFF §3ex |
| `lib/voiceLoader.ts` + `voicePreload.ts` + `hooks/useVoicePreload.ts` | озвучки пака (вопросы, ответы, правила) качаются в память проектора заранее (очередь по 2, повторы, вытеснение отыгранных) и играют из blob: `voiceSrc(path)`/`voiceSrcFromUrl(url)`; статус «загружено N из M» и остановки звука (`audioStall.ts`) пишутся проектором в `melody.voice`, пульт показывает строку (`VoiceStatusLine`) — HANDOFF §3fc |
| `ny/book/BookGroupsModal.tsx` + `groupsLayout.ts` | модалка «СОСТАВЫ КОМАНД» рандомайзера в «Книге»: большой свиток (`ScrollModal` kind `grp`, растянут по ширине ×1.55), сетка карточек по числу команд, подгонка кегля списка, прокрутка только крайняя мера — HANDOFF §3fj |
| `lib/finalePlan.ts` + `finaleActions.ts` + `ny/book/BookFinale.tsx` (+ лента-подложка `public/ny-book/finale-strip.webp`, §3gm) | финал `ny_book` с раскрытием закрытых раундов: чистый план (шаги, кадры, слоты, тайминги, суммы только из `computeTotals`/`rankTeams`), запись шага/флага без миграций (`question_index` + `melody.fin.auto`, CAS «откуда жали»), «кожа» отдельно — другим темам нужна только она, HANDOFF §3gm |
| `lib/fitName.ts` + `hooks/useNameHyphen.ts` | длинное название команды в `ny_book`: порядок мер — перенос по словам и ужим (`useFitText` range) → мягкие переносы U+00AD в слова от 10 букв, если кегль ниже `NAME_FLOOR_U` (21 u = 14 px на 1280) или не влезло на минимуме → `overflow-wrap: anywhere`; `useFitText` принимает `onFit`; `nameText(name, true)` — там, где кегль подбирает не хук (окно мелодии, «Составы»); замер — `e2e/book/names-check.cjs` — 10.87, HANDOFF §3go |
| `lib/hideAnswers.ts` + `hooks/useHideAnswers.ts` + `components/SecretAnswer.tsx` | флаг «скрыть ответы» на пульте (по умолчанию выкл, `?hide=1`, глаз в шапке): правильный ответ заменяется плашкой «ответ скрыт · показать» (нажатие — 1,5 с), пока его не увидел зал; `blitzAnswerVisible` — общее условие для проектора и пульта; защита от случайного взгляда, НЕ безопасность — 10.112, HANDOFF §3gt |
| `lib/media.ts` | `mediaUrl`, `lenClass`, `mediaScaleVar` — общие для всех экранов |
| `lib/pageChrome.ts` | цвет «рамки» страницы на телефоне: `ThemeLayer` пишет фон корня темы в `--chrome-bg` (фон `html`) и в `<meta name="theme-color">`; без этого под вырезом/статус-баром светлая полоса; `index.html` — `viewport-fit=cover`, отступы — `env(safe-area-inset-*)` в `.adm-root`/`.adm-header`/`.pl-header`/`.pl-root` — 10.96, HANDOFF §3gr |
| `lib/questionFields.ts` | какие поля вопроса показывать для механики |
| `components/Hint.tsx` | подсказки при ошибочных действиях (не блокируют) |
| `hooks/useFitText.ts` | текст вопроса вписывается в рамку на любом экране |
| `lib/packRights.ts` | кто что правит в редакторе (совпадает с политиками БД) |
| `lib/pptxExport.ts` | резервная презентация .pptx редактора — план слайдов (чистый, порядок по `answers_reveal`) + рендер (сеть + `pptxgenjs` динамическим импортом) — HANDOFF §3au, редизайн §3bm |
| `lib/roundMeta.ts` | чистые (без сети) хелперы по раунду/пакету — `metaLine`/`displayRoundNumber`/`roundSetting`/`scoredRounds`, вынесены из `packLoader.ts` в 9.43 — HANDOFF §3bm |
| `src/test/fakeMedia.ts` | `SpecAudio` — подставка `<audio>` для тестов гонок звука, поведение СВЕРЕНО с реальным headless Chromium (`scripts/media-calibration.mjs` → `src/test/media/chromium-semantics.json`, `fakeMedia.calibration.test.ts`), 9.59 |
| `styles/parts/*.css` | много частей (48 на 10.64), порядок задан в `global.css` |
| `styles/parts/46-ny-book-player.css` + `public/ny-book/player-*.webp` | телефон игрока в теме `ny_book`: пергамент, книжные шрифты, шапка-свиток с закладкой «РАУНД N», гирлянда/сугроб ТОЛЬКО на экранах ожидания/разбора (`.pl-center`, `.pl-root.pl-calm`); все селекторы под `.theme-ny_book` (HANDOFF §3fc) |
| `src/ny/book/ScrollModal.tsx` + `styles/parts/47-ny-book-scroll-modal.css` | содержимое ВСЕХ модалок на свитке «Книги» (мелодия, «Своя игра»): `.bk-scroll > .bk-sm-in`, центр по пергаменту, ужим ступенями `--k` (`pickFitStep`), штампы/кнопки — HANDOFF §3ft |
| `ny/book/BookResults.tsx` + `resultsPlan.ts` + `styles/parts/47-ny-book-results.css` | «Книга»: промежуточные результаты (пьедестал + список, метка прироста), итоговая таблица (кожаная лента победителя), слайд «вспоминаем игру». БЕЗ плитки-подложки команды: имя — текст, значок `TeamMark` маленький. Раскладка — чистый `resultsPlan.ts`; места/суммы/прирост приходят готовыми из `rankTeams`/`computeTotals`/`computeRoundScores` (HANDOFF §3fj) |
| `src/ny/*` | боевые новогодние темы `ny_book`/`ny_home` — сцены, лобби, плотность; общие с лабораторией (9.90, HANDOFF §3cl) |
| `src/labs/newyear/*` | New Year Mockup Lab — два мира новой новогодней темы (Книга, Тёплый дом) × 14 настоящих состояний игры, финальное сравнение; изолирован: игровой движок не меняет (только чистые функции и типы), в `vite build` не входит (`npm run lab`, `npm run lab:build`) — HANDOFF §3ci (Фаза 1), §3cj (Фаза 2), §3ck (Фаза 3) |

Механики раундов: `standard`, `test_stop`, `rebus`, `jeopardy`,
`stakes_unique`, `stakes_free`, `thematic_x2`, `crossword`, `sprint`,
`melody`, `race`, `blitz`, `four_pics` («3 попытки»: 2–4 картинки → слово),
`anagram` («Скрэмбл»: буквы фразы перемешаны; обычный режим или гонка —
балл первому по серверному времени; миграция 0015, HANDOFF §3ca).

---

## 3. Чего делать НЕЛЬЗЯ

Это не стилистические пожелания. Каждый пункт — уже случившаяся авария.

**Не трогай папку `docs/`.** Это прод: GitHub Pages раздаёт её и больше
ничего. Она пересобирается только скриптом деплоя. В облачной виртуалке
нет секретов `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY` — они
вшиваются в бандл на этапе сборки из настроек репозитория. Значит любой
собранный тобой бандл, попавший в `docs/`, **положит живой сайт**:
приложение соберётся, но не найдёт базу.

**Деплой через Actions → deploy → Run workflow можешь запускать сам**
(разрешение ведущего с 02.09.2026, до этого — только он кнопкой). Это
именно workflow, не `./deploy.sh` — его по-прежнему не запускаешь: у него
нет доступа к секретам `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` в этой
среде, сборка получится без базы. После запуска дожидайся `conclusion:
success` и проверяй версию в собранном `docs/`, а не считай деплой
готовым по факту нажатия кнопки.

**Не делай `git reset --hard`, `git checkout .`, `git clean -fd` и
`push --force`.** Незакоммиченные правки этим уже уничтожались
несколько раз, и каждый раз это была работа за вечер.

**Не меняй схему базы сам.** Миграции складывай файлом в
`supabase/migrations/` и **словами скажи, что его надо прогнать вручную**
в SQL Editor. Автоматические попытки записи в эту базу не проходят
подтверждение и молча не применяются — потом выясняется, что таблицы нет,
а код на неё рассчитывает.

**Не изобретай данные.** Есть доступ к репозиторию — читай код, а не
угадывай. «Скорее всего, там так» здесь стоит дороже, чем лишние пять
минут на чтение.

**Не откладывай на потом то, о чём попросили.** Если задача звучит как
«почини четыре вещи» — чинятся все четыре. Промежуточные «а хотите, я
ещё добавлю?» не нужны: делай полностью, потом рассказывай, что сделал.

---

## 4. Что делать ОБЯЗАТЕЛЬНО

**Бампай `src/version.ts` в каждой правке.** Номер виден в углу экранов.
Если после деплоя там старая цифра — файлы не доехали, и обсуждать
правки рано. **Синхронно бампай константу `VERSION` в `public/sw.js`**
(с 8.99, Service Worker кеширует само приложение) — это ОТДЕЛЬНАЯ
строка, не читается из `src/version.ts` (SW — плоский файл вне сборки
Vite, импортировать его оттуда физически нельзя). Разъедутся — имя кеша
(`'qp-' + VERSION`) не поменяется, и новый деплой продолжит служить со
старым закешированным кодом до ручного сброса кнопкой в админке.

**Перед тем как сказать «готово», прогони всё четыре:**

```
npx tsc --noEmit
npx eslint .
npx vitest run
npx vite build
```

Тесты проверяй не только по цвету, но и **по числу**: сейчас должно быть
**2356 пройденных теста + 7 todo (2363 всего) в 184 файлах (181 прошёл + 3 `it.todo`-заглушки)** (10.141, правки ревью лабиринта: `mazeActions.test.ts` +3, `growFrom.test.ts` +2, `totals-maze.test.ts` +1, `maze-round-source.test.ts` +2; перед этим 2344+7/183; 10.140, «Лабиринт», этап 7 (paper): `mazeActions.test.ts` +3, `maze-round-source.test.ts` +3; перед этим 2338+7/183: 10.139, «Лабиринт», этап 6 (редактор и предпросмотр): `maze-editor.test.ts` +35 (шаблон, границы на всём диапазоне против игры и пульта, проверка пакета, девять стадий предпросмотра, прочие места, репетиция 60 прогонов против `computeTotals`), `numField.test.ts` +1; перед этим 2302+7/182; 10.138, «Лабиринт», этап 5 (телефон): `mazePlayer.test.ts` +20 (экран по стадии, двери = `forkOf(buildMaze)`, дверь не уходит дважды, строки без `stake`, автоотправка и черновик); перед этим 2282+7/181; 10.137, «Лабиринт», этап 4 (пульт): `mazeAdmin.test.ts` +13 (новый); перед этим 2269+7/180; 10.136, «Лабиринт», этап 3 (проектор): `mazeScene.test.ts` +12, `mazeStage.test.ts` +7, `growFrom.test.ts` +6, `maze-round-source.test.ts` +5; перед этим 2239+7/176; 10.135, «Лабиринт», этап 2 (запись и банк): `mazeActions.test.ts` +47 (новый), `mazePool.test.ts` +12 (новый), `maze.test.ts` +12 (показ карты, выбор с телефона/`voided`, строки-итоги); перед этим 2168+7/174; 10.134, «Лабиринт», новая геометрия: `mazeGen.test.ts` +1 (переписан: статистика формы на 1000 пар сидов, обрезка карты, перемычки в сигнатуре); перед этим 2167+7/174; 10.133, «Лабиринт», этап 1: `mazeGen.test.ts` +4, `maze.test.ts` +30, `mazeJudgeFlow.test.ts` +5, `totals-maze.test.ts` +7; перед этим 2121+7/170; 10.132, правки ревью дуэли: `duel.test.ts` +3, `duelActions.test.ts` +5, `duelAdmin.test.ts` +1, `duelPlayer.test.ts` +1, `duelSchedule.test.ts` +1, `voiceMisc.test.ts` +1, `duel-editor.test.ts` +1; перед этим 2107+7/170; 10.131, «Дуэль мелодий», этап 7 (paper): `duelActions.test.ts` +7, `duelAdmin.test.ts` +1, `duel.test.ts` +1, `totals-duel.test.ts` +2; перед этим 2096+7/170; 10.130, «Дуэль мелодий», этап 6 (редактор и предпросмотр): `duel-editor.test.ts` +27 (шаблон и зажим настроек, проверки пакета, подставное состояние предпросмотра, пропуск записи/звука в экране, сверка репетиции 50 прогонов), расширены `previewState`/`question-fields`; перед этим 2069+7/169; 10.129, «Дуэль мелодий», этап 5 (телефон): `duelPlayer.test.ts` +20; перед этим 2049+7/168; 10.128, «Дуэль мелодий», этап 4 (пульт): `duelAdmin.test.ts` +13, `duel.test.ts` +5 (`duelCloseBids`/`duelSetOver`/настройки на игре), `duelActions.test.ts` +3 (`closeDuelBids`, `setDuelOver`); перед этим 2028+7/167; 10.127, «Дуэль мелодий», этап 3 (проектор): `duelView.test.ts` +14, `duel.test.ts` +1 (`answerSec`), `duelActions.test.ts` +3 (`duelSnippetDoneAt`); перед этим 2010+7/166; 10.126, «Дуэль мелодий», этап 2: `duelActions.test.ts` +43, `duelPool.test.ts` +10, `sessionBag.test.ts` +5 (`guardSession`); перед этим 1952+7/164; 10.125, «Дуэль мелодий», этап 1: `duelAuction.test.ts` +16 (в т.ч. 1000 случайных торгов против независимой реализации), `duelSchedule.test.ts` +12, `duel.test.ts` +17, `duelJudgeFlow.test.ts` +6, `totals-duel.test.ts` +12; перед этим 1889+7/159; 10.122, перетаскивание плиток раундов: `roundTile.test.ts` +7; перед этим 1882+7/159; 10.119, подсказки редактора: `floatPos.test.ts` +7; перед этим 1875+7/158; 10.118, правки финального ревью автопроверки мелодии: `melodyJudge.test.ts` +6, `melodyJudgeFlow.test.ts` +3, `melodyJudgeActions.test.ts` +3; перед этим 1863+7/158; 10.117, плитки раундов редактора: `roundTile.test.ts` +6; перед этим 1857+7/157; 10.115, правки ревью автопроверки мелодии: `melodyJudge.test.ts` +10 (соседние песни не `ok`), `melodyJudgeActions.test.ts` +5, `hideAnswers.test.ts` +3; перед этим 1839+7/157; 10.114, автопроверка мелодии, этап Б3: `melodyJudgeActions.test.ts` +30, `melodyJudgeFlow.test.ts` +10, `totals-melody-auto.test.ts` +3; перед этим 1796+7/154: 10.113, Б2: `melody-judge-editor.test.ts` +11; Б1: `melodyJudge.test.ts` +132; 10.112: `hideAnswers.test.ts` +15, перед этим 1638+7/151; 10.104–10.107, редактор: тестов не добавляли — рендер-сценарии `e2e/editor/`) (151 прошли + 3 `it.todo`-заглушки)** (10.103: правила ставок/звёзд сверены со scoring, нулевой лимит значения, `currentTopLimits` +4; 10.102: ряды обложек `bookCovers.test.ts` +3; 10.101: раздельные топ-лимиты `melodyAuction.test.ts` +9; 10.100: редактор `trackMove`/`roundRules`/`numField` +21; 10.99: звёзды старой записи +0 (тест переписан); перед этим 1601+7/147; 10.98: звёзды на пульте `melodyStars.test.ts` +7; 10.96: `pageChrome.test.ts` +4; 10.93–10.95: топ-ставки мелодии — `melodyAuction.test.ts`, `melody-top-wiring.test.ts`, переписанные `melodyStars*.test.ts`; число включает тесты параллельной правки пульта `pageChrome.test.ts` — пересверь по факту; перед этим 1435+7/137: 10.87, длинные названия команд: `fitName.test.ts` +7, `answersColumn.test.ts` +4; перед этим 1424+7/135: 10.85, третье ревью штрафа: `stakes-penalty-review2.test.ts` +3, `stakes-penalty-review3.test.ts` +7; перед этим 1414+7/134; 10.86: подписи финала «Книги» `finalePlan.test.ts` +3; перед этим 1412+7/134; 10.85, повторное ревью штрафа: `stakes-penalty-review2.test.ts` +23, грепающий тест П2 заменён поведенческим −1 (по моему дереву без правок финала «Книги»; пересверь по факту); перед этим 1390+7/133: решение «команда без строк штрафуется» +4; ревью штрафа: `stakes-penalty-review.test.ts` +27, транспорт `listAnswers(teamId)` +2; 10.85: штраф за ставки — `stakesPenalty.test.ts` +34, `totals-stakes-penalty.test.ts` +14 (в т.ч. 1000 случайных сценариев), `stakes-penalty-misc.test.ts` +9, локальный сервер `server.test.mjs` +1; перед этим 1299+7/129; 10.84: финал «Книги» с раскрытием закрытых раундов — чистый план `finalePlan.test.ts` +35, запись шага/автопереход/старый таймер «шоу» `finaleActions.test.ts` +15, отсчёт сигнала мелодии `melodyCue.test.ts` +5; перед этим 1244+7/127; 10.83: сигнал мелодии `melodyCue.test.ts` +3, подсказка «Скрэмбла» `anagram.test.ts` +1; перед этим 1240+7/126; 10.80: id команды `contract.test.ts` +1, «откуда жали» с game_id `navGuard.test.ts` +1; перед этим 1238+7/126; 10.78: варианты «буква + текст» на телефоне `choiceOptions.test.ts` +9; перед этим 1229+7/125; 10.77: куча букв «Скрэмбла» в клетках `anagramPoolScramble` +3; перед этим 1226+7/125; фикс слияния 10.76: `estimateStep` `scrollModalFit.test.ts` +1; перед этим 1225+7/125) (10.76: результаты `resultsPlan` +11; «Скрэмбл» в клетках `anagram-inplace` +10; ребус ручная раскладка `layoutRects` +4; свиток-модалка `scrollModalFit` +4; пояснение `bookNote` +2; «Порядок» `orderAnswer` +3; «Составы» `groupsLayout` +5; плитки/таймер +прочее; перед этим 1186+7/119; 10.75: озвучки `voiceLoader`/`voiceMisc` +26; кроссворд игрока `crosswordFit` +9; музыка «3 попыток» `reveal.test.ts` +4; тихий экран вопроса `quiet-question` +4; плитки команд +3; свиток ответа `answerPlate` +3; экраны игроков `playerBook` +5; перед этим 1132+7/113; 10.74: отрывок мелодии по громкости `loudWindows`/`loudAnalysis` +19; значок команды `teamIcon.test.ts` +5; пьедестал бульдогов `pawAnchor.test.ts` +4; лента лобби `lobbyRibbon.test.ts` +3; перед этим 1101+7/108; 10.72: умные направляющие редактора компоновки `layoutSnap.test.ts` +20; перед этим 1081+7/107; «Книга», «Отвечайте!» по числу команд: +4 — `answeringLayout.test.ts`; перед этим 1077+7/106; 10.71, ревью: картинки/запасная раскладка ответа `layoutRects.test.ts` +4; перед этим 1073+7/106; 10.71, экран ответа: плитки/вопрос/колонка команд `layoutRects.test.ts` +6; перед этим 1067+7/106; 10.71: плитки вариантов и таймер в раскладке `layoutRects.test.ts` +8; перед этим 1059+7/106; 10.70: мягкие переносы заголовка `softHyphen.test.ts` +6, раскладка v:2 `layoutRects.test.ts` +8; перед этим 1045+7/105; «3 попытки», форма на телефоне: +10 — `reveal.test.ts`: `revealFormState`/`revealSentPhase`; перед этим 1035+7/105; «Скрэмбл», длинные фразы: +5 — `anagram.test.ts`, `anagramBookPlan`; перед этим 1030+7/105; ревью раскладки ответа: +4 — хеши вместо путей, делегирование; перед этим 1026+7/105; ручная раскладка ответа и «3 попыток»: +5 — `layoutRects.test.ts`; перед этим 1021+7/105; ревью компоновки: +2 — видео/буфер формы; перед этим 1019+7/105; рабочая область темы для ручной компоновки: +6 — `layoutArea.test.ts`; перед этим 1013+7/104; правило картинок экрана ответа: +4 — `answerImages.test.ts`; перед этим 1009+7/103; ручная компоновка «Книги»: +19 — `layoutRects.test.ts`; перед этим 990+7/102; карточка команды «Книги»: +2 — `bookTeamCard`; перед этим 988+7/101; кандидат «горизонтальные стопкой»: +2 — `bookLayout`; перед этим 986+7/101; доработка адаптивности «Книги», ADAPTIVE.md: +20 — `bookLayout`: кандидаты раскладки, одна картинка, цель кегля, диагностика; перед этим 966+7/100; адаптивная система «Книги» (этапы A–C): +16 — `bookAdaptive`; перед этим 950+7/99; прототип «Книги», этап 2 — HANDOFF §3ep: +20 — `bookGeometry`, `bookAssets`, `bookMotion`, `playbackActive`; перед этим 930+7/95; 10.64: +13 — CAS «Своей игры»/«3 попыток», PIN локального сервера; предыдущее число 917+7/94) (898→914 при 10.59 — этап preparing, музыка, скин экранов; 897→898 при 10.57 — камера на полной гонке; 892→897 при 10.55 — бабочка арены (butterfly.test.ts); 891→892 при 10.54 — полный маршрут арены; 890→891 при 10.51 — маршрут арены: трибуна/деревня, HANDOFF §3ec; итоговая
строка `npx vitest run`: «Test Files 91 passed | 3 skipped (94)» — три
файла это `it.todo`-заглушки для гонок без render-стенда (§3bu), целиком
«skipped», отсюда 70, а не 73, в счётчике «passed»). 889→890 при 10.47 — `moduleOf` (слоты арены, HANDOFF §3dx). 880→889 при 10.46 — `arena/__tests__/arena.test.ts`: камера, дорожки, слоты (HANDOFF §3dw). 875→880 при 10.45 — состояние гонки привязано к раунду и игре, `raceDone` (HANDOFF §3dv, найдено сквозным тестом на настоящем backend). 874→875 при 10.44 — `server.test.mjs`: личность ставки (HANDOFF §3du). 853→874 при 10.43 — техническая стабилизация «Скачек» (серверная блокировка ставок, идемпотентное начисление, Service Worker/память — HANDOFF §3dt: `raceActions`/`grading`/`raceBetPlayer`/`swBulldog`, тесты D в `engine.test.ts`, +1 в `local-server`). 823→853 при 10.41 — «Скачки бульдогов» на Race V3: `lib/bulldog/__tests__/*` (фазы по часам, ставки/очки, golden-сверка с лабораторией, целостность каталога `public/bulldog`, Рокки `phase_v2`, правила выхода из IDLE, бабочка, sha вендорных модулей) + `raceActions.test.ts` (HANDOFF §3dr). 819→823 при 10.40 — ревью перед деплоем: `startGame` с `from`, `anagramAllAnswered` (HANDOFF §3dq). 814→819 при 10.31 — `serverClock.test.ts`: серверные часы (HANDOFF §3di). 810→814 при 10.30 — `anagram-teams.test.ts`: панель команд «Скрэмбла» (HANDOFF §3dh). 804→810 при 10.27 — `melody-skew.test.ts`: сдвиг часов пульт/проектор (HANDOFF §3de). 803→804 при 10.25 — повтор `revealAnswer(from)` не пишет (HANDOFF §3dc). 800→803 при 10.23 — правки Леса по живому просмотру (раскладка без текста/метки/ровный текст, HANDOFF §3db). 734→800 при 10.21 — тема «Волшебный лес» в игре (HANDOFF §3db: раскладка вопросов, разбор, спецраунды, общие экраны). 730→734 при 10.18 — `stage5/lobby/__tests__/lobby3.test.ts`: раскладка лобби Леса без пустых мест, составы рандомайзера (HANDOFF §3da). 726→730 при 9.90 — `src/ny/__tests__/density.test.ts`: плотность и узнавание ny-тем (HANDOFF §3cl). 723→726 при 9.89 —
`lab.test.ts`: два мира, флаг навигации, нагрузка лобби (HANDOFF §3ck). 718→723 при 9.88 —
`src/labs/newyear/__tests__/lab.test.ts` переписан под Фазу 2 (HANDOFF §3cj). 711→718 при 9.87 —
`src/labs/newyear/__tests__/lab.test.ts` (New Year Mockup Lab, HANDOFF §3ci). 710→711 при 9.86 —
ревью 9.85 (запрет автозапуска не выкидывает трек из памяти, HANDOFF §3ch). 709→710 при 9.85 —
`preloadAll.test.ts` (все треки мелодии при входе на доску, HANDOFF §3ch). 708→709 при 9.84 —
рулетка на двух плитках (HANDOFF §3cg). 702→708 при 9.83 —
`safeStart.test.ts` + рулетка случайными прыжками (HANDOFF §3cf). 700→702 при 9.82 —
ревью банка блица (HANDOFF §3cd). 686→700 при 9.81 —
`mediaLink.test.ts` (ссылка на медиа по имени файла, HANDOFF §3ce). 681→686 при 9.80 —
`blitzPool.test.ts` (банк блица, HANDOFF §3cd). 678→681 при 9.79 —
ревью 9.78 (переход, который уже прошёл, — не ошибка). 672→678 при 9.78 —
`navGuard.test.ts` (переходы «откуда жали», HANDOFF §3cc). 667→672 при 9.77 —
ревью 9.76 (`validate-match.test.ts`, `spinMs`, предпросмотр). 657→667 при 9.76 —
правки с живой игры (HANDOFF §3cb: `audioKeepAlive.test.ts`, мелодия без
победителя и барабан в `melody-actions.test.ts`, 2–6 пар в
`question-fields.test.ts`). 639→654→657 при 9.74/9.75 —
ревью «Скрэмбла» (HANDOFF §3ca). 574→639 при
9.66–9.72 — механика «Скрэмбл» (HANDOFF §3ca: `anagram.test.ts`,
`totals-anagram.test.ts` + расширения contract/server/export/devseed/
pptx/preview/question-fields/edits). 573→574 при 9.63 —
регресс-тест S1b на аварийное «закрыть» против уже показанного `reveal`
(HANDOFF §3bx/§3bz), 9.64/9.65 — чисто вёрстка/шрифт, тестов не добавляли.
Скачок с 9.61 (562+7/60)
на 9.62 (573+7/61) — второе ревью того же диффа (HANDOFF §3bx) нашло 8
новых проблем в CAS-записи мелодии (не в старом коде — раздел 9 ниже:
чинить гонку и найти новую беду того же класса можно в одном заходе):
новый файл `melodyActions-order.test.ts` (порядок CAS/patchAnswer, находка
3) + расширения `melody-actions.test.ts`/`sessionBag.test.ts` (находки 2,
4, 5).

История чисел до этого (было 521+7/57 при
9.58, 535+7/59 при 9.59 — настоящий фикс гонки звука через `AbortController`
добавил `src/test/fakeMedia.ts`/`fakeMedia.calibration.test.ts`/
`audioPreload.test.ts`, переписал `sharedAudio.race.test.ts`/
`playAudio.race.test.ts` на реальную семантику браузера (HANDOFF.md §3bw),
547+7/59 при 9.60 — миграция 0014 (`state_rev`+триггер) и `casSession` в
обоих транспортах добавили тесты в `contract.test.ts`/
`localTransport.test.ts`/`server.test.mjs`, 562+7/60 при 9.61 — CAS-запись
мелодии добавила `sessionBag.test.ts` + расширила `melody-actions.test.ts`,
было 458/47,
потом 495/49 при 9.45, 497/49 при 9.49–9.51, 513/51 при 9.52 —
объединение предпросмотра с боевым экраном добавило
`previewState.test.ts`/`preview-no-copy.test.ts`, см. HANDOFF.md §3bq,
516/52 при 9.55 — гонка звука в «Угадай мелодию» добавила
`melody-shared-audio-race.test.ts`, см. HANDOFF.md §3bt, 521 пройденный +
4 todo/57 при 9.57 — тот тест удалён как проверявший копию, а не реальный
код (см. HANDOFF.md §3bu), вместо него `sharedAudio.race.test.ts` +
`playAudio.race.test.ts` + `answerQueue.race.test.ts` (реальный код,
проверено откатом фикса), плюс три файла-заглушки с `it.todo` для гонок,
требующих render-стенда, которого пока нет; 521 пройденный + 7 todo/57
при 9.58 — ревью того же диффа нашло баги В САМОМ ФИКСЕ 9.57 (не в старом
коде — CLAUDE.md, раздел 9: чинить гонку и завести новую гонку того же
класса можно в одном заходе), три `it.todo` добавлены новыми (два в
`race.race.test.tsx`, один в `lobbyMusic.race.test.tsx`), число файлов не
изменилось — сверяй актуальное число
перед правкой этого абзаца через сам `npx vitest run`, а не доверяй
тексту), меньше — что-то отвалилось. Раньше vitest брал
только файлы вида `*.test.ts`, и файл, названный `totals-melody_test.ts`,
молча не запускался; с 8.38 маска в `vite.config.ts` шире и такую опечатку
подхватывает.

Линтер (`npx eslint .`) узкий и заведён ради одного правила: хук после
раннего `return` — это падение React #310, которого не видят ни типы, ни
тесты. Красный он только на ошибках; тридцать предупреждений про зависимости
эффектов — осознанные.

**Обновляй `HANDOFF.md`** в том же коммите: новые ловушки — в раздел
ловушек, отложенное — в бэклог (раздел 7).

**Оформление новых компонентов — твоя работа по умолчанию.** Ховеры,
анимации, поддержка всех тем. Напоминать об этом не будут.

**Ошибку пользователя объясняй, а не блокируй.** Серая кнопка молчит и
оставляет человека гадать — вместо неё живая кнопка с подсказкой
(`useHint` из `components/Hint.tsx`), которая говорит, чего не хватает, и
ставит курсор в нужное поле. Подробности — `HANDOFF.md`, раздел 3d.

**Текст вопроса вписывается замером, а не только clamp.** Рамка ограничена
(`flex: 1 1 0` + `overflow: hidden`), кегль подгоняется хуком `useFitText`.
Проверять вёрстку надо на 1366, 1920 и 3840: играем на больших панелях, и
потолки `clamp` там оставляют текст мелким. Подробности — `HANDOFF.md`,
раздел про 8.46.

**Все цвета — через переменные:** `var(--accent)`, `var(--accent2)`,
`var(--glow)`. Хардкод цвета ломает темы.

**Игра в баре (`paper`) — ручной старт.** Таймер, музыку и звук вопроса
ведущий запускает кнопкой в админке: он сначала читает вопрос залу.
Подробности — `HANDOFF.md`, раздел 3e.

**Кнопки навигации ведущего — только в `.host-actions`** (фиксированная
позиция: справа 28px, снизу 24px).

**UI-ревью перед сдачей (с 28.11.2026, замечание ведущего: «текст не на одной
линии, это серьёзный косяк»).** Общее правило для всех агентов, любой правки,
которая видна на экране:
- каждый текстовый ряд (подпись · значение · время и т. п.) проверяй на ОДНУ
  базовую линию (`display: flex; align-items: baseline`, общая `line-height`) и
  на единый кегль/регистр у однотипных подписей — числом (разброс baseline ≤ 1 px),
  а не на глаз; образец замера — `e2e/book/scramble-winner-check.cjs`;
- внутри плашки не вкладывай плашку в плашку: плитка/свиток команды внутри панели
  — дубль, там просто текст (имя команды чернилами);
- перед сдачей посмотри кадр глазами на 1920×1080 и 1280×720 и замерь выравнивание
  и пересечения (не только 1920: на 1280 всё плотнее);
- **ничего «висящего»** (замечание ведущего, 09.12.2026): каждый элемент внутри рамки встроен в сетку и центрирован — ни подписей, прилепленных сбоку к плашке, ни пустых слотов; блоки соседних команд/карточек одной высоты и на одной оси (замерять координатами); пояснительные тексты-статусы («думает, ставка ниже…») не пишем — состояние показывают цвет, анимация и пиктограммы (красный крестик / зелёная галка в стиле темы);
- если требование ТЗ ведущего ведёт к плохому визуалу или противоречит другому
  требованию — НЕ делай молча: скажи ведущему прямым текстом и предложи вариант.

**Макеты и дизайн новых экранов — с душой, а не по шаблону (с 09.12.2026, слово ведущего).** Ведущий часто приносит не референсы, а образ в голове — додумывать его и делать интересно должен я. Порядок:
- сначала концепт словами: какая метафора/настроение у экрана и что чувствует зал в этот момент (одна сильная идея, а не «макет 1/2/3» из безликих вариантов);
- перед макетом загрузи навыки `frontend-design` и `motion-design` (для картинки — `canvas-design`);
- отдельный проход по мелочам: что происходит за 300 мс до/после действия, как цифра «входит», свет/звук/дрожание, состояния ожидания, пустые и крайние случаи; всё без текстов-пояснений — цветом, формой, движением, пиктограммами;
- самокритика по кадрам с замерами («что бы я переделал, будь это мой экран») ДО показа ведущему; анимацию я вижу только кадрами — честно говорю, что не оценено в движении, и прошу взгляд ведущего;
- образец удачного результата — `docs-dev/plans/2026-12-07-melody-duel-mockup.html`.

---

## 5. Ловушки, стоившие отдельного разбора

**Колонка-панель внутри `.adm-footer` — только с `flex-wrap: nowrap`.** `.adm-footer > div { flex-wrap: wrap }` (ряды кнопок) раньше попадало и на `.adm-blitz`/`.adm-an` (flex-колонки): колонка с `wrap` берёт ширину по самому широкому потомку, и один nowrap-ряд («Своя игра») раздувал панель до 640 px на экране 360. Заодно: мобильный Chromium при переполнении растягивает layout-viewport — `innerWidth` вырастает и проверка «ничего не шире окна» молча проходит; мерить против заданной ширины (`e2e/admin-phone/check.mjs`), HANDOFF §3gr.

**Правило под несуществующий класс выглядит рабочим.** Стили писались под
`.answers-screen`, `.scoreboard-screen`, `.title-anim`, `.wind-text` —
таких классов в разметке нет, правила лежали месяцами и не делали ничего.
**Проверь класс в JSX, прежде чем писать селектор.**

**Порядок файлов важнее темы.** При равной специфичности побеждает файл,
который ниже в `global.css`. Тема (14) грузится раньше патчей (18, 19) и
экранов (22–28), её правила проигрывают. Не переставляй импорты «для
порядка» — поднимай вес селектора.

**Контекст наложения.** Правило в `15-projector-interactive.css` задаёт
`position: relative` всем прямым детям `.grid-bg`. Любой элемент со своим
`position` ОБЯЗАН стоять в списке `:not()`. Уже попадались шапка, номер
раунда, QR, `audio-gate`, модалка составов.

**Ширины в `vw` внутри контейнера с отступами.** `vw` — доля окна, а не
родителя. При отступах 44px сетка на 97vw вылезала за экран на 47px.
Внутри `.host-screen` ширины задавать в процентах.

**`padding-top` под кольцо таймера (168px, классика/киберпанк) рассчитан
впритык и держится буфером `.q-text`, а не собственным запасом.** Экран
без `.q-text` (первый flex-элемент — сразу картинка/другой контент)
заезжает под таймер на ~9px на 1920px+ — на глаз не видно, ловится только
`getBoundingClientRect()`. Новому экрану без текста вопроса нужен свой
`margin-top` на первом элементе (см. `.rv-screen` в
`38-round-reveal.css`, HANDOFF §3bn).

**`@media (prefers-reduced-motion: reduce)` не добавляет веса.** Правило,
которое гасит анимацию внутри медиазапроса, ОБЯЗАНО быть не менее
специфичным, чем то, что оно гасит — иначе более специфичное базовое
правило побеждает и «отключатель» не выключает ничего. Копируй селектор
дословно (включая `:not()`/классы состояния), не сокращай «для
краткости». Проверяется только рендером с эмуляцией
`prefers-reduced-motion`, на глаз баг не виден — эффект просто продолжает
тихо работать. Подробности и живой пример — `HANDOFF.md`, раздел 3h.

**`.theme-potter button { position: relative }` — общее правило для ВСЕХ
кнопок темы.** Новая `<button>` с `position: fixed` внутри ГП (вес
`0,1,0`) проигрывает этому правилу (вес `0,1,1`, файл 16) и слетает с
угла экрана — работает только в классике и НГ, поэтому легко пропустить,
проверяя одну тему. Лечится как `.host-actions` — `!important` или вес не
ниже `0,1,1`.

**`play()` асинхронный.** `pause()` до его старта не делает ничего — звук
всё равно заиграет. Из-за этого звучала озвучка чужого вопроса. Правильно:
`v.play().then(() => { if (cancelled) { v.pause(); v.src = '' } })`.

**Хуки только до ранних `return`.** Хук после `if (...) return` даёт
падение React #310, видное только в рантайме: ни типы, ни тесты не ловят.
С 8.38 это ловит линтер — он же нашёл два живых случая (форма ответов на
телефоне и доска мелодии на проекторе).

**Экраны грузятся отдельными файлами** (`React.lazy` в `App.tsx`). Общую
мелочь клади в `lib/`, а не экспортируй из `HostScreen.tsx`: импорт оттуда
утаскивает весь проектор в чужой чанк. Подробности — `HANDOFF.md`, раздел 1a.

**Долгоживущая вкладка держит УСТАРЕВШИЕ настройки пакета.** Проектор и
админка стоят открытыми весь вечер, а `loadPack` кеширует. Пока пакет
перечитывался только при смене `pack_id`, правка настройки в редакторе
между раундами (например «штраф за таймаут» у блица) до открытой вкладки
не доезжала вообще — и два экрана могли держать РАЗНЫЕ снимки, а итог
раунда определял тот, кто записал первым. Правило: настройки раунда
перечитываем на смене раунда (`[pack_id, round_number]` + `force: true`),
а не только на смене пакета. Подробности — `HANDOFF.md`, раздел 3ai.

**Состояние механики — в общем состоянии игры, а не в `useState` вкладки.**
Всё, чем ведущий может захотеть управлять с телефона (открытая плитка
«Своей игры», показан ли ответ, стадия мелодии), обязано лежать в
`game_sessions`. Отдельного поля в БД для этого обычно не нужно: `melody` —
общий jsonb-мешок состояний механик, там уже живут и скачки, и плитки.

**Позиции не идут подряд.** `position` у раундов и вопросов — не индекс
массива. Новую считать как максимум + 1 запросом к таблице.

**Новая механика — это ШЕСТЬ подключений**, а не одно (последний раз
пройдено целиком «Скрэмблом», 9.66–9.72, HANDOFF §3ca — там же чек-лист
всех мест, где перечислены механики): тип, проектор,
админка, телефон, подсчёт, ветка в `pages/editor/QuestionPreview.tsx` +
запись в `lib/previewState.ts:previewStages` (с 9.52 — иначе новая механика
получит в редакторе чужой экран вопроса вместо своего, см. HANDOFF.md
§3bq). Блиц был написан целиком и не работал, потому что в `HostScreen` не
было ветки.

**Итоги пишет тот, кто ведёт раунд.** Когда управление блицем переехало
на проектор, запись результатов осталась в админке — в зачёт летели нули.

**Очередь ответов не годится для пакетной записи.** Она читает список из
`localStorage` и пишет обратно; три параллельных вызова хватают один
снимок, выживает последний. Итоги блица так теряли две команды из трёх.
Пачку пиши одним `upsert`.

**Цветной значок команды в плитке «Книги» — НЕ в потоке с именем.** Диск в `.bk-tc-box` рядом с `.bk-tc-text` отнимал у имени треть ширины и ломал его по буквам («марш/рутка/до НГ»). Сейчас значок — абсолютный слой на самой плитке (самоцвет в левом рулоне / закладка / печать, `?bktm=1|2|3`, координаты в пикселях ассета 1453×662 → `(X−480)·k`), имя переносится ТОЛЬКО по словам (`overflow-wrap: normal`), слишком длинное слово ужимает `useFitText`. Размер плиток в сетке считай от текстовой области: ширина колонки − 0,96·`ch` (рамка ассета масштабируется вместе с высотой), а не от одной высоты. HANDOFF §3fc.

**Подбор кегля (`useFitText`) не должен мерить геометрию через `getBoundingClientRect`/`Range` у элементов, которые сейчас анимируются transform-ом.** Пункты правил выезжают каскадом (`translateX`), Range-ширина посреди каскада шире реальной, любой перерасчёт тогда «не влезает» и кегль залипает на минимуме (14px вместо 28px, блок на треть высоты). В режиме `items` ширина — по `scrollWidth/clientWidth` пунктов. HANDOFF §3fi.
**Абсолютный декор прямо в `.host-screen` — только с `position: absolute !important`.** `14-theme-potter.css` задаёт ВСЕМ детям `.host-screen` `position: relative` с весом ≈ 0,11,0 (десять `:not()`): обычный селектор не победит, угловая ветка оставалась в потоке и сдвигала весь слайд на 500 px вниз (HANDOFF §3fj). Либо `!important`, либо вложить декор в обёртку.

**`baseline` ряда: имя в две строки ломает «первую базовую линию».** Числа ряда ставь на общую базовую линию (`align-items: baseline`), а у строки с именем в 2 строки — по центру (`data-two` на `.bkr-line`, ставит `Who`); значок команды в базовой строке — абсолютный слой, не flex-элемент (иначе его низ становится базовой линией). HANDOFF §3fj.

**Служебные ключи `q-adjust-stk-*` — не ручная коррекция, а запись ответа без ключа `stake` — не «ставка обнулена».** Код, перебирающий `q-adjust-*` по префиксу и разбирающий номер раунда из хвоста, обязан пропускать `isStakesServiceRef` (`lib/stakesPenalty.ts`). Запись ответа с телефона шлёт `stake` ТОЛЬКО когда ставка известна (`answerQueue.withStake`): `stake: null` в upsert затирает ставку, выставленную с другого телефона команды (HANDOFF §3gn).

**Название команды в `ny_book` — через `useNameHyphen`/`nameText`, не голым текстом в рамке.** `hyphens: none` на имени глушит и мягкие переносы, а без `overflow-wrap` одно длинное слово вылезает из рамки на 15% и больше (табло, 10.87). Новое место с именем команды: подбор кегля `useFitText({ range, onFit })` + `useNameHyphen` либо `nameText(name, true)`; CSS — `hyphens: manual` только при `[data-bk-fit]`, `overflow-wrap: anywhere` только при `data-bk-fit="overflow"`. Замер длинных имён — `e2e/book/names-check.cjs` (часы НЕ на паузе: `pauseAt` глушит rAF, а подбор кегля на нём, HANDOFF §3go).

**Украшение плитки «Книги» (звезда и т. п.) — сосед `.bk-cov-tile`, а не ребёнок:** у неактивной кнопки opacity .4 и срезанный угол, ребёнок бледнеет и режется (HANDOFF §3gp).

**Звезда мелодии разыгрывается при закрытии ставок, а видна — через `starVisible`; секунды трека — из `melody.lot`, а не из локальных ставок экрана.** Набор звёздных плиток заранее НЕ выбирается (10.91): `drawStarOnClose` внутри `applyAuction`, повтор не бросает кубик заново (ключ в `stars.drawn`). Любой экран, рисующий звезду/множитель, спрашивает `starVisible(m, round, game, key)` (до стадии `bids` — нет), а не `starMultFor` напрямую (тот — только внутри CAS оценки). Объекты мешка, пришедшие через jsonb, сравнивать через `canon` (`melodyAuction.ts`), а НЕ `JSON.stringify`: база переставляет ключи, и «изменений нет» превращалось бы в вечную пересборку. Разбор ставок пишет только проектор; пульт и телефон только читают `lot`.

**Новое место, где ПУЛЬТ показывает правильный ответ, — только через `<SecretAnswer revealed=… resetKey=…>` (10.112).** Голый `correctOf(q)`/`trackCorrect` в разметке пульта обходит флаг «скрыть ответы»; подпись остаётся снаружи, оборачивается только значение (HANDOFF §3gt).

**Автопроверка мелодии: допуск опечатки — по СЛОВУ, не по длине всей строки; журнал — с раундом и игрой.** Внутри ОДНОГО алфавита «звучание» не считается точным (з/с, ы/и, й/и не склеиваются — «росы» ≠ «розы»; `mild`-свёртка только для сдвоенных букв/э=е/латинской y=i), склейка — лишь между кириллицей и латиницей; разные алфавиты без совпадения — `maybe`, не `miss`; сопоставление слов — паросочетание, НЕ перебор перестановок; вердикт `judge` сверяется с раундом/игрой через `JudgeScope` (10.118). `melodyJudge.ts` отдаёт `ok` только если каждое слово ответа парно совпало со словом варианта (до 7 букв — лишь перестановка соседних букв, 8+ — `typoTolerance`, короткие и числа — точно; другой алфавит — транслит, обычный допуск): иначе соседняя песня («Молния → Малина») засчитывается сама. Строки `jlog` и `judge` несут `round`/`game`, читать через `jlogOf(m, key, scope)` — ключи треков `0-0` повторяются в каждом раунде. HANDOFF §3gv (10.115). Стенд e2e: сборка запекает ПОРТ (`/sb/rest/...` на порт первой сборки) — `--no-build` на другом порту даёт «лобби вместо вопроса»; перед прогоном `df -h /` (диск 100 % → «Page crashed»).

**Подсказка/тултип редактора — только оверлей, не в потоке (10.119).** `InfoPop` («?») и тултипы иконок (`data-tip`, слой `EdTipLayer` в `EdUi.tsx`) — `position: fixed`, координаты ставит `placeFloating` (`floatPos.ts`: по середине кнопки, зажим по краям окна, под/над по месту), поток и соседей не двигают. CSS-псевдоэлемент `::after` для `data-tip` в редакторе выключен. Новая иконка-кнопка получает тултип атрибутом `data-tip`, а не своим CSS. Замер — `e2e/editor/tips.mjs` (координаты всех элементов до/после открытия, HANDOFF §3gy).

**Перетаскивание плиток раундов — не блокирует прокрутку и пишет теми же `swapRounds` (10.122).** Тач-жест начинается только по удержанию 250 мс (`DRAG_HOLD_MS`), до этого сдвиг пальца > 6 px = обычная прокрутка (жест снимается); `touch-action` НЕ трогаем, а на время активного перетаскивания страницу держит неpassive `touchmove` с `preventDefault`. Перенос i→j = цепочка перестановок соседних (`swapChain`), записанных через `swapRounds` по КОПИЯМ раундов с обновляемыми `position` (иначе вторая перестановка читает устаревшие позиции); после записи, даже частичной, пакет перечитывается. `busy`-ref общий с ↑↓. Кнопки ↑↓ — клавиатурная альтернатива, не убирать. Автопрокрутка ограничена высотой страницы ДО жеста: едущая за указателем плитка растягивает документ. Замер — `e2e/editor/drag.mjs`, HANDOFF §3ha.

**В строке трека/плитки в редакторе имя файла не показывается (10.121).** Загруженное аудио там — значок 40 px + ✕ (`MediaSlot iconOnly`), имя — в `data-tip`/`aria-label`; верный ответ — главное поле строки (`flex: 1`). Новая строка с медиа берёт класс `ed-trow-m`; кнопке с `data-tip` рядом с `.ed-ibtn` нужен ещё и `title`. Замер — `e2e/editor/tracks.mjs`, HANDOFF §3gz.

**Экран «Дуэли мелодий»: стадии и анимации — из состояния, текст-статусов нет (10.127).** Всё, что видно (чей ход, кто слушает/отвечает, «не угадала», монета, секундомер), выводится из `melody.duel` через `duelView`, а не из локальных флагов; на экране нет поясняющих надписей — только цвет, значки и движение (правило UI-ревью выше). Анимации времени (кольцо «время на ответ», точка по циферблату, белая линия по шкале) — CSS-`animation` с `animation-delay: -<прошло>s`, которую задаёт ОДИН раз `useMemo` по дедлайну: пересчёт на каждом тике перезапускал бы её с нуля. Монета разбора (`WAAPI`, точки считаются по `getBoundingClientRect` карточки победителя) играет только на переходе в `result` В ЭТОЙ вкладке — перезагрузка посреди разбора показывает итог сразу. Звук отрывка: `playShared` + `h.stop()` своей операции; точка старта первой команды пишется в той же CAS-записи, что и переход к ответу (`duelSnippetDoneAt`) — отдельной записью после перехода она уже не прошла бы. Замер — `e2e/melody-duel/duel-check.cjs` (стенд на порту 7611; `QP_DUEL=1` добавляет раунд-дуэль в пакет стенда; `--part flow` — сквозной сценарий с PIN), HANDOFF §3hd.

**Настройка с нижней границей в редакторе — не молчаливый зажим (10.130).** Значение, которое игра всё равно перечитала бы иначе (время на ответ дуэли < 20 с), редактор не записывает «как ввели»: `fitDuelSetting` отдаёт ближайшее допустимое + объяснение, поле показывает подсказку (`useHint`) и перерисовывается (`key`-перемонтирование `NumField`, иначе при неизменном значении в базе поле остаётся с набранным). Границы редактора обязаны совпадать с `duelSettingsOf` (тест гоняет весь диапазон). Предпросмотр механики — БОЕВОЙ экран с `preview`: каждый эффект, который играет звук или пишет в мешок/ответы, начинается с `if (preview || …) return` (в `DuelRound.tsx` это проверяет тест исходника), хуки с записью получают `readOnly` (HANDOFF §3hd, этап 6).

**Модалка-портал рядом с `.host-actions` — оверлей ниже кнопок и без нажатий (10.136).** `.mz-overlay` — `z-index: 60`, `pointer-events: none`, а `.host-screen.mz-screen .host-actions` — 70: иначе открытая модалка «Лабиринта» перекрывает «Завершить раунд». Проверять `elementFromPoint` по всем трём темам. Окно вердикта в стенде ловить частыми замерами (опрос пульта раз в 2 с), а не «через N секунд»; математику проекции сцены менять только в `lib/mazeScene.ts` (HANDOFF §3he, этап 3).

**Новая служебная строка с номером раунда в ключе (`q-adjust-stk-N`, `q-maze-res-N`) — в `remapStakesRef` (`devSeedCheck.ts`), иначе сверка репетиции молча даёт нули (10.139).** `checkRoundScoring` гонит `computeTotals` по пакету «из одного раунда» (номер = 0), поэтому ключ с номером переписывается на `…-0`; забытый — и боевой подсчёт видит пустоту, а независимая сверка считает по настоящему номеру: расхождение выглядит как баг подсчёта. Граница редактора, зажатая «одной копией правил» с пультом (`fitMazeSetting`), обязана проверять и ПЕРЕКРЁСТНЫЕ условия (отрывок «от» ≤ «до») ДО диапазона: зажатое в границы значение тоже может их нарушить (так `до = 5` при `от = 15` записывалось, а игра читала 15).

**Правя `computeTotals`, правь `computeRoundScores`** — иначе строка на
табло не сходится сама с собой.

**Сверка должна быть независимой.** Формулу для проверки писать по
правилам словами, а не срисовывать с кода подсчёта, иначе она сравнивает
код сам с собой.

**Необратимый побочный эффект (запись в БД, начисление очков) — ПОСЛЕ
проверки условия, не до неё.** Если функция сначала пишет что-то
необратимое (`patchAnswer`, начисление баллов), а ПОТОМ проверяет,
актуально ли ещё это действие (CAS/guard) — при неактуальном условии
эффект уже применился, а пользователь видит «кнопка устарела», думая, что
не произошло ничего. Нашлось в `gradeMelody`/`passMelody`
(`lib/melodyActions.ts`, HANDOFF §3bx, находка 3): порядок операций
перевёрнут — сначала CAS-переход, и только если он реально прошёл (статус
`written`) — необратимый побочный эффект. Данные для эффекта (например
очки) считаются ВНУТРИ условия, на свежем состоянии, на котором CAS
реально прошёл, а не на внешнем снимке, который мог устареть.

**Анимация через `transition` стартует не в момент записи стиля.** На
тяжёлой сцене (декор темы, 3840, слабый ТВ) переход реально начинается
через сотни миллисекунд после `el.style.transform = …` (замерено по
`transitionstart`). Страховочный таймер «на случай, если `transitionend` не
придёт» отсчитывай от `transitionstart` + длительность из computed style,
а не от записи стиля — иначе он сработает раньше конца анимации, и элемент
«прыгнет» на полпути. И отдельно: общее `button { transition: all }`
(01-base) анимирует `visibility` — кнопка с `visibility: hidden` ещё долю
секунды видна; у кнопок, которые прячутся, ограничивай `transition` нужным
свойством. Разбор — HANDOFF §3ca.

**Черновик в `localStorage` по ключу вопроса — ключ живёт В САМОМ
состоянии.** Эффект «сохранить `st` под `storageKey`» на переходе вопроса
N→N+1 записывает состояние N под ключ N+1 раньше, чем эффект чтения его
заменит — правки/ответ «переезжают» на следующий вопрос, а данные N
перетираются. Правильно: `key` компонента по вопросу И ключ внутри
состояния (писать только если совпадает, на чужом — показывать чистое).
Пример — `lib/anagram.ts:persistAnagramLocal`, HANDOFF §3ca (9.74).

**Серверное время — только из базы, не с телефона.** Для всего, что
решает «кто раньше» (гонка «Скрэмбла»), время берётся из `answers.
accepted_at` (триггер 0015, `clock_timestamp()`), старт — из
`question_shown.shown_at` (тоже триггер). Клиент эти поля не пишет:
`AnswerPatch` их исключает, локальный сервер вырезает из тела запроса.
Бэкфилл миграции ставь ДО `create trigger` на ту же таблицу — иначе
триггер «сохранить старое значение» обнулит сам бэкфилл.

**Переход по игре пиши «откуда жали», а не слепо.** Номер вопроса в кнопке
берётся из снимка экрана, а снимок пульта на телефоне в кармане может быть
минутной давности (опрос замораживается) — слепой `gotoQuestion(step + 1)`
откатывал раунд с «Отвечайте» на 7-й вопрос. Новые кнопки/таймеры
переходов передают `from` (`navFrom(gameState)`) — `lib/navGuard.ts`,
HANDOFF §3cc.

**Точку старта звука подрезай по РЕАЛЬНОЙ длине файла ДО `play()`.**
Перемотка за конец файла = `playing` и сразу `ended`, элемент на паузе;
перемотка «потом» звук не возобновит. `playShared(url, { startAt,
keepTail })` делает это сам (`audioSource.seekSafely`) — HANDOFF §3cf.

**`useFitText` не мерит декор.** `scrollWidth/scrollHeight` включают
псевдоэлементы и свечения — у заголовка ГП `::before` втрое шире текста, и
подгонка ужимала вопрос до минимума. Мерить высоту блока (`offsetHeight`)
и ширину текста (`Range`) — HANDOFF §3cf.

**Медиа из репозитория кладётся в `public/`, а не в `docs/`.** `docs/`
пересобирается при каждом деплое, файл оттуда исчезнет.

**Квадрат/круг внутри flex-элемента произвольного размера — `aspect-ratio`
+ фиксированная ширина + `height: auto` НЕ гарантирует квадрат.** Если
высоту потом обрежет чужой `max-height` (другое правило, другая
специфичность, но то же свойство — не перекрывается), браузер по спеке
ужимает ТОЛЬКО высоту, ширина остаётся как есть — получается овал вместо
круга (ровно так уже отклоняли круглую `.jp-tile`: «вижу овалы»). Рабочий
приём — единица `cqmin` (1% от МЕНЬШЕЙ стороны контейнера-запроса):
пометить родителя `container-type: size` и брать `cqmin` на обе оси —
тогда квадрат гарантирован под ОБЕ стороны ячейки разом, как `object-fit:
contain` у `<img>`. Разбор — `HANDOFF.md`, раздел 3bs.

**`document.hidden` в jsdom по умолчанию `true`.** Несколько экранов
(`MelodyRound`, `RaceRound`, `SprintRound`, `RevealRound`, `HostScreen`)
проверяют `document.hidden` внутри условий эффектов, чтобы не крутить
звук/таймеры на свёрнутой вкладке. Любой render-тест на jsdom, который не
выставит явно `Object.defineProperty(document, 'hidden', { value: false,
configurable: true })` ДО монтирования, тихо получит другое поведение, чем
в реальном браузере — эффект просто не сработает, будто вкладка свёрнута,
и тест либо ложно зелёный, либо необъяснимо красный. Разбор — HANDOFF.md,
раздел 3bu.

**Сетевой вызов, от которого зависит `loading`-гейт, обязан быть в
try/catch с `setLoading(false)` в `finally`.** `supabase.auth.getUser()` —
сеть (`GET /auth/v1/user`), `getSession()` — локальное чтение
`localStorage`. Гейт входа висел вечно при офлайне именно из-за
незавёрнутого `getUser()`: `paper`-игра встала, хотя вообще не должна
зависеть от сети. Разбор — `HANDOFF.md`, раздел 3al.

**`AbortError` из `play()` значит «прервали», а не «отказ» — никогда не
должен уводить на запасной сетевой путь.** Это штатный сигнал спецификации
HTML (смена `src`/`pause()` до старта/чужая операция вытеснила), не
свидетельство того, что файл недоступен. Настоящий отказ загрузки браузер
называет иначе (`NotSupportedError` на 404 — подтверждено калибровкой
headless Chromium, `scripts/media-calibration.mjs`). Раньше `playAudio()`
уходил в `fetch` на ЛЮБУЮ ошибку прямого `play()`, включая `AbortError` —
и это, а НЕ VPN/прокси (как считалось три предыдущих захода подряд, HANDOFF
§3bt/§3bu/§3bv), было настоящей причиной гонки звука в «Угадай мелодию»
(HANDOFF §3bw, 9.59).

**Общий `<audio>` мелодии трогать только через `sharedAudio.ts`/
`SharedPlayback`.** В cleanup эффекта — `h.stop()` КОНКРЕТНОЙ операции
(`SharedPlayback`, возвращённой ИМЕННО этим вызовом `playShared()`), а не
глобальный `stopShared()` — иначе можно оборвать чужую, уже актуальную
операцию, запущенную другим эффектом позже. Исключение — места, которые
ОСОЗНАННО должны заглушить вообще всё (переход «ответа нет → ход дальше
сам» в `MelodyRound.tsx`).

**Озвучку (вопрос, ответ, правила) ставь в `src` через `voiceSrc(path)`/`voiceSrcFromUrl(url)`, а не `mediaUrl`.** Иначе она снова стримится с сервера во время проигрывания и может встать по буферу. Новый звуковой файл пака — в `lib/voicePaths.ts`, чтобы он качался заранее и считался в строке пульта; адрес blob в `<audio>` брать ОДИН раз при показе (смена `src` на лету перезапускает звук). HANDOFF §3fc.

**Мешок `melody` пишется только через `updateMelodyBag`/`melodyClick`
(`lib/sessionBag.ts`) с условием (`lib/melody.ts:guardMelody`).** Условие
обязано делать переход идемпотентным: повторный вызов на состоянии, где
запись уже применилась, должен вернуть `null` (нечего писать) или тот же
результат — не откатывать и не задваивать эффект. Слепая запись
(`patchSession`/`saveMelody`) — только для осознанного полного сброса
между раундами (триггер БД поднимет версию сам, устаревшие CAS-попытки,
летящие в этот момент, корректно не пройдут после сброса) или для
механик, ещё не переведённых на CAS («Своя игра» — HANDOFF §7, P2a).

---

## 6. Вёрстка

Юнит-тесты наложений не ловят. Проверка — рендер **настоящей** разметки
(с той же вложенностью, что в JSX) на собранном CSS в headless-браузере с
замером координат: пересекаются ли рамки, не уехал ли контент под кнопки
или под таймер. Модалка, вынесенная в стенде за `.host-screen`, вела себя
правильно и тем самым спрятала баг.

Проверять **по всем трём темам** (классика/киберпанк, Гарри Поттер,
Новый год) и **в обоих режимах игры**: у `paper` своя вёрстка — нет
колонки ответов, нет QR, у лобби свои размеры.

Если браузера в сессии нет — так и скажи. Не пиши «проверено», если
проверял только типами: на это здесь смотрят пристально.

---

## 7. Как отвечать

Ведущий — не программист по образованию и говорит об этом прямо. Значит:

- новые термины и любые команды в терминале объясняй словами, что они
  делают и что будет, если пойдёт не так;
- пиши по-русски, коротко, без канцелярита и без списков там, где хватает
  двух фраз;
- он общается прямо, включая мат при усталости. Это не требует извинений
  — это требует точной работы;
- когда ошибся — скажи, что именно сломал и как чинишь. Без
  самобичевания, но и без замалчивания;
- не обещай того, чего не сделал. Невыполненные обещания и непроверенная
  упаковка здесь замечаются сразу.

## 8. Что сейчас в работе

Смотри `HANDOFF.md`, раздел 7 — там актуальный бэклог. Крупное:

- **доступ к данным**: RLS включён, но политики складываются по «или», и
  разрешающие перекрывают строгие. `pack_questions` (с 0018, 10.64) читают только редакторы, телефон — урезанной функцией `player_pack_questions`; остаются: слово кроссворда/фраза «Скрэмбла» на телефонах и привязка команды к устройству (В2, HANDOFF §3en). Плановые работы
  после 06.09.2026;
- **переезд на self-host сделан**: единственная живая база теперь
  self-hosted Supabase на `ivan-quiz-party.ru` (разбор вариантов утрачен из дерева). Прежний пункт «уход от VPN» отсюда
  убран — ведущий уехал из России насовсем, VPN у него больше нет вовсе,
  а self-host открывается без VPN и без блокировок с любой точки;
- **редактор вопросов** — отдельной веткой, после того как содержимое
  пакетов будет доделано.

## 9. Субагенты (`.claude/agents/`)

Девять именованных ролей для делегирования:

| агент | модель | для чего |
|---|---|---|
| `architect` | Opus | только план — для крупных/сквозных задач (новая механика, RLS, что-то трогает больше одного экрана). Кода не пишет |
| `coder` | Sonnet | реализация по плану или напрямую — обычный выбор для правки кода |
| `qa-hunter` | Sonnet | баг описан, но не локализован, или вёрстка «где-то что-то налезает» — ищет и чинит, вёрстку проверяет рендером, а не на глаз |
| `dead-code-hunter` | Sonnet | чистка мёртвого CSS/TS из бэклога `HANDOFF.md` раздел 7 |
| `knowledge-keeper` | Sonnet, память в `.claude/agent-memory/` | «как это устроено», «почему так сделано» — когда ответ требует раскопок по коду, а не пересказа `CLAUDE.md` |
| `release-ops` | Haiku | механика GitHub/CI — деплой запускает только по прямому слову «деплой» в задании, никогда сама |
| `backlog-writer` | Haiku | заводит GitHub Issues с меткой после проверки на дубли |
| `reviewer` | Opus | придирчивое ревью накопленного диффа **перед деплоем** — ловит гонки состояния, забытые отмены асинхронных операций, неполную очистку эффектов, разошедшиеся копии одной логики. Только читает и репортит, не чинит сам (заводится 22.09.2026 после гонки в «Угадай мелодию», которую не поймали ни тесты, ни рендер-проверка — HANDOFF.md §3bt) |
| `techwriter` | Haiku | техпис + методолог: описывает проект документами в `docs-dev/guide/` (руководство ведущему, памятка игроку, устройство системы), ведёт карту документации и сверяет её с кодом. Код и `docs/` не трогает. Зовётся по слову ведущего после деплоя (заведён 03.12.2026) |

Бэклог и приоритизация — GitHub Issues + доска Projects, не кастомный
виджет: это уже авторизовано и видно с телефона.

### Кто решает, когда звать субагента

Решаю я сам, по ходу задачи, без запроса на каждый вызов — таково прямое
указание ведущего. Правило по умолчанию: **делаю сам**, как обычно делал
весь этот файл и `HANDOFF.md`. Делегирую только когда задача явно попадает
под `description` конкретного агента:

- задача — новая механика, изменение RLS/схемы или что-то, задевающее
  больше одного экрана и стоящее того, чтобы сперва расписать план —
  `architect`, затем его план — в `coder`;
- баг описан словами, но неизвестно, в каком файле — `qa-hunter`, а не
  сам роюсь наугад по всему `src/`;
- явная просьба «прибраться», «убрать мусор», «почистить CSS» — `dead-code-hunter`;
- вопрос про устройство проекта, который требует не пересказать
  `CLAUDE.md`, а реально покопаться в коде и связях между модулями —
  `knowledge-keeper` (он же копит память, чтобы не копаться дважды);
- явное «запушь»/«открой PR»/«задеплой» без содержательной работы вокруг —
  `release-ops`;
- «занеси в бэклог», «заведи задачу» — `backlog-writer`;
- **перед деплоем накопленного диффа (несколько коммитов/задач за сессию)
  — всегда `reviewer`**, отдельным заходом после того, как все правки уже
  прогнали свои `tsc`/`eslint`/`vitest`/`vite build` и запушены. Не на
  каждый мелкий коммит — дороже, чем пользы, а на весь дифф разом прямо
  перед словом «деплой».

**Крупную содержательную работу (с 18.11.2026, слово ведущего) делает
`coder`, а `reviewer` его проверяет.** Это про задачи на несколько
экранов/коммитов — вроде пакета правок темы «Книга»: не универсальный
безымянный агент, а `coder` по имени (модель Sonnet), затем `reviewer`
(Opus) на весь дифф перед деплоем; блокеры ревью чинит снова `coder`.
Деплой по-прежнему запускаю я и только по слову ведущего.

**Когда НЕ делегировать.** Каждый вызов субагента — холодный старт: он не
видит текущий диалог и заново вычитывает `CLAUDE.md`/`HANDOFF.md`/код. Для
мелкой изолированной правки (один файл, понятная причина — почти всё, что
случается в обычный вечер) это дороже, чем просто починить самому прямо в
разговоре. Субагенты — для задач, которые реально стоят отдельного холодного
контекста, не способ переложить с себя мелкую работу.
