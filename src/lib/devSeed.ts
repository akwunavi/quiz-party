import { jeopardyRef } from './jeopardyRef'
import { room } from './transport'
import { registerTeam } from './gameActions'
import { computeTotals } from './totals'
import { answersOfTeam, expectedMaze, expectedStakesBase, expectedStakesPenalty, remapStakesRef } from './devSeedCheck'
// только генерация ответов сида; сверка ниже считает гонку своим кодом
import { anagramTemplate, anagramTiles } from './anagram'
import { mazeSeedRows } from './mazeSeed'
import type { LoadedPack } from './packLoader'
import type { Answer, Question, JeopardyTheme } from '../types/quiz'

// ═══ СИД ДЛЯ РЕПЕТИЦИЙ (только с ?dev=1 в адресе) ═══
//
// Перенос devSeed из старого проекта под новую схему. Идея та же: прогнать
// любой раунд за минуту, без регистрации с телефонов и ручного ввода.
// Переписан, а не скопирован: там были ключи вида `r4-q0-1`, номер раунда
// зашит числом, а тип вопроса определялся по наличию полей. У нас ключи
// `q-<uuid>` и `q-t<раунд>-<плитка>`, тип лежит в `answer.mode`, механик
// больше, добавились кроссворд и ребусы.
//
// Что сохранено из старого по смыслу:
//  • ответы форматно-осознанные — под каждый mode валидный ответ;
//  • перекос ~65% в сторону верного: проверяются обе ветки, ✓ и ✗;
//  • ставки по правилам механики;
//  • upsert пачками, повторный запуск перезаписывает и не плодит дублей;
//  • трогаются ТОЛЬКО демо-команды, отобранные по именам.
//
// Данные репетиции сохраняются в текущей игре. Новая игра не удаляет их из истории.


const DEMO_NAMES = ['Тест-1', 'Тест-2', 'Тест-3']
const DEMO_COLORS = ['#14b8a6', '#f43f5e', '#eab308']
const BATCH = 50

// Режим репетиции ЛИПКИЙ и не зависит от адреса.
// Раньше он читался только из строки запроса, а при выборе комнаты адрес
// пересобирается (`#/admin?room=<uuid>`) — флаг терялся, и панель исчезала
// ровно в тот момент, когда становилась нужна.
// Хранение в localStorage, а не в sessionStorage: комнату часто открывают
// в новой вкладке, а sessionStorage у каждой вкладки свой.
const DEV_KEY = 'qp-dev'
export function isDevMode(): boolean {
  if (typeof window === 'undefined') return false
  const href = window.location.href
  try {
    if (href.includes('dev=0')) { localStorage.removeItem(DEV_KEY); return false }
    if (href.includes('dev=1')) { localStorage.setItem(DEV_KEY, '1'); return true }
    return localStorage.getItem(DEV_KEY) === '1'
  } catch {
    return href.includes('dev=1')
  }
}

/** Выключить режим кнопкой — править адрес руками неудобно. */
export function disableDevMode() {
  try { localStorage.removeItem(DEV_KEY) } catch { /* приватный режим */ }
}

export const isDemoTeam = (t: { name: string }) => DEMO_NAMES.includes(t.name)

/** Создать демо-команды, которых ещё нет в этой игре. */
export async function seedTeams(gameId: string): Promise<number> {
  const existing = await room.listTeams(gameId)
  const have = new Set(existing.map(t => t.name))
  let created = 0
  for (let i = 0; i < DEMO_NAMES.length; i++) {
    if (have.has(DEMO_NAMES[i])) continue
    await registerTeam(DEMO_NAMES[i], DEMO_COLORS[i], gameId)
    created++
  }
  return created
}

const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)]
const shuffle = <T,>(a: T[]): T[] => [...a].sort(() => Math.random() - 0.5)
/** «Скорее верно»: смесь, а не «все правильно» и не «всё наугад». */
const lucky = () => Math.random() < 0.65

const WRONG_TEXT = ['не знаем', 'вариант наугад', 'тестовый ответ', '42']

/** Ответ под формат вопроса. Возвращает и текст, и признак «задумано верным» —
 *  второй нужен, чтобы независимо посчитать ожидаемые баллы. */
