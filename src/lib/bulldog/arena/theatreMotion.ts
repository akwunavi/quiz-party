import { worldX } from './camera'

// Кадр — чистая функция позиции камеры и собак Race V3. Камере оставляем
// запас под разгон у финиша. Следим за группой и плавно догоняем лидера,
// когда тот отрывается. После его финиша камера остаётся у самой линии.
const ease = (n: number) => {
  const x = Math.max(0, Math.min(1, n))
  return x * x * (3 - 2 * x)
}

export function theatreFrame(camera: number, progress: number[]) {
  const first = Math.max(...progress)
  const target = worldX(first) - 1450
  const base = camera + 90
  const x = Math.min(worldX(1) - 1340, (base + target + Math.hypot(base - target, 240)) / 2)
  return {
    x, far: x * .19, roofs: x * .47, bridge: x * .81,
    opening: ease((first - .84) / .145),
  }
}

export type TheatreFrame = ReturnType<typeof theatreFrame>

export function theatreX(progress: number, frame: TheatreFrame, noseOffset = 0) {
  const x = worldX(progress) - frame.x
  // Плавно сжимаем только края дистанции. Пять собак видны даже если
  // хвост отстал на 4000 пикселей. На самом финише проекция линейна.
  if (x < 1050) return 1050 + (x - 1050) / Math.hypot(1, (x - 1050) / 625)
  const right = x > 1520 ? 1520 + 205 * Math.tanh((x - 1520) / 205) : x
  const correction = ease((.06 - Math.abs(1 - progress)) / .045)
  return right - correction * noseOffset
}
