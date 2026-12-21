import { useEffect } from 'react'

/** Оверлей блока «Команды» (8.62): шторка снизу на телефоне, модалка по
 *  центру на широком экране (переключает только медиазапрос, см.
 *  .adm-ov-backdrop). Раскрытие НА МЕСТЕ не подходит: внутри — таблица на
 *  N раундов со скроллом и форма со списком правок, которые в узкой боковой
 *  колонке не поместятся, а на телефоне двигали бы «Служебное» и низ экрана
 *  при каждом открытии — кнопки ведущего в этом проекте держат на
 *  стабильном месте (см. .host-actions). */
export function AdmOverlay({ title, onClose, children }: {
  title: string; onClose: () => void; children: React.ReactNode
}) {
  // Без этого фон страницы под шторкой оставался прокручиваемым — на
  // телефоне это давало ровно то самое «залипание» при вводе баллов:
  // тапаешь по клавиатуре/полю ввода, страница ПОЗАДИ шторки чуть
  // прокручивается или скроллится вместе с открытием клавиатуры, и
  // следующий тап по кнопке «✓» физически попадает уже не в неё, а в
  // то, что оказалось под пальцем на фоне. Стандартный приём модалок —
  // блокировать скролл body, пока оверлей открыт, и вернуть как было
  // при закрытии.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  return (
    <div className="adm-ov-backdrop" onClick={onClose}>
      <div className="adm-ov-panel" onClick={e => e.stopPropagation()}>
        <div className="adm-ov-head">
          <span>{title}</span>
          <button type="button" className="adm-ov-close" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}
