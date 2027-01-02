// «Ночной забег». Верх и низ одной иллюстрации 1190×1322, между ними оставлен зазор.
// Бег, позы, касание финиша и места берём у игровой модели, а не у ролика.
import { ARENA } from './camera'
import { fit, text, type PodiumIO } from '../stageSkin'

type C = CanvasRenderingContext2D
const { W, H } = ARENA
const font = '"Russo One", Arial, sans-serif'
const gold = '#ffdb91'
export const NIGHT = {
  start: 408, finish: 1740,
  lanes: [450, 601, 752, 903, 1054],
  scale: ARENA.LANE_K.map(k => k * 1.15),
}

function glow(c: C, x: number, y: number, w: number, h: number, color: string) {
  c.save()
  c.translate(x, y); c.scale(w, h)
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  g.addColorStop(0, color); g.addColorStop(1, color.slice(0, 7) + '00')
  c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore()
}

function flashes(c: C, t: number, podium = false) {
  for (let j = 0; j < 19; j++) {
    const dt = (t + j * 1.783) % (podium ? 2.4 : 4.2)
    if (dt >= .17) continue
    const r = Math.sin(dt * Math.PI / .17) * (podium ? 37 : 26)
    const x = 26 + j * 677 % 1860, y = (podium ? 440 : 218) + j * 137 % 59
    glow(c, x, y, r * 1.6, r * 1.5, '#c7deffb0')
    glow(c, x, y, Math.max(.1, r * .19), r * 1.7, '#eef5ffdd')
    glow(c, x, y, r * 1.6, Math.max(.1, r * .19), '#ffffffef')
  }
}

export function nightTrack(c: C, art: HTMLImageElement, names: string[], t: number) {
  c.save()
  c.drawImage(art, 0, 0, 1190, 657, 0, 0, W, H)
  flashes(c, t)
  const shade = c.createLinearGradient(0, 0, W, 0)
  shade.addColorStop(0, '#04143a62'); shade.addColorStop(.24, '#0424590a'); shade.addColorStop(1, '#06184123')
  c.fillStyle = shade; c.fillRect(0, 320, W, H - 320)
  NIGHT.lanes.forEach((y, i) => {
    if (i % 2) { c.fillStyle = '#081e522e'; c.fillRect(0, y - 131, W, 151) }
    if (i < 4) { c.fillStyle = '#b6d7fc84'; c.fillRect(0, y + 19, W, 2) }
    c.save(); c.translate(32, y - 40); c.transform(1, 0, -.17, 1, 0, 0)
    text(c, '0' + (i + 1), 0, 0, 46, '#f3f6ffd9', { font })
    text(c, fit(c, (names[i] ?? '').toUpperCase(), 142, 29, font), 87, -3, 29, '#fff9e9', { font })
    c.restore()
  })
  const x = NIGHT.finish
  const halo = c.createLinearGradient(x - 24, 0, x + 24, 0)
  halo.addColorStop(0, '#ffb93200'); halo.addColorStop(.5, '#ffa72a78'); halo.addColorStop(1, '#ffbb3000')
  c.fillStyle = halo; c.fillRect(x - 24, 320, 48, H - 320)
  c.fillStyle = '#ffb02c'; c.fillRect(x - 5, 320, 10, H - 320)
  c.fillStyle = '#fff4c9'; c.fillRect(x - 2, 320, 4, H - 320)
  c.restore()
}

// У финиша сам нос, а не край прозрачной ячейки, пересекает черту при progress=1.
// Плавно включаем поправку только вблизи черты, чтобы не выравнивать прыжки и развороты.
export function nightX(progress: number, offset: number) {
  const x = NIGHT.start + (NIGHT.finish - NIGHT.start) * progress
  const u = Math.max(0, Math.min(1, (140 - Math.abs(x - NIGHT.finish)) / 106))
  return x - offset * u * u * (3 - 2 * u)
}

