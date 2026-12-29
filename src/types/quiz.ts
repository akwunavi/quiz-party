// ═══ Доменные типы Quiz Party ═══
// Единый контракт: БД (jsonb) ↔ редактор ↔ игра.
// Опечатка в поле = красное подчёркивание здесь, а не баг на вечеринке.

// ── Пакет ──────────────────────────────────────────────
// 'bank' — хранилище вопросов, в выбор пакета на игре не попадает (см. 0002)
export type PackStatus = 'draft' | 'ready' | 'active' | 'played' | 'archived' | 'bank'
// Новая тема автоматически попадает в проверки компоновки обоих экранов.
export const THEME_KEYS = ['classic', 'new_year', 'potter', 'ny_book', 'ny_home', 'enchanted_forest', 'theatre'] as const
export type ThemeKey = typeof THEME_KEYS[number]

export interface PackSettings {
  bg_music?: string          // общая фоновая музыка вопросов
  // Музыка на экране ожидания. Не задана — играет bg_music.
  lobby_music?: string
  title_music?: string       // музыка титульного экрана
  finale_music?: string      // музыка табло/финала
  timer_seconds?: number     // дефолтный таймер раундов
  max_edits?: number         // дефолт правок ответа
  answers_reveal?: AnswersReveal
  play_mode?: 'phones' | 'paper'   // бумага: без ответов на экране, баллы вручную
  /** Слайды-брифинги: правила, туториал, реклама. Показываются В ЛЮБОЙ
   *  момент игры кнопкой из админки, к раундам не привязаны. */
  info_slides?: InfoSlide[]
  /** Заставка «Интро» — киберпанк-анимация перед первым раундом (отсчёт,
   *  пролёт по фразам, разлом экрана). Показывается ОДИН раз, между лобби
   *  и слайдом-брифингом 'lobby'/раундом 1 — см. HostScreen phase 'intro'. */
  show_intro?: boolean
  /** Финальная заставка — дрон летит мимо надписей и врезается в
   *  последнюю, экран разбивается. Показывается ОДИН раз, сразу по входу
   *  в фазу finale, ДО ретроспективы по раундам и показа победителя —
   *  см. HostScreen, компонент Finale. */
  show_final_cinematic?: boolean
}

export interface InfoSlide {
  id: string
  title: string
  /** Текст: каждая строка — отдельный пункт на экране. */
  body: string
  images: string[]
  /** Показать сводку по раундам: номер, название, число вопросов. */
  show_rounds?: boolean
  /** Показать блок статистики пакета: раунды, вопросы, мини-игра, музыка,
   *  примерное время игры. Числа считает lib/duration.ts:packStats. */
  show_stats?: boolean
  /** Где текст относительно картинок: слева, справа или во всю ширину. */
  layout?: 'left' | 'right' | 'full'
  /** Дополнительная строка внизу: сноска, условие акции, что угодно. */
  note?: string
  /** Когда показывать сам, без кнопки:
   *  'manual'  — только вручную из админки (по умолчанию);
   *  'lobby'   — сразу после лобби, перед первым раундом;
   *  'round:N' — перед заставкой раунда N (нумерация с 1). */
  show_at?: string
}

export interface Pack {
  id: string
  name: string
  status: PackStatus
  theme: ThemeKey
  is_private?: boolean       // виден только владельцам
  /** кто создал пакет. По нему редактор получает право править СВОЙ пакет,
   *  даже если can_edit_all у него выключен (так же считают политики в базе) */
  created_by?: string | null
  settings?: PackSettings
  /** id последней доигранной игры этого пакета (миграция 0010) —
   *  проставляется в finishGame(). Нужен редактору, чтобы выгрузить
   *  статистику ответов вне контекста активной комнаты (issue #3):
   *  сам редактор про game_sessions ничего не знает. Полная история
   *  отыгрышей (не только последний) — в таблице pack_plays (0013),
   *  это поле оставлено как быстрый фолбэк для пакетов, доигранных до
   *  0013 (у них в pack_plays может не быть ничего, кроме бэкфилла). */
  last_game_id?: string | null
  created_at: string
  updated_at: string
}

/** Одна строка истории отыгрышей пакета (миграция 0013). */
export interface PackPlay {
  id: string
  pack_id: string
  game_id: string
  played_at: string
}

