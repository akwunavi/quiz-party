// Сборка макетов: node build.mjs  →  dist/index.html (галерея, всё внутри) и dist/screens/<id>-<ширина>.html (для скриншотов)
// Исходники: mockup.css, lib.mjs, shell.mjs, screens/*.mjs. Приложение (src/) не затрагивается.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { symbols } from './lib.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const FILES = ['s1-pack', 's2-rounds', 's3-melody', 's4-rounds-b', 's5-question', 's6-misc']
const screens = []
for (const f of FILES) {
  try { screens.push(...(await import(`./screens/${f}.mjs`)).default) } catch (e) { if (e.code === 'ERR_MODULE_NOT_FOUND' && String(e.message).includes(f)) continue; throw e }
}
const css = readFileSync(join(here, 'mockup.css'), 'utf8')
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Orbitron:wght@500;700&family=Rajdhani:wght@600;700&family=Share+Tech+Mono&display=swap">'

// скрипт поведения макета: аккордеон-«рельса», переключатели состояний, закрытие меню по клику снаружи
const MOCK_JS = `
(function(){
  function show(fr, name, v){ fr.querySelectorAll('[data-vg="'+name+'"]').forEach(function(p){ p.hidden = (p.getAttribute('data-vp')||'').split(' ').indexOf(v) < 0; }); }
  function sw(fr){
    fr.querySelectorAll('[data-vsw]').forEach(function(box){
      var name = box.getAttribute('data-vsw');
      function apply(v){
        box.querySelectorAll('button').forEach(function(b){ var on=b.getAttribute('data-v')===v; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); });
        show(fr, name, v);
      }
      box.querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){ apply(b.getAttribute('data-v')); }); });
      var first = box.querySelector('button.on') || box.querySelector('button'); apply(first.getAttribute('data-v'));
    });
    fr.querySelectorAll('select[data-vsel]').forEach(function(s){
      var name = s.getAttribute('data-vsel');
      s.addEventListener('change', function(){ show(fr, name, s.value); });
      show(fr, name, s.value);
    });
  }
  /* всплывающее окно не должно вылезать за границы макета: сдвигаем его внутрь (по горизонтали) */
  function clamp(fr, d){
    var pop = d.querySelector('.pop, .menu-pop'); if(!pop) return;
    pop.style.transform = '';
    var f = fr.getBoundingClientRect(), r = pop.getBoundingClientRect(); if(!r.width) return;
    var k = f.width / fr.offsetWidth || 1, m = 6 * k, dx = 0;
    if (r.right > f.right - m) dx = -(r.right - (f.right - m));
    if (r.left + dx < f.left + m) dx = (f.left + m) - r.left;
    if (dx) pop.style.transform = 'translateX(' + (dx / k) + 'px)';
  }
  /* тулбар: «Настройки» раскрывает блок настроек, «Вопросы» сворачивает; «Просмотр» и экраны пакета — переходы между макетами */
  function syncTb(fr){
    var sb = fr.querySelector('details.setbox'); if(!sb) return;
    fr.querySelectorAll('.tb[data-act="settings"]').forEach(function(b){ b.classList.toggle('on', sb.open); });
    fr.querySelectorAll('.tb[data-act="list"]').forEach(function(b){ b.classList.toggle('on', !sb.open); });
  }
  window.mockInit = function(fr){
    sw(fr); syncTb(fr);
    if(!fr.__m){ fr.__m = 1;
      fr.addEventListener('click', function(e){
        fr.querySelectorAll('details.menu[open], details.help[open]').forEach(function(d){ if(!d.contains(e.target)) d.open = false; });
      });
      fr.addEventListener('click', function(e){
        var swb = e.target.closest('.swb'); if(swb){ var on = !swb.classList.contains('on'); swb.classList.toggle('on', on); swb.setAttribute('aria-checked', on); }
        var seg = e.target.closest('.seg:not(.vsw) button'); if(seg){ seg.parentNode.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b===seg); }); }
      });
      /* тултип не должен уходить за край макета: у краёв переключаем сторону */
      fr.addEventListener('mouseover', function(e){ var t = e.target.closest && e.target.closest('[data-tip]'); if(!t) return;
        t.classList.remove('tip-r','tip-l'); var f = fr.getBoundingClientRect(), r = t.getBoundingClientRect(), k = f.width / fr.offsetWidth || 1, half = 135 * k;
        if (r.left + r.width / 2 + half > f.right) t.classList.add('tip-r'); else if (r.left + r.width / 2 - half < f.left) t.classList.add('tip-l'); });
      fr.addEventListener('click', function(e){
        var b = e.target.closest('.tb, [data-go]'); if(!b) return; var sb = fr.querySelector('details.setbox');
        if (b.dataset.go && window.GOTO) { window.GOTO(b.dataset.go); return; }
        if (b.dataset.act === 'settings' && sb) { sb.open = true; syncTb(fr); sb.scrollIntoView({ block: 'nearest' }); }
        if (b.dataset.act === 'list' && sb) { sb.open = false; syncTb(fr); }
      });
      fr.addEventListener('click', function(e){ var g = e.target.closest('.goslides'); if(g && window.GOTO) window.GOTO('slides'); var t = e.target.closest('.gotools'); if(t && window.GOTO) window.GOTO('tools'); });
      fr.addEventListener('toggle', function(e){ var d = e.target; if(d.matches && d.matches('details.setbox')) syncTb(fr); if(d.open && d.matches && d.matches('details.menu, details.help')) clamp(fr, d); }, true);
    }
  };
})();`

