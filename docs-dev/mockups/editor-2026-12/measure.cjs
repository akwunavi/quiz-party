// node measure.cjs [id ...]  — честный замер ВНУТРИ галереи (dist/index.html) в окне телефона 390 px
// режимы: «как на экране» (view) и «вся страница» (full); на каждый экран: боковые скроллы (document и внутри),
// выходы за границы макета, обрезанный текст (ellipsis / clamp / overflow), кегль < 13 px, тач-цели < 40 px,
// разброс размеров однотипных элементов, всплывающие окна (⋯ и «?») внутри границ. Плюс замер десктопа 1440.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs')
const URL = 'file://' + path.join(__dirname, 'dist/index.html')
const ids = process.argv.slice(2)

const IN_PAGE = async ({ phone }) => {
  const fr = document.querySelector('#stage .frame'); const F = fr.getBoundingClientRect(); const k = F.width / fr.offsetWidth
  const out = { docX: document.documentElement.scrollWidth - innerWidth, bodyX: document.body.scrollWidth - innerWidth, innerScroll: [], outside: [], clipped: [], ellipsis: [], small: [], tap: [], spread: {}, pops: [], popTap: [], popSmall: [], tbWrap: [], rowAlign: [] }
  const desc = (e) => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '')) + ((e.textContent || '').trim().slice(0, 18) ? ` «${(e.textContent || '').trim().slice(0, 18)}»` : '')
  const closed = (e) => { let d = e.parentElement && e.parentElement.closest('details:not([open])'); while (d) { const sm = e.closest('summary'); if (!(sm && sm.parentElement === d)) return true; d = d.parentElement && d.parentElement.closest('details:not([open])') } return false }
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !closed(e) }
  if (phone && fr.scrollWidth > fr.clientWidth + 1) out.innerScroll.push('FRAME ' + fr.scrollWidth + '>' + fr.clientWidth)
  const all = [...fr.querySelectorAll('*')].filter(e => !e.closest('svg') && vis(e) && !e.closest('[hidden]'))
  for (const e of all) {
    const cs = getComputedStyle(e); const r = e.getBoundingClientRect()
    if (['auto', 'scroll'].includes(cs.overflowX) && e.scrollWidth > e.clientWidth + 1 && e !== fr) out.innerScroll.push(desc(e))
    if (r.right > F.right + 1 || r.left < F.left - 1) out.outside.push(desc(e) + ` ${Math.round((r.right - F.right) / k)}`)
    const hasText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())
    if (cs.textOverflow === 'ellipsis' && hasText && phone) out.ellipsis.push(desc(e) + (e.scrollWidth > e.clientWidth + 1 ? ' [режет]' : ' [не режет]'))
    const lc = cs.webkitLineClamp
    if (lc && lc !== 'none' && e.scrollHeight > e.clientHeight + 1) out.clipped.push('clamp ' + desc(e))
    if (['hidden', 'clip'].includes(cs.overflowX) && hasText && e.scrollWidth > e.clientWidth + 1 && !e.matches('.fchip.up') && e !== fr) out.clipped.push('x ' + desc(e))
    if (['hidden', 'clip'].includes(cs.overflowY) && hasText && e.scrollHeight > e.clientHeight + 1 && !e.matches('.fchip.up') && e !== fr && !e.matches('textarea')) out.clipped.push('y ' + desc(e))
    if ((e.matches('input[type=text],input:not([type])')) && e.scrollWidth > e.clientWidth + 1) out.clipped.push('input ' + desc(e) + ' ' + e.value.slice(0, 20))
    if (e.matches('textarea') && e.scrollHeight > e.clientHeight + 1) out.clipped.push('textarea ' + desc(e))
    if (phone && hasText && !e.matches('option')) { const fs = parseFloat(cs.fontSize); if (fs < 13 - 0.01) out.small.push(fs + 'px ' + desc(e)) }
    if (phone && e.matches('button,summary,select,textarea,input:not([type=checkbox]):not([type=radio]),label.chk,.bank-item,.row,.sm-item')) {
      if (r.width < 39.5 / 1 * k || r.height < 39.5 * k) out.tap.push(`${Math.round(r.width / k)}x${Math.round(r.height / k)} ` + desc(e))
    }
  }
  const spread = (name, els) => { els = els.filter(vis); if (els.length < 2) return; const h = els.map(e => Math.round(e.getBoundingClientRect().height / k * 10) / 10); out.spread[name] = [Math.min(...h), Math.max(...h), els.length] }
  spread('трек-карточка (1 строка)', [...fr.querySelectorAll('.trow:not(.r)')].filter(t => { const a = t.querySelector('textarea.ans'); const c = t.querySelector('.fchip'); return (!a || a.offsetHeight <= 42 * k) && (!c || c.offsetHeight <= 42 * k) }))
  spread('поля сетки пакета', [...fr.querySelectorAll('.sgrid select, .sgrid input[type=text], .sgrid .fchip')])
  spread('кнопки .ib', [...fr.querySelectorAll('.ib:not(.xs):not(.sm)')])
  spread('строки раундов', [...fr.querySelectorAll('.rgrid > .row')])
  spread('кнопки тулбара', [...fr.querySelectorAll('.tbar .tb')])
  spread('↑↓ строк', [...fr.querySelectorAll('.ud .ib, .rowacts .ib')])
  spread('плитки-буквы', [...fr.querySelectorAll('button.tile')])
  // подпись кнопки тулбара: одна строка, не режется, значок и текст на одной линии, кнопки одной ширины
  if (phone) {
    const tbs = [...fr.querySelectorAll('.tbar.m .tb:not(.more)')].filter(vis)
    for (const t of tbs) { const sp = t.querySelector('span'); const ic = t.querySelector('svg'); if (!sp) continue
      const lh = parseFloat(getComputedStyle(sp).lineHeight) || parseFloat(getComputedStyle(sp).fontSize) * 1.2; const sr = sp.getBoundingClientRect()
      if (sp.scrollWidth > sp.clientWidth + 0.5 || t.scrollWidth > t.clientWidth + 0.5) out.tbWrap.push('режется «' + sp.textContent + '»')
      if (sr.height / k > lh * 1.25) out.tbWrap.push('перенос «' + sp.textContent + '» h=' + Math.round(sr.height / k))
      if (ic) { const ir = ic.getBoundingClientRect(); if (Math.abs((ir.top + ir.bottom) / 2 - (sr.top + sr.bottom) / 2) > 1.5 * k) out.tbWrap.push('значок/текст не на одной линии «' + sp.textContent + '»'); if (ir.right > sr.left + 1) out.tbWrap.push('значок не слева «' + sp.textContent + '»') } }
    if (tbs.length > 1) { const w = tbs.map(t => Math.round(t.getBoundingClientRect().width / k)); if (Math.max(...w) - Math.min(...w) > 1) out.tbWrap.push('ширины кнопок ' + w.join('/')) }
    const chips = [...fr.querySelectorAll('.trow:not(.r) > .menu > summary.fchip, .trow:not(.r) > .fchip')].filter(vis).map(e => e.getBoundingClientRect())
    if (chips.length > 1) { const w = chips.map(r => Math.round(r.width / k)), h = chips.map(r => Math.round(r.height / k)); if (Math.max(...w) - Math.min(...w) > 1 || Math.max(...h) - Math.min(...h) > 1) out.rowAlign.push('чипы файлов дорожек: ширины ' + [...new Set(w)].join('/') + ' высоты ' + [...new Set(h)].join('/')) }
    // однотипные элементы в одной визуальной строке: top и bottom совпадают ±1 px
    for (const sel of ['.tbar.m .tb', '.ms', '.ma .ib', '.ud .ib', '.tops .ib', '.rowacts .ib', '.sgrid .fld > select', '.sgrid .fld > input', '.sgrid .fld > .menu', 'button.tile', '.seg button', '.mopt', '.mgrid .mp']) {
      const els = [...fr.querySelectorAll(sel)].filter(vis).map(e => ({ e, r: e.getBoundingClientRect() }))
      for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) { const a = els[i].r, c = els[j].r
        const ov = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (ov < Math.min(a.height, c.height) * 0.5) continue
        if (els[i].e.parentElement !== els[j].e.parentElement && !els[i].e.closest('.mgrid') ) continue
        if (Math.abs(a.top - c.top) > 1.01 * k || Math.abs(a.bottom - c.bottom) > 1.01 * k) out.rowAlign.push(`${sel}: ${Math.round(a.top / k)}-${Math.round(a.bottom / k)} vs ${Math.round(c.top / k)}-${Math.round(c.bottom / k)}`) } }
  }
  // всплывающие окна
  const dets = [...fr.querySelectorAll('details.menu, details.help')].filter(vis)
  for (const d of dets) {
    d.open = true; await new Promise(r => setTimeout(r, 8))
    const pop = d.querySelector('.pop, .menu-pop'); if (pop) {
      const r = pop.getBoundingClientRect()
      if (r.right > F.right + 1 || r.left < F.left - 1) out.pops.push(desc(d.querySelector('summary')) + ' ' + Math.round((r.right - F.right) / k))
      if (phone) {
        pop.querySelectorAll('.mi').forEach(m => { if (m.getBoundingClientRect().height < 39.5 * k) out.popTap.push('mi ' + Math.round(m.getBoundingClientRect().height / k)) })
        pop.querySelectorAll('*').forEach(e => { if ([...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12.99) out.popSmall.push(getComputedStyle(e).fontSize + ' ' + desc(e)) })
      }
    }
    d.open = false
  }
  for (const key of Object.keys(out)) if (Array.isArray(out[key])) out[key] = [...new Set(out[key])]
  return out
}

