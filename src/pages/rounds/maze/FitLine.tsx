import { useFitText } from '../../../hooks/useFitText'

/** Строка в модалке («Лабиринт»): имя команды и верный ответ после «верно» вписываются в свою коробку замером (`useFitText`), а не только clamp.
 *  Классы: `<cls>-box` — коробка с определённой высотой, `<cls>` — сам текст. */
export function FitLine({ cls, text }: { cls: string; text: string }) {
  const ref = useFitText<HTMLDivElement>([text])
  return <div className={`${cls}-box`}><div ref={ref} className={cls}>{text}</div></div>
}
