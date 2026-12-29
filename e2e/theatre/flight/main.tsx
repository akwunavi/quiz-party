// Стенд проектора и предпросмотра в редакторе. Только синтетическая игра с game_id = ''.
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import '../../../src/styles/global.css'
import { ThemeLayer } from '../../../src/components/ThemeLayer'
import { MelodyBoard } from '../../../src/pages/rounds/MelodyRound'
import { QuestionPreview } from '../../../src/pages/editor/QuestionPreview'
import { previewAnswers, previewGameState, previewTeams } from '../../../src/lib/previewState'
import { serverNow } from '../../../src/lib/serverClock'
import type { LoadedPack, LoadedRound } from '../../../src/lib/packLoader'

const query = new URLSearchParams(location.search)
const long = query.has('long')
const titles = ['Альтернатива современная', 'Школьная дискотека', 'Альтернатива 2000-х', 'Числа в названии', 'Дуэты']
if (long) titles[1] = 'Самые неожиданные музыкальные открытия нашей школьной дискотеки'
const correct = long ? 'Большой симфонический оркестр северного побережья и приглашённые солисты' : 'Северный ветер'
const themes = titles.map((name, i) => ({
  name,
  tracks: Array.from({ length: query.has('sparse') && i % 2 === 0 ? 1 : 5 }, (_, j) => ({ audio: 'flight-' + i + '-' + j + '.mp3', correct })),
}))
const round = {
  id: 'preview-round', position: 1, mechanic: 'melody', title_lines: ['Угадай мелодию'],
  settings: { themes, bidSec: 10, answerSec: 30, spinSec: 2, autoJudge: true }, questions: [],
} as unknown as LoadedRound
const pack = { id: 'preview-pack', theme: 'theatre', settings: {}, rounds: [round] } as unknown as LoadedPack
const teams = previewTeams(5)
teams[0].name = long ? 'Объединённая команда любителей симфонической музыки' : 'Северное сияние'
const key = '1-2'

function frame(stage: string) {
  const idle = stage === 'returned' || stage === 'board'
  const state = previewGameState(pack, round, 0, 0, idle ? 'board' : stage)
  const bids = previewAnswers(round, 0, 'bids', teams)
  const answers = stage === 'bids' ? teams.map((team, i) => ({
    ...bids[0], id: 'bid-' + i, team_id: team.id, question_ref: 'q-mel-' + key + '-bid',
    answer_text: String(i + 4),
  })) : []
  const ms = stage === 'spinning' ? 2000 : stage === 'listen' ? 1700 : stage === 'snippet' ? 4000 : 10000
  state.melody = idle ? { played: stage === 'returned' ? [key] : [] } : {
    ...state.melody, key, order: teams.map(t => t.id), turn: stage === 'passed' ? 1 : 0,
    spinMs: 2000, snippetSec: 4, deadline: new Date(serverNow() + ms).toISOString(),
  }
  return { stage, state, preview: { teams, answers } }
}

function Projection() {
  const [{ stage, state, preview }, set] = useState(() => frame(query.get('stage') || 'board'))
  Object.assign(window, {
    flight(next: string) {
      query.set('stage', next)
      history.replaceState(null, '', '?' + query)
      set(frame(next))
    },
  })
  return <div data-flight={stage} style={{
    width: '100vw', height: '100vh', transformOrigin: 'top left',
    transform: query.has('small') ? 'scale(0.6)' : undefined,
  }}>
    <ThemeLayer theme="theatre" isProjector noChrome phase="question">
      <MelodyBoard pack={pack} round={round} gameState={state} preview={preview} />
    </ThemeLayer>
  </div>
}

createRoot(document.getElementById('root')!).render(query.has('editor')
  ? <QuestionPreview pack={pack} round={round} qIndex={0} onClose={() => window.close()} />
  : <Projection />)