// ── Раунд ──────────────────────────────────────────────
export type MechanicKey =
  | 'standard'      // Р0/Р1/Р6-вопросы
  | 'test_stop'     // Р3: стоп после первой ошибки
  | 'rebus'         // Р2: 2 картинки, правило 3+3
  | 'jeopardy'      // Р4: темы × плитки
  | 'stakes_unique' // Р5: ставки 0..5, каждая один раз
  | 'stakes_free'   // Р7: ставка 0|2 (+3 / −2, без ставки 1/0)
  | 'thematic_x2'   // Р6: угадай тему → ×2 (ручная кнопка)
  | 'crossword'     // сетка 6–10 слов
  | 'sprint'        // «120 секунд»: все вопросы на одном слайде
  | 'melody'        // «Угадай мелодию»: аукцион секунд
  | 'race'          // «Скачки бульдогов»: ставка на номер, баллы по месту
  | 'blitz'         // «100 вопросов»: ход по кругу, у каждой команды свой таймер
  | 'four_pics'     // «3 попытки»: 2–4 картинки → слово, 2/1/0.5 балла по фазе
  | 'anagram'       // «Скрэмбл»: буквы фразы перемешаны, собрать обратно; режим standard/race
  | 'melody_duel'   // «Дуэль мелодий»: пары/тройка торгуются секундами, одна попытка (lib/duel*.ts, HANDOFF §3hd)
  | 'wager'
  | 'spy'
  | 'maze'          // «Лабиринт»: у каждой команды свой лабиринт, дорога = мелодия (lib/maze*.ts, HANDOFF §3he)

export type AnswersReveal = 'after_question' | 'after_round' | 'never'

export interface RoundBase {
  id: string
  pack_id: string
  position: number
  mechanic: MechanicKey
  title_lines: string[]
  rules: string[]
  rules_audio: string | null
  timer_seconds: number
  settings: MechanicSettings
  off_scoreboard: boolean
  answers_reveal: AnswersReveal
  meta_line_override: string | null
  status: 'draft' | 'ready'
}

// Настройки по механикам (дискриминируются mechanic'ом раунда)
export interface StandardSettings {
  autoAdvance?: boolean
  autoAdvanceDelayMs?: number
  useTts?: boolean
  pointsPerQuestion?: number
}
export interface TestStopSettings extends StandardSettings {
  stopOnWrong: true
}
export interface StakesSettings {
  stakesValues: number[]        // unique: [0,1,2,3,4,5] · free: [0,2]
  /** только stakes_unique: штраф за непоставленную ставку (по умолчанию выкл),
   *  lib/stakesPenalty.ts, HANDOFF §3gn */
  penalizeMissingStakes?: boolean
}
export interface JeopardySettings {
  themes: JeopardyTheme[]
}
export interface JeopardyTheme {
  name: string
  hint?: string        // подсказка к теме: строка под названием на проекторе
  tiles: { value: number; audio: string; correct: string }[]
}
export interface CrosswordSettings {
  grid: CrosswordGrid | null    // null = ещё не сгенерирована
}
export interface SprintSettings {
  pointsPerQuestion?: number    // по умолчанию 2
  allCorrectBonus?: number      // по умолчанию 5
  startDelaySec?: number        // пауза перед стартом таймера (5)
  afterTimerSec?: number        // пауза перед разбором (5)
}
export interface MelodySettings {
  themes: MelodyTheme[]
  spinSec?: number              // анимация выбора (5)
  bidSec?: number               // совещание по ставке (10)
  answerSec?: number            // на ответ первой команде (30)
  passAnswerSec?: number        // на ответ второй после полного трека (10)
  trackSec?: number             // номинальная длина треков в секундах (30) —
                                 // для расчёта случайной точки старта отрывка,
                                 // см. lib/melody.ts:melodyPreviewCeiling
  /** «Звёздные плитки» (10.88, lib/melodyStars.ts): сколько плиток раунда звёздные (0 — выкл, до числа треков)
   *  и во сколько раз умножается ВЕСЬ выигрыш такой плитки (2 или 3). Это стартовые значения: при входе на
   *  доску случайные плитки выбираются и записываются в `melody.stars`, дальше источник правды — мешок. */
  starCount?: number
  starMult?: 2 | 3
  /** «Топ-ставки» (10.91, lib/melodyAuction.ts): 2 и 4 с — «топ», у команды их не больше N за раунд;
   *  исчерпано — минимум 6 с. 'auto' = ⌈треков ÷ команд⌉; нет/0 — выключено (старые пакеты играют как раньше). */
  topLimit?: number | 'auto'
  /** Раздельные лимиты (10.100): на ставку «2 с» и на «4 с». Нет — берётся `topLimit` (старые пакеты — оба значения). 'auto':
   *  4 с = ⌈треков÷команд÷2⌉, 2 с = ⌈треков÷команд÷4⌉; 0 — для этого значения лимита нет. */
  topLimit2?: number | 'auto'
  topLimit4?: number | 'auto'
  /** Одинаковые ставки гасятся: первой играет самая маленькая НЕсовпавшая; нет — выключено (как раньше). */
  voidTies?: boolean
  /** Автопроверка ответов с телефонов (10.113, lib/melodyJudge.ts): нет = выключена (старые пакеты играют как раньше). */
  autoJudge?: boolean
  /** Что считать верным при «Исполнитель — Песня»: 'all' (по умолчанию) — нужно всё, часть уходит в «сомнительно»; 'any' — достаточно одной части. */
  judgeParts?: 'any' | 'all'
}
export type RaceArenaId = 'night' | 'winter'
export interface RaceSettings {
  arenaId?: RaceArenaId
  race_music?: string
  dogs?: string[]               // клички 5 бульдогов
  betSec?: number               // окно ставок (30)
  raceSec?: number              // УСТАРЕЛО (старый упрощённый забег, 18 с) — не используется Race V3
  courseSec?: number            // Race V3: время дистанции собаки с обычным темпом, с (42; 20–120). Забег целиком ≈ 1,3–1,8 × это
}
export interface RevealSettings {
  p1Sec?: number      // фаза 1 (2 картинки), дефолт 30
  p2Sec?: number      // фаза 2 (3 картинки), дефолт 20
  p3Sec?: number      // фаза 3 (4 картинки), дефолт 10
  shortSec?: number   // укороченные фазы 2/3, если все ответили раньше, дефолт 10
}
/** «Скрэмбл» (`anagram`). Таймер — общий `round.timer_seconds`, показ
 *  ответа всегда `after_question` (HANDOFF §3ca). */