function genAnswer(q: Question, correct: boolean): string {
  const a = q.answer
  switch (a.mode) {
    case 'choice':
      if (correct) return a.correct_choice
      return pick(a.choices.filter(c => c.key !== a.correct_choice).map(c => c.key))
        ?? a.correct_choice
    case 'order':
      if (correct) return a.correct_order
      return shuffle(a.correct_order.split('')).join('')
    case 'match':
      if (correct) return a.correct_pairs.join(',')
      return shuffle(a.correct_pairs).join(',')
    case 'crossword_word':
      return correct ? a.word : shuffle(a.word.split('')).join('')
    case 'anagram':
      // неверно — буквы как лежат на плитках (перемешивание заведомо не
      // совпадает с фразой, это проверяет редактор)
      return correct ? a.phrase : anagramTiles(anagramTemplate(a.phrase).letters, a.order).join('')
    case 'free_text': {
      const first = (a.correct ?? '').split(' / ')[0]?.trim()
      if (correct && first && first !== '—') return first
      return pick(WRONG_TEXT)
    }
    default:
      return pick(WRONG_TEXT)
  }
}

type Row = {
  team_id: string; game_id: string; question_ref: string
  round_number: number; answer_text: string; is_correct?: boolean | null
  stake?: number; updated_at: string
}

/** Заполнить ответы демо-команд для указанного раунда.
 *  Возвращает строки — по ним же считается ожидаемая сумма. */
export async function seedRoundAnswers(
  pack: LoadedPack, roundNumber: number, gameId: string,
): Promise<{ rows: number; teams: number }> {
  const round = pack.rounds[roundNumber]
  if (!round) return { rows: 0, teams: 0 }

  const allTeams = await room.listTeams(gameId)
  const demo = allTeams.filter(isDemoTeam)
  if (demo.length === 0) return { rows: 0, teams: 0 }

  const rows: Row[] = []
  const now = () => new Date().toISOString()

  if (round.mechanic === 'jeopardy') {
    // «Своя игра»: ответ на каждую плитку, ключ — сквозной номер.
    // Оценку ведущего проставляем сразу: без is_correct балл равен нулю,
    // и проверять было бы нечего.
    const themes = (round.settings as { themes?: JeopardyTheme[] }).themes ?? []
    let flat = 0
    for (const theme of themes) {
      for (const tile of theme.tiles ?? []) {
        for (const team of demo) {
          const ok = lucky()
          rows.push({
            team_id: team.id, game_id: gameId,
            question_ref: jeopardyRef(roundNumber, flat), round_number: roundNumber,
            answer_text: ok ? (tile.correct ?? 'ответ') : pick(WRONG_TEXT),
            is_correct: ok, updated_at: now(),
          })
        }
        flat++
      }
    }
  } else if (round.mechanic === 'melody_duel') {
    // «Дуэль мелодий» (10.130): исход матча — строка `q-duel-<раунд>-<трек>` на отвечавшую команду (is_correct + stake = очки: 2 первой
    // верно, 1 второй верно). Репетиция играет «матч» на каждый трек: пара соседних демо-команд по кругу, первая угадывает с шансом
    // (2 очка), иначе пробует вторая (1 очко). Ставки с телефонов (`-bid`) не пишем — подсчёт их не читает.
    const tracks = round.questions.filter(q => !q.hidden)
    tracks.forEach((_, ti) => {
      if (demo.length < 2) return
      const first = demo[ti % demo.length], second = demo[(ti + 1) % demo.length]
      const ref = `q-duel-${roundNumber}-${ti}`
      const okFirst = lucky()
      rows.push({ team_id: first.id, game_id: gameId, question_ref: ref, round_number: roundNumber,
        answer_text: okFirst ? 'верный ответ' : pick(WRONG_TEXT), is_correct: okFirst, ...(okFirst ? { stake: 2 } : {}), updated_at: now() })
      if (!okFirst) {
        const okSecond = lucky()
        rows.push({ team_id: second.id, game_id: gameId, question_ref: ref, round_number: roundNumber,
          answer_text: okSecond ? 'верный ответ' : pick(WRONG_TEXT), is_correct: okSecond, ...(okSecond ? { stake: 1 } : {}), updated_at: now() })
      }
    })
  } else if (round.mechanic === 'maze') {
    // «Лабиринт» (10.139): раунд проигрывается настоящими переходами со случайными вердиктами (`mazeSeedRows`): строка на каждый ход
    // `q-maze-<раунд>-<ход>` и итог команды `q-maze-res-<раунд>` (stake = очки). Играют демо-команды (минимум две).
    rows.push(...mazeSeedRows(round, roundNumber, gameId, demo.map(t => t.id), Math.random, now()))
  } else {
    const stakesPool = (round.settings as { stakesValues?: number[] }).stakesValues
    const questions = round.questions.filter(q => !q.hidden)
    for (const team of demo) {
      // уникальные ставки — своя перетасовка на команду
      const uniq = round.mechanic === 'stakes_unique' && stakesPool
        ? shuffle(stakesPool) : null
      // штраф включён — репетиция «забывает» ставку на одном вопросе у части
      // команд, иначе сверять нечего (маркер закрытия — ниже)
      const penalized = !!(round.settings as { penalizeMissingStakes?: boolean }).penalizeMissingStakes
        && round.mechanic === 'stakes_unique'
      const forgetIdx = penalized && questions.length > 0 && Math.random() < 0.6
        ? Math.floor(Math.random() * questions.length) : -1
      questions.forEach((q, qi) => {
        const ok = lucky()
        const row: Row = {
          team_id: team.id, game_id: gameId,
          question_ref: `q-${q.id}`, round_number: roundNumber,
          answer_text: genAnswer(q, ok), is_correct: ok, updated_at: now(),
        }
        if (uniq) { if (qi !== forgetIdx) row.stake = uniq[qi % uniq.length] }
        // свободные ставки: команды ставят не всегда
        else if (stakesPool && Math.random() < 0.4) {
          row.stake = pick(stakesPool.filter(v => v > 0))
        }
        // «3 попытки»: балл зависит от фазы последнего ответа — сид
        // разбрасывает случайно по всем трём, как в реальной игре
        else if (round.mechanic === 'four_pics') {
          row.stake = pick([1, 2, 3])
        }
        rows.push(row)
      })
      if (round.mechanic === 'stakes_unique'
        && (round.settings as { penalizeMissingStakes?: boolean }).penalizeMissingStakes) {
        // раунд «закрыт»: штраф начисляется (маркер пишет репетиция за пульт)
        rows.push({
          team_id: team.id, game_id: gameId, question_ref: `q-adjust-stk-${roundNumber}`,
          round_number: roundNumber, answer_text: '', stake: 0, is_correct: true, updated_at: now(),
        })
      }
    }
  }

  for (let i = 0; i < rows.length; i += BATCH) {
    await room.upsertAnswers(rows.slice(i, i + BATCH))
  }
  return { rows: rows.length, teams: demo.length }
}

