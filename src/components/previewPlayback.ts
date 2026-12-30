import { createContext } from 'react'

// На проекторе отсутствие запущенного таймера может означать «играть
// с самого начала». Только редактор явно отключает автоматический запуск.
export const PreviewPlayback = createContext(false)
