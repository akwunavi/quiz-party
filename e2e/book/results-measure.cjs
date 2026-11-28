// Замеры экранов результатов «Книги» (используется results-check.cjs). Все проверки — числами по реальному DOM.
'use strict'
exports.measure = async function measure(page, sc, vp) {
  const res = await page.evaluate(({ w, h, kind }) => {
    const u = Math.min(w / 1920, h / 1080), ox = Math.max(0, (w - 1920 * u) / 2), oy = Math.max(0, (h - 1080 * u) / 2)
    const X = x => (x - ox) / u, Y = y => (y - oy) / u   // экран → пиксели макета 1920×1080
    const errs = []; const root = document.querySelector('.bkr-screen')
    if (!root) return { errs: ['нет .bkr-screen (старая разметка)'], info: 'старый экран' }
    const vis = el => { const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && !el.closest('.is-veiled') && el.getBoundingClientRect().width > 0 }
    // 0. подложек-плиток нет
    if (root.querySelector('.bk-tc, .bk-tc-box, .bk-award-card')) errs.push('на экране есть плитка-подложка команды (.bk-tc)')
    // 1. базовая линия строк
    const baselineOf = el => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.insertBefore(s, el.firstChild); const y = s.getBoundingClientRect().bottom; s.remove(); return y }
    let lines = 0, maxSpread = 0
    root.querySelectorAll('.bkr-line').forEach(line => {
      if (!vis(line)) return
      const cells = [...line.querySelectorAll(':scope > .bkr-place, :scope > .bkr-score, :scope > .bkr-chip:not(.none), :scope > .bkr-seal, :scope > .bkr-gold-sum, :scope > .bkr-who .bkr-nm')].filter(c => c.textContent.trim())
      const ys = cells.map(baselineOf); if (ys.length < 2) return
      // имя в две строки: базовая линия строки неоднозначна (первая/последняя) — строго проверяем только однострочные, у двухстрочных допуск 5 px
      const nmEl = line.querySelector('.bkr-nm'); const lh = nmEl ? parseFloat(getComputedStyle(nmEl).lineHeight) : 0
      const two = nmEl && nmEl.getBoundingClientRect().height > lh * 1.5
      if (two) { const lb = line.getBoundingClientRect(), nb2 = nmEl.getBoundingClientRect(); const nc = (nb2.top + nb2.bottom) / 2; line.querySelectorAll(':scope > .bkr-score, :scope > .bkr-seal, :scope > .bkr-chip:not(.none), :scope > .bkr-place').forEach(c => { const q = c.getBoundingClientRect(); if (Math.abs((q.top + q.bottom) / 2 - nc) > 3) errs.push(`строка «${line.textContent.trim().slice(0, 30)}» (2 строки имени): число не по центру (Δ ${((q.top + q.bottom) / 2 - nc).toFixed(1)} px)`) }); return }
      lines++; const sp = Math.max(...ys) - Math.min(...ys); maxSpread = Math.max(maxSpread, sp)
      if (sp > 1.01) errs.push(`строка «${line.textContent.trim().slice(0, 30)}»: базовые линии расходятся на ${sp.toFixed(2)} px`)
    })
    root.querySelectorAll('.bkr-ribbon-in').forEach(line => {
      if (!vis(line)) return
      const cells = [...line.querySelectorAll(':scope > .bkr-gold-sum, :scope > .bkr-who .bkr-nm')]; const ys = cells.map(baselineOf)
      lines++; const sp = Math.max(...ys) - Math.min(...ys); maxSpread = Math.max(maxSpread, sp)
      if (sp > 1.01) errs.push(`лента «${line.textContent.trim().slice(0, 30)}»: базовые линии расходятся на ${sp.toFixed(2)} px`)
    })
    // 2. имена: слова не рвутся, ≤2 строки, текст внутри рамки, значок по центру высоты
    let names = 0, minFs = 1e9
    root.querySelectorAll('.bkr-nm').forEach(nm => {
      if (!vis(nm)) return; names++
      const tn = [...nm.childNodes].find(n => n.nodeType === 3); if (!tn) return
      const rg = document.createRange(); rg.selectNodeContents(tn); const tr = rg.getBoundingClientRect()
      const nl = new Set([...rg.getClientRects()].map(x => Math.round(x.top / 3))).size
      const fs = parseFloat(getComputedStyle(nm).fontSize); minFs = Math.min(minFs, fs / u)
      const box = nm.parentElement.getBoundingClientRect(), tol = 1.5 + w / 1920
      const t = nm.textContent.trim()
      if (nl > 2) errs.push(`«${t}»: ${nl} строк`)
      let off = 0; for (const wd of tn.textContent.split(/(\s+)/)) { if (wd.trim()) { const r2 = document.createRange(); r2.setStart(tn, off); r2.setEnd(tn, off + wd.length); if (r2.getClientRects().length > 1) errs.push(`«${t}»: слово «${wd}» разорвано`) } off += wd.length }
      if (tr.right > box.right + tol || tr.left < box.left - tol) errs.push(`«${t}»: текст шире рамки (${tr.left.toFixed(0)}..${tr.right.toFixed(0)} / ${box.left.toFixed(0)}..${box.right.toFixed(0)})`)
      const nb = nm.getBoundingClientRect(); if (nb.bottom > box.bottom + tol || nb.top < box.top - tol) errs.push(`«${t}»: текст выше/ниже рамки по высоте`)
      if (fs / u < 14 && kind !== 'x') errs.push(`«${t}»: кегль ${(fs / u).toFixed(1)}u < 14u`)
      const who = nm.closest('.bkr-who'), mk = who && who.querySelector('.bkr-mark')
      if (mk) {
        const m = mk.getBoundingClientRect(); const mc = (m.top + m.bottom) / 2, tc = (tr.top + tr.bottom) / 2
        if (Math.abs(mc - tc) > 1.5 + w / 1920) errs.push(`«${t}»: значок не по центру текста по высоте (Δ ${(mc - tc).toFixed(1)} px)`)
        if (m.right > tr.left + 1 && m.left < tr.right && Math.abs(mc - tc) < m.height) errs.push(`«${t}»: значок заходит на текст`)
      }
    })
    // 3. безопасная область, сгиб, числа
    const SAFE = { x0: 250, x1: 1670, y0: 134, y1: 944 }, GUT = [930, 990]
    const HERO = '.bkr-kicker,.bkr-h1,.bkr-ribbon,.bkr-recap,.bkr-orn,.bkr-pod.is-lead,.bkr-rest-label,.bkr-pod'
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() ? 1 : 3 })
    let n, texts = 0, nums = 0
    while ((n = walker.nextNode())) {
      const el = n.parentElement; if (!vis(el)) continue
      const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); texts++
      const l = X(b.left), rr = X(b.right), t = Y(b.top), bt = Y(b.bottom)
      const inRecap = !!root.closest('.bkr-recap') || root.classList.contains('bkr-recap')
      const tolx = 1.5
      if (l < SAFE.x0 - tolx || rr > SAFE.x1 + tolx) errs.push(`«${n.nodeValue.trim().slice(0, 24)}»: за безопасной областью по x (${l.toFixed(0)}..${rr.toFixed(0)})`)
      if (bt > SAFE.y1 + 2 || b.bottom > h) errs.push(`«${n.nodeValue.trim().slice(0, 24)}»: ниже безопасной области (низ ${bt.toFixed(0)})`)
      if (t < SAFE.y0 - 6 && !inRecap) errs.push(`«${n.nodeValue.trim().slice(0, 24)}»: выше безопасной области (верх ${t.toFixed(0)})`)
      if (l < GUT[1] && rr > GUT[0] && !el.closest(HERO)) errs.push(`«${n.nodeValue.trim().slice(0, 24)}»: заходит на сгиб (${l.toFixed(0)}..${rr.toFixed(0)})`)
      if (el.closest('.bkr-score,.bkr-seal,.bkr-chip,.bkr-gold-sum,.bkr-pts-n,.bkr-place')) {
        nums++; const fv = getComputedStyle(el).fontVariantNumeric
        if (!/tabular-nums/.test(fv)) errs.push(`число «${n.nodeValue.trim()}» без tabular-nums`)
        const cell = el.closest('.bkr-score,.bkr-seal,.bkr-chip,.bkr-gold-sum,.bkr-place'); const cb = cell && cell.getBoundingClientRect()
        if (cb && b.right > cb.right + 1) errs.push(`число «${n.nodeValue.trim()}» вылезает из своей ячейки`)
        if (cb && el.closest('.bkr-score') && cb.right - b.right > 0.6 * (cb.height)) errs.push(`число «${n.nodeValue.trim()}»: слишком большой зазор до края`)
      }
    }
    // 4. строки списка не пересекаются и не вылезают за страницу
    const rows = [...root.querySelectorAll('.bkr-row')].filter(vis).map(r => r.getBoundingClientRect())
    for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) {
      const a = rows[i], c = rows[j]; const ww = Math.min(a.right, c.right) - Math.max(a.left, c.left), hh = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top)
      if (ww > 1 && hh > 1.5) errs.push('строки списка пересекаются')
    }
    const list = root.querySelector('.bkr-listbox'); if (list) { const lb = list.getBoundingClientRect(); [...root.querySelectorAll('.bkr-row')].forEach(r => { const q = r.getBoundingClientRect(); if (q.bottom > lb.bottom + 1.5) errs.push('строка списка ниже своей области') }) }
    // всё приложение в пределах окна по горизонтали (нет горизонтальной прокрутки)
    if (document.documentElement.scrollWidth > w + 1) errs.push(`горизонтальная прокрутка: ${document.documentElement.scrollWidth} > ${w}`)
    const podium = [...root.querySelectorAll('.bkr-pod,.bkr-ribbon,.bkr-mrow')].filter(vis)
    podium.forEach(p => { const q = p.getBoundingClientRect(); if (Y(q.bottom) > SAFE.y1 + 4) errs.push(`блок «${p.className}» ниже безопасной области (${Y(q.bottom).toFixed(0)})`) })
    return { errs, info: `строк ${lines} (макс. разброс baseline ${maxSpread.toFixed(2)} px), имён ${names}, мин. кегль имени ${names ? minFs.toFixed(1) : '-'}u, чисел ${nums}, текстов ${texts}` }
  }, { w: vp.w, h: vp.h, kind: sc.kind })
  return res
}