export function nightShadow(c: C, x: number, y: number, k: number) {
  glow(c, x - 40 * k, y + 1, 109 * k, 17 * k, '#040f31ed')
  glow(c, x - 36 * k, y, 65 * k, 8 * k, '#08102cba')
}

export function podiumScores(c: C, io: PodiumIO, face = font) {
  if (!io.scores.length) return
  const rows = [...io.scores].sort((a, b) => b.points - a.points || a.team.localeCompare(b.team))
  const visible = rows.length > 10 ? rows.slice(0, 9) : rows
  const more = rows.length - visible.length
  const gap = Math.min(115, Math.floor(780 / visible.length))
  const height = 100 + gap * visible.length + (more ? 48 : 0)
  c.save(); c.translate(1452, Math.min(187, (H - height) / 2))
  c.fillStyle = '#081b3df7'; c.strokeStyle = '#ffcb70'; c.lineWidth = 2
  c.beginPath(); c.roundRect(0, 0, 414, height, 25); c.fill(); c.stroke()
  text(c, 'ОЧКИ КОМАНД', 26, 60, 36, gold, { font: face })
  visible.forEach((row, i) => {
    const y = 87 + gap * i
    c.fillStyle = '#849cc581'; c.fillRect(26, y, 362, 1)
    text(c, fit(c, row.team, 270, 32, face), 26, y + gap * .46, 32, '#f6f7ff', { font: face })
    const name = row.dog ? io.names[row.dog - 1] ?? '' : '—'
    text(c, fit(c, name.toUpperCase(), 270, 22, face), 26, y + gap * .46 + 30, 22, '#afc4ef', { font: face })
    text(c, '+' + row.points, 386, y + gap / 2 + 14, 43, gold, { font: face, align: 'right' })
  })
  if (more) text(c, '… и ещё ' + more, 207, height - 23, 24, '#afc4ef', { font: face, align: 'center' })
  c.restore()
}

const steps = [
  { place: 2, x: 778, y: 1136, scale: 1.46 },
  { place: 1, x: 181, y: 1108, scale: 1.50 },
  { place: 0, x: 480, y: 1055, scale: 1.74 },
]

export function nightPodium(c: C, art: HTMLImageElement, io: PodiumIO, t: number) {
  c.save()
  c.drawImage(art, 0, 663, 1190, 659, 0, 0, W, H)
  flashes(c, t, true)
  const dx = W / 1190, dy = H / 659
  // Дополнительная глубина площадки для дальних лап победителя.
  const x = 480 * dx
  const cap = c.createLinearGradient(x - 264, 0, x + 264, 0)
  ;['#ffecad', '#d28b36', '#ffe4a0', '#ce8632', '#ffecad'].forEach((col, i) => cap.addColorStop(i / 4, col))
  c.beginPath(); c.ellipse(x, 380 * dy, 265, 24, 0, 0, 2 * Math.PI)
  c.fillStyle = cap; c.fill(); c.strokeStyle = '#fff2b2'; c.lineWidth = 2; c.stroke()
  if (io.shown >= 3) {
    for (let i = 0; i < 80; i++) {
      const px = (i * 523 % W) + 32 * Math.sin(i + t * 2)
      const py = (i * 449 + t * (112 + i % 53)) % 1170 - 165
      c.save(); c.translate(px, py); c.rotate(i + t * 3); c.fillStyle = i % 4 ? '#ffcd57' : '#fffde6'
      c.fillRect(-3, 0, 7 * Math.sin(t * 7 + i), 10); c.restore()
    }
  }
  for (const step of steps) {
    if (io.shown < 3 - step.place) continue
    const i = io.places[step.place]
    io.dog(i, step.x * dx, (step.y - 663) * dy, step.scale)
    text(c, fit(c, io.names[i] ?? '', 380, 34, font), step.x * dx, 1055, 34, '#fff6db', { font, align: 'center', shadow: '#000' })
  }
  podiumScores(c, io)
  c.restore()
}
