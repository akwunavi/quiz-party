import { createContext } from 'react'

// На проекторе отсутствие запущенного таймера может означать «играть
// с самого начала». Только редактор явно отключает автоматический запуск.
export const PreviewPlayback = createContext(false)

// Корневой элемент изолированного предпросмотра. Порталы должны остаться
// внутри области замера, даже когда React запущен в окне редактора.
export const PreviewPortalRoot = createContext<HTMLElement | null>(null)
