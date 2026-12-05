import { describe, expect, it } from 'vitest'
import { MELODY_LISTEN_LEAD_MS, MELODY_LISTEN_SEC, MELODY_RELOAD_SLACK_MS, cueRemaining, listenCueSchedule, listenLeadLeft } from '../melodyCue'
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

describe('«Мелодия»: отсчёт сигнала от момента, когда проектор УВИДЕЛ стадию (ревью 10.84)', () => {
  const now = 1_700_000_000_000
  it('опрос отстал на 2,5 с от записи в БД — пауза всё равно полные 3 с', () => {
    const r = listenLeadLeft({ now, firstSeenAt: null, dbStageStart: now - 2500 })
    expect(r.leadLeft).toBe(MELODY_LISTEN_LEAD_MS)
    expect(r.seenAt).toBe(now)
  })
  it('перезапуск эффекта той же стадии не растягивает паузу: считается от запомненного момента', () => {
    const r = listenLeadLeft({ now: now + 1200, firstSeenAt: now, dbStageStart: now - 2500 })
    expect(r.leadLeft).toBe(MELODY_LISTEN_LEAD_MS - 1200)
  })
  it('вкладку перезагрузили посреди стадии (БД: стадия давно) — часы БД, паузы нет', () => {
    const r = listenLeadLeft({ now, firstSeenAt: null, dbStageStart: now - (MELODY_LISTEN_LEAD_MS + MELODY_RELOAD_SLACK_MS + 500) })
    expect(r.leadLeft).toBe(0)
  })
  it('нет дедлайна — полная пауза; запомненный момент в далёком прошлом даёт 0, не отрицательное', () => {
    expect(listenLeadLeft({ now, firstSeenAt: null, dbStageStart: null }).leadLeft).toBe(MELODY_LISTEN_LEAD_MS)
    expect(listenLeadLeft({ now, firstSeenAt: now - 9000, dbStageStart: null }).leadLeft).toBe(0)
  })
  it('контекст был suspended: после resume ноты сдвигаются на прошедшее время, прошедшие пропускаются, «го» остаётся по настенным часам', () => {
    const n = cueRemaining(listenCueSchedule(), 1500)
    expect(n.map(x => x.at)).toEqual([500, 1500])        // тик на 2000 и «го» на 3000 при 1500 мс ожидания
    expect(n[n.length - 1].bell).toBe(true)
    expect(cueRemaining(listenCueSchedule(), 0)).toHaveLength(4)
    expect(cueRemaining(listenCueSchedule(), 3500)).toHaveLength(0)
  })
})

describe('ревью 10.88: сигнал после «сбросить плитки» и той же плитки', () => {
  it('новый заход на стадию той же плитки — другой id, отсчёт начинается заново', async () => {
    const { cueStageId, cueFirstSeenAt, listenLeadLeft } = await import('../melodyCue')
    const first = cueStageId('0-1', '2026-01-01T10:00:08.000Z')
    const seen = { id: first, at: 1000 }
    expect(cueFirstSeenAt(seen, first)).toBe(1000)                                   // перезапуск эффекта внутри стадии не растягивает паузу
    const again = cueStageId('0-1', '2026-01-01T10:20:08.000Z')                       // та же плитка после сброса
    expect(again).not.toBe(first)
    expect(cueFirstSeenAt(seen, again)).toBeNull()
    const lead = listenLeadLeft({ now: 1_200_000, firstSeenAt: cueFirstSeenAt(seen, again), dbStageStart: 1_200_000 - 100 })
    expect(lead.leadLeft).toBeGreaterThan(2500)                                      // «тик-тик-тик» снова звучит
  })
})
