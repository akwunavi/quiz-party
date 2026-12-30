import { useState, type SyntheticEvent } from 'react'
import { hasAlpha } from '../lib/imgAlpha'

// Изображение вопроса и изображение-вариант получают одинаковую ширину
// при одинаковых пропорциях. Прозрачность проверяется по загруженному файлу.
export function usePictureFit() {
  const [ar, setAr] = useState(1.5)
  const [alpha, setAlpha] = useState(false)
  const onLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const el = e.currentTarget
    if (el.naturalWidth && el.naturalHeight) setAr(el.naturalWidth / el.naturalHeight)
    setAlpha(hasAlpha(el))
  }
  return { ar, alpha, onLoad }
}