// ── Сверка начислений ───────────────────────────────────────────────────
// Главное, чего в старом devSeed не было. Считаем ожидаемую сумму
// НЕЗАВИСИМО от totals.ts — прямо по правилам механики — и сравниваем.
// Если расчёт разъедется, это видно здесь, а не на игре при гостях.

export type CheckRow = {
  team: string; expected: number; actual: number; diff: number
}

/** Ожидаемые баллы команды за раунд, посчитанные «руками». */
function expectedForRound(
  round: LoadedPack['rounds'][number], roundNumber: number,
  teamId: string, answers: Answer[], playMode?: string,
): number {
  if (round.off_scoreboard) return 0
  // служебные строки (q-adjust-*, q-paper-*, q-blitz) — не ответы команд;
  // раньше q-adjust-* считались верными ответами (10.85, devSeedCheck.ts)
  const mine = answersOfTeam(answers, teamId, roundNumber)

  if (round.mechanic === 'jeopardy') {
    const themes = (round.settings as { themes?: JeopardyTheme[] }).themes ?? []
    const values: number[] = []
    for (const t of themes) for (const tile of t.tiles ?? []) values.push(Number(tile.value) || 0)
    let sum = 0
    for (const a of mine) {
      // Ключ разбираем ЗДЕСЬ своим выражением, а не общей функцией: сверка
      // обязана оставаться независимой от кода подсчёта. Форм две — с номером
      // раунда (`q-t<раунд>-<плитка>`) и старая, без него.
      const m = /^q-t(?:\d+-)?(\d+)$/.exec(a.question_ref)
      if (m && a.is_correct === true) sum += values[Number(m[1])] ?? 0
    }
    return sum
  }

  // Правила по механикам записаны СЛОВАМИ из описания раунда, а не срисованы
  // с кода подсчёта — в этом весь смысл сверки. Первая же версия считала
  // «балл за верный ответ» для всех, и тесты сразу показали расхождение:
  // у спринта два балла за вопрос и бонус за полный ответ, у ставок к верной
  // ставке добавляется единица, а неверная вычитается.
  const s = round.settings as {
    stakesValues?: number[]; pointsPerQuestion?: number; allCorrectBonus?: number
  }
  const graded = mine.filter(a => a.is_correct !== null)
  const right = graded.filter(a => a.is_correct === true)

  switch (round.mechanic) {
    case 'sprint': {
      const per = s.pointsPerQuestion ?? 2
      const bonus = s.allCorrectBonus ?? 5
      const total = round.questions.filter(q => !q.hidden).length
      const all = total > 0 && right.length === total && graded.length === total
      return right.length * per + (all ? bonus : 0)
    }
    case 'stakes_unique': {
      // верно: ставка + 1, неверно: минус ставка; штраф за непоставленные
      // ставки (если включён у раунда) — независимо, devSeedCheck.ts
      const base = expectedStakesBase(mine)
      if (!(round.settings as { penalizeMissingStakes?: boolean }).penalizeMissingStakes
        || playMode === 'paper') return base
      return base - expectedStakesPenalty({
        questionIds: round.questions.filter(q => !q.hidden).map(q => q.id),
        stakesValues: (round.settings as { stakesValues?: number[] }).stakesValues ?? [0, 1, 2, 3, 4, 5],
        roundIndex: roundNumber, teamId, answers,
      })
    }
    case 'stakes_free':
      // со ставкой: верно +3, неверно −2; без ставки: 1 / 0
      return graded.reduce((acc, a) => {
        const st = Number(a.stake ?? 0)
        if (st > 0) return acc + (a.is_correct ? st + 1 : -st)
        return acc + (a.is_correct ? 1 : 0)
      }, 0)
    case 'melody':
      // балл записан в stake при оценке ведущим; «звёздный» множитель ×N (10.88) уже внутри stake
      // (gradeMelody применяет его на свежем состоянии), поэтому здесь сумма — как была
      return right.reduce((acc, a) => acc + Number(a.stake ?? 0), 0)
    case 'melody_duel':
      // правило словами (независимо от scoring.ts): исход матча записан строкой `q-duel-<раунд>-<трек>`; верно — очки из ставки
      // строки (2 — первая команда матча, 1 — вторая), неверно/не проверено — 0. Строки ставок (`…-bid`) не считаются.
      return right.filter(a => /^q-duel-\d+-\d+$/.test(a.question_ref)).reduce((acc, a) => acc + (Number(a.stake) === 2 ? 2 : 1), 0)
    case 'blitz': {
      // Для сверки восстанавливаем баллы по объявленному месту независимо
      // от stake в итоговой строке и функций расчёта блица.
      const rows = answers.filter(a => a.team_id === teamId && a.round_number === roundNumber)
      const result = rows.find(a => a.question_ref === `q-blitz-${roundNumber}`)
        ?? rows.find(a => a.question_ref === 'q-blitz')
      const place = Number(/^место (\d+)$/.exec(result?.answer_text ?? '')?.[1])
      return place > 0 ? ([10, 7, 5][place - 1] ?? 3) : 0
    }
    case 'maze':
      // правило словами (независимо от maze.ts/totals.ts), см. expectedMaze в devSeedCheck.ts
      return expectedMaze(round.settings, roundNumber, teamId, answers)
    case 'four_pics':
      // правило словами (независимо от scoring.ts): верный ответ даёт
      // 2 балла при stake=1 (фаза 1), 1 балл при stake=2 (фаза 2),
      // 0.5 при stake=3 (фаза 3); неверный или неоценённый — 0
      return right.reduce((acc, a) => {
        const st = Number(a.stake ?? 0)
        return acc + (st === 1 ? 2 : st === 2 ? 1 : st === 3 ? 0.5 : 0)
      }, 0)
    case 'crossword':
      // по баллу за каждое верно угаданное слово
      return right.length
    case 'anagram': {
      // «Скрэмбл», правила словами (независимо от totals.ts/anagram.ts):
      // обычный — pointsPerQuestion (1) за каждый ответ, отмеченный верным;
      // гонка — по каждому вопросу балл получает ровно одна команда: та, чей
      // верный ответ пришёл на сервер раньше (accepted_at, без него —
      // updated_at; при равенстве — меньший updated_at, затем меньший id
      // команды). На бумаге гонки нет — считается как обычный.
      const pts = (round.settings as { pointsPerQuestion?: number }).pointsPerQuestion ?? 1
      const raceMode = (round.settings as { mode?: string }).mode === 'race' && playMode !== 'paper'
      if (!raceMode) return right.length * pts
      // время сравниваем с микросекундами: у Postgres их 6 знаков
      const micros = (iso?: string) => {
        if (!iso) return Infinity
        const frac = /\.(\d{4,6})/.exec(iso)?.[1] ?? ''
        return Date.parse(iso) * 1000 + Number((frac.slice(3) + '000').slice(0, 3))
      }
      let won = 0
      for (const q of round.questions) {
        const ref = `q-${q.id}`
        const firstRight = answers
          .filter(a => a.question_ref === ref && a.round_number === roundNumber && a.is_correct === true)
          .sort((x, y) =>
            (micros(x.accepted_at ?? x.updated_at) - micros(y.accepted_at ?? y.updated_at))
            || (micros(x.updated_at) - micros(y.updated_at))
            || (x.team_id < y.team_id ? -1 : x.team_id > y.team_id ? 1 : 0))[0]
        if (firstRight?.team_id === teamId) won += pts
      }
      return won
    }
    case 'thematic_x2': {
      // Финальный вопрос помечен флагом is_final_question в редакторе —
      // «последний по счёту» тут НЕ подходит. Своих баллов он не приносит,
      // он только решает, удваивать ли весь раунд.
      const fin = round.questions.find(q => q.is_final_question)
      const base = right.filter(a => !fin || a.question_ref !== `q-${fin.id}`).length
      const finOk = fin
        ? mine.some(a => a.question_ref === `q-${fin.id}` && a.is_correct === true)
        : false
      return finOk ? base * 2 : base
    }
    default:
      return right.length
  }
}

