// Набережная — только декорации. Положение и время даёт текущая гонка Race V3.
import { rng } from './art'
import { ARENA, worldX } from './camera'
import { prepareFans } from './theatreFans'
import { cream, gold, ink, label, laneHeight, medal, metals, panel, silk, trackTop, type C } from './theatreLayout'
import { theatreX, type TheatreFrame } from './theatreMotion'

type Art = HTMLImageElement | null
const { W, H } = ARENA
const bottom = trackTop + 5 * laneHeight

// Координаты отражений на панораме. Вся вода и городской свет движутся в одной системе координат.
const lights = [37, 72, 96, 140, 167, 205, 233, 263, 324, 381, 432, 456, 486, 536, 570, 597, 643, 668, 701, 748, 774, 816, 840, 868, 911, 935, 976, 1033, 1058, 1104, 1131, 1172, 1202, 1230, 1275, 1304, 1332, 1366, 1390, 1464, 1551, 1599, 1666, 1703, 1736, 1768, 1807, 1838, 1871, 1917, 2020, 2046, 2049, 2073, 2207, 2249, 2281, 2328, 2366, 2434, 2467, 2532, 2560, 2589, 2634, 2665, 2692, 2717, 2741, 2784, 2808, 2835, 2884, 2929, 2977, 3026, 3087]
const random = rng(919)
const ripples = lights.flatMap(x => Array.from({ length: 8 }, () => ({
  x: x + random() * 14 - 7, y: 205 + random() * 128, width: 3 + random() * 14,
  phase: random() * 6.28, speed: 1.7 + random(), strength: random() * .23,
})))

function water(c: C, offset: number, t: number) {
  c.save()
  const alpha = c.globalAlpha
  for (const p of ripples) {
    const x = p.x - offset
    if (x < -20 || x > W + 20) continue
    const a = t * p.speed + p.phase, light = Math.sin(a)
    const w = p.width * (.69 + .29 * Math.cos(a * 1.57))
    c.fillStyle = light > 0 ? cream : ink
    c.globalAlpha = alpha * p.strength * Math.abs(light)
    c.fillRect(x - w / 2 + Math.sin(a * .72) * 1.6, p.y, w, 1.75)
  }
  c.restore()
}

function sparks(c: C, x: number, y: number, elapsed: number, tint: string, radius: number) {
  const t = elapsed / 1.52
  if (t <= 0 || t >= 1) return
  const rad = radius * (1 - (1 - t) ** 3)
  c.save()
  const alpha = c.globalAlpha
  for (let j = 0; j < 39; j++) {
    const q = j * 2.399963, reach = rad * (.58 + .42 * (j % 4) / 3)
    for (let z = 0; z < 3; z++) {
      const d = reach * (1 - z * .065), u = x + d * Math.cos(q), v = y + d * Math.sin(q) + 54 * t * t
      if (v >= 196) continue
      c.globalAlpha = alpha * (1 - t) * (1 - z * .32)
      c.fillStyle = z ? tint : cream
      c.beginPath(); c.arc(u, v, 2.5 - z * .46, 0, Math.PI * 2); c.fill()
    }
  }
  c.restore()
}

function lantern(c: C, x: number) {
  c.fillStyle = ink; c.fillRect(x - 5, 261, 10, 87)
  c.fillStyle = gold; c.fillRect(x - 3, 261, 2, 79)
  for (const [y, w, h] of [[333, 19, 15], [328, 15, 7], [326, 20, 3], [268, 17, 5], [234, 29, 4], [228, 9, 6]]) {
    c.fillStyle = ink; c.fillRect(x - w / 2, y, w, h)
    c.fillStyle = gold; c.fillRect(x - w / 2, y, w, 2)
  }
  const lamp = c.createRadialGradient(x, 252, 0, x, 252, 54)
  lamp.addColorStop(0, '#ffb834ba'); lamp.addColorStop(1, '#ff912100')
  c.fillStyle = lamp; c.fillRect(x - 54, 198, 108, 108)
  c.beginPath(); c.moveTo(x - 12, 238); c.lineTo(x + 12, 238)
  c.lineTo(x + 8, 268); c.lineTo(x - 8, 268); c.closePath()
  c.fillStyle = cream; c.fill(); c.strokeStyle = gold; c.lineWidth = 3; c.stroke()
}

function flag(c: C, x: number, y: number, index: number, t: number) {
  c.fillStyle = ink; c.fillRect(x - 2.5, y, 5, 346 - y)
  c.fillStyle = gold; c.fillRect(x - 1.6, y, 1.6, 346 - y)
  c.beginPath(); c.arc(x, y - 2, 4, 0, Math.PI * 2); c.fill()
  c.fillStyle = ['#e83e42', '#ee9b28', '#138c91', '#923567', '#2165bc'][index % 5]
  c.beginPath()
  for (let i = 0; i <= 24; i++) {
    const s = 1 - Math.abs(1 - i / 12)
    const v = t * 4.8 - s * 5.2 + index * 3
    c.lineTo(x + 2 + s * 70, y + 5 + s * 18 + s * 5 * Math.sin(v) + (i > 12 ? 36 * (1 - s) : 0))
  }
  c.closePath(); c.fill(); c.strokeStyle = '#ffedc47a'; c.lineWidth = 1; c.stroke()
}

