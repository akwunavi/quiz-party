// Замеры настоящего редактора против ЗАДАННОЙ ширины окна (не innerWidth: мобильный Chromium растягивает layout-viewport, HANDOFF §3gr)
export const PROBE = `(W => {
  const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' }
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const out = { w: W, issues: [] }
  const bad = (k, d) => out.issues.push(k + ': ' + d)
  out.docScroll = document.documentElement.scrollWidth
  if (out.docScroll > W) bad('горизонтальный скролл документа', out.docScroll + ' > ' + W)
  // внутренние контейнеры: шире окна и не прокручиваемые сознательно
  for (const e of document.querySelectorAll('.ed-page *, .ed-modal *, .qm-window *')) {
    if (!vis(e)) continue
    const r = e.getBoundingClientRect(); const cs = getComputedStyle(e)
    if (r.right > W + 1 && cs.position !== 'fixed') { let p = e.parentElement, scrolls = false; while (p) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') { scrolls = true; break } p = p.parentElement } if (!scrolls) bad('элемент шире окна', (e.className || e.tagName) + ' right=' + Math.round(r.right)) }
    if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && e.scrollWidth > e.clientWidth + 1 && !e.matches('.ed-table, .ed-card:has(> .ed-table)')) bad('внутренний горизонтальный скролл', (e.className || e.tagName) + ' ' + e.scrollWidth + '>' + e.clientWidth)
  }
  // подписи кнопок: одна строка, иконка слева на одной линии с текстом, текст не режется
  const labelBtns = [...document.querySelectorAll('.ed-tb-btn, .ed-tbtn, .ed-seg button, .ed-modal-foot button, .ed-prob')].filter(vis)
  out.btns = labelBtns.length
  for (const b of labelBtns) {
    const t = [...b.querySelectorAll('span')].filter(vis).find(s => s.textContent.trim()); const ic = b.querySelector('svg')
    if (!t) continue
    const g = document.createRange(); g.selectNodeContents(t); const rects = [...g.getClientRects()]
    const lh = parseFloat(getComputedStyle(t).lineHeight) || parseFloat(getComputedStyle(t).fontSize) * 1.3
    const tops = new Set(rects.map(x => Math.round(x.top)))
    if (!b.matches('.ed-prob') && (tops.size > 1 || g.getBoundingClientRect().height > lh * 1.6)) bad('подпись кнопки в несколько строк', b.textContent.trim().slice(0, 40))
    const tr = g.getBoundingClientRect(), br = b.getBoundingClientRect()
    if (tr.right > br.right + 0.5 || tr.x < br.x - 0.5) bad('подпись вылезает из кнопки', b.textContent.trim().slice(0, 40))
    if (ic && !b.matches('.ed-prob')) { const ir = ic.getBoundingClientRect(); if (Math.abs((ir.y + ir.height / 2) - (tr.y + tr.height / 2)) > 2) bad('значок и подпись на разной высоте', b.textContent.trim().slice(0, 40)); if (ir.x > tr.x) bad('значок не слева от подписи', b.textContent.trim().slice(0, 40)) }
  }
  // одинаковые размеры однотипных: тулбар, ряд сегмента, кнопки в .ed-expo
  for (const grp of document.querySelectorAll('.ed-tb, .ed-seg, .ed-modal-foot')) {
    const bs = [...grp.querySelectorAll(':scope > button')].filter(vis).map(R); if (bs.length < 2) continue
    if (Math.max(...bs.map(x => x.h)) - Math.min(...bs.map(x => x.h)) > 1) bad('кнопки группы разной высоты', grp.className)
    if (Math.max(...bs.map(x => x.w)) - Math.min(...bs.map(x => x.w)) > 1.5 && !grp.matches('.ed-tb') ) bad('кнопки группы разной ширины', grp.className)
  }
  for (const grp of document.querySelectorAll('.ed-expo')) {
    const bs = [...grp.querySelectorAll(':scope > button')].filter(vis).map(R); if (bs.length < 2) continue
    if (Math.max(...bs.map(x => x.h)) - Math.min(...bs.map(x => x.h)) > 1 || Math.max(...bs.map(x => x.w)) - Math.min(...bs.map(x => x.w)) > 1.5) bad('кнопки выгрузки разного размера', bs.map(x => Math.round(x.w) + 'x' + Math.round(x.h)).join(','))
  }
  // тулбар: в узком режиме липкий снизу и целиком в окне
  const tb = document.querySelector('.ed-tb')
  if (tb && vis(tb)) { const r = R(tb); out.tb = { pos: getComputedStyle(tb).position, y: Math.round(r.y), b: Math.round(r.b), w: Math.round(r.w), h: Math.round(r.h) }; if (r.r > W + 1) bad('тулбар шире окна', r.r) }
  // тач-цели на узком экране
  if (W <= 720) for (const e of document.querySelectorAll('.ed-page button, .ed-page select, .ed-page input:not([type=file]):not([type=checkbox]), .ed-modal button, .ed-modal select, .ed-modal input')) {
    if (!vis(e)) continue; const r = e.getBoundingClientRect(); if (Math.min(r.width, r.height) < 39.5) bad('тач-цель меньше 40', (e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 30) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height))
  }
  // перекрытие текстовых блоков внутри карточки: любые два видимых «листовых» элемента с текстом не пересекаются
  const modalRoot = document.querySelector('.qm-window, .ed-modal')   // открыто окно вопроса — страница под ним закрыта фоном, сравниваем только внутри окна
  const leaves = [...(modalRoot ?? document).querySelectorAll('.ed-page label, .ed-page .ed-hint, .ed-page .ed-row-title, .ed-page .ed-row-meta, .ed-page .ed-chip, .ed-page .ed-l-t, .ed-page .ed-tn, .ed-page .ed-mt, .ed-page .ed-hintline, .ed-page .ed-check-res, .ed-page .ed-tool-ok, .ed-page .ed-sub, .ed-page .ed-h')].filter(vis)
  const hit = (a, o) => a.x < o.r - 1 && a.r > o.x + 1 && a.y < o.b - 1 && a.b > o.y + 1
  for (let i = 0; i < leaves.length; i++) for (let j = i + 1; j < leaves.length; j++) { if (leaves[i].contains(leaves[j]) || leaves[j].contains(leaves[i])) continue; if (!!leaves[i].closest('.ed-hd') !== !!leaves[j].closest('.ed-hd')) continue;   /* липкая шапка закономерно лежит над прокрученным */ if (hit(R(leaves[i]), R(leaves[j]))) bad('тексты пересекаются', leaves[i].textContent.trim().slice(0, 25) + ' × ' + leaves[j].textContent.trim().slice(0, 25)) }
  // последнее содержимое не под липким тулбаром
  const last = [...document.querySelectorAll('.ed-page > *')].filter(e => vis(e) && !e.matches('.ed-tb')).pop()
  if (tb && getComputedStyle(tb).position === 'fixed' && last) { const need = document.documentElement.scrollHeight - R(tb).h; out.bottomSpace = Math.round(document.documentElement.scrollHeight - (last.getBoundingClientRect().bottom + scrollY)) }
  return out
})`
