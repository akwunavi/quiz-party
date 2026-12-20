import { isPackAudioVideo } from '../lib/packMediaKind'
import { useTimedPack } from '../lib/remoteTiming'
import { useRemoteAudio } from './RemoteAudio'
import { Stage } from '../theatre/Stage'
import { Lobby } from '../theatre/Lobby'
import { Prompt } from '../theatre/Question'
import { TheatreBlitz, TheatreSprintReview } from '../theatre/speed/Speed'
import { TheatreBoard, TheatreWait, TheatreFinale, TheatreFinaleIntro } from '../theatre/Results'
import { Puzzle, TheatreGrid, TheatrePuzzleQuestion, TheatrePuzzleAnswers } from '../theatre/puzzles'
import { Rules, RoundIntro, AnswerTimeStage } from '../theatre/Common'
import { RoomPicker } from './RoomPicker'
import { LobbyMusic } from '../components/LobbyMusic'
import { InfoSlideView } from '../components/InfoSlideView'
import { BlitzBoard, BlitzDice } from './rounds/BlitzRound'
import { useBlitz } from '../lib/blitzApi'
import { prefetchArena } from '../lib/bulldog/arena/prefetch'
import {
  toResults, initBlitz, showQuestion, answerCorrect, answerWrong, skip,
  pauseForCheck, resumeAfterCheck, finishNoQuestions, pickNext, currentTeam,
  NEXT_DELAY_MS, FINAL_WRONG_DELAY_MS, MAX_ATTEMPTS, SKIP_MARK, blitzAnswerVisible, type BlitzState,
} from '../lib/blitzState'
import { saveBlitz, saveBlitzResults } from '../lib/blitzApi'
import { markPlayed } from '../lib/editorApi'
import { afterBlitzFinished, blitzShownIds } from '../lib/blitzPool'
import { installAudioKeepAlive } from '../lib/audioKeepAlive'
import { navFrom, quietStale, type NavFrom } from '../lib/navGuard'
import { blitzResults } from '../lib/blitz'
import { getRoomId } from '../lib/room'
import { mediaUrl, lenClass, primeMedia, releaseMedia, mediaScaleVar } from '../lib/media'
import { FitImg } from '../components/FitImg'
import { collectUsedPaths } from '../lib/usedPaths'
import { packStats } from '../lib/duration'
import { Suspense, forwardRef, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { useGameState } from '../hooks/useGameState'
import { listPacks, loadPack, metaLine, displayRoundNumber, type LoadedPack } from '../lib/packLoader'
import {
  selectPackAndStart, startGame, gotoRound, slideForRound, gotoQuestion, revealAnswer, finishGame, resetGame, setPhase,
  gotoQuestionShown,
  startTimer, gotoAnswers, startAnswerTime, setFinaleStep,
  startCounting,
} from '../lib/gameActions'
import { ThemeLayer } from '../components/ThemeLayer'
import { isNyTheme, isPlainQuestion } from '../ny/density'
import { isForestTheme } from '../forest/config'
import { ForestLobby } from '../forest/lobby/ForestLobby'
import { ForestSprintReview, ForestBlitz } from '../forest/rounds/ForestRounds'
import { teamTone } from '../forest/rounds/views'
import { hueOf } from '../forest/util'
import { ForestAnswerTime, ForestBoard, ForestFin, ForestFinaleIntro, ForestRecap, ForestRoundIntro, ForestRules, ForestTransitions } from '../forest/stage5/game5'
import { introKindOf } from '../forest/stage5/views'
import { boardRowsFrom, mmss, playedCols, podiumSlots, rulesViewFrom, type BoardView } from '../forest/stage5/views'
import { useImageSizes } from '../forest/stage1/gameHooks'
import { NyLobby } from '../ny/NyLobby'
import { REVEAL_LIVE_INIT, revealLiveStep } from '../ny/book/motion'
import { BOOK_FINALE_TITLE, bookFinaleVariant } from '../ny/book/copy'
import { BookInterim } from '../ny/book/BookResults'
import { BookFinale, useFinaleFrame } from '../ny/book/BookFinale'
import { finaleMode, finaleSettings, type FinalePlan, autoPolicy, autoRemainingMs, clampStep, finalePlanFromGame, finalePlanSignature, finaleFrom, legacyShowTickAllowed, nextStepLabel, raceRunning } from '../lib/finalePlan'
import { finaleGoto, finaleGotoRetry } from '../lib/finaleActions'
import { BookTeamCard } from '../ny/book/BookTeamCard'
import { answerCardHeight } from '../ny/book/answersColumn'
import { BookGroupsModal } from '../ny/book/BookGroupsModal'
import { answeringLayout } from '../ny/book/answeringLayout'
import { BookRoundTitle } from '../ny/book/BookRoundTitle'
import { BookNote } from '../ny/book/BookNote'
import { LinkBadge } from '../components/LinkBadge'
import { ScreenFx } from '../components/ScreenFx'
import { AwardMedal } from '../components/AwardMedal'
import { AfterRoundNav } from '../components/AfterRoundNav'
import QrCode from '../components/QrCode'
import { SnowCurtain } from '../components/NewYearScene'
import { CrosswordView } from '../components/CrosswordView'
import { computeTotals, computeRoundScores } from '../lib/totals'
import { autocheck } from '../lib/autocheck'
import { supabase } from '../lib/supabase'
import { room } from '../lib/transport'
import { useTeams, isAlive } from '../hooks/useTeams'
import { sortTeamsForLobby } from '../lib/teamOrder'
import { useFitText } from '../hooks/useFitText'
import { answerScreenImages } from '../lib/answerImages'
import { RulesFrame } from '../components/RulesFrame'
import { FinMedal } from '../components/FinMedal'
import { useScrambleReveal } from '../hooks/useScrambleReveal'
import { useAnswers } from '../hooks/useAnswers'
import type { Pack, Question, CrosswordGrid, InfoSlide } from '../types/quiz'
import { SprintBoard } from './rounds/SprintRound'
import { MagicCircleTimer } from '../components/MagicCircleTimer'
import { rankTeams } from '../lib/ranking'
import { teamColor } from '../lib/teamColors'
import { createAudio, stopAllAudio } from '../lib/audioSource'
import { RulesAudio } from '../components/RulesAudio'
import { voiceSrc, fallbackToStream, loadFailedFromMemory } from '../lib/voicePreload'
import { playReversedQuestionAudio } from '../lib/reversePlay'
import { prepareReversed } from '../lib/reverseAudio'
import { updateMelody } from '../lib/melodyActions'
import { watchStalls } from '../lib/audioStall'
import { useVoicePreload } from '../hooks/useVoicePreload'
import { IntroScreen } from '../components/IntroScreen'
import { FinalCinematic } from '../components/FinalCinematic'
import { MelodyBoard } from './rounds/MelodyRound'
// «Дуэль мелодий» (10.127): отдельный чанк — механика редкая, остальным проекторам её код не нужен (CLAUDE.md §5, экраны отдельными файлами)
const MazeBoard = lazy(() => import('./rounds/MazeRound').then(m => ({ default: m.MazeBoard })))
const DuelBoard = lazy(() => import('./rounds/DuelRound').then(m => ({ default: m.DuelBoard })))
import { RaceBoard } from './rounds/RaceRound'
import { RevealBoard } from './rounds/RevealRound'
import { AnagramBoard } from './rounds/AnagramRound'
import { ForestCrosswordAnswers, ForestCrosswordQuestion, crosswordGridOf } from './rounds/ForestCrossword'
import { ForestAnswers } from './rounds/ForestAnswers'
import { anagramAdvance, anagramBack, anagramFirst, anagramWasRun, anagramAllAnswered } from '../lib/anagram'
import { useQuestionShown } from '../hooks/useQuestionShown'
import { Hint, useHint } from '../components/Hint'
import { JeopardyBoard } from './rounds/JeopardyRound'
import { Timer } from '../components/Timer'
import { noteClass } from '../lib/questionLayout'
import { AnswerScreen } from '../components/screens/AnswerScreen'
import { AnswerPlate } from '../components/screens/AnswerPlate'
import { RebusPics } from '../components/screens/RebusAnswer'
import { stagedAnswerBody, CH_STAGE2_MS, CH_STAGGER_MS, CH_HIGHLIGHT_MS } from '../components/screens/AnswerBody'
import { answerUsesSharedScreen, answerTileCount, isStagedAnswer, screenLayout } from '../lib/layoutRects'
import { QuestionScreen, AnswerAudio, displayAnswer } from '../components/screens/QuestionScreen'
import { answeredCount } from '../lib/answeredCount'
import { serverNow } from '../lib/serverClock'
import { TeamMark } from '../components/TeamMark'

// ═══ Экран хоста (проектор) ═══
// Правила экрана: без скроллов; все кнопки — справа внизу; имя пакета — мелко
// в правом нижнем углу; крупные заголовки с темовым декором; вопрос появляется
// «ветром» по словам; текст+1-2 картинки — сплит-раскладка; аудио/видео автоплей.

export function HostScreen() {
  const { gameState, loading: gsLoading, roomId } = useGameState()
  const [sourcePack, setPack] = useState<LoadedPack | null>(null)
  const pack = useTimedPack(sourcePack, gameState)
  useRemoteAudio(gameState)
  // Пакет перечитывается не только при СМЕНЕ пакета, но и при смене раунда
  // (8.86). Раньше зависимость была одна — pack_id: вкладка, открытая с
  // начала вечера, держала настройки раунда такими, какими они были на
  // момент загрузки, а правки в редакторе между раундами (например «штраф
  // за таймаут» у блица) до неё не доезжали вообще. Хуже того, проектор и
  // админка могли держать РАЗНЫЕ снимки настроек — и итог раунда зависел от
  // того, какой из двух экранов записал его первым. Смена раунда — редкое
  // событие, лишний запрос тут ничего не стоит; force обходит кеш загрузчика,
  // иначе перечитывать было бы нечего.
  useEffect(() => {
    if (gameState?.pack_id) void loadPack(gameState.pack_id, true).then(setPack).catch(() => {})
    else setPack(null)
  }, [gameState?.pack_id, gameState?.round_number])
  // 9.76: колонки/ТВ не засыпают в паузах — иначе съедается начало озвучки
  // и секундный отрывок мелодии (lib/audioKeepAlive.ts). Поток не
  // останавливаем при размонтировании: проектор живёт весь вечер.
  useEffect(() => installAudioKeepAlive(), [])
  if (!gsLoading && !roomId) return <RoomPicker route="/" />
  const theme = pack?.theme ?? 'classic'
  // Ключ вспышки перехода: финал и рекап листают свои слайды САМИ каждые
  // 3-5с (question_index меняется автоматически) — вспышка на каждом слайде
  // дала бы стробоскоп, поэтому для них ключ БЕЗ question_index.
  const fxTrigger = gameState
    ? (gameState.phase === 'finale' || gameState.phase === 'recap'
        ? `${gameState.phase}-${gameState.round_number}`
        : `${gameState.phase}-${gameState.round_number}-${gameState.question_index}`)
    : ''
  // Э2 (HUD-строка ScreenFx): чисто декоративный ярлык вопроса, никакого
  // отношения к таймеру раунда — только для фазы 'question', больше нигде.
  const hudLabel = gameState?.phase === 'question'
    ? `Q-${((gameState.round_number + 1) * 97 + gameState.question_index)
        .toString(16).toUpperCase().padStart(3, '0')}`
    : null
  const plainForTheme = isNyTheme(theme) && gameState?.phase === 'question' && pack
    ? isPlainQuestion(pack.rounds[gameState.round_number]?.questions[gameState.question_index], pack.rounds[gameState.round_number]?.mechanic)
    : false
  return (
    <ThemeLayer theme={theme} isProjector phase={gameState?.phase} plain={plainForTheme} paper={pack?.settings?.play_mode === 'paper'}
      turn={gameState ? { game_id: gameState.game_id, phase: gameState.phase, round_number: gameState.round_number, question_index: gameState.question_index } : null}>
      {theme === 'new_year' &&
        <SnowCurtain trigger={`${gameState?.phase}-${gameState?.round_number}-${gameState?.question_index}`} />}
      <HostInner gameState={gameState} pack={pack} />
      {/* Рендерится ВСЕГДА (условие на тему — внутри компонента), а не
          {theme !== 'new_year' && ...}: постоянное число детей ThemeLayer
          важно, чтобы новая сборка не перемонтировала проектор целиком. */}
      <ScreenFx theme={theme} trigger={fxTrigger} hud={hudLabel} />
      {/* «Волшебный лес»: короткие вставки на смене фазы (forest/stage5/Trans.tsx); вне Леса ничего не рисует */}
      <ForestTransitions on={isForestTheme(theme)} phase={gameState?.phase} />
      {/* В лобби (не на бумаге) в том же углу QR — подпись поднимается
          над ним, чтобы не наехать (см. .pack-badge-lobby, 01-base.css). */}
      {pack && <div className={`pack-badge${
        gameState?.phase === 'lobby' && pack.settings?.play_mode !== 'paper' ? ' pack-badge-lobby' : ''
      }`}>{pack.name}</div>}
      {/* Действия ведущего идут в основном с админки (телефона), но если
          последнее из них не прошло (нет сети до базы), зал не должен
          узнавать об этом только по молчанию проектора — см. LinkBadge. */}
      <LinkBadge corner />
    </ThemeLayer>
  )
}

function Deco({ theme }: { theme: string }) {
  if (theme === 'new_year') return <div className="title-deco">🎄 ❄ 🎁 ❄ 🎄</div>
  if (theme === 'potter') return <div className="title-deco mg-glow">✧ ◆ ✦ ◆ ✧</div>
  return null
}

/** Декор титула в киберпанке: полоса-«дешифратор» под заголовком.
 *  У НГ и ГП свой декор (ёлки/молнии), у классики его не было вообще —
 *  экран заставки выглядел пустым. Элемент строчный, в потоке колонки:
 *  наехать на правила он не может, ширина ограничена родителем. */
function CyberDeco({ theme }: { theme: string }) {
  if (theme !== 'classic') return null
  return (
    <div className="cyber-deco" aria-hidden="true">
      <span className="cd-line" />
      <span className="cd-chip">◆</span>
      <span className="cd-line" />
    </div>
  )
}

function HostInner({ gameState, pack }: {
  gameState: ReturnType<typeof useGameState>['gameState']
  pack: LoadedPack | null
}) {
  const [packs, setPacks] = useState<Pack[]>([])
  const [selectedId, setSelectedId] = useState('')
  useEffect(() => { void listPacks().then(setPacks).catch(() => setPacks([])) }, [])

  const teams = useTeams(gameState?.game_id ?? null)

  // Порядок команд в лобби ДОЛЖЕН быть стабильным между опросами — иначе
  // список «прыгает» (см. lib/teamOrder.ts). Сортируем здесь, а не в самом
  // хуке: `useTeams` используется много где ещё, и там нужен именно порядок
  // ответа сервера (например, поиск по id).
  const lobbyTeams = useMemo(() => sortTeamsForLobby(teams), [teams])

  const playerUrl = useMemo(() => {
    const base = `${location.origin}${location.pathname}#/player?room=${getRoomId() ?? ''}`
    return gameState?.pack_id ? `${base}&pack=${gameState.pack_id}` : base
  }, [gameState?.pack_id])

  // Разбивка игроков по командам, опубликованная из админки.
  // ВНИМАНИЕ: и вычисление, и оба хука ниже обязаны стоять ДО любого
  // раннего return. React сверяет число хуков между рендерами: пока
  // gameState был null, ветка с ними не выполнялась, и на первом же
  // успешном рендере количество хуков менялось — падал React #310.
  const groups: string[][] =
    ((gameState as unknown as { random_groups?: string[][] } | null)?.random_groups ?? [])
      .filter(g => Array.isArray(g) && g.length > 0)
  // Ключ по содержимому составов: перегенерировали — модалка открылась снова.
  const groupsKey = groups.map(g => g.join(',')).join('|')
  const [groupsOpen, setGroupsOpen] = useState(true)
  useEffect(() => { setGroupsOpen(true) }, [groupsKey])
  const groupsShown = groups.length > 0 && groupsOpen

  // Предзагрузка следующего вопроса. Хук стоит ЗДЕСЬ, до всех ранних
  // return: вызов внутри условия однажды уже дал падение React #310.
  usePreloadNext(pack?.rounds?.[gameState?.round_number ?? 0], gameState?.question_index ?? 0)
  // Все озвучки пака — в память заранее + статус для пульта (10.75). Тоже до ранних return.
  useVoicePreload(pack ?? null, gameState ?? null)
  const raceNear = pack?.rounds?.[gameState?.round_number ?? 0]?.mechanic === 'race' || pack?.rounds?.[(gameState?.round_number ?? 0) + 1]?.mechanic === 'race'
  useEffect(() => { if (raceNear) prefetchArena(import.meta.env.BASE_URL) }, [raceNear])                // арена «Скачек» — заранее, пока идут правила/раунд перед гонкой

  // blob-URL текущего+следующего раунда из офлайн-кеша (шаг 5 плана,
  // Part A) — если пакет скачан заранее из админки, mediaUrl() внутри
  // всей игры отдаёт локальный blob вместо сетевого адреса, без единого
  // запроса. Саму кнопку запуска скачивания на проекторе не показываем —
  // это подготовка перед игрой, а не то, что должен видеть зал; кнопка и
  // прогресс живут только в админке (ServiceDrawer → OfflineDownloadPanel).
  useRoundMediaPriming(pack, gameState?.round_number ?? 0)

  if (!gameState) return <div className="host-screen grid-bg">Загрузка…</div>

  // ── Лобби / выбор пакета ──
  const paperMode = pack?.settings?.play_mode === 'paper'

  // Кнопки резервной навигации лобби (на проекторе «Леса» скрыты стилем, видны только при ?nav=1)
  const lobbyActions = (
    <div className="host-actions">
      <button className="ghost dark" onClick={() => {
        if (confirm('Сбросить игру и выбрать другой пакет?')) void resetGame()
      }}>⟲ Сменить пакет</button>
      <button onClick={() => void startGame({ intro: !!pack?.settings?.show_intro,
        slide: slideForRound(pack?.settings?.info_slides, 0) ?? undefined }, navFrom(gameState)).catch(quietStale)}>
        К первому раунду →</button>
    </div>
  )
  // «Волшебный лес»: лобби — утверждённая композиция «Полуночный праздник» (src/forest/lobby)
  if (gameState.phase === 'lobby' && gameState.pack_id && pack && (pack.theme==='theatre'||isForestTheme(pack.theme))) {
    const LobbyView = pack.theme==='theatre' ? Lobby : ForestLobby
    return (
      <>
        <LobbyMusic pack={pack} />
        <LobbyView teams={lobbyTeams.map(t => ({ id: t.id, name: t.name, color: t.color, alive: isAlive(t) }))}
          playerUrl={playerUrl} paper={paperMode} groups={groups}
          groupsOpen={groupsOpen} onGroupsOpen={() => setGroupsOpen(true)} onGroupsClose={() => setGroupsOpen(false)} />
        {lobbyActions}
      </>
    )
  }

  if (gameState.phase === 'lobby' || !gameState.pack_id || !pack) {
    return (
      <div className={`host-screen grid-bg lobby-screen${paperMode ? ' paper-lobby' : ''}`}>
        {/* Киберпанк-обвязка логотипа. У НГ и ГП экран лобби живой сам по
            себе (снег, свечи), у классики он висел статичной картинкой —
            а игроки смотрят на него дольше, чем на любой другой экран.
            Панели стоят СЛЕВА и СПРАВА от логотипа отдельными колонками,
            поэтому налезть на него не могут: ширину делит флекс-строка. */}
        {/* Музыка звучит, только когда пакет ВЫБРАН и мы уже ждём команды.
            Эта ветка включает и экран выбора пакета — там трек заводился
            до начала игры, пока ведущий ещё листает список. */}
        {gameState.phase === 'lobby' && !!gameState.pack_id && pack &&
          <LobbyMusic pack={pack} />}
        {(pack?.theme ?? 'classic') === 'classic' ? (
          <div className="cyber-lobby-head">
            <CyberPanel side="left" />
            <div className="clh-title">
              <Title theme="classic" lines={['QUIZ', 'PARTY']} />
              <CyberDeco theme="classic" />
            </div>
            <CyberPanel side="right" />
          </div>
        ) : (
          <>
            <Title theme={pack?.theme ?? 'classic'} lines={['QUIZ PARTY']} />
            <Deco theme={pack?.theme ?? 'classic'} />
          </>
        )}
        {!gameState.pack_id ? (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <select value={selectedId} onChange={e => setSelectedId(e.target.value)}
              style={{ fontSize: '1.2rem' }}>
              <option value="">— выбрать пакет —</option>
              {packs.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.status === 'ready' ? 'готов' : p.status === 'played' ? 'сыгран' : p.status})
                </option>
              ))}
            </select>
            <button disabled={!selectedId} style={{ fontSize: '1.2rem' }}
              onClick={() => {
                const p = packs.find(x => x.id === selectedId)
                if (p && p.status === 'draft' &&
                    !confirm('Пакет — черновик (валидатор не пройден). Играть как есть?')) return
                void selectPackAndStart(selectedId)
              }}>
              Начать игру
            </button>
          </div>
        ) : (
          <>
            {/* Лобби как было: список подключившихся команд по центру.
                Составы от рандомайзера появляются НАД ним и только если их
                опубликовали — без них экран выглядит ровно как раньше. */}
            {/* Составы от рандомайзера — модалкой поверх лобби.
                В потоке они выдавливали список подключившихся вниз, а при
                восьми командах экран переставал помещаться. Модалка
                открывается сама, когда составы опубликовали, закрывается
                ведущим и возвращается кнопкой. Размер считает сетка внутри:
                колонок тем больше, чем больше команд. */}
            {groupsShown && (
              <GroupsModal groups={groups} book={pack?.theme === 'ny_book'} onClose={() => setGroupsOpen(false)} />
            )}
            {groups.length > 0 && !groupsOpen && (
              <button className="ghost dark lobby-groups-btn"
                onClick={() => setGroupsOpen(true)}>СОСТАВЫ КОМАНД</button>
            )}
            {isNyTheme(pack?.theme) ? (
              <NyLobby theme={pack.theme} showQr={!paperMode} lit={groupsShown} playerUrl={playerUrl}
                teams={lobbyTeams.map(t => ({ id: t.id, name: t.name, icon: t.icon, color: t.color, alive: isAlive(t) }))} />
            ) : (<>
            <div className="lobby-teams">
              {teams.length > 0 && <div className="mono-tag">ПОДКЛЮЧИЛИСЬ ({teams.length})</div>}
              {teams.length === 0
                ? (paperMode ? null : <span style={{ opacity: .5 }}>ждём команды…</span>)
                : lobbyTeams.map(t => (
                  <span key={t.id} className="lobby-team team-chip-fx"
                    style={{ ['--tc' as string]: t.color, opacity: isAlive(t) ? 1 : .4 }}>
                    {t.icon && <TeamMark className="lobby-team-icon" icon={t.icon} color={t.color} />}{t.name}
                  </span>
                ))}
            </div>
            {/* QR — всегда маленький в левом нижнем углу, нигде по центру.
                Когда открыты составы, экран затемняется, а QR поднимается
                НАД затемнением и подсвечивается: опоздавшие должны видеть,
                куда подключаться, даже во время показа команд. */}
            {!paperMode && (
              <QrCode
                className={`lobby-qr-corner${groupsShown ? ' lobby-qr-lit' : ''}`}
                value={playerUrl}
                title="QR для подключения" />
            )}
            {!paperMode && groupsShown && (
              <div className="lobby-qr-hint">СКАНИРУЙ, ЧТОБЫ ИГРАТЬ</div>
            )}
            </>)}
            {lobbyActions}
          </>
        )}
      </div>
    )
  }

  // ── Интро (заставка перед первым раундом, если включена в пакете) ──
  if (gameState.phase === 'intro') {
    return <IntroScreen theatre={pack.theme==='theatre'} onDone={() => {
      void gotoRound(0, slideForRound(pack?.settings?.info_slides, 0) ?? undefined)
    }} />
  }

  const round = pack.rounds[gameState.round_number]
  if (!round) return <div className="host-screen grid-bg">Раунд не найден — проверь пакет</div>
  const q = round.questions[gameState.question_index]

  // ── Титул раунда ──
  if (gameState.phase === 'round_intro') {
    const grid = (round.settings as { grid?: CrosswordGrid }).grid
    const introActions = (
      <div className="host-actions">
        {round.mechanic === 'anagram' ? <AnagramFirstBtn round={round} gameState={gameState} /> :
        <button onClick={() => void gotoQuestion(0, navFrom(gameState)).catch(quietStale)}>
          {round.mechanic === 'jeopardy' ? 'Начать раунд →'
            : round.mechanic === 'race' ? 'К скачкам →'
            : round.mechanic === 'melody' ? 'К трекам →'
            : round.mechanic === 'four_pics' ? 'Поехали →'
            : round.mechanic === 'sprint' ? 'Поехали →'
            : 'Первый вопрос →'}</button>}
      </div>
    )
    // «Волшебный лес»: заставка раунда этапа 5 (эмблема механики, правила на листьях) — для всех механик, включая кроссворд
    if (pack.theme==='theatre') return <>
      {round.rules_audio && <RulesAudio key={round.rules_audio} path={round.rules_audio} />}
      <RoundIntro key={round.id} round={round} num={displayRoundNumber(pack, gameState.round_number)}
        meta={metaLine(round)} grid={round.mechanic==='crossword'&&grid?<TheatreGrid grid={grid}/>:null}/>
      {introActions}
    </>
    if (isForestTheme(pack.theme)) return (
      <>
        {round.rules_audio && <RulesAudio key={round.rules_audio} path={round.rules_audio} />}
        <ForestRoundIntro kind={introKindOf(round.mechanic)} intro={{
          num: displayRoundNumber(pack, gameState.round_number), titleLines: round.title_lines,
          meta: metaLine(round), rules: round.rules,
        }} />
        {introActions}
      </>
    )
    return (
      <div className="host-screen grid-bg round-intro">
        {round.rules_audio && <RulesAudio key={round.rules_audio} path={round.rules_audio} />}
        {/* Magic: заставка раунда в две фазы — вуаль золотого света
            рассеивается (фаза 1, показывает заголовок), затем проступают
            правила (фаза 2, задержка в тернарке ниже). Прямой ребёнок
            .host-screen — попадает в оба списка :not() (14/15), иначе
            общий сброс position/z-index в потоке перебьёт position:absolute. */}
        {pack.theme === 'potter' && <div className="mg-veil" aria-hidden />}
        {round.mechanic === 'crossword' && grid && pack.theme === 'ny_book' ? (
          // «Книга»: левая страница — номер раунда, название, характеристики и пустая сетка (целиком в пределах страницы), правая — правила
          <>
          {/* номер раунда — только крупная цифра, как на остальных заставках (слово «РАУНД» убрано, 10.70) */}
          <div className="round-badge"><span className="rb-num">{displayRoundNumber(pack, gameState.round_number)}</span></div>
          <div className="bk-cw">
            <div className="bk-cw-left">
              <BookRoundTitle lines={round.title_lines} size="sm" />
              <div className="meta-line">{metaLine(round)}</div>
              <div className="bk-cw-grid">
                <CrosswordView grid={grid} cellSize={(() => {
                  const u = Math.min(innerWidth / 1920, innerHeight / 1080)
                  return Math.max(10, Math.floor(Math.min(640 * u / grid.cols, 350 * u / grid.rows, 64 * u)))
                })()} />
              </div>
            </div>
            <div className="bk-cw-right">{round.rules.length > 0 && <RulesFrame rules={round.rules} minScale={0.3} delay={i => 0.5 + i * 0.6} />}</div>
          </div>
          </>
        ) : round.mechanic === 'crossword' && grid ? (
          <div className="cw-layout">
            {/* только пустая сетка — без слов и определений */}
            <CrosswordView grid={grid}
              cellSize={pack.theme === 'ny_book'
                ? Math.max(24, Math.min(68, Math.floor(Math.min(innerWidth * .3 / grid.cols, innerHeight * .55 / grid.rows))))
                : Math.max(18, Math.min(44,
                Math.floor(Math.min(innerWidth * .48 / grid.cols, innerHeight * .8 / grid.rows))))} />
            <div className="side">
              <div className="round-badge"><span className="rb-num">{displayRoundNumber(pack, gameState.round_number)}</span></div>
              <Title theme={pack.theme} lines={round.title_lines} />
              <div className="meta-line" style={{ alignSelf: 'flex-start' }}>{metaLine(round)}</div>
              {pack.theme === 'ny_book'
                ? (round.rules.length > 0 && <RulesFrame rules={round.rules} minScale={0.3} delay={i => 0.5 + i * 0.6} />)
                : round.rules.map((r, i) => (
                <div key={i} className="rule-item" style={{ animationDelay: `${0.5 + i * 0.5}s` }}>
                  <span className="idx">{String(i + 1).padStart(2, '0')}</span>{r}
                </div>
              ))}
            </div>
          </div>
        ) : (<>
          {/* номер раунда — крупно в левом верхнем углу, читается с дальних столов */}
          <div className="round-badge">
            <span className="rb-num">{displayRoundNumber(pack, gameState.round_number)}</span>
          </div>
          {/* Обёртка нужна ДЛЯ РАЗМЕРА ЗАГОЛОВКА: кегль считается от ширины
              этой колонки (cqw), а не от ширины экрана (vw). Раньше заголовок
              мельчал одинаково и там, где правила съедали полэкрана, и там,
              где их нет вовсе — на пустом экране он выглядел крошечным. */}
          <div className="ri-main">
            {pack.theme === 'ny_book' ? <BookRoundTitle lines={round.title_lines} /> : <Title theme={pack.theme} lines={round.title_lines} />}
            <Deco theme={pack.theme} />
            <CyberDeco theme={pack.theme} />
            <div className="meta-line">{metaLine(round)}</div>
          </div>
          {/* Правила сбоку от заголовка: подпись на рамке не помещалась,
              а по центру рамка отжимала кнопки. Как в кроссворде — колонкой. */}
          {round.rules.length > 0 && (
            <RulesFrame rules={round.rules} minScale={pack.theme === 'ny_book' ? 0.3 : 0.5}
              /* Cyberpunk (мокап v3, «Правила раунда»): скан-переход сначала отыгрывает заставку раунда, и только
                 затем — с паузой около секунды — проступают правила. Другие темы не трогаем — их тайминг
                 согласован раньше и отдельно. */
              delay={i => (pack.theme === 'classic' ? 1.3 : pack.theme === 'potter' ? 1.7 : 0.5) + i * 0.7} />
          )}
        </>)}
        {introActions}
      </div>
    )
  }

  // ── «120 секунд»: все вопросы на слайде ──
  if (gameState.phase === 'question' && round.mechanic === 'sprint') {
    // «Волшебный лес»: сцена во весь кадр оболочки, без обёртки .host-screen (её 100vh не совпадает с кадром 1920×1080)
    if ((pack.theme==='theatre'||isForestTheme(pack.theme))) return (
      <>
        <SprintBoard pack={pack} round={round} gameState={gameState} timerNode={null} />
        <div className="host-actions">
          <button className="ghost dark" onClick={() => void gotoAnswers(0, false, navFrom(gameState)).catch(quietStale)}>К ответам →</button>
        </div>
      </>
    )
    return (
      <div className="host-screen grid-bg">
        <SprintBoard pack={pack} round={round} gameState={gameState}
          timerNode={<Timer startedAt={gameState.timer_started_at}
            seconds={round.timer_seconds} theme={pack.theme} />} />
        <div className="host-actions">
          <button className="ghost dark" onClick={() => void gotoAnswers(0, false, navFrom(gameState)).catch(quietStale)}>К ответам →</button>
        </div>
      </div>
    )
  }

  // ── Блиц «100 вопросов» ──
  // Без этой ветки проектор рисует блиц как обычный раунд: состояние
  // никто не создаёт, и на телефонах висит «Раунд ещё не начался».
  // Механика может быть написана целиком и всё равно не работать.
  if (gameState.phase === 'question' && round.mechanic === 'blitz') {
    return <BlitzScreen pack={pack} round={round} gameState={gameState} />
  }

  // ── «Скачки бульдогов» ──
  if (gameState.phase === 'question' && round.mechanic === 'race') {
    return <RaceBoard key={`${gameState.game_id}-${gameState.round_number}`} pack={pack} round={round} gameState={gameState} />
  }

  // ── «Дуэль мелодий» ──
  if (gameState.phase === 'question' && round.mechanic === 'melody_duel') {
    return <Suspense fallback={<div className="host-screen grid-bg" />}>
      <DuelBoard key={`${gameState.game_id}-${gameState.round_number}`} pack={pack} round={round} gameState={gameState} />
    </Suspense>
  }

  // ── «Лабиринт» (10.136): отдельная сцена Театра, для остальных тем классика ──
  if (gameState.phase === 'question' && round.mechanic === 'maze') {
    return <Suspense fallback={<div className="host-screen grid-bg" />}>
      <MazeBoard key={`${gameState.game_id}-${gameState.round_number}`} pack={pack} round={round} gameState={gameState} />
    </Suspense>
  }

  // ── «Угадай мелодию» ──
  if (gameState.phase === 'question' && round.mechanic === 'melody') {
    return <MelodyBoard pack={pack} round={round} gameState={gameState} />
  }

  // ── «3 попытки»: 2–4 картинки → слово ──
  // Timer читает startedAt/seconds из gameState.melody.rv (не из
  // gameState.timer_started_at, который тут не используется вовсе) — сам
  // компонент не экспортируется из HostScreen.tsx (см. HANDOFF.md: импорт
  // оттуда тянул бы весь проектор в чужой чанк), поэтому RevealBoard
  // получает готовую фабрику, а не саму ноду — seconds/chime меняются по
  // фазам, а не один раз на весь вопрос.
  if (gameState.phase === 'question' && round.mechanic === 'four_pics') {
    return <RevealBoard pack={pack} round={round} gameState={gameState}
      timerNode={(seconds, key, chime) => <Timer key={key}
        startedAt={gameState.melody?.rv?.startedAt ?? null}
        seconds={seconds} theme={pack.theme} chime={chime} />} />
  }

  // ── Своя игра: сетка плиток ──
  if (gameState.phase === 'question' && round.mechanic === 'jeopardy') {
    return <JeopardyBoard pack={pack} round={round} gameState={gameState} />
  }

  // ── «Скрэмбл»: доска плиток ──
  // Обычный раунд со своей доской (HANDOFF §3ca): показ ответа ВСЕГДА после
  // каждого вопроса — AutoReveal по концу таймера включён безусловно, «Время
  // ответов →» здесь нет. Звук/автопролистывание/кнопки — те же, что у
  // обычного вопроса, приходят слотами (из HostScreen.tsx ничего не
  // экспортируется — чанки, HANDOFF §1a). key по вопросу — перелёты плиток
  // не должны переживать смену вопроса.
  if (gameState.phase === 'question' && round.mechanic === 'anagram' && q) {
    const isLast = gameState.question_index + 1 >= round.questions.length
    return (
      <AnagramBoard key={q.id} pack={pack} round={round} roundIdx={gameState.round_number}
        q={q} qIndex={gameState.question_index} qCount={round.questions.length}
        gameState={gameState}
        // возвращённый показанный вопрос (gotoQuestionShown): таймер не
        // запущен и не должен — кольцо «30 и стоит» только путало бы
        timerSlot={gameState.reveal && !gameState.timer_started_at ? null
          : <Timer key={q.id} startedAt={gameState.timer_started_at}
            seconds={round.timer_seconds} theme={pack.theme} />}
        effectsSlot={<>
          {/* На возвращённом показанном вопросе (reveal без таймера —
              gotoQuestionShown) QuestionAudio запустил бы таймер/озвучку
              заново — не монтируем (ревью 9.74). В обычном ходе после показа
              ответа он остаётся, как у стандартных вопросов: музыка не
              обрывается на показе (ревью 9.75). */}
          {!(gameState.reveal && !gameState.timer_started_at) &&
            <QuestionAudio startedAt={gameState.timer_started_at} seconds={round.timer_seconds} q={q} round={round} pack={pack} timerRunning={!!gameState.timer_started_at} manual={paperMode} gameId={gameState.game_id} roundNumber={gameState.round_number} />}
          <AutoAdvance round={round} gameState={gameState} isLast={isLast} />
          <AutoReveal enabled={!gameState.reveal}
            startedAt={gameState.timer_started_at} seconds={round.timer_seconds} from={navFrom(gameState)} />
        </>}
        actionsSlot={<AnagramNav pack={pack} round={round} gameState={gameState} />} />
    )
  }

  // ── Вопрос ──
  if (gameState.phase === 'question' && q) {
    const timeLow = !!gameState.timer_started_at &&
      (serverNow() - new Date(gameState.timer_started_at).getTime()) / 1000 > round.timer_seconds - 10
    // Показ ответов после каждого вопроса переопределяет настройку раунда
    // общей настройкой пакета — та же формула, что и в QuestionScreen, нужна
    // здесь для кнопки «Показать ответ» / «Время ответов →».
    const revealMode = (pack.settings?.answers_reveal && round.answers_reveal === 'after_question'
      ? round.answers_reveal : round.answers_reveal) ?? 'after_round'
    const effectsSlot = round.mechanic !== 'jeopardy' && <>
          <QuestionAudio startedAt={gameState.timer_started_at} seconds={round.timer_seconds} q={q} round={round} pack={pack} timerRunning={!!gameState.timer_started_at} manual={paperMode} gameId={gameState.game_id} roundNumber={gameState.round_number} />
          <AutoAdvance round={round} gameState={gameState}
            isLast={gameState.question_index + 1 >= round.questions.length} />
          <AutoReveal enabled={revealMode === 'after_question' && !gameState.reveal}
            startedAt={gameState.timer_started_at} seconds={round.timer_seconds} from={navFrom(gameState)} />
        </>
    const actionsSlot = (
          <div className="host-actions">
            <BackBtn gameState={gameState} />
            {(revealMode === 'after_question' || round.mechanic === 'jeopardy') && !gameState.reveal &&
              <button onClick={() => void revealAnswer()}>Показать ответ</button>}
            {gameState.question_index + 1 < round.questions.length
              ? <button onClick={() => void gotoQuestion(gameState.question_index + 1, navFrom(gameState)).catch(quietStale)}>Дальше →</button>
              : revealMode === 'after_round'
                ? <button onClick={() => void startAnswerTime(navFrom(gameState)).catch(quietStale)}>Время ответов →</button>
                : <AfterRoundNav pack={pack} gameState={gameState} />}
          </div>
    )
    // «Волшебный лес»: кроссворд — утверждённое «Созвездие светлячков» (те же слоты звука/автопоказа/кнопок; гонг — у одуванчика)
    if (pack.theme==='theatre' && (q.answer.mode==='order'||q.answer.mode==='match'||round.mechanic==='crossword'&&crosswordGridOf(round))) {
      return <TheatrePuzzleQuestion key={q.id} pack={pack} round={round} q={q} qIndex={gameState.question_index}
        qCount={round.questions.length} gameState={gameState} effectsSlot={effectsSlot} actionsSlot={actionsSlot} />
    }

    if (round.mechanic === 'crossword' && isForestTheme(pack.theme) && crosswordGridOf(round)) {
      return <ForestCrosswordQuestion key={q.id} pack={pack} round={round} q={q} qIndex={gameState.question_index}
        qCount={round.questions.length} gameState={gameState} effectsSlot={effectsSlot} actionsSlot={actionsSlot} />
    }
    return (
      <QuestionScreen pack={pack} round={round} roundIdx={gameState.round_number}
        q={q} qIndex={gameState.question_index} qCount={round.questions.length}
        timeLow={timeLow} reveal={gameState.reveal} timerRunning={!!gameState.timer_started_at}
        timerStartedAt={gameState.timer_started_at}
        timerSlot={round.mechanic !== 'jeopardy' &&
          <Timer key={q.id} startedAt={gameState.timer_started_at} seconds={round.timer_seconds}
            theme={pack.theme} />}
        effectsSlot={effectsSlot}
        actionsSlot={actionsSlot} />
    )
  }

  if (gameState.phase === 'info') {
    const slides = pack?.settings?.info_slides ?? []
    const slide = slides[gameState.question_index] ?? slides[0]
    if (slide) return <InfoScreen pack={pack} slide={slide} packId={gameState.pack_id}
      gameState={gameState} />
  }

  if (gameState.phase === 'recap') {
    return <RecapSlides pack={pack} round={round} gameState={gameState} />
  }

  if (gameState.phase === 'answer_time') {
    return <AnswerTime pack={pack} round={round} gameState={gameState} />
  }

  if (gameState.phase === 'show_answers' && q) {
    return <ShowAnswers pack={pack} round={round} q={q} gameState={gameState} />
  }

  if (gameState.phase === 'scoreboard') {
    return <ScoreboardScreen pack={pack} gameState={gameState} />
  }

  if (gameState.phase === 'break') {
    return <BreakScreen pack={pack} round={round} gameState={gameState} />
  }

  if (gameState.phase === 'counting') {
    return <CountingScreen pack={pack} gameState={gameState} />
  }

  if (gameState.phase === 'finale') {
    return <Finale pack={pack} gameId={gameState.game_id} gameState={gameState} />
  }

  return <div className="host-screen grid-bg">
    <div className="mono-tag">ФАЗА: {gameState.phase}</div>
    {gameState.phase === 'question' && !q &&
      <p style={{ opacity: .7 }}>В этом раунде нет вопросов — добавь их в редакторе</p>}
    <div className="host-actions">
      <button onClick={() => void setPhase('round_intro')}>← К титулу раунда</button>
    </div>
  </div>
}

