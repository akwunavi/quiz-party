import {Stage as TopicStage} from '../../theatre/Stage'
import { WagerPrompt } from '../wager/WagerPrompt'
import { wagerSeconds } from '../../lib/wager'
import {WagerBoard} from '../wager/Wager'
import {SpyPreview} from '../spy/SpyBoard'
// ═══ Полноэкранный предпросмотр вопроса: ровно как увидят на проекторе ═══
//
// Тонкая оболочка: маршрутизирует по round.mechanic на ТЕ ЖЕ компоненты,
// что рендерит боевой проектор (HostScreen.tsx + rounds/*.tsx) — до 9.51 тут
// жила независимая копия разметки, которая не знала ни про масштаб картинки,
// ни про рамку темы, ни про шесть из тринадцати механик (HANDOFF.md).
//
// НИКАКИХ классов вопроса/вариантов/спринта здесь напрямую не пишем — если
// понадобилась своя вёрстка, это симптом, что где-то опять заводится копия
// вместо переиспользования (см. preview-no-copy.test.ts).
import { HostActions } from '../../components/screens/ProjectorControls'
import { useMemo, useState } from 'react'
import { QUESTION_SCREEN_MECHANICS } from '../../lib/layoutRects'
import { isForestTheme } from '../../forest/config'
import { ThemeLayer } from '../../components/ThemeLayer'
import { PreviewPlayback } from '../../components/previewPlayback'
import { Timer } from '../../components/Timer'
import { QuestionFrame } from '../host/QuestionFrame'
import { isNyTheme, isPlainQuestion } from '../../ny/density'
import { afterRoundPlan } from '../../lib/afterRound'
import { backFromReview } from '../../lib/hostNavigation'
import { SprintBoard } from '../rounds/SprintRound'
import { RevealBoard } from '../rounds/RevealRound'
import { JeopardyBoard } from '../rounds/JeopardyRound'
import { MelodyBoard } from '../rounds/MelodyRound'
import { RaceBoard } from '../rounds/RaceRound'
import { BlitzBoard } from '../rounds/BlitzRound'
import { TheatreBlitz } from '../../theatre/speed/Speed'
import { ForestBlitz } from '../../forest/rounds/ForestRounds'
import { AnagramBoard } from '../rounds/AnagramRound'
import { DuelBoard } from '../rounds/DuelRound'
import { MazeBoard } from '../rounds/MazeRound'
import { initBlitz, showQuestion } from '../../lib/blitzState'
import { previewTeams, previewAnswers, previewGameState, previewStages, previewSelection } from '../../lib/previewState'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import { serverNow } from '../../lib/serverClock'
import { useLayoutEdit } from './useLayoutEdit'
import { AnswerScreen } from '../../components/screens/AnswerScreen'
import { autocheck } from '../../lib/autocheck'

