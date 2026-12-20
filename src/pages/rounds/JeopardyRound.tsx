import { HostActions } from '../../components/screens/ProjectorControls'
import { Board, Wave, useBoardPage } from '../../theatre/boards/Board'
import { Stage } from '../../theatre/Stage'
import { nyNavEnabled } from '../../ny/config'
// ═══ «Своя игра»: доска тем и плиток ═══
// Вынесено из HostScreen.tsx (9.51, объединение предпросмотра с боевым
// экраном) — импорт оттуда тянул бы весь проектор в чужой чанк, а
// предпросмотру в редакторе нужен ровно этот компонент, не копия.
import { BookTimer } from '../../ny/book/BookTimer'
import { ScrollModal } from '../../ny/book/ScrollModal'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { TileCard } from '../../components/TileCard'
import { AfterRoundNav } from '../../components/AfterRoundNav'
import { setPhase } from '../../lib/gameActions'
import { jeopardyTile, jpOpenTile, jpLocate, jpNextReplay } from '../../lib/jeopardyRef'
import { jeopardyOpened, openJeopardyTile, closeJeopardyTile, showJeopardyAnswer, replayJeopardyTile } from '../../lib/jeopardyActions'
import { mediaUrl } from '../../lib/media'
import { useScrambleReveal } from '../../hooks/useScrambleReveal'
import { useAnswers } from '../../hooks/useAnswers'
import { useGrowFrom } from '../../hooks/useGrowFrom'
import { useTeams } from '../../hooks/useTeams'
import { probeMedia, playSynced, type SyncedHandle } from '../../lib/audioSource'
import { room } from '../../lib/transport'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, JeopardyTheme } from '../../types/quiz'
import type { PreviewCtx } from '../../lib/previewState'
import gsap from 'gsap'
import { isForestTheme } from '../../forest/config'
import { useEntrance } from '../../forest/stage1/common'
import { JeopardyScene, JpPanel, JpVessel, jpBuild, jpSelPos, JP_NOTE, type JpView, type JpRow } from '../../forest/stage2/Jeopardy'
import { jpLayout } from '../../forest/stage2/layout'

/** Своя игра: доска тем и плиток. Клик по плитке — играет трек, ответ по кнопке.
 *  Открытые плитки гаснут. Тем может быть любое количество (1..6). */
type BoardProps = {
  pack: LoadedPack
  round: LoadedRound
  gameState: GameState
  /** Предпросмотр в редакторе: доска читает состояние из ГОТОВОГО
   *  gameState.melody.jp (не из сети), клики по плиткам ничего не пишут в
   *  живую сессию — иначе редактор портил бы игру, которая идёт прямо
   *  сейчас на другом экране (getRoomId() в браузере один на всё вкладки
   *  этого происхождения, HANDOFF.md). */
  preview?: PreviewCtx
}

/** Своя игра: доска. Тема «Волшебный лес» на проекторе — утверждённая композиция «Цветы цен» (src/forest/stage2),
 *  остальные темы — прежняя сетка плиток. Логика (открыть/закрыть плитку, звук, ответы, оценки) у обеих одна —
 *  useJeopardyBoard/useTileModal ниже; различается только отрисовка. Предпросмотр редактора — всегда прежний вид. */
export function JeopardyBoard(props: BoardProps) {
  if (props.pack.theme === 'theatre') return <TheatreJeopardyBoard {...props} />
  return isForestTheme(props.pack.theme) && !props.preview ? <ForestJeopardyBoard {...props} /> : <ClassicJeopardyBoard {...props} />
}

