import { wagerSeconds } from './wager'
import {spyConfig} from './spy'
// ═══ «Сгенерировать правила» редактора (10.99) ═══
// Строки правил раунда собираются из логики и настроек раунда. Тексты правил мелодии берутся из `melodyAuction.ts`
// (`MELODY_POINTS_LINE`, `melodyTopRuleText`, `MELODY_VOID_RULE`) — один источник с экраном приёма ставок.
// Каждая строка имеет «тему» (`topic`): при «дописать недостающие» тема, которая уже упомянута в ручных строках, не дублируется.
import { MELODY_POINTS_LINE, MELODY_VOID_RULE, MELODY_TOP_RULE_RE, MELODY_VOID_RULE_RE, melodyTopRuleText } from './melodyAuction'
import { STAKES_PENALTY_RULE } from './stakesPenalty'
import { clampStarCount } from './melodyStars'
import { scoreStakesFree, scoreStakesUnique } from './scoring'
import { duelSettingsView } from './duelEditor'
import { mazeSettingsView } from './mazeEditor'

export type RuleTopic = 'judge' | 'time' | 'points' | 'stakes' | 'penalty' | 'top' | 'void' | 'stars' | 'bids' | 'bonus' | 'race' | 'misc'
export type RuleLine = { topic: RuleTopic; text: string }

/** По какому признаку считать, что тема уже есть в ручных строках. Нет шаблона — только точное совпадение текста. */
const TOPIC_RE: Partial<Record<RuleTopic, RegExp>> = {
  top: MELODY_TOP_RULE_RE,
  void: MELODY_VOID_RULE_RE,
  stars: /звёзд|звезд/i,
  penalty: /без ставки|минус значение/i,
  judge: /опечатк/i,
}

/** Тема упомянута в правилах раунда? */
export function rulesMention(rules: readonly string[], topic: RuleTopic): boolean {
  const re = TOPIC_RE[topic]
  return re ? rules.some(r => re.test(r)) : false
}

type RoundLike = { mechanic: string; timer_seconds?: number; settings?: unknown }

/** Строка правил про автопроверку ответов мелодии (10.113) — одна на редактор, генератор и проверки пакета. */
export const MELODY_JUDGE_RULE = 'Ответ вводите на телефоне: регистр, ё и опечатки не важны; спорное решает ведущий.'

const sec = (n: number) => `${n} сек`
/** Склонение по числу: plural(2, ['балл', 'балла', 'баллов']) → «балла». */
export function plural(n: number, f: readonly [string, string, string]): string {
  const a = Math.abs(n) % 100, b = a % 10
  return a > 10 && a < 20 ? f[2] : b === 1 ? f[0] : b >= 2 && b <= 4 ? f[1] : f[2]
}
const pts = (n: number) => `${n} ${plural(n, ['балл', 'балла', 'баллов'])}`
/** Очки с половинками (лабиринт: 0,5 за верный ответ): «0,5 балла», «2,5 балла», «5 баллов». */
const ptsHalf = (n: number) => Number.isInteger(n) ? pts(n) : `${String(n).replace('.', ',')} балла`
/** Очки за вопрос со ставкой по РЕАЛЬНЫМ формулам подсчёта (scoring.ts), а не по памяти: верно/неверно. */
export function stakesExample(mechanic: 'stakes_unique' | 'stakes_free', stake: number): { right: number; wrong: number } {
  const f = mechanic === 'stakes_unique' ? scoreStakesUnique : scoreStakesFree
  return { right: f([{ questionIndex: 0, isCorrect: true, stake }]), wrong: f([{ questionIndex: 0, isCorrect: false, stake }]) }
}
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0')
const num = (v: unknown): number | undefined => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : undefined }

