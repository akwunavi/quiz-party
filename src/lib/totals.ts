import {spyResult} from './spy'
// ═══ Подсчёт итогов по пакету (общий для админки и финала) ═══
import { jeopardyTile } from './jeopardyRef'
import type { Answer, Team, JeopardyTheme } from '../types/quiz'
import type { LoadedPack } from './roundMeta'
import { finalQuestionOf, scoringQuestionsOf } from './thematic'
import { autocheck } from './autocheck'
import { anagramWinner, isAnagramCorrect } from './anagram'
import { stakesPenaltyApplied } from './stakesPenalty'
import { clampMazePts } from './maze'
import type { AnagramSettings } from '../types/quiz'
import {
  scoreStandard, scoreTestStop, scoreStakesUnique, scoreStakesFree,
  scoreThematic, scoreSprint, scoreMelody, scoreRace, scoreReveal, scoreDuel, type ScoredAnswer,
} from './scoring'

// ── «Своя игра» (jeopardy) ───────────────────────────────────────────────
// ПРАВИЛО ОДНО: балл = ЦЕНА ПЛИТКИ. Ни скорость ответа, ни ставки, ни
// секунды заявки на него не влияют — порядок ответов в модалке нужен только
// ведущему, чтобы понимать, кто успел раньше, и в баллы он не попадает.
//
// Ответы лежат по ключу `q-t<раунд>-<плитка>` (старые игры — `q-t<плитка>`,
// он читается тоже, см. lib/jeopardyRef.ts): нумерация плиток идёт по темам
// слева направо, внутри темы — сверху вниз (тот же расчёт, что в проекторе и
// на телефоне игрока). Раунд отбирается по round_number.
//
// Засчитывается только явная оценка ведущего is_correct === true. Не
// проверенный ответ (null) даёт 0 — ровно как во всех остальных раундах,
// автопроверку тут никто не включал.
function scoreJeopardyRound(
  round: LoadedPack['rounds'][number], ri: number, teamId: string, answers: Answer[],
): number {
  const themes = (round.settings as { themes?: JeopardyTheme[] }).themes ?? []
  // сквозной номер → цена плитки
  const values: number[] = []
  for (const t of themes) for (const tile of t.tiles ?? []) values.push(Number(tile.value) || 0)

  let total = 0
  for (const a of answers) {
    if (a.team_id !== teamId) continue
    if (a.round_number !== ri) continue
    if (a.is_correct !== true) continue
    const tile = jeopardyTile(a.question_ref, ri)
    if (tile == null) continue
    total += values[tile] ?? 0
  }
  return total
}

// ── «Скрэмбл» (anagram) ──────────────────────────────────────────────────
// Обычный режим: pointsPerQuestion за каждый верный ответ (ручная оценка
// ведущего перебивает точную автопроверку). Гонка: балл по вопросу получает
// ОДНА команда — чей верный ответ сервер принял раньше (anagramWinner,
// accepted_at; без миграции 0015 — updated_at). На бумаге гонка
// невозможна (времени на бланке нет) — считается как обычный. Одна функция
// на обе итоговые таблицы — computeTotals и computeRoundScores не могут
// разойтись (HANDOFF §3ca). Скрытые вопросы не фильтруются — как во всех
// остальных ветках.
function scoreAnagramRound(
  pack: LoadedPack, round: LoadedPack['rounds'][number], teamId: string, answers: Answer[],
): number {
  const s = (round.settings ?? {}) as AnagramSettings
  const pts = s.pointsPerQuestion ?? 1
  const race = (s.mode ?? 'standard') === 'race' && pack.settings?.play_mode !== 'paper'
  let total = 0
  for (const q of round.questions) {
    if (q.answer.mode !== 'anagram') continue
    const phrase = q.answer.phrase
    const ref = `q-${q.id}`
    if (race) {
      const rows = answers.filter(x => x.question_ref === ref)
      if (anagramWinner(rows, phrase) === teamId) total += pts
    } else {
      const a = answers.find(x => x.team_id === teamId && x.question_ref === ref)
      if (a && (a.is_correct ?? isAnagramCorrect(a.answer_text, phrase)) === true) total += pts
    }
  }
  return total
}

// ── «Дуэль мелодий» (melody_duel, 10.125, HANDOFF §3hd) ────────────────────
// Исход матча пишется строкой `q-duel-<раунд>-<трек>` на каждую отвечавшую команду: is_correct + stake = очки (2/1).
// Только явное `true`: автопроверка текста сюда НЕ подмешивается (вердикт уже учтён в исходе). Одна функция на обе таблицы.
function scoreDuelRound(ri: number, teamId: string, answers: Answer[]): number {
  const rows: ScoredAnswer[] = answers
    .filter(x => x.team_id === teamId && x.round_number === ri && x.question_ref.startsWith('q-duel-'))
    .map((a, qi) => ({ questionIndex: qi, isCorrect: a.is_correct, stake: a.stake ?? null }))
  return scoreDuel(rows)
}

