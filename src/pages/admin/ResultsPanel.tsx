import { TransferPhone } from './TransferPhone'
import { isLocalMode } from '../../lib/transport/mode'
import { useEffect, useRef, useState } from 'react'
import type { useGameState } from '../../hooks/useGameState'
import { useAnswerSheet } from '../../hooks/useAnswers'
import { useQuestionShown } from '../../hooks/useQuestionShown'
import type { LoadedPack } from '../../lib/packLoader'
import { standings } from '../../lib/standings'
import { isStakesServiceRef, markersToWrite, gameViewOf } from '../../lib/stakesPenalty'
import { closeStakesRounds } from '../../lib/stakesPenaltyActions'
import { exportAnswersCsv } from '../../lib/exportAnswers'
import type { Answer, Team } from '../../types/quiz'
import { TeamName } from '../../components/TeamName'
import { TeamsPanel, PaperScores } from './PaperScores'
import { AdmOverlay } from './AdmOverlay'
import { ScoreAdjustPanel } from './ScoreAdjustPanel'
import { RatingsBody } from './RatingsBody'

/** Для сверки нужны ответы за всю игру. В AdminPage ответы ограничены текущим раундом. */
export function ResultsPanel({ pack, gameState, teams, initiallyOpen=false }: {
  initiallyOpen?: boolean
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  teams: Team[]
}) {
  const gameId = gameState.game_id
  const { rows: answers, refresh, refreshing } = useAnswerSheet(gameId, undefined, 2000)
  const shownAt = useQuestionShown(gameId)
  const paperMode = pack.settings?.play_mode === 'paper'
  const [open, setOpen] = useState<'roster' | 'results' | 'adjust' | 'ratings' | null>(null)
  // Свёрнут по умолчанию — как «Служебное»: строки-превью на постоянном
  // экране вопроса занимали место каждый раз, хотя нужны не на каждом
  // вопросе. Сворачивается/разворачивается мгновенно (обычный JSX-if, не
  // ленивая загрузка) — данные уже под рукой из хуков выше, показывать
  // нечего ждать.
  const [expanded, setExpanded] = useState(initiallyOpen)

  const existingAdjust = answers.filter(a =>
    a.question_ref.startsWith('q-adjust-') && !isStakesServiceRef(a.question_ref)
    && Number(a.stake ?? 0) !== 0).length

  // Закрыватель штрафа за ставки (10.85) — СТРАХОВКА: основной путь — переходы в gameActions.nav. Когда раунд со штрафом закрыт по
  // состоянию игры (разбор/табло/перерыв/следующий раунд), а маркера у команды
  // нет — дописываем. Идемпотентно (один ключ на команду), сам перепишет только
  // недостающее; `written` — чтобы не слать одно и то же каждые 2 с опроса.
  const written = useRef(new Set<string>())
  useEffect(() => {
    if (answers.length === 0 || teams.length === 0) return
    const todo = markersToWrite(pack, teams.map(t => t.id), answers, gameViewOf(pack, gameState))
      .filter(x => !written.current.has(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`))
    if (todo.length === 0) return
    todo.forEach(x => written.current.add(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`))
    // closeStakesRounds сам перечитывает состояние и решает по свежему (а не по смеси двух опросов)
    void closeStakesRounds(pack, gameId)
      .then(n => { if (n === 0) todo.forEach(x => written.current.delete(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`)) })
      .catch(() => { todo.forEach(x => written.current.delete(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`)) })
  }, [pack, teams, answers, gameState, gameId])

  return (
    <>
      <div className="adm-box">
        {initiallyOpen ? <div className="remote-roster">
          <strong>Команды · {teams.length}</strong>
          {teams.map(team => <div key={team.id}><TeamName team={team} markClass="pl-team-icon" /></div>)}
          {!teams.length && <span>{paperMode ? 'Добавьте участников в списке команд.' : 'Ждём подключения игроков'}</span>}
        </div> : <button className="adm-cmd-row head" onClick={() => setExpanded(e => !e)}>
          <span>{expanded ? '▾' : '▸'} команды</span><span className="car">—</span>
        </button>}
        {expanded && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        {/* На бумаге QR никто не сканирует — список команд заводит ведущий
            здесь же, рядом с баллами, а не отдельным блоком в другом месте
            экрана (были рассинхронизированы — заводишь команду в одном
            разделе, баллы ей ставишь в другом). */}
        {paperMode && (
          <button className="adm-cmd-row" onClick={() => setOpen('roster')}>
            <span>▸ Список команд</span><span className="car">{teams.length}</span>
          </button>
        )}
        <button className="adm-cmd-row" onClick={() => setOpen('results')}>
          <span>▸ Таблица результатов</span><span className="car">сверка</span>
        </button>
        <button className="adm-cmd-row" onClick={() => setOpen('adjust')}>
          <span>▸ {paperMode ? 'Внести баллы за раунд' : 'Ручная коррекция баллов'}</span>
          <span className="car">{paperMode ? '' : (existingAdjust > 0 ? `${existingAdjust} правок` : '')}</span>
        </button>
        {initiallyOpen && !paperMode && !isLocalMode() && <TransferPhone key={gameId} game={gameId} teams={teams} />}
        {!paperMode && (
          <button className="adm-cmd-row" onClick={() => setOpen('ratings')}>
            <span>▸ Оценки игры</span><span className="car">★</span>
          </button>
        )}
        </div>
        )}
      </div>

      {open === 'roster' && (
        <AdmOverlay title="Список команд" onClose={() => setOpen(null)}>
          <TeamsPanel gameId={gameId} teams={teams} />
        </AdmOverlay>
      )}

      {open === 'results' && (
        <AdmOverlay title="Таблица результатов" onClose={() => setOpen(null)}>
          <ResultsTable pack={pack} teams={teams} answers={answers} shownAt={shownAt} />
        </AdmOverlay>
      )}

      {open === 'adjust' && (
        <AdmOverlay title={paperMode ? 'Внести баллы за раунд' : 'Ручная коррекция баллов'}
          onClose={() => setOpen(null)}>
          {paperMode
            ? <PaperScores pack={pack} gameState={gameState} teams={teams} />
            : <ScoreAdjustPanel refresh={refresh} refreshing={refreshing} pack={pack} gameId={gameId} teams={teams} answers={answers} />}
        </AdmOverlay>
      )}

      {open === 'ratings' && !paperMode && (
        <AdmOverlay title="Оценки игры" onClose={() => setOpen(null)}>
          <RatingsBody pack={pack} gameState={gameState} />
        </AdmOverlay>
      )}
    </>
  )
}

