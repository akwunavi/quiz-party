// Экран «Лабиринта»: каждый эффект, который играет звук или пишет в мешок/ответы, начинается с `if (preview || …) return` (как у DuelRound).
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const src = readFileSync(join(here, '..', '..', 'pages', 'rounds', 'MazeRound.tsx'), 'utf8')

describe('MazeRound: предпросмотр не пишет и не играет', () => {
  const effects = src.split('useEffect(').slice(1)
  const DANGER = ['playShared(', 'passMaze(', 'foldPhoneDoor(', 'watchTracks(', 'preloadAudioAll(', 'mazeListenDoneAt(', 'finishMazePreview(', 'openMazeTurnQuiet(', 'startMazeListen(']
  it('каждый эффект с записью или звуком начинается с проверки `preview`', () => {
    const risky = effects.filter(e => DANGER.some(d => e.includes(d)))
    expect(risky.length).toBeGreaterThanOrEqual(6)
    for (const e of risky) {
      const firstDanger = Math.min(...DANGER.map(d => e.indexOf(d)).filter(i => i >= 0))
      const guard = e.search(/if \(preview \|\|/)
      expect(guard, e.slice(0, 80)).toBeGreaterThanOrEqual(0)
      expect(guard).toBeLessThan(firstDanger)
    }
  })
  it('сев, автопроверка, команды и ответы — только вне предпросмотра', () => {
    expect(src).toContain('enabled: !preview })')                // useEnsureMazeSeed
    expect(src).toContain('enabled: !preview && !paper')         // автопроверка
    expect(src).toContain('readOnly: !!preview')                 // починка в хуке автопроверки
    expect(src).toContain('useTeams(preview ? null')
    expect(src).toContain('useAnswers(preview ? null')
    const hook = readFileSync(join(here, '..', '..', 'hooks', 'useMazeAutoJudge.ts'), 'utf8')
    expect(hook).toContain('if (readOnly || !needHeal')
  })
  it('на бумаге часы не пасуют ход; хуки не стоят после раннего return', () => {
    expect(src).toMatch(/if \(preview \|\| paper \|\| !d \|\| !answerKey/)
    const ret = src.indexOf('if (!d || !scr || !maze || !mvis || !viewTeam) return')
    expect(ret).toBeGreaterThan(0)
    expect(src.slice(ret)).not.toMatch(/\buse(State|Effect|Memo|Ref|LayoutEffect)\(/)
  })
  it('звук — playShared с отменой своего отрывка, не глобальный stopShared', () => {
    expect(src).toContain('const pos = snippetPosition(cs.snippet, serverNow(), startSec, listenSec)')
    expect(src).toContain('if (!pos.remaining) return')
    expect(src).toContain('playShared(url, { startAt: pos.startAt, keepTail: pos.keepTail })')
    expect(src).toContain('cancelSnippet = watchSnippet(h, pos.remaining,')
    expect(src).toContain('cancelSnippet?.()')
    expect(src).not.toContain('stopShared(')
  })
  it('на экране нет «из N» и пипсов: длина пути в разметке не участвует', () => {
    expect(src).not.toMatch(/pathLen\s*[}\]]/.source.replace(/\\/g, '\\'))
    expect(src).not.toContain('pips')
  })
})

describe('paper (этап 7): экран и пульт без телефонного ответа', () => {
  const modal = readFileSync(join(here, '..', '..', 'pages', 'rounds', 'maze', 'MazeModal.tsx'), 'utf8')
  const admin = readFileSync(join(here, '..', '..', 'pages', 'admin', 'PaperScores.tsx'), 'utf8')
  it('проектор: модалка получает paper и не рисует «•••» с курсором — вместо него значок микрофона', () => {
    expect(src).toMatch(/<MazeModal[^]*paper=\{paper\}/)
    expect(modal).toMatch(/p\.paper\s*\n?\s*\?[^]*mz-mic[^]*:\s*<div className="mz-mans"/)
  })
  it('проектор: сборка выбора двери с телефона и автопроверка выключены на бумаге', () => {
    expect(src).toMatch(/cfg\.chooseMode !== 'phones' \|\| stage !== 'choose' \|\| paper/)
    expect(src).toContain('enabled: !preview && !paper')
  })
  it('PaperScores предупреждает, что внесённое заменит счёт лабиринта', () => {
    expect(admin).toMatch(/mechanic === 'maze' &&\s*\n\s*<div className="adm-warn">Баллы лабиринта считаются сами/)
  })
})

describe('MazeRound: `skipped` не считается завершённым (10.141)', () => {
  it('конец отрывка и таймер показа карты повторяются на `skipped`, пока снимок на том же ходе', () => {
    const preview = src.slice(src.indexOf('const previewKey'), src.indexOf('const doorSig'))
    const clip = src.slice(src.indexOf('const clipKey'), src.indexOf('const answerKey'))
    expect(preview).toMatch(/retryRoundTransition\([\s\S]*finishMazePreview\([\s\S]*retrySkippedMs:/)
    expect(preview).toContain("current?.stage === 'preview' && current.cur?.turn === turn ? 1000 : undefined")
    expect(clip).toMatch(/retryRoundTransition\([\s\S]*mazeListenDoneAt\([\s\S]*retrySkippedMs:/)
    // Если эффект начался на pause, без параметров отрывка проверка
    // обрывается до CAS, даже когда сервер уже перешёл на listen.
    expect(clip).toContain('mazeListenDoneAt(gameState, mazeDeadline(cfgRef.current), { startSec, listenSec })')
    expect(clip).toContain("(c.stage === 'pause' || c.stage === 'listen') && c.cur?.turn === turn0 ? 2000 : undefined")
  })
  it('MazeCard: замер двух строк — на смене имени, resize подписан один раз', () => {
    expect(src).toContain('}, [name])')
    expect(src).not.toMatch(/window\.addEventListener\('resize', mark\)/)
  })
})
