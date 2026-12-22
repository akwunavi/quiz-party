// ═══ Действия ведущего/игры (перенос модели старого проекта) ═══
import { getRoomId } from '../lib/room'
import { room } from './transport'
import { isLocalMode } from './transport/mode'
import { supabase } from './supabase'
import { uuid } from './uuid'
import { navFrom, StaleNavError, patchSessionFrom, type NavFrom } from './navGuard'
import type { SessionPatch } from './transport/types'
import { serverIso } from './serverClock'
import { stakesBeforeNav, stakesPenaltyPossible } from './stakesPenaltyActions'

/** Переход по игре: с `from` — только если игра всё ещё там, откуда жали
 *  (lib/navGuard.ts, 9.78); без — как раньше, слепо. */
async function nav(patch: SessionPatch, from?: NavFrom): Promise<void> {
  // штраф за ставки (10.85): маркер закрытия/переоткрытия раунда пишется В ОДНОМ месте —
  // здесь, после проверки «откуда жали» и до записи перехода (stakesBeforeNav не бросает)
  if (from) return patchSessionFrom(from, patch, 3, stakesBeforeNav)
  // слепой путь: читать состояние ради штрафа только если в загруженных паках есть
  // раунд с включённой галочкой — для остальных механик ровно 0 лишних запросов
  if (stakesPenaltyPossible()) {
    const cur = await room.readSession(getRoomId()).catch(() => null)
    if (cur) await stakesBeforeNav(cur, patch)
  }
  return room.patchSession(getRoomId(), patch)
}

export async function selectPackAndStart(packId: string) {
  // Проверка до смены игры. В старой базе нельзя открывать лобби с тайными ставками.
  const {loadPack}=await import('./packLoader')
  const pack=await loadPack(packId,true)
  const topics=pack.rounds.filter(r=>r.mechanic==='wager')
  if(topics.length){
    const {wagerProblem}=await import('./wager')
    const reason=wagerProblem(topics[0],pack.settings?.play_mode==='paper')
    if(reason||topics.length>1)throw Error(reason||'Оставьте одну «Последнюю тему» в пакете')
    if(!isLocalMode()){
      const {error}=await supabase.rpc('topic_action',{p:{op:'check'}})
      if(error)throw Error('Не удалось проверить тайные ставки. Проверьте подключение и миграцию 0024.')
    }
  }
  const game_id = uuid()
  await room.patchSession(getRoomId(), {
    game_id, melody:{}, pack_id: packId, phase: 'lobby',
    round_number: 0, question_index: 0,
    timer_started_at: null, reveal: false, completed_rounds: [],
    // разбивка команд показывается ОДИН раз: на следующей игре она не нужна
    random_groups: [], jeopardy_opened: [],
  })
  await room.setPackStatus(packId, 'active')
  return game_id
}

export async function setPhase(phase: string, from?: NavFrom) {
  await nav({ phase }, from)
}

/** Перейти к раунду.
 *  Если на это место в игре назначен слайд-брифинг, сначала показываем его:
 *  ведущему не надо помнить про кнопку, слайд выходит сам там, где задуман.
 *  Индекс слайда кладём в question_index — как на экране финала. */
export async function gotoRound(round_number: number, slideIndex?: number, from?: NavFrom, extra?: SessionPatch) {
  await nav({
    ...extra,
    phase: slideIndex == null ? 'round_intro' : 'info',
    round_number,
    question_index: slideIndex ?? 0,
    timer_started_at: null, reveal: false,
  }, from)
}

// Правила размещения слайдов живут в отдельном модуле без клиента базы —
// так их можно покрыть тестами. Реэкспорт, чтобы места вызова не менялись.
export { slideForRound, slideBeforeFinale } from './slides'

/** Заставка «Интро» перед первым раундом — см. HostScreen phase 'intro'.
 *  Сама заставка, доиграв, вызывает gotoRound(0, ...) — тот же переход,
 *  что случился бы по кнопке «К первому раунду», если бы интро не было. */
export async function startIntro(from?: NavFrom) {
  await nav({ phase: 'intro', timer_started_at: null, reveal: false }, from)
}

