import { useState, type SyntheticEvent } from 'react'
import { hasAlpha } from '../lib/imgAlpha'

// Измерение относится к конкретному файлу. В редакторе и при смене
// вопроса React может оставить ту же карточку с другим адресом.
export function usePictureFit(src: string) {
  const [fit, setFit] = useState<{ src: string; ar: number; alpha: boolean }>()
  const current = fit?.src === src ? fit : undefined
  const onLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const el = e.currentTarget
    setFit(el.naturalWidth && el.naturalHeight
      ? { src, ar: el.naturalWidth / el.naturalHeight, alpha: hasAlpha(el) }
      : undefined)
  }
  const onError = () => setFit(undefined)
  return { ar: current?.ar ?? 1.5, alpha: current?.alpha ?? false, onLoad, onError }
}
