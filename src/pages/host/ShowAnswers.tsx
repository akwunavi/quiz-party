import { backFromReview } from '../../lib/hostNavigation'
import type { GameState, Question } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import { HostActions } from '../../components/screens/ProjectorControls'
import { screenFrom, quietStale } from '../../lib/navGuard'
import { mediaUrl } from '../../lib/media'
import { isQuestionAudio } from '../../lib/packMediaKind'
import { useEffect, useMemo, useRef, useState } from 'react'
import { revealAnswer, gotoAnswers } from '../../lib/gameActions'
import { REVEAL_LIVE_INIT, revealLiveStep } from '../../ny/book/motion'
import { AfterRoundNav } from '../../components/AfterRoundNav'
import { autocheck } from '../../lib/autocheck'
import { isLocalMode } from '../../lib/transport/mode'
import { supabase } from '../../lib/supabase'
import { room } from '../../lib/transport'
import { useTeams } from '../../hooks/useTeams'
import { useAnswers } from '../../hooks/useAnswers'
import { AnswerAudio } from '../../components/screens/QuestionScreen'
import { ReviewFrame, revealDoneMs } from './ReviewFrame'

/** Показ ответов раунда: вопрос остаётся, ответ появляется под ним,
 *  справа — ответы команд крупно (перенос старого ShowAnswers). */
export function ShowAnswers({ pack, round, q, gameState }: {
  pack: LoadedPack
  round: LoadedRound
  q: Question
  gameState: GameState
}) {
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const revealed = gameState.reveal
  const teams = useTeams(gameState.game_id)
  const [allTeams, setAllTeams] = useState<{ id: string; name: string; color: string; icon?: string | null }[]>([])
  useEffect(() => {
    if (isLocalMode()) return // useTeams уже получает все команды локальной игры
    void supabase.from('teams').select('id,name,color,icon').then(({ data }) => setAllTeams(data ?? []))
  }, [])
  const rows = useMemo(() => answers.filter(a => a.question_ref === `q-${q.id}`), [answers, q.id])
  const total = round.questions.length
  const step = gameState.question_index
  // «Книга» (прототип этапа 2): анимация раскрытия — только если этот экран видел вопрос нераскрытым, а потом раскрытым
  // (ny/book/motion.ts). Перезагрузка на раскрытом ответе и опрос раз в 2 с её не запускают. Хук — до ранних return
  // (React #310). Класс bk-live правил в других темах не имеет.
  const revealLiveRef = useRef(REVEAL_LIVE_INIT)
  revealLiveRef.current = revealLiveStep(revealLiveRef.current, `${gameState.game_id}:${gameState.round_number}:${step}`, revealed)
  const revealLive = revealLiveRef.current.live

  // Запоздалое раскрытие старого вопроса отсекает navGuard.
  const { phase, game_id, round_number, pack_id, pause_ms } = gameState
  useEffect(() => {
    if (revealed) return
    const from = { game_id, pack_id, pause_ms, phase, round_number, question_index: step, reveal: false }
    const t = setTimeout(() => { void revealAnswer(from).catch(quietStale) }, 3000)
    return () => clearTimeout(t)
  }, [revealed, step, game_id, pack_id, pause_ms, phase, round_number])

  // Сброс в эффекте сам по себе опаздывает на один рендер. До окончания
  // показа именно этого вопроса запрещены и галочки, и запись is_correct.
  const turn = JSON.stringify([step, q.id])
  const [readyFor, setReadyFor] = useState<string | null>(null)
  const checked = revealed && readyFor === turn
  const revealMs = revealDoneMs(q)
  useEffect(() => {
    setReadyFor(null)
    if (!revealed) return
    const t = setTimeout(() => setReadyFor(turn), revealMs + 600)
    return () => clearTimeout(t)
  }, [revealed, turn, revealMs])

  // Опрос может возвращать новые объекты для уже отправленных ответов.
  const submitted = useRef(new Map<string, string>())
  useEffect(() => {
    if (!checked) {
      submitted.current.clear()
      return
    }
    if (document.hidden) return
    rows.forEach(a => {
      if (a.is_correct != null || submitted.current.get(a.id) === a.answer_text) return
      const ok = autocheck(q.answer, a.answer_text)
      if (ok === null) return
      submitted.current.set(a.id, a.answer_text)
      void room.patchAnswer(a.id, { is_correct: ok }, { onlyUngraded: true }).catch(() => {
        submitted.current.delete(a.id)
      })
    })
  }, [checked, q.answer, rows])

  // Звук, приложенный к ОТВЕТУ. Раньше из медиа ответа брались только
  // картинки, а mp3 молча выбрасывался — вставленный трек не играл вообще.
  const track = q.media.answer?.find(isQuestionAudio)
  const audio = revealed && track ? <AnswerAudio key={q.id} src={mediaUrl(track)} /> : null

  const back = backFromReview(round, gameState)
  const actions = (
      <HostActions>
        {back && <button className="ghost" onClick={() => void back.run().catch(quietStale)}>← Назад</button>}
        {!revealed
          ? <button onClick={() => void revealAnswer(screenFrom(gameState)).catch(quietStale)}>Показать ответ →</button>
          : step < total - 1
            ? <button onClick={() => void gotoAnswers(step + 1, false, screenFrom(gameState)).catch(quietStale)}>Следующий вопрос →</button>
            : <AfterRoundNav pack={pack} gameState={gameState} />}
      </HostActions>
  )
  return <ReviewFrame pack={pack} round={round} q={q} step={step} roundIdx={gameState.round_number}
    answers={answers} rows={rows} teams={teams} allTeams={allTeams}
    revealed={revealed} checked={checked} revealMs={revealMs} revealLive={revealLive}
    actions={actions} audio={audio} />
}
