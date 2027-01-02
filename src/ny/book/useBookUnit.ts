import { useContext } from 'react'
import { PreviewPortalRoot } from '../../components/previewPlayback'
import { bookUnit } from './adaptive/safeArea'

/** Масштаб книги в окне проектора или проверяемой сцены. Подгонка текста
 * может повториться после resize, поэтому читаем размеры при каждом вызове. */
export function useBookUnit() {
  const root = useContext(PreviewPortalRoot)
  return () => {
    const view = root?.ownerDocument.defaultView ?? window
    return bookUnit({ w: view.innerWidth, h: view.innerHeight })
  }
}
