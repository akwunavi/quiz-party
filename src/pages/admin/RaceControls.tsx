import { MainButton } from './Dock'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { useTeams } from '../../hooks/useTeams'
import { runAction } from '../../lib/actionStatus'
import { countsByDog, raceOf, raceRef } from '../../lib/bulldog/bets'
import { courseSeconds, dogNames, raceArenaId } from '../../lib/bulldog/config'
import type { LoadedPack } from '../../lib/packLoader'
import { beginRace, startRace } from '../../lib/raceActions'
import type { RaceSettings } from '../../types/quiz'

/** Пульт скачек. Старт закрывает выбор, затем проектор подтверждает
 *  готовность. Повторный клик обрабатывает raceActions. Переход после
 *  финиша остаётся в RoundView. */
export function RaceControls({ gameState, round }: {
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  round: LoadedPack['rounds'][number]
}) {
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const bets = answers.filter(a => a.question_ref === raceRef(gameState.round_number))
  const counts = countsByDog(bets)
  const names = dogNames(round.settings as RaceSettings)
  const race = raceOf(gameState.melody, gameState.round_number, gameState.game_id), stage = race.stage

  if (stage === 'preparing') {
    const st = race.prep?.status
    return (
      <div className="adm-blitz">
        <div className="adm-dim">⏳ ПОДГОТОВКА ГОНКИ НА ПРОЕКТОРЕ — выбор закрыт, гонка ещё не началась</div>
        <div className="adm-dim" style={{ color: st === 'error' || st === 'audio_blocked' ? '#f59e0b' : undefined }}>
          {!st && 'Проектор ещё не отозвался (экран забега открыт?)'}
          {st === 'loading' && `Проектор загружает: ${race.prep?.msg ?? 'ресурсы'}`}
          {st === 'ready' && 'Проектор готов — запускаем'}
          {st === 'audio_blocked' && 'Звук заблокирован браузером проектора: нажмите «Включить звук» на проекторе или начните без музыки'}
          {st === 'error' && `Не удалось подготовить: ${race.prep?.msg ?? 'ошибка'} — повторите на проекторе или начните без музыки`}
        </div>
        {(st === 'audio_blocked' || st === 'error') && <button className="adm-btn" onClick={() => void runAction('старт без музыки', () => beginRace(gameState, race.seed as number, { noMusic: true }))}>▶ НАЧАТЬ БЕЗ МУЗЫКИ</button>}
        <button className="adm-btn" onClick={() => { if (window.confirm('Начать без проверки проектора? Если он не готов, гонка может начаться с «загрузкой».')) void runAction('старт без проверки проектора', () => beginRace(gameState, race.seed as number, { noMusic: st === 'audio_blocked' || st === 'error' })) }}>▶ НАЧАТЬ БЕЗ ПРОВЕРКИ ПРОЕКТОРА</button>
      </div>
    )
  }
  if (stage === 'running') {
    return <div className="adm-dim">🐾 ЗАБЕГ ИДЁТ НА ПРОЕКТОРЕ</div>
  }
  if (stage === 'done') {
    return <div className="adm-dim">🏁 ЗАБЕГ ЗАВЕРШЁН</div>
  }
  return (
    <div className="adm-blitz">
      <div className="adm-dim" style={{
        color: bets.length === teams.length && teams.length > 0 ? '#22c55e' : undefined,
      }}>СДЕЛАЛИ ВЫБОР: {bets.length} / {teams.length}</div>
      <div className="adm-dim">После старта изменить выбор нельзя.</div>
      <div className="adm-dim">{counts.map((c, i) => `№${i + 1} ${names[i]}: ${c}`).join(' · ')}</div>
      <MainButton className="adm-btn primary" disabled={bets.length === 0}
        onClick={() => void runAction('начало забега', () => startRace(gameState, courseSeconds(round.settings as RaceSettings), raceArenaId(round.settings as RaceSettings)))}>
        Начать забег
      </MainButton>
    </div>
  )
}
