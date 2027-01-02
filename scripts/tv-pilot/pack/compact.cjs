// Off the TV, optional. The original source is read-only. Work on one
// object at a time and keep only smaller compatible alternatives.
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const {pipeline} = require('node:stream/promises')
const {execFileSync} = require('node:child_process')

function run(name, args) {
  return execFileSync(name, args, {timeout: 300000, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 128 * 1024})
}

function streams(file) {
  return JSON.parse(run('ffprobe', ['-v', 'error', '-protocol_whitelist', 'file', '-show_entries',
    'stream=codec_type,codec_name,width,height:format=duration', '-of', 'json', file])).streams
}

async function optimize(blob, mime) {
  const photo = mime === 'image/jpeg'
  if (blob.size < (photo ? 96 : 512) * 1024) return
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv-slim-'))
  const input = path.join(dir, 'input.' + (photo ? 'jpg' : mime === 'video/mp4' ? 'mp4' : 'webm'))
  const output = path.join(dir, photo ? 'output.webp' : 'output.mp4')
  try {
    await pipeline(blob.stream(), fs.createWriteStream(input, {flags: 'wx', mode: 0o600}))
    const original = streams(input)
    if (original.filter(s => s.codec_type === 'video').length !== 1 ||
        original.some(s => s.codec_type !== 'video' && !(s.codec_type === 'audio' && s.codec_name === 'aac'))) return
    const width = photo ? 1920 : 1280, height = photo ? 1080 : 720
    const filter = "scale='min(" + width + ",iw)':'min(" + height + ",ih)':force_original_aspect_ratio=decrease:force_divisible_by=2"
    const video = ['-map', '0:v:0', '-map', '0:a?', '-c:a', 'copy', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
      '-preset', 'fast', '-crf', '22', '-movflags', '+faststart']
    run('ffmpeg', ['-nostdin', '-v', 'error', '-protocol_whitelist', 'file', '-i', input, '-vf', filter,
      ...(photo ? ['-frames:v', '1', '-c:v', 'libwebp', '-quality', '88'] : video), output])
    if (fs.statSync(output).size >= blob.size * 0.92) return
    const result = streams(output)
    if (!result.some(s => s.codec_type === 'video' && s.width <= width && s.height <= height &&
        s.codec_name === (photo ? 'webp' : 'h264')) ||
        result.filter(s => s.codec_type === 'audio').length !== original.filter(s => s.codec_type === 'audio').length) return
    return new Blob([fs.readFileSync(output)], {type: photo ? 'image/webp' : 'video/mp4'})
  } catch {
    console.warn('FFmpeg не смог уменьшить файл. Оставлен оригинал.')
  } finally { fs.rmSync(dir, {recursive:true, force:true}) }
}
module.exports = { optimize }