/** «Назад»: предыдущий вопрос или титул раунда; между раундами не ходит (п.12). */
/** Кнопки ведущего на вопросе «Скрэмбла». Решение «что делает Дальше/Назад»
 *  — общие anagramAdvance/anagramBack (lib/anagram.ts), те же, что на пульте:
 *  «Дальше» без показанного ответа сначала показывает ответ (раньше
 *  проектор уходил дальше без показа), «Назад» — к ПОКАЗАННОМУ вопросу, не
 *  перезапуская его (ревью 9.74). */
function AnagramNav({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const hint = useHint()
  const shownMap = useQuestionShown(gameState.game_id)
  const wasRun = anagramWasRun(shownMap, round.questions)
  const aTeams = useTeams(gameState.game_id)
  const aAnswers = useAnswers(gameState.game_id, gameState.round_number)
  const allAnswered = anagramAllAnswered(aTeams, aAnswers, round.questions[gameState.question_index]?.id ?? '', pack.settings?.play_mode === 'paper')
  const step = anagramAdvance({ reveal: gameState.reveal, timerStartedAt: gameState.timer_started_at,
    index: gameState.question_index, count: round.questions.length, nowMs: serverNow(), wasRun, allAnswered })
  const back = () => {
    const b = anagramBack(gameState.question_index)
    const from = navFrom(gameState)
    void (b.kind === 'shown' ? gotoQuestionShown(b.index, from) : setPhase('round_intro', from)).catch(quietStale)
  }
  const next = () => {
    const st = anagramAdvance({ reveal: gameState.reveal, timerStartedAt: gameState.timer_started_at,
      index: gameState.question_index, count: round.questions.length, nowMs: serverNow(), wasRun, allAnswered })
    if (st.kind === 'wait') return hint.show(st.text)
    const from = navFrom(gameState)
    if (st.kind === 'reveal') return void revealAnswer(from).catch(quietStale)
    // уже сыгранный вопрос (вернулись «Назад») — показанным, не вживую
    if (st.kind === 'next') return void (st.shown ? gotoQuestionShown(st.index, from) : gotoQuestion(st.index, from)).catch(quietStale)
  }
  return (
    <div className="host-actions">
      <Hint text={hint.text} />
      <button className="ghost" onClick={back}>{gameState.question_index > 0 ? '← Назад' : '← К титулу'}</button>
      {!gameState.reveal && <button onClick={() => void revealAnswer(navFrom(gameState)).catch(quietStale)}>Показать ответ</button>}
      {step.kind === 'afterRound'
        ? <AfterRoundNav pack={pack} gameState={gameState} />
        : <button onClick={next}>Дальше →</button>}
    </div>
  )
}

/** «Первый вопрос →» с заставки раунда «Скрэмбла»: если первый вопрос уже
 *  запускался (вернулись «← К титулу»), он открывается показанным, а не
 *  перезапускается вживую (ревью 9.75). */
function AnagramFirstBtn({ round, gameState }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const shownMap = useQuestionShown(gameState.game_id)
  const first = anagramFirst(anagramWasRun(shownMap, round.questions))
  return <button onClick={() => void (first.shown ? gotoQuestionShown(0, navFrom(gameState)) : gotoQuestion(0, navFrom(gameState))).catch(quietStale)}>Первый вопрос →</button>
}

function BackBtn({ gameState }: { gameState: NonNullable<ReturnType<typeof useGameState>['gameState']> }) {
  return gameState.question_index > 0
    ? <button className="ghost" onClick={() => void gotoQuestion(gameState.question_index - 1, navFrom(gameState)).catch(quietStale)}>← Назад</button>
    : <button className="ghost" onClick={() => void setPhase('round_intro', navFrom(gameState)).catch(quietStale)}>← К титулу</button>
}

/** Класс размера по длине текста: чем короче вопрос, тем крупнее буквы. */

// lenClass переехал в src/lib/media.ts — см. импорт вверху файла.

/** Заголовок: в НГ-теме буквы выпадают снегом и обрастают сугробом. */
/** Длина самого длинного слова заголовка. Переносить длинное слово некуда,
 *  поэтому по этой длине CSS выбирает кегль — иначе «ЭЛЕКТРОЭНЦЕФАЛОГРАФИЯ»
 *  уезжает за край колонки и наползает на правила раунда. */
function longestWord(lines: string[]): number {
  const words = lines.join(' ').split(/\s+/).filter(Boolean)
  return Math.min(20, words.reduce((m, w) => Math.max(m, w.length), 0))
}

// forwardRef: экран полной таблицы итогов (Finale) ужимает этот заголовок,
// когда таблице не хватает места даже на минимальном кегле — см.
// useFitText/shrinkBefore и вызов ниже в fullTable.
const Title = forwardRef<HTMLHeadingElement, { theme: string; lines: string[] }>(
  function Title({ theme, lines }, ref) {
  const longest = longestWord(lines)
  // «Взлом терминала»: заголовок дешифруется посимвольно, только в классике.
  // Длина строки не меняется (см. lib/scramble.ts) — кегль, посчитанный по
  // --longest, не прыгает во время дешифровки. Хук стоит ДО раннего return
  // ниже — иначе разное число хуков между темами уронило бы React (#310).
  const joined = lines.join('\n')
  const scrambled = useScrambleReveal(joined, theme === 'classic')
  const shown = theme === 'classic' ? scrambled.split('\n') : lines
  if (theme !== 'new_year') {
    return (
      <h1 ref={ref} className="neon-title title-anim" data-longest={longest}
        style={{ '--longest': longest, '--lines': lines.length } as CSSProperties}>
        {lines.map((l, i) => (
          <span key={i} style={i === lines.length - 1 && lines.length > 1 ? { color: 'var(--accent)' } : {}}>{shown[i] ?? l}<br /></span>
        ))}
      </h1>
    )
  }
  let n = 0
  return (
    <h1 ref={ref} className="neon-title" data-longest={longest}
      style={{ '--longest': longest, '--lines': lines.length } as CSSProperties}>
      {lines.map((line, li) => (
        <span key={li} style={{ display: 'block' }}>
          {[...line].map((ch, i) => ch === ' '
            ? <span key={i}>&nbsp;</span>
            : <span key={i} className="ny-letter" style={{ animationDelay: `${0.06 * n++}s` }}>{ch}</span>)}
        </span>
      ))}
    </h1>
  )
  })

/** Останавливает ВСЁ звучащее на странице.
 *  Пауз через ссылки на конкретные плееры недостаточно: элементы создаются
 *  и React-разметкой, и вручную, и в модалках раундов. Проще один раз пройти
 *  по всем и остановить. Вызывается при СМЕНЕ вопроса и по концу таймера. */
export function stopAllMedia() {
  // вся работа — в реестре плееров: он видит и объекты Audio, созданные
  // кодом, и элементы из разметки
  stopAllAudio()

}

/** Стабильное перемешивание: порядок фиксирован для конкретного вопроса. */

/* ── Сколько длится показ верного ответа ──────────────────────────────────
   Раньше автопроверка стояла на СВОЁМ таймере в 4200 мс, никак не связанном
   с анимацией. Для вариантов подсветка верного заканчивается позже: 3300 мс
   до стадии 2, плюс до 500 мс каскада, плюс сама подсветка. Автопроверка
   успевала записать is_correct раньше — и на телефонах игроков галочка
   загоралась до того, как зал увидел ответ. То же ждало сопоставление и
   порядок при большом числе элементов.
   Теперь длительность считается ИЗ ТЕХ ЖЕ ЧИСЕЛ, что и анимация. Меняешь
   тайминг показа — правь константу здесь, и проверка сдвинется сама. */
/** Сколько держится один слайд повтора, если озвучки нет или она короче. */
const RECAP_SLIDE_MS = 5000
const ITEM_FIRST_MS = 100        // первый элемент match/order
const ITEM_STEP_MS = 600         // шаг между элементами (см. 18-patch-745.css)
const ITEM_ANIM_MS = 500         // длительность появления элемента
/** Через сколько мс после reveal ответ ПОЛНОСТЬЮ на экране. */
function revealDoneMs(q: Question): number {
  const a = q.answer
  if (a.mode === 'choice') return CH_STAGE2_MS + CH_STAGGER_MS + CH_HIGHLIGHT_MS
  if (a.mode === 'match')
    return ITEM_FIRST_MS + ITEM_STEP_MS * Math.max(0, Math.min(a.left.length, 6) - 1) + ITEM_ANIM_MS
  if (a.mode === 'order')
    return ITEM_FIRST_MS + ITEM_STEP_MS * Math.max(0, a.correct_order.length - 1) + ITEM_ANIM_MS
  return 1200
}

/** Скрытое видео на показе ответа.
 *
 *  Во время вопроса видео с media.hidden играет «как аудио»: картинки нет,
 *  зал слышит только звук. На разборе прятать его уже незачем — наоборот,
 *  зал должен увидеть, что там было. Раньше на экране разбора видео не
 *  показывалось вообще: фильтр медиа выкидывал mp4/webm вместе с аудио.
 *
 *  Показываем ровно 10 СЕКУНД, независимо от длины ролика: длинное видео
 *  затянуло бы разбор, короткое доиграет и остановится само. Отсчёт идёт от
 *  момента показа ответа, поэтому видео и ответ появляются одновременно. */
function RevealVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement | null>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.currentTime = 0
    v.play().catch(() => {})
    const t = setTimeout(() => { try { v.pause() } catch { /* ничего */ } }, 10_000)
    return () => { clearTimeout(t); try { v.pause() } catch { /* ничего */ } }
  }, [src])
  return (
    <div className="reveal-video">
      <video ref={ref} src={src} playsInline muted={false} />
    </div>
  )
}