// ── «Лабиринт» (maze, 10.133, HANDOFF §3he) ────────────────────────────────
// Очки раунда зависят от настроек на пульте и от хода игры, а totals видит только ответы: итог команды пишет тот, кто ведёт
// раунд, одной строкой `q-maze-res-<раунд>` со `stake` = очки (как `q-blitz`). Строки ходов `q-maze-<раунд>-<ход>` в подсчёт
// НЕ идут (телефон мог бы накрутить свой `stake`). Одна функция на обе таблицы.
function scoreMazeRound(ri: number, teamId: string, answers: Answer[]): number {
  const row = answers.find(a => a.team_id === teamId && a.question_ref === `q-maze-res-${ri}`)
  return clampMazePts(Number(row?.stake ?? 0))
}

// ── Блиц «100 вопросов» ──────────────────────────────────────────────────
// В раунде две валюты: ОЧКИ внутри раунда и БАЛЛЫ за место, которые уходят
// в общий зачёт. Считать очки здесь нельзя — они живут в blitz_state, а не
// в answers. Поэтому при завершении раунда пульт ведущего записывает уже
// готовый результат строкой `q-blitz` со ставкой, равной баллам за место.
// Тут остаётся только прочитать её.
function scoreBlitzRound(ri: number, teamId: string, answers: Answer[]): number {
  const row = answers.find(a =>
    a.team_id === teamId && a.round_number === ri && a.question_ref === 'q-blitz')
  return Number(row?.stake ?? 0)
}

// ── Ручная корректировка (8.56) ──────────────────────────────────────────
// Админ поправляет счёт раунда вручную, когда автоподсчёт где-то сбойнул
// (задвоенный проход, забытая оценка и т.п.). Хранится как обычная запись
// answers с ключом `q-adjust-<раунд>` — тот же приём, что у бумажных
// баллов (`q-paper-<раунд>`), только ДОБАВЛЯЕТСЯ поверх обычного счёта
// раунда, какой бы механикой он ни считался, а не заменяет его целиком.
// Читается и в computeTotals, и в computeRoundScores — иначе Σ и
// построчная разбивка разойдутся (см. CLAUDE.md: «правя computeTotals,
// правь computeRoundScores»).
function manualAdjustment(ri: number, teamId: string, answers: Answer[]): number {
  const row = answers.find(a => a.team_id === teamId && a.question_ref === `q-adjust-${ri}`)
  return Number(row?.stake ?? 0)
}

// Штраф за непоставленную ставку (stakes_unique, 10.85, HANDOFF §3gn): размер
// пересчитывается из строк ответов (lib/stakesPenalty.ts), а закрытие раунда —
// маркер `q-adjust-stk-<раунд>`. ОДНА функция на обе таблицы: правя одну из
// computeTotals/computeRoundScores, правь обе (сейчас обе вызывают её).
function stakesPenaltyOf(
  pack: LoadedPack, round: LoadedPack['rounds'][number], ri: number, teamId: string, answers: Answer[],
): number {
  return -stakesPenaltyApplied(round, ri, teamId, answers, pack.settings?.play_mode)
}

