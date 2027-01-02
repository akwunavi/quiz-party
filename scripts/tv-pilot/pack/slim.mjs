// Run in the editor only, one photo at a time. Never transcode game art,
// letters in PNGs, animated WebP or audio. A failed conversion is optional.
export async function compactPhoto(blob, mime) {
  if (mime !== 'image/jpeg' || blob.size < 96 * 1024 || typeof createImageBitmap !== 'function') return
  let image, canvas
  try {
    image = await createImageBitmap(blob)
    const ratio = Math.min(1, 1920 / image.width, 1080 / image.height)
    canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.width * ratio))
    canvas.height = Math.max(1, Math.round(image.height * ratio))
    const context = canvas.getContext('2d', { alpha: false })
    if (!context) return
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const converted = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.88))
    if (converted?.type === 'image/webp' && converted.size < blob.size * 0.92) return converted
  } catch {
    // Older browsers may support neither createImageBitmap nor WebP output.
  } finally {
    image?.close()
    if (canvas) canvas.width = canvas.height = 0
  }
}