function rail(c: C, offset: number) {
  c.fillStyle = '#1b1123'; c.fillRect(0, 333, W, 15)
  c.fillStyle = ink; c.fillRect(0, 302, W, 7)
  c.fillStyle = gold; c.fillRect(0, 302, W, 2); c.fillRect(0, 333, W, 2)
  for (let x = -(offset % 44); x < W; x += 44) {
    c.fillStyle = ink; c.fillRect(x - 3, 307, 6, 27)
    c.fillStyle = '#a5744f'; c.fillRect(x - 2, 308, 1.5, 24)
    c.fillRect(x - 3, 316, 6, 6)
  }
}

// Покрытие, разделители и лампы не зависят от камеры. При недоступной картинке остаются все пять дорожек.
function track(c: C, road: Art) {
  if (road) c.drawImage(road, 0, 347, W, H - 347)
  else {
    c.fillStyle = '#182848'; c.fillRect(0, 347, W, H - 347)
    c.fillStyle = '#ccab72'; for (let y = trackTop; y <= bottom; y += laneHeight) c.fillRect(0, y, W, 3)
  }
  for (let i = 80; i < W; i += 160) {
    c.fillStyle = '#753133'; c.fillRect(i - 23, 354, 46, 19)
    const glow = c.createRadialGradient(i, 363, 0, i, 363, 21)
    glow.addColorStop(0, '#ffcd6bc0'); glow.addColorStop(1, '#ffcd6b00')
    c.fillStyle = glow; c.fillRect(i - 21, 342, 42, 42)
    c.fillStyle = cream; c.beginPath(); c.arc(i, 363, 5, 0, 2 * Math.PI); c.fill()
  }
}

function finish(c: C, x: number) {
  if (x > W + 100) return
  const h = (bottom - trackTop) / 32
  c.fillStyle = ink; c.fillRect(x, trackTop, 44, bottom - trackTop)
  c.fillStyle = cream
  for (let i = 0; i < 32; i++) c.fillRect(x + 22 * (i % 2), trackTop + i * h, 22, h)
  c.fillStyle = gold; c.fillRect(x - 4, trackTop, 4, bottom - trackTop); c.fillRect(x + 44, trackTop, 4, bottom - trackTop)
  panel(c, x - 80, 313, 204, 62)
  label(c, 'ФИНИШ', x + 22, 358, 37, 182)
}

export function buildTheatre(city: Art, audience: Art, road: Art) {
  const fans = prepareFans(audience)
  return {
    city,
    destroy: fans.destroy,
    draw(c: C, f: TheatreFrame, t: number, names: string[], first = Infinity, places: number[] = []) {
      c.save()
      if (city) {
        c.drawImage(city, -f.far, 0)
        water(c, f.far, t)
      } else {
        c.fillStyle = ink; c.fillRect(0, 0, W, 347)
      }
      sparks(c, 1255 - f.far, 54, t, gold, 48)
      sparks(c, 1972 - f.far, 69, t - first * .4, '#faa088', 41)
      sparks(c, 2612 - f.far, 65, t - first + .42, gold, 60)
      sparks(c, 2473 - f.far, 48, t - first + .07, '#ff6a69', 52)
      sparks(c, 2746 - f.far, 73, t - first - .48, gold, 55)
      rail(c, f.bridge)
      fans.draw(c, f.bridge, t, first, (x, n) => {
        if (n % 3 === 0) lantern(c, x)
        else if (n % 3 === 1) { flag(c, x - 46, 241, n, t); flag(c, x + 17, 258, n + 1, t) }
        else { lantern(c, x - 32); flag(c, x + 19, 244, n + 2, t) }
      })
      track(c, road)
      if (t < 3.4) {
        const x = theatreX(0, f) + 65
        c.save(); c.globalAlpha *= Math.min(1, (3.4 - t) / 1.8)
        c.fillStyle = cream; c.fillRect(x - 3, trackTop, 8, bottom - trackTop); c.fillRect(x + 10, trackTop, 3, bottom - trackTop)
        c.restore()
      }
      finish(c, worldX(1) - f.x)
      silk.forEach((color, i) => {
        const y = trackTop + laneHeight * (i + .5)
        panel(c, 20, y - 37, 245, 80, '#c49861')
        medal(c, 61, y + 3, 25, i + 1, color)
        label(c, names[i] ?? '', 168, y + 16, 40, 166)
        const rank = places.indexOf(i)
        if (rank >= 0) medal(c, 305, y + 3, 31, rank + 1, metals[rank] ?? '#b592aa')
      })
      c.restore()
    },
  }
}