const pageHtml = (s, mode) => {
  const w = mode === '1440' ? 1440 : 360
  const cls = mode === '360v' ? 'frame view' : mode === '360' ? 'frame full' : 'frame full'
  const style = mode === '360v' ? `width:360px;height:760px;overflow-y:auto;overflow-x:hidden` : `width:${w}px`
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${s.title}</title>${FONTS}<style>html,body{margin:0;background:#000}${css}</style></head><body>${symbols()}<div class="${cls}" style="${style}">${s.body()}</div><script>${MOCK_JS}mockInit(document.querySelector('.frame'))</script></body></html>`
}

mkdirSync(join(here, 'dist/screens'), { recursive: true })
for (const s of screens) for (const m of ['1440', '360', '360v']) writeFileSync(join(here, `dist/screens/${s.id}-${m}.html`), pageHtml(s, m))

// ── галерея ──
const groups = [...new Set(screens.map(s => s.group))]
const tpl = screens.map(s => `<template id="t-${s.id}">${s.body()}</template>`).join('\n')
const meta = screens.map(s => ({ id: s.id, group: s.group, title: s.title, sub: s.sub, changes: s.changes, map: s.map }))
const GAL_CSS = `
:root{--g-bg:#070b12;--g-panel:#0d1420;--g-card:#101a2c;--g-line:#1e2b45;--g-fg:#d4e3ff;--g-mut:#7d90b0;--g-neon:#00e5ff;--g-amber:#ffb020}
*{box-sizing:border-box}
body{margin:0;background:var(--g-bg);color:var(--g-fg);font:14px/1.45 'Inter',system-ui,sans-serif}
.app{display:grid;grid-template-columns:268px minmax(0,1fr);min-height:100vh}
.nav{position:sticky;top:0;height:100vh;overflow:auto;border-right:1px solid var(--g-line);background:var(--g-panel);padding:16px 12px 24px}
.nav h1{font:700 22px 'Rajdhani',sans-serif;letter-spacing:.04em;margin:0 4px 2px;color:var(--g-neon)}
.nav .sub{font-size:12px;color:var(--g-mut);margin:0 4px 14px}
.nav h2{font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--g-mut);margin:16px 6px 4px;font-weight:700}
.nav button{display:flex;flex-direction:column;width:100%;text-align:left;gap:0;align-items:flex-start;background:none;border:0;color:var(--g-fg);padding:7px 8px;border-radius:7px;cursor:pointer;font:inherit;font-size:13px;min-height:34px}
.nav button:hover{background:var(--g-card)}
.nav button.on{background:color-mix(in srgb,var(--g-neon) 14%,transparent);color:var(--g-neon)}
.nav button small{color:var(--g-mut);font-size:11px;line-height:1.3}
main{min-width:0;padding:0 0 60px}
.top{position:sticky;top:0;z-index:50;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;padding:10px 20px;background:color-mix(in srgb,var(--g-bg) 94%,transparent);border-bottom:1px solid var(--g-line);backdrop-filter:blur(6px)}
.top .ttl{flex:1 1 220px;min-width:0}.top .ttl b{font:700 20px 'Rajdhani',sans-serif;display:block}.top .ttl span{color:var(--g-mut);font-size:12px}
.tg{display:inline-flex;border:1px solid var(--g-line);border-radius:9px;overflow:hidden}
.tg button{background:var(--g-panel);color:var(--g-fg);border:0;padding:7px 14px;font:inherit;font-size:13px;cursor:pointer;min-height:36px}
.tg button+button{border-left:1px solid var(--g-line)}.tg button.on{background:color-mix(in srgb,var(--g-neon) 18%,transparent);color:var(--g-neon)}
.pick{display:none;background:var(--g-panel);color:var(--g-fg);border:1px solid var(--g-line);border-radius:8px;padding:8px;font:inherit;min-height:40px;max-width:100%}
.stagewrap{padding:20px;display:flex;justify-content:center;overflow:hidden;max-width:100%}
.fbox{position:relative;border:1px solid var(--g-line);border-radius:12px;background:var(--g-bg);box-shadow:0 10px 40px rgba(0,0,0,.4)}
.fbox.ph{border-radius:26px;border:6px solid #1b2740;overflow:hidden}
.fbox .frame{transform-origin:0 0}
.hintbar{padding:0 20px;color:var(--g-mut);font-size:12.5px;display:flex;gap:14px;flex-wrap:wrap}
.hintbar b{color:var(--g-fg)}
.notes{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:20px;padding:6px 20px;max-width:1500px;margin:0 auto}
.notes section{background:var(--g-card);border:1px solid var(--g-line);border-radius:12px;padding:14px 18px;min-width:0}
.notes h3{margin:0 0 8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--g-neon)}
.notes ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px}
.notes table{width:100%;border-collapse:collapse;font-size:13px}.notes td{padding:5px 8px 5px 0;border-top:1px solid var(--g-line);vertical-align:top}.notes td:first-child{color:var(--g-mut);width:42%}
@media (max-width:900px){.app{grid-template-columns:minmax(0,1fr)}.nav{display:none}.pick{display:block;width:100%}.notes{grid-template-columns:minmax(0,1fr);padding:6px 12px}.stagewrap{padding:12px 8px}.top{padding:10px 12px}.hintbar{padding:0 12px}.notes td{overflow-wrap:anywhere}}
`
const GAL_JS = `
var META=${JSON.stringify(meta)};
var cur=null, mode=(innerWidth<900)?'360':'1440', ph='view';
var $=function(s){return document.querySelector(s)};
function build(){
  var nav=$('#nav'), html='';
  var seen={};
  META.forEach(function(m){ if(!seen[m.group]){seen[m.group]=1; html+='<h2>'+m.group+'</h2>'} html+='<button data-id="'+m.id+'"><span>'+m.title+'</span><small>'+m.sub+'</small></button>'; });
  nav.insertAdjacentHTML('beforeend',html);
  nav.addEventListener('click',function(e){var b=e.target.closest('button[data-id]'); if(b) go(b.dataset.id)});
  var p=$('#pick'); p.innerHTML=META.map(function(m){return '<option value="'+m.id+'">'+m.group+' · '+m.title+'</option>'}).join(''); p.onchange=function(){go(p.value)};
}
function esc(s){return String(s)}
function go(id){
  var m=META.filter(function(x){return x.id===id})[0]||META[0]; cur=m;
  history.replaceState(null,'','#'+m.id);
  document.querySelectorAll('.nav button[data-id]').forEach(function(b){b.classList.toggle('on',b.dataset.id===m.id)});
  $('#pick').value=m.id;
  $('#ttl').innerHTML='<b>'+m.title+'</b><span>'+m.group+' · '+m.sub+'</span>';
  var stage=$('#stage'); stage.innerHTML='';
  var box=document.createElement('div'); box.className='fbox'+(mode==='360'?' ph':'');
  var fr=document.createElement('div'); fr.className='frame'+((mode==='360'&&ph==='view')?' view':' full');
  fr.innerHTML=document.getElementById('t-'+m.id).innerHTML;
  box.appendChild(fr); stage.appendChild(box); layout();
  mockInit(fr);
  $('#chg').innerHTML=m.changes.map(function(c){return '<li>'+c+'</li>'}).join('');
  $('#map').innerHTML=m.map.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('');
  $('#phtg').style.display=(mode==='360')?'inline-flex':'none';
  document.querySelectorAll('#wtg button').forEach(function(b){b.classList.toggle('on',b.dataset.m===mode)});
  document.querySelectorAll('#phtg button').forEach(function(b){b.classList.toggle('on',b.dataset.m===ph)});
}
function layout(){
  var box=$('#stage .fbox'), fr=box.firstChild, W=$('.stagewrap').clientWidth-40;
  if(mode==='1440'){
    fr.style.width='1440px'; fr.style.height=''; var s=Math.min(1,W/1440); fr.style.transform='scale('+s+')';
    box.style.width=(1440*s)+'px'; var upd=function(){box.style.height=(fr.offsetHeight*s)+'px'}; upd();
    if(window.ResizeObserver){ if(box.__ro) box.__ro.disconnect(); box.__ro=new ResizeObserver(upd); box.__ro.observe(fr) }
  } else {
    var fw=Math.max(300,Math.min(360,$('.stagewrap').clientWidth-16-12)); fr.style.width=fw+'px'; fr.style.transform=''; box.style.width=(fw+12)+'px';
    if(ph==='view'){ fr.style.height='760px'; fr.style.overflowY='auto'; fr.style.overflowX='hidden'; box.style.height='772px' } else { fr.style.height=''; fr.style.overflow='visible'; box.style.height='' }
  }
}
$('#wtg').addEventListener('click',function(e){var b=e.target.closest('button'); if(b){mode=b.dataset.m; go(cur.id)}});
$('#phtg').addEventListener('click',function(e){var b=e.target.closest('button'); if(b){ph=b.dataset.m; go(cur.id)}});
addEventListener('resize',function(){ if(cur) layout() });
window.GOTO=function(id){ go(id); window.scrollTo(0,0); };
build(); go((location.hash||'').slice(1)||META[0].id);
`
const gallery = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Макеты редактора</title>${FONTS}<style>${css}${GAL_CSS}</style></head><body>${symbols()}
<div class="app"><nav class="nav" id="nav"><h1>Макеты редактора</h1><div class="sub">Декабрь 2026 · 1440 и 360</div></nav>
<main><div class="top"><select class="pick" id="pick" aria-label="Экран"></select><div class="ttl" id="ttl"></div>
<span class="tg" id="wtg" role="group" aria-label="Ширина"><button data-m="1440">1440 · десктоп</button><button data-m="360">360 · телефон</button></span>
<span class="tg" id="phtg" role="group" aria-label="Высота телефона" style="display:none"><button data-m="view">как на экране</button><button data-m="full">вся страница</button></span></div>
<div class="stagewrap"><div id="stage"></div></div>
<div class="hintbar"><span><b>Наведи</b> на иконку — появится тултип. <b>Нажми</b> на ⋯ , «?», файл-чип — раскроется меню или подсказка.</span><span>Переключатели «Состояние» внутри макета показывают пустое/ошибку/загрузку.</span></div>
<div class="notes" style="margin-top:14px"><section><h3>Что изменено</h3><ul id="chg"></ul></section><section><h3>Где какая функция</h3><table id="map"></table></section></div></main></div>
${tpl}
<script>${MOCK_JS}${GAL_JS}</script></body></html>`
writeFileSync(join(here, 'dist/index.html'), gallery)
console.log('screens:', screens.length, 'gallery bytes:', gallery.length)