export interface AnagramSettings {
  mode?: 'standard' | 'race'    // дефолт standard; race — балл первому верному
  pointsPerQuestion?: number    // дефолт 1
  hintIntervalSec?: number      // дефолт 10; 0 — подсказок нет
  maxEdits?: number             // лимит правок ответа (общий редактор раунда)
}
/** «Дуэль мелодий» (`melody_duel`, 10.125, HANDOFF §3hd). Один трек = один вопрос раунда: тема — `question_text`,
 *  аудио — `media.question[0]`, ответ — `free_text` (+ `accept`). Время на ответ по умолчанию — `round.timer_seconds`. */
export interface DuelSettings {
  /** сколько секунд слушает вторая команда с той же точки (по умолчанию 10) */
  secondListenSec?: number
  /** верхняя граница торга, с (по умолчанию 10); ставки — целые 1…maxBidSec */
  maxBidSec?: number
  /** торг: вслух (ведущий вводит) или с телефонов по очереди; по умолчанию вслух */
  bidMode?: 'voice' | 'phones'
  /** сколько кругов (число матчей на команду фиксирует ведущий); по умолчанию 1 */
  circles?: number
  /** время на ответ после отрывка, с (по умолчанию и минимум 20: набрать на телефоне; зажим — `duelSettingsOf`) */
  answerSec?: number
  autoJudge?: boolean
  judgeParts?: 'any' | 'all'
}
/** Ход торга: `sec` — названные секунды, `null` — «Пас». */
export interface DuelBid { team: string; sec: number | null }
/** Вердикт автопроверки по ответу команды в дуэли (как `MelodyState.judge`, но ключ — номер трека и ход). */
export interface DuelJudge {
  team: string; track: number; turn: number; text: string
  verdict: JudgeVerdict; reason: JudgeReason; at: string; by?: 'auto' | 'host'
  round?: number; game?: string
}
export type DuelStage = 'idle' | 'topic' | 'bidding' | 'listen' | 'answering' | 'listen2' | 'answering2' | 'result' | 'done'
/** Матч: две команды (пара) или три (торг по кругу), в порядке торга. */
export interface DuelMatch { teams: string[] }
/** Итог сыгранного матча: очки команд (2 — первая верно, 1 — вторая верно, 0 — остальные). */
export interface DuelResult {
  track: number; circle: number; res: { team: string; pts: number; correct: boolean | null }[]
  /** очередь ответов матча (первая — победитель торга): по ней «задним числом» понятно, кто был первой (2 очка) и кто второй (1) */
  order?: string[]
}
/** Отчёт проектора о запуске одной попытки. Повтор меняет только номер запуска. */
export type SnippetStatus = 'pending' | 'playing' | 'interrupted' | 'blocked' | 'missing' | 'failed' | 'timeout'
export interface SnippetReport {
  attempt: number
  status: SnippetStatus
  until?: number
  startSec: number
  listenSec: number
}

