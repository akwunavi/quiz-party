// «За кулисами». Задники и настил рисуем один раз при подготовке раунда.
// В кадре перемещаем их относительно камеры. Игровое время приходит из Race V3.
import { cv, rng } from './art'
import { ARENA, worldX } from './camera'
import { NIGHT } from './night'
import { fit, text } from '../stageSkin'
import { theatreFrame, theatreX, type TheatreFrame } from './theatreMotion'

type C = CanvasRenderingContext2D
type Art = HTMLImageElement | null
const { W, H } = ARENA
const horizon = 320
const font = 'Scene, Georgia, serif'
const gold = '#ffdb91'

function band(c: C, y: number, height: number, colors: string[]) {
  const gradient = c.createLinearGradient(0, y, 0, y + height)
  colors.forEach((v, i) => gradient.addColorStop(i / (colors.length - 1), v))
  return gradient
}

function pool(c: C, x: number, y: number, w: number, h: number, color: string) {
  c.save()
  c.translate(x, y); c.scale(w, h)
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  g.addColorStop(0, color); g.addColorStop(1, color.slice(0, 7) + '00')
  c.fillStyle = g; c.fillRect(-1, -1, 2, 2)
  c.restore()
}

function sky() {
  const layer = cv(W, horizon)
  const c = layer.getContext('2d')!, random = rng(919)
  c.fillStyle = band(c, 0, horizon, ['#100f31', '#31275f', '#9d4c77', '#ffa968'])
  c.fillRect(0, 0, W, horizon)
  pool(c, 510, horizon, 775, 275, '#ff92609a')
  for (let i = 0; i < 245; i++) {
    const x = random() * W, y = random() * horizon, k = random()
    c.fillStyle = k < .82 ? '#ffecd799' : '#fff3d4'
    c.fillRect(x, y, 1 + k, 1 + k)
    if (k > .95) {
      c.fillRect(x - 3, y + 1, 8, 1)
      c.fillRect(x + 1, y - 5, 1, 12)
    }
  }
  return layer
}

// Фасады на двух независимых планах. В ближнем ряду узнаваемые ориентиры
// меняются по ходу забега — башня с часами, купол и шпили старого города.
function skyline(near: boolean) {
  const layer = cv(near ? 2880 : 1920, horizon)
  const c = layer.getContext('2d')!, random = rng(near ? 21 : 47)
  let x = 0, index = 0
  while (x < layer.width) {
    const width = Math.min(layer.width - x, Math.round((near ? 76 : 38) + random() * (near ? 90 : 54)))
    const tower = width >= 77 && index % 7 === 3
    const dome = width >= 80 && index % 9 === 6
    const y = tower ? 118 : dome ? 155 : Math.floor(near ? 199 + random() * 63 : 128 + random() * 90)
    const mid = x + width / 2
    const tone = near ? ['#422348', '#2d2447', '#502646'][index % 3] : '#614069'
    const edge = near ? '#e08260' : '#cd7692'
    c.fillStyle = band(c, y, horizon - y, [tone, near ? '#15132e' : '#9a5673'])
    c.fillRect(x, y, width, horizon - y)
    c.fillStyle = '#140f323e'; c.fillRect(x, y, width * .23, horizon - y)
    c.fillStyle = near ? '#1c183a' : '#51345f'
    c.strokeStyle = edge; c.lineWidth = near ? 2 : 1
    c.beginPath(); c.moveTo(x, y)
    if (dome) c.bezierCurveTo(x + 5, y - 75, x + width - 5, y - 75, x + width, y)
    else {
      const pitch = tower ? 61 : 11 + random() * 24
      c.lineTo(mid, y - pitch); c.lineTo(x + width, y)
    }
    c.fill(); c.stroke()
    if (dome || tower) {
      c.fillStyle = edge; c.fillRect(mid - 1, y - 75, 2, 24)
      c.fillStyle = gold; c.beginPath(); c.arc(mid, y - 75, 3, 0, Math.PI * 2); c.fill()
    }
    c.fillStyle = edge; c.fillRect(x + 1, y + 2, width - 2, 2)
    if (tower) {
      pool(c, mid, y + 32, 49, 48, '#ffb45299')
      c.fillStyle = gold; c.beginPath(); c.arc(mid, y + 32, 21, 0, Math.PI * 2); c.fill()
      c.strokeStyle = '#441e39'; c.lineWidth = 3
      c.beginPath(); c.moveTo(mid, y + 16); c.lineTo(mid, y + 32); c.lineTo(mid + 10, y + 37); c.stroke()
    }
    const step = near ? 23 : 12
    for (let a = x + 8; a < x + width - 12; a += step) {
      for (let b = y + (tower ? 72 : 17); b < horizon; b += step * 1.24) {
        const lit = random()
        c.fillStyle = lit < .54 ? '#17142d85' : lit < .78 ? '#f09867' : '#ffdd91'
        if (!near) { c.fillRect(a, b, 4, 6); continue }
        c.beginPath(); c.arc(a + 5, b, 5, Math.PI, 2 * Math.PI)
        c.lineTo(a + 10, b + 12); c.lineTo(a, b + 12); c.fill()
        c.fillStyle = tone; c.fillRect(a + 4, b, 1.5, 12)
        c.fillRect(a, b + 3, 10, 1.5)
      }
    }
    x += width; index++
  }
  return layer
}

