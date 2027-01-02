// Рендер арены: бесшовная трасса в мировых координатах, сопровождающая камера, слои параллакса, настоящие собаки Race V3, свет и частицы.
// Дорожки, скорость и тайминги — из Race V3 без изменений; здесь только «картинка» (прогресс → мировые пиксели, см. camera.ts).
import { ARENA, buildCameraTrack, worldX } from './camera'
import { HZ, BERM_Y, FENCE_H, STARS, buildSky, buildMountains, buildFarShore, buildLake, buildTrack, buildFence, rng, cv, type TrackArt } from './art'
import { butterflyArtPose, butterflyHeading, bfFrame, BF_CELL_W, BF_CELL_H, BF_DRAW_W, BF_ANCHOR } from './butterfly'
import { SLOT_TIMEOUT_MS, SLOTS, loadSlots, slotPlacements, type LoadedSlot, type SlotSpec } from './slots'
import { LAYOUT as L, DOG_IDS } from '../config'
import { raceFor, stateAt, loadDogData, raceSheetUrls, selectSheetUrl, BitmapPool, type DogData } from '../engine'
import { ButterflyManager } from '../vendor/butterfly.mjs'
import type { RaceArenaId } from '../../../types/quiz'
import { NIGHT_STADIUM_FILE, THEATRE_FILES } from './prefetch'
import { NIGHT, nightTrack, nightShadow, nightX } from './night'
import { buildTheatre } from './theatre'
import { lanes, scales } from './theatreLayout'
import { theatreFrame, theatreX, type TheatreFrame } from './theatreMotion'
import type { RaceV3 } from '../v3types'

const SW = L.spriteWidth, SH = L.spriteHeight
/** shared — внешний пул листов и собаки (сцена раунда уже держит их): арена не грузит и не закрывает свои. */
export interface ArenaOptions { arenaId?: RaceArenaId | 'theatre'; slotBase?: string; slotFiles?: string[]; names?: string[]; guide?: boolean; shared?: { pool: BitmapPool; dogs: (DogData | null)[] } }
function imageLayer(url: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image()
    const finish = (ok: boolean) => {
      clearTimeout(timer)
      img.onload = img.onerror = null
      resolve(ok ? img : null)
    }
    const timer = setTimeout(() => finish(false), SLOT_TIMEOUT_MS)
    img.onload = () => finish(true)
    img.onerror = () => finish(false)
    img.src = url
  })
}