/** Старт игры из лобби — ОДНА функция для проектора и пульта (ревью 10.39): с интро или сразу в 1-й раунд.
 *  `from` — «откуда жали»: повторный тап или замёрзший снимок лобби не сбросят уже идущую игру (§3cc). */
export async function startGame(o: { intro: boolean; slide?: number }, from?: NavFrom) {
  if (o.intro) await startIntro(from)
  else await gotoRound(0, o.slide, from)
}

/** Показать слайд-брифинг, не трогая номер раунда. */
export async function showSlide(slideIndex: number, from?: NavFrom) {
  await nav({ phase: 'info', question_index: slideIndex, timer_started_at: null, reveal: false }, from)
}

/** Останавливает звук на ЭТОЙ вкладке. На проекторе то же делает
 *  stopAllMedia в HostScreen — здесь для админки и телефонов. */
function hushLocal() {
  if (typeof document === 'undefined') return
  document.querySelectorAll('audio, video').forEach(el => {
    const m = el as HTMLMediaElement
    try { m.pause() } catch { /* уже недоступен */ }
  })
}

export async function gotoQuestion(question_index: number, from?: NavFrom) {
  // с `from` тишина — ПОСЛЕ проверки: отклонённый устаревший переход не
  // должен глушить звук текущего экрана (ревью 9.78)
  if (!from) hushLocal()
  // Таймер НЕ стартует здесь: хост запустит его после окончания озвучки
  await nav({
    phase: 'question', question_index,
    timer_started_at: null, reveal: false,
  }, from)
  if (from) hushLocal()
}

/** Вернуться к УЖЕ ПОКАЗАННОМУ вопросу «Скрэмбла» (кнопка «Назад» на
 *  пульте и проекторе, возврат с табло). gotoQuestion сбросил бы reveal и
 *  старт — вопрос перезапустился бы вживую: команды отвечали бы на уже
 *  виденную фразу, а старт в question_shown сдвинулся бы. Здесь ответ
 *  остаётся показанным, таймер не запущен (timer_started_at: null —
 *  тогда и AutoAdvance, считающий от старта, не уведёт с вопроса сам), и
 *  startTimer/markQuestionShown НЕ вызываются. HANDOFF §3ca, ревью 9.74. */
export async function gotoQuestionShown(question_index: number, from?: NavFrom) {
  if (!from) hushLocal()
  await nav({
    phase: 'question', question_index,
    timer_started_at: null, reveal: true,
  }, from)
  if (from) hushLocal()
}

/** Старт таймера (вызывается хостом после озвучки вопроса).
 *  Момент старта — это и есть «вопрос показан залу» для тайминга ответов
 *  (см. миграцию 0009): до этого момента отвечать формально можно, но
 *  реально команды ждут именно этой команды. question — необязательный:
 *  таймер используется и там, где посекундный анализ вопросов не нужен
 *  (например, обратный отсчёт «время ответов» между раундами) — тогда
 *  запись в question_shown просто не делается. */
export async function startTimer(question?: {
  gameId: string; roundNumber: number; questionRef: string; questionIndex?: number
}) {
  const now = serverIso()
  if (question?.questionIndex != null) {
    // Страховка через 2 секунды может видеть старый снимок. Запускать
    // разрешено только на прежнем вопросе с ещё пустым временем старта.
    await patchSessionFrom({
      game_id: question.gameId, round_number: question.roundNumber,
      phase: 'question', question_index: question.questionIndex, timer_started_at: null,
    }, { timer_started_at: now })
  } else {
    await room.patchSession(getRoomId(), { timer_started_at: now })
  }
  if (question) {
    // не блокируем игру, если это не записалось — markQuestionShown сама
    // логирует ошибку и не бросает (тайминг это аналитика, а не то, без
    // чего раунд не может продолжаться)
    await room.markQuestionShown({
      gameId: question.gameId, roundNumber: question.roundNumber,
      questionRef: question.questionRef, shownAt: now,
    })
  }
}

/** «Время ответов»: минута на подумать перед разбором (как в старом проекте). */
export async function startAnswerTime(from?: NavFrom) {
  await nav({
    phase: 'answer_time', timer_started_at: serverIso(), reveal: false,
  }, from)
}

