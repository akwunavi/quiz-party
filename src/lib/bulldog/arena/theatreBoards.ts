import { fitList, type PodiumIO, type SelectIO } from '../stageSkin'
import { podiumScores } from './night'
import { cream, font, gold, ink, label, medal, metals, panel, silk, type C } from './theatreLayout'

type City = HTMLImageElement | null

function waterfront(c: C, city: City, finish: boolean) {
  const bg = c.createLinearGradient(0, 0, 0, 1080)
  bg.addColorStop(0, '#0f1333'); bg.addColorStop(.55, '#26365f'); bg.addColorStop(1, '#080d22')
  c.fillStyle = bg; c.fillRect(0, 0, 1920, 1080)
  if (city) c.drawImage(city, finish ? -1100 : 0, 0)
  const haze = c.createLinearGradient(0, 205, 0, 347)
  haze.addColorStop(0, '#141d4000'); haze.addColorStop(1, '#141d40')
  c.fillStyle = haze; c.fillRect(0, 205, 1920, 143)
  c.fillStyle = '#141d40'; c.fillRect(0, 347, 1920, 620)
  c.fillStyle = '#080d23'; c.fillRect(0, 967, 1920, 113)
  c.fillStyle = '#b48348'; c.fillRect(0, 968, 1920, 3)
}

// Глубокая верхняя плоскость под дальними лапами. Линия опоры находится внутри неё.
export const deck = { back: 108, front: 20, width: 400 }
export const steps = [
  { place: 1, x: 274, y: 698 },
  { place: 0, x: 726, y: 606 },
  { place: 2, x: 1178, y: 764 },
]
export const podiumScale = 1.5

function surface(c: C, x: number, y: number, half: number, edge: string) {
  const back = y - deck.back, front = y + deck.front
  const top = c.createLinearGradient(0, back, 0, front)
  top.addColorStop(0, '#785033'); top.addColorStop(.18, '#e0a45b')
  top.addColorStop(.6, '#ffe4aa'); top.addColorStop(1, '#d9984b')
  c.beginPath()
  c.moveTo(x - half + 20, back); c.lineTo(x + half - 20, back)
  c.lineTo(x + half, front); c.lineTo(x - half, front); c.closePath()
  c.fillStyle = top; c.fill()
  c.lineWidth = 3; c.strokeStyle = edge; c.stroke()
  c.fillStyle = '#6f361e'; c.fillRect(x - half, front + 2, half * 2, 9)
  c.fillStyle = edge; c.fillRect(x - half, front + 10, half * 2, 4)
}

export function theatreSelect(c: C, city: City, io: SelectIO, alpha: number, scale: number) {
  c.save()
  waterfront(c, city, false)
  c.globalAlpha *= alpha
  c.translate(960, 540); c.scale(scale, scale); c.translate(-960, -540)
  panel(c, 426, 20, 1068, 131, gold, '#11152fed', 24)
  label(c, 'ВЫБЕРИТЕ СВОЕГО БУЛЬДОГА', 960, 84, 52, 1010)
  label(c, io.closed ? 'Выбор закрыт — ставки приняты' : 'Команды выбирают на телефонах — выбор можно менять до старта', 960, 127, 25, 1000, gold)
  silk.forEach((color, i) => {
    const x = 232 + i * 364, n = io.counts[i] ?? 0, edge = n ? gold : '#ae8553'
    const light = c.createRadialGradient(x, 640, 10, x, 640, 358)
    light.addColorStop(0, n ? '#8b3944' : '#425480'); light.addColorStop(1, n ? '#3d1328' : ink)
    panel(c, x - 165, 276, 330, 680, edge, light, 28)
    medal(c, x, 277, 42, i + 1, color)
    label(c, io.names[i] ?? '', x, 383, 48, 298)
    surface(c, x, 780, 165, edge)
    const shadow = c.createRadialGradient(0, 0, 4, 0, 0, 130)
    shadow.addColorStop(0, '#17071bec'); shadow.addColorStop(1, '#30152400')
    c.save(); c.translate(x, 771); c.scale(1, .16); c.fillStyle = shadow; c.fillRect(-130, -130, 260, 260); c.restore()
    io.dog(i, x, 780, 1.32)
    if (n) label(c, 'ВЫБРАН', x, 867, 23, 280, gold)
    label(c, 'СТАВОК', x - 37, 913, 26, 168)
    label(c, String(n), x + 77, 919, 50, 108, n ? gold : '#c9cde0')
  })
  if (io.status) {
    c.fillStyle = '#050921a6'; c.fillRect(0, 0, 1920, 1080)
    const y = io.status.sub ? 435 : 465
    panel(c, 400, y, 1120, io.status.sub ? 210 : 150)
    label(c, io.status.title, 960, y + 93, 52, 1050)
    if (io.status.sub) label(c, io.status.sub, 960, y + 153, 30, 1040, gold)
  }
  c.restore()
}

export function theatrePodium(c: C, city: City, io: PodiumIO, t: number) {
  c.save()
  waterfront(c, city, true)
  panel(c, 286, 22, 880, 132, gold, '#101632eb', 24)
  label(c, 'ПЬЕДЕСТАЛ', 726, 90, 60, 810)
  label(c, 'СКАЧКИ БУЛЬДОГОВ · ИТОГИ ЗАБЕГА', 726, 132, 25, 810, gold)
  if (io.shown >= 3) {
    for (let i = 0; i < 80; i++) {
      const px = (i * 523 % 1400) + 32 * Math.sin(i + t * 2)
      const py = (i * 449 + t * (112 + i % 53)) % 1170 - 165
      if (py < 170 || py > 950) continue
      c.save(); c.translate(px, py); c.rotate(i + t * 3); c.fillStyle = i % 4 ? gold : cream
      c.fillRect(-3, 0, 7 * Math.sin(t * 7 + i), 10); c.restore()
    }
  }
  for (const { place, x, y } of steps) {
    const half = deck.width / 2, metal = metals[place], front = y + deck.front
    const velvet = c.createLinearGradient(x - half, 0, x + half, 0)
    velvet.addColorStop(0, ink); velvet.addColorStop(.5, place === 0 ? '#761c36' : '#304275'); velvet.addColorStop(1, ink)
    panel(c, x - half, front, deck.width, 956 - front, metal, velvet, 8)
    surface(c, x, y, half, metal)
    medal(c, x, (front + 972) / 2, Math.min(87, (925 - front) / 2.6), place + 1, metal)
    if (io.shown < 3 - place) continue
    const dog = io.places[place], teams = io.teamsByDog[dog]
    io.dog(dog, x, y, podiumScale)
    label(c, io.names[dog] ?? '', x, 1014, 38, 390)
    label(c, teams?.length ? fitList(c, teams, 382, 24, font) : 'без ставок', x, 1053, 24, 390, metal)
  }
  podiumScores(c, io, font)
  c.restore()
}