/** Состояние механики в мешке `melody.duel`. Читать ТОЛЬКО через `duelOf` (привязка к раунду и игре). */
export interface DuelState {
  snippet?: SnippetReport
  round?: number; game?: string
  /** баллы команд на начало раунда — по ним первый круг и очередность торга */
  startScores: Record<string, number>
  /** очки в дуэлях этого раунда — по ним следующие круги */
  pts: Record<string, number>
  circles: number
  /** круги → матчи → команды в порядке торга (следующий круг добавляется, когда предыдущий сыгран) */
  schedule: DuelMatch[][]
  circle: number; match: number
  /** сквозной номер трека (= число уже начатых матчей − 1 при текущем матче) */
  track: number
  stage: DuelStage
  bids: DuelBid[]
  /** итог торга: кто играет и сколько секунд */
  win?: { team: string; sec: number }
  /** очередь ответов: [победитель торга, продержавшаяся дольше, …] */
  order?: string[]
  turn?: number
  /** точка старта отрывка, общая для обеих команд матча */
  startSec?: number
  deadline?: string
  judge?: DuelJudge
  done: DuelResult[]
  /** переопределение настроек на игре (пульт, стадия темы): сильнее настроек раунда, сохраняется на все матчи раунда */
  over?: { answerSec?: number; bidMode?: 'voice' | 'phones' }
  /** отменённые ведущим ставки (10.132): строка телефона с этим текстом, записанная НЕ позже `at`, повторно не применяется */
  voided?: { track: number; team: string; text: string; at: string }[]
}
/** «Лабиринт» (`maze`, 10.133, HANDOFF §3he). Каждый трек раунда — вопрос: звук `media.question[0]`, ответ `answer.correct` (+ `accept`). */
export interface MazeSettings {
  /** мелодий на пути = развилок на команду (3–30, по умолчанию 10); на экранах НЕ показывается */
  pathLen?: number
  /** пауза между выбором дороги и треком, с (1–10, по умолчанию 3) */
  pauseSec?: number
  /** время на ответ ПОСЛЕ конца отрывка, с (10–60, по умолчанию 15) */
  answerSec?: number
  /** показ лабиринта целиком перед ПЕРВЫМ ходом каждой команды, с (0–60, по умолчанию 20; 0 = без показа; решение 12в) */
  previewSec?: number
  /** отрывок звучит случайные listenMin…listenMax секунд (по умолчанию 15…30) */
  listenMin?: number
  listenMax?: number
  /** очки за каждый верный ответ на пути (тупики тоже), шаг 0,5, по умолчанию 0,5 */
  perCorrect?: number
  /** очки за места (по умолчанию 5/3/2), до 4 значений */
  placePoints?: number[]
  /** выбор дороги: вслух (ведущий) или с телефона; по умолчанию вслух */
  chooseMode?: 'voice' | 'phones'
  autoJudge?: boolean
  judgeParts?: 'any' | 'all'
}
export type MazeStage = 'idle' | 'preview' | 'choose' | 'pause' | 'listen' | 'answering' | 'verdict' | 'done'
/** Вердикт автопроверки ответа в лабиринте: ключ — ход (трек может выпасть команде повторно). */
export interface MazeJudge {
  team: string; track: number; turn: number; text: string
  verdict: JudgeVerdict; reason: JudgeReason; at: string; by?: 'auto' | 'host'
  round?: number; game?: string
}
/** Факт хода. `forward` — верно и дорога вперёд; `dead` — верно, но тупик (+0,5, ход сгорел, дверь закрыта навсегда);
 *  `miss` — неверно (ничего не закрывается, трек вернулся в пул). */
export interface MazeMove {
  turn: number; team: string; fork: number; door: number; track: number
  ok: boolean; outcome: 'forward' | 'dead' | 'miss'; by: 'auto' | 'host'
}
/** Настройки, которые ведущий меняет на игре (пульт): сильнее настроек раунда. */
export type MazeOver = Pick<MazeSettings, 'pathLen' | 'pauseSec' | 'previewSec' | 'answerSec' | 'listenMin' | 'listenMax' | 'perCorrect' | 'placePoints' | 'chooseMode'>
/** Состояние механики в мешке `melody.maze`. Читать ТОЛЬКО через `mazeOf` (привязка к раунду и игре). Лабиринт в состоянии НЕ хранится:
 *  он выводится из сидов (`lib/mazeGen.ts`), в состоянии лишь сиды и факты ходов. */