/** Состояние доски и действия с плитками — общее для обоих видов (перенесено из JeopardyBoard как есть). */
function useJeopardyBoard({ pack, round, gameState, preview }: BoardProps) {
  const themes = (round.settings as { themes?: JeopardyTheme[] }).themes ?? []
  // Открытая плитка живёт в ОБЩЕМ состоянии игры (melody.jp), а не в памяти
  // вкладки: иначе пульт ведущего в телефоне не знает, что плитка открыта, и
  // управлять ей оттуда нечем (8.86). Локальная копия — только на время, пока
  // опрос (2 сек) не принёс запись обратно: без неё модалка открывалась бы с
  // задержкой в пару секунд после клика по плитке.
  const [tileLocal, setTileLocal] = useState<number | null | undefined>(undefined)
  const sharedTile = jpOpenTile(gameState.melody)
  useEffect(() => {
    if (preview) return
    // сервер догнал локальную догадку (или ведущий переключил плитку с
    // телефона) — локальную копию снимаем, дальше правит общее состояние
    if (tileLocal !== undefined && sharedTile === tileLocal) setTileLocal(undefined)
  }, [preview, sharedTile, tileLocal])
  const openTile = preview ? (gameState.melody?.jp?.tile ?? null)
    : (tileLocal !== undefined ? tileLocal : sharedTile)
  // Предсказанный `jp.replay` для ТОЛЬКО ЧТО открытой (ещё не подтверждённой
  // опросом) плитки — тем же способом, что и настоящий переход (jpOpen), см.
  // jpNextReplay. Пока опрос не догнал клик, `gameState.melody` — это ещё
  // состояние ПРЕЖНЕЙ плитки, и его «replay» меньше того, что придёт с
  // сервера через секунду-две. Раньше `TileModal` получал сначала это старое
  // число, а как только опрос доносил настоящее — расценивал скачок как
  // «нажали переслушать» и перезапускал трек с нуля (9.36).
  const predictedReplay = useRef<number | null>(null)
  // Координаты клика по плитке — для перехода "рост из плитки" (Р3).
  // Известны только когда открытие пришло от клика ЗДЕСЬ, на проекторе;
  // если плитку открыли с телефона ведущего (AdminPage), tile совпадёт,
  // но координат нет — модалка входит старым способом (см. 37-tile-card.css).
  const clickOrigin = useRef<{ tile: number; x: number; y: number } | null>(null)
  const tileElRefs = useRef(new Map<number, HTMLElement>())
  // Открытые плитки живут в СЕССИИ, а не в памяти вкладки: после
  // перезагрузки страницы они снова становились доступны, и вопрос можно
  // было сыграть дважды.
  // Отдельное поле сессии. Раньше плитки лежали в completed_rounds — там же,
  // где номера сыгранных раундов. Оно перезаписывается целиком при переходе
  // между раундами, поэтому отметки стирались и плитки снова открывались.
  const fromServer = preview ? [] : jeopardyOpened(gameState)
  // Локальная копия — страховка: если запись в базу не прошла (например,
  // миграция не применена), плитки всё равно гаснут до конца игры, а не
  // делают вид, что ничего не произошло.
  const [openedLocal, setOpenedLocal] = useState<string[]>([])
  const [saveErr, setSaveErr] = useState<string | null>(null)
  const opened = preview ? [] : [...new Set([...fromServer, ...openedLocal])]

  const closeTile = async (tileKey: string) => {
    if (preview) return
    setOpenedLocal([...opened, tileKey])
    setSaveErr(await closeJeopardyTile(gameState, tileKey, opened))
  }

  // Хук — ДО раннего return ниже (иначе число хуков между рендерами
  // «темы пустые / темы заполнены» плавало бы и падало React #310).
  const jpTitleText = round.title_lines.join(' ') || 'СВОЯ ИГРА'
  const jpTitleScrambled = useScrambleReveal(jpTitleText, pack.theme === 'classic')

  /** Открыть плитку по сквозному номеру; `r` — где она на экране (для входа «рост из плитки» прежнего вида). */
  const openAt = (flat: number, r: DOMRect | undefined) => {
    // Предпросмотр: клик по плитке ничего не пишет в живую
    // сессию (та же комната, что у проектора — HANDOFF.md).
    if (preview) return
    // синхронизируем номер открытой плитки с игроками:
    // они шлют ответ по question_index, модалка читает по нему же
    predictedReplay.current = jpNextReplay(gameState.melody)
    clickOrigin.current = r ? { tile: flat, x: r.left + r.width / 2, y: r.top + r.height / 2 } : null
    setTileLocal(flat)
    void openJeopardyTile(gameState, flat)
  }
  /** «Переслушать» для открытой плитки: пока опрос не подтвердил клик (tileLocal ещё не сброшен) — берём
   *  ПРЕДСКАЗАННЫЙ replay, а не «gameState.melody» прежней плитки: иначе как только опрос доносит настоящее (уже
   *  увеличенное) число, эффект в TileModal видит скачок и запускает трек заново (см. коммент у predictedReplay). */
  const replayNonce = !preview && tileLocal !== undefined && predictedReplay.current != null
    ? predictedReplay.current
    : (gameState.melody?.jp?.replay ?? 0)
  const onShowAnswer = () => { if (!preview) void showJeopardyAnswer(gameState) }
  const onReplay = () => { if (!preview) void replayJeopardyTile(gameState) }
  const onClose = (tileKey: string) => { if (preview) return; setTileLocal(null); void closeTile(tileKey) }
  return { themes, openTile, opened, saveErr, clickOrigin, tileElRefs, jpTitleText, jpTitleScrambled, openAt, replayNonce, onShowAnswer, onReplay, onClose }
}