/** Фаза показа ответов раунда: по одному, как в старом проекте. */
export async function gotoAnswers(question_index: number, revealed = false, from?: NavFrom) {
  await nav({
    phase: 'show_answers', question_index, reveal: revealed, timer_started_at: null,
  }, from)
}

export async function showScoreboard(from?: NavFrom) {
  await nav({ phase: 'scoreboard' }, from)
}

export async function startBreak(from?: NavFrom) {
  await nav({
    phase: 'break', timer_started_at: serverIso(),
  }, from)
}

export async function revealAnswer(from?: NavFrom) {
  await nav({ reveal: true }, from)
}

export async function markRoundCompleted(completed: number[]) {
  await room.patchSession(getRoomId(), { completed_rounds: completed })
}

/** Экран «считаем баллы» — игра в баре.
 *  Ведущий закрыл последний раунд и сводит бланки: залу нужен экран, который
 *  честно говорит, чего ждать, и не оставляет тишину на пять минут. Отдельная
 *  фаза, а не перерыв: из перерыва маршрут ведёт в следующий раунд, а отсюда —
 *  только к итогам, и уводит с неё ведущий, когда закончит считать. */
export async function startCounting(from?: NavFrom) {
  await nav({
    phase: 'counting', timer_started_at: serverIso(), reveal: false,
  }, from)
}

/** Старый флаг reveal сохраняется для совместимости. В новом пульте
 *  сценарий выбирается явно в melody.fin и не зависит от режима ввода. */
export async function finishGame(packId: string | null, bar = false, from?: NavFrom) {
  // финал всегда начинается с нулевого шага, иначе подхватится индекс вопроса
  let origin = from
  if (!origin?.game_id) {
    const current = await room.readSession(getRoomId())
    if (!current?.game_id) throw new StaleNavError()
    origin = { ...navFrom(current), ...from, game_id: current.game_id }
  }
  const gameId = origin.game_id
  await nav({ phase: 'finale', question_index: 0, reveal: bar }, { ...origin, pack_id: packId })
  if (packId) {
    await room.setPackStatus(packId, 'played')
    // last_game_id — для выгрузки статистики из редактора (issue #3): там
    // нет доступа к активной комнате, только к пакету, поэтому запоминаем
    // сюда id игры, которая только что доиграла. game_id ещё не сброшен —
    // resetGame() перезапишет его отдельным, более поздним действием.
    // Вне 13 операций транспорта: это поле packs, не game_sessions, и
    // отдельного метода под него сознательно нет (см. transport/types.ts) —
    // прямой вызов Supabase остаётся здесь, как редакторская мелочь на
    // стыке с игровым потоком. `packs`/`pack_plays` — облачные таблицы, у
    // локального сервера бара их нет и быть не может (см. HANDOFF §3aq) —
    // в локальном режиме этот шаг пропускаем целиком. Весь блок — в
    // try/catch: запись истории отыгрышей — аналитика для редактора, а не
    // то, без чего переход в финал обязан сорваться, провал здесь не
    // должен ронять игру ведущему в руках.
    if (!isLocalMode()) {
      try {
        // После перехода комната уже может обслуживать следующую игру.
        await supabase.from('packs').update({ last_game_id: gameId }).eq('id', packId)
        await supabase.from('pack_plays').upsert(
          { pack_id: packId, game_id: gameId },
          { onConflict: 'pack_id,game_id', ignoreDuplicates: true },
        )
      } catch (e) {
        console.error('finishGame: не удалось записать историю отыгрышей пакета', e)
      }
    }
  }
}

export async function registerTeam(
  name: string, color: string, game_id: string, icon: string | null = null, id?: string,
) {
  return room.upsertTeam({ ...(id ? { id } : {}), name, color, icon, game_id, last_seen_at: serverIso() })
}

/** Heartbeat игрока — раз в полинг обновляем last_seen_at. */
export async function heartbeat(teamId: string) {
  await room.patchTeam(teamId, { last_seen_at: serverIso() })
}

