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
}

export function createPortable(assets: Record<string, string[]>): {
  compile(source: unknown, options: {
    revision: number
    media?: (name: string) => Promise<Blob>
    decor?: (name: string) => Promise<Blob>
    progress?: (name: string) => void
  }): Promise<TvEdition>
}
