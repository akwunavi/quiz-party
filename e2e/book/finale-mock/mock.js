// Макеты финала «Книги» (НЕ боевой код): вариант A «Гонка раундов» и B «Печати».
// Внедряется в настоящую сцену «Книги» (разворот, гирлянда, сугроб, шрифты). Данные — 4 команды × 6 раундов.
// Движок отдельно от оформления: ШАГИ (plan) не знают про картинки; «кожа» — CSS-переменные --k-* (для других тем меняются они).
(function (variant) {
  const TEAMS = [
    { n: 'Оливье навсегда', c: '#c0392b', r: [5, 8, 6, 6, 7, 9] },
    { n: 'Ёлочки', c: '#2f6b3f', r: [6, 5, 9, 4, 7, 5] },
    { n: 'Снежный барс', c: '#2c5d8f', r: [8, 7, 3, 8, 6, 3] },
    { n: 'Северные олени', c: '#8a6a24', r: [9, 4, 7, 5, 4, 3] },
  ]
  const ROUNDS = ['Разминка', 'Кино', 'Музыка', 'География', 'Свояк', 'Финальный']
  const NR = ROUNDS.length
  const cum = (t, k) => t.r.slice(0, k).reduce((a, b) => a + b, 0)
  const total = t => cum(t, NR)
  const wait = ms => new Promise(r => setTimeout(r, ms))
  const shot = n => { try { window.__shot && window.__shot(n) } catch (e) {} }

  const host = document.querySelector('.host-screen')
  host.style.visibility = 'hidden'   // реальный экран прячем (React не трогаем), макет рисуется поверх разворота
  const root = document.createElement('div')
  root.id = 'fm'
  root.style.cssText = 'position:absolute!important;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;z-index:50;pointer-events:none'
  const fit = () => { root.style.transform = `scale(${innerWidth / 1920})` }
  fit(); addEventListener('resize', fit)
  document.body.appendChild(root)
  const css = document.createElement('style')
  css.textContent = `
  #fm{--k-ink:#2a1f17;--k-red:#8f1d2c;--k-red2:#5e101b;--k-gold:#f2d58c;--k-gold2:#c9a14a;--k-paper:#f8eedb;--k-paper2:#e4d1a9;
      --k-display:'Cormorant Garamond','PT Serif',Georgia,serif;--k-name:'EB Garamond','PT Serif',Georgia,serif;--k-num:'PT Serif',Georgia,serif;font-family:var(--k-name);color:var(--k-ink)}
  #fm *{box-sizing:border-box}
  #fm .tag{position:absolute;left:0;width:1920px;text-align:center;font:600 26px var(--k-name);letter-spacing:.32em;color:#8f1d2c;text-transform:uppercase}
  #fm .vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(18,13,11,0) 20%,rgba(18,13,11,.78) 100%);opacity:0;transition:opacity 1.4s}
  #fm .vig.on{opacity:1}
  /* A: гонка */
  #fm .row{position:absolute;left:300px;width:1320px;height:128px;transition:transform 1.9s cubic-bezier(.45,.05,.25,1)}
  #fm .track{position:absolute;left:0;top:18px;right:150px;height:92px;border-radius:46px;background:linear-gradient(#e9d7ae,#d9c08a);box-shadow:inset 0 3px 8px rgba(80,50,15,.35),0 0 0 3px rgba(138,106,36,.55)}
  #fm .fill{position:absolute;left:0;top:18px;height:92px;border-radius:46px;width:0;transition:width 2.4s cubic-bezier(.35,.1,.2,1);
      background:linear-gradient(#a8283a,#6f1422 60%,#5e101b);box-shadow:0 0 0 3px #c9a14a,inset 0 3px 6px rgba(255,255,255,.25),0 6px 14px rgba(60,20,10,.45);overflow:hidden}
  #fm .fill::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 40%,rgba(255,240,200,.35) 50%,transparent 60%);transform:translateX(-120%)}
  #fm .fill.shine::after{animation:fmshine 1.8s ease-out}
  @keyframes fmshine{to{transform:translateX(120%)}}
  #fm .nm{position:absolute;left:34px;top:18px;height:92px;display:flex;align-items:center;gap:16px;font:600 44px var(--k-display);color:var(--k-gold);white-space:nowrap;text-shadow:0 2px 3px rgba(0,0,0,.5);z-index:2}
  #fm .rk{position:absolute;left:-70px;top:18px;width:56px;height:92px;display:flex;align-items:center;justify-content:center;font:700 48px var(--k-display);color:#8f1d2c;transition:opacity .6s}
  #fm .dot{width:26px;height:26px;border-radius:50%;box-shadow:0 0 0 3px #f8eedb,0 0 0 5px #8a6a24}
  #fm .sc{position:absolute;right:0;top:18px;width:136px;height:92px;display:flex;align-items:center;justify-content:center;font:700 56px var(--k-num);color:#5e101b;
      background:linear-gradient(#f8eedb,#e4d1a9);border-radius:46px;box-shadow:0 0 0 3px #c9a14a,0 5px 10px rgba(60,35,12,.35)}
  #fm .delta{position:absolute;top:30px;line-height:46px;font:700 40px var(--k-num);color:#2f6b3f;background:#fff7e0;border-radius:24px;padding:0 16px;box-shadow:0 0 0 3px #2f6b3f;opacity:0;transform:translateY(14px) scale(.7);z-index:3}
  #fm .delta.pop{animation:fmpop 2.4s ease-out}
  @keyframes fmpop{0%{opacity:0;transform:scale(.6)}20%{opacity:1;transform:scale(1.12)}75%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.96)}}
  #fm .row.win .fill{background:linear-gradient(#e6c05a,#b88a22 60%,#8a6a24);box-shadow:0 0 0 3px #fff2c4,0 0 40px 10px rgba(255,214,110,.75)}
  #fm .row.win .nm{color:#2a1f17;text-shadow:0 1px 0 rgba(255,255,255,.5)}
  #fm .row.dim{opacity:.7;filter:saturate(.55) brightness(.92)}
  #fm .pips{position:absolute;left:0;width:1920px;top:880px;display:flex;justify-content:center;gap:18px}
  #fm .pip{min-width:128px;height:50px;border-radius:25px;display:flex;align-items:center;justify-content:center;font:600 26px var(--k-name);color:#6b4e33;background:rgba(228,209,169,.7);box-shadow:0 0 0 2px rgba(138,106,36,.5);transition:all .5s}
  #fm .pip.cur{background:#8f1d2c;color:#f2d58c;box-shadow:0 0 0 3px #c9a14a,0 0 18px rgba(143,29,44,.6);transform:scale(1.12)}
  #fm .pip.done{background:#c9a14a;color:#2a1f17}
  #fm .rtitle{position:absolute;left:0;width:1920px;top:196px;text-align:center;font:600 74px var(--k-display);color:#1f2a44;transition:opacity .5s}
  #fm .q{font-family:var(--k-num)}
  /* таблица разбивки */
  #fm .tbl{position:absolute;left:330px;top:258px;width:1260px;border-collapse:collapse;opacity:0;transition:opacity 1s}
  #fm .tbl.on{opacity:1}
  #fm .tbl th{font:600 24px var(--k-name);letter-spacing:.14em;color:#6b4e33;padding:6px 10px;border-bottom:3px solid #c9a14a;text-align:center}
  #fm .tbl td{font:600 40px var(--k-num);padding:14px 10px;text-align:center;border-bottom:1px solid rgba(138,106,36,.55)}
  #fm .tbl td.n{text-align:left;font:600 44px var(--k-name);padding-left:18px}
  #fm .tbl td.t{font-size:52px;color:#8f1d2c;font-weight:700}
  #fm .tbl tr.w td{background:linear-gradient(90deg,rgba(242,213,140,.55),rgba(242,213,140,0))}
  #fm .tbl td.best{color:#2f6b3f;text-decoration:underline;text-decoration-color:#c9a14a;text-underline-offset:6px}
  /* B: печати */
  #fm .sc3{position:absolute;top:300px;height:500px;left:50%;width:150px;margin-left:-75px;border-radius:30px;transition:width 1.3s cubic-bezier(.4,0,.2,1),margin-left 1.3s cubic-bezier(.4,0,.2,1);
      background:linear-gradient(90deg,#c9ad78,#f1e1bd 20%,#f8eedb 50%,#f1e1bd 80%,#c9ad78);box-shadow:0 20px 40px rgba(40,20,5,.45),0 0 0 3px rgba(138,106,36,.7);overflow:hidden}
  #fm .sc3.open{width:1240px;margin-left:-620px}
  #fm .sc3::before,#fm .sc3::after{content:'';position:absolute;top:0;bottom:0;width:34px;background:linear-gradient(90deg,#8a6a24,#e6c78a 50%,#8a6a24);box-shadow:0 0 12px rgba(0,0,0,.4)}
  #fm .sc3::before{left:0}#fm .sc3::after{right:0}
  #fm .sc3.shake{animation:fmshake .12s linear infinite}
  @keyframes fmshake{0%{transform:translate(-3px,1px) rotate(-.4deg)}50%{transform:translate(3px,-1px) rotate(.4deg)}100%{transform:translate(-3px,1px) rotate(-.4deg)}}
  #fm .body{position:absolute;inset:0 56px;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .9s .5s;text-align:center}
  #fm .sc3.open .body{opacity:1}
  #fm .place{font:600 30px var(--k-name);letter-spacing:.34em;color:#8f1d2c}
  #fm .big{font:700 118px var(--k-display);line-height:1;margin:10px 0 6px;color:#2a1f17}
  #fm .pts{font:700 64px var(--k-num);color:#8f1d2c}
  #fm .chips{display:flex;gap:12px;margin-top:26px}
  #fm .chip{padding:6px 16px;border-radius:14px;background:rgba(228,209,169,.8);box-shadow:0 0 0 2px rgba(138,106,36,.55);font:600 27px var(--k-name);color:#6b4e33}
  #fm .chip b{font:700 34px var(--k-num);color:#2a1f17;margin-left:8px}
  #fm .chip.best{background:#f2d58c;box-shadow:0 0 0 3px #c9a14a}
  #fm .seal{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;z-index:5;transition:opacity .2s}
  #fm .half{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d8404f,#9a1624 55%,#5e101b);box-shadow:0 8px 14px rgba(0,0,0,.5),inset 0 0 0 6px rgba(94,16,27,.6)}
  #fm .half.l{clip-path:polygon(0 0,52% 0,44% 30%,56% 55%,46% 100%,0 100%)}
  #fm .half.r{clip-path:polygon(52% 0,100% 0,100% 100%,46% 100%,56% 55%,44% 30%)}
  #fm .half span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 72px var(--k-display);color:#f2d58c;text-shadow:0 2px 2px rgba(0,0,0,.6)}
  #fm .seal.crack .half.l{transition:transform .9s cubic-bezier(.2,.7,.3,1),opacity .9s;transform:translate(-150px,40px) rotate(-38deg);opacity:0}
  #fm .seal.crack .half.r{transition:transform .9s cubic-bezier(.2,.7,.3,1),opacity .9s;transform:translate(150px,50px) rotate(34deg);opacity:0}
  #fm .seal.beat{animation:fmbeat .9s ease-in-out infinite}
  @keyframes fmbeat{0%,100%{transform:scale(1)}30%{transform:scale(1.14)}}
  #fm .rays{position:absolute;left:50%;top:550px;width:2400px;height:2400px;margin:-1200px 0 0 -1200px;opacity:0;transition:opacity .8s;
      background:repeating-conic-gradient(from 0deg,rgba(255,226,140,.55) 0 6deg,rgba(255,226,140,0) 6deg 18deg);-webkit-mask:radial-gradient(circle,#000 0,transparent 62%);mask:radial-gradient(circle,#000 0,transparent 62%)}
  #fm .rays.on{opacity:1;animation:fmspin 14s linear infinite}
  @keyframes fmspin{to{transform:rotate(360deg)}}
  #fm .spark{position:absolute;width:12px;height:12px;border-radius:50%;background:#ffe9a8;box-shadow:0 0 14px 6px rgba(255,214,110,.9);opacity:0}
  #fm .pod{position:absolute;top:262px;display:flex;flex-direction:column;align-items:center;width:380px;transition:opacity .8s,transform .8s;opacity:0;transform:translateY(30px)}
  #fm .pod.on{opacity:1;transform:none}
  #fm .pod .pl{font:600 26px var(--k-name);letter-spacing:.3em;color:#8f1d2c}
  #fm .pod .pn{font:700 54px var(--k-display);line-height:1.05;margin:6px 0;text-align:center}
  #fm .pod .ps{font:700 48px var(--k-num);color:#8f1d2c}
  `
  document.head.appendChild(css)
  const el = (cls, html, parent = root, tag = 'div') => { const e = document.createElement(tag); e.className = cls; if (html != null) e.innerHTML = html; parent.appendChild(e); return e }

  // ── общий кусок: таблица разбивки ──
  function breakdown(order, highlight) {
    const t = el('tbl', null, root, 'table')
    t.innerHTML = `<thead><tr><th style="text-align:left;padding-left:18px;width:420px">КОМАНДА</th>${ROUNDS.map((_, i) => `<th>Р${i + 1}</th>`).join('')}<th>ИТОГО</th></tr></thead><tbody>${
      order.map((tm, i) => { const best = Math.max(...tm.r); return `<tr class="${i === 0 && highlight ? 'w' : ''}"><td class="n"><span class="dot" style="display:inline-block;background:${tm.c};vertical-align:middle;margin-right:14px"></span>${tm.n}</td>${tm.r.map(v => `<td class="${v === best ? 'best' : ''}">${v}</td>`).join('')}<td class="t">${total(tm)}</td></tr>` }).join('')}</tbody>`
    return t
  }

  async function runA() {
    const tag = el('tag', 'ИТОГИ ИГРЫ', root); tag.style.top = '150px'
    const rt = el('rtitle', '', root)
    const MAXV = 44, W = 1320 - 150
    const rows = TEAMS.map((tm) => {
      const row = el('row', `<div class="rk">·</div><div class="track"></div><div class="fill"></div><div class="nm"><span class="dot" style="background:${tm.c}"></span>${tm.n}</div><div class="sc">0</div><div class="delta"></div>`)
      row.style.transform = `translateY(${290 + TEAMS.indexOf(tm) * 148}px)`
      return { tm, row, fill: row.querySelector('.fill'), sc: row.querySelector('.sc'), delta: row.querySelector('.delta') }
    })
    const pips = el('pips', ROUNDS.map((_, i) => `<div class="pip">Р${i + 1}</div>`).join(''))
    const pipEls = [...pips.children]
    const order = k => [...rows].sort((a, b) => cum(b.tm, k) - cum(a.tm, k) || TEAMS.indexOf(a.tm) - TEAMS.indexOf(b.tm))
    const setRk = (x, i) => { const r = x.row.querySelector('.rk'); r.textContent = i + 1 }
    const place = (k, animate = true) => order(k).forEach((x, i) => { setRk(x, i); x.row.style.transition = animate ? '' : 'none'; x.row.style.transform = `translateY(${290 + i * 148}px)` })
    const grow = (x, k) => {
      const v = cum(x.tm, k)
      const wpx = 470 + (v / MAXV) * (W - 470)
      x.fill.style.width = wpx + 'px'
      x.delta.style.left = (wpx - 150) + 'px'; x.delta.style.right = 'auto'
      x.fill.classList.remove('shine'); void x.fill.offsetWidth; x.fill.classList.add('shine')
      const from = +x.sc.textContent || 0, t0 = performance.now()
      const tick = () => { const p = Math.min(1, (performance.now() - t0) / 2200); x.sc.textContent = Math.round(from + (v - from) * p); if (p < 1) requestAnimationFrame(tick) }
      tick()
    }
    await wait(1200)
    // раунды 1–5: прирост всплывает, полосы растут, строки меняются местами
    for (let k = 1; k <= NR - 1; k++) {
      rt.textContent = `Раунд ${k} · ${ROUNDS[k - 1]}`
      pipEls.forEach((p, i) => { p.className = 'pip' + (i < k - 1 ? ' done' : i === k - 1 ? ' cur' : '') })
      rows.forEach(x => { x.delta.textContent = '+' + x.tm.r[k - 1]; x.delta.className = 'delta'; void x.delta.offsetWidth; x.delta.classList.add('pop') })
      await wait(900)
      rows.forEach(x => grow(x, k))
      await wait(3000)
      place(k)
      if (k === 2) shot('A-race-r2')
      await wait(2600)
    }
    // ТАЙНА: перед последним раундом — затемнение, очки команд прячутся
    rt.textContent = `Раунд ${NR} · ${ROUNDS[NR - 1]}`
    pipEls.forEach((p, i) => { p.className = 'pip' + (i < NR - 1 ? ' done' : ' cur') })
    const vig = el('vig', null, root); vig.style.zIndex = '1'
    rows.forEach(x => { x.row.style.zIndex = '2' })
    await wait(300); vig.classList.add('on')
    rows.forEach(x => { x.sc.textContent = '?'; x.sc.style.color = '#8f1d2c' })
    shot('A-secret')
    await wait(4500)
    // раскрытие с последнего места к первому: полоса растёт, место фиксируется
    const fin = [...rows].sort((a, b) => total(a.tm) - total(b.tm))   // с конца
    const pre = order(NR - 1)                                          // порядок до последнего раунда
    rows.forEach(x => { x.row.querySelector('.rk').textContent = '·' })
    // слоты: раскрытые встают на итоговое место, нераскрытые занимают оставшиеся сверху вниз — строки не налезают друг на друга
    const layout = n => {
      const taken = new Map(); fin.slice(0, n).forEach((x, j) => taken.set(x, fin.length - 1 - j))
      const free = [...Array(fin.length).keys()].filter(sl => ![...taken.values()].includes(sl))
      pre.filter(x => !taken.has(x)).forEach((x, j) => taken.set(x, free[j]))
      taken.forEach((sl, x) => { x.row.style.transform = `translateY(${290 + sl * 148}px)` })
      return taken
    }
    for (let i = 0; i < fin.length; i++) {
      const x = fin[i], isWinner = i === fin.length - 1
      if (isWinner) { await wait(3200); shot('A-before-winner') }
      x.delta.textContent = '+' + x.tm.r[NR - 1]; x.delta.className = 'delta'; void x.delta.offsetWidth; x.delta.classList.add('pop')
      grow(x, NR)
      await wait(isWinner ? 3600 : 2800)
      const slots = layout(i + 1)
      x.row.querySelector('.rk').textContent = slots.get(x) + 1
      await wait(isWinner ? 1600 : 2200)
    }
    const winRow = [...rows].sort((a, b) => total(b.tm) - total(a.tm))[0]
    winRow.row.classList.add('win'); rows.forEach(x => { if (x !== winRow) x.row.classList.add('dim') })
    vig.style.transition = 'opacity 1.6s'; vig.classList.remove('on')
    confetti(winRow.row)
    shot('A-winner')
    await wait(5500)
    // разбивка по раундам: полосы уходят, на их месте таблица
    rows.forEach(x => { x.row.style.transition = 'opacity .8s'; x.row.style.opacity = '0' }); pips.style.opacity = '0'; rt.style.opacity = '0'
    await wait(900)
    const order2 = [...TEAMS].sort((a, b) => total(b) - total(a))
    const tbl = breakdown(order2, true); void tbl.offsetWidth; tbl.classList.add('on')
    tag.textContent = 'РАЗБИВКА ПО РАУНДАМ'
    await wait(1300); shot('A-table')
    await wait(5000)
    window.__done && window.__done()
  }

  function confetti(near) {
    for (let i = 0; i < 46; i++) {
      const s = el('spark', null, root)
      const x0 = 300 + Math.random() * 1320, y0 = 270 + Math.random() * 120
      s.style.left = x0 + 'px'; s.style.top = y0 + 'px'
      s.animate([{ opacity: 0, transform: 'translateY(0) scale(.4)' }, { opacity: 1, transform: 'translateY(40px) scale(1)', offset: .2 }, { opacity: 0, transform: `translate(${(Math.random() - .5) * 140}px,${300 + Math.random() * 420}px) scale(.6)` }],
        { duration: 2600 + Math.random() * 1600, delay: Math.random() * 1200, easing: 'ease-out', fill: 'both' })
    }
  }

  async function runB() {
    const tag = el('tag', 'НАГРАЖДЕНИЕ', root); tag.style.top = '150px'
    const rays = el('rays', null, root)
    const ranked = [...TEAMS].sort((a, b) => total(b) - total(a))
    const places = [{ p: 3, tm: ranked[2] }, { p: 2, tm: ranked[1] }, { p: 1, tm: ranked[0] }]
    const podX = { 1: 770, 2: 330, 3: 1210 }
    const pods = {}
    await wait(1200)
    for (const { p, tm } of places) {
      const best = Math.max(...tm.r)
      const sc = el('sc3', `<div class="body"><div class="place">${p} МЕСТО</div><div class="big">${tm.n}</div><div class="pts">${total(tm)}</div>
        <div class="chips">${tm.r.map((v, i) => `<div class="chip${v === best ? ' best' : ''}">Р${i + 1}<b>${v}</b></div>`).join('')}</div></div>`)
      const seal = el('seal', `<div class="half l"><span>${p}</span></div><div class="half r"><span>${p}</span></div>`)
      const winner = p === 1
      if (winner) {
        // самая длинная пауза — тайна: затемнение, дрожь свитка, сердце печати
        const vig = el('vig', null, root); vig.style.zIndex = '1'; sc.style.zIndex = '2'; seal.style.zIndex = '6'
        await wait(400); vig.classList.add('on'); seal.classList.add('beat')
        await wait(2200); sc.classList.add('shake'); shot('B-secret')
        await wait(3200)
        sc.classList.remove('shake'); seal.classList.remove('beat')
        rays.classList.add('on'); vig.classList.remove('on')
      } else {
        await wait(2600)
      }
      seal.classList.add('crack'); await wait(500); sc.classList.add('open')
      if (winner) confetti()
      await wait(1900); shot(winner ? 'B-winner' : 'B-place' + p)
      await wait(winner ? 4600 : 2300)
      // свиток сворачивается в «пьедестал»
      sc.style.transition = 'opacity .8s,transform .8s'; sc.style.opacity = '0'; sc.style.transform = 'translateY(40px) scale(.9)'
      seal.remove()
      const pod = el('pod', `<div class="pl">${p} МЕСТО</div><div class="pn">${tm.n}</div><div class="ps">${total(tm)}</div>`)
      pod.style.left = podX[p] + 'px'; pods[p] = pod
      await wait(700); sc.remove()
      void pod.offsetWidth; pod.classList.add('on')
      await wait(winner ? 500 : 700)
    }
    await wait(1200)
    // разбивка: пьедестал уезжает вверх, под ним таблица с четвёртой командой
    rays.classList.remove('on')
    Object.values(pods).forEach(p => { p.style.transition = 'opacity .8s'; p.style.opacity = '0' })
    await wait(900)
    tag.textContent = 'РАЗБИВКА ПО РАУНДАМ'
    const tbl = breakdown(ranked, true); void tbl.offsetWidth; tbl.classList.add('on')
    await wait(1300); shot('B-table')
    await wait(5000)
    window.__done && window.__done()
  }
  return variant === 'A' ? runA() : runB()
})
