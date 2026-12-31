import { useMemo } from 'react'
import type { GameState, MelodyState, MechanicKey } from '../types/quiz'
import type { LoadedPack, LoadedRound } from './roundMeta'
import { duelOf, duelSetOver } from './duel'
import { mazeOf, mazeSetOver } from './maze'

type Values = Record<string, number>
type Field = [key: string, label: string, initial: number, min: number, max: number]
const standard: Field[] = [
  ['timer_seconds','На вопрос',30,5,600],
  ['autoAdvanceSec','Автолистание · 0 вручную',0,0,60],
  ['answerTimeSeconds','Сбор ответов',60,5,600],
]
const special: Partial<Record<MechanicKey, Field[]>> = {
  wager: [['wagerAnswerSec','На ответ',60,5,600]],
  spy: [['discussionSec','Обсуждение блока',60,1,600]],
  melody: [
    ['spinSec','Рулетка',5,2,8], ['bidSec','Приём ставок',10,3,60],
    ['answerSec','Первая команда',30,5,120], ['passAnswerSec','Вторая команда',10,5,60],
    ['trackSec','Длина трека',30,15,180],
  ],
  melody_duel: [
    ['maxBidSec','Максимальная ставка',10,1,30], ['secondListenSec','Повторный фрагмент',10,1,60],
    ['answerSec','На ответ',20,20,300],
  ],
  maze: [
    ['previewSec','Показ карты',20,0,60], ['pauseSec','Пауза после выбора',3,1,10],
    ['listenMin','Отрывок от',15,5,60], ['listenMax','Отрывок до',30,5,120], ['answerSec','На ответ',15,10,60],
  ],
  four_pics: [
    ['p1Sec','Попытка 1',30,5,120], ['p2Sec','Попытка 2',20,5,120], ['p3Sec','Попытка 3',10,5,120],
    ['shortSec','Если ответили все',10,3,60],
  ],
  blitz: [['teamSeconds','Запас на команду',60,10,600]],
  race: [['courseSec','Время дистанции',42,20,120]],
  sprint: [
    ['startDelaySec','Чтение до старта',5,0,30], ['timer_seconds','Общий таймер',120,5,600],
    ['afterTimerSec','Пауза до разбора',5,0,30],
  ],
  anagram: [['timer_seconds','На сборку',45,5,600], ['hintIntervalSec','Подсказки · 0 выкл.',10,0,60]],
  jeopardy: [['clipSeconds','Длина фрагмента',30,5,180]],
}
export function timingFields(round: LoadedRound): Field[] {
  const fields = [...(special[round.mechanic] ?? standard)]
  if ((round.settings as {recap_before_answers?: boolean})?.recap_before_answers) fields.push(['recapSec','Повтор · на слайд',5,1,60])
  // Длительность можно менять, добавлять новый этап в маршрут игры нельзя.
  return (round.settings as { break_after_minutes?: number })?.break_after_minutes
    ? [...fields, ['break_after_minutes','Перерыв, мин',10,1,60]]
    : fields
}

// Только известные числовые поля. Не подмешиваем в пакет произвольные данные из jsonb.
function clean(round: LoadedRound, values: Values): Values {
  return Object.fromEntries(timingFields(round).flatMap(([key,,,lo,hi]) => {
    const n = values[key]
    return Number.isInteger(n) && n >= lo && n <= hi ? [[key,n]] : []
  }))
}

export function timingValues(round: LoadedRound, gs: GameState, index: number): Values {
  const saved = gs.melody?.remoteTiming
  const scope = { game: gs.game_id, round: index }
  const over = round.mechanic === 'maze' ? mazeOf(gs.melody,scope)?.over
    : round.mechanic === 'melody_duel' ? duelOf(gs.melody,scope)?.over : null
  return packTimingValues(round, { ...(saved?.game === gs.game_id ? saved.rounds?.[round.id] : null), ...over })
}

export function packTimingValues(round: LoadedRound, overrides: Record<string, unknown> = {}): Values {
  const source: Record<string,unknown> = { ...round.settings, timer_seconds: round.timer_seconds, ...overrides }
  return Object.fromEntries(timingFields(round).map(([k,,d]) => [k,Number(source[k] ?? d)]))
}

export function timingError(round: LoadedRound, values: Values) {
  const bad = timingFields(round).find(([key,,,min,max]) =>
    !Number.isInteger(values[key]) || values[key] < min || values[key] > max)
  if (bad) return bad[1] + ' — целое число от ' + bad[3] + ' до ' + bad[4]
  return values.listenMin > values.listenMax ? 'Начало диапазона больше конца' : ''
}

export function timingPatch(gs: GameState, round: LoadedRound, index: number, draft: Values): MelodyState | null {
  if (gs.pack_id !== round.pack_id || timingError(round,draft)) return null
  const values = clean(round,draft)
  const bag = gs.melody ?? {}
  const old = bag.remoteTiming?.game === gs.game_id ? bag.remoteTiming : undefined
  const scope = { game: gs.game_id, round: index }
  const duel = round.mechanic === 'melody_duel' && duelOf(bag,scope)
  if (duel && duel.stage !== 'idle' && duel.stage !== 'topic') return null
  const maze = round.mechanic === 'maze' && mazeOf(bag,scope)
  let hold = old?.hold
  if (index === gs.round_number && gs.timer_started_at && ['question','answer_time','break'].includes(gs.phase)
    && !(hold?.id === round.id && sameStart(hold.started, gs.timer_started_at))) {
    hold = { id: round.id, started: gs.timer_started_at, values: old?.rounds[round.id] ?? {} }
  }
  const next: MelodyState = { ...bag, remoteTiming: { game: gs.game_id, hold,
    rounds: { ...old?.rounds, [round.id]: values } } }
  const spy = bag.spy
  if (spy && spy.game === gs.game_id && spy.id === round.id && spy.round === index && spy.phase !== 'talk')
    next.spy = {...spy,seconds:values.discussionSec,rev:spy.rev+1}
  if (duel) next.duel = duelSetOver(duel, { answerSec: values.answerSec }) ?? duel
  if (maze) next.maze = mazeSetOver(maze,values,round.settings) ?? maze
  return next
}

export function sameStart(a: string, b: string | null) {
  return a === b || (b != null && Date.parse(a) === Date.parse(b))
}

function effective(gs: GameState | null) {
  const timing = gs?.melody?.remoteTiming
  if (!gs || !timing || timing.game !== gs.game_id) return null
  const { hold, rounds } = timing
  return hold && sameStart(hold.started, gs.timer_started_at) ? { ...rounds, [hold.id]: hold.values } : rounds
}

function apply(pack: LoadedPack, overrides: Record<string, Values> | null): LoadedPack {
  if (!overrides) return pack
  return { ...pack, rounds: pack.rounds.map(round => {
    const raw = overrides[round.id]
    if (!raw) return round
    const { timer_seconds = round.timer_seconds, ...settings } = clean(round, raw)
    return { ...round, timer_seconds, settings: { ...round.settings, ...settings } }
  }) }
}

export function applyRemoteTiming(pack: LoadedPack, gs: GameState | null) {
  return apply(pack,effective(gs))
}

// Опрос сессии пересоздаёт объекты. Стабильные ссылки на раунды нужны эффектам проектора.
export function useTimedPack(pack: LoadedPack | null, gs: GameState | null) {
  const key = JSON.stringify(effective(gs) ?? null)
  return useMemo(() => pack && apply(pack,JSON.parse(key)), [pack,key])
}