/** Баллы команды за один раунд до поправок и штрафа за пропущенные ставки. */
function baseRoundScore(
  pack: LoadedPack, ri: number, teamId: string, answers: Answer[], legacyDouble = false,
): number {
  const round = pack.rounds[ri]
  // «бумажный» режим: админ вводит баллы вручную — они лежат отдельной записью
  const paper = answers.find(x => x.team_id === teamId && x.question_ref === `q-paper-${ri}`)
  if (paper) return Number(paper.stake ?? 0)
  // мелодия: ответы живут не в вопросах, а по ключам q-mel-* (ставки -bid не считаем)
  if (round.mechanic === 'melody') {
    const rows: ScoredAnswer[] = answers
      .filter(x => x.team_id === teamId && x.round_number === ri
        && x.question_ref.startsWith('q-mel-') && !x.question_ref.endsWith('-bid'))
      .map((a, qi) => {
        // секунды заявки лежат в парной записи «…-bid»: они спасают балл,
        // если ответ отметили верным, а ставку не проставили
        const bidRow = answers.find(x => x.team_id === teamId
          && x.question_ref === `${a.question_ref}-bid`)
        const bidSeconds = bidRow ? Number(bidRow.answer_text) || null : null
        return { questionIndex: qi, isCorrect: a.is_correct,
                 stake: a.stake ?? null, bidSeconds }
      })
    return scoreMelody(rows)
  }
  // своя игра: балл = цена плитки, см. scoreJeopardyRound
  if (round.mechanic === 'jeopardy') return scoreJeopardyRound(round, ri, teamId, answers)
  if (round.mechanic === 'blitz') return scoreBlitzRound(ri, teamId, answers)
  if (round.mechanic === 'wager') {
    const row=answers.find(a=>a.team_id===teamId && a.round_number===ri && a.question_ref==='q-paper-wager-'+ri)
    return Number(row?.stake ?? 0)
  }
  if (round.mechanic === 'spy') return round.questions.reduce((total,q) => {
    const saved = answers.find(a => a.team_id === teamId && a.round_number === ri && a.question_ref === spyResult(q.id))
    return total + Number(saved?.stake ?? 0)
  },0)
  if (round.mechanic === 'melody_duel') return scoreDuelRound(ri, teamId, answers)
  if (round.mechanic === 'maze') return scoreMazeRound(ri, teamId, answers)
  if (round.mechanic === 'race') {
    const rows: ScoredAnswer[] = answers
      .filter(x => x.team_id === teamId && x.question_ref === `q-race-${ri}`)
      .map((a, qi) => ({ questionIndex: qi, isCorrect: a.is_correct, stake: a.stake ?? null }))
    return scoreRace(rows)
  }
  // «Скрэмбл»: обычный/гонка, см. scoreAnagramRound
  if (round.mechanic === 'anagram') return scoreAnagramRound(pack, round, teamId, answers)
  // Финальный вопрос тематического раунда — НЕ обычный вопрос: он лишь
  // решает, удваивать ли раунд. Раньше он и сам приносил баллы, и потом
  // всё удваивалось — отсюда 18 очков там, где максимум 10.
  const scoringQuestions = round.mechanic === 'thematic_x2'
    ? scoringQuestionsOf(round.questions)
    : round.questions

  const rows: ScoredAnswer[] = scoringQuestions.map((q, qi) => {
    const a = answers.find(x => x.team_id === teamId && x.question_ref === `q-${q.id}`)
    return {
      questionIndex: qi,
      isCorrect: a ? (a.is_correct ?? autocheck(q.answer, a.answer_text)) : null,
      stake: a?.stake ?? null,
    }
  })
  const s = round.settings as Record<string, unknown>
  switch (round.mechanic) {
    case 'four_pics': return scoreReveal(rows)
    case 'test_stop': return scoreTestStop(rows)
    case 'stakes_unique': return scoreStakesUnique(rows)
    case 'stakes_free': return scoreStakesFree(rows)
    case 'thematic_x2': {
      // Для старых пакетов без финального вопроса флаг доступен только в общем итоге.
      const fin = finalQuestionOf(round.questions)
      const finAns = fin
        ? answers.find(x => x.team_id === teamId && x.question_ref === `q-${fin.id}`)
        : undefined
      const doubled = fin
        ? (finAns ? (finAns.is_correct ?? autocheck(fin.answer, finAns.answer_text)) === true : false)
        : legacyDouble
      return scoreThematic(rows, doubled)
    }
    case 'sprint':
      return scoreSprint(rows,
        (s.pointsPerQuestion as number | undefined) ?? 2,
        (s.allCorrectBonus as number | undefined) ?? 5)
    default:
      return scoreStandard(rows, (s.pointsPerQuestion as number | undefined) ?? 1)
  }
}

export function computeTotals(
  pack: LoadedPack, teams: Team[], answers: Answer[],
  doubledByTeam: Record<string, boolean> = {}, doubledRoundIdx: number | null = null,
): Map<string, number> {
  const map = new Map<string, number>()
  for (const t of teams) {
    let total = 0
    pack.rounds.forEach((round, ri) => {
      if (round.off_scoreboard) return
      const legacyDouble = ri === doubledRoundIdx && !!doubledByTeam[t.id]
      total += baseRoundScore(pack, ri, t.id, answers, legacyDouble)
    })
    // корректировки — отдельным проходом ПОСЛЕ обычного счёта, а не внутри
    // веток выше: так они действуют независимо от механики раунда и не
    // требуют правки в каждой ветке switch/if по отдельности
    pack.rounds.forEach((round, ri) => {
      if (round.off_scoreboard) return
      total += manualAdjustment(ri, t.id, answers)
      total += stakesPenaltyOf(pack, round, ri, t.id, answers)
    })
    map.set(t.id, total)
  }
  return map
}

/** Баллы по каждому раунду отдельно (для табло с разбивкой). */
export function computeRoundScores(
  pack: LoadedPack, teams: Team[], answers: Answer[],
): Map<string, number[]> {
  const map = new Map<string, number[]>()
  for (const t of teams) {
    // Табло сохраняет позиции всех раундов, включая внезачётные.
    const per = pack.rounds.map((_, ri) => baseRoundScore(pack, ri, t.id, answers))
    // та же корректировка, что в computeTotals — применяется ПОСЛЕ, чтобы
    // не трогать каждую ветку механики выше по отдельности. per[ri] уже
    // существует для каждого раунда (индексы не пропускаются, см. коммент
    // у вызова в pages/host/ScoreboardScreen.tsx).
    pack.rounds.forEach((round, ri) => {
      const adj = manualAdjustment(ri, t.id, answers)
      if (adj) per[ri] = (per[ri] ?? 0) + adj
      const pen = stakesPenaltyOf(pack, round, ri, t.id, answers)
      if (pen) per[ri] = (per[ri] ?? 0) + pen
    })
    map.set(t.id, per)
  }
  return map
}
