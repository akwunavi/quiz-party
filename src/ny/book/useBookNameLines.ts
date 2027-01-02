import { useLayoutEffect, type RefObject } from 'react'

/** При переносе имени выравниваем числа по центру строки таблицы. */
export function useBookNameLines(ref: RefObject<HTMLSpanElement | null>, name: string, selector: '.bkf-row' | '.bkr-line') {
  useLayoutEffect(() => {
    const el = ref.current
    const row = el?.closest(selector)
    if (!el || !row) return
    const update = () => row.toggleAttribute('data-two', el.offsetHeight > parseFloat(getComputedStyle(el).lineHeight) * 1.5)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, name, selector])
}