/** Ступень кегля таблицы итогов по числу команд.
 *  Шесть команд — обычный зал (замер по базе), там таблица крупная; дальше
 *  строки начинают не влезать, и кегль уступает место читаемости целиком. */
function tableSize(teams: number): string {
  // Ступени названы по нижней границе: сколько команд — такой класс.
  // Пороги подобраны замером на 1920×1080 (самый тесный случай) с восемью
  // раундами: на каждой ступени все строки влезают в экран целиком.
  if (teams > 15) return ' rows-16'
  if (teams > 13) return ' rows-14'
  if (teams > 11) return ' rows-12'
  if (teams > 9) return ' rows-10'
  if (teams > 6) return ' rows-7'
  return ''
}

/** Боковая панель лобби в киберпанке.
 *
 *  Три элемента, все — чистый CSS, без картинок и без данных:
 *  бегущий столбец «телеметрии», вертикальная шкала и штрих-код.
 *  Содержимое декоративное и намеренно не несёт смысла: это фон, на который
 *  игроки смотрят долго, а не информация, которую надо читать.
 *  Панели скрываются на узких экранах, чтобы не жать логотип. */
function CyberPanel({ side }: { side: 'left' | 'right' }) {
  const rows = side === 'left'
    ? ['SYS::READY', 'NET 100%', 'NODE 07', 'SYNC OK', 'BUF 4096', 'CH 02']
    : ['LINK UP', 'PING 12ms', 'QUEUE 0', 'AUTH OK', 'TEMP 41C', 'RUN']
  return (
    <div className={`cyber-panel cp-${side}`} aria-hidden="true">
      <span className="cp-bar" />
      <div className="cp-rows">
        {rows.map((r, i) => (
          <span key={r} className="cp-row" style={{ animationDelay: `${i * 0.4}s` }}>{r}</span>
        ))}
      </div>
      <div className="cp-code">
        {Array.from({ length: 14 }, (_, i) => (
          <i key={i} style={{ width: `${2 + ((i * 7) % 5)}px` }} />
        ))}
      </div>
    </div>
  )
}

/** Модалка составов команд от рандомайзера.
 *  Закрывается крестиком, кликом по фону и Esc — ведущему может понадобиться
 *  показать что-то под ней, не перезапуская экран. */
