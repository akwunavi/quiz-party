// PostgREST может вернуть меньше запрошенного даже в середине выборки.
// Для каждой страницы сверяем полный размер и двигаемся на фактическую длину.
export async function statPages<T>(read: (from: number, to: number) => PromiseLike<{
  data: T[] | null; error: unknown; count: number | null
}>) {
  const rows: T[] = []
  let total: number | undefined
  do {
    const { data, error, count } = await read(rows.length, rows.length + 499)
    if (error) throw error
    if (!data || count == null || (total !== undefined && count !== total)
      || rows.length + data.length > count || (!data.length && rows.length < count)) {
      throw new Error('Не удалось получить полную статистику')
    }
    total = count
    rows.push(...data)
  } while (rows.length < total)
  return rows
}

// Ограничиваем длину URL при выборке UUID через in().
export async function statBatches<T>(ids: string[], read: (batch: string[]) => Promise<T[]>) {
  const keys = [...new Set(ids)]
  const rows: T[] = []
  for (let i = 0; i < keys.length; i += 50) rows.push(...await read(keys.slice(i, i + 50)))
  return rows
}
