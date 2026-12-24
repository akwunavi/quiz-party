export const SCORE_CHANGED = 'Данные изменились. Сверьте баллы перед повторной правкой.'

export class ScoreConflict extends Error {
  constructor() {
    super(SCORE_CHANGED)
  }
}