export class ArenaRenderer {
  private ctx: CanvasRenderingContext2D
  private pool: BitmapPool
  private dogs: (DogData | null)[]
  private race: RaceV3 | null = null
  private cam: ReturnType<typeof buildCameraTrack> | null = null
  private t0 = 0
  private bf = new ButterflyManager()
  private tmp = cv(SW * 2, SH * 2); private nose = cv(SW, SH)
  private noseCache = new Map<string, { x: number; y: number }>()
  private art!: { sky: HTMLCanvasElement; mtnFar: HTMLCanvasElement; mtnNear: HTMLCanvasElement; shore: HTMLCanvasElement; lake: HTMLCanvasElement; track: TrackArt; fence: HTMLCanvasElement; ray: HTMLCanvasElement }
  private disposed = false
  private theatre: ReturnType<typeof buildTheatre> | null = null
  private stadium: HTMLImageElement | null = null
  get theatreCity() { return this.theatre?.city ?? null }
  get nightArt() { return this.stadium }
  private bfSheet: HTMLImageElement | null = null
  slots: LoadedSlot[] = []; missing: SlotSpec[] = SLOTS.slice()
  guide = false; names: string[] = ['Фрэнк', 'Зефир', 'Рокки', 'Пупс', 'Луна']
  buildMs = 0
  constructor(private canvas: HTMLCanvasElement, private opt: ArenaOptions = {}) {
    this.pool = opt.shared?.pool ?? new BitmapPool(); this.dogs = opt.shared?.dogs ?? [null, null, null, null, null]
    canvas.width = ARENA.W; canvas.height = ARENA.H; this.ctx = canvas.getContext('2d')!; this.guide = !!opt.guide; if (opt.names) this.names = opt.names
  }
  /** Тяжёлая часть: рисует слои, грузит собак и листы гонки для окна, подключает доступные авторские слои. */
  async init(race: { seed: number; D: number }, t0: number, dur: number) {
    await this.prepare(); this.setRace(race, t0, dur)
    if (!this.opt.shared) await Promise.all(DOG_IDS.map(async (id, i) => { const d = await loadDogData(id); this.dogs[i] = d; await Promise.all(raceSheetUrls(d, this.race!.dogs[i].segments).map(u => this.pool.get(u))) }))
  }
  /** Часть, не зависящая от гонки: небо, горы, озеро, трасса, ограждение, авторские слои, лист бабочки. */
  async prepare() {
    const s = performance.now()
    const { slotBase = '', slotFiles } = this.opt
    const butterfly = slotBase && (!slotFiles || slotFiles.includes('butterfly.webp'))
      ? imageLayer(slotBase + 'butterfly.webp') : null
    if (this.opt.arenaId === 'theatre') {
      const base = slotBase || import.meta.env.BASE_URL + 'arena/'
      const art = await Promise.all(THEATRE_FILES.map(file => imageLayer(base + file)))
      if (this.disposed) return
      this.theatre = buildTheatre(art[0], art[1], art[2])
    } else if (this.opt.arenaId === 'night') {
      const art = await imageLayer(slotBase + NIGHT_STADIUM_FILE)
      if (this.disposed) return
      if (!art || art.naturalWidth !== 1190 || art.naturalHeight !== 1322) throw new Error('Нет фона стадиона')
      this.stadium = art
    } else {
      const sky = buildSky(), mtnFar = buildMountains(0.06, 41, 205, 'far'), mtnNear = buildMountains(0.10, 77, 150, 'near'), shore = buildFarShore(0.16)
      const lake = buildLake(sky, mtnFar, mtnNear, shore, 0.2), track = buildTrack(), fence = buildFence(track.lanternsX)
      this.art = { sky, mtnFar, mtnNear, shore, lake, track, fence, ray: cv(2, 2) }
      if (slotBase) {
        const r = await loadSlots(slotBase, slotFiles)
        if (this.disposed) {
          for (const sl of r.loaded) if (sl.img instanceof HTMLCanvasElement) sl.img.width = sl.img.height = 0
          return
        }
        this.slots = r.loaded; this.missing = r.missing
      }
    }
    const bf = await butterfly
    if (this.disposed) return
    this.bfSheet = bf
    this.assetsDone = true; this.buildMs = performance.now() - s
  }
  private assetsDone = false
  /** Привязка к гонке Race V3 и камера на окно [t0, t0+dur]. Дёшево — можно звать при смене гонки. */
  setRace(race: { seed: number; D: number }, t0: number, dur: number) { this.race = raceFor(race.seed, race.D); this.t0 = t0; this.cam = buildCameraTrack(this.race, t0, dur); this.bf.reset() }
  /** Готова к кадру только когда загружены И нарисованные слои, И авторские файлы (трибуна, деревня, ели, бабочка): раньше слои всплывали посреди перехода. */
  get ready() { return !!(this.art || this.stadium || this.theatre) && !!this.cam && this.assetsDone }
  /** Освобождает ВСЁ тяжёлое: холсты слоёв (трасса 8720 px, ограждение, небо, горы, озеро), вспомогательные холсты, кадры слотов. Размер 0 отдаёт видеопамять сразу, а не при сборке мусора (аудит В6). */
  destroy() {
    this.disposed = true; this.stadium = null
    this.theatre?.destroy(); this.theatre = null
    if (!this.opt.shared) this.pool.release()
    const zero = (c?: HTMLCanvasElement | null) => { if (c) { c.width = 0; c.height = 0 } }
    if (this.art) { zero(this.art.sky); zero(this.art.mtnFar); zero(this.art.mtnNear); zero(this.art.shore); zero(this.art.lake); zero(this.art.track.canvas); zero(this.art.fence); zero(this.art.ray) }
    zero(this.tmp); zero(this.nose); zero(this.aur); zero(this.aurB)
    for (const sl of this.slots) if (sl.img instanceof HTMLCanvasElement) zero(sl.img)
    this.slots = []; this.bfSheet = null; this.noseCache.clear(); this.assetsDone = false
    this.canvas.width = 0; this.canvas.height = 0
  }
  get duration() { return this.cam?.dur ?? 0 }
  camX(t: number) { return this.cam!.at(t).x }

