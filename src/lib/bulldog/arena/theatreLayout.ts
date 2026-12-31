import { fit, text } from '../stageSkin'

export type C = CanvasRenderingContext2D
export const font = 'Scene, Georgia, serif'
export const gold = '#ffcd6b', cream = '#ffedc4', ink = '#0b1431'
export const silk = ['#ee754b', '#ffcd6b', '#4abcb2', '#d078c0', '#90b9ef']
export const metals = ['#e4aa37', '#bccfea', '#e39660']
export const trackTop = 380, laneHeight = 138
export const lanes = silk.map((_, i) => trackTop + (i + 1) * laneHeight - 9)
// Учитываем высоту всех специальных поз, в том числе прыжок за бабочкой.
export const scales = [1.13, 1.14, 1.14, 1.14, 1.14]

export function label(c: C, value: string, x: number, y: number, size: number, width: number, color = cream) {
  text(c, fit(c, value, width, size, font, 'bold'), x, y, size, color, { font, weight: 'bold', align: 'center' })
}

export function panel(c: C, x: number, y: number, w: number, h: number, border = gold, fill: string | CanvasGradient = ink, cut = 14) {
  c.fillStyle = fill; c.strokeStyle = border; c.lineWidth = 3
  c.beginPath()
  c.moveTo(x + cut, y); c.lineTo(x + w - cut, y); c.lineTo(x + w, y + cut)
  c.lineTo(x + w, y + h - cut); c.lineTo(x + w - cut, y + h)
  c.lineTo(x + cut, y + h); c.lineTo(x, y + h - cut); c.lineTo(x, y + cut)
  c.closePath(); c.fill(); c.stroke()
}

export function medal(c: C, x: number, y: number, r: number, n: number, edge: string) {
  c.fillStyle = ink; c.strokeStyle = edge; c.lineWidth = r * .13
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.stroke()
  label(c, String(n), x, y + r * .48, Math.round(r * 1.3), r * 1.82)
}