function GroupsModal({ groups, onClose, book }: { groups: string[][]; onClose: () => void; book?: boolean }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  if (book) return <BookGroupsModal groups={groups} onClose={onClose} />
  const players = groups.reduce((n, g) => n + g.length, 0)
  return (
    <div className="groups-overlay" onClick={onClose}>
      <div className="groups-modal" data-count={groups.length}
        onClick={e => e.stopPropagation()}>
        <div className="gm-head">
          <span className="mono-tag">СОСТАВЫ КОМАНД · {groups.length} · {players} чел.</span>
          <button className="gm-close" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        <div className="lg-list">
          {groups.map((g, i) => (
            <div key={i} className="lg-team">
              <div className="lg-name" style={{ color: teamColor(i) }}>Команда {i + 1}</div>
              <div className="lg-players">{g.join(' · ')}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Повтор всех вопросов раунда слайдами, перед временем на ответы.
 *
 *  Включается галочкой в редакторе (settings.recap_before_answers).
 *  По умолчанию выключено: раунды, где вопросы читают вслух по одному,
 *  в повторе не нуждаются.
 *
 *  Слайд держится 5 секунд ИЛИ пока играет озвучка вопроса — что дольше.
 *  Смысл в том, что озвучка бывает и длиннее пяти секунд, и обрывать её
 *  на полуслове нельзя. Если озвучки нет, работает простой отсчёт.
 *  Ведущий может пролистнуть вручную или пропустить повтор целиком. */
function RecapSlides({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const questions = useMemo(() => round.questions.filter(q => !q.hidden), [round.questions])
  const [i, setI] = useState(0)
  const q = questions[i]
  const last = i + 1 >= questions.length
  // только из повтора: если ведущий уже увёл игру с пульта, слайды не тянут её назад
  const toAnswers = () => void startAnswerTime({ phase: 'recap', round_number: gameState.round_number }).catch(quietStale)
  const next = () => { if (last) toAnswers(); else setI(n => n + 1) }

  // Слайд живёт максимум из двух: 5 секунд и длительность озвучки.
  useEffect(() => {
    if (!q) { toAnswers(); return }
    let alive = true
    const go = () => { if (alive) next() }
    const timer = setTimeout(go, ((round.settings as {recapSec?: number}).recapSec ?? RECAP_SLIDE_MS / 1000) * 1000)
    const voice = q.media.voice
    if (!voice) return () => { alive = false; clearTimeout(timer) }
    // озвучка длиннее слайда — ждём её конца, а не таймер
    let cancelled = false
    const a = createAudio()
    a.src = voiceSrc(voice)
    const unwatch = watchStalls(a, 'повтор вопросов')
    // play() асинхронный: pause() до его старта не делает ничего, а звук
    // всё равно заиграет — уже поверх следующего слайда (та же гонка, что
    // и с озвучкой вопроса и трека ответа, см. QuestionAudio/AnswerAudio).
    // Раньше здесь была пауза сразу в cleanup — при быстром пролистывании
    // (ведущий жмёт «Следующий →», не дожидаясь) слайд успевал смениться
    // ДО того, как play() реально стартовал, и озвучка звучала уже на
    // следующем слайде.
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    const onEnd = () => { clearTimeout(timer); go() }
    a.addEventListener('ended', onEnd)
    return () => {
      alive = false; cancelled = true; clearTimeout(timer); unwatch()
      a.removeEventListener('ended', onEnd)
      try { a.pause(); a.src = '' } catch { /* уже остановлено */ }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, q?.id])

  if (!q) return null
  const recapActions = (
    <div className="host-actions">
      <button className="ghost" onClick={toAnswers}>Пропустить повтор</button>
      <button onClick={next}>{last ? 'К ответам →' : 'Следующий →'}</button>
    </div>
  )
  // «Волшебный лес»: тот же утверждённый экран вопроса, без таймера и без ответа (озвучка и отсчёт слайда — выше, общие)
  if(pack.theme==='theatre' && (q.answer.mode==='order'||q.answer.mode==='match'||round.mechanic==='crossword'&&crosswordGridOf(round))) return <>
    <Puzzle q={q} round={round} step={i} open={false} imgs={q.media.hidden?[]:answerScreenImages(q.media).questionImgs}/>{recapActions}
  </>
  if(pack.theme==='theatre') return <><Stage key={q.id} title={round.title_lines.join(' ')} label={`Повтор · ${i+1} из ${questions.length}`}><Prompt q={q} shown={false}/></Stage>{recapActions}</>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestRecap key={q.id} q={q} roundName={round.title_lines.join(' ').replace(/\s+/g, ' ').trim()}
        qno={`Повтор вопросов · ${i + 1} из ${questions.length}`} seconds={round.timer_seconds} />
      {recapActions}
    </>
  )
  const imgs = (q.media.question ?? []).filter(m => !/\.(mp3|wav|mp4|webm)$/i.test(m))
  const hasText = !!q.question_text.trim()
  // Классы те же, что на экране вопроса: без них правила вписывания
  // картинок сюда не достают, и снимок наползал на текст — ровно тот же
  // дефект, который уже чинили на разборе и на вопросе.
  return (
    <div className={`host-screen grid-bg recap-screen${
      imgs.length ? ' has-media' : ''}${hasText ? '' : ' no-qtext'}`}>
      <div className="host-topbar">
        <span className="mono-tag">ПОВТОР ВОПРОСОВ</span>
        <span className="qnum">{i + 1} / {questions.length}</span>
      </div>
      <div className="recap-body" key={q.id}>
        {hasText && (
          <p className={`q-text${lenClass(q.question_text)}`}>{q.question_text}</p>
        )}
        {imgs.length > 0 && (
          <div className={`q-media-grid n${Math.min(imgs.length, 4)}${
            imgs.length > 1 ? ' eq-row' : ''}${
            imgs.length > 4 ? ' wrap2' : ''}`} style={mediaScaleVar(q)}>
            {imgs.map((m, k) => <FitImg key={k} src={mediaUrl(m)} />)}
          </div>
        )}
      </div>
      <div className="recap-dots" aria-hidden="true">
        {questions.map((_, k) => (
          <i key={k} className={k === i ? 'on' : k < i ? 'done' : ''} />
        ))}
      </div>
      {recapActions}
    </div>
  )
}

/** Предзагрузка медиа СЛЕДУЮЩЕГО вопроса.
 *
 *  Раньше картинка начинала грузиться в момент показа: на слабом вайфае зал
 *  видел чёрный кадр посреди игры. Здесь мы, пока идёт текущий вопрос, тихо
 *  тянем медиа следующего — браузер кладёт их в кеш, и показ становится
 *  мгновенным.
 *
 *  Грузим ровно на один вопрос вперёд: тянуть весь пак разом значит забить
 *  канал ровно тогда, когда он нужен для текущего вопроса. Аудио и видео
 *  берём с `preload="auto"`, но не проигрываем. Ошибки игнорируются —
 *  предзагрузка не должна ронять игру. */
function usePreloadNext(round: LoadedPack['rounds'][number] | undefined, index: number) {
  useEffect(() => {
    if (!round) return
    const questions = round.questions.filter(q => !q.hidden)
    const next = questions[index + 1]
    if (!next) return
    const paths = [
      ...(next.media.question ?? []),
      ...(next.media.answer ?? []),
      ...(next.media.voice ? [next.media.voice] : []),
    ]
    // «Наоборот» (10.88): развёрнутую копию звука следующего вопроса готовим заранее — к его показу она уже в памяти
    const rev = next.media.reverse ? (next.media.question ?? []).find(m => /\.(mp3|wav|m4a|ogg)$/i.test(m)) : undefined
    if (rev) void prepareReversed(rev, voiceSrc(rev))
    const nodes: HTMLElement[] = []
    for (const p of paths) {
      // звук качает общий загрузчик озвучек целиком (useVoicePreload, 10.75) — второй
      // запрос на тот же файл не нужен (нашлось стендом: 11 запросов на 10 файлов)
      if (/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i.test(p)) continue
      const url = mediaUrl(p)
      if (/\.(mp3|wav|m4a|aac|ogg|opus|flac|mp4|webm)$/i.test(p)) {
        const el = document.createElement(/\.(mp4|webm)$/i.test(p) ? 'video' : 'audio')
        el.preload = 'auto'; el.src = url
        nodes.push(el)
      } else {
        const img = new Image()
        img.src = url
        nodes.push(img)
      }
    }
    return () => { for (const n of nodes) { try { (n as HTMLMediaElement).src = '' } catch { /* ok */ } } }
  }, [round, index])
}

/** Прогрев blob-URL офлайн-кеша для ТЕКУЩЕГО и СЛЕДУЮЩЕГО раунда (шаг 5
 *  плана офлайн-устойчивости, Part A).
 *
 *  НЕ держим blob-URL на весь пакет одновременно — сотни МБ в памяти
 *  проектора на весь вечер. Прогреваем на границе раунда, отпускаем при
 *  выходе из него. `collectUsedPaths` уже умеет обходить произвольную
 *  структуру settings/questions — переиспользуем её на «пакете» из одного
 *  раунда, вместо второй копии той же логики.
 *
 *  ЛОВУШКА (см. media.ts): `URL.revokeObjectURL` во время игры трека рвёт
 *  звук. Отпускаем только в cleanup эффекта — то есть строго при смене
 *  раунда, не раньше. Если ничего не скачано (`primeMedia` не находит блоб
 *  в IndexedDB), `mediaUrl` просто продолжает отдавать сетевой адрес — как
 *  было всегда, без этого шага. */
function useRoundMediaPriming(pack: LoadedPack | null, roundNumber: number) {
  useEffect(() => {
    if (!pack) return
    const rounds = [pack.rounds[roundNumber], pack.rounds[roundNumber + 1]]
      .filter((r): r is LoadedPack['rounds'][number] => !!r)
    if (rounds.length === 0) return
    const paths = [...collectUsedPaths({ id: pack.id, rounds })]
    void primeMedia(paths)
    return () => releaseMedia(paths)
  }, [pack, roundNumber])
}

/** Слайд-брифинг: правила, туториал, что угодно между раундами.
 *
 *  Содержимое целиком задаёт ведущий в редакторе — текст правится от игры к
 *  игре, поэтому зашивать его в код нельзя. Сводку по раундам собираем из
 *  самого пакета: номер, название и число вопросов всегда актуальны и
 *  дублировать их руками не нужно.
 *
 *  К раундам слайд не привязан: показывается кнопкой из админки в любой
 *  момент, поэтому и живёт в настройках ПАКЕТА, а не раунда. */
function InfoScreen({ pack, slide, packId, gameState }: {
  pack: LoadedPack; slide: InfoSlide; packId: string | null
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  // Внешний вид живёт в общем компоненте: им же рисуется превью в
  // редакторе, поэтому «на экране» и «в редакторе» совпадают всегда.
  const rounds = pack.rounds.filter(r => !r.off_scoreboard).map(r => ({
    id: r.id,
    name: (r.title_lines ?? []).join(' ') || '—',
    count: r.questions.filter(q => !q.hidden).length,
  }))
  // Слайд показывается после лобби — команды к этому моменту уже
  // зарегистрированы, реальное число известно (в отличие от редактора,
  // где игры ещё нет и packStats получает teamCount === undefined).
  const teams = useTeams(gameState.game_id)
  const stats = packStats(pack, teams.length)
  // «Волшебный лес»: размер единственной картинки слайда — для рамы из ветвей (хук до любого return)
  const forest = isForestTheme(pack.theme)
  const imgUrls = forest && (slide.images ?? []).length === 1 ? [mediaUrl(slide.images[0])] : []
  const imgSize = useImageSizes(imgUrls)
  const nav = (
    <div className="host-actions">
      <InfoNav slides={pack.settings?.info_slides ?? []} index={indexOfSlide(pack, slide)}
        packId={packId} paper={pack.settings?.play_mode === 'paper'} />
    </div>
  )
  if(pack.theme==='theatre')return <><Rules slide={slide} rounds={rounds} stats={stats} mediaUrl={mediaUrl}/>{nav}</>
  if (forest) {
    // «Лоза правил» этапа 5; сочетания, которых нет в лаборатории (картинка + раунды/статистика, несколько картинок),
    // остаются прежним экраном — ничего из слайда не теряется
    const view = rulesViewFrom({ slide, rounds, stats, image: imgUrls.length ? { src: imgUrls[0], ...imgSize.sizes[0] } : null })
    if (view) return <>{imgUrls.length && !imgSize.ready ? null : <ForestRules view={view} />}{nav}</>
  }
  return (
    <>
      <InfoSlideView slide={slide} rounds={rounds} stats={stats} mediaUrl={mediaUrl} />
      {nav}
    </>
  )
}

function indexOfSlide(pack: LoadedPack, slide: InfoSlide): number {
  return (pack.settings?.info_slides ?? []).findIndex(s => s.id === slide.id)
}

/** Кнопки перехода: между слайдами и обратно в игру. */
function InfoNav({ slides, index, packId, paper }: {
  slides: InfoSlide[]; index: number; packId: string | null; paper: boolean
}) {
  // Слайд, назначенный «перед итогами», ведёт ВПЕРЁД — в финал. Кнопка
  // «к раунду» на нём была бы дорогой назад, в уже сыгранный раунд.
  // В баре между ним и итогами есть ещё подсчёт баллов — туда и ведём.
  const toFinale = slides[index]?.show_at === 'finale'
  return (
    <>
      {index > 0 && (
        <button className="ghost" onClick={() => void setFinaleStep(index - 1)}>← Назад</button>
      )}
      {index + 1 < slides.length && (
        <button className="ghost" onClick={() => void setFinaleStep(index + 1)}>Дальше →</button>
      )}
      {toFinale
        ? (paper
            ? <button onClick={() => void startCounting()}>К подсчёту →</button>
            : <button onClick={() => void finishGame(packId)}>К итогам →</button>)
        : <button onClick={() => void setPhase('round_intro')}>К раунду →</button>}
    </>
  )
}

/** Блиц на проекторе: кубик до старта, доска во время раунда, итоги после.
 *  Состояние читается тем же опросом, что и в админке, — один источник
 *  правды, чтобы пульт и экран не разошлись. */
function BlitzScreen({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const { state, setState } = useBlitz(gameState.game_id, gameState.round_number)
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
      await saveBlitz(gameState.game_id, gameState.round_number, next)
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
    } finally { busy.current = false }
  }

  // ── 1. Кубик бросается САМ ──
  // Крутится ~3 секунды и останавливается. Ведущему не надо ничего нажимать.
  useEffect(() => {
    if (state || teams.length < 2) return
    const t = setTimeout(() => {
      const order = [...teams].sort(() => Math.random() - 0.5).map(x => x.id)
      void push(initBlitz(order, settings.teamSeconds ?? 60))
    }, 3000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, teams.length])

  // ── 2. Первый вопрос выезжает сам после показа кубика ──
  useEffect(() => {
    if (!state || state.finished || state.current) return
    const t = setTimeout(() => {
      const next = pickNext(bank, state.used)
      if (!next) return void push(finishNoQuestions(state))
      void markPlayed(next.id).catch(() => {})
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
        <div className="host-actions">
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
        </div>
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
        <div className="host-actions"><AfterRoundNav pack={pack} gameState={gameState} /></div>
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
      <div className="host-actions">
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
      </div>
    </>
  )
}

// displayAnswer/QuestionVideo переехали в components/screens/QuestionScreen.tsx
// (9.51) — см. импорт вверху файла. mediaUrl — в lib/media.ts.

/** «Наоборот» (10.88): звук вопроса задом наперёд — развёрнутая копия, при неудаче тишина (оригинал НЕ играет);
 *  итог пишется в melody.reverse, пульт показывает пометку. Таймер от подготовки звука не зависит. */
function startReversedOwn(q: LoadedPack['rounds'][number]['questions'][number], ownAudio: string,
  isCancelled: () => boolean, onAudio: (a: HTMLAudioElement) => void) {
  void playReversedQuestionAudio({
    path: ownAudio, src: voiceSrc(ownAudio), isCancelled, onAudio,
    report: r => {
      const next = r.state === 'ok' ? { qid: q.id, state: 'ok' as const } : { qid: q.id, state: 'failed' as const, reason: r.reason }
      // «ок» пишем только поверх старой пометки об ошибке (лишних записей на каждый вопрос не плодим)
      void updateMelody(null, cur => {
        const have = cur.reverse
        if (r.state === 'ok' && !(have && have.state === 'failed')) return null
        return have && have.qid === next.qid && have.state === next.state && have.reason === (next as { reason?: string }).reason
          ? null : { ...cur, reverse: next }
      }).catch(() => {})
    },
  })
}

/** Озвучка → (по окончании) старт таймера → фоновая музыка (если у вопроса нет своего AV).
 *  Перенос логики старого RoundShell: музыка глушится при смене вопроса/уходе с фазы;
 *  скрытая вкладка (второй проектор) молчит. */
function QuestionAudio({ q, round, timerRunning, pack, startedAt, seconds, manual = false, gameId, roundNumber }: {
  startedAt?: string | null
  seconds?: number
  q: LoadedPack['rounds'][number]['questions'][number]
  round: LoadedPack['rounds'][number]
  timerRunning: boolean
  pack?: LoadedPack
  /** игра на бумаге: ничего не звучит и время не идёт, пока ведущий не
   *  нажмёт «ЗАПУСТИТЬ» в админке — он сначала читает вопрос залу вслух */
  manual?: boolean
  gameId?: string
  roundNumber?: number
}) {
  const hasOwnAV = (q.media.question ?? []).some(isPackAudioVideo)
  const voiceRef = useRef<HTMLAudioElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  // отмечает, что старт уже запрошен: по нему страховка понимает,
  // ждём мы озвучку или запрос просто потерялся
  const requested = useRef(false)

  // ── ЗВУК ВОПРОСА И СТАРТ ТАЙМЕРА ──
  // Правило: озвучка ВСЕГДА идёт первой и блокирует старт. Всё остальное —
  // аудио вопроса, видео, таймер, фоновая музыка — стартует ОДНОВРЕМЕННО
  // после неё. Команда должна слушать трек, пока тикает таймер, а не после.
  //
  //   только озвучка        → озвучка, затем таймер + фоновая музыка
  //   аудио без озвучки     → сразу аудио + таймер
  //   аудио + озвучка       → озвучка, затем аудио + таймер
  //   видео без озвучки     → сразу видео + таймер
  //   видео + озвучка       → озвучка, затем видео + таймер
  useEffect(() => {
    // document.hidden из условия УБРАН намеренно: если вкладку свернули на
    // секунду (или ОС решила, что окно неактивно), таймер не запускался
    // вообще, и вопрос замирал до перезагрузки страницы.
    // Новый вопрос — старый звук обязан замолчать НЕМЕДЛЕННО. Раньше пауза
    // была только в очистке эффекта и не покрывала плееры, созданные вне
    // этого компонента: при переходе аудио продолжало играть поверх.
    stopAllMedia()
    // ── ИГРА В БАРЕ: старт по кнопке ведущего — КРОМЕ вопросов со своим
    // аудио/видео ──
    // Вопрос читает человек с микрофоном, и пока он читает, время идти не
    // должно, а музыка — играть поверх его голоса. Поэтому здесь тишина,
    // а всё остальное запускает второй эффект, когда ведущий нажмёт кнопку
    // (то есть когда в игре появится timer_started_at). НО если у вопроса
    // есть собственное аудио/видео — оно само «читает» вопрос залу, ждать
    // ведущего незачем: кнопка «Прочитал» тут просто лишний шаг, запускаем
    // сразу, как в обычном (не бумажном) режиме.
    if (manual && !hasOwnAV) return
    if (timerRunning) return
    let cancelled = false
    const ownAudio = (q.media.question ?? [])
      .find(m => /\.(mp3|wav|m4a|ogg)$/i.test(m))

    requested.current = false

    /** Запускает вопрос: собственное аудио и таймер вместе. */
    const runQuestion = () => {
      if (cancelled) return
      requested.current = true
      if (ownAudio && q.media.reverse) {
        startReversedOwn(q, ownAudio, () => cancelled, a => { audioRef.current = a })
      } else if (ownAudio) {
        const a = createAudio(); a.src = voiceSrc(ownAudio)
        audioRef.current = a
        a.play().catch(() => {})        // не смогли — таймер всё равно идёт
      }
      void startTimer(gameId && roundNumber != null
        ? { gameId, roundNumber, questionRef: `q-${q.id}` } : undefined)
    }

    if (!q.media.voice) { runQuestion(); return }

    // Озвучка блокирует старт: пока читают вопрос, время не тикает.
    //
    // ГОНКА, из-за которой звучала чужая озвучка. play() асинхронный: он
    // возвращает обещание и начинает воспроизведение ПОЗЖЕ. Если ведущий
    // успевал перелистнуть вопрос до этого момента, отмена вызывала
    // pause() у ещё не запустившегося элемента — то есть не делала ничего,
    // а через миг play() всё-таки стартовал. В итоге на экране вопрос B,
    // а из колонок читают вопрос A, иногда вообще из прошлого раунда.
    //
    // Лечение: после того как play() действительно начался, проверяем, не
    // отменили ли нас, и глушим. И src обнуляем при отмене, чтобы
    // недокачанный файл не смог заиграть вовсе.
    const voicePath = q.media.voice
    const v = createAudio(); v.src = voiceSrc(voicePath)
    voiceRef.current = v
    const unwatch = watchStalls(v, 'озвучка вопроса')
    v.onended = runQuestion
    // нет файла — не зависаем; но если не пошёл blob из памяти — один раз пробуем прямой адрес
    v.onerror = () => { if (!fallbackToStream(v, voicePath)) runQuestion() }
    const wasBlob = v.src.startsWith('blob:')
    v.play().then(() => {
      if (cancelled) { try { v.pause(); v.src = '' } catch { /* уже мёртв */ } }
    }).catch(e => { if (!loadFailedFromMemory(v, e, wasBlob)) runQuestion() })   // запрет автозапуска — тоже

    return () => {
      cancelled = true
      unwatch()
      const old = voiceRef.current
      if (old) {
        old.onended = null; old.onerror = null
        try { old.pause(); old.src = '' } catch { /* уже мёртв */ }
      }
      voiceRef.current = null
      audioRef.current?.pause()
    }
  }, [q.id, manual])

  // ── Игра на бумаге: ведущий нажал «ЗАПУСТИТЬ» ──
  // Кнопка ставит timer_started_at, и по нему стартует звук вопроса: сначала
  // озвучка, если она задана, следом собственное аудио. Фоновая музыка
  // подхватывается общим эффектом ниже — он и так завязан на таймер.
  // Вопросы со своим аудио/видео сюда не попадают — их уже запустил и
  // без кнопки первый эффект выше; если бы оба сработали, трек заиграл
  // бы дважды поверх самого себя.
  useEffect(() => {
    if (!manual || !timerRunning || hasOwnAV) return
    let cancelled = false
    const ownAudio = (q.media.question ?? []).find(m => /\.(mp3|wav|m4a|ogg)$/i.test(m))
    const playOwn = () => {
      if (cancelled || !ownAudio) return
      if (q.media.reverse) { startReversedOwn(q, ownAudio, () => cancelled, a => { audioRef.current = a }); return }
      const a = createAudio(); a.src = voiceSrc(ownAudio)
      audioRef.current = a
      a.play().catch(() => {})
    }
    let unwatch: (() => void) | null = null
    if (q.media.voice) {
      const voicePath = q.media.voice
      const v = createAudio(); v.src = voiceSrc(voicePath)
      voiceRef.current = v
      unwatch = watchStalls(v, 'озвучка вопроса')
      v.onended = playOwn
      v.onerror = () => { if (!fallbackToStream(v, voicePath)) playOwn() }
      // play() асинхронный — та же гонка, что и в обычном режиме:
      // проверяем отмену уже после реального старта
      const wasBlob = v.src.startsWith('blob:')
      v.play().then(() => {
        if (cancelled) { try { v.pause(); v.src = '' } catch { /* уже мёртв */ } }
      }).catch(e => { if (!loadFailedFromMemory(v, e, wasBlob)) playOwn() })
    } else playOwn()

    return () => {
      cancelled = true
      unwatch?.()
      const old = voiceRef.current
      if (old) {
        old.onended = null; old.onerror = null
        try { old.pause(); old.src = '' } catch { /* уже мёртв */ }
      }
      voiceRef.current = null
      audioRef.current?.pause()
    }
  }, [q.id, manual, timerRunning])

  // ── Страховка: таймер обязан пойти ──
  // Запрос на старт мог не дойти (у команд и проектора связь рвётся), а
  // повторить его было некому: эффект выше срабатывает один раз на вопрос.
  // Здесь проверяем результат и повторяем попытку, пока таймер не пошёл.
  useEffect(() => {
    if (timerRunning) return
    // В баре таймер запускает ведущий — страховке тут делать нечего,
    // иначе она сама пустит время через две секунды после показа вопроса.
    if (manual) return
    // Пока озвучка РЕАЛЬНО играет — не вмешиваемся, сколько бы она ни длилась.
    // Фиксированный лимит был ошибкой: озвучки длиннее его обрывались таймером.
    const t = setInterval(() => {
      if (timerRunning) return
      const v = voiceRef.current
      const voicePlaying = !!v && !v.paused && !v.ended
      if (voicePlaying) return          // ждём дальше, время не идёт
      void startTimer(gameId && roundNumber != null
        ? { gameId, roundNumber, questionRef: `q-${q.id}` } : undefined)
    }, 2000)
    return () => clearInterval(t)
  }, [q.id, timerRunning, manual])

  // фоновая музыка раунда, пока тикает таймер
  const background = useRef<HTMLAudioElement | null>(null)
  useEffect(() => {
    const bg = (round.settings as { bg_music?: string }).bg_music ?? pack?.settings?.bg_music
    if (!timerRunning || !bg || hasOwnAV) return
    let cancelled = false
    const a = createAudio(); a.src = mediaUrl(bg)
    a.loop = true; a.volume = 0.6
    // play() асинхронный — та же гонка, что и с озвучкой вопроса: пауза до
    // реального старта ничего не делает, и трек всё равно заиграет уже над
    // следующим вопросом.
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    background.current = a
    return () => {
      cancelled = true
      background.current = null
      try { a.pause(); a.src = '' } catch { /* уже мёртв */ }
    }
  }, [timerRunning, q.id])

  // Сдвиг отсчёта с пульта меняет момент затухания без перезапуска трека.
  useEffect(() => {
    const a = background.current
    if (!a) return
    // по истечении таймера музыка играет ЕЩЁ 3 СЕК и мягко глохнет
    let fade: number | undefined
    const total = (seconds ?? round.timer_seconds ?? 60) * 1000
    const msLeft = startedAt ? total - (serverNow() - new Date(startedAt).getTime()) : total
    const stop = window.setTimeout(() => {
      fade = window.setInterval(() => {
        a.volume = Math.max(0, a.volume - 0.1)
        if (a.volume <= 0.01) { if (fade) clearInterval(fade); a.pause() }
      }, 80)
    }, Math.max(0, msLeft) + 3000)
    return () => {
      clearTimeout(stop); if (fade) clearInterval(fade)
    }
  }, [timerRunning, q.id, startedAt, seconds, round.timer_seconds])

  return null
}

/** «Время ответов»: минута на дозаполнение, крупный таймер, контроль связи —
 *  видно, чьи ответы уже долетели (перенос AnswerTimeSlide старого проекта). */
function AnswerTime({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const seconds = (round.settings as { answerTimeSeconds?: number }).answerTimeSeconds ?? 60
  const paper = pack.settings?.play_mode === 'paper'
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const totalQ = round.questions.filter(q => !q.hidden).length
  // считаем ТОЛЬКО ответы на вопросы раунда: служебные строки (q-adjust-stk*, q-paper-*) — не ответы (10.85)

  // Фоновая музыка на время раздумий. Раньше бралась ТОЛЬКО из настроек
  // раунда, поэтому при музыке, заданной на уровне пакета, экран молчал —
  // хотя во время вопросов она играла. Теперь запасной вариант тот же.
  useEffect(() => {
    const bg = (round.settings as { bg_music?: string }).bg_music
      ?? pack.settings?.bg_music
    if (!bg) return
    let cancelled = false
    const a = createAudio(); a.src = mediaUrl(bg)
    a.loop = true; a.volume = 0.6
    // play() асинхронный — та же гонка, что и с озвучкой вопроса.
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    return () => { cancelled = true; try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }, [round.id])

  const atActions = (
    <div className="host-actions">
      <button className="ghost dark" onClick={() => void gotoQuestion(round.questions.length - 1, navFrom(gameState)).catch(quietStale)}>← Назад</button>
      <button onClick={() => void gotoAnswers(0, false, navFrom(gameState)).catch(quietStale)}>К ответам →</button>
    </div>
  )
  // «Волшебный лес»: одуванчик-таймер (тот же timer_started_at и гонг) и листья команд с тем же счётчиком ответов
  if(pack.theme==='theatre')return <>
    <AnswerTimeStage num={displayRoundNumber(pack,gameState.round_number)} startedAt={gameState.timer_started_at} seconds={seconds}
      entries={paper?[]:teams.map(t=>{const got=answeredCount(round.questions,answers,t.id);return {name:t.name,text:got+' / '+totalQ,ok:got>=totalQ?true:null}})}/>
    {atActions}</>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestAnswerTime num={displayRoundNumber(pack, gameState.round_number)} paper={paper}
        startedAt={gameState.timer_started_at} seconds={seconds}
        teams={paper ? null : teams.map(t => {
          const got = answeredCount(round.questions, answers, t.id)
          return { id: t.id, name: t.name, color: teamTone(t.color), got, total: totalQ, done: got >= totalQ }
        })} />
      {atActions}
    </>
  )

  // «Книга»: без подписей «РАУНД N :: ОЖИДАЮ ОТВЕТЫ» и «КАПИТАНЫ ОТПРАВЛЯЮТ…» (на экране только заголовок, таймер и карточки команд);
  // размеры заголовка/таймера/карточек — по числу команд (ny/book/answeringLayout.ts). Хуков здесь нет — ранний return выше безопасен.
  const book = pack.theme === 'ny_book'
  const lay = answeringLayout(paper ? 0 : teams.length)
  const bookVars = book && !paper ? {
    '--at-cols': lay.cols, '--at-title': `calc(${lay.title} * var(--u))`, '--at-timer': `calc(${lay.timer} * var(--u))`, '--at-w': `calc(${lay.width} * var(--u))`,
  } as CSSProperties : undefined
  return (
    <div className={`host-screen grid-bg${paper ? ' paper-answer-time' : ''}`} style={bookVars} data-at-n={book && !paper ? teams.length : undefined}>
      {!book && <div className="mono-tag">РАУНД {displayRoundNumber(pack, gameState.round_number)} :: ОЖИДАЮ ОТВЕТЫ</div>}
      <div className="answer-pulse"><Title theme={pack.theme}
        lines={[paper ? 'СДАВАЙТЕ БЛАНКИ' : 'ОТВЕЧАЙТЕ!']} /></div>
      {(!book || paper) && <div className="meta-line">{paper
        ? 'ПЕРЕДАЙТЕ БЛАНКИ ВЕДУЩЕМУ'
        : 'КАПИТАНЫ ОТПРАВЛЯЮТ ОТВЕТЫ С ТЕЛЕФОНОВ'}</div>}
      <Timer startedAt={gameState.timer_started_at} seconds={seconds} theme={pack.theme} variant="ring" />
      {/* Список команд со счётчиком «сколько ответов долетело» нужен только
          при игре с телефонов: он показывает, кого ещё ждать. На бумаге
          ответы едут на бланках, счётчик всегда нулевой и смысла не несёт —
          вместо него зал видит крупный таймер. */}
      {!paper && (
        <div className="answer-time-teams">
          {teams.map(t => {
            const got = answeredCount(round.questions, answers, t.id)
            const done = got >= totalQ
            return (
              pack.theme === 'ny_book'
                /* «Книга»: утверждённая карточка команды; «ответила» — золотое свечение, счётчик справа */
                ? <div key={t.id} className="at-team bk-at"><BookTeamCard name={t.name} ch={lay.ch} color={t.color} icon={t.icon} score={`${got}/${totalQ}`} state={done ? 'selected' : got === 0 ? 'none' : 'normal'} /></div>
                : <div key={t.id} className={`at-team${done ? ' done' : ''}`}>
                <span style={{ color: t.color }}>{t.name}</span> · {got}/{totalQ}
              </div>
            )
          })}
        </div>
      )}
      {atActions}
    </div>
  )
}

/** Показ ответов раунда: вопрос остаётся, ответ появляется под ним,
 *  справа — ответы команд крупно (перенос старого ShowAnswers). */
function ShowAnswers({ pack, round, q, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  q: LoadedPack['rounds'][number]['questions'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const paper = pack.settings?.play_mode === 'paper'
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const revealed = gameState.reveal
  const teams = useTeams(gameState.game_id)
  const [allTeams, setAllTeams] = useState<{ id: string; name: string; color: string; icon?: string | null }[]>([])
  useEffect(() => {
    void supabase.from('teams').select('id,name,color,icon').then(({ data }) => setAllTeams(data ?? []))
  }, [])
  const rows = answers.filter(a => a.question_ref === `q-${q.id}`)
  const total = round.questions.length
  const step = gameState.question_index
  // «Книга» (прототип этапа 2): анимация раскрытия — только если этот экран видел вопрос нераскрытым, а потом раскрытым
  // (ny/book/motion.ts). Перезагрузка на раскрытом ответе и опрос раз в 2 с её не запускают. Хук — до ранних return
  // (React #310). Класс bk-live правил в других темах не имеет.
  const revealLiveRef = useRef(REVEAL_LIVE_INIT)
  revealLiveRef.current = revealLiveStep(revealLiveRef.current, `${gameState.game_id}:${gameState.round_number}:${step}`, revealed)
  const revealLive = revealLiveRef.current.live
  const isBook = pack.theme === 'ny_book'

  // подстраховка из старого: авто-раскрытие через 3 сек
  // document.hidden здесь убран (FLOW-03): эффект срабатывает ОДИН раз на вопрос, и если в этот момент вкладка была
  // скрыта, ответ не раскрывался вообще — даже когда вкладка снова становилась видимой. Таймер в скрытой вкладке
  // лишь замедляется, но срабатывает. Запись — с `from`: уже раскрытый ответ повторно не пишется (navGuard).
  useEffect(() => {
    if (revealed) return
    const from = navFrom(gameState)
    const t = setTimeout(() => { void revealAnswer(from).catch(quietStale) }, 3000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed, step])

  // Автопроверка идёт ВМЕСТЕ с показом ответа. Раньше она срабатывала
  // сразу по флагу reveal, а сам ответ выезжает с анимацией — на экране
  // успевали загореться галочки, когда ответа ещё не было.
  const [checked, setChecked] = useState(false)
  useEffect(() => {
    setChecked(false)
    if (!revealed) return
    // Ждём, пока ответ ПОЛНОСТЬЮ окажется на экране, и только потом пишем
    // is_correct — иначе на телефонах игроков результат загорается раньше зала.
    // +600 мс запаса на неровность таймеров браузера.
    const t = setTimeout(() => setChecked(true), revealDoneMs(q) + 600)
    return () => clearTimeout(t)
    // ВАЖНО: в зависимостях НЕ должно быть step. Он меняется по ходу самой
    // анимации показа, и таймер перезапускался на каждой стадии.
  }, [revealed, q.id])

  useEffect(() => {
    if (!checked || document.hidden) return
    rows.forEach(a => {
      if (a.is_correct != null) return
      const ok = autocheck(q.answer, a.answer_text)
      if (ok === null) return
      void room.patchAnswer(a.id, { is_correct: ok }).catch(() => {})
    })
  }, [checked, step, rows.length, rows.map(r => r.answer_text).join('|')])

  // на бумаге колонки «ответы команд» нет — освободившееся место отдаём контенту
  const { answerImgs, questionImgs, revealImgs } = answerScreenImages(q.media)
  // Нет своей картинки у ответа — берём картинку вопроса: на разборе она
  // нужнее текста вопроса, который уже прозвучал.
  // Картинки вопроса показываем на разборе и тогда, когда во время вопроса
  // они были скрыты (media.hidden): на ответе прятать их уже незачем.
  // Видео, которое во время вопроса играло «как аудио» (media.hidden).
  // На разборе показываем его вместе с ответом — 10 секунд, см. RevealVideo.
  const hiddenVideo = q.media.hidden
    ? (q.media.question ?? []).find(m => /\.(mp4|webm)$/i.test(m))
    : undefined
  // Звук, приложенный к ОТВЕТУ. Раньше из медиа ответа брались только
  // картинки, а mp3 молча выбрасывался — вставленный трек не играл вообще.
  const answerAudio = (q.media.answer ?? []).find(m => /\.(mp3|wav|m4a|ogg)$/i.test(m))

  const actions = (
      <div className="host-actions">
        {step > 0 && <button className="ghost" onClick={() => void gotoAnswers(step - 1, true, navFrom(gameState)).catch(quietStale)}>← Назад</button>}
        {!revealed
          ? <button onClick={() => void revealAnswer(navFrom(gameState)).catch(quietStale)}>Показать ответ →</button>
          : step < total - 1
            ? <button onClick={() => void gotoAnswers(step + 1, false, navFrom(gameState)).catch(quietStale)}>Следующий вопрос →</button>
            : <AfterRoundNav pack={pack} gameState={gameState} />}
      </div>
  )
  // «Волшебный лес»: разбор кроссворда — «Созвездие светлячков». Хуки выше (автопоказ, автопроверка, запись is_correct)
  // работают как прежде; сцена только рисует и показывает вердикт по тому же `checked`.
  if (pack.theme==='theatre' && (q.answer.mode==='order'||q.answer.mode==='match'||round.mechanic==='crossword'&&crosswordGridOf(round))) {
    return <TheatrePuzzleAnswers key={q.id} pack={pack} round={round} q={q} step={step} answers={answers} teams={teams}
      allTeams={allTeams} revealed={revealed} checked={checked} paper={paper}
      effects={revealed && answerAudio ? <AnswerAudio src={mediaUrl(answerAudio)} /> : null}
      video={revealed && hiddenVideo ? <RevealVideo src={mediaUrl(hiddenVideo)} /> : undefined}
      imgs={revealed ? revealImgs : q.media.hidden ? [] : questionImgs} actions={actions} />
  }

  if (round.mechanic === 'crossword' && isForestTheme(pack.theme) && crosswordGridOf(round)) {
    return <ForestCrosswordAnswers key={q.id} pack={pack} round={round} q={q} step={step} answers={answers} teams={teams}
      allTeams={allTeams} revealed={revealed} checked={checked} paper={paper}
      effects={revealed && answerAudio ? <AnswerAudio src={mediaUrl(answerAudio)} /> : null}
      video={revealed && hiddenVideo ? <RevealVideo src={mediaUrl(hiddenVideo)} /> : undefined}
      imgs={revealed ? revealImgs : q.media.hidden ? [] : questionImgs} actions={actions} />
  }
  // «Волшебный лес», «120 секунд»: утверждённый разбор (вопрос → ответ-цветок → ответы команд). Логика выше общая:
  // авто-показ через 3 с, вердикты — только после полного показа ответа (checked), та же автопроверка.
  if ((pack.theme==='theatre'||isForestTheme(pack.theme)) && round.mechanic === 'sprint') {
    const Review=pack.theme==='theatre'?TheatreSprintReview:ForestSprintReview
    return (
      <>
        <Review title={round.title_lines.join(' ')} count={total} step={step}
          q={{ text: q.question_text, answer: displayAnswer(q) }} shown={revealed} verdicts={checked}
          answers={paper ? null : rows.map(a => {
            const team = teams.find(t => t.id === a.team_id) ?? allTeams.find(t => t.id === a.team_id)
            return { team: team?.name ?? '—', color: teamTone(team?.color), text: a.answer_text || '—',
              ok: checked ? (a.is_correct ?? autocheck(q.answer, a.answer_text)) : null }
          })}
          qImgs={q.media.hidden ? [] : questionImgs.map(mediaUrl)} aImgs={revealImgs.map(mediaUrl)} note={q.answer_note || undefined}
          extra={revealed && answerAudio ? <AnswerAudio src={mediaUrl(answerAudio)} /> : null} />
        {actions}
      </>
    )
  }
  // «Волшебный лес», обычные вопросы (открытый ответ, варианты, фото, фото-варианты, сопоставление, порядок, ребус):
  // утверждённые разборы этапа 4. Хуки выше (автопоказ, проверка, запись is_correct) — общие; сцена только рисует.
  if(pack.theme==='theatre')return <>
    <Stage key={q.id} title={round.title_lines.join(' ')} label={`Вопрос ${step+1} из ${total}`}>
     <Prompt q={q} shown={revealed} video={revealed&&hiddenVideo?<RevealVideo src={mediaUrl(hiddenVideo)}/>:null}
       entries={paper||!revealed?[]:rows.map(a=>({
         name:(teams.find(t=>t.id===a.team_id)??allTeams.find(t=>t.id===a.team_id))?.name??'—',
         text:a.answer_text||'—',ok:checked?(a.is_correct??autocheck(q.answer,a.answer_text)):null
       }))}/>
    </Stage>
    {revealed&&answerAudio&&<AnswerAudio src={mediaUrl(answerAudio)}/>}{actions}
  </>
  if (isForestTheme(pack.theme) && round.mechanic !== 'crossword' && round.mechanic !== 'anagram'
    && q.answer.mode !== 'crossword_word' && q.answer.mode !== 'anagram') {
    return <ForestAnswers key={q.id} round={round} q={q} step={step} answers={answers} teams={teams} allTeams={allTeams}
      revealed={revealed} checked={checked} paper={paper} revealMs={revealDoneMs(q)} answerText={displayAnswer(q)}
      effects={revealed && answerAudio ? <AnswerAudio src={mediaUrl(answerAudio)} /> : null}
      video={revealed && hiddenVideo ? <RevealVideo src={mediaUrl(hiddenVideo)} /> : undefined} actions={actions} />
  }

  // FLOW-01: до раскрытия ответа — тот же экран вопроса (без таймера и звука). Игроки его уже видели, поэтому
  // он появляется сразу, без эффектов входа (`quiet`), и без плашки «Ответили N из M» (убрана по слову ведущего, 10.75).
  // Ответ и чужие ответы не показываются. «Скрэмбл» сюда не попадает (у него своя доска), лес рисует это сам (ForestAnswers выше).
  if (!revealed && round.mechanic !== 'anagram' && q.answer.mode !== 'anagram') {
    return (
      <QuestionScreen pack={pack} round={round} roundIdx={gameState.round_number}
        q={q} qIndex={step} qCount={total} timeLow={false} reveal={false} timerRunning={false}
        timerStartedAt={null} quiet timerSlot={null} effectsSlot={null} actionsSlot={actions} />
    )
  }

  // Обычный ответ (свободный текст + картинки + пояснение): общий компонент AnswerScreen — тот же, что в предпросмотре редактора; логика (автораскрытие, автопроверка) остаётся выше.
  // варианты / порядок / пары идут общим экраном только при ручной раскладке ответа (иначе — прежний экран ниже)
  const answerFx = <>{hiddenVideo && <RevealVideo src={mediaUrl(hiddenVideo)} />}{answerAudio && <AnswerAudio src={mediaUrl(answerAudio)} />}</>
  const manualAnswer = (q.answer.mode === 'choice' || q.answer.mode === 'order' || q.answer.mode === 'match') && screenLayout(q.service, 'answer', [], pack.theme, answerTileCount(q)) !== null
  if (answerUsesSharedScreen(pack.theme, round.mechanic, q, revealed, manualAnswer)) {
    return <AnswerScreen pack={pack} round={round} q={q} step={step} total={total} roundIdx={gameState.round_number} paper={paper}
      rows={rows} teamOf={id => teams.find(t => t.id === id) ?? allTeams.find(t => t.id === id)} checked={checked} revealLive={revealLive}
      shownOf={a => a.is_correct ?? autocheck(q.answer, a.answer_text)} actions={actions}
      extra={answerAudio ? <AnswerAudio src={mediaUrl(answerAudio)} /> : null} />
  }

  return (
    <div className={`host-screen grid-bg${paper ? ' paper-answers' : ''}`}
      style={{ justifyContent: 'flex-start' }}>
      <div className="host-topbar">
        <span className="mono-tag">РАУНД {displayRoundNumber(pack, gameState.round_number)} :: ОТВЕТЫ</span>
        <span className="qnum">ВОПРОС <b>{step + 1}</b> / {total}</span>
      </div>
      <div className={`answers-layout${revealed ? ' revealed' : ''}`} style={{ marginTop: 60 }}>
        {/* Раскладка вынесена в CSS: инлайновый `display: flex` бил любые
            правила, и переключить колонку на две при одной картинке было
            невозможно. Числовые пропорции остались здесь. */}
        <div className={`answers-main${revealed ? ' revealed' : ''}`}
          style={{ flex: 1.4, minHeight: 0 }}>

          {/* ── ДО ПОКАЗА ОТВЕТА: экран вопроса как он был ── */}
          {!revealed && <>
            <p className={`q-text${lenClass(q.question_text)}`}>{q.question_text}</p>
            {questionImgs.length > 0 && !q.media.hidden && (
              <div className={`q-media-grid n${Math.min(questionImgs.length, 4)}${
                  questionImgs.length > 1 ? ' eq-row' : ''}${
                  questionImgs.length > 4 ? ' wrap2' : ''}`}
                style={mediaScaleVar(q)}>
                {questionImgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
              </div>
            )}
          </>}

          {/* ── ПОСЛЕ ПОКАЗА: вопрос остаётся сверху, мельче ──
              Зал разбирает ответ через минуту после того, как вопрос
              прозвучал, и половина стола уже не помнит формулировку. Поэтому
              текст вопроса не исчезает, а ужимается и уходит наверх, а ответ
              встаёт под ним.
              Сопоставление — исключение: у него свой разбор во всю ширину
              (пары «номер — буква»), и лишняя строка сверху его ломает. */}
          {revealed && q.answer.mode !== 'match' && q.question_text.trim() && (
            <p className={`q-recall${lenClass(q.question_text)}`}>{q.question_text}</p>
          )}
          {/* Если у ответа есть своя картинка, картинки ВОПРОСА на экране ответа не показываем (revealImgs = answerImgs): они мешали и перекрывали ответ. */}
          {revealed && (
            <div className={`answer-block reveal-in${revealLive ? ' bk-live' : ''}${isBook && (q.answer_note ?? '').length <= 160 ? ' bk-shortnote' : ''}`}>
              {/* скрытое видео вопроса — появляется ВМЕСТЕ с ответом, 10 сек; звук ответа — целиком, пока ведущий не перелистнёт слайд.
                  Подпись + слово — общая плашка AnswerPlate (в «Книге» свиток с бантом); у плиточных ответов подпись остаётся над плитками */}
              {round.mechanic === 'rebus' ? (
                // у ребуса свой разбор: две картинки с подсветкой слогов
                <>
                  <AnswerPlate book={isBook} answer={displayAnswer(q)} between={answerFx} />
                  <RebusPics paths={questionImgs} words={[q.service.word1, q.service.word2]} />
                </>
              ) : isStagedAnswer(q) ? (
                <>
                  <div className="answer-label">ПРАВИЛЬНЫЙ ОТВЕТ</div>
                  {answerFx}
                  {stagedAnswerBody(q, { theme: pack.theme })}
                </>
              ) : (<>
                <AnswerPlate book={isBook} answer={displayAnswer(q)} between={answerFx} />
                {/* картинка ответа (или вопроса, если своей нет) — под ответом */}
                {revealImgs.length > 0 && (
                  <div className={`q-media-grid answer-media n${Math.min(revealImgs.length, 4)}${
                      revealImgs.length > 1 ? ' eq-row' : ''}${
                      revealImgs.length > 4 ? ' wrap2' : ''}${
                      // is-own — своя картинка ответа (media.answer), is-recall — картинки вопроса вместо неё
                      answerImgs.length ? ' is-own' : ' is-recall'}`}>
                    {revealImgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
                  </div>
                )}
              </>)}

              {/* подсказка выходит ВМЕСТЕ с автопроверкой — когда ответ
                  показан целиком, включая сопоставление и порядок */}
              {checked && q.answer_note && (isBook
                ? <BookNote text={q.answer_note} className={noteClass(q.answer_note).trim()} />
                : <div className={`answer-note${noteClass(q.answer_note)}`}>{q.answer_note}</div>)}
            </div>
          )}
        </div>
        {!paper && <div className="team-answers" data-n={rows.length}>
          {/* Пока ответ не показан — видно только СКОЛЬКО команд ответило.
              Иначе зал читает чужие ответы и интрига пропадает. */}
          <div className="mono-tag">
            {revealed ? 'ОТВЕТЫ КОМАНД' : `ОТВЕТИЛИ: ${rows.length}`}
          </div>
          {rows.length === 0 && <div style={{ color: 'var(--dim)' }}>нет ответов</div>}
          {rows.map(a => {
            const team = teams.find(t => t.id === a.team_id) ?? allTeams.find(t => t.id === a.team_id)
            // приоритет: ручная оценка админа → автопроверка на лету
            // Пока показ ответа не закончился — вердикта нет НИ У КОГО.
            // Раньше готовая оценка из базы показывалась мгновенно, в обход
            // ожидания: при повторном прогоне раунда is_correct уже лежал в
            // строке с прошлого раза, и галочки загорались до ответа.
            const shown = checked
              ? (a.is_correct ?? autocheck(q.answer, a.answer_text))
              : null
            return (
              pack.theme === 'ny_book'
              ? <div key={a.id} className="team-answer bk-ta">
                  <BookTeamCard name={team?.name ?? '—'} ch={answerCardHeight(rows.length)} color={team?.color} icon={team?.icon} />
                  <span className="text">{revealed ? (a.answer_text || '—') : '• • •'}
                    {a.stake != null && a.stake !== 0 && <span style={{ color: 'var(--accent)', fontSize: '.7em' }}> · {a.stake}</span>}</span>
                  {/* статус — новогодний шар: верно (галочка), неверно (красный крестик), нет ответа/ещё не проверено (нейтральный) */}
                  <span className={`bk-ball is-${!a.answer_text?.trim() ? 'none' : shown === true ? 'ok' : shown === false ? 'no' : 'wait'}`} aria-hidden="true">
                    <i>{!a.answer_text?.trim() ? '' : shown === true ? '✓' : shown === false ? '✗' : ''}</i></span>
                </div>
              : <div key={a.id} className="team-answer" style={{
                borderLeft: `5px solid ${shown === true ? 'var(--ok)' : shown === false ? 'var(--danger)' : 'var(--dim)'}`,
              }}>
                <span className="name" style={{ color: team?.color }}>{team?.name ?? '—'}</span>
                <span className="text">{revealed ? (a.answer_text || '—') : '• • •'}
                  {a.stake != null && a.stake !== 0 &&
                    <span style={{ color: 'var(--accent)', fontSize: '.7em' }}> · {a.stake}</span>}</span>
                {shown != null &&
                  <span className="mark" style={{ color: shown ? 'var(--ok)' : 'var(--danger)' }}>
                    {shown ? '✓' : '✗'}</span>}
              </div>
            )
          })}
        </div>}
      </div>
      {actions}
    </div>
  )
}

/** Автопоказ ответа: как только таймер вышел — открываем ответ сам. */
function AutoReveal({ enabled, startedAt, seconds, from }: {
  enabled: boolean; startedAt: string | null; seconds: number
  /** Откуда авто-раскрытие: если ведущий за это время уже раскрыл/ушёл дальше — ничего не пишем (GAME-03). */
  from: NavFrom
}) {
  const fromRef = useRef(from)
  fromRef.current = from
  useEffect(() => {
    if (!enabled || !startedAt) return
    const ms = new Date(startedAt).getTime() + seconds * 1000 - serverNow()
    const f = fromRef.current
    const t = setTimeout(() => { void revealAnswer(f).catch(quietStale) }, Math.max(0, ms))
    return () => clearTimeout(t)
  }, [enabled, startedAt, seconds])
  return null
}

/** Автопролистывание: через N сек после конца таймера — следующий вопрос. */
function AutoAdvance({ round, gameState, isLast }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  isLast: boolean
}) {
  const sec = (round.settings as { autoAdvanceSec?: number }).autoAdvanceSec ?? 0
  useEffect(() => {
    // document.hidden убран: стоило окну на миг потерять фокус — и
    // автопролистывание не включалось до конца раунда.
    if (!sec || !gameState.timer_started_at || isLast) return
    const started = new Date(gameState.timer_started_at).getTime()
    const fireAt = started + (round.timer_seconds + sec) * 1000
    // если время уже вышло (вернулись на вопрос), листаем почти сразу,
    // а не молчим — раньше при ms <= 0 эффект просто выходил
    const ms = Math.max(500, fireAt - serverNow())
    // 9.78: таймер мог сработать на устаревшем снимке (ведущий уже ушёл
    // дальше с пульта) — листаем, только если игра всё ещё на ЭТОМ вопросе
    const from = navFrom(gameState)
    const t = setTimeout(() => { void gotoQuestion(gameState.question_index + 1, from).catch(quietStale) }, ms)
    return () => clearTimeout(t)
  }, [gameState.timer_started_at, gameState.question_index, sec])
  return null
}

// AfterRoundNav переехал в components/AfterRoundNav.tsx (8.62) — понадобился
// и RaceRound.tsx, а импортировать что-либо из HostScreen.tsx нельзя: утащит
// весь проектор в чужой чанк (см. CLAUDE.md, раздел про разрез бандла).

/** Табло с разбивкой по раундам (перенос идеи старого Scoreboard, новогодний визуал). */
function ScoreboardScreen({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id)
  const totals = computeTotals(pack, teams, answers)
  const perRound = computeRoundScores(pack, teams, answers)
  const scored = pack.rounds.filter(r => !r.off_scoreboard)
  const rows = rankTeams(teams, totals, answers, perRound)
  const ranked = rows.map(r => r.team)
  // раскрытие интригой: с последнего места, по одной строке каждые 2.2 сек
  const [revealed, setRevealed] = useState(0)
  useEffect(() => {
    setRevealed(0)
    if (ranked.length === 0) return
    const t = setInterval(() => setRevealed(p => (p >= ranked.length ? p : p + 1)), 2200)
    return () => clearInterval(t)
  }, [ranked.length, gameState.round_number])
  // Ступени tableSize() считают по ЧИСЛУ КОМАНД и калиброваны по ширине
  // (vw). На невысоких экранах (1366×768, 1600×900) при восьми командах и
  // восьми раундах нижняя строка всё равно уезжала под кнопку «Дальше»:
  // формула не знает про реальную высоту экрана. Досчитывает useFitText —
  // тот же приём, что и для текста вопроса: таблица лежит в подрезанной по
  // высоте обёртке (.sb-table-wrap, flex: 1 1 0 + overflow: hidden) и
  // довписывается в неё замером, а не только формулой.
  // Заголовок — «клапан» на случай, если даже минимальный кегль таблицы не
  // влезает (много команд на невысоком экране): подгон сперва жмёт саму
  // таблицу, а если и так не влезло — ужимает title, освобождая высоту
  // соседу по flex-колонке. Полный список команд важнее размера заголовка.
  const titleRef = useRef<HTMLHeadingElement>(null)
  const fitTable = useFitText<HTMLTableElement>(
    [ranked.length, scored.length], { shrinkBefore: titleRef },
  )
  // ── Э4 «Цифровая пересборка» (только classic): строки табло один раз
  // проезжают FLIP-анимацией со своего места В ПРЕДЫДУЩЕМ раунде на место
  // в ТЕКУЩЕМ. rankTeams/computeTotals/computeRoundScores НЕ трогаем —
  // предыдущий рейтинг считаем чистой функцией здесь же, вычитая из уже
  // готовых totals/perRound вклад ИМЕННО текущего раунда (gameState.
  // round_number — индекс в pack.rounds, как и везде в этом файле).
  const prevRanked = useMemo(() => {
    const prevTotals = new Map(teams.map(t => {
      const cur = totals.get(t.id) ?? 0
      const thisRoundScore = (perRound.get(t.id) ?? [])[gameState.round_number] ?? 0
      return [t.id, cur - thisRoundScore] as const
    }))
    const prevPerRound = new Map(teams.map(t =>
      [t.id, (perRound.get(t.id) ?? []).slice(0, gameState.round_number)] as const))
    return rankTeams(teams, prevTotals, answers, prevPerRound).map(r => r.team)
  }, [teams, totals, perRound, answers, gameState.round_number])
  const rowRefs = useRef(new Map<string, HTMLTableRowElement>())
  const flippedRound = useRef<number | null>(null)
  useLayoutEffect(() => {
    if (pack.theme !== 'classic' && pack.theme !== 'potter') return
    if (ranked.length === 0 || revealed < ranked.length) return
    if (flippedRound.current === gameState.round_number) return
    flippedRound.current = gameState.round_number
    // reduced-motion: считаем шаг сделанным (флаг выше уже выставлен), но
    // саму сдвижку не проигрываем вовсе — ни JS-transform, ни CSS. Кроме
    // случая, когда ведущий явно попросил эффекты кнопкой «✨» — тот же
    // `fx-force-motion` на <html>, что и в 32-cyber-motion.css, см.
    // ScreenFx.tsx (это личный экран ведущего, не чужая страница).
    const forced = typeof document !== 'undefined' &&
      document.documentElement.classList.contains('fx-force-motion')
    if (!forced && typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const prevIndex = new Map(prevRanked.map((t, i) => [t.id, i]))
    ranked.forEach((t, newIdx) => {
      const el = rowRefs.current.get(t.id)
      if (!el) return
      const oldIdx = prevIndex.get(t.id) ?? newIdx
      const delta = oldIdx - newIdx
      if (delta === 0) return
      const h = el.getBoundingClientRect().height
      el.style.transition = 'none'
      el.style.transform = `translateY(${delta * h}px)`
      el.classList.add('sb-flip')
      // форсируем рефлоу, чтобы браузер зафиксировал стартовую позицию
      // ДО того, как мы включим transition и уберём transform
      void el.offsetHeight
      requestAnimationFrame(() => {
        el.style.transition = ''
        el.style.transform = ''
      })
    })
    const t = setTimeout(() => {
      rowRefs.current.forEach(el => el.classList.remove('sb-flip'))
    }, 900)
    return () => clearTimeout(t)
  }, [revealed, ranked, prevRanked, pack.theme, gameState.round_number])
  // «Волшебный лес»: листья на ветви (этап 5). Те же строки/места/очки, тот же счётчик раскрытия (по строке в 2.2 с);
  // колонки — сыгранные раунды (и любые, где уже есть очки).
  if(pack.theme==='theatre')return <>
    <TheatreBoard rows={rows} scores={perRound} pack={pack} round={gameState.round_number} revealed={revealed}/>
    <div className="host-actions"><AfterRoundNav pack={pack} gameState={gameState} /></div>
  </>
  if (isForestTheme(pack.theme)) {
    const colIdx = scored.map(r => pack.rounds.indexOf(r))
    const n = playedCols(colIdx, gameState.round_number, rows.map(r => colIdx.map(i => (perRound.get(r.team.id) ?? [])[i] ?? 0)))
    const shown = colIdx.slice(0, n)
    const hasPrev = colIdx.some(i => i < gameState.round_number)
    const view: BoardView = {
      kind: 'regular', title: 'Табло', sub: `после раунда ${n} из ${scored.length}`, flip: false,
      cols: shown.map(i => displayRoundNumber(pack, i)),
      rows: boardRowsFrom(rows, perRound, shown, teamTone, hasPrev
        ? { order: prevRanked.map(t => t.id) } : undefined),
    }
    return (
      <>
        <ForestBoard view={view} reveal={revealed} flipKey={hasPrev ? String(gameState.round_number) : null} />
        <div className="host-actions">
          <AfterRoundNav pack={pack} gameState={gameState} />
        </div>
      </>
    )
  }
  // «Книга» (28.11.2026): пьедестал + список, без колонок раундов и без плитки-подложки; места/суммы/прирост — те же данные
  if (pack.theme === 'ny_book') {
    const scoredNow = !pack.rounds[gameState.round_number]?.off_scoreboard
    return <BookInterim rows={rows} revealed={revealed} total={r => totals.get(r.team.id) ?? 0}
      delta={r => scoredNow ? (perRound.get(r.team.id) ?? [])[gameState.round_number] ?? 0 : null}
      actions={<AfterRoundNav pack={pack} gameState={gameState} />} />
  }
  return (
    <div className="host-screen grid-bg sb-screen">
      <div className="mono-tag">ПОЛОЖЕНИЕ КОМАНД</div>
      {/* заголовок намеренно НЕ через Title: он был крупнее самой таблицы */}
      <h2 className="sb-title" ref={titleRef}>ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ</h2>
      {/* Кегль крупный, ступени по числу команд — это первый, грубый подгон
          под ширину. Обёртка ниже держит границы по высоте, а useFitText
          довписывает то, что ступени не учли. */}
      <div className="sb-table-wrap">
      <table ref={fitTable} className={`score-table${tableSize(ranked.length)}`}>
        <thead>
          <tr>
            <th></th><th>Команда</th>
            {scored.map((r, i) => <th key={r.id}>Р{i + 1}</th>)}
            <th>Σ</th>
          </tr>
        </thead>
        <tbody>
          {/* ВСЕ строки рендерятся ВСЕГДА (константная разметка) — иначе
              useFitText мерил бы таблицу из нуля строк на первом кадре и
              подгонял кегль по пустоте (баг 8.47). Раскрытие — только
              видимостью: строка «в игре», если её индекс попал в последние
              `revealed` мест снизу списка (последнее место открывается
              первым, лидер — последним). */}
          {ranked.map((t, idx) => {
            const row = rows.find(r => r.team.id === t.id)
            const place = row?.place ?? 1
            const isIn = idx >= ranked.length - revealed
            return (
            <tr key={t.id} ref={el => {
              if (el) rowRefs.current.set(t.id, el); else rowRefs.current.delete(t.id)
            }} className={`sb-row${isIn ? ' is-in' : ' is-veiled'}${place === 1 ? ' leader' : ''}`}>
              {/* при равных очках место общее: 1, 2, 2, 4. Медаль — та же
                  тематическая, что на экране награждения (components/
                  AwardMedal.tsx): цифра места уже нарисована на самом
                  элементе, --medal-size ужат под ячейку таблицы. Для мест
                  ниже третьего своей картинки нет — как и раньше, просто
                  номер места текстом. */}
              <td>{place <= 3
                ? <span className="sb-medal"><AwardMedal theme={pack.theme} place={place} /></span>
                : place}{row?.shared && <span className="sb-eq">=</span>}</td>
              <td style={{ color: t.color, fontFamily: 'var(--font-display)' }}>
                {pack.theme === 'ny_book' ? <BookTeamCard em ch={1.9} name={t.name} color={t.color} icon={t.icon} /> : <span className="sb-name">{t.name}</span>}</td>
              {/* perRound индексируется по ВСЕМ раундам, а колонок столько,
                  сколько зачётных: без пересчёта индекса разогрев (Р0) сдвигал
                  все баллы на колонку влево */}
              {scored.map(r => {
                const all = perRound.get(t.id) ?? []
                return <td key={r.id}>{all[pack.rounds.indexOf(r)] ?? 0}</td>
              })}
              <td className="total">{totals.get(t.id) ?? 0}</td>
            </tr>
          )})}
        </tbody>
      </table>
      </div>
      <div className="host-actions">
        <AfterRoundNav pack={pack} gameState={gameState} />
      </div>
    </div>
  )
}

/** Перерыв: гигантский таймер обратного отсчёта (по мотивам старого BreakScreen). */
function BreakScreen({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const minutes = (round.settings as { break_after_minutes?: number }).break_after_minutes ?? 10
  const [left, setLeft] = useState(minutes * 60)
  useEffect(() => {
    const started = gameState.timer_started_at ? new Date(gameState.timer_started_at).getTime() : serverNow()
    const tick = () => setLeft(Math.max(0, Math.round(minutes * 60 - (serverNow() - started) / 1000)))
    tick()
    const t = setInterval(tick, 500)
    return () => clearInterval(t)
  }, [gameState.timer_started_at, minutes])
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  // «Волшебный лес»: тот же отсчёт (timer_started_at), крупные часы на поляне
  if(pack.theme==='theatre')return <>
    <TheatreWait seconds={left} total={minutes*60}/>
    <div className="host-actions"><AfterRoundNav pack={pack} gameState={gameState} /></div>
  </>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestFin view={{ state: 'break', clock: mmss(left), sub: 'Антракт · скоро продолжим' }} step="break" />
      <div className="host-actions">
        <AfterRoundNav pack={pack} gameState={gameState} />
      </div>
    </>
  )
  return (
    <div className="host-screen grid-bg break-screen">
      {/* Р3: у Magic крупного «ПЕРЕРЫВ» достаточно — подпись-дублёр не
          рендерим вовсе (не прячем CSS-ом, просто не выводим). */}
      {pack.theme !== 'potter' && <div className="mono-tag accent">АНТРАКТ</div>}
      <Title theme={pack.theme} lines={['ПЕРЕРЫВ']} />
      <Deco theme={pack.theme} />
      {pack.theme === 'potter' &&
        <MagicCircleTimer left={left} seconds={minutes * 60} low={left <= 30} />}
      <div className="break-timer">{mm}:{ss}</div>
      <div className="host-actions">
        <AfterRoundNav pack={pack} gameState={gameState} />
      </div>
    </div>
  )
}

/** «Считаем баллы» — игра в баре.
 *
 *  Ведущий собрал бланки и сводит результаты; это несколько минут, за которые
 *  зал не должен смотреть в пустой экран. Отсчёт идёт вниз от пяти минут, но
 *  сам ничего не переключает: закончил считать раньше — жмёшь «К итогам»,
 *  затянулось — экран спокойно висит с нулями, а не выкидывает зал в финал
 *  посреди подсчёта. Уйти можно и отсюда, и из админки. */
function CountingScreen({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const MINUTES = 5
  const [left, setLeft] = useState(MINUTES * 60)
  useEffect(() => {
    const started = gameState.timer_started_at
      ? new Date(gameState.timer_started_at).getTime() : serverNow()
    const tick = () => setLeft(Math.max(0, Math.round(MINUTES * 60 - (serverNow() - started) / 1000)))
    tick()
    const t = setInterval(tick, 500)
    return () => clearInterval(t)
  }, [gameState.timer_started_at])

  // Музыка: своя для финала, иначе общая фоновая — тишина в баре читается
  // как «что-то сломалось».
  useEffect(() => {
    const src = pack.settings?.finale_music ?? pack.settings?.bg_music
    if (!src || document.hidden) return
    const a = createAudio(); a.src = mediaUrl(src)
    a.loop = true; a.volume = .55
    a.play().catch(() => {})
    return () => { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }, [pack.settings?.finale_music, pack.settings?.bg_music])
  // бутоны команд на поляне «Леса» (только для рисунка): в других темах лишний опрос не нужен
  const teams = useTeams(isForestTheme(pack.theme) ? gameState.game_id : null)

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  // «Волшебный лес»: «огоньки собираются к бутону» (этап 5, Финал · Ожидание) + тот же отсчёт
  if(pack.theme==='theatre')return <>
    <TheatreWait counting seconds={left} total={MINUTES*60}/>
    <div className="host-actions"><button onClick={() => void finishGame(gameState.pack_id, true)}>К итогам →</button></div>
  </>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestFin view={{ state: 'antic', hues: teams.map(t => hueOf(t.color)), title: 'Подводим итоги', sub: 'Скоро объявим победителей', clock: mmss(left) }} step={`antic-${teams.length > 0}`} />
      <div className="host-actions">
        <button onClick={() => void finishGame(gameState.pack_id, true)}>К итогам →</button>
      </div>
    </>
  )
  return (
    <div className="host-screen grid-bg break-screen counting-screen">
      <div className="mono-tag accent">ПОДВОДИМ ИТОГИ</div>
      <Title theme={pack.theme} lines={['СЧИТАЕМ', 'БАЛЛЫ']} />
      <Deco theme={pack.theme} />
      {pack.theme === 'potter' &&
        <MagicCircleTimer left={left} seconds={MINUTES * 60} low={left <= 30} />}
      <div className="break-timer">{mm}:{ss}</div>
      <div className="counting-sub">Скоро объявим победителей</div>
      {/* Экран подсчёта существует только в бумажном режиме — сценарий
          финала сразу «награждение», как и у аналогичной кнопки в админке. */}
      <div className="host-actions">
        <button onClick={() => void finishGame(gameState.pack_id, true)}>К итогам →</button>
      </div>
    </div>
  )
}

function Finale({ pack, gameId, gameState }: {
  pack: LoadedPack; gameId: string
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const teams = useTeams(gameId)
  const answers = useAnswers(gameId)
  const totals = computeTotals(pack, teams, answers)
  const roundScores = computeRoundScores(pack, teams, answers)
  const rows = rankTeams(teams, totals, answers, roundScores)

  // Шаг и сценарий живут в сессии: ведущий может вести финал с телефона,
  // стоя у сцены, — для награждения в баре это обязательно.
  const mode = finaleMode(gameState)
  const bar = mode === 'bar'
  const secret = mode === 'secret'
  const { game_id: finGameId, round_number: finRound } = gameState
  const epoch = finaleSettings(gameState)?.epoch ?? 0
  const step = gameState.question_index ?? 0

  // Кинематографическая вставка — один раз за игру, сразу по входу в фазу
  // finale (после того как последний ответ озвучен и ведущий продвинул
  // игру дальше), ДО ретроспективы по раундам и показа победителя. Флаг
  // живёт в состоянии компонента, не в БД: Finale не размонтируется между
  // шагами финала, ref/state этого достаточно. Без галочки в редакторе
  // (settings.show_final_cinematic) сразу считается «уже показана» —
  // поведение пакетов без нужной настройки не меняется, как и у интро.
  const [cinematicDone, setCinematicDone] = useState(!pack.settings?.show_final_cinematic)

  // Музыка финала: раньше играла только на бумажном экране «считаем баллы»
  // перед этим экраном, а сам финал (табло/награждение) шёл в тишине —
  // в онлайн-режиме и на «шоу»-сценарии подсчёта нет вовсе, титры молчали.
  // Ждёт cinematicDone: у заставки своя музыка (intro.mp3), поверх неё
  // фоновый трек финала звучал бы вторым слоем.
  useEffect(() => {
    const src = pack.settings?.finale_music ?? pack.settings?.bg_music
    if (!src || document.hidden || !cinematicDone) return
    const a = createAudio(); a.src = mediaUrl(src)
    a.loop = true; a.volume = .55
    a.play().catch(() => {})
    return () => { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }, [pack.settings?.finale_music, pack.settings?.bg_music, cinematicDone])

  // та же обёртка + подгон, что у промежуточного табло: ступени tableSize()
  // калиброваны по ширине и не знают про реальную высоту невысоких экранов.
  // titleRef — тот же «клапан», что и там: не влезло даже на минимальном
  // кегле таблицы — подгон ужимает заголовок «РЕЗУЛЬТАТЫ» над ней.
  // minScale ниже общего дефолта (0.45): для таблицы итогов полнота списка
  // команд важнее размера шрифта (см. комментарий у MIN_SCALE в
  // useFitText.ts — опция для этого и заводилась, но ни один вызов её не
  // передавал, и на телевизоре с реально уменьшенной высотой экрана
  // последняя команда обрезалась вместо того, чтобы просто стать мельче).
  const finTitleRef = useRef<HTMLHeadingElement>(null)
  const fitFinTable = useFitText<HTMLTableElement>(
    [rows.length], { shrinkBefore: finTitleRef, minScale: 0.3 },
  )

  // раунды, идущие в зачёт, и победитель каждого из них
  const scored = pack.rounds.map((r, i) => ({ r, i })).filter(x => !x.r.off_scoreboard)
  const roundWinners = scored.map(({ r, i }) => {
    let best: (typeof teams)[number] | null = null, bestVal = -Infinity
    for (const t of teams) {
      const v = roundScores.get(t.id)?.[i] ?? 0
      if (v > bestVal) { bestVal = v; best = t }
    }
    return { round: r, idx: i, team: best, score: bestVal }
  })

  // ── СЦЕНАРИЙ «ШОУ»: нарезка раундов по 3 сек → победитель (10 сек) → таблица
  const SLIDE = 3_000, WINNER = 10_000
  const winnerStep = roundWinners.length
  const nextLegacy = () => void finaleGoto(finaleFrom(gameState), step + 1).catch(quietStale)
  useEffect(() => {
    // не тикает, пока играет кинематографическая вставка — иначе шаги
    // ретро успевают проскочить за спиной у зрителя
    if (!legacyShowTickAllowed({ bookFin: secret, bar, step, winnerStep, cinematicDone })) return
    const ms = step === winnerStep ? WINNER : SLIDE
    const from = { game_id: finGameId, round_number: finRound, phase: 'finale', question_index: step, finaleEpoch: epoch }
    let cancelled = false
    const t = setTimeout(() => void finaleGotoRetry(from, step + 1, () => cancelled).catch(quietStale), ms)
    return () => { cancelled = true; clearTimeout(t) }
  }, [secret, bar, step, winnerStep, cinematicDone, finGameId, finRound, epoch])

  // Полная таблица раскрывается от последнего места к первому, с
  // ускорением — та же интрига, что у промежуточного табло, только резче
  // (зал уже смотрит на финал, ждать нечего). deps НЕ включают rows
  // целиком: массив пересоздаётся на каждый REST-поллинг, эффект
  // перезапускался бы на каждый тик, а не только при реальной смене шага.
  const [revealedFin, setRevealedFin] = useState(0)
  useEffect(() => {
    setRevealedFin(0)
    if (secret || rows.length === 0) return
    let cancelled = false
    let n = 0
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      if (cancelled) return
      n += 1
      setRevealedFin(n)
      if (n >= rows.length) return
      timer = setTimeout(tick, Math.max(320, 900 - 90 * n))
    }
    timer = setTimeout(tick, Math.max(320, 900 - 90 * n))
    return () => { cancelled = true; clearTimeout(timer) }
  }, [rows.length, step, bar, secret])

  // «Книга»: финал с раскрытием закрытых раундов (10.84, HANDOFF §3gm). План — чистая функция от подсчёта (суммы не пересчитываем);
  // проигрыш шага перезапускается только при ИЗМЕНЕНИИ данных (отпечаток), а не на каждый опрос базы. Хуки — до ранних return.
  const planRaw = secret ? finalePlanFromGame(pack, teams, answers) : null
  const planSig = planRaw ? finalePlanSignature(planRaw) : ''
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const finPlan = useMemo(() => planRaw, [planSig])
  const finStep = finPlan ? clampStep(finPlan, step) : 0
  const finAuto = !!finaleSettings(gameState)?.auto
  const gap = finaleSettings(gameState)?.gapSec ?? 15
  const finHint = useHint()
  const [finDone, setFinDone] = useState<{ step: number; sig: string; at: number } | null>(null)
  const onFinDone = useCallback((s: number) => setFinDone({ step: s, sig: planSig, at: serverNow() }), [planSig])
  // смена шага или данных плана — «отыграл» больше не считается: возврат «← Назад» на сыгранный шаг не должен тут же сработать автопереходом (ревью 10.84)
  useEffect(() => { setFinDone(null) }, [finStep, planSig])
  useEffect(() => {
    // следующий шаг сам: гонка → завеса всегда, остальное — если включён флаг (15 с после конца шага, по часам БАЗЫ); тап ведущего перебивает
    if (!finPlan || !finDone || finDone.step !== finStep || finDone.sig !== planSig || !cinematicDone) return
    const pol = autoPolicy(finPlan, finStep, finAuto)
    if (pol.kind !== 'auto') return
    const delay = finPlan.steps[finStep]?.kind === 'race' && finPlan.steps[finStep+1]?.kind === 'veil' ? pol.delayMs : gap*1000
    const since = Math.max(finDone.at, serverNow())
    let timer: ReturnType<typeof setTimeout>, dead = false
    const tick = () => {
      const left = autoRemainingMs(since, delay, serverNow())
      if (left > 0) { timer = setTimeout(tick, Math.min(left, 1000)); return }
      void finaleGotoRetry({ game_id: finGameId, round_number: finRound, question_index: step, phase: 'finale', finaleEpoch: epoch }, finStep + 1, () => dead).catch(quietStale)
    }
    timer = setTimeout(tick, Math.min(delay, 1000))
    return () => { dead = true; clearTimeout(timer) }
  }, [finPlan, planSig, finDone, finStep, step, finAuto, gap, cinematicDone, finGameId, finRound, epoch])
  const finArmed = useRef(0)   // второй тап «дальше» за 6 с во время гонки пропускает её

  // Все хуки выше уже отработали — гейт можно ставить здесь: и сценарий
  // «бар» (медали 3→2→1→таблица), и сценарий «шоу» (ретро по раундам →
  // победитель → таблица) начинаются ПОСЛЕ этой строки.
  const forest = isForestTheme(pack.theme)
  if (!cinematicDone) return pack.theme === 'theatre'
    ? <TheatreFinaleIntro onDone={() => setCinematicDone(true)} />
    : forest ? <ForestFinaleIntro hues={teams.map(t => hueOf(t.color))} onDone={() => setCinematicDone(true)} />
    : <FinalCinematic onDone={() => setCinematicDone(true)} />

  // ── «Книга»: раскрытие закрытых раундов вместо «бара/шоу» (план — lib/finalePlan.ts, кожа — ny/book/BookFinale.tsx) ──
  if (finPlan) {
    const from = finaleFrom(gameState)   // сырой question_index, не подрезанный finStep (ревью 10.88)
    const last = finPlan.steps.length - 1
    const nextLabel = nextStepLabel(finPlan, finStep)
    const racing = raceRunning(finPlan, finStep, finDone?.step === finStep && finDone.sig === planSig)
    const buttons = (
      <>
        {finStep < last && <button className="ghost" onClick={() => {
          if (confirm('Пропустить анимацию и сразу показать итоговую таблицу?')) void finaleGoto({ ...from, question_index: undefined }, last).catch(quietStale)
        }}>⏭ Закончить сразу</button>}
        {nextLabel && <button onClick={() => {
          if (racing && Date.now() - finArmed.current > 6000) {
            finArmed.current = Date.now()
            finHint.show('Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.'); return
          }
          void finaleGoto(from, finStep + 1).catch(quietStale)
        }}>{nextLabel}</button>}
        {finStep >= last && <button onClick={() => { if (confirm('Начать новую игру?')) void resetGame() }}>⟲ Новая игра</button>}
        <Hint text={finHint.text} />
      </>
    )
    if (pack.theme !== 'ny_book') return <SecretBoard pack={pack} plan={finPlan} step={finStep} onDone={onFinDone}
      teams={teams} actions={buttons} />
    return <BookFinale plan={finPlan} step={finStep} onDone={onFinDone} actions={buttons}
      teams={teams.map(t => ({ id: t.id, name: t.name, color: t.color, icon: t.icon }))} />
  }

  if (pack.theme === 'theatre') {
    const end = bar ? new Set(rows.filter(r => r.place <= 3).map(r => r.place)).size : winnerStep + 1
    return <>
      <TheatreFinale pack={pack} rows={rows} scores={roundScores} bar={bar} step={step} revealed={revealedFin} winners={roundWinners}/>
      <div className="host-actions">{step < end
        ? <button onClick={nextLegacy}>Дальше →</button>
        : <button onClick={() => { if (confirm('Начать новую игру?')) void resetGame() }}>⟲ Новая игра</button>}</div>
    </>
  }
  // ── «Волшебный лес»: те же шаги, места, очки и таймеры, рисунок этапа 5 (forest/stage5/Finale.tsx) ──
  if (forest) {
    const newGame = (
      <div className="host-actions">
        <button onClick={() => { if (confirm('Начать новую игру?')) void resetGame() }}>⟲ Новая игра</button>
      </div>
    )
    const colIdx = scored.map(x => x.i)
    const table: BoardView = {
      kind: 'final', title: 'Итоги игры', sub: 'разбивка по раундам', flip: false,
      cols: colIdx.map(i => displayRoundNumber(pack, i)), rows: boardRowsFrom(rows, roundScores, colIdx, teamTone),
    }
    const tableScreen = <><ForestBoard view={table} reveal={revealedFin} flipKey={null} />{newGame}</>
    const next = nextLegacy
    if (bar) {
      const places = [...new Set(rows.map(r => r.place))].filter(p => p <= 3).sort((a, b) => b - a)
      if (step >= places.length) return tableScreen
      const shown = new Set(places.slice(0, step + 1))
      const slots = podiumSlots(rows, teamTone, hueOf).filter(s => shown.has(s.place))
      return <ForestFin view={{ state: 'medals', slots }} step={`medals-${step}`} only={places[step] - 1} onClick={next} />
    }
    if (step < winnerStep) {
      const cards = roundWinners.map(w => ({
        n: displayRoundNumber(pack, w.idx), name: w.round.title_lines.join(' ').replace(/\s+/g, ' ').trim(),
        team: w.team ? { name: w.team.name, color: teamTone(w.team.color) } : null, pts: w.team ? w.score : 0,
      }))
      return <ForestFin view={{ state: 'retro', cards, shown: step + 1 }} step={`retro-${step}`} only={step} onClick={next} />
    }
    if (step === winnerStep) {
      const champs = rows.filter(r => r.place === 1)
      return <ForestFin view={{ state: 'winner', names: champs.map(r => ({ name: r.team.name, color: teamTone(r.team.color) })), sum: champs[0]?.total ?? 0, hues: teams.map(t => hueOf(t.color)) }}
        step="winner" onClick={next} />
    }
    return tableScreen
  }

  const colors = ['#ffd700', '#ff2fa0', '#00e5ff', '#b6ff3c', '#ff8c42']
  const fireworks = (
    <>
      {Array.from({ length: 5 }, (_, bi) => (
        <div key={bi} className="fw-burst" style={{
          left: `${12 + bi * 19}%`, top: `${18 + (bi % 3) * 14}%`,
        }}>
          <span className="fw-flash" style={{
            background: `radial-gradient(circle, ${colors[bi % colors.length]}55, transparent 70%)`,
            ['--dur' as string]: `${2.2 + bi * 0.3}s`, ['--delay' as string]: `${bi * 0.45}s`,
          }} />
          {Array.from({ length: 10 }, (_, si) => (
            <span key={si} className="fw-spark" style={{
              background: colors[(bi + si) % colors.length],
              ['--a' as string]: `${si * 36}deg`,
              ['--dur' as string]: `${2.2 + bi * 0.3}s`, ['--delay' as string]: `${bi * 0.45}s`,
            }} />
          ))}
        </div>
      ))}
    </>
  )

  // «Книга» (прототип этапа 2): заголовок «Глава последняя. Наши победители», названия раундов в шапке, три варианта
  // оформления (?bkfin=1|2|3 — только для согласования). Ранжирование не меняется.
  const book = pack.theme === 'ny_book'
  const finCls = book ? ` bk-fin bk-fin-v${bookFinaleVariant()}` : ''
  const finTitle = book ? [...BOOK_FINALE_TITLE] : ['РЕЗУЛЬТАТЫ']
  const fullTable = (
    <div className="fin-breakdown">
      <div className="mono-tag">РАЗБИВКА ПО РАУНДАМ</div>
      <div className="fin-table-wrap">
      <table ref={fitFinTable} className={`fin-table${tableSize(rows.length)}`} style={{ '--half': Math.ceil(rows.length / 2) } as CSSProperties}>
        {/* ДВЕ пустые колонки: место и название команды. Была одна —
            заголовки раундов съезжали влево на целый столбец. */}
        <thead><tr><th /><th>Команда</th>{pack.rounds.map((r, i) => !r.off_scoreboard &&
          <th key={r.id}>Р{displayRoundNumber(pack, i)}{book &&
            <small className="fin-rname">{r.title_lines.join(' ').replace(/\s+/g, ' ').trim()}</small>}</th>)}<th>{book ? 'Итого' : 'Σ'}</th></tr></thead>
        <tbody>
          {/* Строки — ВСЕ и ВСЕГДА (та же причина, что у табло): подгон
              кегля меряет постоянную разметку, не растущую по одной
              строке. Раскрытие — от последнего места к первому. */}
          {rows.map(({ team: t, place, shared }, idx) => {
            const isIn = idx >= rows.length - revealedFin
            return (
            <tr key={t.id} style={{ '--tc': t.color } as CSSProperties} className={`fin-row${place <= 3 ? ' top3' : ''}${
              place === 1 ? ' fin-first' : ''}${isIn ? ' is-in' : ' is-veiled'}`}>
              <td className="fin-pos">{place <= 3 && <FinMedal place={place as 1 | 2 | 3} />}{place}{shared && <span className="sb-eq">=</span>}</td>
              <td style={{ color: t.color }}>{pack.theme === 'ny_book' ? <BookTeamCard em ch={1.9} name={t.name} color={t.color} icon={t.icon} /> : <span className="sb-name">{t.name}</span>}</td>
              {pack.rounds.map((r, ri) => !r.off_scoreboard && (
                <td key={r.id}>{roundScores.get(t.id)?.[ri] ?? 0}</td>
              ))}
              <td><b>{totals.get(t.id) ?? 0}</b></td>
            </tr>
          )})}
        </tbody>
      </table>
      </div>
    </div>
  )

  // ── СЦЕНАРИЙ «БАР»: 3 место → 2 → 1 → таблица, каждый шаг по команде ведущего
  if (bar) {
    // Идём по МЕСТАМ (3 → 2 → 1), а не по позициям в списке: при ничьей
    // одно место могут занимать несколько команд, и все они выходят вместе.
    // Раньше список мест был жёстко [3,2,1] — с плотной нумерацией (см.
    // lib/ranking.ts) третьего места иногда просто НЕ существует (мало
    // команд или общая ничья), и шаг «3 место» показывал пустой прочерк,
    // а с точки зрения ведущего — «место пропущено». Берём места, которые
    // РЕАЛЬНО есть в rows, не больше трёх (медали и цвета есть только под
    // 1/2/3 место, см. AwardMedal).
    const places = [...new Set(rows.map(r => r.place))]
      .filter(p => p <= 3).sort((a, b) => b - a)
    if (step >= places.length) return (
      <div className={`host-screen grid-bg fin-screen${finCls}`}>
        {fireworks}
        <div className="mono-tag">ИТОГИ ИГРЫ</div>
        <Title ref={finTitleRef} theme={pack.theme} lines={finTitle} />
        {fullTable}
        <div className="host-actions">
          <button onClick={() => { if (confirm('Начать новую игру?')) void resetGame() }}>⟲ Новая игра</button>
        </div>
      </div>
    )
    const place = places[step]
    const winners = rows.filter(r => r.place === place)
    return (
      <div className="host-screen grid-bg fin-screen" onClick={nextLegacy}>
        {place === 1 && fireworks}
        <div className="mono-tag">НАГРАЖДЕНИЕ</div>
        <div className={`fin-award p${place}`}>
          <div className="fin-award-place">{place} МЕСТО</div>
          <div className="fin-award-medal"><AwardMedal theme={pack.theme} place={place} /></div>
          {winners.length > 0
            ? winners.map(r => (
                book
                  ? <div key={r.team.id} className="fin-award-name bk-aw">{r.team.icon && <TeamMark className="bk-aw-mark" icon={r.team.icon} color={r.team.color} />}{r.team.name}</div>
                  : <div key={r.team.id} className="fin-award-name"
                    style={{ color: r.team.color }}>{r.team.name}</div>
              ))
            : <div className="fin-award-name">—</div>}
        </div>
      </div>
    )
  }

  // ── СЦЕНАРИЙ «ШОУ» ──
  if (step < winnerStep) {
    const w = roundWinners[step]
    return (
      <div className="host-screen grid-bg fin-screen" onClick={nextLegacy}>
        <div className="mono-tag">ВСПОМИНАЕМ ИГРУ</div>
        <div className="fin-slide">
          <div className="fin-slide-round">
            Раунд {displayRoundNumber(pack, w.idx)} · {w.round.title_lines.join(' ')}
          </div>
          <div className="fin-slide-label">лучший результат</div>
          {book && w.team
            ? <div className="fin-slide-team bk-aw">{w.team.icon && <TeamMark className="bk-aw-mark" icon={w.team.icon} color={w.team.color} />}{w.team.name}</div>
            : <div className="fin-slide-team" style={{ color: w.team?.color }}>
              {w.team?.name ?? '—'}
            </div>}
        </div>
        {/* полоска времени: видно, сколько осталось до следующего слайда */}
        <div className="fin-progress" key={step}><i style={{ animationDuration: '3s' }} /></div>
        <div className="fin-dots">
          {roundWinners.map((_, i) => <span key={i} className={i === step ? 'on' : ''} />)}
        </div>
      </div>
    )
  }

  if (step === winnerStep) {
    // победителей может быть несколько — ничья на первом месте
    const champs = rows.filter(r => r.place === 1)
    return (
      <div className="host-screen grid-bg fin-screen" onClick={nextLegacy}>
        {fireworks}
        <div className="mono-tag">
          {champs.length > 1 ? 'ПОБЕДИТЕЛИ ИГРЫ' : 'ПОБЕДИТЕЛЬ ИГРЫ'}
        </div>
        <div className="fin-award p1">
          <div className="fin-award-medal"><AwardMedal theme={pack.theme} place={1} /></div>
          {champs.length > 0
            ? champs.map(r => (
                book
                  ? <div key={r.team.id} className="fin-award-name bk-aw">{r.team.icon && <TeamMark className="bk-aw-mark" icon={r.team.icon} color={r.team.color} />}{r.team.name}</div>
                  : <div key={r.team.id} className="fin-award-name"
                    style={{ color: r.team.color }}>{r.team.name}</div>
              ))
            : <div className="fin-award-name">—</div>}
          <div className="fin-award-score">{champs[0]?.total ?? 0}</div>
        </div>
        <div className="fin-progress" key="w"><i style={{ animationDuration: '10s' }} /></div>
      </div>
    )
  }

  return (
    <div className={`host-screen grid-bg fin-screen${finCls}`}>
      {fireworks}
      <div className="mono-tag">ИТОГИ ИГРЫ</div>
      <Title ref={book ? finTitleRef : undefined} theme={pack.theme} lines={finTitle} />
      {fullTable}
      <div className="host-actions">
        <button onClick={() => { if (confirm('Начать новую игру?')) void resetGame() }}>⟲ Новая игра</button>
      </div>
    </div>
  )
}


// Текущие места и очки приходят из того же плана, что в «Книге».
// До таблицы берём только значения текущего кадра, без итогового рейтинга.
function SecretBoard({ pack, teams, plan, step, onDone, actions }: {
  pack: LoadedPack; teams: ReturnType<typeof useTeams>; plan: FinalePlan; step: number
  onDone: (step: number) => void; actions: React.ReactNode
}) {
  const frame = useFinaleFrame(plan, step, onDone)
  const fit = useFitText<HTMLTableElement>([plan, frame], { minScale: .3 })
  const activeRound = Object.values(frame.rows).find(r => !r.drum && r.delta?.sub)?.delta?.sub
  const title = frame.label || (frame.flash
    ? (plan.finalOrder.filter(id => plan.place.get(id) === 1).length > 1 ? 'Победители игры' : 'Победитель игры')
    : activeRound ? `Тайный победитель · ${activeRound}` : 'Тайный победитель')
  // Та же точность, что у меток прироста, в том числе при сложении дробных баллов.
  const displayPoints = (value: number) => Math.round(value * 100) / 100
  const byId = new Map(teams.map(t => [t.id, t]))
  const ids = frame.table ? plan.finalOrder : [...plan.teamIds].sort((a,b) => frame.rows[a].slot - frame.rows[b].slot)
  const data = ids.flatMap(id => {
    const team = byId.get(id)
    if (!team) return []
    const row = frame.rows[id]
    const place = frame.table ? plan.place.get(id) : row.rank
    const total = frame.table ? plan.total.get(id) : row.score
    return [{ team, place: place ?? 0, total: displayPoints(total ?? 0), shared: frame.table && ids.some(other => other !== id && plan.place.get(other) === place), delta: row.drum ? '…' : row.delta?.text ?? '', hidden: total == null }]
  })
  const scores = new Map((frame.table ? plan.table.rows : []).map(r => [r.id, plan.scoredIdx.reduce<number[]>((out,idx,j) => {
    out[idx] = displayPoints(r.parts[j])
    return out
  }, [])]))
  const buttons = <div className="host-actions">{actions}</div>
  if (pack.theme === 'theatre') {
    if (frame.table) return <><TheatreBoard rows={data} scores={scores} pack={pack} revealed={data.length}/>{buttons}</>
    return <><Stage title="Финал игры" label={title}>
      <section className="th-fin-scene th-fin-board">
        <table ref={fit} className="th-fin-table" style={{ '--th-fin-rows': Math.max(5, data.length) } as CSSProperties}>
          <thead><tr><th className="th-fin-place">Место</th><th className="th-fin-name">Команда</th><th>Баллы</th><th>Итого</th></tr></thead>
          <tbody>{data.map(r => <tr key={r.team.id} className="th-fin-line" data-place={r.place}>
            <td className="th-fin-place">{r.place || '·'}</td><td className="th-fin-name">{r.team.name}</td>
            <td>{r.delta}</td><td>{r.hidden ? '?' : r.total}</td>
          </tr>)}</tbody>
        </table>
      </section>
    </Stage>{buttons}</>
  }
  if (isForestTheme(pack.theme)) {
    const cols = frame.table ? plan.scoredIdx : []
    const rows = boardRowsFrom(data, scores, cols, teamTone)
    return <><ForestBoard reveal={rows.length} flipKey={null} view={{
      kind:'final', title:'Финал игры', sub:title, flip:false,
      cols:cols.map(i => displayRoundNumber(pack,i)),
      rows:rows.map((r,i) => ({...r, secret: frame.table ? undefined : { hidden:data[i].hidden, delta:data[i].delta } })),
    }}/>{buttons}</>
  }
  return <div className="host-screen grid-bg fin-screen">
    <div className="mono-tag">{title}</div>
    <div className="fin-breakdown"><div className="fin-table-wrap">
      <table ref={fit} className={`fin-table${tableSize(data.length)}`} style={{ '--half':Math.ceil(data.length/2) } as CSSProperties}>
        <thead><tr><th/><th>Команда</th>
          {frame.table ? plan.table.cols.map(c => <th key={c.idx}>Р{c.num}</th>) : <th>Баллы</th>}<th>Σ</th>
        </tr></thead>
        <tbody>{data.map(r => <tr key={r.team.id} className={`fin-row is-in${r.place===1?' fin-first':''}`} style={{'--tc':r.team.color} as CSSProperties}>
          <td className="fin-pos">{r.place || '·'}</td><td className="sb-name">{r.team.name}</td>
          {frame.table ? plan.scoredIdx.map(i => <td key={i}>{scores.get(r.team.id)?.[i]}</td>) : <td>{r.delta}</td>}
          <td><b>{r.hidden ? '?' : r.total}</b></td>
        </tr>)}</tbody>
      </table>
    </div></div>{buttons}
  </div>
}
