/** HEAD проходит мимо обработчика GET в public/sw.js. Проверяем именно
 *  сервер приложения, чтобы сброс работал и в локальной сети без интернета. */
export async function resetAppCache(): Promise<void> {
  const scope = new URL(import.meta.env.BASE_URL, location.href).href
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const response = await fetch(scope, {
      method: 'HEAD', cache: 'no-store', redirect: 'error', signal: controller.signal,
    })
    if (!response.ok || !response.headers.get('content-type')?.toLowerCase().includes('text/html')) {
      throw new Error()
    }
  } catch {
    throw new Error('Не удалось проверить доступ к приложению. Кеш сохранён.')
  } finally {
    clearTimeout(timer)
  }

  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations()
      for (const registration of registrations) {
        if (registration.scope === scope && !await registration.unregister()) throw new Error()
      }
    }
    if ('caches' in window) {
      const keys = await window.caches.keys()
      await Promise.all(keys.filter(key => key.startsWith('qp-')).map(key => window.caches.delete(key)))
    }
  } catch {
    throw new Error('Не удалось завершить сброс кеша. Страница оставлена открытой.')
  }
}
