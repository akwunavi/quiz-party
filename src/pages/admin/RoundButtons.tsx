import { isPackAudioVideo } from '../../lib/packMediaKind'
import { MainButton } from './Dock'
import { Hint, useHint } from '../../components/Hint'
import { gotoQuestion, revealAnswer, startCounting, showScoreboard, startTimer, repeatTimer } from '../../lib/gameActions'
import { runHostAction } from '../../lib/actionStatus'
import { screenFrom } from '../../lib/navGuard'
import { type RoundProps } from './useRoundNavigation'

type Props = RoundProps & {
  navHint: ReturnType<typeof useHint>
  advance: () => void
  goBack: () => void
  isInteractive: boolean
  isAnagram: boolean
  paperMode: boolean
}

export function RoundButtons({ pack, round, gameState, navHint, advance, goBack,
  isInteractive, isAnagram, paperMode }: Props) {
  const { phase, question_index: step } = gameState
  const isFourPics = round.mechanic === 'four_pics'
  const manualReveal=phase==='question'&&!isInteractive&&!isAnagram&&round.mechanic!=='sprint'&&round.answers_reveal==='after_question'&&!gameState.reveal
  const isSprint = round.mechanic === 'sprint'
  // «3 попытки» ждут timer_started_at для первой фазы, «120 секунд» — для всего слайда.
  const timerQuestion = phase === 'question' && (!isInteractive || isFourPics) ? round.questions[step] : undefined
  const awaitingTimer = !!timerQuestion && paperMode && !gameState.timer_started_at
    && !(isAnagram && gameState.reveal)
  const needsPaperStart = awaitingTimer && (isSprint || isFourPics || !(timerQuestion.media.question ?? []).some(isPackAudioVideo))
  return <>
        {/* Назад / Повтор вопроса / Дальше — теперь один ряд, а не два разных
            (раньше «Повтор» жил в отдельной группе вместе с «Табло» и
            «Показать ответ», которые на самом экране вопроса не нужны —
            обычный маршрут и так доводит до разбора кнопкой «Дальше»). */}
        {!isInteractive && !(isSprint && phase === 'question') && phase !== 'show_answers'
          && phase !== 'info' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={goBack} hidden={phase==='round_intro'||phase==='intro'}>← Назад</button>
            {(timerQuestion || phase === 'answer_time') && (
              <button className="adm-btn" onClick={() => isAnagram && phase === 'question' && gameState.reveal
                // «Скрэмбл»: после показа ответа повтор ломает гонку (таймер
                // при показанном ответе, сдвиг shown_at) — объяснить, не писать
                ? navHint.show('Ответ уже показан — повтор этого вопроса невозможен')
                : runHostAction('повтор вопроса', () =>
                  repeatTimer(gameState, timerQuestion ? `q-${timerQuestion.id}` : undefined))}
                title="Заново запустить таймер на этом же вопросе">↻ ПОВТОР ВОПРОСА</button>
            )}
            {/* На бумаге вопрос читает ведущий вслух — «Дальше» неактивна,
                пока не нажата «▶ ПРОЧИТАЛ» ниже: иначе можно проскочить
                вопрос, ни разу не пустив по нему время. */}
            {/* показанный вопрос «Скрэмбла» (в т.ч. возвращённый «Назад») на
                бумаге таймера не имеет — «Дальше» не блокируем */}
            <MainButton inline={needsPaperStart} className="adm-btn primary" onClick={() => {
              // серая кнопка молчит — вместо неё живая, которая говорит, чего не хватает (CLAUDE.md §4)
              if (needsPaperStart)
                return navHint.show('Сначала прочитайте вопрос залу и нажмите «Запустить таймер»')
              if (awaitingTimer) return navHint.show('Дождитесь запуска медиа на проекторе')
              if(manualReveal)return runHostAction('показ ответа',()=>revealAnswer(screenFrom(gameState)))
              advance()
            }}>
              {phase === 'answer_time' ? 'К ОТВЕТАМ →'
                : phase==='recap'?'Пропустить повтор':manualReveal || (isAnagram && phase === 'question' && !gameState.reveal) ? 'Показать ответ' : 'Дальше'}
            </MainButton>
          </div>
        )}
        {/* Слайд-брифинг — отдельный, ВНЕ гейта !isInteractive: слайд может
            стоять перед любым раундом, в том числе перед «Своей игрой» или
            блицем, у которых своя раскладка ниже. «Назад» здесь не кнопка:
            у слайда нет своего определённого «предыдущего места» (слайд
            перед раундом 3 мог прийти и с табло раунда 2, и с перерыва) —
            молчаливая кнопка хуже отсутствующей. */}
        {phase === 'info' && (
          <div className="adm-row-btns">
            <MainButton className="adm-btn primary" onClick={advance}>ДАЛЬШЕ →</MainButton>
          </div>
        )}
        {isInteractive && phase === 'round_intro' && (
          <MainButton className="adm-btn primary"
            onClick={() => runHostAction('начало раунда', () => gotoQuestion(0, screenFrom(gameState)))}>НАЧАТЬ РАУНД →</MainButton>
        )}
        {/* Интерактивный раунд уже закончился и мы на табло/перерыве: пульта
            механики тут нет, а обычный ряд Назад/Дальше спрятан гейтом
            !isInteractive — без этой строки с табло после «Своей игры»,
            мелодии, блица и скачек не было НИ ОДНОЙ кнопки вперёд. */}
        {isInteractive && phase !== 'round_intro' && phase !== 'question'
          && phase !== 'info' && phase !== 'show_answers' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={goBack} hidden={phase==='round_intro'||phase==='intro'}>← Назад</button>
            <MainButton className="adm-btn primary" onClick={advance}>ДАЛЬШЕ →</MainButton>
          </div>
        )}
        {/* ── ИГРА В БАРЕ: вопрос читает ведущий, старт — по кнопке ──
            На бумаге проектор молчит и время не идёт, пока не нажата эта
            кнопка: сначала человек с микрофоном читает вопрос залу, и только
            потом включаются таймер, музыка и звук вопроса. НО если у вопроса
            есть своё аудио/видео — оно само «читает» вопрос залу, кнопка не
            нужна вовсе: таймер и трек стартуют сами (HostScreen.tsx:
            QuestionAudio), как в обычном режиме. */}
        <Hint text={navHint.text} />
        {needsPaperStart && (
          <MainButton className="adm-btn primary adm-start-question"
            onClick={() => runHostAction('запуск таймера', () => startTimer({
              gameId: gameState.game_id, roundNumber: gameState.round_number,
              questionIndex: gameState.question_index, questionRef: `q-${timerQuestion.id}`,
            }))}
            title="Прочитал вопрос залу — пускаем время, музыку и звук вопроса">
            Запустить таймер
          </MainButton>
        )}
        {/* Табло / Показать ответ вручную — на самой раскладке вопроса и
            ответа их убрали (см. выше), но на «времени ответов» и повторе
            слайдами оставляем как раньше: до этих экранов редизайн ещё не
            дошёл, отдельным заходом макетов после игры. У интерактивных
            механик (блиц/скачки/своя игра/мелодия/спринт) эта пара тоже
            была лишней — реагировать на «Показать ответ» там нечему. На
            фазе «info» (слайд-брифинг) — тоже нечего показывать/оценивать,
            эти кнопки там просто лишние. */}
        {!isInteractive && !isSprint && (phase === 'answer_time' || phase === 'recap'
          || ((phase === 'scoreboard' || phase === 'break') && paperMode && gameState.round_number + 1 >= pack.rounds.length)) && (
          <div className="adm-row-btns">
            {/* «Табло» вручную — только там, где оно действительно может понадобиться посреди маршрута:
                на «времени ответов» и повторе. «Показать ответ» отсюда убран: на этих экранах ответа нет,
                а нажатие писало reveal впустую (разбор открывается своей кнопкой на самом разборе). */}
            {(phase === 'answer_time' || phase === 'recap') && (
              <button className="adm-btn" onClick={() => runHostAction('показ табло', () => showScoreboard(screenFrom(gameState)))}>ТАБЛО</button>
            )}
            {/* «Подсчёт» уводит на заставку, из которой пути назад в раунд
                нет — только вперёд, к финалу. Нужна ровно один раз, после последнего раунда на бумаге. */}
            {paperMode && gameState.round_number + 1 >= pack.rounds.length && (
              <button className="adm-btn" onClick={() => runHostAction('заставка подсчёта', () => startCounting(screenFrom(gameState)))}
                title="Заставка «считаем баллы» на проекторе">⏳ ПОДСЧЁТ</button>
            )}
          </div>
        )}
  </>
}