import { BookMelodyCovers } from '../../ny/book/BookMelody'
import { BookTeamCard } from '../../ny/book/BookTeamCard'
function ClassicJeopardyBoard({ pack, round, gameState, preview }: BoardProps) {
  const { themes, openTile, opened, saveErr, clickOrigin, tileElRefs, jpTitleText, jpTitleScrambled, openAt, replayNonce, onShowAnswer, onReplay, onClose } = useJeopardyBoard({ pack, round, gameState, preview })
  if (themes.length === 0) return (
    <div className="host-screen grid-bg">
      <div className="mono-tag">СВОЯ ИГРА</div>
      <p>Темы не заполнены — добавь их в редакторе раунда</p>
      <HostActions>
        <button onClick={() => void setPhase('round_intro')}>← К титулу</button>
      </HostActions>
    </div>
  )

  const rows = Math.max(...themes.map(t => t.tiles.length))
  return (
    <div className="host-screen grid-bg jp-screen">
      <h1 className="neon-title jp-title">
        {pack.theme === 'classic' ? jpTitleScrambled : jpTitleText}</h1>
      <div className="jp-board" style={{
        gridTemplateColumns: `repeat(${themes.length}, minmax(0, 1fr))`,
        gridTemplateRows: `auto repeat(${rows}, minmax(0, 1fr))`,
      }}>
        {saveErr && <div className="jp-save-err">⚠ {saveErr}</div>}
      {pack.theme !== 'ny_book' && themes.map((t, ti) => (
          <div key={`h${ti}`} className="jp-theme-name" style={{ gridColumn: ti + 1, gridRow: 1 }}>
            {t.name || `Тема ${ti + 1}`}
            {t.hint && <span className="jp-theme-hint">{t.hint}</span>}
          </div>
        ))}
        {pack.theme === 'ny_book' && <BookMelodyCovers themes={themes.map(t => ({ name: t.name, tracks: t.tiles }))} played={opened} highlighted={null}
          labelOf={(ti, i) => themes[ti].tiles[i].value} hintOf={ti => themes[ti].hint}
          onPick={preview ? undefined : key => {
            const [ti, i] = key.split('-').map(Number)
            const flat = themes.slice(0, ti).reduce((s, x) => s + x.tiles.length, 0) + i
            openAt(flat, tileElRefs.current.get(flat)?.getBoundingClientRect())
          }}
          setRef={(key, el) => {
            const [ti, i] = key.split('-').map(Number)
            const flat = themes.slice(0, ti).reduce((s, x) => s + x.tiles.length, 0) + i
            if (el) tileElRefs.current.set(flat, el); else tileElRefs.current.delete(flat)
          }} />}
        {pack.theme !== 'ny_book' && themes.map((t, ti) => t.tiles.map((tile, i) => {
          const done = opened.includes(`${ti}-${i}`)
          return (
            // data-c — номер темы для раскраски: у плиток мелодии цвет неона
            // берётся так же. У мелодии всего 4 темы за раз, а в «Своей игре»
            // их бывает 5+ — на 4 цветах пятая колонка повторяла первую.
            <TileCard key={`${ti}-${i}`} kind="jeopardy" done={done} colorIndex={ti % 8}
              flip={!done} label={done ? '·' : tile.value} backLabel={tile.value}
              style={{ gridColumn: ti + 1, gridRow: i + 2 }}
              elRef={el => {
                const flat = themes.slice(0, ti).reduce((s, x) => s + x.tiles.length, 0) + i
                if (el) tileElRefs.current.set(flat, el); else tileElRefs.current.delete(flat)
              }}
              onClick={() => {
                if (preview) return
                const flat = themes.slice(0, ti).reduce((s, x) => s + x.tiles.length, 0) + i
                // rect берём ДО открытия модалки — плитка ещё на месте
                openAt(flat, tileElRefs.current.get(flat)?.getBoundingClientRect())
              }} />
          )
        }))}
      </div>
      <HostActions>
        {/* Кнопка прыгала в следующий раунд НАПРЯМУЮ и обходила общий
            маршрут: табло и перерыв, настроенные для раунда, молча
            пропускались. Именно поэтому после «Своей игры» и мелодии не
            показывалось табло, хотя галочка в редакторе стояла.
            Теперь маршрут считает тот же модуль, что и в админке.
            В предпросмотре не рендерится: кнопка прыгает в СЛЕДУЮЩИЙ
            раунд живой сессии, а не куда-то внутри предпросмотра. */}
        {!preview && <AfterRoundNav pack={pack} gameState={gameState} />}
      </HostActions>
      {openTile != null && (() => {
        // сквозной номер → (тема, плитка): пульт в телефоне знает только его
        const at = jpLocate(themes, openTile)
        if (!at) return null
        const { ti, i: rest, tile } = at
        // Координаты клика — только если ЭТУ плитку открыли отсюда, кликом.
        // Плитка, открытая с телефона ведущего, координат не несёт — рост
        // из точки клика заменяется старым входом модалки (по теме).
        const origin = !preview && clickOrigin.current?.tile === openTile
          ? { x: clickOrigin.current.x, y: clickOrigin.current.y } : null
        return (
          <TileModal packTheme={pack.theme} round={round} gameState={gameState}
            theme={themes[ti]} tile={tile} tileIndex={openTile}
            showAnswer={!!gameState.melody?.jp?.answer}
            replayNonce={replayNonce} origin={origin} preview={preview}
            onShowAnswer={onShowAnswer} onReplay={onReplay}
            onClose={() => onClose(`${ti}-${rest}`)} />
        )
      })()}
    </div>
  )
}