;(async () => {
  const b = await chromium.launch(); const res = {}
  const merge = (acc, r, tag) => { for (const key of Object.keys(r)) { if (Array.isArray(r[key])) acc[key] = [...(acc[key] || []), ...r[key].map(x => (tag ? `[${tag}] ` : '') + x)]; else if (key === 'spread') acc.spread = { ...(acc.spread || {}), ...(tag ? {} : r.spread) }; else acc[key] = Math.max(acc[key] || 0, r[key]) } }
  const run = async (vw, vh, mode, id, tag) => {
    const p = await b.newPage({ viewport: { width: vw, height: vh } })
    p.on('pageerror', e => console.log('PAGEERR', id, e.message))
    await p.goto(URL + '#' + id); await p.waitForTimeout(350)
    if (vw < 900 && tag === 'full') { await p.click('#phtg button[data-m=full]'); await p.waitForTimeout(150) }
    const acc = {}; merge(acc, await p.evaluate(IN_PAGE, { phone: vw < 900 }), '')
    acc.frameW = await p.evaluate(() => document.querySelector('#stage .frame').offsetWidth)
    // все состояния демо-переключателей (vsw) и селектов (vsel): по одному, остальные по умолчанию
    const states = await p.evaluate(() => [...document.querySelectorAll('#stage [data-vsw]')].flatMap(bx => [...bx.querySelectorAll('button')].map(x => ({ kind: 'sw', name: bx.dataset.vsw, v: x.dataset.v }))).concat([...document.querySelectorAll('#stage select[data-vsel]')].flatMap(sl => [...sl.options].map(o => ({ kind: 'sel', name: sl.dataset.vsel, v: o.value })))))
    acc.states = states.length
    for (const st of states) {
      await p.evaluate((st) => { if (st.kind === 'sw') document.querySelector(`#stage [data-vsw="${st.name}"] button[data-v="${st.v}"]`).click(); else { const sl = document.querySelector(`#stage select[data-vsel="${st.name}"]`); sl.value = st.v; sl.dispatchEvent(new Event('change')) } }, st)
      merge(acc, await p.evaluate(IN_PAGE, { phone: vw < 900 }), `${st.name}=${st.v}`)
    }
    // блок «Настройки» свёрнут по умолчанию — замеряем и в раскрытом виде (в том числе во всех состояниях переключателей)
    const hasSet = await p.evaluate(() => { const d = document.querySelector('#stage details.setbox'); if (d) d.open = true; return !!d })
    if (hasSet) { acc.setbox = 1; merge(acc, await p.evaluate(IN_PAGE, { phone: vw < 900 }), 'настройки раскрыты')
      for (const st of states) {
        await p.evaluate((st) => { if (st.kind === 'sw') document.querySelector(`#stage [data-vsw="${st.name}"] button[data-v="${st.v}"]`).click(); else { const sl = document.querySelector(`#stage select[data-vsel="${st.name}"]`); sl.value = st.v; sl.dispatchEvent(new Event('change')) } }, st)
        merge(acc, await p.evaluate(IN_PAGE, { phone: vw < 900 }), `настройки раскрыты, ${st.name}=${st.v}`)
      } }
    await p.close(); return acc
  }
  const meta = await (async () => { const p = await b.newPage(); await p.goto(URL); const m = await p.evaluate(() => META.map(x => x.id)); await p.close(); return m })()
  const list = ids.length ? ids : meta
  for (const id of list) {
    res[id] = { view: await run(+process.env.VW || 390, 844, '360', id, 'view'), full: await run(+process.env.VW || 390, 844, '360', id, 'full'), desk: await run(1500, 900, '1440', id, 'desk') }
  }
  await b.close()
  fs.writeFileSync(path.join(__dirname, 'dist/measure.json'), JSON.stringify(res, null, 1))
  let bad = 0
  for (const id of list) for (const m of ['view', 'full', 'desk']) {
    const r = res[id][m]; const f = []
    if (r.docX > 0) f.push('document-X ' + r.docX); if (r.bodyX > 0) f.push('body-X ' + r.bodyX)
    ;['innerScroll', 'outside', 'clipped', 'ellipsis', 'small', 'tap', 'pops', 'popTap', 'popSmall', 'tbWrap', 'rowAlign'].forEach(key => { const v = (r[key] || []).filter(x => key !== 'ellipsis' || /режет/.test(x) && !/не режет/.test(x) || true); if (v.length) f.push(`${key}(${v.length}): ${v.slice(0, 4).join(' | ')}`) })
    if (f.length) { bad++; console.log(`✗ ${id} [${m}]\n   ` + f.join('\n   ')) }
  }
  console.log(bad ? `проблемных замеров: ${bad}` : 'ВСЁ ЧИСТО')
})()