export interface MazeState {
  snippet?: SnippetReport
  round?: number; game?: string
  /** общий сид раунда → профиль развилок (одинаковый у всех команд) */
  seed: number
  /** сид команды → геометрия и раздача цифр дверям */
  teamSeeds: Record<string, number>
  /** очередь ходов (слабейшая первой), фиксируется при севе */
  order: string[]
  startScores: Record<string, number>
  /** номер текущего (или следующего) хода = число уже сыгранных ходов в `idle`/`verdict` после открытия */
  turn: number
  stage: MazeStage
  cur?: {
    team: string; turn: number; fork: number; door?: number; track?: number
    pauseUntil?: string; previewUntil?: string; startSec?: number; listenSec?: number; deadline?: string
    judge?: MazeJudge; nextAt?: string
  }
  moves: MazeMove[]
  /** треки, угаданные верно (выбыли из банка раунда) */
  guessed: number[]
  /** номер хода, в котором вышла команда (ключ — команда) */
  exits?: Record<string, number>
  /** последний ход текущего круга: ставится в той же записи, где случился ПЕРВЫЙ выход */
  lastTurn?: number
  over?: MazeOver
  /** отменённые выборы с телефона: строка с этим текстом, записанная не позже `at`, повторно не применяется */
  voided?: { turn: number; team: string; text: string; at: string }[]
}
/** Автопроверка ответа на трек мелодии (10.113, lib/melodyJudge.ts): вердикт и причина. */
export type JudgeVerdict = 'ok' | 'maybe' | 'miss'
export type JudgeReason = 'exact' | 'typo' | 'part' | 'near' | 'many' | 'short'
export interface MelodyTheme {
  name: string
  /** `accept` — «принимаем также» (10.113): другие верные написания; на экраны не выводится, на проекторе остаётся `correct`. */
  tracks: { audio: string; correct: string; accept?: string[] }[]
}
export type MechanicSettings =
  | StandardSettings | TestStopSettings | StakesSettings
  | JeopardySettings | CrosswordSettings | SprintSettings | MelodySettings | RaceSettings
  | RevealSettings | AnagramSettings | DuelSettings | MazeSettings
  | { discussionSec: number; spyPoints: number }
  | Record<string, never>

// ── Кроссворд ──────────────────────────────────────────
export interface CrosswordWordPlacement {
  word: string                  // нормализованное (верхний регистр, е)
  clue: string
  number: number                // классическая нумерация
  dir: 'across' | 'down'
  row: number
  col: number
}
export interface CrosswordGrid {
  rows: number
  cols: number
  words: CrosswordWordPlacement[]
}

// ── Вопрос ─────────────────────────────────────────────
export interface QuestionMedia {
  question?: string[]           // до 4 файлов (Storage-пути)
  voice?: string | null         // озвучка mp3
  answer?: string[]             // медиа при показе ответа
  hidden?: boolean              // видео-как-аудио
  /** «Наоборот» (10.88): аудио вопроса играет задом наперёд (lib/reverseAudio.ts). Только для обычных механик с
   *  аудио в медиа вопроса, НЕ для «Угадай мелодию». Не получилось развернуть — тишина, оригинал не играет. */
  reverse?: boolean
  // Размер картинки НА ЭКРАНЕ, проценты от обычного (50…100), по умолчанию 100.
  // Влияет только на вывод: файл в хранилище не пережимается и не теряет
  // качество, значение в любой момент можно вернуть обратно.
  scale?: number
}

export type AnswerSpec =
  | FreeTextAnswer | ChoiceAnswer | OrderAnswer
  | MatchAnswer | CrosswordAnswer | ManualAnswer | AnagramAnswer

export interface FreeTextAnswer {
  mode: 'free_text'
  correct: string               // варианты через " / "
  display: string | string[]
  /** «Принимаем также» (дуэль мелодий, 10.125): другие верные написания для автопроверки; на экраны не выводится. */
  accept?: string[]
}
export interface ChoiceOption { key: string; text: string }
export interface ChoiceAnswer {
  mode: 'choice'
  choices: ChoiceOption[]
  correct_choice: string
  display: string
}
export interface OrderAnswer {
  mode: 'order'
  choices: ChoiceOption[]
  correct_order: string         // "ГБАВ"
  display: string[]
}
export interface MatchAnswer {
  mode: 'match'
  left: string[]
  right: string[]
  right_labels?: string[]      // подписи вариантов для экрана вопроса
  correct_pairs: string[]       // ["1А","2В",...]
  display: string | string[]
}
export interface CrosswordAnswer {
  mode: 'crossword_word'
  word: string                  // проверка по буквам, регистр/ё не важны
}
/** «Скрэмбл»: фраза-ответ + сохранённое перемешивание (генерируется и
 *  правится в редакторе, на игре не меняется — lib/anagram.ts). */
export interface AnagramAnswer {
  mode: 'anagram'
  /** фраза-ответ как её вписал редактор (регистр сохраняется, на экраны
   *  уходит upperCase; Ё показывается как Ё, проверка считает Ё=Е) */
  phrase: string
  /** order[p] = индекс буквы в anagramTemplate(phrase).letters, стоящей
   *  на плитке p. Перестановка длины letters.length. */
  order: number[]
}
export interface ManualAnswer {
  mode: 'none'
  display: string
}

