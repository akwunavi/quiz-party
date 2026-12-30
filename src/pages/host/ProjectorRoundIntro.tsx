import type { GameState, CrosswordGrid } from '../../types/quiz'
import { displayRoundNumber, metaLine, type LoadedPack, type LoadedRound } from '../../lib/roundMeta'
import { gotoQuestion } from '../../lib/gameActions'
import { screenFrom, quietStale } from '../../lib/navGuard'
import { TheatreGrid } from '../../theatre/puzzles'
import { ForestRoundIntro } from '../../forest/stage5/game5'
import { CyberDeco } from './ClassicDecorations'
import { AnagramFirstBtn } from './AnagramActions'
import { HostActions } from '../../components/screens/ProjectorControls'
import { RoundIntro } from '../../theatre/Common'
import { isForestTheme } from '../../forest/config'
import { introKindOf } from '../../forest/stage5/views'
import { BookRoundTitle } from '../../ny/book/BookRoundTitle'
import { CrosswordView } from '../../components/CrosswordView'
import { RulesFrame } from '../../components/RulesFrame'
import { Deco, Title } from './Title'
import { RulesAudio } from '../../components/RulesAudio'

export function ProjectorRoundIntro({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedRound
  gameState: GameState
}) {
  const grid = (round.settings as { grid?: CrosswordGrid }).grid
  const introActions = (
    <HostActions>
      {round.mechanic === 'anagram' ? <AnagramFirstBtn round={round} gameState={gameState} /> :
      <button onClick={() => void gotoQuestion(0, screenFrom(gameState)).catch(quietStale)}>
        {round.mechanic === 'jeopardy' ? 'Начать раунд →'
          : round.mechanic === 'race' ? 'К скачкам →'
          : round.mechanic === 'melody' ? 'К трекам →'
          : round.mechanic === 'four_pics' ? 'Поехали →'
          : round.mechanic === 'sprint' ? 'Поехали →'
          : 'Первый вопрос →'}</button>}
    </HostActions>
  )
  if (pack.theme === 'theatre') return <>
    {round.rules_audio && <RulesAudio key={round.rules_audio} path={round.rules_audio} />}
    <RoundIntro key={round.id} round={round} num={displayRoundNumber(pack, gameState.round_number)}
      meta={metaLine(round)} grid={round.mechanic==='crossword'&&grid?<TheatreGrid grid={grid}/>:null}/>
    {introActions}
  </>
  if (isForestTheme(pack.theme)) return (
    <>
      {round.rules_audio && <RulesAudio key={round.rules_audio} path={round.rules_audio} />}
      <ForestRoundIntro kind={introKindOf(round.mechanic)} intro={{
        num: displayRoundNumber(pack, gameState.round_number), titleLines: round.title_lines,
        meta: metaLine(round), rules: round.rules,
      }} />
      {introActions}
    </>
  )
  return (
    <div className="host-screen grid-bg round-intro">
      {round.rules_audio && <RulesAudio key={round.rules_audio} path={round.rules_audio} />}
      {/* Magic: заставка раунда в две фазы — вуаль золотого света
          рассеивается (фаза 1, показывает заголовок), затем проступают
          правила (фаза 2, задержка в тернарке ниже). Прямой ребёнок
          .host-screen — попадает в оба списка :not() (14/15), иначе
          общий сброс position/z-index в потоке перебьёт position:absolute. */}
      {pack.theme === 'potter' && <div className="mg-veil" aria-hidden />}
      {round.mechanic === 'crossword' && grid && pack.theme === 'ny_book' ? (
        // «Книга»: левая страница — номер раунда, название, характеристики и пустая сетка (целиком в пределах страницы), правая — правила
        <>
        {/* номер раунда — только крупная цифра, как на остальных заставках (слово «РАУНД» убрано, 10.70) */}
        <div className="round-badge"><span className="rb-num">{displayRoundNumber(pack, gameState.round_number)}</span></div>
        <div className="bk-cw">
          <div className="bk-cw-left">
            <BookRoundTitle lines={round.title_lines} size="sm" />
            <div className="meta-line">{metaLine(round)}</div>
            <div className="bk-cw-grid">
              <CrosswordView grid={grid} cellSize={(() => {
                const u = Math.min(innerWidth / 1920, innerHeight / 1080)
                return Math.max(10, Math.floor(Math.min(640 * u / grid.cols, 350 * u / grid.rows, 64 * u)))
              })()} />
            </div>
          </div>
          <div className="bk-cw-right">{round.rules.length > 0 && <RulesFrame rules={round.rules} minScale={0.3} delay={i => 0.5 + i * 0.6} />}</div>
        </div>
        </>
      ) : round.mechanic === 'crossword' && grid ? (
        <div className="cw-layout">
          {/* только пустая сетка — без слов и определений */}
          <CrosswordView grid={grid}
            cellSize={pack.theme === 'ny_book'
              ? Math.max(24, Math.min(68, Math.floor(Math.min(innerWidth * .3 / grid.cols, innerHeight * .55 / grid.rows))))
              : Math.max(18, Math.min(44,
              Math.floor(Math.min(innerWidth * .48 / grid.cols, innerHeight * .8 / grid.rows))))} />
          <div className="side">
            <div className="round-badge"><span className="rb-num">{displayRoundNumber(pack, gameState.round_number)}</span></div>
            <Title theme={pack.theme} lines={round.title_lines} />
            <div className="meta-line" style={{ alignSelf: 'flex-start' }}>{metaLine(round)}</div>
            {pack.theme === 'ny_book'
              ? (round.rules.length > 0 && <RulesFrame rules={round.rules} minScale={0.3} delay={i => 0.5 + i * 0.6} />)
              : round.rules.map((r, i) => (
              <div key={i} className="rule-item" style={{ animationDelay: `${0.5 + i * 0.5}s` }}>
                <span className="idx">{String(i + 1).padStart(2, '0')}</span>{r}
              </div>
            ))}
          </div>
        </div>
      ) : (<>
        {/* номер раунда — крупно в левом верхнем углу, читается с дальних столов */}
        <div className="round-badge">
          <span className="rb-num">{displayRoundNumber(pack, gameState.round_number)}</span>
        </div>
        {/* Обёртка нужна ДЛЯ РАЗМЕРА ЗАГОЛОВКА: кегль считается от ширины
            этой колонки (cqw), а не от ширины экрана (vw). Раньше заголовок
            мельчал одинаково и там, где правила съедали полэкрана, и там,
            где их нет вовсе — на пустом экране он выглядел крошечным. */}
        <div className="ri-main">
          {pack.theme === 'ny_book' ? <BookRoundTitle lines={round.title_lines} /> : <Title theme={pack.theme} lines={round.title_lines} />}
          <Deco theme={pack.theme} />
          <CyberDeco theme={pack.theme} />
          <div className="meta-line">{metaLine(round)}</div>
        </div>
        {/* Правила сбоку от заголовка: подпись на рамке не помещалась,
            а по центру рамка отжимала кнопки. Как в кроссворде — колонкой. */}
        {round.rules.length > 0 && (
          <RulesFrame rules={round.rules} minScale={pack.theme === 'ny_book' ? 0.3 : 0.5}
            /* Cyberpunk (мокап v3, «Правила раунда»): скан-переход сначала отыгрывает заставку раунда, и только
               затем — с паузой около секунды — проступают правила. Другие темы не трогаем — их тайминг
               согласован раньше и отдельно. */
            delay={i => (pack.theme === 'classic' ? 1.3 : pack.theme === 'potter' ? 1.7 : 0.5) + i * 0.7} />
        )}
      </>)}
      {introActions}
    </div>
  )
}