export function QuestionPreview({ pack, round: sourceRound, qIndex: sourceIndex, onClose, canEdit = false, whyReadOnly, onSaved }: {
  /** права на правку пакета (lib/packRights) — для кнопки «Компоновка» */
  canEdit?: boolean; whyReadOnly?: string | null; onSaved?: () => void
  pack: LoadedPack; round: LoadedRound
  /** Индекс вопроса в round.questions — не используется механиками без
   *  списка вопросов (jeopardy/melody/race), там доска/тема задаются
   *  настройками раунда целиком. */
  qIndex: number
  onClose: () => void
}) {
  const { round, qIndex } = useMemo(() => previewSelection(sourceRound, sourceIndex), [sourceRound, sourceIndex])
  const stages = previewStages(round.mechanic, round.settings)
  const [stageState, setStageKey] = useState(stages[0]?.key)
  const q0 = round.questions[qIndex]
  const isDuel = round.mechanic === 'melody_duel'
  const isMaze = round.mechanic === 'maze'
  // у дуэли и лабиринта свой экран — ручной компоновки нет (кнопка «Компоновка» не нужна); трек — индекс среди не скрытых (как в игре)
  const lay = useLayoutEdit({ pack, round, q: isDuel || isMaze ? undefined : q0, canEdit, whyReadOnly, onSaved })
  const duelTrack = isDuel || isMaze ? Math.max(0, round.questions.filter(x => !x.hidden).findIndex(x => x.id === q0?.id)) : qIndex
  // «3 попытки» в режиме «Компоновка»: вкладка «Вопрос» — фаза 3, но с preview.showAllPics (RevealBoard рисует все картинки сразу, и авто-замер видит каждую), «Ответ» — разбор; вкладки фаз на это время не действуют
  const stageKey = lay.open && round.mechanic === 'four_pics' ? (lay.screen === 'answer' ? 'review' : 'phase3') : stageState
  // «3 попытки» получает раунд с подставленным черновиком компоновки (RevealBoard читает q из round.questions)
  const roundView = round.mechanic === 'four_pics' && lay.qView ? { ...round, questions: round.questions.map((x, i) => (i === qIndex ? lay.qView! : x)) } : round
  const teams = previewTeams()
  const roundIdx = Math.max(0, pack.rounds.findIndex(r => r.id === round.id))
  const gameState = previewGameState(pack, round, roundIdx, duelTrack, stageKey)
  const answers = previewAnswers(round, qIndex, stageKey, teams, gameState.round_number)
  const preview = { teams, answers, showAllPics: lay.open && lay.screen === 'question' }
  const q = lay.qView
  // На одиночной сцене Леса крестик уходит из угла с номером вопроса.
  // У досок с переключателями фаз место по центру уже занято.
  const answerPhase = lay.open && lay.screen === 'answer' && round.mechanic !== 'four_pics'
  const forestQuestion = isForestTheme(pack.theme) && (QUESTION_SCREEN_MECHANICS.has(round.mechanic) || round.mechanic === 'sprint')

  return <PreviewPlayback.Provider value={true}>
    <div className={forestQuestion ? 'pv-backdrop pv-forest-question' : 'pv-backdrop'}>
      <button className="pv-close ico" data-tip="Закрыть" disabled={lay.saving} onClick={onClose}>✕</button>
      {lay.button && <div className="pv-stages pv-lay">{lay.button}</div>}
      {lay.overlay}
      {stages.length > 1 && (
        <div className="pv-stages">
          {stages.map(st => (
            <button key={st.key} type="button"
              className={`pv-stage${st.key === stageKey ? ' active' : ''}`}
              onClick={() => setStageKey(st.key)}>{st.label}</button>
          ))}
        </div>
      )}
      {/* То же полотно и та же плотность декора, что в HostScreen. */}
      <ThemeLayer noChrome theme={pack.theme} isProjector phase={answerPhase ? 'show_answers' : 'question'}
        plain={!answerPhase && isNyTheme(pack.theme) && isPlainQuestion(q, round.mechanic)}
        paper={pack.settings?.play_mode === 'paper'}>
        {(() => {
          switch (round.mechanic) {
            case 'sprint': {
              const ownStage = forestQuestion || pack.theme === 'theatre'
              const content = <>
                <SprintBoard pack={pack} round={round} gameState={gameState} preview={preview}
                  timerNode={ownStage ? null : <Timer startedAt={null} seconds={round.timer_seconds} theme={pack.theme} chime={false} />} />
                <HostActions frozen><button type="button" className="ghost dark" tabIndex={-1}>К ответам →</button></HostActions>
              </>
              return ownStage ? content : <div className="host-screen grid-bg">{content}</div>
            }
            case 'four_pics':
              return <RevealBoard pack={pack} round={roundView} gameState={gameState} preview={preview}
                timerNode={(seconds, key) => <Timer key={key} startedAt={null}
                  seconds={seconds} theme={pack.theme} chime={false} />} />
            case 'jeopardy':
              return <JeopardyBoard pack={pack} round={round} gameState={gameState} preview={preview} />
            case 'melody':
              return <MelodyBoard pack={pack} round={round} gameState={gameState} preview={preview} />
            case 'race':
              return <RaceBoard pack={pack} round={round} gameState={gameState} preview={preview} />
            case 'blitz':
              return <BlitzPreview round={round} teams={teams} theme={pack.theme} />
            case 'melody_duel': {
              // ТОТ ЖЕ экран, что на проекторе (preview — без звука и записи). Треки раунда — только не скрытые, как в игре
              const live = round.questions.filter(x => !x.hidden)
              if (live.length === 0) return (
                <div className="host-screen grid-bg">
                  <p style={{ opacity: .7 }}>В этом раунде нет треков — добавь их в редакторе</p>
                </div>
              )
              return <DuelBoard key={`${stageKey}-${qIndex}`} pack={pack} round={{ ...round, questions: live }} gameState={gameState} preview={preview} />
            }
            case 'wager':
              if(stageKey==='topics'||!q)return <WagerBoard preview round={round} gs={gameState} teams={teams}/>
              return <TopicStage title={q.service.topic??''} label="Вопрос 1 из 1"
                seconds={stageKey === 'answer' ? null : wagerSeconds(round.settings)} total={wagerSeconds(round.settings)}>
                <WagerPrompt key={q.id} round={round} q={q} shown={stageKey === 'answer'} />
              </TopicStage>
            case 'spy': return <SpyPreview round={round} gameState={gameState} index={qIndex} stage={stageKey} teams={teams}/>
            case 'maze': {
              // ТОТ ЖЕ экран, что на проекторе (preview — без звука, записи и опроса базы). Треки раунда — только не скрытые, как в игре
              const live = round.questions.filter(x => !x.hidden)
              if (live.length === 0) return (
                <div className="host-screen grid-bg">
                  <p style={{ opacity: .7 }}>В этом раунде нет треков — добавь их в редакторе</p>
                </div>
              )
              return <MazeBoard key={`${stageKey}-${qIndex}`} pack={pack} round={{ ...round, questions: live }} gameState={gameState} preview={preview} />
            }
            case 'anagram':
              if (!q) return (
                <div className="host-screen grid-bg">
                  <p style={{ opacity: .7 }}>В этом раунде нет вопросов — добавь их в редакторе</p>
                </div>
              )
              // ТОТ ЖЕ компонент, что на проекторе; гонг таймера выключен —
              // в предпросмотре звук не запускается ни в одной механике
              return <AnagramBoard key={q.id} pack={pack} round={round} roundIdx={roundIdx}
                q={q} qIndex={qIndex} qCount={round.questions.length}
                gameState={gameState} preview={preview}
                timerSlot={<Timer startedAt={gameState.timer_started_at} seconds={round.timer_seconds}
                  theme={pack.theme} chime={false} />}
                effectsSlot={null}
                actionsSlot={<PreviewActions pack={pack} round={round} gameState={gameState} />} />
            default:
              if (!q) return (
                <div className="host-screen grid-bg">
                  <p style={{ opacity: .7 }}>В этом раунде нет вопросов — добавь их в редакторе</p>
                </div>
              )
              // вкладка «Ответ» редактора компоновки: тот же AnswerScreen, что на проекторе (показан ответ, проверка выполнена)
              if (lay.open && lay.screen === 'answer') return (
                <AnswerScreen pack={pack} round={round} q={q} step={qIndex} total={round.questions.length} roundIdx={roundIdx} paper={pack.settings?.play_mode === 'paper'} final
                  rows={teams.map((t, i) => ({ id: `pv-ans-${i}`, team_id: t.id, game_id: '', question_ref: `q-${q.id}`, round_number: gameState.round_number, answer_text: ['ответ команды', 'почти', 'не знаем'][i % 3], stake: null, is_correct: null, updated_at: '', created_at: '' }))}
                  teamOf={id => teams.find(t => t.id === id)} checked revealLive={false} shownOf={a => autocheck(q.answer, a.answer_text)}
                  actions={<PreviewActions pack={pack} round={round} gameState={gameState} />} />
              )
              return (
                <QuestionFrame pack={pack} round={round} q={q} gameState={gameState}
                  timerSlot={<Timer startedAt={null} seconds={round.timer_seconds} theme={pack.theme} chime={false} />} />
              )
          }
        })()}
      </ThemeLayer>
    </div>
  </PreviewPlayback.Provider>
}

