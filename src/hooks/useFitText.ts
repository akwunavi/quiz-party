// ═══ Автоподгон кегля: текст ВСЕГДА влезает в отведённое место ═══
//
// Почему не хватает одного CSS. Размеры заданы как clamp(min, Nvw, max) —
// это подгон под ШИРИНУ ЭКРАНА, а не под конкретный текст. Вопрос на 40
// знаков и вопрос на 440 при одном и том же экране занимают разную высоту,
// и рано или поздно длинный наезжает на шапку, на варианты или на кнопки
// ведущего. Классы len-m/len-l/len-xl — грубые ступени по числу знаков, они
// эту разницу только сглаживают, но не убирают: на ноутбуке 1366 и на панели
// 3840 одна и та же ступень ведёт себя по-разному.
//
// Здесь честный замер: кегль уменьшается, пока содержимое реально не влезет
// в родителя. Работает на любом экране и с любым текстом, включая те, что
// ведущий впишет завтра.
import { useLayoutEffect, useRef, type RefObject } from 'react'
import { fitFontSize, type FitRange, type FitResult } from '../ny/book/adaptive/fit'

/** Насколько мельче исходного кегля разрешено опускаться. Ниже 45% текст
 *  в баре уже не читается — лучше пусть строка обрежется, чем зал будет
 *  щуриться на «петит» во весь экран. */
const MIN_SCALE = 0.45

/** На сколько шагов и до какого предела ужимается «заголовок сверху»
 *  (`shrinkBefore`), когда САМ подгоняемый элемент не влез даже на
 *  MIN_SCALE. Ниже 35% заголовок уже не читается как заголовок, но это
 *  крайний случай (турнир на 20+ команд) — до него в реальной игре дело
 *  почти не доходит. */
const HEADER_MIN_SCALE = 0.35
const HEADER_STEP = 0.15

export type UseFitTextOpts = {
  /** Свой предел сжатия вместо MIN_SCALE — для таблиц читаемость мельче
   *  45% всё ещё приемлема, а полнота списка команд важнее. */
  minScale?: number
  /** Элемент НАД подгоняемым (например, заголовок экрана). Если сам
   *  элемент не влезает даже на пределе сжатия, перед повторной попыткой
   *  ужимается ОН — это освобождает высоту соседу через flex (оба лежат в
   *  одной колонке), без отдельного пересчёта раскладки в этом хуке. */
  shrinkBefore?: RefObject<HTMLElement | null>
  /** CSS-селектор потомков, у которых кегль задан СВОИМИ правилами (например `.rule-item` с размером от темы):
   *  масштабируются они, а не сам элемент. Измеряется по-прежнему высота самого элемента (UI-01, 10.32). */
  items?: string
  /** РЕЖИМ «Книги» (AdaptiveText, ADAPTIVE.md): вместо «ужимать от CSS-кегля» — бинарный поиск наибольшего кегля из [min, max] (px), при котором
   *  текст помещается в родителя. Растёт И уменьшается (короткий текст — крупно), ждёт document.fonts.ready, первый подбор — синхронно до
   *  отрисовки (без скачка). Результат — data-bk-fit="ok|overflow", data-bk-size. Функция вызывается на каждом замере (масштаб окна меняется). */
  range?: () => FitRange
  /** Режим `range`: вызывается после каждого подбора (до отрисовки) с результатом — например, включить мягкие переносы, если кегль ужался ниже предела (hooks/useNameHyphen). */
  onFit?: (r: FitResult) => void
}

/**
 * Вписывает текст в родительский блок.
 * @param deps пересчитать при смене этих значений (обычно id вопроса)
 */
/** Ширина текста элемента без декора: прямоугольник Range по его
 *  содержимому (псевдоэлементы и абсолютно спозиционированный декор сюда
 *  не входят). Нет Range (не браузер) — прежний scrollWidth. */
function textWidth(el: HTMLElement): number {
  if (!el.ownerDocument?.createRange) return el.scrollWidth
  const r = el.ownerDocument.createRange()
  r.selectNodeContents(el)
  const w = r.getBoundingClientRect().width
  return w > 0 ? w : el.scrollWidth
}

