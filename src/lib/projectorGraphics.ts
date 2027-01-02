import { isForestTheme } from '../forest/config'

export type Graphics = typeof import('./cinematicThree')

// Выбор сцены совпадает с IntroScreen и Finale. В Театре обе вставки
// свои, в Лесу свой финал. Не тянем WebGL вместе с вопросами и пультом.
export function needsProjectorGraphics(theme: string | undefined, intro?: boolean, finale?: boolean) {
  return theme !== 'theatre' && (!!intro || (!!finale && !isForestTheme(theme)))
}

let pending: Promise<Graphics | null> | undefined
export function prepareGraphics() {
  pending ??= import('./cinematicThree').catch(() => {
    pending = undefined
    return null
  })
  return pending
}

// Обычно модуль уже загружен при выборе пакета. При входе сразу в
// заставку не задерживаем игру из-за недоступного файла.
export function sceneGraphics(): Promise<Graphics | null> {
  return new Promise(resolve => {
    const timeout = setTimeout(() => resolve(null), 3000)
    void prepareGraphics().then(value => {
      clearTimeout(timeout)
      resolve(value)
    })
  })
}