  /** Кадр в момент t — секунды от начала окна. Стейтлесс: любой t в любом порядке даёт тот же кадр (перемотка, запись видео). */
  draw(t: number) {
    if (!this.cam || !this.race) return
    const c = this.ctx, A = this.art, cam = this.cam.at(t), X = cam.x, T = this.t0 + t
    c.clearRect(0, 0, ARENA.W, ARENA.H)
    if (this.theatre) {
      const frame = theatreFrame(X, this.race.dogs.map(dog => stateAt(dog, T).progress))
      const { dogs, places } = this.race
      this.theatre.draw(c, frame, T, this.names, dogs[places[0]].crossing, places.filter(i => T >= dogs[i].crossing))
      this.drawDogs(t, frame.x, frame)
      return
    }
    if (this.stadium) {
      nightTrack(c, this.stadium, this.names, T)
      this.drawDogs(t, 0)
      return
    }
    const px = (p: number) => -(X * p) + 0.0, sw = (k: number) => cam.sway * k
    c.drawImage(A.sky, -(X * 0.02) % 360 - 0, sw(0.2))
    this.drawStars(T); this.drawAurora(T, X)
    c.drawImage(A.mtnFar, px(0.06), sw(0.3)); c.drawImage(A.mtnNear, px(0.10), sw(0.4)); c.drawImage(A.shore, px(0.16), HZ - A.shore.height + 4 + sw(0.5))
    c.drawImage(A.lake, px(0.2), HZ - 4)
    this.drawLakeGlints(T, X)
    // авторские слои деревни/леса/трибун — только если файлы есть
    for (const s of this.slots) this.drawSlot(s, X, T)                       // все авторские слои — ЗА ограждением, от дальнего к ближнему (параллакс по возрастанию)
    c.drawImage(A.fence, -X, BERM_Y + 2 - FENCE_H + sw(0.9))
    c.drawImage(A.track.canvas, -X, A.track.y0)
    this.drawStartFinish(X)
    this.drawDogs(t, X)
    this.drawLanternBloom(T, X)
    this.drawSnow(T, X)
    this.drawGrade()
    this.drawHud(T)
    if (this.guide) this.drawGuide(X)
  }

