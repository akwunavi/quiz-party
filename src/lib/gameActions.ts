// ═══ Действия ведущего/игры (перенос модели старого проекта) ═══
import type { GameState } from '../types/quiz'
import { getRoomId } from '../lib/room'
import { room } from './transport'
import { isLocalMode } from './transport/mode'
import { supabase } from './supabase'
import { uuid } from './uuid'
import { navFrom, navMatches, StaleNavError, patchSessionFrom, type NavFrom } from './navGuard'
import type { SessionPatch } from './transport/types'
import { loadPack } from './packLoader'
import { wagerProblem } from './wager'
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

export async function selectPackAndStart(packId: string, from: NavFrom) {
  // Проверка до смены игры. В старой базе нельзя открывать лобби с тайными ставками.
  const pack = await loadPack(packId, true)
  const topics=pack.rounds.filter(r=>r.mechanic==='wager')
  if(topics.length){
    const reason=wagerProblem(topics[0],pack.settings?.play_mode==='paper')
    if(reason||topics.length>1)throw Error(reason||'Оставьте одну «Последнюю тему» в пакете')
    if(!isLocalMode()){
      const { data, error } = await supabase.rpc('topic_action', { p: { op: 'check', capability: 'answersFromRead' } })
      if (error) throw Error('Не удалось проверить тайные ставки. Проверьте подключение.')
      if (data?.answersFromRead !== true) throw Error('Для «Последней темы» требуется обновление базы 0031.')
    }
  }
  const game_id = uuid()
  const patch: SessionPatch = {
    game_id, melody:{}, pack_id: packId, phase: 'lobby',
    round_number: 0, question_index: 0,
    timer_started_at: null, reveal: false, completed_rounds: [],
    // разбивка команд показывается ОДИН раз: на следующей игре она не нужна
    random_groups: [], jeopardy_opened: [],
  }
  await patchSessionFrom(from, patch)
  await room.setPackStatus(packId, 'active')
  return game_id
}

export async function setPhase(phase: string, from: NavFrom) {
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

/** Только явное нажатие ведущего может заменить текущий отсчёт.
 * Повтор не сдвигает первоначальную отметку показа для аналитики. */
export async function repeatTimer(gs: GameState, questionRef?: string) {
  if (gs.phase !== 'question' && gs.phase !== 'answer_time') throw new StaleNavError()
  const now = serverIso()
  await patchSessionFrom({
    ...navFrom(gs), pack_id: gs.pack_id, reveal: gs.reveal, timer_started_at: gs.timer_started_at,
  }, { timer_started_at: now })
  if (gs.phase === 'question' && questionRef && gs.timer_started_at == null) {
    await room.markQuestionShown({
      gameId: gs.game_id, roundNumber: gs.round_number, questionRef, shownAt: now,
    })
  }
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

export async function revealAnswer(from: NavFrom) {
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
  const roomId = getRoomId()
  const gameId = origin.game_id
  if (!gameId) throw new StaleNavError()
  await nav({ phase: 'finale', question_index: 0, reveal: bar }, { ...origin, pack_id: packId })
  if (!packId) return
  if (isLocalMode()) return room.setPackStatus(packId, 'played')
  // Финал уже открыт. Пульт отдельно проверяет историю и предлагает повтор.
  try { await recordFinal(roomId, gameId, packId) }
  catch (error) { console.error('История игры не подтверждена', error) }
}

export async function recordFinal(roomId: string | null, gameId: string, packId: string) {
  if (!roomId || isLocalMode()) throw Error('Нет облачной комнаты')
  const { data, error } = await supabase.rpc('record_final', {
    p_room: roomId, p_game: gameId, p_pack: packId,
  })
  if (error || data !== true) throw Error(error?.message || 'Нет подтверждения записи истории')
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
export async function resetGame(expectedGame?: string, from?: NavFrom) {
  const roomId = getRoomId()
  if (!isLocalMode()) {
    const current = await room.readSession(roomId)
    if (!roomId || !current?.game_id || (expectedGame && expectedGame !== current.game_id) || current.state_rev == null) throw new StaleNavError()
    if (from && !navMatches(current, from)) throw new StaleNavError()
    const { data, error } = await supabase.rpc('new_room_game', {
      p_room: roomId, p_game: current.game_id, p_rev: current.state_rev,
    })
    if (error || data !== true) throw Error(error?.message || 'Сброс не подтверждён')
    return
  }
  const reset: SessionPatch = {
    game_id: uuid(), pack_id: null, phase: 'lobby',
    round_number: 0, question_index: 0,
    timer_started_at: null, reveal: false, completed_rounds: [],
    // разбивка команд показывается ОДИН раз: на следующей игре она не нужна
    random_groups: [], jeopardy_opened: [], melody: {},
  }
  if (from) return patchSessionFrom(from, reset)
  if (expectedGame) {
    const state = await room.readSession(roomId)
    if (!state || state.game_id !== expectedGame) throw new StaleNavError()
    return patchSessionFrom(navFrom(state), reset)
  }
  await room.patchSession(roomId, reset)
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

export async function clearLobby(gameId: string, teams: string[]) {
  const roomId = getRoomId()
  if (!roomId || !gameId || isLocalMode() || !teams.length) throw Error('Нет команд в облачном лобби')
  const { data, error } = await supabase.rpc('clear_lobby', {
    p_room: roomId, p_game: gameId, p_teams: teams,
  })
  if (error || data !== teams.length) throw Error(error?.message || 'Очистка не подтверждена')
}