/** Строки правил из логики раунда. Пустой список — для механики нечего вывести (редактор скажет об этом). */
export function generateRoundRules(round: RoundLike): RuleLine[] {
  const s = (round.settings ?? {}) as Record<string, unknown>
  const out: RuleLine[] = []
  const timer = num(round.timer_seconds)
  const time = (what: string) => { if (timer) out.push({ topic: 'time', text: `${what} — ${sec(timer)}.` }) }
  switch (round.mechanic) {
    case 'standard': {
      time('Время на вопрос')
      out.push({ topic: 'points', text: `Верный ответ — ${pts(num(s.pointsPerQuestion) ?? 1)}.` })
      break
    }
    case 'test_stop':
      time('Время на вопрос')
      out.push({ topic: 'points', text: 'Первый неверный ответ останавливает раунд для команды.' })
      break
    case 'rebus':
    case 'four_pics':
    case 'crossword':
    case 'thematic_x2':
      time('Время')
      break
    case 'stakes_unique': {
      const v = Array.isArray(s.stakesValues) ? (s.stakesValues as unknown[]).map(Number).filter(Number.isFinite) : []
      const ex = Math.max(0, ...v) || 2, e = stakesExample('stakes_unique', ex)
      time('Время на вопрос')
      out.push({ topic: 'stakes', text: `Перед каждым вопросом команда ставит баллы${v.length ? ` (${v.join(', ')})` : ''}; каждое значение можно использовать только один раз за раунд. Верный ответ — ставка плюс 1 балл, неверный — минус ставка (со ставкой ${ex}: ${signed(e.right)} или ${signed(e.wrong)}).` })
      if (s.penalizeMissingStakes) out.push({ topic: 'penalty', text: STAKES_PENALTY_RULE })
      break
    }
    case 'stakes_free': {
      const v = Array.isArray(s.stakesValues) ? (s.stakesValues as unknown[]).map(Number).filter(Number.isFinite) : []
      const ex = Math.max(0, ...v) || 2, e = stakesExample('stakes_free', ex), n = stakesExample('stakes_free', 0)
      time('Время на вопрос')
      out.push({ topic: 'stakes', text: `Перед каждым вопросом команда выбирает ставку${v.length ? ` (${v.join(' или ')})` : ''}; значения можно повторять. Со ставкой ${ex}: верный ответ ${signed(e.right)}, неверный ${signed(e.wrong)}. Без ставки: верный ответ — ${pts(n.right)}, неверный — ${n.wrong}.` })
      break
    }
    case 'sprint':
      time('Время раунда')
      out.push({ topic: 'points', text: `За каждый верный ответ — ${pts(num(s.pointsPerQuestion) ?? 2)}.` })
      out.push({ topic: 'bonus', text: `Все ответы верны — бонус ${pts(num(s.allCorrectBonus) ?? 5)}.` })
      break
    case 'anagram':
      time('Время на фразу')
      out.push({ topic: 'points', text: s.mode === 'race' ? 'Гонка: балл получает первая команда, собравшая фразу верно.' : `Верная фраза — ${pts(num(s.pointsPerQuestion) ?? 1)}.` })
      break
    case 'melody_duel': {
      const d = duelSettingsView(s)
      out.push({ topic: 'bids', text: `Играют парами. Тема мелодии объявляется до торга; команды по очереди называют, за сколько секунд угадают (от ${d.maxBidSec} до 1 — каждая следующая ставка меньше предыдущей), или выходят из торга («Пас»). ${d.bidMode === 'phones' ? 'Ставки — с телефонов, по очереди.' : 'Ставки — вслух.'}` })
      out.push({ topic: 'time', text: `Играет команда, назвавшая меньше секунд. Одна попытка: ответ вводите на телефоне, на ответ — ${sec(d.answerSec)}.` })
      out.push({ topic: 'misc', text: `Не угадала — вторая команда слушает ${sec(d.secondListenSec)} с той же точки, тоже одна попытка.` })
      out.push({ topic: 'points', text: 'Первая верно — 2 балла, вторая — 1. Неверный ответ ничего не отнимает; сколько секунд поставили — на очки не влияет.' })
      if (d.autoJudge) out.push({ topic: 'judge', text: MELODY_JUDGE_RULE })
      if (d.circles > 1) out.push({ topic: 'misc', text: `Кругов — ${d.circles}: после каждого круга пары собираются заново по очкам раунда.` })
      break
    }
    case 'wager':
      out.push({topic:'misc',text:'От последнего места к первому по кругу убираем темы, пока не останется одна.'},
        {topic:'stakes',text:'До чтения вопроса сделайте тайную ставку от нуля до личного лимита с шагом 0,1. Её можно менять до закрытия ведущим.'},
        {topic:'time',text:`Минута на ставки, затем ждём всех. Отвечать можно сразу. После озвучки на ответ — ${sec(wagerSeconds(s))}.`},
        {topic:'points',text:'Верный ответ прибавляет ставку, ошибка или пропуск вычитают её. Суммы откроются в финале.'})
      break
    case 'spy': {
      const cfg = spyConfig(s)
      out.push({topic:'misc',text:'Ищем голос исполнителя на экране. Если он слышен в отрывке, даже в дуэте, нажмите «Да». Если нет — «Нет».'})
      out.push({topic:'time',text:'Десять треков подряд, затем '+sec(cfg.seconds)+' на обсуждение. До закрытия можно менять все ответы.'})
      out.push({topic:'points',text:'Верный ответ — '+pts(cfg.points)+'. Ошибка или пропуск — 0. После разбора переходим к следующему исполнителю, если он есть.'})
      break
    }
    case 'maze': {
      const m = mazeSettingsView(s)
      const place = m.placePoints.slice(0, 3).map((v, i) => `${i + 1} место — ${ptsHalf(v)}`).join(', ')
      out.push({ topic: 'misc', text: 'У каждой команды свой лабиринт, и он скрыт туманом. На каждой развилке — две-три дороги с цифрами: команда выбирает цифру, дальше звучит мелодия.' })
      out.push({ topic: 'time', text: `Выбор дороги — ${m.chooseMode === 'phones' ? 'с телефона' : 'вслух'}; перед треком пауза ${sec(m.pauseSec)}, на ответ — ${sec(m.answerSec)} после отрывка.` })
      out.push({ topic: 'points', text: `Верно — дорога открывается: ведёт вперёд — шаг вперёд, тупик — ход сгорает, но ${ptsHalf(m.perCorrect)} за верный ответ всё равно ваши. Неверно — дорога не открывается, мелодия может выпасть снова. Ходим по кругу.` })
      out.push({ topic: 'bonus', text: `Кто вышел первым, остальные доигрывают круг. Очки за места: ${place || '—'}; не вышедшие — по пройденным развилкам.` })
      if (m.autoJudge) out.push({ topic: 'judge', text: MELODY_JUDGE_RULE })
      break
    }
    case 'race':
      out.push({ topic: 'race', text: 'Команды ставят на бульдога от 1 до 5; победитель забега неизвестен до старта. Баллы по месту: 1 — 5, 2 — 4, 3 — 3, 4 — 2, 5 — 1.' })
      break
    case 'melody': {
      out.push({ topic: 'points', text: MELODY_POINTS_LINE })
      out.push({ topic: 'bids', text: `Ставка — за сколько секунд команда угадает мелодию (2, 4, 6, 8 или 10); на совещание — ${sec(num(s.bidSec) ?? 10)}.` })
      if (s.autoJudge) out.push({ topic: 'judge', text: MELODY_JUDGE_RULE })
      const top = melodyTopRuleText(s)
      if (top) out.push({ topic: 'top', text: top })
      if (s.voidTies) out.push({ topic: 'void', text: MELODY_VOID_RULE })
      const tracks = Array.isArray(s.themes) ? (s.themes as { tracks?: unknown[] }[]).reduce((n, t) => n + (t.tracks?.length ?? 0), 0) : 0
      const stars = clampStarCount(s.starCount, tracks)      // как в игре: не больше числа треков
      if (stars > 0) out.push({ topic: 'stars', text: `В раунде ${stars} ${plural(stars, ['звёздная плитка', 'звёздные плитки', 'звёздных плиток'])}: выигрыш за такую плитку ×${Number(s.starMult) === 3 ? 3 : 2}. Звезда открывается после закрытия ставок.` })
      out.push({ topic: 'time', text: `На ответ — ${sec(num(s.answerSec) ?? 30)}, второй команде — ${sec(num(s.passAnswerSec) ?? 10)}.` })
      break
    }
    default:
      time('Время')
  }
  return out
}

/** Слияние со строками, которые уже есть. `replace` — только сгенерированные. `append` — ручные строки остаются, дописываются
 *  сгенерированные, чья тема не упомянута и текст не совпадает дословно (без дублей). */
export function mergeRules(existing: readonly string[], generated: readonly RuleLine[], mode: 'replace' | 'append'): string[] {
  if (mode === 'replace') return generated.map(g => g.text)
  const have = existing.map(r => r.trim()).filter(Boolean)
  const out = [...have]
  for (const g of generated) {
    if (have.includes(g.text.trim()) || rulesMention(have, g.topic)) continue
    out.push(g.text)
  }
  return out
}

/** Переставить строку правил: на `to` (после удаления); границы зажимаются. */
export function moveRule(rules: readonly string[], from: number, to: number): string[] {
  if (from < 0 || from >= rules.length) return [...rules]
  const out = [...rules]
  const [x] = out.splice(from, 1)
  out.splice(Math.max(0, Math.min(out.length, to)), 0, x)
  return out
}
