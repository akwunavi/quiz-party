import { useEffect } from 'react'
import type { GameState } from '../../types/quiz'
import type { LoadedPack } from '../../lib/roundMeta'
import type { useProjectorLobby } from './useProjectorLobby'
import { selectPackAndStart, startGame, slideForRound, resetGame } from '../../lib/gameActions'
import { exactScreen, screenFrom, quietStale } from '../../lib/navGuard'
import { isNyTheme } from '../../ny/density'
import { CyberPanel, CyberDeco } from './ClassicDecorations'
import { HostActions } from '../../components/screens/ProjectorControls'
import { Lobby } from '../../theatre/Lobby'
import { LobbyMusic } from '../../components/LobbyMusic'
import { isForestTheme } from '../../forest/config'
import { ForestLobby } from '../../forest/lobby/ForestLobby'
import { NyLobby } from '../../ny/NyLobby'
import { BookGroupsModal } from '../../ny/book/BookGroupsModal'
import QrCode from '../../components/QrCode'
import { isAlive } from '../../hooks/useTeams'
import { Deco, Title } from './Title'
import { teamColor } from '../../lib/teamColors'
import { LobbyTeams } from '../../components/screens/LobbyTeams'

export function ProjectorLobby({ gameState, pack, lobby }: {
  gameState: GameState
  pack: LoadedPack | null
  lobby: ReturnType<typeof useProjectorLobby>
}) {
  const { lobbyTeams, packs, selectedId, setSelectedId, playerUrl, groups, groupsOpen, setGroupsOpen } = lobby
  const groupsShown = groups.length > 0 && groupsOpen
  const paperMode = pack?.settings?.play_mode === 'paper'

  // Кнопки резервной навигации лобби (на проекторе «Леса» скрыты стилем, видны только при ?nav=1)
  const lobbyActions = (
    <HostActions>
      <button className="ghost dark" onClick={() => {
        if (confirm('Сбросить игру и выбрать другой пакет?')) void resetGame(gameState.game_id, exactScreen(gameState)).catch(() => alert('Сброс не подтверждён. Проверьте состояние игры на пульте.'))
      }}>⟲ Сменить пакет</button>
      <button onClick={() => void startGame({ intro: !!pack?.settings?.show_intro,
        slide: slideForRound(pack?.settings?.info_slides, 0) ?? undefined }, screenFrom(gameState)).catch(quietStale)}>
        К первому раунду →</button>
    </HostActions>
  )
  // «Волшебный лес»: лобби — утверждённая композиция «Полуночный праздник» (src/forest/lobby)
  if (gameState.phase === 'lobby' && gameState.pack_id && pack && (pack.theme === 'theatre' || isForestTheme(pack.theme))) {
    const LobbyView = pack.theme === 'theatre' ? Lobby : ForestLobby
    return (
      <>
        <LobbyMusic pack={pack} />
        <LobbyView teams={lobbyTeams.map(t => ({ id: t.id, name: t.name, color: t.color, alive: isAlive(t) }))}
          playerUrl={playerUrl} paper={paperMode} groups={groups}
          groupsOpen={groupsOpen} onGroupsOpen={() => setGroupsOpen(true)} onGroupsClose={() => setGroupsOpen(false)} />
        {lobbyActions}
      </>
    )
  }

  return (
    <div className={`host-screen grid-bg lobby-screen${paperMode ? ' paper-lobby' : ''}`}>
      {/* Киберпанк-обвязка логотипа. У НГ и ГП экран лобби живой сам по
          себе (снег, свечи), у классики он висел статичной картинкой —
          а игроки смотрят на него дольше, чем на любой другой экран.
          Панели стоят СЛЕВА и СПРАВА от логотипа отдельными колонками,
          поэтому налезть на него не могут: ширину делит флекс-строка. */}
      {/* Музыка звучит, только когда пакет ВЫБРАН и мы уже ждём команды.
          Эта ветка включает и экран выбора пакета — там трек заводился
          до начала игры, пока ведущий ещё листает список. */}
      {gameState.phase === 'lobby' && !!gameState.pack_id && pack &&
        <LobbyMusic pack={pack} />}
      {(pack?.theme ?? 'classic') === 'classic' ? (
        <div className="cyber-lobby-head">
          <CyberPanel side="left" />
          <div className="clh-title">
            <Title theme="classic" lines={['QUIZ', 'PARTY']} />
            <CyberDeco theme="classic" />
          </div>
          <CyberPanel side="right" />
        </div>
      ) : (
        <>
          <Title theme={pack?.theme ?? 'classic'} lines={['QUIZ PARTY']} />
          <Deco theme={pack?.theme ?? 'classic'} />
        </>
      )}
      {!gameState.pack_id ? (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <select value={selectedId} onChange={e => setSelectedId(e.target.value)}
            style={{ fontSize: '1.2rem' }}>
            <option value="">— выбрать пакет —</option>
            {packs.map(p => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.status === 'ready' ? 'готов' : p.status === 'played' ? 'сыгран' : p.status})
              </option>
            ))}
          </select>
          <button disabled={!selectedId} style={{ fontSize: '1.2rem' }}
            onClick={() => {
              const p = packs.find(x => x.id === selectedId)
              if (p && p.status === 'draft' &&
                  !confirm('Пакет — черновик (валидатор не пройден). Играть как есть?')) return
              void selectPackAndStart(selectedId, exactScreen(gameState)).catch(e=>alert(e.message))
            }}>
            Начать игру
          </button>
        </div>
      ) : (
        <>
          {/* Лобби как было: список подключившихся команд по центру.
              Составы от рандомайзера появляются НАД ним и только если их
              опубликовали — без них экран выглядит ровно как раньше. */}
          {/* Составы от рандомайзера — модалкой поверх лобби.
              В потоке они выдавливали список подключившихся вниз, а при
              восьми командах экран переставал помещаться. Модалка
              открывается сама, когда составы опубликовали, закрывается
              ведущим и возвращается кнопкой. Размер считает сетка внутри:
              колонок тем больше, чем больше команд. */}
          {groupsShown && (
            <GroupsModal groups={groups} book={pack?.theme === 'ny_book'} onClose={() => setGroupsOpen(false)} />
          )}
          {groups.length > 0 && !groupsOpen && (
            <button className="ghost dark lobby-groups-btn"
              onClick={() => setGroupsOpen(true)}>СОСТАВЫ КОМАНД</button>
          )}
          {isNyTheme(pack?.theme) ? (
            <NyLobby theme={pack.theme} showQr={!paperMode} lit={groupsShown} playerUrl={playerUrl}
              teams={lobbyTeams.map(t => ({ id: t.id, name: t.name, icon: t.icon, color: t.color, alive: isAlive(t) }))} />
          ) : (<>
          <LobbyTeams teams={lobbyTeams} paper={paperMode} />
          {/* QR — всегда маленький в левом нижнем углу, нигде по центру.
              Когда открыты составы, экран затемняется, а QR поднимается
              НАД затемнением и подсвечивается: опоздавшие должны видеть,
              куда подключаться, даже во время показа команд. */}
          {!paperMode && (
            <QrCode
              className={`lobby-qr-corner${groupsShown ? ' lobby-qr-lit' : ''}`}
              value={playerUrl}
              title="QR для подключения" />
          )}
          {!paperMode && groupsShown && (
            <div className="lobby-qr-hint">СКАНИРУЙ, ЧТОБЫ ИГРАТЬ</div>
          )}
          </>)}
          {lobbyActions}
        </>
      )}
    </div>
  )
}

/** Модалка составов команд от рандомайзера.
 *  Закрывается крестиком, кликом по фону и Esc — ведущему может понадобиться
 *  показать что-то под ней, не перезапуская экран. */
function GroupsModal({ groups, onClose, book }: { groups: string[][]; onClose: () => void; book?: boolean }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  if (book) return <BookGroupsModal groups={groups} onClose={onClose} />
  const players = groups.reduce((n, g) => n + g.length, 0)
  return (
    <div className="groups-overlay" onClick={onClose}>
      <div className="groups-modal" data-count={groups.length}
        onClick={e => e.stopPropagation()}>
        <div className="gm-head">
          <span className="mono-tag">СОСТАВЫ КОМАНД · {groups.length} · {players} чел.</span>
          <button className="gm-close" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        <div className="lg-list">
          {groups.map((g, i) => (
            <div key={i} className="lg-team">
              <div className="lg-name" style={{ color: teamColor(i) }}>Команда {i + 1}</div>
              <div className="lg-players">{g.join(' · ')}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