export interface Question {
  id: string
  round_id: string
  position: number
  question_text: string
  media: QuestionMedia
  answer: AnswerSpec
  answer_note: string | null
  service: { topic?: string; word1?: string; word2?: string; note?: string
    /** «3 попытки»: индексы открытых с фазы 1 букв в ПЛОСКОМ списке букв
     *  ответа (пробелы между словами не индексируются, но сами сохраняются
     *  в слове — см. lib/reveal.ts:revealGroups). */
    openLetters?: number[]
    /** «Книга»: ручная компоновка экрана вопроса/ответа (lib/layoutRects.ts); битое/устаревшее игнорируется → авто. Пишется ТОЧЕЧНО (lib/layoutStore.ts). */
    layout?: unknown }
  is_final_question: boolean
  status: 'draft' | 'ready'
  hidden: boolean
  /** Когда вопрос показывали в игре. Ставит блиц в момент показа.
   *  Не путать с hidden: это «система показала», а hidden — «убран
   *  из банка навсегда», и ставит его ведущий руками. */
  played_at?: string | null

}

// ── Игра ───────────────────────────────────────────────
export interface MelodyState {
  /** К какому запуску спринта относится сдвиг ±5 с. Обе метки исключают паузы. */
  sprintShift?: { game: string; round: number; origin: number; adjusted: number }
  /** Только для текущей игры. hold фиксирует длительность уже начатого отсчёта. */
  remoteTiming?: {
    game: string
    rounds: Record<string, Record<string, number>>
    hold?: { id: string; started: string; values: Record<string, number> }
  }
  key?: string                  // '0-1' — тема-трек
  stage?: 'idle' | 'spinning' | 'listen' | 'bidding' | 'bids' | 'snippet'
    | 'answering' | 'passed' | 'reveal' | 'done'
  order?: string[]              // очередь команд по ставкам (id)
  turn?: number                 // индекс текущей команды в order
  answerClosed?: boolean        // ведущий закрыл ход до истечения таймера
  bidOpensAt?: string           // ISO: общий старт ставок после прослушивания (телефоны)
  deadline?: string             // ISO: когда стадия истекает (общий для всех экранов)
  /** Состояние звука на ПРОЕКТОРЕ (ADM-03, 10.27): пишет только проектор, читает пульт.
   *  locked — браузер не дал звук (нужен один клик по экрану проектора);
   *  loading — треки раунда ещё скачиваются; ready — всё готово; error — часть не скачалась. */
  audio?: { state: 'locked' | 'loading' | 'ready' | 'error'; done?: number; failed?: number; total?: number }
  /** Пульт запрашивает тишину медиа. Проектор подтверждает конкретную команду после применения. */
  projectorMute?: { game: string; round: number; id: string; muted: boolean; applied?: string }
  /** Озвучки пака (10.75): сколько скачано в память проектора. Пишет ТОЛЬКО проектор
   *  (не чаще раза в 2 с, при смене счётчиков), читает пульт; `retry` растит пульт
   *  (кнопка «повторить»), проектор по его изменению перезапускает упавшие. */
  voice?: { state: 'loading' | 'ready' | 'error'; done: number; failed: number; total: number
    stalls?: number; maxStallSec?: number; retry?: number; by?: string; at?: string }
  spinMs?: number               // длительность барабана, записанная melodySpin (9.76) —
                                 // все экраны крутят ровно столько, сколько заложил нажавший
  snippetSec?: number           // сколько секунд играть интервал (ставка победителя)
  startSec?: number             // случайная точка старта «сюрприз-отрывка» (0…
                                 // melodyPreviewCeiling), выбирается ОДИН раз при
                                 // открытии трека — listen и snippet играют с неё же
  played?: string[]             // отыгранные треки
  /** «Звёздные плитки» (10.88): какие плитки звёздные и множитель. Выбор случайный, пишется ОДИН раз при входе на
   *  доску раунда (CAS, не перетирается повтором); привязан к раунду и игре — чужая запись игнорируется
   *  (lib/melodyStars.ts:starsFor). С 10.91 звезда видна только после закрытия ставок (`starVisible`), в том числе у старой записи без `drawn`. */
  stars?: { round: number; game: string; mult: 2 | 3; keys: string[]
    /** 10.91: сколько звёзд в раунде. Нет `drawn` (запись 10.88) — набор `keys` выбран заранее и виден сразу. */
    count?: number
    /** 10.91: плитки, для которых звезду уже разыграли (при закрытии ставок). `keys` — те, где она выпала. */
    drawn?: string[] }
  /** «Топ-ставки» (10.91): счётчик на раунд и игру. `spent` — teamId → ключи треков, где топ-ставка потрачена (множество — повтор записи идемпотентен). */
  /** Топ-ставки раунда (10.91). С 10.100 — раздельные лимиты на «2 с» и «4 с»: `n2`/`n4` и `spent2`/`spent4` (команда → ключи
   *  треков, где потрачена). Запись 10.91 (`n` + общий `spent`) читается как «n на оба значения, потрачено общим счётом». */
  top?: { round: number; game: string; n: number; n2?: number; n4?: number
    spent: Record<string, string[]>; spent2?: Record<string, string[]>; spent4?: Record<string, string[]> }
  /** «Лот» (10.91): итог разбора ставок трека на закрытии приёма. `eff` — засчитанные секунды, `raw` — ставка после округления,
   *  `capped` — топ-ставка сверх лимита (засчитана как 6), `void` — совпавшие ставки, `noUnique` — несовпавшей не нашлось. */
  lot?: { key: string; openAt: string; eff: Record<string, number>; raw: Record<string, number>
    capped: string[]; void: string[]; noUnique?: boolean }
  /** Итоги закрытия ставок по трекам (10.97): очередь и засчитанные секунды, ПЕРЕЖИВАЮТ смену трека (`lot`/`order` на новом треке
   *  чистятся). Нужны «верно» из общего разбора, когда экран уже на другом треке: кто был первым, кто вторым (½). Пишет `applyAuction`. */
  res?: Record<string, { order: string[]; eff: Record<string, number> }>
  /** Вердикт автопроверки по текущему ответу (10.113, пишет только CAS; сравнивать по полям, НЕ через JSON.stringify — jsonb переставляет ключи).
   *  На этапе Б2 поле только объявлено: запись/чтение — этап Б3. */
  judge?: { key: string; turn: number; team: string; text: string; verdict: JudgeVerdict; reason: JudgeReason
    at: string; by?: 'auto' | 'host'
    /** Раунд и игра вердикта (10.115): журнал не должен «переезжать» в новый раунд с теми же ключами треков. */
    round?: number; game?: string }
  /** Короткий журнал вердиктов по трекам раунда (для «засчитать задним числом»); чистится вместе с мешком (10.113, этап Б3).
   *  `round`/`game` (10.115) — к какому раунду/игре строка относится; без них (старая запись) строка не показывается. */
  jlog?: Record<string, { team: string; text: string; verdict: JudgeVerdict; by: 'auto' | 'host'; round?: number; game?: string }[]>
  /** «Наоборот» (10.88): итог подготовки обратного звука вопроса на проекторе — пульт показывает пометку,
   *  если не получилось (тогда звук вопроса НЕ играет, оригинал не подставляется). Пишет только проектор. */
  reverse?: { qid: string; state: 'ok' | 'failed'; reason?: string }
  chooser?: string              // (не используется: выбор всегда рулеткой)
  race?: { seed?: number; stage?: 'betting' | 'preparing' | 'running' | 'done'; startedAt?: string
    /** Когда ведущий нажал «Старт» (этап `preparing`: ставки закрыты, сид и D зафиксированы, гонка ещё НЕ началась — проектор готовит ресурсы и музыку). Гоночное время идёт только от startedAt + переход + отсчёт. */
    preparingAt?: string
    /** Ведущий решил играть без музыки (звук недоступен) — единое решение для всех экранов. */
    noMusic?: boolean
    /** Статус подготовки проектора для пульта (пишет проектор, только в `preparing`). */
    prep?: { status: 'loading' | 'audio_blocked' | 'error' | 'ready'; msg?: string; at: string }
    /** Race V3: courseSec на момент старта (пишется вместе с seed — экраны считают ОДНУ и ту же гонку, даже если настройку потом правили) */
    D?: number
    /** Арена на момент подготовки. Сохраняется и при возврате к завершённому забегу. */
    arenaId?: RaceArenaId
    /** К какому раунду и какой игре относится это состояние (10.45). Без привязки второй раунд-гонка и новая игра в той же комнате наследовали «завершённую» гонку. Нет полей (старая запись) — считается подходящей. */
    round?: number; game?: string }
  /** Завершённые гонки по ключу `<игра>:<раунд>` — чтобы возврат к уже сыгранному раунду показывал итог, а не открывал ставки заново (слот `race` — один на комнату). */
  raceDone?: Record<string, NonNullable<MelodyState['race']>>
  /** «Своя игра»: что сейчас с открытой плиткой. Живёт ЗДЕСЬ, а не в памяти
   *  вкладки проектора (как было до 8.86) — иначе пульт ведущего в телефоне
   *  не знает ни того, что плитка открыта, ни того, показан ли ответ, и
   *  управлять ей с телефона нечем. Отдельного поля в БД не заводим: `melody`
   *  — уже общий jsonb-мешок состояний механик (там же живут скачки),
   *  миграция для этого не нужна.
   *  tile — сквозной номер плитки в раунде, null/undefined — плитка закрыта;
   *  answer — нажато ли «Показать ответ»;
   *  replay — счётчик «переслушать»: любое изменение числа = ещё один запуск
   *  трека (сам факт «играет» состоянием не является — это событие). */
  jp?: { tile?: number | null; answer?: boolean; replay?: number }
  /** Финал с раскрытием закрытых раундов (10.84, HANDOFF §3gm): `auto` — следующий шаг раскрытия сам через 15 с
   *  (чекбокс в админке, по умолчанию выкл). Номер шага — в `question_index`, как у остальных сценариев финала. */
  fin?: { auto?: boolean; gapSec?: number; scenario?: 'secret' | 'show' | 'bar'; game?: string; epoch?: number }
  wonPts?: number               // сколько баллов забрали (для экрана результата)
  wonTeam?: string              // кто забрал
  /** «3 попытки»: состояние текущего вопроса, живёт в том же общем
   *  jsonb-мешке механик, что jp/race — миграция не нужна. */
  rv?: RevealState
  /** «Дуэль мелодий» (10.125): читать только через `duelOf` (lib/duel.ts) — состояние привязано к раунду и игре. */
  duel?: DuelState
  /** «Лабиринт» (10.133): читать только через `mazeOf` (lib/maze.ts). */
  maze?: MazeState
  wagers?: Record<string, import('../lib/wager').Wager>
  lastBoard?: {game:string; places:Record<string,number>}
  spy?: import("../lib/spy").SpyState
}