/** Во сколько раз элемент уменьшен/увеличен трансформом предков (сцена «Книги» масштабируется под окно). `Range.getBoundingClientRect()` даёт ЭКРАННЫЕ пиксели,
 *  а `clientWidth`/`offsetHeight` — пиксели вёрстки; без поправки на 1366×768 (масштаб ≈ 0.71) переполнение длинного слова занижалось в 1.4 раза и подгонка его
 *  не замечала (10.75, плитка команды: «Хлопушки» вылезало за рамку). Только режим `range` («Книга»): в обычном режиме у элемента могут быть собственные анимации масштаба. */
function layoutScale(el: HTMLElement): number {
  const w = el.offsetWidth
  if (!w) return 1
  const k = el.getBoundingClientRect().width / w
  return k > 0.05 && Number.isFinite(k) ? k : 1
}

export function useFitText<T extends HTMLElement>(
  deps: unknown[] = [], opts: UseFitTextOpts = {},
) {
  const ref = useRef<T | null>(null)
  const { minScale = MIN_SCALE, shrinkBefore, items } = opts
  const rangeRef = useRef(opts.range)
  rangeRef.current = opts.range
  const onFitRef = useRef(opts.onFit)
  onFitRef.current = opts.onFit

  useLayoutEffect(() => {
    const el = ref.current
    const box = el?.parentElement
    if (!el || !box) return

    const view = el.ownerDocument.defaultView ?? window
    let raf = 0
    // ── режим диапазона (только «Книга»): подбор по реальному DOM, без transform ──
    if (rangeRef.current) {
      const fitsNow = () => {
        const cs = view.getComputedStyle(box)
        const availH = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
        const availW = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
        return el.offsetHeight <= availH + 1 && textWidth(el) / layoutScale(el) <= availW + 1
      }
      let lastKey = ''
      const run = () => {
        const r = rangeRef.current?.(); if (!r) return
        // пересчёт только по изменению входа/контейнера/шрифтов/масштаба: ключ — размер области + диапазон + текст
        const key = `${box.clientWidth}x${box.clientHeight}|${r.min.toFixed(2)}-${r.max.toFixed(2)}|${el.textContent}`
        if (key === lastKey) return
        const res = fitFontSize(r, px => { el.style.fontSize = `${px}px`; return fitsNow() })
        el.style.fontSize = `${res.size}px`
        el.dataset.bkFit = res.overflow ? 'overflow' : 'ok'
        el.dataset.bkSize = String(res.size)
        lastKey = key
        onFitRef.current?.(res)
      }
      let alive = true
      run()                                                             // до первой отрисовки
      const again = () => { if (alive) { lastKey = ''; run() } }
      void el.ownerDocument.fonts?.ready?.then(again)                           // шрифты догрузились — метрики другие
      el.ownerDocument.fonts?.addEventListener?.('loadingdone', again)
      const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(run) })
      ro.observe(box)
      return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); el.ownerDocument.fonts?.removeEventListener?.('loadingdone', again) }
    }
    const fit = () => {
      // Сброс: берём кегль, который назначил CSS для этого экрана, и от него
      // идём вниз. Без сброса подгон был бы «липким» — однажды уменьшив
      // текст, мы бы никогда не вернули его обратно при смене вопроса.
      el.style.fontSize = ''
      if (shrinkBefore?.current) shrinkBefore.current.style.fontSize = ''
      const kids = items ? Array.from(el.querySelectorAll<HTMLElement>(items)) : null
      kids?.forEach(k => { k.style.fontSize = '' })
      const base = parseFloat(view.getComputedStyle(el).fontSize)
      if (!base) return
      const kidBases = kids ? kids.map(k => parseFloat(view.getComputedStyle(k).fontSize)) : []
      /** масштаб k от исходного кегля: у самого элемента или у его `items` */
      const setScale = (k: number) => {
        if (kids) kids.forEach((c, i) => { c.style.fontSize = `${kidBases[i] * k}px` })
        else el.style.fontSize = `${base * k}px`
      }

      // Место, реально доступное тексту, — это внутренняя область рамки
      // МИНУС её собственные поля. Две ловушки, на которых подгон уже
      // спотыкался:
      //   1) `clientHeight` включает padding, и сравнение «высота текста ≤
      //      clientHeight» пропускало переполнение — подгон молча не работал;
      //   2) `scrollHeight` родителя у блока с полями и центрированием чуть
      //      больше `clientHeight` даже когда всё влезает — подгон, наоборот,
      //      ужимал короткий вопрос до минимума.
      // Поэтому меряем прямо: содержимое против доступной площади. Читаем
      // СВЕЖИЕ размеры рамки при каждом вызове (а не одной переменной до
      // цикла) — когда ужимается shrinkBefore, рамка (flex-сосед) реально
      // становится выше, и это надо увидеть на следующей же проверке.
      const fits = () => {
        const cs = view.getComputedStyle(box)
        const availH = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
        const availW = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
        // Мерим САМ ТЕКСТ, а не scroll-размеры: scrollWidth/scrollHeight
        // включают декор (псевдоэлементы, свечения, трансформы анимаций).
        // У заголовка темы ГП свечение ::before в 3 раза шире текста —
        // scrollWidth 2483 при тексте 815: любая подгонка (например после
        // исчезновения плашки «звук заблокирован») ужимала вопрос до
        // минимума, 49px → 22px (9.83, замер рендером). Высота — по
        // раскладке блока (offsetHeight: трансформы и абсолютный декор
        // её не раздувают), ширина — по границам текста (Range), чтобы
        // длинное неразрывное слово всё равно ловилось.
        // Режим `items` (правила раунда): пункты выезжают каскадом `ruleIn` (translateX −26px с задержкой), и Range-ширина блока ВО ВРЕМЯ каскада шире
        // его реальной ширины на разницу сдвигов (замер: 664 против 638) — перерасчёт посреди каскада (догрузка шрифта, ResizeObserver) ложно
        // «не влезало по ширине» и прижимал кегль к minScale (14px вместо 28px на живом экране, 10.76). Ширину меряем по раскладке самих пунктов
        // (scrollWidth/clientWidth не зависят от transform): длинное слово без пробелов всё равно ловится.
        const widthOk = kids ? kids.every(k => k.scrollWidth <= k.clientWidth + 1) : textWidth(el) <= availW + 1
        return el.offsetHeight <= availH + 1 && widthOk
      }
      if (fits()) return

      // Двоичный поиск по масштабу: 8 шагов дают точность ~0.2% и не
      // мигают на экране (всё внутри одного кадра раскладки).
      const fitSelf = () => {
        let lo = minScale, hi = 1
        for (let i = 0; i < 8; i++) {
          const mid = (lo + hi) / 2
          setScale(mid)
          if (fits()) lo = mid; else hi = mid
        }
        setScale(lo)
        return fits()
      }
      if (fitSelf() || !shrinkBefore?.current) return

      // Не влезло даже на пределе своего сжатия — и есть кого ужать сверху
      // (полнота списка результатов важнее размера заголовка над ним, по
      // прямой просьбе ведущего). Заголовок и подгоняемый элемент — соседи
      // в одной flex-колонке, поэтому уменьшение заголовка само по себе
      // увеличивает доступную высоту соседа, `fits()`/`fitSelf()` эту новую
      // высоту подхватывают на следующем вызове без доп. кода.
      const head = shrinkBefore.current
      const headBase = parseFloat(view.getComputedStyle(head).fontSize)
      for (let scale = 1 - HEADER_STEP; scale >= HEADER_MIN_SCALE; scale -= HEADER_STEP) {
        head.style.fontSize = `${headBase * scale}px`
        if (fitSelf()) return
      }
    }

    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(fit)
    }
    // первая подгонка — сразу, до первой отрисовки (раньше ждала rAF: текст рисовался крупным и «прыгал» на следующем кадре);
    // rAF-пересчёт ниже остаётся — подхватит картинки/шрифты, приехавшие позже
    fit()
    schedule()

    // Экран проектора не меняет размер посреди игры, но меняется КОНТЕНТ
    // рядом: приехала картинка, появились варианты — доступная высота стала
    // другой. ResizeObserver ловит и это, и разворот окна на репетиции.
    const ro = new ResizeObserver(schedule)
    ro.observe(box)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}