  private drawStars(T: number) { const c = this.ctx; c.save(); for (const s of STARS) { const a = 0.35 + 0.65 * Math.abs(Math.sin(T * 0.9 + s.ph)); c.fillStyle = `rgba(255,245,255,${a * 0.8})`; c.fillRect(s.x - 360 * 0 % 1, s.y, s.s, s.s) } c.restore() }
  private aur = cv(960, 260); private aurB = cv(960, 260)
  private drawAurora(T: number, X: number) {
    // полотнища рисуются в половинном разрешении, один раз размываются и растягиваются: мягкие ленты без «штрихкода»
    const a = this.aur.getContext('2d')!; a.clearRect(0, 0, 960, 260); a.save(); a.globalCompositeOperation = 'lighter'
    const curtains: [number, number, number, string][] = [[34, 0.5, 0.9, '110,255,210'], [60, 0.8, 1.9, '170,130,255'], [86, 0.7, 3.1, '255,130,210']]
    curtains.forEach(([base, sp, ph, col], k) => { for (let x = -20; x < 980; x += 5) { const u = (x * 2 + X * 0.03) / 300, y = base + Math.sin(u * 1.1 + T * 0.16 * sp + ph) * 26 + Math.sin(u * 2.9 - T * 0.1 + k) * 8, h = 46 + 62 * (0.5 + 0.5 * Math.sin(u * 1.7 + T * 0.35 * sp + k * 2)); const g = a.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(0.22, `rgba(${col},.20)`); g.addColorStop(1, `rgba(${col},0)`); a.fillStyle = g; a.fillRect(x, y, 7, h) } })
    a.restore()
    const b = this.aurB.getContext('2d')!; b.clearRect(0, 0, 960, 260); b.filter = 'blur(3px)'; b.drawImage(this.aur, 0, 0); b.filter = 'none'      // размытие на маленьком холсте: на полном кадре оно стоило ~39 мс из 66
    const c = this.ctx; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.85; c.drawImage(this.aurB, 0, 20, 1920, 520); c.restore()
  }
  private drawLakeGlints(T: number, X: number) { const c = this.ctx, r = rng(3); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const wx = r() * 3600, y = HZ + 6 + r() * (BERM_Y - HZ - 40), a = 0.25 * Math.abs(Math.sin(T * (0.8 + r()) + r() * 6)), x = ((wx - X * 0.2) % (ARENA.W + 200) + ARENA.W + 200) % (ARENA.W + 200) - 100; c.fillStyle = `rgba(255,220,230,${a})`; c.fillRect(x, y, 10 + r() * 24, 1) } c.restore() }
  /** Стартовая линия (тонкая светлая) и финишная (шашечки поперёк всех дорожек) на снегу: рисуются до собак, в мировых координатах. Нос собаки пересекает линию при progress = 1. */
  private drawStartFinish(X: number) {
    const c = this.ctx, y0 = BERM_Y + 24, y1 = ARENA.H - 2, sx = worldX(0) + 6 - X, fx = worldX(1) + 6 - X
    if (sx > -20 && sx < ARENA.W + 20) { c.fillStyle = 'rgba(255,250,255,.42)'; c.fillRect(sx - 2, y0, 4, y1 - y0); c.fillStyle = 'rgba(60,50,130,.18)'; c.fillRect(sx + 2, y0, 2, y1 - y0) }
    if (fx > -40 && fx < ARENA.W + 40) { for (let r = 0, y = y0; y < y1; r++, y += 18) for (let k = 0; k < 2; k++) { c.fillStyle = (r + k) % 2 ? 'rgba(40,30,90,.72)' : 'rgba(255,250,255,.86)'; c.fillRect(fx - 9 + k * 9, y, 9, Math.min(18, y1 - y)) } }
  }
  private drawSlot(s: LoadedSlot, X: number, T: number) {
    const c = this.ctx, sp = s.spec, mw = s.img.width / sp.modules
    for (const p of slotPlacements(sp, X)) c.drawImage(s.img, p.module * mw, 0, mw, sp.contentH ?? s.img.height, p.x, sp.bottomY - sp.tileH * p.scale, sp.tileW * p.scale, sp.tileH * p.scale)
    void T
  }
  private noseOf(id: string, d: DogData, v: { sheet: string | null; index: number | null }, bm: ImageBitmap) {
    const key = id + v.sheet + v.index, hit = this.noseCache.get(key); if (hit) return hit
    const A = d.atlas, g = this.nose.getContext('2d', { willReadFrequently: true })!; g.clearRect(0, 0, SW, SH)
    g.drawImage(bm, (v.index! % A.columns) * A.cellWidth, Math.floor(v.index! / A.columns) * A.cellHeight, A.cellWidth, A.cellHeight, 0, 0, SW, SH)
    const px = g.getImageData(0, 0, SW, SH).data; let top = 1e9, bot = -1
    for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) if (px[(y * SW + x) * 4 + 3] >= 128) { top = Math.min(top, y); bot = Math.max(bot, y) }
    const lim = top + (bot - top) * .6; let bx = -1, by = top
    for (let y = top; y <= lim; y++) for (let x = SW - 1; x >= 0; x--) if (px[(y * SW + x) * 4 + 3] >= 128) { if (x > bx) { bx = x; by = y } break }
    const r = { x: bx, y: by }; this.noseCache.set(key, r); return r
  }
  private get lanes() { return this.theatre ? lanes : this.stadium ? NIGHT.lanes : ARENA.LANE_Y }
  private get scales() { return this.theatre ? scales : this.stadium ? NIGHT.scale : ARENA.LANE_K }
  /** Экранный Y верхней точки силуэта собаки каждой дорожки в момент t (для проверки «собаки не наступают друг на друга»). */
  silhouetteTops(t: number): (number | null)[] {
    const T = this.t0 + t; return this.dogs.map((d, i) => {
      if (!d) return null; const v = d.visual.at(this.race!.dogs[i].segments, T), bm = v.sheet ? this.pool.peek(selectSheetUrl(DOG_IDS[i], v.sheet)) : undefined; if (!bm || v.index == null) return null
      const g = this.nose.getContext('2d', { willReadFrequently: true })!; g.clearRect(0, 0, SW, SH); const A = d.atlas
      g.drawImage(bm, (v.index % A.columns) * A.cellWidth, Math.floor(v.index / A.columns) * A.cellHeight, A.cellWidth, A.cellHeight, 0, 0, SW, SH)
      const px = g.getImageData(0, 0, SW, SH).data; for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) if (px[(y * SW + x) * 4 + 3] >= 128) return this.lanes[i] - (L.spriteTopOffset - y) * this.scales[i]
      return null
    })
  }
  /** Рамка силуэта каждой собаки в момент T (секунды гонки, не окна) относительно линии лап, в пикселях масштаба 1: up — вверх от лап, down — вниз. Для проверки вертикальной компоновки по ВСЕМ анимациям. */
  silhouetteBox(T: number): ({ up: number; down: number } | null)[] {
    return this.dogs.map((d, i) => {
      if (!d) return null; const v = d.visual.at(this.race!.dogs[i].segments, T), bm = v.sheet ? this.pool.peek(selectSheetUrl(DOG_IDS[i], v.sheet)) : undefined; if (!bm || v.index == null) return null
      const g = this.nose.getContext('2d', { willReadFrequently: true })!; g.clearRect(0, 0, SW, SH); const A = d.atlas
      g.drawImage(bm, (v.index % A.columns) * A.cellWidth, Math.floor(v.index / A.columns) * A.cellHeight, A.cellWidth, A.cellHeight, 0, 0, SW, SH)
      const px = g.getImageData(0, 0, SW, SH).data; let top = -1, bot = -1
      for (let y = 0; y < SH && top < 0; y++) for (let x = 0; x < SW; x++) if (px[(y * SW + x) * 4 + 3] >= 128) { top = y; break }
      for (let y = SH - 1; y >= 0 && bot < 0; y--) for (let x = 0; x < SW; x++) if (px[(y * SW + x) * 4 + 3] >= 128) { bot = y; break }
      return top < 0 ? null : { up: L.spriteTopOffset - top, down: bot - L.spriteTopOffset }
    })
  }
  private drawDogs(t: number, X: number, frame?: TheatreFrame) {
    const c = this.ctx, race = this.race!, T = this.t0 + t
    for (let i = 0; i < 5; i++) {                                     // порядок i = дальняя дорожка → ближняя: ближние перекрывают дальние
      const d = this.dogs[i], dog = race.dogs[i]; if (!d) continue
      const k = this.scales[i]
      const ly = this.lanes[i]
      const st = stateAt(dog, T), v = d.visual.at(dog.segments, T)
      const bm = v.sheet ? this.pool.peek(selectSheetUrl(DOG_IDS[i], v.sheet)) : undefined
      let sx = worldX(st.progress) - X
      if (this.stadium || this.theatre) {
        const tip = st.progress > .88 && bm && v.index != null ? this.noseOf(DOG_IDS[i], d, v, bm).x : L.spriteAnchorX
        const offset = (tip + v.shiftPx - L.spriteAnchorX) * k
        sx = frame ? theatreX(st.progress, frame, offset) : nightX(st.progress, offset)
        nightShadow(c, sx, ly, k)
      } else {
        // контактная тень на снегу: широкое мягкое пятно под корпусом + плотное ядро под лапами; свет слева-сзади чуть смещает её вправо
        c.save(); c.translate(sx - 40 * k, ly + 2 * k); c.scale(1, 0.15); const sg = c.createRadialGradient(0, 0, 0, 0, 0, 104 * k); sg.addColorStop(0, 'rgba(40,36,120,.55)'); sg.addColorStop(0.55, 'rgba(48,44,132,.28)'); sg.addColorStop(1, 'rgba(48,44,132,0)'); c.fillStyle = sg; c.beginPath(); c.arc(0, 0, 104 * k, 0, 7); c.fill(); c.restore()
        this.drawPawprints(i, dog, T, X, k, ly)
        this.drawPuffs(i, dog, T, X, k, ly)
      }
      if (bm && v.index != null) {
        const w = SW * k, h = SH * k, ox = sx - L.spriteAnchorX * k + v.shiftPx * k, oy = ly - L.spriteTopOffset * k
        if (this.stadium || this.theatre) {
          c.save()
          if (this.stadium) {
            c.shadowColor = '#ffce9888'; c.shadowBlur = 4; c.shadowOffsetY = -3
          }
          c.drawImage(bm, (v.index % d.atlas.columns) * d.atlas.cellWidth, Math.floor(v.index / d.atlas.columns) * d.atlas.cellHeight, d.atlas.cellWidth, d.atlas.cellHeight, ox, oy, w, h)
          c.restore()
        } else {
          // вписывание в свет сцены: холодный свет неба сверху, тёплый закатный контур слева, лёгкое затемнение сумерек — на временном холсте, только по силуэту
          const g = this.tmp.getContext('2d')!; g.clearRect(0, 0, w + 4, h + 4); g.globalCompositeOperation = 'source-over'
          g.drawImage(bm, (v.index % d.atlas.columns) * d.atlas.cellWidth, Math.floor(v.index / d.atlas.columns) * d.atlas.cellHeight, d.atlas.cellWidth, d.atlas.cellHeight, 0, 0, w, h)
          g.globalCompositeOperation = 'source-atop'
          g.fillStyle = (() => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(120,110,230,.20)'); q.addColorStop(0.6, 'rgba(70,60,160,.10)'); q.addColorStop(1, 'rgba(255,170,110,.10)'); return q })(); g.fillRect(0, 0, w + 4, h + 4)
          g.fillStyle = (() => { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(255,170,110,.22)'); q.addColorStop(0.4, 'rgba(255,170,110,0)'); return q })(); g.fillRect(0, 0, w + 4, h + 4)
          c.drawImage(this.tmp, 0, 0, w + 4, h + 4, ox, oy, w + 4, h + 4)
        }
        const cl = d.contract.clips.BUTTERFLY, n = cl?.sampler === 'table' ? cl.labels!.length : (cl?.count ?? 1)
        const b = this.bf.update(i, v, n, T, () => { const nz = this.noseOf(DOG_IDS[i], d, v, bm); return { x: ox + nz.x * k, y: oy + nz.y * k } })
        if (b && this.bfSheet) this.drawButterflySprite(i, b.u, T, () => { const nz = this.noseOf(DOG_IDS[i], d, v, bm); return { x: ox + nz.x * k, y: oy + nz.y * k } })
      }
    }
  }
  /** Следы лап на утрамбованном снегу: остаются на месте (мировые координаты), темнеют на тёплой сетке времени 0,11 с и гаснут за ~1,6 с. Детерминированы временем гонки. */
  private drawPawprints(i: number, dog: RaceV3['dogs'][number], T: number, X: number, k: number, ly: number) {
    const c = this.ctx, step = 0.11, base = Math.floor(T / step) * step; c.save()
    for (let j = 0; j < 15; j++) {
      const te = base - j * step, age = T - te; if (te < 0 || age > 1.6) continue
      const st = stateAt(dog, te), spd = st.speed ?? 0; if (spd < 0.012) continue
      const x = worldX(st.progress) - X - 36 * k, a = (1 - age / 1.6) * 0.3 * Math.min(1, spd * 22), f = (j + i) % 2 ? 1 : -1
      c.fillStyle = `rgba(52,48,130,${a})`; c.beginPath(); c.ellipse(x, ly - 0.5 * k + f * 1.6 * k, 5.2 * k, 1.9 * k, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x - 30 * k, ly - 0.5 * k - f * 1.6 * k, 4.6 * k, 1.7 * k, 0, 0, 7); c.fill()
    }
    c.restore()
  }
  private drawPuffs(i: number, dog: RaceV3['dogs'][number], T: number, X: number, k: number, ly: number) {
    const c = this.ctx, step = 0.05, base = Math.floor(T / step) * step; c.save()
    for (let j = 0; j < 11; j++) {
      const te = base - j * step, age = T - te; if (age > 0.5 || te < 0) continue
      const st = stateAt(dog, te); const spd = st.speed ?? 0; if (spd < 0.012) continue
      const h = Math.sin(te * 997.7 + i * 13.3) * 43758.5453, rr = h - Math.floor(h), u = age / 0.5
      const x = worldX(st.progress) - X - (66 + rr * 14) * k - u * 26, y = ly - (u * 34 - u * u * 18) * k * (0.6 + rr * 0.8), s = (2.2 + u * 6.5) * k * (0.7 + rr * 0.6)
      c.globalAlpha = (1 - u) * 0.46 * Math.min(1, spd * 22); c.fillStyle = rr > 0.5 ? '#f3eaff' : '#d7ccff'; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill()
      if (rr > 0.7) { c.globalAlpha = (1 - u) * 0.8; c.fillStyle = '#ffffff'; c.fillRect(x + s, y - s * 1.2, 1.6, 1.6) }
    }
    c.restore()
  }
  /** Художественная бабочка из листа `butterfly.webp`: путь привязан к носу собаки (нос берётся с кадра), курс — по ходу полёта, взмахи — свои. Размер не зависит от масштаба дорожки. */
  private drawButterflySprite(i: number, u: number, T: number, nose: () => { x: number; y: number }) {
    const c = this.ctx, n = nose(), pose = butterflyArtPose(u, n, T, i); if (pose.alpha <= 0.01) return
    const hd = butterflyHeading(t => butterflyArtPose(u, n, t, i), T), flip = Math.cos(hd) < 0
    c.save(); c.globalAlpha = pose.alpha; c.translate(pose.x, pose.y); c.rotate(Math.max(-0.6, Math.min(0.6, flip ? Math.atan2(-Math.sin(hd), -Math.cos(hd)) : hd))); if (flip) c.scale(-1, 1)
    const sh = this.bfSheet!, dw = BF_DRAW_W, dh = BF_DRAW_W * BF_CELL_H / BF_CELL_W, fr = Math.floor(sh.width / BF_CELL_W)
    c.drawImage(sh, bfFrame(T, i, fr) * BF_CELL_W, 0, BF_CELL_W, BF_CELL_H, -dw * BF_ANCHOR.x, -dh * BF_ANCHOR.y, dw, dh); c.restore()
  }
  private drawLanternBloom(T: number, X: number) {
    const c = this.ctx; c.save(); c.globalCompositeOperation = 'lighter'
    for (const lx of this.art.track.lanternsX) { const x = lx - X; if (x < -200 || x > ARENA.W + 200) continue; const f = 0.88 + 0.12 * Math.sin(T * 7 + lx * 0.13); const cy = BERM_Y - 130, g = c.createRadialGradient(x, cy, 0, x, cy, 190); g.addColorStop(0, `rgba(255,190,120,${0.30 * f})`); g.addColorStop(0.35, `rgba(255,170,100,${0.12 * f})`); g.addColorStop(1, 'rgba(255,170,100,0)'); c.fillStyle = g; c.fillRect(x - 190, cy - 190, 380, 380) }
    c.restore()
  }
  private drawSnow(T: number, X: number) {
    const c = this.ctx; c.save()
    for (let i = 0; i < 170; i++) {
      const h1 = Math.sin(i * 12.9898) * 43758.5453, a = h1 - Math.floor(h1), h2 = Math.sin(i * 78.233) * 12345.678, b = h2 - Math.floor(h2), z = 0.25 + b * 0.75
      const fall = (T * (26 + 50 * z) + a * ARENA.H) % (ARENA.H + 20), x = (((a * 5371) - T * (10 + 18 * z) - X * 0.18 * z) % (ARENA.W + 40) + ARENA.W + 40) % (ARENA.W + 40) - 20 + Math.sin(T * 0.8 + i) * 8 * z
      c.globalAlpha = 0.25 + 0.5 * z; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, fall - 10, 0.7 + 2 * z * z, 0, 7); c.fill()
    }
    c.restore()
  }
  private drawGrade() {
    const c = this.ctx; c.save()
    const v = c.createRadialGradient(ARENA.W / 2, ARENA.H * 0.68, ARENA.H * 0.5, ARENA.W / 2, ARENA.H * 0.68, ARENA.W * 0.74); v.addColorStop(0, 'rgba(20,10,70,0)'); v.addColorStop(1, 'rgba(20,10,70,.34)'); c.fillStyle = v; c.fillRect(0, 0, ARENA.W, ARENA.H)
    c.globalCompositeOperation = 'soft-light'; c.fillStyle = lin(c, 0, 0, 0, ARENA.H, [[0, 'rgba(120,90,255,.18)'], [0.5, 'rgba(255,160,160,.10)'], [1, 'rgba(120,110,230,.06)']]); c.fillRect(0, 0, ARENA.W, ARENA.H)
    c.restore()
  }
  private drawHud(T: number) {
    const c = this.ctx; c.save()
    // подписи и номера дорожек у левого края убраны (решение 10.58): игроки знают свою собаку, колонка под подписи не резервируется
    // мини-карта: положение собак на дистанции
    const x0 = 560, x1 = 1360, y = 44; c.fillStyle = 'rgba(15,10,60,.55)'; c.beginPath(); c.roundRect(x0 - 16, y - 18, x1 - x0 + 32, 36, 18); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x0, y - 1, x1 - x0, 2)
    this.race!.dogs.forEach((dog, i) => { const p = stateAt(dog, T).progress; c.fillStyle = ['#ffb26b', '#fff', '#7a6fb0', '#8fb0ff', '#e9e3ff'][i]; c.strokeStyle = '#1a1250'; c.lineWidth = 2; c.beginPath(); c.arc(x0 + p * (x1 - x0), y, 8, 0, 7); c.fill(); c.stroke() })
    c.restore()
  }
  private drawGuide(X: number) {
    const c = this.ctx; c.save(); c.font = '16px ui-monospace, monospace'; c.lineWidth = 1
    const band = (y0: number, y1: number, col: string, label: string) => { c.fillStyle = col; c.fillRect(0, y0, ARENA.W, y1 - y0); c.fillStyle = 'rgba(255,255,255,.95)'; c.fillText(label, 1500, y0 + 18) }
    band(HZ, BERM_Y, 'rgba(255,255,255,.06)', `озеро/задник: y ${HZ}–${BERM_Y}`); ARENA.LANE_Y.forEach((y, i) => { c.strokeStyle = 'rgba(0,255,200,.7)'; c.beginPath(); c.moveTo(0, y); c.lineTo(ARENA.W, y); c.stroke(); c.fillStyle = 'rgba(0,255,200,.9)'; c.fillText(`дорожка ${i + 1}: лапы y=${y}, масштаб ×${ARENA.LANE_K[i]}`, 1480, y + 16) })
    const cols = ['#ffd23c', '#ff8a3c', '#ff5fa2', '#7ad7ff', '#9bff8a']
    SLOTS.forEach((sp, i) => { const have = this.slots.some(l => l.spec.id === sp.id), col = cols[i % cols.length], y0 = sp.bottomY - sp.tileH; c.strokeStyle = col; c.setLineDash([10, 6]); c.lineWidth = 2; c.strokeRect(40 + i * 6, y0, 1840 - i * 12, sp.tileH); c.setLineDash([])
      c.fillStyle = 'rgba(10,6,40,.72)'; c.fillRect(48, 96 + i * 28, 760, 24); c.fillStyle = col; c.fillText(`${have ? '✓' : '○'} ${sp.id}: ${sp.tileW}×${sp.tileH} при 1×, параллакс ${sp.parallax}, нижняя кромка y=${sp.bottomY}`, 56, 114 + i * 28) })
    c.restore(); void X
  }
}
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g }
