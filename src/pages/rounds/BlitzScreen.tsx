import { useEffect, useMemo, useRef } from 'react'
import { AfterRoundActions, AfterRoundNav } from '../../components/AfterRoundNav'
import { HostActions } from '../../components/screens/ProjectorControls'
import { displayAnswer } from '../../components/screens/QuestionScreen'
import { isForestTheme } from '../../forest/config'
import { ForestBlitz } from '../../forest/rounds/ForestRounds'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { useTeams } from '../../hooks/useTeams'
import { createAudio } from '../../lib/audioSource'
import { autocheck } from '../../lib/autocheck'
import { blitzResults } from '../../lib/blitz'
import { useBlitz, saveBlitz, saveBlitzResults } from '../../lib/blitzApi'
import { afterBlitzFinished, blitzShownIds } from '../../lib/blitzPool'
import {
  toResults, initBlitz, showQuestion, answerCorrect, answerWrong, skip, pauseForCheck,
  resumeAfterCheck, finishNoQuestions, pickNext, currentTeam, NEXT_DELAY_MS,
  FINAL_WRONG_DELAY_MS, MAX_ATTEMPTS, SKIP_MARK, blitzAnswerVisible, type BlitzState,
} from '../../lib/blitzState'
import { markPlayed } from '../../lib/editorApi'
import { mediaUrl } from '../../lib/media'
import type { LoadedPack } from '../../lib/packLoader'
import { serverNow } from '../../lib/serverClock'
import { room } from '../../lib/transport'
import { TheatreBlitz } from '../../theatre/speed/Speed'
import type { Question } from '../../types/quiz'
import { BlitzBoard, BlitzDice } from './BlitzRound'

/** Блиц на проекторе: кубик до старта, доска во время раунда, итоги после.
 *  Состояние читается тем же опросом, что и в админке, — один источник
 *  правды, чтобы пульт и экран не разошлись. */