function bridge() {
  const layer = cv(480, horizon), c = layer.getContext('2d')!
  c.fillStyle = '#181329'; c.fillRect(0, 273, layer.width, 47)
  c.fillStyle = '#cb8059'; c.fillRect(0, 273, layer.width, 3)
  for (let x = 20; x < layer.width; x += 40) {
    c.fillStyle = '#753652'; c.beginPath(); c.arc(x, 300, 14, Math.PI, 2 * Math.PI)
    c.lineTo(x + 14, horizon); c.lineTo(x - 14, horizon); c.fill()
  }
  c.fillStyle = '#140f25'; c.fillRect(233, 201, 14, 74); c.fillRect(222, 264, 36, 11)
  c.fillStyle = '#be7644'; c.fillRect(235, 201, 3, 63)
  pool(c, 240, 189, 98, 102, '#ffab3edb')
  c.fillStyle = '#f9ae56'; c.beginPath(); c.arc(240, 189, 20, 0, Math.PI * 2); c.fill()
  c.fillStyle = '#fff1c5'; c.beginPath(); c.arc(240, 189, 15, 0, Math.PI * 2); c.fill()
  c.fillStyle = '#612943'; c.fillRect(218, 167, 44, 5); c.fillRect(231, 160, 18, 8)
  c.fillStyle = gold; c.fillRect(237, 153, 6, 8)
  return layer
}

function boards() {
  const layer = cv(924, H - horizon), c = layer.getContext('2d')!, random = rng(877)
  NIGHT.lanes.forEach((y, i) => {
    const top = y - horizon - 130
    c.fillStyle = band(c, top, 150, ['#171831', '#313255', '#4b4568', '#29213d'])
    c.fillRect(0, top, layer.width, 151)
    if (i % 2) { c.fillStyle = '#38204d4d'; c.fillRect(0, top, layer.width, 151) }
    for (let k = 0; k < 5; k++) {
      const by = top + k * 30
      c.fillStyle = '#0a08262b'; c.fillRect(0, by, layer.width, 2)
      for (let px = ((i * 121 + k * 277) % 462); px < layer.width; px += 462) {
        c.fillStyle = '#100a3052'; c.fillRect(px, by, 2, 30)
        c.fillStyle = '#ca93895b'; c.fillRect(px + 2, by, 1, 30)
      }
    }
    for (let j = 0; j < 620; j++) {
      c.fillStyle = j % 3 ? '#08072412' : '#ffd09112'
      c.fillRect(random() * layer.width, top + random() * 150, 5 + random() * 150, random() * 2)
    }
    c.fillStyle = '#dfab7369'; c.fillRect(0, top, layer.width, 2)
  })
  c.fillStyle = '#160e26'; c.fillRect(0, layer.height - 6, layer.width, 6)
  return layer
}

