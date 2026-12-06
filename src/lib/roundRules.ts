// ═══ «Сгенерировать правила» редактора (10.99) ═══
// Строки правил раунда собираются из логики и настроек раунда. Тексты правил мелодии берутся из `melodyAuction.ts`
// (`MELODY_POINTS_LINE`, `melodyTopRuleText`, `MELODY_VOID_RULE`) — один источник с экраном приёма ставок.
// Каждая строка имеет «тему» (`topic`): при «дописать недостающие» тема, которая уже упомянута в ручных строках, не дублируется.
import { MELODY_POINTS_LINE, MELODY_VOID_RULE, MELODY_TOP_RULE_RE, MELODY_VOID_RULE_RE, melodyTopRuleText } from './melodyAuction'
import { STAKES_PENALTY_RULE } from './stakesPenalty'

export type RuleTopic = 'time' | 'points' | 'stakes' | 'penalty' | 'top' | 'void' | 'stars' | 'bids' | 'bonus' | 'race' | 'misc'
export type RuleLine = { topic: RuleTopic; text: string }

/** По какому признаку считать, что тема уже есть в ручных строках. Нет шаблона — только точное совпадение текста. */
const TOPIC_RE: Partial<Record<RuleTopic, RegExp>> = {
  top: MELODY_TOP_RULE_RE,
  void: MELODY_VOID_RULE_RE,
  stars: /звёзд|звезд/i,
  penalty: /без ставки|минус значение/i,
}

/** Тема упомянута в правилах раунда? */
export function rulesMention(rules: readonly string[], topic: RuleTopic): boolean {
  const re = TOPIC_RE[topic]
  return re ? rules.some(r => re.test(r)) : false
}

type RoundLike = { mechanic: string; timer_seconds?: number; settings?: unknown }

const sec = (n: number) => `${n} сек`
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
      out.push({ topic: 'points', text: `Верный ответ — ${num(s.pointsPerQuestion) ?? 1} балл.` })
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
      time('Время на вопрос')
      out.push({ topic: 'stakes', text: `Перед каждым вопросом команда ставит баллы${v.length ? ` (${v.join(', ')})` : ''}; каждое значение можно использовать только один раз за раунд. Верный ответ — плюс ставка, неверный — минус ставка.` })
      if (s.penalizeMissingStakes) out.push({ topic: 'penalty', text: STAKES_PENALTY_RULE })
      break
    }
    case 'stakes_free': {
      const v = Array.isArray(s.stakesValues) ? (s.stakesValues as unknown[]).map(Number).filter(Number.isFinite) : []
      time('Время на вопрос')
      out.push({ topic: 'stakes', text: `Перед каждым вопросом команда выбирает ставку${v.length ? ` (${v.join(' или ')})` : ''}; значения можно повторять. Верный ответ — плюс ставка, неверный — минус ставка.` })
      break
    }
    case 'sprint':
      time('Время раунда')
      out.push({ topic: 'points', text: `За каждый верный ответ — ${num(s.pointsPerQuestion) ?? 2} балла.` })
      out.push({ topic: 'bonus', text: `Все ответы верны — бонус ${num(s.allCorrectBonus) ?? 5} баллов.` })
      break
    case 'anagram':
      time('Время на фразу')
      out.push({ topic: 'points', text: s.mode === 'race' ? 'Гонка: балл получает первая команда, собравшая фразу верно.' : `Верная фраза — ${num(s.pointsPerQuestion) ?? 1} балл.` })
      break
    case 'race':
      out.push({ topic: 'race', text: 'Команды ставят на бульдога от 1 до 5; победитель забега неизвестен до старта. Баллы по месту: 1 — 5, 2 — 4, 3 — 3, 4 — 2, 5 — 1.' })
      break
    case 'melody': {
      out.push({ topic: 'points', text: MELODY_POINTS_LINE })
      out.push({ topic: 'bids', text: `Ставка — за сколько секунд команда угадает мелодию (2, 4, 6, 8 или 10); на совещание — ${sec(num(s.bidSec) ?? 10)}.` })
      const top = melodyTopRuleText(s.topLimit)
      if (top) out.push({ topic: 'top', text: top })
      if (s.voidTies) out.push({ topic: 'void', text: MELODY_VOID_RULE })
      const stars = Math.floor(Number(s.starCount))
      if (stars > 0) out.push({ topic: 'stars', text: `Звёздных плиток в раунде — ${stars}: выигрыш за такую плитку ×${Number(s.starMult) === 3 ? 3 : 2}. Звезда открывается после закрытия ставок.` })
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