/** Модалка плитки (перенос из старого Round4): автозапуск трека с обратным
 *  отсчётом клипа, живые ответы команд по скорости, ✓/✗, переслушать. */
type TileProps = {
  packTheme?: string
  round: LoadedRound
  gameState: GameState
  theme: JeopardyTheme
  tile: { value: number; audio: string; correct: string }
  /** сквозной номер плитки в раунде */
  tileIndex: number
  /** «Показать ответ» нажато. Общее состояние (melody.jp.answer): нажать
   *  можно и с проектора, и с телефона ведущего — экран один и тот же. */
  showAnswer: boolean
  onShowAnswer: () => void
  /** Счётчик «переслушать»: изменение числа = запустить трек заново. Сам
   *  факт проигрывания состоянием не является, это событие. */
  replayNonce: number
  onReplay: () => void
  onClose: () => void
  /** Координаты клика по плитке (viewport px), если открытие пришло от
   *  клика на проекторе — используется для входа «рост из плитки» (Р3).
   *  null — плитку открыли с телефона ведущего, координат нет, входит по
   *  старому (тематическая анимация без роста). */
  origin: { x: number; y: number } | null
  /** Предпросмотр: трек НЕ запускается вовсе (play() асинхронный — заглушить
   *  после старта не получится, HANDOFF.md), ответы/команды — фиктивные. */
  preview?: PreviewCtx
}

/** Логика открытой плитки — звук с отсчётом, ответы команд, оценки ✓/✗. Перенесено из TileModal как есть: живёт
 *  ровно столько, сколько смонтирован компонент открытой плитки (закрыли — звук глохнет в очистке эффекта). */
