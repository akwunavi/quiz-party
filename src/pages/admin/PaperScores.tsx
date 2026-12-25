import { ScoreConflict } from '../../lib/transport/scoreConflict'
import { Hint, useHint } from '../../components/Hint'
import { useEffect, useRef, useState } from 'react'
import type { useGameState } from '../../hooks/useGameState'
import { useAnswerSheet } from '../../hooks/useAnswers'
import { displayRoundNumber, type LoadedPack } from '../../lib/packLoader'
import { registerTeam, deleteTeam, renameTeam } from '../../lib/gameActions'
import { runAction } from '../../lib/actionStatus'
import { nextFreeColor } from '../../lib/teamColors'
import { computeRoundScores } from '../../lib/totals'
import { room } from '../../lib/transport'
import { uuid } from '../../lib/uuid'
import type { Team } from '../../types/quiz'
import { TeamName } from '../../components/TeamName'

// ── Бумажный режим: ручные баллы за раунд ──
/** Команды в админке. На бумаге это ЕДИНСТВЕННЫЙ способ их завести:
 *  QR никто не сканирует, значит регистрации с телефонов не будет. */
export function TeamsPanel({ gameId, teams }: { gameId: string; teams: Team[] }) {

  const [name, setName] = useState('')
  const attempts = useRef(new Map<string, string>())
  const sending = useRef(false)
  const [busy, setBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const hint = useHint()

  const add = async () => {
    const n = name.trim()
    if (busy || sending.current) return
    // Пустое поле — не молчаливый отказ, а объяснение: на бумажной игре
    // команды заводит ведущий руками, и «ничего не произошло» здесь особенно
    // сбивает с толку.
    if (!n) return hint.show('Впиши название команды в поле слева, потом жми «+ ДОБАВИТЬ».', inputRef.current)
    if (teams.some(t => t.name.toLowerCase() === n.toLowerCase()))
      return hint.show(`Команда «${n}» уже есть. Придумай другое название, иначе на табло их не различить.`, inputRef.current)
    hint.clear()
    sending.current = true
    const key = JSON.stringify([gameId, n])
    const id = attempts.current.get(key) ?? uuid()
    attempts.current.set(key, id)
    setBusy(true)
    try {
      // id попытки: если ответ потерялся и ведущий жмёт снова — это та же
      // команда, а не вторая «Ёжики» (с 10.80 имя больше не уникально в базе)
      await registerTeam(n, nextFreeColor(teams.map(t => t.color)), gameId, null, id)
      attempts.current.delete(key)
      setName('')
    } catch {
      hint.show('Регистрация не подтверждена. Проверьте список команд перед повтором.')
    } finally { sending.current = false; setBusy(false) }
  }

  return (
    <div className="adm-box">
      <div className="adm-dim">КОМАНДЫ ({teams.length})</div>
      {teams.length === 0 && <div className="adm-dim">Ни одной команды. Добавь их здесь —
        на бумаге сами они не подключатся.</div>}
      {[...teams].sort((a, b) => a.name.localeCompare(b.name)).map(t => (
        <div key={t.id} className="paper-row">
          <span className="team-dot" style={{ background: t.color }} />
          <input key={t.name} defaultValue={t.name} style={{ flex: 1, minWidth: 0 }}
            onBlur={e => { const v = e.target.value.trim()
              if (v && v !== t.name) void renameTeam(t.id, v).catch(() => hint.show('Переименование не подтверждено. Проверьте список команд.')) }} />
          <button className="adm-btn danger" style={{ flex: '0 0 auto', padding: '8px 12px' }}
            onClick={() => { if (confirm(`Удалить «${t.name}» вместе с её баллами?`)) void deleteTeam(t.id) }}>✕</button>
        </div>
      ))}
      <div className="paper-row">
        <input ref={inputRef} disabled={busy} placeholder="Название команды" value={name} style={{ flex: 1, minWidth: 0 }}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') void add() }} />
        <button className="adm-btn primary" style={{ flex: '0 0 auto' }}
          disabled={busy} onClick={() => void add()}>+ ДОБАВИТЬ</button>
      </div>
      <Hint text={hint.text} />
    </div>
  )
}

export function PaperScores({ pack, gameState, teams }: {
  pack: LoadedPack; teams: Team[]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const { rows: answers, refresh, refreshing } = useAnswerSheet(gameState.game_id, undefined, 2000)
  // раунд, который правим: по умолчанию текущий, но можно вернуться к прошлым —
  // на бумаге ошибки в подсчёте всплывают уже после того, как раунд закрыт
  const initialRound = pack.rounds[gameState.round_number] && !pack.rounds[gameState.round_number].off_scoreboard
    ? gameState.round_number : pack.rounds.findIndex(r => !r.off_scoreboard)
  const [ri, setRi] = useState(initialRound)
  useEffect(() => { setRi(initialRound) }, [initialRound, gameState.game_id, gameState.round_number])
  const [vals, setVals] = useState<Record<string, string>>({})
  const [pending, setPending] = useState<Record<string, 'saving' | 'reading'>>({})
  // После записи нужна серверная версия строки для следующей правки.
  // Остальные команды и раунды остаются доступны. Запрос, начатый до
  // сохранения, отбрасывает useAnswerSheet.
  useEffect(() => {
    if (!refreshing) setPending(entries => Object.values(entries).includes('reading')
      ? Object.fromEntries(Object.entries(entries).filter(([, state]) => state !== 'reading'))
      : entries)
  }, [refreshing, answers])
  const [saved, setSaved] = useState<Record<string, { points: number; snapshot: typeof answers }>>({})
  useEffect(() => {
    setSaved(entries => Object.values(entries).some(entry => entry.snapshot !== answers)
      ? Object.fromEntries(Object.entries(entries).filter(([, entry]) => entry.snapshot === answers))
      : entries)
  }, [answers])
  const originals = useRef(new Map<string, typeof answers[number] | null>())
  const generation = useRef(0)
  const latest = useRef(answers)
  latest.current = answers
  const hint = useHint(12000)   // ошибку записи держим на экране дольше

  // подтягиваем уже сохранённые баллы, иначе ведущий правит вслепую
  const stored = new Map<string, number>()
  for (const a of answers) {
    if (a.question_ref === `q-paper-${ri}`) stored.set(a.team_id, Number(a.stake ?? 0))
  }
  // Сохранённое значение перекрывает старый опрос только до следующего ответа сервера.
  for (const [id, entry] of Object.entries(saved)) {
    if (entry.snapshot === answers) stored.set(id, entry.points)
  }
  useEffect(() => {
    generation.current++
    originals.current.clear()
    setVals({}); setSaved({})
  }, [ri, gameState.game_id])

  const save = async (teamId: string) => {
    const key = JSON.stringify([gameState.game_id, ri, teamId])
    if (pending[key] || !pack.rounds[ri] || pack.rounds[ri].off_scoreboard) return
    const turn = generation.current
    const raw = vals[teamId]?.trim()
    if (!raw) return
    const pts = Number(raw.replace(',', '.'))
    if (!Number.isFinite(pts)) return hint.show('Балл должен быть числом. Дробные пиши через точку.')
    setPending(v => ({ ...v, [key]: 'saving' }))
    let reread = false
    // onConflict ОБЯЗАН совпадать с уникальным индексом в базе, а он —
    // `unique (team_id, question_ref)` (миграция 0001). Здесь стояло
    // «team_id,game_id,question_ref», такого индекса нет, и Postgres отвечал
    // 400: «no unique or exclusion constraint matching the ON CONFLICT
    // specification». Баллы не сохранялись НИ РАЗУ, а галочка всё равно
    // загоралась зелёным — потому что ошибку никто не смотрел. В итогах
    // стояли нули, и понять причину можно было только из консоли браузера.
    try {
      await runAction('баллы за раунд (бумага)', () => room.upsertAnswers([{
        team_id: teamId, game_id: gameState.game_id, question_ref: `q-paper-${ri}`,
        round_number: ri, answer_text: String(pts), stake: pts, is_correct: true,
        updated_at: new Date().toISOString(),
      }], { expected: originals.current.get(teamId) ?? null }))
      reread = true
    } catch (err) {
      reread = err instanceof ScoreConflict
      if (turn !== generation.current) return
      if (err instanceof ScoreConflict) {
        originals.current.delete(teamId)
        setVals(v => { const next = { ...v }; delete next[teamId]; return next })
        return hint.show(err.message)
      }
      // молчать нельзя: на бумаге это единственный источник баллов
      return hint.show(`Балл НЕ сохранён: ${(err as Error).message}. Проверь связь и нажми ещё раз.`)
    } finally {
      if (reread) {
        setPending(v => ({ ...v, [key]: 'reading' }))
        refresh()
      } else {
        setPending(v => { const next = { ...v }; delete next[key]; return next })
      }
    }
    if (turn !== generation.current) return
    hint.clear()
    originals.current.delete(teamId)
    const entry = { points: pts, snapshot: latest.current }
    setSaved(v => ({ ...v, [teamId]: entry }))
    setVals(v => {
      const next = { ...v }
      delete next[teamId]
      return next
    })
  }

  const isDuel = pack.rounds[ri]?.mechanic === 'melody_duel' || pack.rounds[ri]?.mechanic === 'maze'
  const duelAuto = isDuel ? computeRoundScores(pack, teams, answers) : new Map<string, number[]>()
  const scored = pack.rounds.map((r, i) => ({ r, i })).filter(x => !x.r.off_scoreboard)
  const score = (id: string) => {
    const raw = vals[id]?.trim()
    const typed = raw ? Number(raw.replace(',', '.')) : NaN
    return Number.isFinite(typed) ? typed : stored.get(id) ?? duelAuto.get(id)?.[ri]
  }
  if (!scored.length) return <div className="adm-dim">В пакете нет зачётных раундов.</div>
  const sum = teams.reduce((acc, t) => acc + (score(t.id) ?? 0), 0)

  return (
    <div className="adm-box">
      <div className="adm-dim">БАЛЛЫ ЗА РАУНД (БУМАГА)</div>
      {/* выбор раунда: правки задним числом — обязательный сценарий на бумаге */}
      <div className="paper-rounds">
        {scored.map(({ r, i }) => (
          <button key={r.id} className={`adm-round${i === ri ? ' active' : ''}`}
            onClick={() => setRi(i)}>Р{displayRoundNumber(pack, i)}</button>
        ))}
      </div>
      {ri !== gameState.round_number &&
        <div className="adm-warn">{ri < gameState.round_number ? 'правишь ПРОШЛЫЙ раунд' : 'Выбран раунд'} Р{displayRoundNumber(pack, ri)}</div>}
      {/* на бумаге ставок в базе нет — штраф за непоставленные не считается сам */}
      {(pack.rounds[ri]?.settings as { penalizeMissingStakes?: boolean } | undefined)?.penalizeMissingStakes
        && pack.rounds[ri]?.mechanic === 'stakes_unique' &&
        <div className="adm-warn">В этом раунде включён штраф за непоставленные ставки. На бумаге он
          сам не считается — впишите баллы уже с учётом штрафа.</div>}
      {/* «Дуэль мелодий» на бумаге считается сама (✓ на пульте); введённое здесь ЗАМЕНИТ счёт раунда у команды (HANDOFF §3hd, этап 7) */}
      {pack.rounds[ri]?.mechanic === 'melody_duel' &&
        <div className="adm-warn">Баллы дуэли считаются сами — по «Верно» на пульте. Число, внесённое здесь,
          ЗАМЕНИТ их у этой команды (в поле — то, что насчитано сейчас).</div>}
      {/* «Лабиринт» на бумаге: очки раунда пишет проектор в `q-maze-res-<раунд>`, введённое здесь ЗАМЕНИТ их (HANDOFF §3he, этап 7) */}
      {pack.rounds[ri]?.mechanic === 'maze' &&
        <div className="adm-warn">Баллы лабиринта считаются сами — по «Верно» на пульте и местам на выходе. Число,
          внесённое здесь, ЗАМЕНИТ их у этой команды (в поле — то, что насчитано сейчас).</div>}
      {[...teams].sort((x, y) => x.name.localeCompare(y.name)).map(t => {
        const busy = !!pending[JSON.stringify([gameState.game_id, ri, t.id])]
        const confirmed = saved[t.id] && vals[t.id] == null && saved[t.id].snapshot === answers
        const has = stored.has(t.id)
        const auto = isDuel && !has ? duelAuto.get(t.id)?.[ri] : undefined
        return (
          <div key={t.id} className="paper-row">
            <span style={{ color: t.color, flex: 1 }}><TeamName team={t} markClass="pl-team-icon" /></span>
            <input disabled={busy} inputMode="decimal" className={has ? 'has' : ''}
              style={{ width: 80, textAlign: 'center' }}
              value={vals[t.id] ?? (has ? String(stored.get(t.id)) : '')}
              placeholder={auto != null ? String(auto) : '—'}
              onChange={e => {
                if (!originals.current.has(t.id)) originals.current.set(t.id,
                  answers.find(a => a.team_id === t.id && a.question_ref === `q-paper-${ri}`) ?? null)
                const value = e.target.value
                setVals(v => ({ ...v, [t.id]: value }))
              }} />
            <button className={`adm-btn ok${confirmed ? ' flash' : ''}`}
              style={{ flex: '0 0 auto', padding: '8px 14px' }}
              disabled={busy || !vals[t.id]?.trim()} onClick={() => void save(t.id)}>{confirmed ? '✔' : '✓'}</button>
          </div>
        )
      })}
      <Hint text={hint.text} />
      <div className="adm-dim">введено за раунд: {sum} · без оценки: {
        teams.filter(t => score(t.id) == null).length}</div>
    </div>
  )
}