/** «3 попытки»: фаза 1 (2 картинки) → 2 (3) → 3 (4) → 'review' (разбор).
 *  `startedAt`+`phaseSec`, а не `deadline` — тот же формат, что уже читает
 *  Timer (startedAt/seconds), второй визуальный язык таймера не заводим. */
export interface RevealState {
  qid?: string
  phase?: 1 | 2 | 3 | 'review'
  startedAt?: string   // ISO: начало ТЕКУЩЕЙ фазы
  phaseSec?: number    // длительность текущей фазы
  short?: boolean      // фазы 2/3 укорочены (все ответили до конца фазы 1)
}

export interface GameState {
  paused_at?: string | null
  pause_ms?: number
  name?: string                 // имя комнаты (game_sessions)
  id: 1
  melody?: MelodyState
  game_id: string
  pack_id: string | null
  phase: string
  round_number: number
  question_index: number
  timer_started_at: string | null
  reveal: boolean
  completed_rounds: number[]
  updated_at: string
  /** Версия строки, растёт триггером БД на каждое РЕАЛЬНОЕ изменение
   *  (миграция 0014, HANDOFF §3bw). Отсутствие поля означает, что миграция
   *  ещё не прогнана на этой базе — код должен работать по-старому (без
   *  защиты от гонки записи), это деградация, а не ошибка (см.
   *  lib/sessionBag.ts:casEnabled). */
  state_rev?: number
}

