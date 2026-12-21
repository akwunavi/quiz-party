import { useEffect, useState } from 'react'
import type { useGameState } from '../../hooks/useGameState'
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
  const [rows, setRows] = useState<RatingRow[] | null>(null)
  const [busy, setBusy] = useState(false)

  const load = async () => {
    setBusy(true)
    try { setRows(await loadRatings(gameState.game_id)) }
    catch { setRows([]) }
    finally { setBusy(false) }
  }
  useEffect(() => { void load() }, [])

  const sum = rows ? summarize(rows) : null
  const qText = new Map<string, string>()
  pack.rounds.forEach(r => r.questions.forEach((q, i) =>
    qText.set(`q-${q.id}`, `${i + 1}. ${q.question_text.slice(0, 60)}`)))

  return (
    <div className="adm-rt">
      <button className="adm-btn" disabled={busy} onClick={() => void load()}>
        {busy ? 'загружаю…' : 'обновить'}
      </button>
      {sum && sum.size === 0 && <div className="adm-dim">оценок пока нет</div>}
      {sum && [...sum.values()].sort((a, b) => a.roundNumber - b.roundNumber).map(s => {
        const round = pack.rounds[s.roundNumber]
        const worst = [...s.byQuestion.entries()]
          .sort((a, b) => a[1].avg - b[1].avg).slice(0, 3)
        return (
          <div key={s.roundNumber} className="adm-rt-round">
            <div className="adm-rt-head">
              <b>Р{s.roundNumber + 1} {(round?.title_lines ?? []).join(' ')}</b>
              <span className={`adm-rt-avg${(s.avg ?? 0) < 6 ? ' low' : ''}`}>
                {s.avg == null ? '—' : s.avg.toFixed(1)}
              </span>
              <span className="adm-dim">{s.votes} голосов</span>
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
