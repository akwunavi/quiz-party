import { describe, expect, it } from 'vitest'
import { MELODY_LISTEN_LEAD_MS, MELODY_LISTEN_SEC, listenCueSchedule } from '../melodyCue'
import { melodyPick, melodySpin } from '../melody'

describe('«Мелодия»: сигнал перед секундой трека (10.83)', () => {
  it('три низких тика через равные интервалы и высокий «го» ровно на старте трека', () => {
    const n = listenCueSchedule()
    expect(n).toHaveLength(4)
    expect(n.map(x => x.at)).toEqual([0, 1000, 2000, MELODY_LISTEN_LEAD_MS])
    expect(n[3].bell).toBe(true)
    expect(n[3].freq).toBeGreaterThan(n[2].freq * 1.5)
    expect(n.slice(0, 3).every(x => !x.bell)).toBe(true)
  })

  it('сжатая пауза (повторный запуск посреди стадии) сохраняет порядок и «го» в конце', () => {
    const n = listenCueSchedule(1200)
    expect(n.map(x => x.at)).toEqual([0, 400, 800, 1200])
  })

  it('стадия listen живёт дольше паузы + секунды (иначе защита от сдвига часов сочтёт дедлайн чужим)', () => {
    expect(MELODY_LISTEN_SEC * 1000).toBeGreaterThan(MELODY_LISTEN_LEAD_MS + 1000)
    const now = 1_700_000_000_000
    for (const m of [melodyPick({}, 'k', 30, now), melodySpin({}, 'k', 1, 5, 30, now)]) {
      expect(m.stage).toBe('listen')
      expect(new Date(m.deadline as string).getTime() - now).toBe(MELODY_LISTEN_SEC * 1000)
    }
  })
})