export interface Team {
  id: string
  name: string
  color: string
  /** Эмодзи-значок команды, выбирается при регистрации (lib/teamEmoji.ts).
   *  null/пусто — значка нет, миграция 0008 добавила колонку задним числом. */
  icon: string | null
  game_id: string | null
  last_seen_at: string | null
  /** Момент регистрации (миграция 0001, колонка была в базе с самого
   *  начала — просто не была нужна в типе до сортировки лобби). Может не
   *  быть у совсем старых строк, если такие переживут ручную миграцию без
   *  дефолта — на этот случай сортировка по нему в лобби подстраховывается
   *  фолбэком на id. */
  created_at?: string | null
}

export interface Answer {
  id: string
  team_id: string
  game_id: string
  question_ref: string          // 'q-<uuid>'
  round_number: number
  answer_text: string
  stake: number | null
  is_correct: boolean | null    // null = не проверен; финальное слово админа
  updated_at: string
  // ставится один раз при вставке (см. миграцию 0009) — момент первой
  // отправки ответа, в отличие от updated_at, которая двигается и при
  // правке ответа командой, и при оценке ведущего. На старых играх (до
  // миграции) может отсутствовать в ответе базы.
  created_at?: string
  /** Серверный момент ПОСЛЕДНЕЙ смены answer_text (миграция 0015, триггер
   *  answers_set_accepted_at, clock_timestamp()). Оценка ведущего его не
   *  двигает. Нет поля — миграция не прогнана, фолбэк на updated_at
   *  (часы телефона) — lib/anagram.ts:anagramAcceptedAt. Клиент его НЕ
   *  пишет никогда (AnswerPatch его исключает). */
  accepted_at?: string
}
