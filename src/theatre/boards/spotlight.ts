// Normalized lens centre in the five-line staff. Short categories stay
// centred, with the same spacing as the fullest category.
export function spotlightAim(themes: { labels: number[] }[], slots: number, hot?: string) {
  if (!hot) return null
  const [row, col] = hot.split('-').map(Number)
  const count = themes[row]?.labels.length
  if (!count || !Number.isInteger(col) || col < 0 || col >= count) return null
  return { x: .5 + (col + .5 - count / 2) / slots, y: (row + .5) / themes.length }
}