/** Пересчитываем места только при открытой таблице. Подписки и проверка штрафов остаются в панели. */
function ResultsTable({ pack, teams, answers, shownAt }: {
  pack: LoadedPack; teams: Team[]; answers: Answer[]; shownAt: Map<string, string>
}) {
  const { roundScores: perRound, scored, rows } = standings(pack, teams, answers)
  return (
    <>
      <div className="adm-score-wrap">
        <table className="adm-score-table">
          <thead>
            <tr>
              <th>#</th><th>Команда</th>
              {scored.map(({ r }, i) => <th key={r.id}>Р{i + 1}</th>)}
              <th>Σ</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => {
              const t = row.team
              const all = perRound.get(t.id) ?? []
              return (
                <tr key={t.id}>
                  <td>{row.place}{row.shared && '='}</td>
                  <td style={{ color: t.color }}><TeamName team={t} markClass="pl-team-icon" /></td>
                  {scored.map(({ r, i }) => <td key={r.id}>{all[i] ?? 0}</td>)}
                  <td className="total">{row.total}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <button className="adm-link" onClick={() => {
        const stamp = new Date().toISOString().slice(0, 16).replace('T', '_').replace(':', '-')
        const safe = pack.name.replace(/[^\wА-Яа-яЁё-]+/g, '_').slice(0, 40)
        const csv = exportAnswersCsv(pack, teams, answers, shownAt)
        const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
        const a = document.createElement('a')
        a.href = url; a.download = `${safe}_ответы_${stamp}.csv`; a.click()
        URL.revokeObjectURL(url)
      }}>⤓ ВЫГРУЗИТЬ ОТВЕТЫ (CSV)</button>
    </>
  )
}
