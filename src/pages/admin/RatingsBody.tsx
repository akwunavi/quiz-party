import { plural } from '../../lib/roundRules'
import { useEffect, useState } from 'react'
import type { useGameState } from '../../hooks/useGameState'
import { isLocalMode } from '../../lib/transport/mode'
import { displayRoundNumber } from '../../lib/roundMeta'
import type { LoadedPack } from '../../lib/packLoader'
import { loadRatings, summarize, type RatingRow } from '../../lib/ratings'

/** Оценки команд: средняя по раундам, худшие вопросы, комментарии.
 *  Раньше грузилось по отдельной кнопке «★ ОЦЕНКИ КОМАНД», сейчас содержимое
 *  оверлея «Команды → Оценки игры» — монтируется только когда оверлей открыт
 *  (см. ResultsPanel), а значит грузить можно сразу, без своей кнопки-триггера:
 *  лишнего опроса базы вне оверлея по-прежнему нет. */
export function RatingsBody({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  if (isLocalMode()) return <div className="adm-dim">Оценки и комментарии доступны в облачной игре</div>
  return <CloudRatings key={gameState.game_id} pack={pack} gameId={gameState.game_id} />
}

function CloudRatings({ pack, gameId }: { pack: LoadedPack; gameId: string }) {
  const [rows, setRows] = useState<RatingRow[] | null>(null)
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const busy = status === 'loading'
  useEffect(() => {
    let active = true
    void loadRatings(gameId).then(result => {
      if (!active) return
      setRows(result)
      setStatus('ready')
    }, () => { if (active) setStatus('error') })
    return () => { active = false }
  }, [attempt, gameId])

  const sum = rows ? summarize(rows) : null
  const qText = new Map<string, string>()
  pack.rounds.forEach(r => r.questions.forEach((q, i) =>
    qText.set(`q-${q.id}`, `${i + 1}. ${q.question_text.slice(0, 60)}`)))

  return (
    <div className="adm-rt">
      <button className="adm-btn" disabled={busy} onClick={() => { setStatus('loading'); setAttempt(n => n + 1) }}>
        {busy ? 'загружаю…' : status === 'error' ? 'Повторить' : 'обновить'}
      </button>
      {status === 'error' && <div role="alert">Не удалось загрузить оценки.{rows?.length ? ' Показаны предыдущие данные.' : ''}</div>}
      {status === 'ready' && sum && sum.size === 0 && <div className="adm-dim">оценок пока нет</div>}
      {sum && [...sum.values()].sort((a, b) => a.roundNumber - b.roundNumber).map(s => {
        const round = pack.rounds[s.roundNumber]
        const worst = [...s.byQuestion.entries()]
          .sort((a, b) => a[1].avg - b[1].avg).slice(0, 3)
        return (
          <div key={s.roundNumber} className="adm-rt-round">
            <div className="adm-rt-head">
              <b>{round?.off_scoreboard ? 'Вне зачёта' : 'Р' + displayRoundNumber(pack, s.roundNumber)} {(round?.title_lines ?? []).join(' ')}</b>
              <span className={`adm-rt-avg${(s.avg ?? 0) < 6 ? ' low' : ''}`}>
                {s.avg == null ? '—' : s.avg.toFixed(1)}
              </span>
              <span className="adm-dim">{s.votes} {plural(s.votes, ['голос', 'голоса', 'голосов'])}</span>
            </div>
            {worst.length > 0 && (
              <div className="adm-rt-worst">
                слабее всего:
                {worst.map(([ref, v]) => (
                  <div key={ref}>
                    <b>{v.avg.toFixed(1)}</b> {qText.get(ref) ?? ref}
                  </div>
                ))}
              </div>
            )}
            {s.comments.map((c, i) => (
              <div key={i} className="adm-rt-comment">«{c}»</div>
            ))}
          </div>
        )
      })}
    </div>
  )
}