/** Сверить один раунд: ожидание против того, что даёт боевой подсчёт. */
export async function checkRoundScoring(
  pack: LoadedPack, roundNumber: number, gameId: string,
): Promise<CheckRow[]> {
  const [teamsData, answersData] = await Promise.all([
    room.listTeams(gameId),
    room.listAnswers(gameId),
  ])
  const teams = teamsData.filter(isDemoTeam)
  const answers = answersData
  const round = pack.rounds[roundNumber]
  if (!round) return []

  // боевой подсчёт по пакету из ОДНОГО этого раунда — так в сумму
  // не попадут баллы остальных раундов
  const onePack = { ...pack, rounds: [round] } as LoadedPack
  const oneRoundAnswers = answers.filter(a => a.round_number === roundNumber)
    .map(a => ({ ...a, round_number: 0, question_ref: remapStakesRef(a.question_ref, roundNumber) }))
  const actual = computeTotals(onePack, teams, oneRoundAnswers)

  return teams.map(t => {
    const expected = expectedForRound(round, roundNumber, t.id, answers, pack.settings?.play_mode)
    const got = actual.get(t.id) ?? 0
    return { team: t.name, expected, actual: got, diff: +(got - expected).toFixed(2) }
  })
}

/** Удалить ответы и команды сида. Полный сброс игры делает это сам —
 *  кнопка нужна, когда репетируешь несколько раз подряд в одной игре. */
export async function clearSeed(gameId: string): Promise<number> {
  const teams = await room.listTeams(gameId)
  const demo = teams.filter(isDemoTeam)
  if (demo.length === 0) return 0
  const ids = demo.map(t => t.id)
  await room.deleteAnswers({ team_id_in: ids })
  await Promise.all(ids.map(id => room.deleteTeam(id)))
  return demo.length
}
