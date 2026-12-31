export interface TvManifest {
  format: 2
  id: string
  title: string
  revision: number
  files: { hash: string; mime: string; bytes: number }[]
  game: { rounds: { questions: unknown[] }[]; theme: string }
  decor: Record<string, string>
}

export interface TvEdition {
  manifest: TvManifest
  file: Blob
  blobs: Map<string, Blob>
  warnings: string[]
  saved: number
}

export function createPortable(assets: Record<string, string[]>): {
  compile(source: unknown, options: {
    revision: number
    optimize?: (blob: Blob, mime: string) => Promise<Blob | undefined>
    media?: (name: string) => Promise<Blob>
    decor?: (name: string) => Promise<Blob>
    progress?: (name: string) => void
  }): Promise<TvEdition>
}
