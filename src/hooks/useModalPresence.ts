// ═══ Присутствие модалки с «сворачиванием»: после `open → false` остаётся смонтированной `ms` и помечена `closing` ═══
// «Лабиринт» (10.136): модалка не исчезает, а сворачивается обратно в цифру-маяк (`qt-shrink`); размонтируется после анимации.
// Хук безусловный (React #310). `ms` = 0 или reduced-motion — размонтирование сразу.
import { useEffect, useState } from 'react'

export function useModalPresence(open: boolean, ms: number): { mounted: boolean; closing: boolean } {
  const [mounted, setMounted] = useState(open)
  useEffect(() => {
    if (open) { setMounted(true); return }
    if (!mounted) return
    const quick = ms <= 0 || !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (quick) { setMounted(false); return }
    const t = window.setTimeout(() => setMounted(false), ms)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, ms])
  return { mounted: open || mounted, closing: !open && mounted }
}