export function BlitzScreen({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const { state, setState, ready } = useBlitz(gameState.game_id, gameState.round_number)
  const teams = useTeams(gameState.game_id)
  // Опрос чаще, чем обычные 2000мс: таймер команды тикает, пока проектор
  // не заметил присланный ответ (пауза ставится ПОСЛЕ этого, см. шаг 3
  // «АВТОПРОВЕРКА» ниже) — на редком опросе секунды команды сгорали
  // впустую на ожидание, хотя реально ждать было нечего.
  const answers = useAnswers(gameState.game_id, gameState.round_number, 400)
  const bank = useMemo(
    () => round.questions.map(q => ({ id: q.id, hidden: q.hidden })),
    [round.questions])
  const settings = round.settings as { teamSeconds?: number; timeoutPenalty?: number; bg_music?: string }

  // Фоновая музыка блица — раньше поле было скрыто в редакторе вместе со
  // всем остальным блоком настроек (у блица свой таймер), и раунд играл в
  // тишине. Играет всё время, пока раунд открыт, а не по вопросам — у
  // блица нет общего таймера раунда, только свой на команду.
  useEffect(() => {
    const bg = settings.bg_music ?? pack.settings?.bg_music
    if (!bg) return
    let cancelled = false
    const a = createAudio(); a.src = mediaUrl(bg)
    a.loop = true; a.volume = 0.6
    // play() асинхронный: пауза до его старта ничего не делает, и трек всё
    // равно заиграл бы — уже поверх следующего экрана (та же гонка, что и с
    // озвучкой вопроса, см. QuestionAudio выше).
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    return () => { cancelled = true; try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }, [round.id, settings.bg_music, pack.settings?.bg_music])

  // Проектор ведёт раунд сам: он бросает кубик, ловит ответы, проверяет их
  // и листает вопросы. Ведущему остаются только кнопки вмешательства.
  // Раньше каждый шаг требовал нажатия в админке — играть было невозможно.
  const busy = useRef(false)
  const push = async (next: BlitzState) => {
    if (busy.current) return
    busy.current = true
    setState(next)
    try {
      await saveBlitz(gameState.game_id, gameState.round_number, next, gameState.pause_ms)
      // Итоги раунда пишет ТОТ, КТО ЕГО ВЕДЁТ. Когда управление переехало
      // на проектор, запись осталась в админке — и в общий зачёт улетали
      // нули, хотя таблица на экране показывала баллы.
      if (next.finished && !state?.finished) {
        // Одним запросом, не через очередь ответов — см. saveBlitzResults.
        await saveBlitzResults(gameState.game_id, gameState.round_number,
          blitzResults(toResults(next), settings.timeoutPenalty ?? 10))
        // 9.80: всё, что не успели показать, — обратно в банк блица для
        // следующих квизов (lib/blitzPool.ts). В фоне и без ошибок на экран:
        // без входа редактора на проекторе запись не пройдёт — тогда это
        // делается кнопкой в редакторе; повтор ничего не задвоит.
        void afterBlitzFinished(round.id, blitzShownIds(state, next)).catch(err =>
          console.warn('банк блица: неотыгранные не вернулись —', err instanceof Error ? err.message : err))
      }
    } catch (err) {
      // Переход на табло повторно проверит запись и восстановит пропуски.
      console.warn('Блиц не подтвердил запись', err)
    } finally { busy.current = false }
  }

  // ── 1. Кубик бросается САМ ──
  // Крутится ~3 секунды и останавливается. Ведущему не надо ничего нажимать.
  useEffect(() => {
    if (!ready || state || teams.length < 2) return
    let cancelled = false
    const init = () => {
      const order = [...teams].sort(() => Math.random() - 0.5).map(x => x.id)
      // Do not optimistically replace a round another projector has already started.
      void saveBlitz(gameState.game_id, gameState.round_number,
        initBlitz(order, settings.teamSeconds ?? 60), gameState.pause_ms, true)
        .catch(() => { if (!cancelled) t = setTimeout(init, 2000) })
    }
    let t = setTimeout(init, 3000)
    return () => { cancelled = true; clearTimeout(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, state, teams.length, gameState.game_id, gameState.round_number, gameState.pause_ms])

  // ── 2. Первый вопрос выезжает сам после показа кубика ──
  useEffect(() => {
    if (!state || state.finished || state.current) return
    const t = setTimeout(() => {
      const next = pickNext(bank, state.used)
      if (!next) return void push(finishNoQuestions(state))
      void markPlayed(next.id, round.id).catch(() => {})
      void push(showQuestion(state, next.id, serverNow()))
    }, NEXT_DELAY_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state?.current, state?.turn, state?.finished])

  // ── 3. АВТОПРОВЕРКА ──
  // Как только команда прислала ответ, время замирает и считается вердикт.
  // По спеке таймер не должен идти во время проверки — раньше он тикал,
  // пока ведущий не нажмёт кнопку.
  const cur = state?.current
  const q = cur ? round.questions.find(x => x.id === cur.questionId) : undefined
  const active = state ? currentTeam(state) : undefined
  useEffect(() => {
    if (!state || !cur || !q || !active) return
    const mine = answers.find(a =>
      a.team_id === active && a.question_ref === `q-${q.id}`)
    if (!mine?.answer_text) return
    if (cur.lastAnswer === mine.answer_text) return      // уже проверяли
    // Скип приходит обычным ответом с меткой: команда сама решает, когда
    // сдаться. Проверять его нечего — сразу минус очко и ход дальше.
    if (mine.answer_text === SKIP_MARK) {
      void push(skip(resumeAfterCheck(state, serverNow()), serverNow()))
      return
    }
    const ok = autocheck(q.answer, mine.answer_text) === true
    void push(pauseForCheck(state, serverNow(), ok ? 'ok' : 'no', mine.answer_text))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, cur?.questionId, cur?.lastAnswer])

  // ── 4. Вердикт применяется сам через 5 секунд (на исчерпанной 3-й
  //      попытке — быстрее, см. FINAL_WRONG_DELAY_MS) ──
  // Окно нужно ведущему: он видит верный ответ и успевает поправить. На
  // последней попытке поправлять уже нечего — команда всё равно не может
  // попробовать снова, и полное окно ощущалось как зависание (кнопки не
  // отвечают, ход не передаётся). Ответ команда узнает после передачи
  // хода — BlitzBoard берёт его из state.lastReveal.
  const isFinalWrong = cur?.verdict === 'no' && cur.attempts + 1 >= MAX_ATTEMPTS
  useEffect(() => {
    if (!state || !cur?.verdict) return
    // Отсчёт идёт от ПЕРВОЙ паузы, а не от последнего ответа. Иначе команда,
    // отправляя правки каждые четыре секунды, держала бы свой таймер
    // остановленным сколько угодно: время на проверку не списывается.
    const delay = isFinalWrong ? FINAL_WRONG_DELAY_MS : NEXT_DELAY_MS
    const wait = Math.max(0, delay - (serverNow() - (cur.pausedAt ?? serverNow())))
    const t = setTimeout(() => {
      const now = serverNow()
      const resumed = resumeAfterCheck(state, now)
      // Оценку проставляем и самому ответу: иначе он остаётся
      // «неоценённым» и портит сводку по раунду.
      const row = answers.find(a =>
        a.team_id === active && a.question_ref === `q-${cur.questionId}`)
      if (row) {
        void room.patchAnswer(row.id, { is_correct: cur.verdict === 'ok' }).catch(() => {})
      }
      void push(cur.verdict === 'ok' ? answerCorrect(resumed, now) : answerWrong(resumed, now))
    }, wait)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur?.verdict, cur?.lastAnswer])

  // «Волшебный лес»: деревца-часы. Ход раунда (кубик, автопроверка, запись итогов) — эффекты выше, без изменений;
  // сцена получает то же состояние блица, что BlitzBoard, и сама ничего не пишет.
  if ((pack.theme==='theatre'||isForestTheme(pack.theme))) {
    const BlitzView=pack.theme==='theatre'?TheatreBlitz:ForestBlitz
    return (
      <>
        <BlitzView state={state} teams={teams} bank={bank} teamSeconds={settings.teamSeconds ?? 60}
          penalty={settings.timeoutPenalty ?? 10}
          question={id => { const rq = round.questions.find(x => x.id === id); return rq ? { text: rq.question_text, answer: displayAnswer(rq as Question) } : undefined }} />
        <HostActions>
          {state?.finished ? <AfterRoundNav pack={pack} gameState={gameState} /> : state && <>
            {cur?.verdict && (
              <button className="ghost" onClick={() => {
                const now = serverNow()
                const r = resumeAfterCheck(state, now)
                void push(cur.verdict === 'ok' ? answerWrong(r, now) : answerCorrect(r, now))
              }}>Исправить на «{cur.verdict === 'ok' ? 'неверно' : 'верно'}»</button>
            )}
            {cur && cur.verdict !== 'ok' && (
              <button className="ghost" onClick={() => void push(skip(state, serverNow()))}>Скип −1</button>
            )}
            <button className="ghost dark" onClick={() => {
              if (confirm('Завершить блиц досрочно?')) void push(finishNoQuestions(state))
            }}>Завершить раунд</button>
          </>}
        </HostActions>
      </>
    )
  }

  if (!state) {
    return (
      <div className="host-screen grid-bg bz-screen">
        <div className="host-topbar"><span className="mono-tag">БЛИЦ</span></div>
        <BlitzDice teams={teams} rolling book={pack.theme === 'ny_book'} />
      </div>
    )
  }

  if (state.finished) {
    const rows = blitzResults(toResults(state), settings.timeoutPenalty ?? 10)
    return (
      <div className="host-screen grid-bg sb-screen">
        <div className="mono-tag">ИТОГИ БЛИЦА</div>
        <table className="score-table">
          <thead><tr><th></th><th>Команда</th><th>Очки</th><th>Баллы</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.teamId}>
                <td>{r.place}{r.shared ? '=' : ''}</td>
                <td>{teams.find(t => t.id === r.teamId)?.name ?? '—'}</td>
                <td>{r.points}</td>
                <td>{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <AfterRoundActions pack={pack} gameState={gameState} />
      </div>
    )
  }

  // Кубик показываем, пока не выехал первый вопрос: так видно, кому выпало.
  const started = state.current != null
    || Object.values(state.correct).some(v => v > 0)
    || Object.values(state.missed).some(v => v > 0)

  // Пауза между ходами (current уже null, следующий вопрос ещё не выехал,
  // см. эффект 2 выше) — момент показать, каким был верный ответ, ЛЮБОЙ
  // команде: правильно ответившей, ошибившейся все три раза и скипнувшей.
  // Раньше ответ узнавала только команда, угадавшая с первой попытки (и то
  // не факт — сам блок исчезал вместе с current). lastReveal переживает
  // обнуление current именно для этого разрыва (lib/blitzState.ts).
  const reveal = !cur && state.lastReveal ? (() => {
    const rq = round.questions.find(x => x.id === state.lastReveal!.questionId)
    if (!rq) return undefined
    return { questionText: rq.question_text, answerText: displayAnswer(rq as Question),
      verdict: state.lastReveal!.verdict }
  })() : undefined

  return (
    <>
      <BlitzBoard book={pack.theme === 'ny_book'} teams={teams} state={state} bank={bank}
        questionText={q?.question_text}
        verdict={cur?.verdict}
        reveal={reveal}
        // Верный ответ показываем ТОЛЬКО когда ход закрыт: команда ответила
        // верно или исчерпала попытки. При неверной попытке с оставшимися
        // шансами подсказывать нельзя — иначе следующая попытка бессмысленна.
        answerText={blitzAnswerVisible(cur)
          ? displayAnswer(q as Question) : undefined}
        dice={!started ? <BlitzDice teams={teams} rolling={false} pickedId={state.order[0]} book={pack.theme === 'ny_book'} /> : undefined}
      />
      {/* ── 5. Управление с проектора ──
          Те же действия, что в админке: ведущему не надо держать телефон,
          чтобы вести раунд. */}
      <HostActions>
        {cur?.verdict && (
          <button className="ghost" onClick={() => {
            const now = serverNow()
            const r = resumeAfterCheck(state, now)
            void push(cur.verdict === 'ok' ? answerWrong(r, now) : answerCorrect(r, now))
          }}>Исправить на «{cur.verdict === 'ok' ? 'неверно' : 'верно'}»</button>
        )}
        {/* Скип доступен, пока команда ещё может отвечать. Условие было
            `!cur.verdict`, и кнопка исчезала на первой же ошибке — вернуть
            ход было нечем, кроме завершения раунда. */}
        {cur && cur.verdict !== 'ok' && (
          <button className="ghost" onClick={() => void push(skip(state, serverNow()))}>
            Скип −1
          </button>
        )}
        <button className="ghost dark" onClick={() => {
          if (confirm('Завершить блиц досрочно?')) void push(finishNoQuestions(state))
        }}>Завершить раунд</button>
      </HostActions>
    </>
  )
}
