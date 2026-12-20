/** Правило старых пакетов. Смотрим только на конец строки, включая параметры URL.
 * В остальных случаях раскладка отводит место под картинку. Это не проверка MIME.
 * ForestAnswers отдельно учитывает M4A и OGG. */
export function isPackAudioVideo(path: string): boolean {
  return /\.(mp3|mp4|webm|wav)$/i.test(path)
}

export function isPackPicture(path: string): boolean {
  return !isPackAudioVideo(path)
}
