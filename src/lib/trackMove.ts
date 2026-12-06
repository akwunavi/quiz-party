// ═══ Перенос треков/плиток в редакторе (10.99) ═══
// Чистые функции без сети. «Угадай мелодию»: тема = { tracks: [] }, ключ плитки в игре — позиционный `<тема>-<трек>`, поэтому
// порядок в массиве И ЕСТЬ позиция (отдельного поля position нет). «Своя игра»: у плитки фиксированная цена (`value`) — это
// СЛОТ темы, переносится только содержимое (`audio`, `correct`, прочее), цена остаётся на месте.
// ВАЖНО: ключи плиток позиционные, поэтому перенос в пакете, по которому УЖЕ играли, сдвигает соответствие «ключ → трек» в
// записях старых игр (`q-mel-<ключ>`, `melody.played`, `stars.keys`) — редактор спрашивает подтверждение перед первым переносом
// и держит подсказку над списком тем (`RoundScreen.tsx`: `useMoveGuard`, `MOVE_WARNING`, HANDOFF §3gq, 10.103).

export type Pos = { ti: number; i: number }

/** Переставить элемент массива (на место `to` в массиве ПОСЛЕ удаления). Выход за границы зажимается. */
export function reorder<T>(arr: readonly T[], from: number, to: number): T[] {
  if (from < 0 || from >= arr.length) return [...arr]
  const out = [...arr]
  const [x] = out.splice(from, 1)
  out.splice(Math.max(0, Math.min(out.length, to)), 0, x)
  return out
}

type TrackTheme<T> = { tracks: T[] }

/** Мелодия: вынуть трек `from` и вставить в тему `to.ti` на место `to.i` (индекс в теме назначения ПОСЛЕ изъятия).
 *  Запись трека переносится целиком. Те же координаты — тот же массив (ничего не поменялось). */
export function moveTrack<TH extends TrackTheme<unknown>>(themes: readonly TH[], from: Pos, to: Pos): TH[] {
  const src = themes[from.ti]?.tracks[from.i]
  if (src === undefined || !themes[to.ti]) return [...themes]
  const dest = Math.max(0, Math.min(to.i, themes[to.ti].tracks.length - (from.ti === to.ti ? 1 : 0)))
  if (from.ti === to.ti && dest === from.i) return [...themes]
  return themes.map((th, ti) => {
    if (ti !== from.ti && ti !== to.ti) return th
    const tracks = th.tracks.slice()
    if (ti === from.ti) tracks.splice(from.i, 1)
    if (ti === to.ti) tracks.splice(dest, 0, src)
    return { ...th, tracks }
  })
}

/** Мелодия: кнопки ↑/↓. На краю темы трек уходит в соседнюю тему (вверх — в конец предыдущей, вниз — в начало следующей);
 *  на краю последней/первой темы — без изменений. */
export function nudgeTrack<TH extends TrackTheme<unknown>>(themes: readonly TH[], at: Pos, dir: -1 | 1): TH[] {
  const th = themes[at.ti]
  if (!th || !th.tracks[at.i]) return [...themes]
  const j = at.i + dir
  if (j >= 0 && j < th.tracks.length) return moveTrack(themes, at, { ti: at.ti, i: j })
  const nt = at.ti + dir
  if (!themes[nt]) return [...themes]
  return moveTrack(themes, at, { ti: nt, i: dir < 0 ? themes[nt].tracks.length : 0 })
}

/** Мелодия: «в тему…» — трек в конец выбранной темы. */
export function moveTrackToTheme<TH extends TrackTheme<unknown>>(themes: readonly TH[], at: Pos, toTheme: number): TH[] {
  if (!themes[toTheme] || toTheme === at.ti) return [...themes]
  return moveTrack(themes, at, { ti: toTheme, i: themes[toTheme].tracks.length })
}

type TileTheme<T> = { tiles: T[] }

/** «Своя игра»: обменять СОДЕРЖИМОЕ двух плиток (все поля, кроме `value` — цена остаётся за слотом). */
export function swapTiles<V extends { value: number }, TH extends TileTheme<V>>(themes: readonly TH[], a: Pos, b: Pos): TH[] {
  const ta = themes[a.ti]?.tiles[a.i], tb = themes[b.ti]?.tiles[b.i]
  if (ta === undefined || tb === undefined || (a.ti === b.ti && a.i === b.i)) return [...themes]
  return themes.map((th, ti) => {
    if (ti !== a.ti && ti !== b.ti) return th
    const tiles = th.tiles.map((t, i) => {
      if (ti === a.ti && i === a.i) return { ...tb, value: ta.value }
      if (ti === b.ti && i === b.i) return { ...ta, value: tb.value }
      return t
    })
    return { ...th, tiles }
  })
}

/** «Своя игра»: ↑/↓ — обмен с соседней плиткой; на краю темы — с краем соседней темы (↑ — с последней предыдущей, ↓ — с первой следующей). */
export function nudgeTile<V extends { value: number }, TH extends TileTheme<V>>(themes: readonly TH[], at: Pos, dir: -1 | 1): TH[] {
  const th = themes[at.ti]
  if (!th || !th.tiles[at.i]) return [...themes]
  const j = at.i + dir
  if (j >= 0 && j < th.tiles.length) return swapTiles(themes, at, { ti: at.ti, i: j })
  const nt = at.ti + dir
  if (!themes[nt] || themes[nt].tiles.length === 0) return [...themes]
  return swapTiles(themes, at, { ti: nt, i: dir < 0 ? themes[nt].tiles.length - 1 : 0 })
}
