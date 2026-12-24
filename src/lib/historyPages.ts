// PostgREST ограничивает размер ответа даже при явном range.
// Запрашиваем точное число и сдвигаемся на фактически полученное число строк.
type Page<T> = { data: T[] | null; error: unknown; count: number | null }

export async function historyPages<T>(
  read: (from: number, to: number) => PromiseLike<Page<T>>,
): Promise<T[]> {
  const rows: T[] = []
  let total: number | undefined
  do {
    const { data, error, count } = await read(rows.length, rows.length + 499)
    if (error) throw error
    if (!data || count == null || (total !== undefined && count !== total)
      || rows.length + data.length > count || (!data.length && count > rows.length)) {
      throw new Error('История игры изменилась или получена не полностью. Повторите выгрузку.')
    }
    total = count
    rows.push(...data)
  } while (rows.length < total)
  return rows
}

// Ограничиваем длину URL с фильтром in, в том числе у старых пакетов.
export async function historyByIds<T>(ids: string[], read: (batch: string[]) => Promise<T[]>): Promise<T[]> {
  const unique = [...new Set(ids)]
  const rows: T[] = []
  for (let i = 0; i < unique.length; i += 50) {
    const batch = await read(unique.slice(i, i + 50))
    for (const row of batch) rows.push(row)
  }
  return rows
}
