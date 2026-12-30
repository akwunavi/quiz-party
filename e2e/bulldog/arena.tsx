// Стенд арены (vite dev: /e2e/bulldog/arena.html). Сегмент: Race V3, seed 328, D=42, окно 8–30 с (22 с). Управление из консоли: window.arena.draw(t)
// ?theatre — двенадцать секунд в реальном темпе вокруг финиша лидера.
// ?theatre&full — весь забег. Клик по холсту ставит демо на паузу.
import { raceFor } from '../../src/lib/bulldog/engine'
import { ArenaRenderer } from '../../src/lib/bulldog/arena/arena'
const cv = document.getElementById('cv') as HTMLCanvasElement
const q = new URLSearchParams(location.search)
const run = { seed: 328, D: 42 }
const theatre = q.has('theatre') ? raceFor(run.seed, run.D) : null
const r = new ArenaRenderer(cv, { arenaId: theatre ? 'theatre' : undefined, slotBase: `${import.meta.env.BASE_URL}arena/`, guide: q.has('guide') })
;(window as unknown as { arena: ArenaRenderer; ready: boolean }).arena = r
const duration = theatre?.end ?? 22
r.init(run, theatre ? 0 : 8, duration).then(() => {
  const sh = Number(q.get('standsH')); if (sh) for (const l of r.slots) if (l.spec.id === 'stands_crowd') { l.spec.tileW = sh * l.spec.tileW / l.spec.tileH; l.spec.tileH = sh }          // стенд: примерка масштаба трибуны
  ;(window as unknown as { ready: boolean }).ready = true
  if (theatre) cv.style.cssText = 'height:100vh;object-fit:contain'
  if (q.has('still')) return
  const winner = theatre && !q.has('full') ? theatre.dogs[theatre.places[0]].crossing : null
  let t0 = performance.now(), pause: number | null = null, handle = 0
  const loop = (now: number) => {
    const elapsed = Math.max(0, now - t0) / 1000
    r.draw(winner == null ? elapsed % duration : winner - 10 + elapsed % 12)
    handle = requestAnimationFrame(loop)
  }
  handle = requestAnimationFrame(loop)
  if (theatre) cv.addEventListener('click', () => {
    if (pause == null) { pause = performance.now(); cancelAnimationFrame(handle); return }
    t0 += performance.now() - pause
    pause = null
    handle = requestAnimationFrame(loop)
  })
})