/** Действия скрэмбла и разбора. Из плана перехода берём только подпись:
 * блокировка мыши сама по себе не защищает от активации клавиатурой. */
function PreviewActions({ pack, round, gameState }: {
  pack: LoadedPack; round: LoadedRound
  gameState: ReturnType<typeof previewGameState>
}) {
  const last = gameState.question_index + 1 >= round.questions.length
  if (round.mechanic === 'anagram') return (
    <HostActions frozen>
      <button type="button" tabIndex={-1} className="ghost">{gameState.question_index > 0 ? '← Назад' : '← К титулу'}</button>
      {!gameState.reveal && <button type="button" tabIndex={-1}>Показать ответ</button>}
      <button type="button" tabIndex={-1}>{last && gameState.reveal ? afterRoundPlan(pack, gameState).button : 'Дальше →'}</button>
    </HostActions>
  )
  const review = { ...gameState, phase: 'show_answers' as const, reveal: true }
  return (
    <HostActions frozen>
      {backFromReview(round, review) && <button type="button" tabIndex={-1} className="ghost">← Назад</button>}
      <button type="button" tabIndex={-1}>{last ? afterRoundPlan(pack, review).button : 'Следующий вопрос →'}</button>
    </HostActions>
  )
}

/** Блиц: синтетическая очередь из фиктивных команд, ход первой на первом
 *  НЕ скрытом вопросе раунда (`showQuestion` — та же чистая функция, что
 *  использует боевой проектор, HANDOFF.md — «новая механика — пять
 *  подключений», предпросмотр теперь входит в их число). */
function BlitzPreview({ round, teams, theme }: { round: LoadedRound; teams: ReturnType<typeof previewTeams>; theme: LoadedPack['theme'] }) {
  const order = teams.map(t => t.id)
  const teamSeconds = (round.settings as { teamSeconds?: number }).teamSeconds ?? 60
  let state = initBlitz(order, teamSeconds)
  const firstQ = round.questions.find(x => !x.hidden)
  if (firstQ) state = showQuestion(state, firstQ.id, serverNow())
  const Scene = theme === 'theatre' ? TheatreBlitz : isForestTheme(theme) ? ForestBlitz : null
  if (Scene) return <Scene state={state} teams={teams} bank={round.questions} teamSeconds={teamSeconds}
    penalty={(round.settings as { timeoutPenalty?: number }).timeoutPenalty ?? 10}
    question={() => firstQ ? { text: firstQ.question_text, answer: '' } : undefined} />
  return (
    <BlitzBoard book={theme === 'ny_book'} teams={teams} state={state} bank={round.questions}
      questionText={firstQ?.question_text} />
  )
}
