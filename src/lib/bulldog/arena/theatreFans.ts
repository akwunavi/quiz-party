import { cv } from './art'

type Context = CanvasRenderingContext2D
type Gesture = 'wave' | 'nod' | 'point' | 'clap'
type Joint = [row: number, x: number, y: number, seam: number, rest: number, swing: number, kind: Gesture, outline: number[]]
interface Part {
  x: number; y: number; rest: number; swing: number; kind: Gesture
  left: number; top: number; image: HTMLCanvasElement
}

// Координаты в исходном атласе 768×512. Ниже шва части перекрываются на сгибе.
// У двух ладоней один ритм, у соседей разные. Барьер остаётся на месте.
const joints: Joint[] = [

 [0,21,66,61,1,-17,'wave',[1,1,69,1,66,21,54,30,39,54,35,65,21,78,10,78,1,71]],
 [0,179,73,68,-1,5.5,'nod',[123,6,224,6,226,60,207,75,193,78,160,79,129,73,123,61]],
 [0,452,51,48,1,-5,'nod',[426,3,496,3,497,52,478,60,454,58,431,50,428,43]],

 [1,584,231,227,-5,18,'wave',[571,175,605,175,603,227,595,237,585,237,574,232,573,222]],
 [1,621,240,235,0,6,'nod',[600,194,658,194,663,235,656,253,637,252,615,243,601,234]],
 [1,50,235,231,0,-6.5,'nod',[33,189,97,189,94,233,85,245,73,245,41,235,34,231]],
 [1,193,263,259,0,15,'clap',[195,235,202,235,202,244,197,261,194,266,187,264,188,253,190,246]],
 [1,182,262,258,5,-5,'clap',[184,238,189,238,190,246,188,253,185,263,177,261,175,250]],
 [2,196,433,428,0,14,'clap',[201,404,209,404,210,413,204,428,199,435,192,433,195,424,198,416]],
 [2,187,432,427,6,-6,'clap',[192,407,197,407,198,416,195,424,193,433,184,432,184,422]],
 [2,30,397,391,-1,-17,'wave',[6,344,79,344,79,360,61,366,46,391,41,403,28,409,12,405,7,394]],
 [2,375,392,389,0,13,'wave',[376,344,409,344,395,381,382,398,368,394,366,388]],
 [2,653,390,384,0,10,'point',[645,374,694,344,705,345,700,371,674,385,659,400,646,397,645,388]],
 [2,445,421,414,0,-6,'nod',[412,370,480,370,482,412,474,424,456,431,432,425,422,411,415,404]],
 [2,257,414,407,-1,5,'nod',[239,365,301,365,300,411,293,422,259,423,247,408,239,403]]
]

const boxes = [
  [10, 520, 0], [736, 564, 1], [1580, 488, 2], [2355, 565, 0], [3130, 522, 2],
  [3948, 489, 1], [4615, 520, 0], [5370, 555, 2], [6190, 545, 1], [6920, 510, 0],
]
const strips = [[1, 172], [174, 168], [343, 165]]

function cut(source: ImageData, body: ImageData, [row, x, y, seam, rest, swing, kind, outline]: Joint) {
  const xs = outline.filter((_, i) => !(i % 2)), ys = outline.filter((_, i) => i % 2)
  const left = Math.min(...xs) - 2, top = Math.min(...ys) - 2
  const image = cv(Math.max(...xs) + 2 - left, Math.max(...ys) + 2 - top)
  const ctx = image.getContext('2d')!, tile = ctx.createImageData(image.width, image.height)
  const input = new Uint32Array(source.data.buffer), output = new Uint32Array(tile.data.buffer)
  for (let v = top; v < top + image.height; v++) {
    const hits: number[] = []
    for (let i = 0, j = xs.length - 1; i < xs.length; j = i++) {
      if ((ys[i] > v + .5) !== (ys[j] > v + .5)) {
        hits.push(xs[i] + (xs[j] - xs[i]) * (v + .5 - ys[i]) / (ys[j] - ys[i]))
      }
    }
    hits.sort((a, b) => a - b)
    for (let z = 0; z < hits.length; z += 2) {
      for (let u = Math.round(hits[z]); u < Math.round(hits[z + 1]); u++) {
        const index = v * source.width + u
        output[(v - top) * image.width + u - left] = input[index]
        if (v < seam) body.data[index * 4 + 3] = 0
      }
    }
  }
  ctx.putImageData(tile, 0, 0)
  return { row, x, y, left, top, rest, swing, kind, image }
}

