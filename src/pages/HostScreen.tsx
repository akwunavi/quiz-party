import { GamePause } from './GamePause'
import { reviewRound } from '../lib/wager'
import { Finale } from './host/Finale'
import { ShowAnswers } from './host/ShowAnswers'
import { AnswerTime, RecapSlides } from './host/RoundClosing'
export { stopAllAudio as stopAllMedia } from '../lib/audioSource'
import { needsProjectorGraphics, prepareGraphics } from '../lib/projectorGraphics'
import { useActivePack } from '../hooks/useActivePack'
import { useProjectorWakeLock } from '../hooks/useProjectorWakeLock'
import { useRemoteAudio } from './RemoteAudio'
import { RoomPicker } from './RoomPicker'
import { InfoScreen } from './host/InfoScreen'
import { infoNavigation } from '../lib/infoNavigation'
import { installAudioKeepAlive } from '../lib/audioKeepAlive'
import { useGameState } from '../hooks/useGameState'
import { ThemeLayer } from '../components/ThemeLayer'
import { isNyTheme, isPlainQuestion } from '../ny/density'
import { isForestTheme } from '../forest/config'
import { LinkBadge } from '../components/LinkBadge'
import { ScreenFx } from '../components/ScreenFx'
import { SnowCurtain } from '../components/NewYearScene'
import { ScoreboardScreen } from './host/ScoreboardScreen'
import { BreakScreen, CountingScreen } from './host/Intermission'
import { IntroScreen } from '../components/IntroScreen'
import { useEffect } from 'react'
import { introDone } from '../lib/hostNavigation'
import { quietStale } from '../lib/navGuard'
import type { LoadedPack } from '../lib/roundMeta'
import { ForestTransitions } from '../forest/stage5/game5'
import { ProjectorLobby } from './host/ProjectorLobby'
import { useProjectorLobby } from './host/useProjectorLobby'
import { useProjectorMedia } from './host/useProjectorMedia'
import { ProjectorRoundIntro } from './host/ProjectorRoundIntro'
import { QuestionPhase, UnavailablePhase } from './host/QuestionPhase'

// ═══ Экран хоста (проектор) ═══
// Правила экрана: без скроллов; все кнопки — справа внизу; имя пакета — мелко
// в правом нижнем углу; крупные заголовки с темовым декором; вопрос появляется
// «ветром» по словам; текст+1-2 картинки — сплит-раскладка; аудио/видео автоплей.

export function HostScreen() {
  const { gameState, loading: gsLoading, roomId } = useGameState()
  const pack = useActivePack(gameState, 'host')
  const warm = needsProjectorGraphics(pack?.theme, pack?.settings?.show_intro, pack?.settings?.show_final_cinematic)
  useEffect(() => {
    if (warm) void prepareGraphics()
  }, [warm, pack?.id])
  const wakeNotice = useProjectorWakeLock(roomId, gameState)
  useRemoteAudio(gameState?.paused_at ? null : gameState)
  // 9.76: колонки/ТВ не засыпают в паузах — иначе съедается начало озвучки
  // и секундный отрывок мелодии (lib/audioKeepAlive.ts). Поток не
  // останавливаем при размонтировании: проектор живёт весь вечер.
  useEffect(() => installAudioKeepAlive(), [])
  if (!gsLoading && !roomId) return <RoomPicker route="/" />
  if (gameState?.paused_at) return <GamePause />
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
      {wakeNotice}
    </ThemeLayer>
  )
}

function HostInner({ gameState, pack }: {
  gameState: ReturnType<typeof useGameState>['gameState']
  pack: LoadedPack | null
}) {
  // Состояние выбора пакета, опрос команд и прогрев медиа переживают
  // смену фаз. Количество хуков не зависит от готовности сессии.
  const lobby = useProjectorLobby(gameState)
  useProjectorMedia(pack, gameState)

  if (!gameState) return <div className="host-screen grid-bg">Загрузка…</div>
  if (gameState.phase === 'lobby' || !gameState.pack_id || !pack) {
    return <ProjectorLobby pack={pack} gameState={gameState} lobby={lobby} />
  }

  // ── Интро (заставка перед первым раундом, если включена в пакете) ──
  if (gameState.phase === 'intro') {
    return <IntroScreen theatre={pack.theme === 'theatre'} onDone={() => {
      void introDone(pack, gameState).catch(quietStale)
    }} />
  }

  const sourceRound = pack.rounds[gameState.round_number]
  const round = sourceRound && reviewRound(gameState, sourceRound)
  if (!round) return <div className="host-screen grid-bg">Раунд не найден — проверь пакет</div>
  const q = round.questions[gameState.question_index]

  if (gameState.phase === 'round_intro') {
    return <ProjectorRoundIntro pack={pack} round={round} gameState={gameState} />
  }
  if (gameState.phase === 'question') {
    return <QuestionPhase pack={pack} round={round} gameState={gameState} teams={lobby.teams} />
  }

  if (gameState.phase === 'info') {
    const navigation = infoNavigation(pack, gameState)
    if (navigation.slide) return <InfoScreen pack={pack} navigation={navigation} />
  }

  if (gameState.phase === 'recap') {
    return <RecapSlides key={JSON.stringify([gameState.game_id, gameState.round_number])} pack={pack} round={round} gameState={gameState} />
  }

  if (gameState.phase === 'answer_time') {
    return <AnswerTime pack={pack} round={round} gameState={gameState} />
  }

  if (gameState.phase === 'show_answers' && q) {
    return <ShowAnswers key={JSON.stringify([gameState.game_id, gameState.round_number])} pack={pack} round={round} q={q} gameState={gameState} />
  }

  if (gameState.phase === 'scoreboard') {
    return <ScoreboardScreen key={JSON.stringify([gameState.game_id, gameState.round_number])} pack={pack} gameState={gameState} />
  }

  if (gameState.phase === 'break') {
    return <BreakScreen pack={pack} round={round} gameState={gameState} />
  }

  if (gameState.phase === 'counting') {
    return <CountingScreen pack={pack} gameState={gameState} />
  }

  if (gameState.phase === 'finale') {
    return <Finale key={gameState.game_id} pack={pack} gameState={gameState} />
  }

  return <UnavailablePhase gameState={gameState} />
}
