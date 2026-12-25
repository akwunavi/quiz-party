import { csvCell, matchLines } from './exportCells'
import { displayRoundNumber, type LoadedPack } from './roundMeta'
import type { Answer, Team } from '../types/quiz'

// ═══ ВЫГРУЗКА ОТВЕТОВ КОМАНД ПО РАУНДАМ (для апелляций) ═══
// Отдельно от exportCsv.ts (тот выгружает СОДЕРЖИМОЕ пакета — вопросы и
// правильные ответы, без игры) — здесь то, что реально прислали команды
// за конкретную игру: кто что ответил, что решил ведущий, когда. Нужна
// сразу после спорного момента, поэтому доступна в любой фазе игры (см.
// AdminPage.tsx:ResultsPanel), а не только в финале.
//
// Полного маппинга «ref → вопрос» нет только у нестандартных механик
// («Своя игра», мелодия, блиц, скачки, бумага, ручная коррекция) — там
// ответы не привязаны к question_id, а к плитке/треку/раунду целиком.
// Такие строки остаются в выгрузке (это тоже часть истории начисления
// баллов), просто с читаемой пометкой вместо текста вопроса.

function correctAnswerText(q: LoadedPack['rounds'][number]['questions'][number]): string {
  const a = q.answer
  if (a.mode === 'match') return matchLines(a).join(' · ')
  if (a.mode === 'order') return a.display?.join(' · ').trim() || a.correct_order
  if (a.mode === 'free_text') return (Array.isArray(a.display) ? a.display.join(' · ') : a.display)?.trim() || a.correct
  if (a.mode === 'choice') return a.display?.trim() || a.correct_choice
  if (a.mode === 'crossword_word') return a.word
  if (a.mode === 'anagram') return a.phrase
  return a.display || '—'
}

function describeSpecialRef(ref: string, text?: string | null): string {
  if (ref === 'q-blitz') return 'Блиц — итог раунда'
  if (ref.startsWith('q-paper-wager-')) return 'Последняя тема — вклад в финале'
  if (ref.startsWith('q-paper-spy-')) return 'Шпион — итог блока'
  if (ref.startsWith('q-spy-')) return 'Шпион — выбор команды, трек ' + (Number(ref.split('-').slice(-3)[0])+1)
  if (ref.startsWith('q-paper-')) return 'Бумажные баллы'
  // штраф за ставки (10.85): маркер закрытия раунда и отмена штрафа — не коррекция очков
  if (ref.startsWith('q-adjust-stkoff-')) return 'Штраф за ставки — решение ведущего (waive = не штрафовать, keep = вернуть)'
  if (ref.startsWith('q-adjust-stk-'))
    return text === 'open' ? 'Штраф за ставки — раунд снова принимает ответы (штрафа нет)' : 'Штраф за ставки — раунд закрыт (размер считается из ответов)'
  if (ref.startsWith('q-adjust-')) return 'Ручная коррекция'
  if (ref.startsWith('q-race-')) return 'Скачки — ставка'
  // «Лабиринт» (10.139): итог команды (ставка = очки раунда), выбор двери с телефона, ответ на ходу
  if (ref.startsWith('q-maze-res-')) return 'Лабиринт — итог команды (очки раунда — в «ставке»)'
  if (/^q-maze-\d+-\d+-door$/.test(ref)) return 'Лабиринт — выбор двери'
  if (/^q-maze-\d+-\d+$/.test(ref)) return 'Лабиринт — ответ на ходу'
  if (ref.startsWith('q-mel-') && ref.endsWith('-bid')) return 'Мелодия — заявка (сек.)'
  if (ref.startsWith('q-mel-')) return 'Мелодия — трек'
  if (/^q-t\d/.test(ref)) return 'Своя игра — плитка'
  return ref
}

function verdictText(v: boolean | null): string {
  return v === true ? 'верно' : v === false ? 'неверно' : 'не оценено'
}

/** @param shownAt `question_ref → shown_at` из таблицы question_shown (см.
 *  миграцию 0009) — момент, когда ведущий запустил таймер вопроса. Вместе с
 *  answers.created_at даёт скорость ответа команды. Необязательный: без
 *  него колонки тайминга просто остаются пустыми (старые игры, до миграции,
 *  или строки с нестандартным question_ref, для которых показа не было). */
export function exportAnswersCsv(
  pack: LoadedPack, teams: Team[], answers: Answer[], shownAt?: Map<string, string>,
): string {
  const teamName = new Map(teams.map(t => [t.id, t.name]))

  const roundNumber = (index: number) => pack.rounds[index] ? displayRoundNumber(pack, index) : String(index + 1)
  const questionByRef = new Map<string,
    { text: string; correct: string; roundLabel: string; roundIndex: number }>()
  pack.rounds.forEach((r, ri) => {
    const roundLabel = r.title_lines.join(' ') || `Раунд ${roundNumber(ri)}`
    r.questions.forEach(q => {
      questionByRef.set(`q-${q.id}`,
        { text: q.question_text, correct: correctAnswerText(q), roundLabel, roundIndex: ri })
    })
  })
  const roundLabelByIndex = new Map(
    pack.rounds.map((r, ri) => [ri, r.title_lines.join(' ') || `Раунд ${roundNumber(ri)}`]))

  // По раунду, затем по команде — апелляцию по конкретному раунду ищут
  // именно так, а не листают всю выгрузку подряд.
  const sorted = [...answers].sort((x, y) => {
    const rx = questionByRef.get(x.question_ref)?.roundIndex ?? x.round_number
    const ry = questionByRef.get(y.question_ref)?.roundIndex ?? y.round_number
    if (rx !== ry) return rx - ry
    return (teamName.get(x.team_id) ?? '').localeCompare(teamName.get(y.team_id) ?? '')
  })

  const rows: string[][] = [[
    '№ раунда', 'Раунд', 'Команда', 'Вопрос', 'Ответ команды',
    'Правильный ответ', 'Ставка', 'Вердикт', 'Обновлено',
    'Вопрос показан', 'Ответ отправлен', 'Принят сервером', 'Скорость ответа (сек)',
  ]]
  for (const a of sorted) {
    const q = questionByRef.get(a.question_ref)
    const roundIndex = q?.roundIndex ?? a.round_number
    const roundLabel = q?.roundLabel ?? roundLabelByIndex.get(a.round_number) ?? `Раунд ${a.round_number + 1}`
    const shown = shownAt?.get(a.question_ref)
    // created_at — на старых играх (до миграции 0009) в ответе базы может
    // не быть, тогда скорость посчитать не из чего
    const elapsed = shown && a.created_at
      ? Math.round((new Date(a.created_at).getTime() - new Date(shown).getTime()) / 1000)
      : null
    rows.push([
      roundNumber(roundIndex), roundLabel, teamName.get(a.team_id) ?? '—',
      q?.text ?? describeSpecialRef(a.question_ref, a.answer_text),
      a.answer_text || '—', q?.correct ?? '',
      a.stake != null ? String(a.stake) : '',
      verdictText(a.is_correct),
      a.updated_at ?? '',
      shown ?? '', a.created_at ?? '',
      // серверный момент ПОСЛЕДНЕЙ смены текста (миграция 0015) — по нему
      // считается гонка «Скрэмбла»; пусто, если миграция не прогнана
      a.accepted_at ?? '',
      elapsed != null && elapsed >= 0 ? String(elapsed) : '',
    ])
  }
  // разделитель «;» — Excel с русской локалью ждёт именно его
  return '\uFEFF' + rows.map(r => r.map(csvCell).join(';')).join('\r\n')
}