function scroll(c: C, layer: HTMLCanvasElement, x: number, y = 0) {
  const left = Math.round(x) % layer.width
  for (let at = -left; at < W; at += layer.width) c.drawImage(layer, at, y)
}

function beams(c: C, time: number) {
  for (const sign of [-1, 1]) {
    const x = W / 2 + sign * (280 + 92 * Math.cos(time * 1.1))
    c.fillStyle = band(c, 0, horizon, ['#ffe3a810', '#ffcd7550'])
    c.beginPath(); c.moveTo(W / 2 - sign * 290, 0); c.lineTo(x - 189, horizon)
    c.lineTo(x + 189, horizon); c.closePath(); c.fill()
    pool(c, x, horizon, 191, 44, '#ffd78c85')
  }
}

function city(c: C, layers: HTMLCanvasElement[], moon: Art, f: TheatreFrame, t: number) {
  c.drawImage(layers[0], 0, 0)
  if (moon) {
    c.save(); c.translate(1380 - f.x * .135, 0); c.rotate(.044 * Math.sin(t * 1.48))
    c.fillStyle = '#fcb069'; c.fillRect(-1.5, 0, 3, 61)
    c.drawImage(moon, -70, 56, 152, 139); c.restore()
  }
  scroll(c, layers[1], f.far)
  scroll(c, layers[2], f.roofs)
  scroll(c, layers[3], f.bridge)
}

export function buildTheatre(drape: Art, night: Art, moon: Art) {
  const initial = theatreFrame(0, [0])
  const start = theatreX(0, initial) + initial.x
  const layers = [sky(), skyline(false), skyline(true), bridge(), boards()]
  return {
    destroy() { for (const layer of layers) layer.width = layer.height = 0 },
    draw(c: C, f: TheatreFrame, t: number, names: string[]) {
      c.save()
      const a = f.opening
      if (a > 0) {
        c.fillStyle = '#130a29'; c.fillRect(0, 0, W, H)
        if (night) c.drawImage(night, 0, 0, W, H)
        beams(c, t)
        text(c, 'ФИНИШ', W / 2, 224, 97, '#ffe6ad', { font, align: 'center', shadow: '#320a23' })
      }
      if (!a) city(c, layers, moon, f, t)
      else if (a < 1) {
        // Две половины одного задника расходятся от центра, открывая сцену.
        for (const side of [-1, 1]) {
          c.save(); c.translate(side * a * W / 2, 0)
          c.beginPath(); c.rect(side < 0 ? 0 : W / 2, 0, W / 2, horizon); c.clip()
          city(c, layers, moon, f, t)
          c.restore()
        }
      }
      scroll(c, layers[4], f.x, horizon)
      c.fillStyle = band(c, horizon - 12, 14, ['#60203a', '#f8ae55', '#491938'])
      c.fillRect(0, horizon - 12, W, 14)
      for (let x = 240 - f.bridge % 480; x < W + 140; x += 480) {
        pool(c, x, horizon + 16, 150, 440, '#ffb35822')
      }
      // Старт и финиш остаются на настиле. У собак нос совпадает с этой линией.
      for (const mark of [0, 1]) {
        const x = (mark ? worldX(1) : start) - f.x
        if (x < 0 || x > W) continue
        c.fillStyle = mark ? '#ffb245' : '#f2ccaa71'; c.fillRect(x - 5, horizon, 10, H - horizon)
        c.fillStyle = mark ? '#ffffcb' : '#fff0d390'; c.fillRect(x - 2, horizon, 4, H - horizon)
      }
      if (drape) {
        const extra = 184 + 152 * a
        c.drawImage(drape, -extra, -100 - 42 * a, W + 2 * extra, H + 154)
      }
      NIGHT.lanes.forEach((y, i) => {
        text(c, '0' + (i + 1), 93, y - 32, 40, gold, { font, align: 'right', shadow: '#150c20' })
        text(c, fit(c, names[i] ?? '', 130, 32, font), 110, y - 32, 32, '#fff0cb', { font, shadow: '#150c20' })
      })
      c.restore()
    },
  }
}
