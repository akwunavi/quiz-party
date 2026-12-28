import { useEffect, useRef } from 'react'
import { points, scoreText, type TeamReport } from '../../lib/eveningReport'
import { ToolBtn } from './EdUi'

export function TeamCard({ row, title, game }: { row: TeamReport; title: string; game: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current?.getContext('2d')
    if (!c) return
    const bg = c.createLinearGradient(0, 0, 1080, 1080)
    bg.addColorStop(0, '#142849')
    bg.addColorStop(1, '#101327')
    c.fillStyle = bg
    c.fillRect(0, 0, 1080, 1080)
    const mint = '#79f4d5', soft = '#cbd5f7'
    function line(ctx: CanvasRenderingContext2D, value: string, y: number, size: number, color = '#fff') {
      ctx.fillStyle = color
      ctx.font = 'bold ' + size + 'px system-ui, sans-serif'
      const letters = Array.from(value)
      while (letters.length && ctx.measureText(letters.join('')).width > 925) letters.pop()
      ctx.fillText(letters.join('') + (letters.length < Array.from(value).length ? '…' : ''), 64, y, 952)
    }
    line(c, 'QUIZ PARTY', 93, 36, mint)
    line(c, title, 160, 42, soft)
    line(c, row.team.name, 290, 82)
    line(c, (row.shared ? 'Делим ' : '') + row.place + '-е место', 450, row.shared ? 82 : 98, mint)
    line(c, scoreText(row.total), 535, 58)
    if (row.graded) line(c, 'Верно · ' + row.correct + ' из ' + row.graded + ' проверенных', 625, 41, soft)
    const history = row.history
    const last = Math.max(2, ...history.map(h => h.place))
    c.lineWidth = 9
    c.strokeStyle = mint
    c.lineJoin = 'round'
    c.beginPath()
    history.forEach((h, i) => {
      const x = 78 + 924 * i / Math.max(1, history.length - 1)
      const y = 739 + 100 * (h.place - 1) / (last - 1)
      c.lineTo(x, y)
      c.fillStyle = mint
      c.fillRect(x - 9, y - 9, 18, 18)
      if (i === history.length - 1 || (i % Math.ceil(history.length / 12) === 0 &&
          (history.length <= 12 || history.length - 1 - i >= history.length / 15))) {
        c.textAlign = 'center'
        c.font = 'bold 36px system-ui, sans-serif'
        c.fillStyle = soft
        c.fillText(String(h.place), x, 904, 70)
        c.textAlign = 'start'
      }
    })
    c.stroke()
    line(c, 'Места по раундам', 699, 32, soft)
    line(c, row.facts[0] ?? 'Спасибо за игру!', 1000, 46)
  }, [row, title])
  function save() {
    if (!ref.current) return
    const a = document.createElement('a')
    a.download = 'Quiz-' + row.team.name.replace(/[^а-яёa-z0-9_-]/gi, '_').slice(0, 48) + '-' + game.slice(0, 8) + '.png'
    a.href = ref.current.toDataURL('image/png')
    a.click()
  }
  return <>
    <canvas ref={ref} width={1080} height={1080} style={{ display: 'block', width: '100%', maxWidth: 420, height: 'auto', borderRadius: 16, marginBlock: 12 }}
      aria-label={row.team.name + ', место ' + row.place + ', баллы ' + points(row.total)} role="img" />
    <ToolBtn icon="download" onClick={save}>Сохранить PNG</ToolBtn>
  </>
}
