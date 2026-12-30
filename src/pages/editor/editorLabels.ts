import type { MechanicKey } from '../../types/quiz'

export const MECHANIC_NAMES: Record<MechanicKey, string> = {
  standard: 'Обычный',
  test_stop: 'Тест со стопом (О, счастливчик)',
  rebus: 'Ребусы (2 картинки, 3+3)',
  jeopardy: 'Музыкальные темы × плитки',
  stakes_unique: 'Ставки уникальные (0–5)',
  stakes_free: 'Ставки финальные (0|2)',
  thematic_x2: 'Тематический ×2',
  crossword: 'Кроссворд',
  sprint: '120 секунд (все вопросы на слайде)',
  melody: 'Угадай мелодию (аукцион секунд)',
  blitz: 'Блиц «100 вопросов»',
  race: 'Скачки бульдогов (финал-лотерея)',
  four_pics: '3 попытки (картинки → слово)',
  anagram: 'Скрэмбл (анаграммы)',
  melody_duel: 'Дуэль мелодий (торг секундами)',
  wager: 'Последняя тема (тайная ставка)',
  spy: 'Шпион (узнай голос)',
  maze: 'Лабиринт (мелодии на развилках)',
}

/** Короткие названия механик — для чипов и подписей строк (макет); полные — `MECHANIC_NAMES` (выбор при создании). */
export const MECH_SHORT: Record<MechanicKey, string> = {
  standard: 'Обычный', test_stop: 'Тест со стопом', rebus: 'Ребусы', jeopardy: 'Своя игра', stakes_unique: 'Ставки 0–5', stakes_free: 'Ставки 0|2',
  thematic_x2: 'Тематический ×2', crossword: 'Кроссворд', sprint: '120 секунд', melody: 'Угадай мелодию', blitz: 'Блиц', race: 'Скачки', four_pics: '3 попытки', anagram: 'Скрэмбл', melody_duel: 'Дуэль мелодий', maze: 'Лабиринт', wager: 'Последняя тема', spy: 'Шпион',
}

export const STATUS_RU: Record<string, string> = {
  draft: 'черновик', ready: 'готов', active: 'ИДЁТ ИГРА', played: 'сыгран', archived: 'архив',
  bank: 'БАНК ВОПРОСОВ',
}

export const THEME_RU: Record<string, string> = {
  classic: 'Классика', new_year: 'Новый год', potter: 'Магия', ny_book: 'Новый год · Книга', ny_home: 'Новый год · Тёплый дом', enchanted_forest: 'Волшебный лес', theatre: 'Театр',
}
