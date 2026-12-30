import { useCallback, useLayoutEffect, useRef } from 'react'
import { AudioGate } from '../../components/AudioGate'
import { QuestionVideo } from '../../components/screens/QuestionPlayback'
import { mediaUrl } from '../../lib/media'
import { isQuestionVideo } from '../../lib/packMediaKind'
import type { LoadedRound } from '../../lib/roundMeta'
import { serverNow } from '../../lib/serverClock'
import { survivor, wagerCountdown, wagerSeconds, type Wager } from '../../lib/wager'
import { change } from '../../lib/wagerActions'
import { Prompt } from '../../theatre/Question'
import type { GameState, Question } from '../../types/quiz'
import { QuestionAudio } from '../host/QuestionAudio'

type Live = { gs: GameState; w: Wager }

export function WagerPrompt({ round, q, live, shown = false }: {
  round: LoadedRound; q: Question; live?: Live; shown?: boolean
}) {
  const w = live?.w
  const playing = w?.phase === 'answer' && !w.extra
  const reading = w?.phase === 'read'
  const seconds = w?.answerSec ?? wagerSeconds(round.settings)
  const startedAt = playing ? new Date(w.deadline - seconds * 1000).toISOString() : null

  // Keep the voice mounted during polling and retries. A stale board cannot start another question.
  const current = useRef<(Live & { settings: LoadedRound['settings'] }) | undefined>(undefined)
  const busy = useRef(false)
  useLayoutEffect(() => {
    current.current = live && { ...live, settings: round.settings }
    return () => { current.current = undefined }
  }, [live, round.settings])
  const start = useCallback(async () => {
    const turn = current.current
    if (busy.current || !turn || turn.gs.paused_at || turn.w.phase !== 'read' || survivor(turn.w) !== q.id) return
    busy.current = true
    try {
      await change(turn.gs, wagerCountdown(turn.w, turn.settings, serverNow()))
    } finally {
      busy.current = false
    }
  }, [q.id])

  const src = q.media.question?.find(isQuestionVideo)
  const movie = src && !shown && (!live || reading || playing) ? (
    <QuestionVideo src={mediaUrl(src)} hidden={!!q.media.hidden} waitFor go={playing}
      startedAt={startedAt} seconds={seconds} revealed={false} />
  ) : null
  return <>
    <Prompt q={q} shown={shown} video={!q.media.hidden && movie} />
    {q.media.hidden && movie}
    {live && (reading || playing) && <>
      <AudioGate />
      {/* Переход на общий отсчёт снимает голос даже при старте со второго экрана.
          Вопросный звук подхватывается от отметки сервера вместе с видео. */}
      <QuestionAudio key={reading ? 'read' : 'answer'} q={q} round={round} questionIndex={round.questions.indexOf(q)}
        gameId={live.gs.game_id} roundNumber={live.gs.round_number}
        timerRunning={playing} seconds={seconds} startedAt={startedAt} onCountdown={start} />
    </>}
  </>
}