function useTileModal({ round, gameState, tile, tileIndex, replayNonce, origin, preview }: TileProps) {
  const clipSeconds = (round.settings as { clipSeconds?: number }).clipSeconds ?? 30
  // одна ручка на текущий трек: она глушит и звук, и отсчёт
  const handleRef = useRef<SyncedHandle | null>(null)
  // Рост из плитки — общий хук (10.136: вынесен без изменения поведения; им же пользуется «Лабиринт»).
  const { modalRef, growVars } = useGrowFrom(origin, tileIndex)
  const [remaining, setRemaining] = useState(clipSeconds)
  const [playing, setPlaying] = useState(false)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const answers = preview ? preview.answers : liveAnswers
  const teams = preview ? preview.teams : liveTeams
  const [audioErr, setAudioErr] = useState<string | null>(null)
  // Оптимистичный вердикт ✓/✗: без него кнопка «включалась» визуально
  // только на следующем опросе useAnswers (раз в 2 сек) — с реальной игры
  // была жалоба «часто приходилось ждать». grade() ничего не обновляет
  // локально, а тянуть интервал опроса ниже (как у блица, 400мс) означало
  // бы просто чаще дёргать базу и всё равно ждать; кладём вердикт в
  // локальную карту СРАЗУ по клику, до ответа сервера, и мержим её поверх
  // данных с сервера при рендере — сервер всё равно догонит на следующем
  // опросе и молча подтвердит то же самое значение.
  const [localGrades, setLocalGrades] = useState<Record<string, boolean>>({})
  useEffect(() => { setLocalGrades({}) }, [tileIndex])

  const play = () => {
    handleRef.current?.stop()
    if (!tile.audio) { setPlaying(false); setAudioErr('у плитки не задан трек'); return }
    setAudioErr(null)
    setRemaining(clipSeconds)
    // Отсчёт запускается ПО ФАКТУ начала звука, а не по нажатию: файл может
    // грузиться несколько секунд, и раньше таймер уходил вперёд.
    // «Переслушать» глушит прошлый трек — наложения быть не может.
    handleRef.current = playSynced(mediaUrl(tile.audio), clipSeconds, {
      onStart: () => setPlaying(true),
      onTick: left => setRemaining(left),
      onEnd: () => setPlaying(false),
      onError: reason => { setPlaying(false); setAudioErr(reason) },
    })
  }
  // Трек запускается при открытии плитки и на каждое «переслушать» — в том
  // числе нажатое с телефона ведущего: там меняется replayNonce, здесь это
  // тот же перезапуск, что и от кнопки на самом проекторе.
  // Предпросмотр: НЕ запускаем звук вовсе (play() асинхронный, «запустить
  // и заглушить» не работает — см. HANDOFF.md).
  useEffect(() => {
    if (preview) return
    play()
    return () => { handleRef.current?.stop() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, tileIndex, replayNonce])

  // Ключ ответа содержит номер раунда, но старые игры писали его без раунда —
  // разбор обеих форм лежит в lib/jeopardyRef.ts, чтобы проектор, телефон и
  // подсчёт читали ответы одинаково.
  const rows = answers
    .filter(a => jeopardyTile(a.question_ref, gameState.round_number) === tileIndex)
    // created_at пишется один раз при вставке и не двигается при правке
    // ведущим (updated_at двигается при КАЖДОЙ оценке ✓/✗ — из-за этого
    // порядок команд прыгал при каждом клике, issue #9). Фолбэк на
    // updated_at — для старых игр до миграции 0009, где created_at может
    // отсутствовать в ответе (см. lib/exportAnswers.ts — тот же приём).
    .sort((x, y) => +new Date(x.created_at ?? x.updated_at) - +new Date(y.created_at ?? y.updated_at))

  const grade = async (id: string, correct: boolean) => {
    if (preview) return
    setLocalGrades(g => ({ ...g, [id]: correct }))
    await room.patchAnswer(id, { is_correct: correct })
  }
  return { modalRef, growVars, remaining, playing, teams, audioErr, localGrades, rows, grade }
}

function TileModal(props: TileProps) {
  const { theme, tile, onClose, packTheme, showAnswer, onShowAnswer, onReplay } = props
  const { modalRef, growVars, remaining, playing, teams, audioErr, localGrades, rows, grade } = useTileModal(props)
  const totalRef = useRef(0); if (remaining > totalRef.current) totalRef.current = remaining
  return (
    <ScrollModal theme={packTheme} kind="jp" load={rows.length > 5 ? 'l' : 'm'} modalRef={modalRef} className={`hud-frame${growVars ? ' qt-grow' : ''}`} style={growVars}>
        <div className="jp-modal-head">
          <div>
            <div className="jp-modal-theme">{theme.name}</div>
            <div className="mono-tag">ПЛИТКА · {tile.value}</div>
          </div>
          {packTheme === 'ny_book'
            ? <div className="jp-count bk-mel-timer"><BookTimer t={{ seconds: Math.max(remaining, totalRef.current), left: remaining, frac: totalRef.current ? Math.max(0, Math.min(1, remaining / totalRef.current)) : 0, low: remaining <= 5, zero: remaining <= 0, running: playing }} /></div>
            : <div className={`jp-count${playing ? ' on' : ''}`}>{String(remaining).padStart(2, '0')}</div>}
        </div>

        {showAnswer && (
          <div className="answer-reveal hud-frame" style={{ padding: '12px 18px' }}>
            <div className="answer-label">ПРАВИЛЬНЫЙ ОТВЕТ</div>
            <div className="answer-main" data-n={(tile.correct ?? '').length <= 14 ? 's' : (tile.correct ?? '').length <= 30 ? 'm' : (tile.correct ?? '').length <= 60 ? 'l' : 'xl'} style={{ fontSize: 'clamp(24px,3vw,40px)' }}>{tile.correct}</div>
          </div>
        )}

        <div className="jp-answers">
          <div className="mono-tag">
            {showAnswer ? 'ОТВЕТЫ (ПО СКОРОСТИ)' : `ОТВЕТИЛИ: ${rows.length}`}
          </div>
          {rows.length === 0 && <div style={{ color: 'var(--dim)' }}>ждём ответы…</div>}
          {rows.map((a, pos) => {
            const team = teams.find(t => t.id === a.team_id)
            // Локальный вердикт побеждает, пока сервер не подтвердил своим
            // опросом — им же он и заменяется, когда придут те же данные.
            const verdict = localGrades[a.id] ?? a.is_correct
            return (
              <div key={a.id} className="jp-answer" style={{
                borderLeft: `3px solid ${verdict === true ? 'var(--ok)' : verdict === false ? 'var(--danger)' : 'var(--dim)'}`,
              }}>
                <span className="pos">#{pos + 1}</span>
                <span className="name" style={{ color: team?.color }}>
                  {packTheme === 'ny_book' ? <BookTeamCard name={team?.name ?? '—'} icon={team?.icon} color={team?.color} ch={40} /> : (team?.name ?? '—')}</span>
                {/* до нажатия «Показать ответ» видно только ФАКТ ответа:
                    иначе зал читает чужие ответы и интрига пропадает */}
                <span className="txt">{showAnswer ? (a.answer_text || '—') : '• • •'}</span>
                {/* оценку можно переставить: раньше кнопки блокировались
                    навсегда, и промах мышью стоил команде баллов */}
                {showAnswer && <>
                  <button className={`jp-grade ok${verdict === true ? ' chosen' : ''}`}
                    onClick={() => void grade(a.id, true)}>✓</button>
                  <button className={`jp-grade no${verdict === false ? ' chosen' : ''}`}
                    onClick={() => void grade(a.id, false)}>✗</button>
                </>}
              </div>
            )
          })}
        </div>

        <div className="jp-modal-foot">
          {!showAnswer && <button onClick={onShowAnswer}>Показать ответ</button>}
          <button className="ghost" onClick={onReplay}>↻ Переслушать</button>
          {audioErr && <div className="jp-audio-err">🔇 {audioErr}
            <button className="ghost" style={{ marginLeft: 10 }}
              onClick={() => void probeMedia(mediaUrl(tile.audio)).then(t => alert(t))}>
              что с файлом?
            </button>
          </div>}
          {/* неоценённый ответ даёт 0 баллов — предупреждаем ДО закрытия плитки */}
          {rows.some(a => (localGrades[a.id] ?? a.is_correct) == null) && (
            <div className="jp-ungraded">
              ⚠ не оценено: {rows.filter(a => (localGrades[a.id] ?? a.is_correct) == null).length}
            </div>
          )}
          <button className="ghost dark" onClick={onClose}>Закрыть плитку</button>
        </div>
    </ScrollModal>
  )
}

// ═══ «Волшебный лес»: «Цветы цен» на настоящей доске ═══
// Та же логика, что у прежнего вида (useJeopardyBoard/useTileModal), отрисовка — сцена из src/forest/stage2.
// Переходы сцены — только картинка: «выбор цены» (~1 с) после открытия плитки и «возврат к доске» (~1,7 с) после
// закрытия. Звук, отсчёт и ответы от них не зависят: компонент открытой плитки смонтирован, пока плитка открыта в
// общем состоянии, как и прежняя модалка. Обновили страницу посреди плитки — сразу её состояние, без «выбора».
const JP_SELECT_MS = 1000, JP_BACK_MS = 1700

function ForestJeopardyBoard(props: BoardProps) {
  const { pack, round, gameState } = props
  const b = useJeopardyBoard(props)
  const { themes, openTile, opened } = b
  const layout = useMemo(() => jpLayout(themes.map(t => t.tiles.length)), [themes])
  const at = openTile == null ? null : jpLocate(themes, openTile)
  const showAnswer = !!gameState.melody?.jp?.answer
  const target: JpView = at ? (showAnswer ? 'reveal' : 'question') : 'board'
  // что показывает сцена: целевое состояние + короткие переходы между ними
  const [view, setView] = useState<JpView>(target)
  const targetRef = useRef(target); targetRef.current = target
  const prevOpen = useRef<number | null>(at ? openTile : null)
  const lastAt = useRef<{ ti: number; i: number } | null>(at ? { ti: at.ti, i: at.i } : null)
  if (at) lastAt.current = { ti: at.ti, i: at.i }
  const openNow = at ? openTile : null
  useEffect(() => {
    const prev = prevOpen.current
    prevOpen.current = openNow
    let t: number | undefined
    if (openNow != null && openNow !== prev) { setView('select'); t = window.setTimeout(() => setView(targetRef.current), JP_SELECT_MS) }
    else if (openNow == null && prev != null) { setView('back'); t = window.setTimeout(() => setView(targetRef.current), JP_BACK_MS) }
    else setView(v => (v === 'select' || v === 'back' ? v : target))
    return () => { if (t) clearTimeout(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openNow])
  // ответ показан/скрыт, пока плитка открыта, — сразу (если не идёт переход)
  useEffect(() => { setView(v => (v === 'select' || v === 'back' ? v : target)) }, [target])

  const selAt = lastAt.current
  const sel = selAt ? jpSelPos(layout, selAt.ti, selAt.i) : { x: 0, y: 0 }
  const selKey = selAt ? `${selAt.ti}-${selAt.i}` : ''
  const intro = useRef(true)
  const { root } = useEntrance(a => a.tl.play(), (tl, q) => {
    jpBuild(tl, q, view, sel, { intro: intro.current })
    intro.current = false
  }, null, [view, themes.length])
  const [n, setN] = useState<number | null>(null)
  useEffect(() => { if (openNow == null) setN(null) }, [openNow])

  if (themes.length === 0) return (
    <div className="host-screen grid-bg">
      <div className="mono-tag">СВОЯ ИГРА</div>
      <p>Темы не заполнены — добавь их в редакторе раунда</p>
      <HostActions>
        <button onClick={() => void setPhase('round_intro')}>← К титулу</button>
      </HostActions>
    </div>
  )

  const total = themes.reduce((s, t) => s + t.tiles.length, 0)
  const keys = new Set(themes.flatMap((t, ti) => t.tiles.map((_, i) => `${ti}-${i}`)))
  const playedN = opened.filter(k => keys.has(k)).length
  const remain = Math.max(0, total - playedN)
  const stOf = (k: string) => {
    if (k === selKey && view === 'select') return 'sel'
    if (k === selKey && (view === 'question' || view === 'reveal')) return 'taken'
    if (k === selKey && view === 'back') return 'done just'
    return opened.includes(k) ? 'done' : 'av'
  }
  const flatOf = (ti: number, i: number) => themes.slice(0, ti).reduce((s, x) => s + x.tiles.length, 0) + i
  return (
    <JeopardyScene rootRef={root} cls={view} view={view} title={b.jpTitleText || 'Своя игра'}
      sub={remain === 0 ? ' · все плитки сыграны' : ` · осталось плиток: ${remain}`}
      themes={themes.map(t => ({ name: t.name || '', hint: t.hint, values: t.tiles.map(x => Number(x.value) || 0) }))}
      layout={layout} stOf={stOf} sel={sel} n={view === 'question' ? n : null}
      onTile={openTile == null && view === 'board' ? (ti, i) => b.openAt(flatOf(ti, i), undefined) : undefined}>
      {b.saveErr && <div className="jp2-err">⚠ {b.saveErr}</div>}
      {at && openTile != null && (
        <ForestTileOpen key={openTile} round={round} gameState={gameState} theme={themes[at.ti]} tile={at.tile} tileIndex={openTile}
          showAnswer={showAnswer} replayNonce={b.replayNonce} origin={null} onShowAnswer={b.onShowAnswer} onReplay={b.onReplay}
          onClose={() => b.onClose(at.key)} packTheme={pack.theme} view={view} onTimer={setN} />
      )}
      {!at && <HostActions>
        {/* кнопки как у прежней доски; на проекторе Леса скрыты стилем (?nav=1 — вернуть) */}
        <AfterRoundNav pack={pack} gameState={gameState} />
      </HostActions>}
    </JeopardyScene>
  )
}

/** Открытая плитка в Лесу: сосуд с отсчётом и панель ответов. Логика — та же useTileModal, что у модалки. */
function ForestTileOpen(props: TileProps & { view: JpView; onTimer: (n: number | null) => void }) {
  const { theme, tile, view, showAnswer, onShowAnswer, onReplay, onClose, onTimer } = props
  const { remaining, playing, teams, audioErr, localGrades, rows, grade } = useTileModal(props)
  useEffect(() => { onTimer(remaining) }, [remaining, onTimer])
  const verdictOf = (a: { id: string; is_correct?: boolean | null }) => localGrades[a.id] ?? a.is_correct ?? null
  const list: JpRow[] = rows.map(a => {
    const team = teams.find(t => t.id === a.team_id)
    // до «Показать ответ» текста ответа в разметке нет вовсе — только факт ответа
    return { key: a.id, name: team?.name ?? '—', color: team?.color, text: showAnswer ? (a.answer_text || '—') : '', verdict: verdictOf(a) }
  })
  // ответ, пришедший уже на экране, и вердикт, поставленный после показа, — проявляются; при входе их проявляет таймлайн сцены
  const panelRef = useRef<HTMLDivElement>(null)
  const seen = useRef<Map<string, boolean | null> | null>(null)
  useLayoutEffect(() => {
    const el = panelRef.current
    const prev = seen.current
    seen.current = new Map(list.map(r => [r.key, r.verdict]))
    if (!el || !prev) return
    for (const r of list) {
      const row = el.querySelector(`[data-k="${r.key}"]`)
      if (!row) continue
      if (!prev.has(r.key)) gsap.fromTo(row, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out' })
      else if (showAnswer && r.verdict != null && prev.get(r.key) !== r.verdict) {
        gsap.fromTo(row.querySelector('.mk'), { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(2.2)' })
        gsap.fromTo(row.querySelector('.pts'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 })
      }
    }
  })
  const ungraded = rows.filter(a => verdictOf(a) == null).length
  const shown = view === 'question' || view === 'reveal'
  return <>
    {shown && <>
      <JpVessel n={view === 'question' ? remaining : null} playing={view === 'question' && playing} />
      <JpPanel panelRef={panelRef} theme={{ name: theme.name, hint: theme.hint }} value={Number(tile.value) || 0} reveal={view === 'reveal'}
        correct={view === 'reveal' ? tile.correct : ''} rows={list} count={rows.length}
        note={<div className="jp2-hint">{audioErr ? `🔇 ${audioErr}` : JP_NOTE}</div>} />
    </>}
    <HostActions className="jp2-actions">
      {/* те же действия, что в прежней модалке; на проекторе Леса скрыты стилем (?nav=1 — вернуть) */}
      {showAnswer && rows.map((a, pos) => {
        const v = verdictOf(a), team = teams.find(t => t.id === a.team_id)
        return <span key={a.id} className="jp2-grade">#{pos + 1} {team?.name ?? '—'}
          <button className={v === true ? '' : 'ghost'} onClick={() => void grade(a.id, true)}>✓</button>
          <button className={v === false ? '' : 'ghost'} onClick={() => void grade(a.id, false)}>✗</button>
        </span>
      })}
      {ungraded > 0 && <span className="jp2-grade">⚠ не оценено: {ungraded}</span>}
      {audioErr && <button className="ghost" onClick={() => void probeMedia(mediaUrl(tile.audio)).then(t => alert(t))}>что с файлом?</button>}
      {!showAnswer && <button onClick={onShowAnswer}>Показать ответ</button>}
      <button className="ghost" onClick={onReplay}>↻ Переслушать</button>
      <button className="ghost dark" onClick={onClose}>Закрыть плитку</button>
    </HostActions>
  </>
}

function TheatreJeopardyBoard(props: BoardProps) {
  const b = useJeopardyBoard(props)
  const { pack, gameState, round, preview } = props
  const { openTile, themes, jpTitleText, replayNonce, onReplay, onShowAnswer } = b
  const at = openTile == null ? null : jpLocate(themes, openTile)
  const nav = !preview && nyNavEnabled()
  if (at && openTile != null) {
    return <TheatreTile key={openTile} title={jpTitleText} paper={pack.settings?.play_mode === 'paper'}
      round={round} gameState={gameState} preview={preview} tileIndex={openTile}
      theme={themes[at.ti]} tile={at.tile} origin={null}
      replayNonce={replayNonce} showAnswer={!!gameState.melody?.jp?.answer}
      onShowAnswer={onShowAnswer} onReplay={onReplay} onClose={() => b.onClose(`${at.ti}-${at.i}`)} />
  }
  return <Stage title={jpTitleText} label="Выбор задания">
    <Board jp themes={themes.map(t => ({ name: t.name, hint: t.hint, labels: t.tiles.map(tile => tile.value) }))}
      played={b.opened} notice={b.saveErr}
      pick={nav ? (_, index, rect) => b.openAt(index, rect) : undefined} />
    {nav && <div className="theatre-board-actions"><AfterRoundNav pack={pack} gameState={gameState} /></div>}
  </Stage>
}

function TheatreTile(props: TileProps & { title: string; paper: boolean }) {
  const { title, theme, tile, showAnswer, preview, paper } = props
  const { remaining, playing, teams, audioErr, localGrades, rows, grade } = useTileModal(props)
  const nav = !preview && nyNavEnabled()
  const dense = showAnswer && (tile.correct.length > 38 || rows.some(a => (a.answer_text?.length ?? 0) > 25) || teams.some(t => t.name.length > 30))
  const { start, end, note } = useBoardPage(rows.length, showAnswer ? dense ? 2 : 6 : 8)
  const visible = rows.slice(start, end)
  const wide = visible.length > (showAnswer ? 2 : 4)
  const total = (props.round.settings as { clipSeconds?: number }).clipSeconds ?? 30
  const pending = rows.filter(a => (localGrades[a.id] ?? a.is_correct) == null).length
  return <Stage title={title} label={showAnswer ? 'Ответ' : playing ? 'Отрывок' : 'Задание'}
    seconds={!showAnswer || playing ? remaining : null} total={total}>
    <div className={`boards-open boards-jp-open boards-list-layout${showAnswer ? ' boards-jp-reveal' : ''}`}>
      <div className="boards-scenery" aria-hidden><div className="boards-turntable" /></div>
      <section className={`boards-sheet${playing ? ' boards-playing' : ''}`}>
        <div className="boards-meta"><span>{theme.name}</span><b>{tile.value}</b></div>
        {showAnswer ? <>
          <div className="boards-verdict">Правильный ответ</div>
          <h2 className="boards-answer" data-dense={dense}>{tile.correct}</h2>
        </> : <><Wave /><h2>Принимаем ответы</h2></>}
        {audioErr && <p className="boards-note">⚠ {audioErr}</p>}
        {!paper && <>
          <p className="boards-note">{showAnswer ? 'Ответы по скорости' : `Ответили · ${rows.length}`}{note}</p>
          {!rows.length ? <p className="boards-empty">{showAnswer ? 'Ответов нет' : 'Ждём ответы'}</p> :
            <ol className={`boards-list${wide ? ' boards-list-wide' : ''}`} data-mode={showAnswer ? 'scores' : 'live'}
              style={{ gridTemplateRows: `repeat(${Math.ceil(visible.length / (wide ? 2 : 1))}, minmax(0, auto))` }}>
              {visible.map((row, i) => {
                const verdict = showAnswer ? localGrades[row.id] ?? row.is_correct : null
                return <li key={row.id} className={`boards-row${verdict == null ? '' : verdict ? ' boards-positive' : ' boards-negative'}`}>
                  <span className="boards-position">{start + i + 1}</span>
                  <span className="boards-name">{teams.find(t => t.id === row.team_id)?.name ?? '—'}</span>
                  {showAnswer && <span className="boards-response">{row.answer_text || '—'}</span>}
                  <span className="boards-status">{!showAnswer ? '• • •' : verdict == null ? '—' : verdict ? `✓ +${tile.value}` : '✗ 0'}
                    {nav && showAnswer && <>
                      <button onClick={() => void grade(row.id, true)}>✓</button>
                      <button onClick={() => void grade(row.id, false)}>✗</button>
                    </>}
                  </span>
                </li>
              })}
            </ol>}
        </>}
      </section>
    </div>
    {nav && <div className="theatre-board-actions">
      {!showAnswer && <button onClick={props.onShowAnswer}>Показать ответ</button>}
      <button onClick={props.onReplay}>Переслушать</button>
      {pending > 0 && <span>Не оценено · {pending}</span>}
      <button onClick={props.onClose}>Закрыть плитку</button>
    </div>}
  </Stage>
}
