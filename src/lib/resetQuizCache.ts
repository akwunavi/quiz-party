// Соседние проекты на том же домене могут хранить свои офлайн-пакеты.
// Обслуживаем только регистрацию и версии кеша Quiz Party из public/sw.js.
export function isQuizCache(key: string) {
  return /^qp-(?:\d+\.\d+(?:\.\d+)?|bd-[\da-f]{12})$/.test(key)
}

export async function resetQuizCache() {
  const scope = new URL(import.meta.env.BASE_URL, location.origin).href
  if ('serviceWorker' in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations()
    await Promise.all(registrations.filter(r => r.scope === scope &&
      [r.active, r.waiting, r.installing].some(worker => worker &&
        new URL(worker.scriptURL).pathname === new URL('sw.js', scope).pathname)
    ).map(r => r.unregister()))
  }
  if ('caches' in window) {
    const names = await caches.keys()
    await Promise.all(names.filter(isQuizCache).map(key => caches.delete(key)))
  }
}