/** Полный сброс игры: активный пакет возвращается в ready, состояние — в лобби без пакета. */
export async function resetGame() {
  // Единственное место, где статус пакета переводится НАЗАД в ready по
  // условию «status = active», а не по конкретному id — оставлено прямым
  // вызовом Supabase: setPackStatus в транспорте принимает id пакета, а тут
  // мы его сознательно не знаем (могло смениться несколько активных за
  // историю комнаты, чистим всё, что осталось активным). `packs` —
  // облачная таблица, локальный сервер бара её не имеет (см. HANDOFF §3aq):
  // в локальном режиме этот шаг пропускаем, а не даём ему упасть на
  // недоступном облаке.
  if (!isLocalMode()) {
    await supabase.from('packs').update({ status: 'ready' }).eq('status', 'active')
  }
  await room.patchSession(getRoomId(), {
    game_id: uuid(), pack_id: null, phase: 'lobby',
    round_number: 0, question_index: 0,
    timer_started_at: null, reveal: false, completed_rounds: [],
    // разбивка команд показывается ОДИН раз: на следующей игре она не нужна
    random_groups: [], jeopardy_opened: [], melody: {},
  })
}

/** Удалить команду вместе с её ответами (ведущий ошибся при вводе). */
export async function deleteTeam(teamId: string) {
  await room.deleteAnswers({ team_id_in: [teamId] })
  await room.deleteTeam(teamId)
}

/** Переименовать команду — на бумаге название часто уточняют по ходу. */
export async function renameTeam(teamId: string, name: string) {
  await room.patchTeam(teamId, { name })
}

/** Новая игра С ПОЛНОЙ ОЧИСТКОЙ.
 *  Обычный resetGame просто выдаёт новый game_id — старые ответы и команды
 *  остаются в базе навсегда и копятся от игры к игре. Здесь они удаляются.
 *  Действие необратимо: истории прошлых игр не останется. */
export async function resetGameHard() {
  const roomId = getRoomId()
  const s = await room.readSession(roomId)
  const gameId = s?.game_id
  if (gameId) {
    // ответы удаляем ПЕРВЫМИ: на них ссылаются оценки.
    // deleteAnswers возвращает число ОСТАВШИХСЯ строк — ей и проверяем.
    const aLeft = await room.deleteAnswers({ game_id: gameId })

    // Команды по game_id массово транспорт не умеет (deleteTeam — по
    // одному id, см. transport/types.ts) — оставлено прямым вызовом
    // Supabase, как и было; проверка «реально ли удалилось» — той же
    // формой count/head, что и раньше. При запрещающей политике RLS
    // Postgres не отдаёт ошибку — он просто не видит строк, и удаление
    // «проходит», ничего не удалив. Без этой проверки кнопка врала бы
    // об успехе.
    await supabase.from('teams').delete().eq('game_id', gameId)
    const { count: tLeft } = await supabase.from('teams')
      .select('id', { count: 'exact', head: true }).eq('game_id', gameId)

    if (aLeft > 0 || (tLeft ?? 0) > 0) {
      throw new Error(
        `Очистка не сработала: осталось ответов ${aLeft}, команд ${tLeft ?? '?'}. `
        + 'База запрещает удаление. Выполни миграцию supabase/migrations/0004_hard_reset.sql '
        + 'в SQL-редакторе Supabase и повтори.')
    }
  }
  // Чистим и ОСИРОТЕВШИЕ данные прошлых игр: обычный сброс лишь выдавал
  // новый game_id, а строки со старыми id оставались в базе навсегда.
  await purgeOldGames()
  await resetGame()
}

/** Удалить ответы и команды игр, которых больше нет ни в одной комнате.
 *  Кросс-игровая чистка по НЕ-списку (`not in`) — вне формы 13 операций
 *  транспорта (deleteAnswers бьёт по одному game_id или списку team_id, не
 *  по отрицанию списка game_id) и вне отдельной комнаты вообще: работает
 *  сразу по всем комнатам. Оставлено прямым Supabase-вызовом. */
export async function purgeOldGames() {
  const { data: sessions } = await supabase.from('game_sessions').select('game_id')
  const live = (sessions ?? []).map(r => r.game_id).filter(Boolean) as string[]
  if (live.length === 0) return
  const list = `(${live.map(id => `"${id}"`).join(',')})`
  await supabase.from('answers').delete().not('game_id', 'in', list)
  await supabase.from('teams').delete().not('game_id', 'in', list)
}
