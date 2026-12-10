// ═══ «Лабиринт»: модалка выбранной двери (10.136, этап 3, HANDOFF §3he) ═══
// Всё, что связано с музыкой (пауза, отрывок, время на ответ, ответ команды, вердикт), живёт здесь, как у «Угадай мелодии»: модалка растёт из
// цифры-маяка и сворачивается обратно в неё (`useGrowFrom` + `qt-grow`/`qt-shrink` в 37-tile-card.css). Внутри — механика модалки «Своей игры»:
// `ScrollModal` (портал в body, класс темы на оверлее) с `kind="mz"`. Тема ВСЕГДА `classic` (лабиринт оформлен только для неё). Текстов-статусов нет:
// пауза — кольцо, отрывок — эквалайзер, ответ — «•••» с курсором и кольцо времени, вердикт — значок; после «неверно» ответ не показываем (решение 12.6).
import { useLayoutEffect, useMemo, useState, type CSSProperties } from 'react'
import { ScrollModal } from '../../../ny/book/ScrollModal'
import { growVarsFor, useGrowFrom, type GrowOrigin } from '../../../hooks/useGrowFrom'
import { answerLeft } from '../../../lib/duelView'
import { serverNow } from '../../../lib/serverClock'
import { FitLine } from './FitLine'

const RING = 2 * Math.PI * 44

export interface MazeModalProps {
  stage: 'pause' | 'listen' | 'answering' | 'verdict'
  closing: boolean
  digit: number
  color: string
  /** имя ходящей команды (цветом команды) */
  name: string
  /** пауза: до какого момента (серверное время) и сколько всего секунд */
  pauseUntil?: string; pauseSec: number
  /** ответ: дедлайн и всего секунд */
  deadline?: string; answerSec: number
  outcome: 'forward' | 'dead' | 'miss' | null
  /** текст верного ответа (показываем после «верно») */
  answer: string
  /** откуда растёт/куда сворачивается (центр монеты) — вычисляется в момент монтирования/закрытия; null — без анимации роста */
  origin: () => GrowOrigin | null
  /** предпросмотр редактора: окно живёт ВНУТРИ `.pv-backdrop` (в `body` оно оказалось бы под ним, z-index 120) */
  container?: HTMLElement | null
  /** игра на бумаге: ответ говорят вслух — вместо «•••» с курсором (поле ответа с телефона) стоит значок микрофона (этап 7) */
  paper?: boolean
  /** ключ — ход: на новый ход модалка пересчитывает точку роста */
  turnKey: string
  now: number
}

function Ring({ total, left, color, big }: { total: number; left: number; color: string; big?: boolean }) {
  // анимация стартует с нужного места (отрицательная задержка) и не пересчитывается тиками
  return (
    <svg className={`mz-ringsvg${big ? ' big' : ''}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" className="mz-rtrack" />
      <circle cx="50" cy="50" r="44" className="mz-rprog" style={{ stroke: color, strokeDasharray: RING, animationDuration: `${total}s`, animationDelay: `-${Math.max(0, total - left)}s` }} />
    </svg>
  )
}

export function MazeModal(p: MazeModalProps) {
  const { modalRef, growVars } = useGrowFrom(p.origin, p.turnKey, true)
  // кольца: берём остаток ОДИН раз по дедлайну (useMemo), иначе тик перезапускал бы анимацию
  const pause = useMemo(() => {
    const total = Math.max(1, p.pauseSec)
    const left = p.pauseUntil ? Math.max(0, (new Date(p.pauseUntil).getTime() - serverNow()) / 1000) : total
    return { total, left: Math.min(total, left), key: p.pauseUntil ?? '' }
  }, [p.pauseUntil, p.pauseSec])
  const ans = useMemo(() => {
    const { frac } = answerLeft(p.deadline, serverNow(), p.answerSec)
    return { total: p.answerSec, left: frac * p.answerSec, key: p.deadline ?? '' }
  }, [p.deadline, p.answerSec])
  const secLeft = answerLeft(p.deadline, p.now, p.answerSec).left
  // сворачивание: точку считаем В МОМЕНТ закрытия (маяк мог сдвинуться), модалка к этому времени уже стоит на месте
  const [shrinkVars, setShrinkVars] = useState<CSSProperties | undefined>(undefined)
  useLayoutEffect(() => {
    if (!p.closing) { setShrinkVars(undefined); return }
    const o = p.origin(), el = modalRef.current
    setShrinkVars(o && el ? growVarsFor(el, o, true) : undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.closing])
  const grow = !p.closing && growVars
  const shrink = p.closing && shrinkVars
  const style = { ...((p.closing ? shrinkVars : growVars) ?? {}), '--c': p.color } as CSSProperties
  const cls = `mz-modal${grow ? ' qt-grow' : ''}${shrink ? ' qt-shrink' : ''}`
  const st = p.stage
  return (
    <ScrollModal theme="classic" kind="mz" modalRef={modalRef} className={cls} style={style} container={p.container}>
      <div className="mz-mhead">
        <span className="mz-note" aria-hidden="true">♪</span>
        {st === 'answering' && (
          <div className="mz-mtimer">
            <Ring key={ans.key} total={ans.total} left={ans.left} color={secLeft <= 5 ? 'var(--danger)' : p.color} />
            <b style={{ color: secLeft <= 5 ? 'var(--danger)' : undefined }}>{secLeft}</b>
          </div>
        )}
      </div>
      <FitLine cls="mz-mname" text={p.name} />
      <div className="mz-mbody" data-stage={st}>
        {st === 'pause' && (
          <div className="mz-orb">
            <Ring key={pause.key} total={pause.total} left={pause.left} color={p.color} big />
            <b>{p.digit}</b>
          </div>
        )}
        {st === 'listen' && <>
          <div className="mz-dsm">{p.digit}</div>
          <div className="mz-eq" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} />)}</div>
        </>}
        {st === 'answering' && <>
          <div className="mz-dsm">{p.digit}</div>
          {p.paper
            ? (
              <svg className="mz-mic" viewBox="0 0 24 24" role="img" aria-label="отвечает вслух">
                <rect x="9" y="2.5" width="6" height="12" rx="3" className="mz-mic-b" />
                <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7" className="mz-mic-p" />
              </svg>
            )
            : <div className="mz-mans" aria-label="ответ команды">•••<span className="mz-cur" /></div>}
        </>}
        {st === 'verdict' && <>
          <svg className={`mz-vd ${p.outcome === 'miss' ? 'bad' : 'ok'}`} viewBox="0 0 100 100" role="img" aria-label={p.outcome === 'miss' ? 'не угадали' : 'угадали'}>
            <circle cx="50" cy="50" r="44" className="mz-vd-c" />
            {p.outcome === 'miss'
              ? <path d="M33 33l34 34M67 33L33 67" className="mz-vd-p" />
              : <path d="M28 52l16 16 30-34" className="mz-vd-p" />}
          </svg>
          {p.outcome !== 'miss' && p.answer && <FitLine cls="mz-ans" text={p.answer} />}
        </>}
      </div>
    </ScrollModal>
  )
}