const smooth = (n: number) => {
  const x = Math.max(0, Math.min(1, n))
  return x * x * (3 - 2 * x)
}

function angle(p: Part, group: number, row: number, seconds: number, finish: number) {
  const seed = (p.kind === 'clap' ? row * 17 : p.x * .217) + group * 2.15
  const t = seconds + seed
  const burst = smooth((Math.sin(t * 1.82 + seed) + .5) * .8)
  const strength = .26 + .56 * burst + .33 * finish
  const phase = t * (6.9 + .9 * Math.cos(seed))
  const motion = p.kind === 'clap' ? (.5 - .5 * Math.cos(phase * 1.76)) * Math.min(1, strength * 1.45)
    : p.kind === 'wave' ? (.5 - .5 * Math.cos(phase)) * strength
    : p.kind === 'point' ? .68 * Math.sin(t * 3.1) * strength
    : Math.sin(phase * .76) * strength + .27 * Math.sin(t * 2.41)
  return (p.rest + p.swing * motion) * Math.PI / 180
}

export function prepareFans(atlas: HTMLImageElement | null) {
  const rows: Part[][] = [[], [], []]
  let base: HTMLImageElement | HTMLCanvasElement | null = atlas
  // Атлас читается один раз. При запрете чтения canvas оставляем статичные ложи.
  if (atlas && atlas.naturalWidth === 768 && atlas.naturalHeight === 512) {
    const sheet = cv(768, 512), ctx = sheet.getContext('2d')!
    try {
      ctx.drawImage(atlas, 0, 0)
      const src = ctx.getImageData(0, 0, 768, 512)
      const body = ctx.createImageData(768, 512)
      body.data.set(src.data)
      const parts = joints.map(joint => cut(src, body, joint))
      ctx.putImageData(body, 0, 0)
      for (const p of parts) rows[p.row].push(p)
      base = sheet
    } catch { sheet.width = sheet.height = 0 }
  }
  return {
    draw(c: Context, offset: number, seconds: number, first: number, decor: (x: number, index: number) => void) {
      const dt = seconds - first
      const finish = smooth((dt + 1.6) / 1.3) * (1 - smooth((dt - 1.6) / 2))
      boxes.forEach(([start, width, row], n) => {
        const left = start - offset, right = left + width
        if (left > 1940 || right < -380) return
        const space = (boxes[n + 1]?.[0] ?? start + width + 210) - start - width
        decor(right + space / 2, n)
        if (!base || right < 0) return
        const [sy, h] = strips[row], ratio = width / 768, top = 348 - h * ratio
        c.drawImage(base, 0, sy, 768, h, left, top, width, h * ratio)
        for (const p of rows[row]) {
          const x = left + ratio * p.x
          if (x < -100 || x > 2020) continue
          c.save()
          c.translate(x, top + (p.y - sy) * ratio)
          c.rotate(angle(p, n, row, seconds, finish))
          c.scale(ratio, ratio)
          c.drawImage(p.image, p.left - p.x, p.top - p.y)
          c.restore()
        }
      })
    },
    destroy() {
      if (base && base !== atlas) base.width = base.height = 0
      base = null
      for (const parts of rows) {
        for (const p of parts) p.image.width = p.image.height = 0
        parts.length = 0
      }
    },
  }
}
