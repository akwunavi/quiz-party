/** Декор титула в киберпанке: полоса-«дешифратор» под заголовком.
 *  У НГ и ГП свой декор (ёлки/молнии), у классики его не было вообще —
 *  экран заставки выглядел пустым. Элемент строчный, в потоке колонки:
 *  наехать на правила он не может, ширина ограничена родителем. */
export function CyberDeco({ theme }: { theme: string }) {
  if (theme !== 'classic') return null
  return (
    <div className="cyber-deco" aria-hidden="true">
      <span className="cd-line" />
      <span className="cd-chip">◆</span>
      <span className="cd-line" />
    </div>
  )
}

/** Боковая панель лобби в киберпанке.
 *
 *  Три элемента, все — чистый CSS, без картинок и без данных:
 *  бегущий столбец «телеметрии», вертикальная шкала и штрих-код.
 *  Содержимое декоративное и намеренно не несёт смысла: это фон, на который
 *  игроки смотрят долго, а не информация, которую надо читать.
 *  Панели скрываются на узких экранах, чтобы не жать логотип. */
export function CyberPanel({ side }: { side: 'left' | 'right' }) {
  const rows = side === 'left'
    ? ['SYS::READY', 'NET 100%', 'NODE 07', 'SYNC OK', 'BUF 4096', 'CH 02']
    : ['LINK UP', 'PING 12ms', 'QUEUE 0', 'AUTH OK', 'TEMP 41C', 'RUN']
  return (
    <div className={`cyber-panel cp-${side}`} aria-hidden="true">
      <span className="cp-bar" />
      <div className="cp-rows">
        {rows.map((r, i) => (
          <span key={r} className="cp-row" style={{ animationDelay: `${i * 0.4}s` }}>{r}</span>
        ))}
      </div>
      <div className="cp-code">
        {Array.from({ length: 14 }, (_, i) => (
          <i key={i} style={{ width: `${2 + ((i * 7) % 5)}px` }} />
        ))}
      </div>
    </div>
  )
}
