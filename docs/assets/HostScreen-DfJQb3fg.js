const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MazeRound--lKYzO1t.js","assets/index-D4WxaPCg.js","assets/vendor-BbIxR9j-.js","assets/index-Zi623i8Z.css","assets/bets-CXx84utu.js","assets/index-CPHl1pKd.js","assets/localPin-DkJiSnQz.js","assets/pollLoop-BPx8gArJ.js","assets/JeopardyRound-CBlxQOmj.js","assets/jeopardyActions-B5eqPPi7.js","assets/MelStar-yxVA7BY8.js","assets/shell-mAfr0zba.js","assets/shell-DbFvJ6M2.css","assets/JeopardyRound-CNXbBKCi.css","assets/answerTimeout-_P8QnPJO.js","assets/answerTimeout-CbPaeoeV.css","assets/snippetRecovery-DbD7F8qp.js","assets/useMazeAutoJudge-BBgG1XvS.js","assets/duelView-kOpBzRBh.js","assets/mazeView-DPF9FGTR.js","assets/DuelRound-DyfTIC1E.js","assets/useEnsureDuelSeed-Uo3bkMde.js"])))=>i.map(i=>d[i]);
import{j as a,s as bt,i as Hh,a as Vh,b as Wh,_ as Vd}from"./index-D4WxaPCg.js";import{u as rn,S as Jt,a as Qo,m as $h,b as Rs,c as Wd,d as gn,s as Kc,R as Xh,B as qh,e as Yh,f as Kh,i as Zh,t as Hi,g as ec,h as tc,D as Jh,H as St,j as Wn,k as Qh,l as $d,A as nc,n as Rn,o as Br,r as Xd,p as ef,q as ic,v as Sr,T as sc,w as tf,x as nf,y as sf,G as Xr,Q as Zc,z as qd,C as rf,E as af,F as Yd,I as of,J as cf,K as lf,L as ys,P as Kd,M as Zd,N as df,O as uf,U as hf,V as ff,W as pf,X as mf,Y as xf,Z as gf,_ as Cs,$ as _f,a0 as vf,a1 as Jc,a2 as hi,a3 as Mf,a4 as ws,a5 as yf,a6 as bf,a7 as Vi,a8 as rc,a9 as wf,aa as Sf,ab as xs,ac as Ef,ad as Tf,ae as Af,af as Rf,ag as Cf,ah as Nf,ai as Pf,aj as Lf,ak as Jd,al as If,am as Df,an as Qd,ao as gs,ap as Ka,aq as Ff,ar as Qc,as as Uf,at as Of,au as Bf,av as kf,aw as jf,ax as zf}from"./JeopardyRound-CBlxQOmj.js";import{r as D}from"./vendor-BbIxR9j-.js";import{d as Ft,T as Oi,u as eu,q as nt,H as tu,a as Dn,b as Zi,r as nu,i as iu,c as ci,l as Gf,n as Et,e as Wi,g as Er,f as Hf,p as Vf,h as qr,s as Wf,N as el,j as $f,S as Xf,k as Yr,m as Ds,o as qf,M as Yf,t as Kr,v as Zr,w as tl,x as Kf,F as Zf,y as su,z as Jf,A as pi,B as Qf,C as nl,D as ep,E as Tr,G as tp,I as np,J as ip,K as Za,L as sp,O as rp,P as ap,Q as op,R as ns,U as ac,V as cp,W as lp,X as ru,Y as Ja,Z as dp,_ as il,$ as up}from"./bets-CXx84utu.js";import{i as Tt,b as hp,B as fp,R as pp,r as mp,l as xp,N as Fs,a as sl,c as rl,S as gp,T as _p,d as au,e as vp,f as Mp,g as yp}from"./MelStar-yxVA7BY8.js";import{g as tt,f as bp,u as wp,F as Sp}from"./shell-mAfr0zba.js";import{f as ou,F as cu,u as Ep}from"./fromQuestion-CylZLmC2.js";import{m as rt,o as Tp,d as oc,c as Cn,a as Ap,b as al,e as Rp,f as Cp,l as Np,g as Pp,s as Lp,u as lu,h as ol,i as Ip,p as Dp,r as Fp,j as du}from"./jeopardyActions-B5eqPPi7.js";import{s as Jr,a as Up,F as Op,f as uu,b as Bp,c as kp,d as jp,e as hu,n as zp,r as Gp,g as Qa,h as fu,i as Hp,j as Vp,k as Wp,l as $p,m as Qr,o as Xp,p as qp,q as Yp,t as Kp,u as Zp,C as Jp,v as Qp,w as Us,x as em,y as tm,z as nm,L as im,A as sm,B as rm}from"./voiceStatus-CKRtltns.js";import{r as pu}from"./index-CPHl1pKd.js";import{u as am,s as om,a as cm,b as lm,c as dm,R as um}from"./useGameState-B0-9MBaM.js";import{Q as Ss}from"./QrCode-CYpbsYKa.js";import{C as cl}from"./CrosswordView-Cra-Ls-H.js";import"./pollLoop-BPx8gArJ.js";import"./localPin-DkJiSnQz.js";function cc(n,e,t=8e3,i=!1){const[s,r]=D.useState(0);return D.useEffect(()=>{if(i&&r(0),!e||n<=1)return;const o=window.setInterval(()=>r(c=>(c+1)%n),t);return()=>window.clearInterval(o)},[n,e,t,i]),s%Math.max(1,n)}function ll(n,e,t){const i=Math.max(1,Math.ceil(e/6)),s=Math.max(1,Math.ceil(n/12)),r=i*s,o=t%r,c=o%i,l=Math.floor(o/i);return{count:r,page:o,rowStart:Math.floor(l*n/s),rowEnd:Math.floor((l+1)*n/s),colStart:Math.floor(c*e/i),colEnd:Math.floor((c+1)*e/i)}}function mu(n,e,t){const{count:i}=ll(n,e,0),s=cc(i,t,8e3,!0);return ll(n,e,t?s:0)}const bs=n=>String(Math.round(n*100)/100).replace(".",",").replace("-","−"),xu=n=>n;function gu({page:n,count:e}){return e>1?a.jsxs("span",{className:"th-fin-page",children:[n+1," / ",e]}):null}function lc(){return a.jsx("section",{className:"th-fin-scene th-fin-empty",children:a.jsx("p",{className:"th-fin-notice",children:"Команды ещё не зарегистрированы"})})}function dc({pack:n,rows:e,scores:t,revealed:i,round:s}){const r=n.rounds.flatMap((M,E)=>!M.off_scoreboard&&(s===void 0||E<=s||e.some(({team:y})=>{var T;return(T=t.get(y.id))==null?void 0:T[E]}))?[E]:[]),c=e.some(({team:M})=>M.name.length>35)?8:12,d=e.some(({team:M})=>r.some(E=>{var y;return bs(((y=t.get(M.id))==null?void 0:y[E])??0).length>4}))?3:5,u=Math.max(1,Math.ceil(r.length/d)),p=Math.ceil(e.length/c)*u,f=i>=e.length,m=cc(p,f),g=Math.max(0,e.length-i),v=f||!e.length?m:Math.floor(Math.min(e.length-1,g)/c)*u,x=Math.floor(v/u)*c,h=e.slice(x,x+c),w=v%u*d,S=r.slice(w,w+d),b=h.map(({team:M,total:E,place:y})=>[M.name,E,y,...S.map(T=>{var C;return(C=t.get(M.id))==null?void 0:C[T]})].join("|")).join(`
`),A=rn([b,v],{minScale:.55});return a.jsx(Jt,{title:s===void 0?"Финал игры":"Промежуточные итоги",label:s===void 0?"Итоговая таблица":f?"Табло открыто":"Раскрытие табло",children:e.length?a.jsxs("section",{className:"th-fin-scene th-fin-board",children:[a.jsxs("table",{ref:A,className:"th-fin-table","aria-label":"Разбивка очков по раундам",style:xu({"--th-fin-rows":Math.max(h.length,5)}),children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"th-fin-place",children:"Место"}),a.jsx("th",{className:"th-fin-name",children:"Команда"}),S.map(M=>a.jsxs("th",{title:n.rounds[M].title_lines.join(" "),children:["Р",Ft(n,M)]},M)),a.jsx("th",{className:"th-fin-total",children:"Итого"})]})}),a.jsx("tbody",{children:h.map(({team:M,total:E,place:y,shared:T},C)=>a.jsxs("tr",{"data-place":y,className:"th-fin-line","data-hidden":x+C<g,"aria-hidden":x+C<g,children:[a.jsxs("td",{className:"th-fin-place",children:[y,T&&"="]}),a.jsx("td",{className:"th-fin-name",children:M.name}),S.map(I=>{var P;return a.jsx("td",{children:bs(((P=t.get(M.id))==null?void 0:P[I])??0)},I)}),a.jsx("td",{className:"th-fin-total",children:bs(E)})]},M.id))})]}),a.jsx(gu,{page:v,count:p})]}):a.jsx(lc,{})})}const hm=Array.from({length:80},(n,e)=>{const t=e*Math.PI/40,i=e%2?60:62;return 80+i*Math.cos(t)+","+(80+i*Math.sin(t))}).join(" ");function _u({place:n}){return a.jsx("div",{className:"th-fin-medal","data-place":n,"aria-hidden":"true",children:a.jsxs("svg",{viewBox:"0 0 160 160",children:[a.jsx("path",{d:"M53 22 58 2 80 13 102 2 107 22 90 45H70Z",className:"th-fin-medal-ribbon"}),a.jsx("path",{d:"m64 110-22 46 21-4 9 7 11-27 12 27 9-7 21 4-23-46Z",className:"th-fin-medal-ribbon"}),a.jsx("polygon",{points:hm,className:"th-fin-medal-edge"}),a.jsx("circle",{cx:"80",cy:"80",r:"55",className:"th-fin-medal-face"}),a.jsx("circle",{cx:"80",cy:"80",r:"49",className:"th-fin-medal-line"}),a.jsx("circle",{cx:"80",cy:"80",r:"44",className:"th-fin-medal-bead"}),a.jsx("path",{d:"M61 114Q37 90 51 59M99 114Q123 90 109 59",className:"th-fin-medal-stem"}),a.jsx("path",{d:"M54 105q-18-2-14-12 9 1 17 10m-9-15q-13-7-10-15 9 4 12 13m0-14q-7-11-3-18 7 6 5 17m54 34q18-2 14-12-9 1-17 10m9-15q13-7 10-15-9 4-12 13m0-14q7-11 3-18-7 6-5 17",className:"th-fin-medal-leaves"}),a.jsx("text",{x:"80",y:"94",textAnchor:"middle",className:"th-fin-medal-rank",children:["","I","II","III"][n]})]})})}function fm(){return a.jsx("div",{className:"th-fin-confetti","aria-hidden":"true",children:Array.from({length:38},(n,e)=>a.jsx("i",{style:xu({"--th-fin-x":4+e*43%93+"%","--th-fin-y":12+e*19%66+"%","--th-fin-a":e*31%180+"deg","--th-fin-duration":1.3+e%7*.18+"s"})},e))})}function pm({rows:n,place:e,show:t}){const i=n.filter(l=>l.place===e),s=i.some(({team:l})=>l.name.length>35)?6:8,r=Math.ceil(i.length/s),o=cc(r,!0,t&&r?Math.floor(1e4/r):6e3),c=i.slice(o*s,(o+1)*s);return i.length?a.jsxs("section",{className:"th-fin-scene th-fin-award th-fin-scenery",children:[e===1&&a.jsx(fm,{}),a.jsxs("div",{className:"th-fin-award-focus",children:[a.jsx(_u,{place:e}),a.jsx("div",{className:"th-fin-award-names","data-many":c.length>=2,children:c.map(({team:l})=>a.jsx("strong",{className:"th-fin-award-name",children:l.name},l.id))}),t&&a.jsxs("div",{className:"th-fin-award-score",children:[bs(i[0].total)," очков"]})]}),a.jsx(gu,{page:o,count:r})]}):a.jsx(lc,{})}function mm({pack:n,winners:e,step:t}){const{round:i,idx:s,team:r,score:o}=e[t],c=i.title_lines.join(" "),l=rn([c,r==null?void 0:r.name],{items:"h3,strong"});return a.jsxs("section",{className:"th-fin-scene th-fin-retro th-fin-scenery",children:[a.jsx("div",{className:"th-fin-wrap",children:a.jsxs("article",{ref:l,className:"th-fin-retro-card",children:[a.jsxs("span",{className:"th-fin-retro-marker",children:["Раунд ",Ft(n,s)]}),a.jsx("h3",{children:c}),a.jsxs("span",{className:"th-fin-retro-score",children:["Лучший результат · ",r?bs(o):"—"]}),a.jsx("strong",{className:"th-fin-award-name",children:(r==null?void 0:r.name)??"—"})]})}),a.jsx("div",{className:"th-fin-retro-progress",children:e.map((d,u)=>a.jsx("i",{"data-progress":u<t?"done":u===t?"active":"next"},d.idx))})]})}function xm({bar:n,step:e,winners:t,places:i,...s}){const r=n?i[e]:e===t.length?1:void 0;return r?a.jsx(Jt,{title:"Финал игры",label:n?["","Первое место","Второе место","Третье место"][r]:"Победители",children:a.jsx(pm,{rows:s.rows,place:r,show:!n},r)}):!n&&t[e]?a.jsx(Jt,{title:"Финал игры",label:"Вспоминаем игру",children:s.rows.length?a.jsx(mm,{pack:s.pack,winners:t,step:e}):a.jsx(lc,{})}):a.jsx(dc,{...s})}function gm({onDone:n}){const e=D.useRef(n);return D.useEffect(()=>{e.current=n},[n]),D.useEffect(()=>{const t=window.setTimeout(()=>e.current(),5600);return()=>window.clearTimeout(t)},[]),a.jsx(Jt,{title:"Финал игры",label:"Вступление",children:a.jsxs("section",{className:"th-fin-scene th-fin-overture th-fin-scenery",children:[a.jsx(_u,{place:1}),a.jsx("p",{className:"th-fin-notice",children:"Подводим итоги"})]})})}function vu({seconds:n,total:e,counting:t=!1}){return a.jsx(Jt,{title:t?"Подсчёт":"Антракт",label:t?"Подсчёт очков":n?"Перерыв":"Звонок",seconds:n,total:e,children:a.jsxs("section",{className:"th-fin-scene th-fin-letter",children:[a.jsx("span",{className:"th-fin-hanger",children:a.jsx("img",{src:Qo("moon.webp"),alt:""})}),a.jsxs("div",{children:[a.jsx("strong",{children:t?"Считаем баллы":n?"Антракт":"Третий звонок"}),a.jsx("p",{children:t?"Жюри подводит итоги":"Возвращаемся в зал"})]})]})})}function Mu({rects:n,srcs:e,fs:t,panel:i}){const s=D.useRef(null);return D.useEffect(()=>{const r=s.current.getContext("2d"),o=$h({rects:n,srcs:e,panel:i},40),c=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,1920,1080),o(r,t)};return tt.ticker.add(c),()=>tt.ticker.remove(c)},[n,e,t,i]),a.jsx("canvas",{ref:s,className:"s4-cv",width:1920,height:1080,"aria-hidden":!0})}function mr(n,e,t,i,s){const r=Math.min(i/n.w,s/n.h),o=Math.round(n.w*r),c=Math.round(n.h*r);return{x:Math.round(e-o/2),y:t,w:o,h:c}}const _m=n=>n<60?`~${n} мин`:`~${Math.floor(n/60)} ч ${n%60?`${n%60} мин`:""}`.trim();function vm(n){var d;const e=n.slide,t=(e.body??"").split(`
`).map(u=>u.trim()).filter(Boolean),i=e.images??[],s=e.show_rounds&&n.rounds.length?n.rounds.map((u,p)=>({n:p+1,name:u.name,count:u.count})):null,r=e.show_stats&&n.stats?n.stats:null,o=r?[[r.roundsCount,"раундов"],[r.questionsCount,"вопросов"],...r.hasMiniGame?[[1,"мини-игра"]]:[],...r.musicTracks>0?[[r.musicTracks,"треков"]]:[],[_m(r.totalMinutes),"на игру"]]:null;if(i.length>1||i.length===1&&(s||o||t.length===0))return null;const c=i.length===1&&n.image?{src:n.image.src,w:n.image.w,h:n.image.h}:null;if(i.length===1&&!c)return null;const l=t.length===0?"rstats":c?"rimg":t.length>5?"dense":"rules";return{title:(e.title??"").trim()||"ПРАВИЛА",lines:t,rounds:s,stats:o,note:((d=e.note)==null?void 0:d.trim())||null,photo:c,layout:l}}function yu(n,e){const t=n<=8;let i=t?84:66,s=t?9:5;const r=t?200:168;if(n>12){const m=(1060-r)/n;s=m>=44?4:3,i=Math.floor(m-s)}const o=t?790:760,c=t?76:58,l=t?60:46,d=1150-o,u=e>0?Math.min(c,Math.floor(d/e)):c,p=Math.max(14,Math.min(l,u-Math.max(6,Math.round(u*.2)),i-8)),f=n>12||u<c||p<l;return{big:t,rh:i,gap:s,y0:r,brLeft:o,step:u,berry:p,custom:f,nameFs:i>=60?27:Math.max(14,Math.floor(i*.6)),medFs:Math.min(30,Math.round(i*.43)),totFs:Math.min(44,Math.round(i*.78)),berryFs:Math.min(t?32:26,Math.round(p*.56)),colFs:Math.min(24,Math.max(13,Math.round(p*.55)))}}function Mm(n,e,t){let i=n.filter(s=>s<=e).length;return t.forEach(s=>s.forEach((r,o)=>{r!==0&&o+1>i&&(i=o+1)})),Math.min(i,n.length)}function uc(n,e,t,i,s){const r=s?new Map(s.order.map((o,c)=>[o,c])):null;return n.map((o,c)=>{const l=e.get(o.team.id)??[],d=r==null?void 0:r.get(o.team.id);return{id:o.team.id,name:o.team.name,color:i(o.team.color),place:o.place,sum:o.total,scores:t.map(u=>l[u]??0),...s?{delta:d==null?0:d-c,prevIdx:d}:{}}})}function ym(n,e,t){return[...new Set(n.map(s=>s.place))].filter(s=>s<=3).sort((s,r)=>s-r).map(s=>{var o;const r=n.filter(c=>c.place===s);return{k:s-1,place:s,sum:((o=r[0])==null?void 0:o.total)??0,names:r.map(c=>({name:c.team.name,color:e(c.team.color),hue:t(c.team.color)}))}})}function bm(n){if(n<=0)return[];const e=Math.ceil(n/6),t=Math.ceil(n/e),i=Math.min(280,Math.floor((1800-(t-1)*20)/t)),s=i+20,r=e===1?0:e===2?380:270,o=e===1?400:e===2?240:200;return Array.from({length:n},(c,l)=>{const d=Math.floor(l/t),u=l%t,p=Math.min(t,n-d*t);return{x:(n===6?60:Math.round((1920-(p*s-20))/2))+u*s,y:o+d*r,w:i}})}function wm(n,e){return!n||!e||n===e?null:e==="finale"?"bloom":n==="lobby"&&(e==="info"||e==="intro"||e==="round_intro")?"vine":n==="info"&&e==="round_intro"?"wind":n==="round_intro"&&e==="question"?"fly":e==="scoreboard"?"petal":n==="scoreboard"&&e==="break"?"mist":null}const Ar=n=>`${String(Math.floor(Math.max(0,n)/60)).padStart(2,"0")}:${String(Math.max(0,n)%60).padStart(2,"0")}`,ea=n=>n%10===1&&n%100!==11?"балл":n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"балла":"баллов";function Sm(n){if(n<=0)return{cols:1,rowH:84,fz:32};const e=n<=7?1:n<=16?2:3,t=Math.ceil(n/e),i=Math.min(84,Math.floor((800-(t-1)*10)/t));return{cols:e,rowH:i,fz:Math.min(32,Math.max(15,Math.round(i*.42)))}}function Em(n){switch(n){case"crossword":return"crossword";case"jeopardy":return"jeopardy";case"melody":return"melody";case"anagram":return"anagram";case"sprint":return"sprint";case"blitz":return"blitz";case"four_pics":return"reveal";default:return"standard"}}const Tm=n=>Math.min(112,Math.floor(1500/Math.max(1,...n.map(e=>e.length)))),Am=n=>Math.max(0,...n.map(e=>e.length))>24;function Rm(n,e=20){if(!Am(n))return n;const t=[];for(const i of n){let s="";for(const r of i.split(/\s+/).filter(Boolean))s&&(s+" "+r).length>e?(t.push(s),s=r):s=s?s+" "+r:r;s&&t.push(s)}return t}const Cm="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function Nm({v:n,onReady:e}){const t=n.lines,i=n.layout==="dense",s=n.layout==="rimg"&&!!n.photo,r=n.stats,o=D.useMemo(()=>({grow:[0],reveal:[0],bloom:[0],pulse:0}),[]),c=n.photo,l=D.useMemo(()=>c?[mr(c,1560,250,560,600)]:[],[c]),d=t.length>7?29:t.length>5?34:40,u=JSON.stringify(n),p=Rs(),{root:f}=Wd(e,(x,h)=>{x.fromTo(h(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(h(".ru-vine"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.6,ease:"power2.inOut"},.2).fromTo(h(".ru-pl"),{opacity:0,x:-24,clipPath:"inset(0 100% 0 0 round 40px)"},{opacity:1,x:0,clipPath:"inset(0 0% 0 0 round 40px)",duration:.6,stagger:i?.3:.45,ease:"power2.out"},.9);const w=.9+t.length*(i?.3:.45);x.fromTo(h(".ru-rd"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.1},.9).fromTo(h(".ru-st"),{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,stagger:.12,ease:"back.out(2)"},1.6).fromTo(h(".ru-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},w),s&&x.fromTo(o.grow,{0:0},{0:1,duration:1.1,ease:"power2.inOut"},.4).fromTo(o.reveal,{0:0},{0:1,duration:.95,ease:"power2.inOut"},1.4).fromTo(o,{pulse:0},{pulse:1.15,duration:1.1},.4)},null,[u,o]),m=[{x:60,y:30,w:1160,h:980},{x:1250,y:180,w:620,h:780}],g=t.length===0,v=s?!1:!!n.rounds;return D.useLayoutEffect(()=>{const x=f.current;if(!x)return;const h=E=>x.querySelector(E),w=h(".ru-note"),S=w?w.offsetTop-12:1060,b=h(".ru-title");if(b){b.style.fontSize=g?"170px":"";const E=h(".ru-right"),y=g&&E&&E.offsetHeight>0?E.offsetLeft:1880;let T=parseFloat(getComputedStyle(b).fontSize)||120;for(;b.offsetLeft+b.offsetWidth>y&&T>48;)T-=4,b.style.fontSize=`${T}px`}const A=h(".ru-list");if(A){A.style.setProperty("--fz",`${d}px`);let E=d;for(;A.offsetTop+A.offsetHeight>S&&E>18;)E-=1,A.style.setProperty("--fz",`${E}px`)}const M=h(".ru-right");if(M){M.style.transform="";const E=M.offsetHeight,y=S-M.offsetTop;E>y&&E>0&&(M.style.transformOrigin="0 0",M.style.transform=`scale(${Math.max(.4,y/E).toFixed(3)})`)}},[u,d,p,g,f]),a.jsxs(gn,{rects:m,n:null,rootRef:f,cls:`s5 ru ru-${n.layout}`,children:[a.jsx("h1",{className:"ru-title",style:g?{fontSize:170,top:330}:void 0,children:n.title.split("").map((x,h)=>a.jsx("span",{className:"ch",children:x===" "?" ":x},h))}),!g&&a.jsx("svg",{className:"ru-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:a.jsx("path",{className:"ru-vine",d:"M 66 190 C 40 330 96 450 60 620 S 96 880 70 1010"})}),!g&&a.jsx("ol",{className:"ru-list",style:{"--fz":`${d}px`},children:t.map((x,h)=>a.jsxs("li",{className:"ru-pl",children:[a.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:Cm})}),a.jsx("span",{className:"idx",children:String(h+1).padStart(2,"0")}),a.jsx("span",{className:"t",children:x})]},h))}),a.jsxs("div",{className:`ru-right${s?" img":""}`,children:[v&&n.rounds&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"ru-h",children:"Раунды вечера"}),a.jsx("ul",{className:"ru-rounds",children:n.rounds.map((x,h)=>a.jsxs("li",{className:"ru-rd",children:[a.jsx("b",{children:x.n}),a.jsx("span",{children:x.name}),x.count>0&&a.jsxs("em",{children:[x.count," вопр."]})]},h))})]}),r&&a.jsx("div",{className:"ru-stats",children:r.map(([x,h],w)=>a.jsxs("div",{className:"ru-st",children:[a.jsx("b",{className:String(x).length>5?"sm":"",children:x}),a.jsx("span",{children:h})]},w))})]}),s&&c&&a.jsxs(a.Fragment,{children:[a.jsx(Mu,{rects:l,srcs:[c.src],fs:o}),c.caption&&a.jsx("div",{className:"ru-cap",style:{left:l[0].x,width:l[0].w,top:l[0].y+l[0].h+28},children:c.caption})]}),n.note&&a.jsx("div",{className:"ru-note",children:n.note})]})}const Pm={crossword:"#ffd98a",standard:"#7ff2d8",jeopardy:"#c9b6ff",melody:"#8fc8ff",anagram:"#ffc27a"},Lm={sprint:{cls:"spA",emblem:Yh},blitz:{cls:"bz bzC",mood:"calm",emblem:qh},reveal:{cls:"rv rvA",emblem:Xh}};function Im({id:n}){if(n==="crossword")return a.jsxs("svg",{className:"em em-cw",viewBox:"0 0 290 270",width:"270","aria-hidden":!0,children:[a.jsx("path",{className:"vn vh",d:"M 4 184 L 284 184"}),a.jsx("path",{className:"vn vv",d:"M 90 14 L 90 262"}),[..."РОМАН"].map((c,l)=>a.jsxs("g",{className:"ce r",transform:`translate(${14+l*50} 162)`,children:[a.jsx("rect",{width:44,height:44,rx:"6"}),a.jsx("text",{x:44/2,y:44/2+1,children:c})]},"r"+l)),[..."ГЕРОЙ"].map((c,l)=>l===3?null:a.jsxs("g",{className:"ce c",transform:`translate(64 ${12+l*50})`,children:[a.jsx("rect",{width:44,height:44,rx:"6"}),a.jsx("text",{x:44/2,y:44/2+1,children:c})]},"c"+l))]});if(n==="standard")return a.jsx("svg",{className:"em em-q",viewBox:"0 40 220 220",width:"180","aria-hidden":!0,children:a.jsx("g",{transform:"translate(110 222)",children:a.jsxs("g",{className:"qb",children:[Array.from({length:8},(i,s)=>a.jsx("g",{transform:`rotate(${s*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-22",rx:"9",ry:"20"})},s)),a.jsx("circle",{r:"8"})]})})});if(n==="jeopardy")return a.jsx("svg",{className:"em em-jp",viewBox:"0 0 260 260",width:"240","aria-hidden":!0,children:a.jsxs("g",{transform:"translate(130 130)",children:[[["100",-45],["200",45],["300",135],["400",225]].map(([i,s],r)=>a.jsx("g",{transform:`rotate(${s})`,children:a.jsxs("g",{className:"jpt","data-i":r,children:[a.jsx("path",{d:"M 0 -26 C -34 -50 -38 -98 0 -112 C 38 -98 34 -50 0 -26 Z"}),a.jsx("g",{transform:"translate(0 -72)",children:a.jsx("text",{textAnchor:"middle",dominantBaseline:"middle",style:{transform:`rotate(${-s}deg)`},children:i})})]})},r)),a.jsx("circle",{r:"24",className:"jpc"})]})});if(n==="melody")return a.jsxs("svg",{className:"em em-ml",viewBox:"0 0 290 240",width:"270","aria-hidden":!0,children:[a.jsx("path",{className:"ms",d:"M 14 44 C 90 6 200 6 276 46"}),[60,145,230].map((i,s)=>a.jsx("g",{transform:`translate(${i} ${30+(s===1?-4:6)})`,children:a.jsxs("g",{className:"bell","data-i":s,children:[a.jsx("path",{className:"bs",d:"M 0 0 L 0 26"}),a.jsx("path",{className:"bc",d:"M -34 96 C -30 60 -18 34 0 30 C 18 34 30 60 34 96 C 20 90 -20 90 -34 96 Z"}),a.jsx("circle",{className:"bk",cy:"102",r:"7"})]})},s)),[[40,150],[250,120],[150,180]].map(([i,s],r)=>a.jsx("text",{className:"nt",x:i,y:s,"data-i":r,children:"♪"},r))]});const e="ЛЕТО",t=[2,0,3,1];return a.jsxs("svg",{className:"em em-an",viewBox:"0 0 270 230",width:"250","aria-hidden":!0,children:[[...e].map((i,s)=>a.jsx("path",{className:"cup",d:`M ${16+s*62} 168 C ${16+s*62+4} 196 ${16+s*62+22} 206 ${16+s*62+28} 206 C ${16+s*62+36} 206 ${16+s*62+52} 196 ${16+s*62+56} 168 C ${16+s*62+40} 178 ${16+s*62+16} 178 ${16+s*62} 168 Z`},s)),[...e].map((i,s)=>a.jsx("g",{transform:`translate(${44+s*62} 120)`,children:a.jsxs("g",{className:"sd","data-o":t[s],"data-i":s,children:[a.jsx("circle",{r:"25"}),a.jsx("text",{y:"2",children:i})]})},s))]})}function Dm(n,e,t){Zh(n,e);const i=.9;t==="crossword"&&n.fromTo(e(".em .vn"),{strokeDashoffset:300,opacity:1},{strokeDashoffset:0,duration:.9,stagger:.25,ease:"power2.out"},i).fromTo(e(".em .ce.r"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.3).fromTo(e(".em .ce.c"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.9),t==="standard"&&n.fromTo(e(".em .qb"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},i+.2),t==="jeopardy"&&n.fromTo(e(".em .jpt"),{scale:0,opacity:0},{scale:1,opacity:1,svgOrigin:"0 0",duration:.5,stagger:.18,ease:"back.out(2)"},i).to(e('.em .jpt[data-i="1"]'),{y:-22,duration:.6,ease:"sine.inOut",yoyo:!0,repeat:1},i+1.2),t==="melody"&&n.fromTo(e(".em .bell"),{rotation:-26,opacity:0},{rotation:0,opacity:1,svgOrigin:"0 0",duration:1.2,stagger:.25,ease:"elastic.out(1,0.35)"},i).fromTo(e(".em .nt"),{opacity:0,y:14},{opacity:1,y:-16,duration:.7,stagger:.2},i+.8),t==="anagram"&&n.fromTo(e(".em .sd"),{y:-150,opacity:0},{y:0,opacity:1,duration:.7,stagger:.16,ease:"bounce.out"},i).fromTo(e(".em .cup"),{opacity:0},{opacity:1,duration:.4,stagger:.1},i-.2)}function Fm({kind:n,intro:e,onReady:t}){const i=Lm[n],s=Rm(e.titleLines),r=Tm(s),o=`${n}|${JSON.stringify(e)}`,c=Rs(),{root:l}=Wd(t,(u,p)=>Dm(u,p,n),null,[o]);D.useLayoutEffect(()=>{const u=l.current;if(!u)return;const p=u.querySelector(".s1-intro-main"),f=u.querySelector(".s1-intro-title"),m=u.querySelector(".s1-intro-rules");m&&Kc([...m.querySelectorAll(".t")],()=>m.offsetTop+m.offsetHeight<=1050,22);const g=m?m.offsetLeft:1880,v=()=>Math.max(0,...[...(f==null?void 0:f.querySelectorAll(".ln"))??[]].map(x=>[...x.children].reduce((h,w)=>h+w.offsetWidth,0)));p&&f&&Kc([f],()=>{const x=p.offsetLeft+p.clientWidth/2,h=i?Math.min(v(),p.clientWidth):v();return x+h/2<=g&&x-h/2>=20&&p.offsetTop+p.offsetHeight<=1050},40)},[o,c,l,i]);const d=a.jsx(Kh,{intro:s===e.titleLines?e:{...e,titleLines:s},emblem:i?i.emblem:a.jsx(Im,{id:n})});return i?a.jsx(gn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:i.cls,moodOverride:i.mood,children:d}):a.jsx(gn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:`rv ri ri-${n}`,children:a.jsx("div",{style:{"--acc":Pm[n],"--tfs":`${r}px`},children:d})})}const Um="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",Om=["","gold","silver","bronze"];function Bm({v:n,rootRef:e,reveal:t}){const{rows:i,flip:s,cols:r}=n,o=i.length,c=r.length,l=yu(o,c),{big:d,rh:u,gap:p,y0:f,custom:m}=l,g=Array.from({length:c},(M,E)=>Math.max(0,...i.map(y=>y.scores[E]??0))),v=t!==void 0,x=M=>!v||M>=o-t,h=Rs(),w=i.map(M=>{var E;return M.name+(((E=M.secret)==null?void 0:E.delta)??"")}).join("|");D.useLayoutEffect(()=>{const M=e.current;M&&M.querySelectorAll(".bd-nm").forEach(E=>{E.style.fontSize=m?`${l.nameFs}px`:"";let y=parseFloat(getComputedStyle(E).fontSize)||27;for(;E.offsetHeight>u-4&&y>12;)y-=1,E.style.fontSize=`${y}px`})},[w,u,m,l.nameFs,h,e]);const S=[{x:200,y:20,w:1520,h:1040}],b=i.map((M,E)=>E>0&&M.place>0&&i[E-1].place===M.place?E:-1).filter(M=>M>=0),A=M=>m?M:void 0;return a.jsxs(gn,{rects:S,n:null,rootRef:e,cls:`s5 bd bd-${n.kind}${d?" big":""}${v?" bd-game":""}${v&&t>=o?" all-in":""}`,children:[a.jsxs("div",{className:"bd-title",children:[a.jsx("b",{children:n.title}),a.jsx("span",{children:n.sub})]}),a.jsxs("div",{className:"bd-colh",style:{top:f-40},children:[r.map((M,E)=>a.jsx("i",{className:E===c-1&&s?"last":"",style:{left:m?l.brLeft+E*l.step:(d?790:760)+E*(d?76:58),width:m?l.berry:d?60:46,...m?{fontSize:l.colFs}:{}},children:M},E)),a.jsx("em",{children:"Σ"})]}),i.map((M,E)=>{var T,C;const y=M.delta??0;return a.jsxs("div",{className:`bd-row${M.place>0&&M.place<=3?" pod p"+M.place:""}${v&&x(E)?" is-in":""}`,"data-i":E,style:{top:f+E*(u+p),height:u,...m?{"--rh":`${u}px`}:{}},children:[a.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:Um})}),a.jsx("span",{className:`bd-med ${Om[M.place]??""}`,style:A({fontSize:l.medFs}),children:M.place||"·"}),a.jsx("span",{className:"bd-chip",style:y===0?{visibility:"hidden",...A({fontSize:Math.min(22,Math.round(u*.55))})}:A({fontSize:Math.min(22,Math.round(u*.55))}),children:y>0?`▲ ${y}`:`▼ ${-y}`}),a.jsxs("span",{className:"bd-nm",style:{color:M.color},children:[M.name,((T=M.secret)==null?void 0:T.delta)&&" · "+M.secret.delta]}),a.jsx("span",{className:"bd-brs",style:A({left:l.brLeft,gap:l.step-l.berry}),children:Array.from({length:c},(I,P)=>{const U=M.scores[P]??0;return a.jsx("i",{className:`bd-bry${U===g[P]&&g[P]>0?" best":""}${U===0?" z":""}${s&&P===c-1?" last":""}`,style:A({width:l.berry,height:l.berry,fontSize:l.berryFs}),children:U},P)})}),a.jsx("span",{className:"bd-tot",style:A({fontSize:l.totFs}),children:s?a.jsxs(a.Fragment,{children:[a.jsx("b",{className:"a",children:M.prevSum??M.sum}),a.jsx("b",{className:"b",children:M.sum})]}):a.jsx("b",{children:(C=M.secret)!=null&&C.hidden?"?":M.sum})})]},M.id)}),b.map(M=>a.jsxs("svg",{className:`bd-knot${v&&x(M-1)?" is-in":""}`,style:{top:f+M*(u+p)-p-12,...m?{width:Math.min(70,u+4)}:{}},viewBox:"0 0 60 30","aria-hidden":!0,children:[a.jsx("path",{d:"M 6 4 C 20 4 18 26 30 26 C 42 26 40 4 54 4"}),a.jsx("circle",{cx:"30",cy:"15",r:"6"})]},M))]})}function is({hue:n,o:e=1}){const t=`hsl(${n} 55% 74%)`,i=`hsl(${n} 40% 28%)`;return a.jsxs("svg",{className:"lb-fl",viewBox:"-90 -82 180 250","aria-hidden":!0,children:[a.jsx("path",{className:"stem",d:"M 0 56 C -10 100 10 130 0 164"}),a.jsx("path",{className:"lf",d:"M 0 112 C -30 100 -50 112 -56 126 C -34 130 -14 126 0 112 Z"}),a.jsx("path",{className:"lf",d:"M 0 128 C 30 114 50 124 58 138 C 34 144 14 140 0 128 Z"}),a.jsx("g",{transform:"translate(0 0)",children:a.jsxs("g",{className:"bl",style:{transform:`scale(${e})`},children:[Array.from({length:8},(s,r)=>a.jsx("g",{transform:`rotate(${r*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-36",rx:"19",ry:"38",style:{fill:t,stroke:i}})},r)),a.jsx("circle",{r:"17",className:"ct"})]})})]})}const Os=n=>Math.sin(n*91.7+13.1)*43758.5453%1,km=[32,352,205,150,270,12,185,48,320,95,228,0],dl=(n,e)=>n.length?n[e%n.length]:km[e%12];function jm(n,e,t,i){const s=t.state;s==="last"&&n.fromTo(e(".fl-lab, .fl-q"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6,stagger:.15},.2).fromTo(e(".fl-ans .l"),{opacity:0,scale:.25,y:40},{opacity:1,scale:1,y:0,duration:.55,stagger:.13,ease:"back.out(2)"},1.1).fromTo(e(".fl-vine"),{strokeDashoffset:1200},{strokeDashoffset:0,duration:1.6,ease:"power1.inOut"},2).fromTo(e(".fl-dawn"),{opacity:0},{opacity:1,duration:2.4,ease:"power1.in"},2.4).fromTo(e(".fl-go"),{opacity:0,x:-20},{opacity:1,x:0,duration:.6},3.4),s==="antic"&&(n.fromTo(e(".fl-bud"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.6,stagger:.07,ease:"back.out(1.6)"},.2).fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.6).fromTo(e(".fl-orb"),{x:0,y:0,opacity:0},{opacity:1,x:r=>0*r,duration:.01},.8),e(".fl-orb").forEach((r,o)=>{const c=o/30*Math.PI*2,l=520+o%5*60;n.fromTo(r,{x:Math.cos(c)*l,y:Math.sin(c)*l*.5},{x:0,y:0,duration:2.6,ease:"power2.in"},1+o%10*.08)}),n.fromTo(e(".fl-pod"),{scale:.7},{scale:1.1,duration:3,ease:"power2.in"},1).fromTo(e(".fl-pod"),{rotation:-3},{rotation:3,duration:.12,yoyo:!0,repeat:15,ease:"none"},2.6).fromTo(e(".fl-flash"),{opacity:0},{opacity:.9,duration:.5,yoyo:!0,repeat:1},4.2)),s==="medals"&&(i===void 0?[2,1,0]:[i]).forEach((o,c)=>{const l=.5+c*1.5;n.fromTo(e(`.fl-md[data-k="${o}"] .stem`),{scaleY:0},{scaleY:1,duration:.7,ease:"power2.out",transformOrigin:"50% 100%"},l).fromTo(e(`.fl-md[data-k="${o}"] .bl`),{scale:.2},{scale:1,svgOrigin:"0 0",duration:.9,ease:"back.out(1.8)"},l+.5).fromTo(e(`.fl-md[data-k="${o}"] .disc, .fl-md[data-k="${o}"] .nm, .fl-md[data-k="${o}"] .pt`),{opacity:0,y:14},{opacity:1,y:0,duration:.55,stagger:.12},l+1.1)}),s==="retro"&&t.cards.forEach((r,o)=>{if(i!==void 0&&o!==i)return;const c=i===void 0?o:0;n.fromTo(e(`.fl-rc[data-i="${o}"]`),{opacity:0,y:40,scale:.9},{opacity:1,y:0,scale:1,duration:.6,ease:"back.out(1.5)"},.4+c*.7).fromTo(e(`.fl-rc[data-i="${o}"] .win`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.5},.8+c*.7)}),s==="winner"&&n.fromTo(e(".fl-rays"),{opacity:0,rotation:-30},{opacity:1,rotation:0,duration:2,ease:"power2.out"},.1).fromTo(e(".fl-big .stem"),{scaleY:0},{scaleY:1,duration:.8,ease:"power2.out",transformOrigin:"50% 100%"},.3).fromTo(e(".fl-big .bl"),{scale:.15},{scale:1,svgOrigin:"0 0",duration:1.6,ease:"back.out(1.5)"},.9).fromTo(e(".fl-w1"),{opacity:0,y:-14},{opacity:1,y:0,duration:.7},2).fromTo(e(".fl-w2 .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.04,ease:"back.out(1.8)"},2.3).fromTo(e(".fl-w3"),{opacity:0},{opacity:1,duration:.7},3.2).fromTo(e(".fl-pet"),{opacity:0,y:-80},{opacity:.95,y:r=>120+r%7*120,rotation:r=>r%2?160:-160,duration:3.4,stagger:.07,ease:"sine.out"},2.2),s==="party"&&(n.fromTo(e(".fl-lant"),{y:1200,opacity:0},{y:0,opacity:1,duration:3.6,stagger:.12,ease:"power2.out"},.2).fromTo(e(".fl-th .ch"),{opacity:0,y:36,rotation:-7},{opacity:1,y:0,rotation:0,duration:.6,stagger:.05,ease:"back.out(1.8)"},1).fromTo(e(".fl-pod3 > *"),{opacity:0,y:14},{opacity:1,y:0,duration:.5,stagger:.2},2.4),e(".fl-fw").forEach((r,o)=>n.fromTo(r,{scale:0,opacity:1},{scale:1,duration:1.1,ease:"power2.out"},1.2+o*.5).to(r,{opacity:0,duration:1.2},1.9+o*.5))),s==="break"&&n.fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.2).fromTo(e(".fl-clock"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:.8,ease:"back.out(1.6)"},.6)}const ta=n=>n.split("").map((e,t)=>a.jsx("span",{className:"ch",children:e===" "?" ":e},t));function zm({v:n,rootRef:e}){const t=n.state,i=t==="winner"||t==="party"||t==="medals"||t==="last",s="hues"in n?n.hues:[],r=s.join(","),o=D.useMemo(()=>Array.from({length:46},(u,p)=>({x:120+Math.abs(Os(p))*1680,d:Math.abs(Os(p+7))*3,s:.6+Math.abs(Os(p+3))*.9,h:dl(s,p),y:90+Math.abs(Os(p+11))*880})),[r]),c=Rs(),l=JSON.stringify(n);D.useLayoutEffect(()=>{const u=e.current;if(!u)return;u.querySelectorAll(".fl-md").forEach(f=>{const m=f.querySelector(".nm"),g=f.querySelector(".pt");if(!m||!g)return;m.style.fontSize="";let v=parseFloat(getComputedStyle(m).fontSize)||38;for(;m.offsetTop+m.offsetHeight+50>1070&&v>16;)v-=2,m.style.fontSize=`${v}px`;const x=m.offsetTop+m.offsetHeight+8;g.offsetTop<x&&(g.style.top=`${x}px`)});const p=u.querySelector(".fl-w2");if(p){const f=p.style.fontSize;let m=parseFloat(f)||100;const g=p.querySelector(":scope > div")?[...p.querySelectorAll(":scope > div")]:[p],v=()=>Math.max(0,...g.map(x=>[...x.querySelectorAll(":scope > .ch")].reduce((h,w)=>h+w.offsetWidth,0)));for(;(v()>p.clientWidth||p.offsetHeight>170)&&m>30;)m-=4,p.style.fontSize=`${m}px`}},[l,c,e]);const d=[{x:300,y:200,w:1400,h:700}];return a.jsxs(gn,{rects:d,n:null,rootRef:e,cls:`s5 fl fl-${t}`,moodOverride:i?"warning":void 0,children:[n.state==="last"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-dawn"}),a.jsxs("div",{className:"fl-lab",style:{left:120,width:1500,top:120},children:["Последний ответ · раунд ",n.round," · вопрос ",n.q," из ",n.of]}),a.jsx("div",{className:"fl-q",style:{left:120,width:1500,top:180},children:n.text}),a.jsx("div",{className:"fl-ans",style:{left:120,width:1500,top:380},children:n.answer.toUpperCase().split("").map((u,p)=>a.jsx("span",{className:"l",children:u},p))}),a.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:a.jsx("path",{className:"fl-vine",d:"M 220 740 C 520 790 760 700 1020 750 S 1500 800 1780 740"})}),a.jsx("div",{className:"fl-go",children:"Подводим итоги →"})]}),n.state==="antic"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:90},children:n.title??"Подводим итоги"}),a.jsx("div",{className:"fl-t2",style:{left:300,width:1500,top:190},children:n.sub??"Скоро объявим победителей"}),n.hues.map((u,p)=>{const f=p/n.hues.length*Math.PI*2-Math.PI/2;return a.jsx("div",{className:"fl-bud",style:{left:1100+Math.cos(f)*640-40,top:590+Math.sin(f)*300-40},children:a.jsx(is,{hue:u,o:.38})},p)}),a.jsx("div",{className:"fl-pod",style:{left:1010,top:490},children:a.jsx(is,{hue:46,o:.5})}),Array.from({length:30},(u,p)=>a.jsx("i",{className:"fl-orb",style:{left:1091,top:581}},p)),a.jsx("div",{className:"fl-flash"}),n.clock&&a.jsx("div",{className:"fl-clock fl-clock-sm",children:n.clock})]}),n.state==="medals"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:50},children:"Награждение"}),n.slots.map(u=>{var v;const[p,f]=[[1100,250],[560,330],[1640,420]][u.k]??[1100,250],m=["gold","silver","bronze"][u.k],g=u.names.length>1||u.names.some(x=>x.name.length>20);return a.jsxs("div",{className:"fl-md","data-k":u.k,style:{left:p-200,top:0,width:400},children:[a.jsx("div",{className:"stem",style:{left:197,top:f+90,height:720-f}}),a.jsx("div",{className:"fl-fw1",style:{left:100,top:f-100},children:a.jsx(is,{hue:((v=u.names[0])==null?void 0:v.hue)??46,o:1})}),a.jsx("div",{className:`disc ${m}`,style:{left:160,top:f-10},children:u.place}),a.jsx("div",{className:"nm",style:{top:800,color:u.names.length===1?u.names[0].color:void 0},children:u.names.length===1?u.names[0].name:u.names.map((x,h)=>a.jsx("div",{style:{color:x.color},children:x.name},h))}),a.jsxs("div",{className:"pt",style:{top:800+(g?118:70)},children:[u.sum," ",ea(u.sum)]})]},u.k)})]}),n.state==="retro"&&(()=>{const u=bm(n.cards.length),p=n.cards.length!==6,f=[...new Set(u.map(m=>m.y))];return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:f.length>1?40:60},children:"Победители раундов"}),a.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:f.map(m=>a.jsx("path",{className:"fl-limb",d:"M 70 380 C 500 340 1400 420 1850 360",transform:m!==400?`translate(0 ${m-400})`:void 0},m))}),n.cards.map((m,g)=>{var v,x;return g>=(n.shown??n.cards.length)?null:a.jsxs("div",{className:"fl-rc","data-i":g,style:{left:u[g].x,top:u[g].y,...p&&u[g].w!==280?{width:u[g].w}:{},...f.length>2?{minHeight:230}:{}},children:[a.jsx("i",{className:"cord"}),a.jsx("b",{className:"rn",children:m.n}),a.jsx("span",{className:"rname",children:m.name}),a.jsx("span",{className:"win",style:{color:(v=m.team)==null?void 0:v.color},children:((x=m.team)==null?void 0:x.name)??"—"}),a.jsxs("em",{children:[m.pts," ",ea(m.pts)]})]},g)})]})})(),n.state==="winner"&&a.jsxs(a.Fragment,{children:[a.jsx("svg",{className:"fl-rays",viewBox:"-960 -540 1920 1080","aria-hidden":!0,children:Array.from({length:16},(u,p)=>a.jsx("path",{d:"M 0 0 L -60 -1200 L 60 -1200 Z",transform:`rotate(${p*22.5})`},p))}),a.jsx("div",{className:"fl-w1",style:{left:300,width:1500,top:60},children:n.names.length>1?"ПОБЕДИТЕЛИ":"ПОБЕДИТЕЛЬ"}),a.jsxs("div",{className:"fl-big",style:{left:770,top:150},children:[a.jsx("div",{className:"stem"}),a.jsx(is,{hue:46,o:1})]}),a.jsx("div",{className:"fl-w2",style:{left:300,width:1500,top:700,fontSize:n.names.length>1||n.names.some(u=>u.name.length>20)?64:100},children:n.names.length===1?ta(n.names[0].name):n.names.map((u,p)=>a.jsx("div",{children:ta(u.name)},p))}),a.jsxs("div",{className:"fl-w3",style:{left:300,width:1500,top:880},children:[n.sum," ",ea(n.sum)]}),o.map((u,p)=>a.jsx("i",{className:"fl-pet",style:{left:u.x,top:-40,"--h":u.h,transform:`scale(${u.s})`}},p))]}),n.state==="party"&&a.jsxs(a.Fragment,{children:[Array.from({length:5},(u,p)=>a.jsx("div",{className:"fl-fw",style:{left:260+p*350,top:180+p%2*150},children:Array.from({length:14},(f,m)=>a.jsx("i",{style:{transform:`rotate(${m*25.7}deg) translateY(-110px)`,background:Hi(dl(s,p*3+m))}},m))},p)),o.slice(0,26).map((u,p)=>a.jsx("div",{className:"fl-lant",style:{left:u.x,top:u.y,transform:`scale(${u.s*.9})`},children:a.jsx(is,{hue:u.h,o:1})},p)),a.jsx("div",{className:"fl-th",style:{left:300,width:1500,top:380},children:ta("Спасибо за игру!")}),a.jsx("div",{className:"fl-pod3",style:{left:300,width:1500,top:560},children:n.top.map((u,p)=>a.jsxs("span",{style:{color:u.color},children:[a.jsx("b",{children:p+1}),u.name]},p))})]}),n.state==="break"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:210,width:1500,top:150},children:"Перерыв"}),a.jsx("div",{className:"fl-t2",style:{left:210,width:1500,top:270},children:n.sub}),a.jsx("div",{className:"fl-clock",children:n.clock})]})]})}const Bs=n=>Math.abs(Math.sin(n*91.7+13.1)*43758.5453%1),Gm=()=>Array.from({length:40},(n,e)=>({y:60+Bs(e)*960,d:Bs(e+5)*.5,s:.7+Bs(e+9),r:Bs(e+3)*360}));function Hm({state:n,bits:e}){return a.jsxs(a.Fragment,{children:[n==="vine"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tr-veil"}),a.jsx("svg",{className:"tr-vine",viewBox:"0 0 1920 1080","aria-hidden":!0,children:Array.from({length:7},(t,i)=>a.jsx("path",{d:`M ${130+i*280} -20 C ${60+i*280} 260 ${230+i*280} 420 ${130+i*280} 560 S ${60+i*280} 860 ${150+i*280} 1100`},i))})]}),n==="wind"&&e.slice(0,26).map((t,i)=>a.jsx("i",{className:"tr-leaf",style:{top:t.y,transform:`scale(${t.s})`}},i)),n==="fly"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tr-flash"}),Array.from({length:36},(t,i)=>a.jsx("i",{className:"tr-orb",style:{left:960,top:540}},i))]}),n==="petal"&&e.map((t,i)=>a.jsx("i",{className:"tr-pet",style:{top:t.y-140,"--h":i*37%360}},i)),n==="mist"&&[0,1,2,3].map(t=>a.jsx("div",{className:"tr-fog",style:{top:t*270}},t)),n==="bloom"&&a.jsxs("svg",{className:"tr-iris",viewBox:"-300 -300 600 600","aria-hidden":!0,children:[Array.from({length:8},(t,i)=>a.jsx("g",{transform:`rotate(${i*45})`,children:a.jsx("ellipse",{className:"p",cx:"0",cy:"-150",rx:"60",ry:"150"})},i)),a.jsx("circle",{r:"46",fill:"#f0c055"})]})]})}function Vm(n,e,t,i){t==="vine"&&n.set(e(".tr-vine path"),{strokeDashoffset:0},0).set(e(".tr-veil"),{opacity:1},0).to(e(".tr-vine path"),{strokeDashoffset:-1400,duration:.7,stagger:.06,ease:"power2.in"},.1).to(e(".tr-veil"),{opacity:0,duration:.5},.2),t==="wind"&&n.fromTo(e(".tr-leaf"),{x:-400,opacity:0,rotation:s=>s*40},{x:2400,opacity:1,rotation:s=>s*40+540,duration:1.5,stagger:.03,ease:"power1.inOut"},0),t==="fly"&&(e(".tr-orb").forEach((s,r)=>n.fromTo(s,{x:0,y:0,opacity:1,scale:.4},{x:Math.cos(r)*(300+r%7*120),y:Math.sin(r)*(200+r%5*90),scale:1.2,duration:.9,ease:"power2.out"},0).to(s,{opacity:0,duration:.6},.8)),n.fromTo(e(".tr-flash"),{opacity:.95},{opacity:0,duration:.45},0)),t==="petal"&&n.fromTo(e(".tr-pet"),{x:-200,opacity:0},{x:s=>2100+s%4*80,opacity:1,y:s=>i[s].y+140,rotation:s=>i[s].r+500,duration:1.7,stagger:.025,ease:"sine.inOut"},0),t==="mist"&&n.set(e(".tr-fog"),{xPercent:0},0).to(e(".tr-fog"),{xPercent:110,duration:.8,stagger:.1,ease:"power2.in"},.1),t==="bloom"&&n.set(e(".tr-iris"),{scale:1,rotation:50},0).to(e(".tr-iris"),{scale:3.2,opacity:0,rotation:90,duration:.8,ease:"power2.out"},0)}function Wm({kind:n,onDone:e}){const t=D.useRef(null),i=D.useMemo(Gm,[]),s=D.useRef(e);return s.current=e,D.useLayoutEffect(()=>{const r=tt.utils.selector(t),o=tt.timeline({onComplete:()=>s.current()});return Vm(o,r,n,i),()=>{o.kill()}},[n,i]),a.jsx("div",{ref:t,className:`s5 tr tr-ov tr-${n}`,"aria-hidden":!0,children:a.jsx(Hm,{state:n,bits:i})})}const bu=n=>{n.tl.play()};function $m({view:n}){return a.jsx("div",{className:"fo-screen",children:a.jsx(Nm,{v:n,onReady:bu})})}function Xm({kind:n,intro:e}){return a.jsx("div",{className:"fo-screen",children:a.jsx(Fm,{kind:n,intro:e,onReady:bu})})}function hc({view:n,reveal:e,flipKey:t}){const i=D.useRef(null);tc(i,"in",(d,u)=>{d.fromTo(u(".bd-title"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6},.1).fromTo(u(".bd-colh"),{opacity:0},{opacity:1,duration:.5},.4)});const s=n.rows.length,r=s>0&&e>=s,o=yu(s,n.cols.length),c=D.useRef(null),l=D.useRef(n.rows);return l.current=n.rows,D.useLayoutEffect(()=>{if(!r||!t||c.current===t||!i.current||(c.current=t,typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const d=tt.utils.selector(i),u=tt.timeline({delay:.6});l.current.forEach((p,f)=>{const m=((p.prevIdx??f)-f)*(o.rh+o.gap);m&&u.fromTo(d(`.bd-row[data-i="${f}"]`),{y:m},{y:0,duration:1.3,ease:"power3.inOut",clearProps:"transform"},0)})},[r,t]),a.jsx("div",{className:"fo-screen",children:a.jsx(Bm,{v:n,rootRef:i,reveal:e})})}function Bi({view:n,step:e,only:t,onClick:i}){const s=D.useRef(null),r=D.useRef(n);return r.current=n,tc(s,e,(o,c)=>jm(o,c,r.current,t)),a.jsx("div",{className:"fo-screen",onClick:i,children:a.jsx(zm,{v:n,rootRef:s})})}function qm({hues:n,onDone:e}){const t=D.useRef(e);return t.current=e,D.useEffect(()=>{const i=setTimeout(()=>t.current(),5600);return()=>clearTimeout(i)},[]),a.jsx(Bi,{view:{state:"antic",hues:n},step:"antic"})}function Ym({num:n,paper:e,startedAt:t,seconds:i,teams:s}){const r=D.useRef(null),o=ec(t,i,!0);tc(r,"in",(p,f)=>{p.fromTo(f(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(f(".at5-sub"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},.5).fromTo(f(".at5-timer"),{clipPath:"inset(100% -40% 0 -40%)"},{clipPath:"inset(0% -40% 0 -40%)",duration:1.3,ease:"power2.out"},.2).fromTo(f(".at5-t"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.05},.8)});const c=Sm((s==null?void 0:s.length)??0),l=Rs(),d=(s??[]).map(p=>p.name).join("|");D.useLayoutEffect(()=>{var p;(p=r.current)==null||p.querySelectorAll(".at5-t .nm").forEach(f=>{f.style.fontSize="";const m=f.parentElement;let g=parseFloat(getComputedStyle(f).fontSize)||30;for(;f.offsetHeight>m.clientHeight-6&&g>12;)g-=1,f.style.fontSize=`${g}px`})},[d,l,c.rowH,c.fz]);const u=e?"Сдавайте бланки":"Отвечайте!";return a.jsx("div",{className:"fo-screen",children:a.jsxs(gn,{rects:e?[{x:560,y:160,w:800,h:880}]:[{x:60,y:30,w:600,h:1e3},{x:680,y:220,w:1200,h:830}],n:t?o.left:null,rootRef:r,cls:`s5 ru at5${e?" paper":""}`,children:[a.jsx("h1",{className:"ru-title",children:u.split("").map((p,f)=>a.jsx("span",{className:"ch",children:p===" "?" ":p},f))}),a.jsxs("div",{className:"at5-sub",children:["Раунд ",n," · ",e?"передайте бланки ведущему":"капитаны отправляют ответы с телефонов"]}),a.jsx("div",{className:"at5-timer",children:a.jsx(Jh,{n:o.left,total:i,size:e?420:380,seeds:24,stem:e?530:585})}),s&&a.jsx("ul",{className:"at5-teams",style:{gridTemplateColumns:`repeat(${c.cols}, 1fr)`,gridAutoRows:c.rowH,"--fz":`${c.fz}px`},children:s.map(p=>a.jsxs("li",{className:`at5-t${p.done?" done":""}`,children:[a.jsx("span",{className:"nm",style:{color:p.color},children:p.name}),a.jsxs("em",{children:[p.got,"/",p.total]})]},p.id))})]})})}function Km({q:n,roundName:e,qno:t,seconds:i}){const s=D.useMemo(()=>ou(n,rt,""),[n.id,n.question_text,JSON.stringify(n.media),JSON.stringify(n.answer)]);return a.jsx("div",{className:"fo-screen",children:a.jsx(cu,{q:s,roundName:e,qno:t,startedAt:null,seconds:i,reveal:!1,calm:!0,from:"D"})})}function Zm({on:n,phase:e}){const t=D.useRef(e),[i,s]=D.useState(null);D.useLayoutEffect(()=>{const o=n?wm(t.current,e):null;t.current=e,o&&(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches||s(c=>({kind:o,n:((c==null?void 0:c.n)??0)+1})))},[n,e]);const r=D.useCallback(()=>s(null),[]);return!n||!i?null:a.jsx(Wm,{kind:i.kind,onDone:r},i.n)}function mi(n){if(!Number.isFinite(n))return"0";const e=Math.round(n*100)/100;return String(Object.is(e,-0)?0:e)}function Jm(n){if(n==null||!Number.isFinite(n))return null;const e=Math.round(n*100)/100;return e===0?{text:"0",kind:"zero"}:e>0?{text:`+${mi(e)}`,kind:"up"}:{text:`−${mi(-e)}`,kind:"dn"}}const Qm=n=>n<=5?"l":n<=10?"m":"s";function e0(n){return{cols:2,perCol:Math.max(1,Math.ceil(n/2))}}function t0(n){const e=n.slice(0,3),t=n.slice(3),i=e.length===3?[e[1],e[0],e[2]]:e.length===2?[e[1],e[0]]:e;return{podium:e,rest:t,podiumOrder:i,size:Qm(n.length),list:e0(t.length)}}function n0({value:n,ms:e}){const[t,i]=D.useState(n),s=D.useRef(n);return D.useEffect(()=>{var u;const r=s.current,o=typeof window<"u"&&((u=window.matchMedia)==null?void 0:u.call(window,"(prefers-reduced-motion: reduce)").matches);if(n==null||r==null||o||r===n){s.current=n,i(n);return}const c=performance.now();let l=0;const d=()=>{const p=Math.min(1,(performance.now()-c)/e),f=p>=1?n:Math.round(r+(n-r)*(1-Math.pow(1-p,2)));s.current=f,i(f),p<1&&(l=requestAnimationFrame(d))};return l=requestAnimationFrame(d),()=>cancelAnimationFrame(l)},[n,e]),a.jsx(a.Fragment,{children:t==null?"?":mi(t)})}function i0({name:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.12),max:Math.max(12,t*.6)}}});return D.useLayoutEffect(()=>{const t=e.current,i=t==null?void 0:t.closest(".bkf-row");if(!t||!i)return;const s=()=>i.toggleAttribute("data-two",t.offsetHeight>parseFloat(getComputedStyle(t).lineHeight)*1.5);s();const r=new ResizeObserver(s);return r.observe(t),()=>r.disconnect()},[n]),a.jsx("span",{className:"bkf-nmbox",children:a.jsx("span",{className:"bkf-nm",ref:e,children:n})})}function s0({name:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.1),max:Math.max(12,t*.6)}}});return a.jsx("span",{className:"bkf-tnbox",children:a.jsx("span",{className:"bkf-tnm",ref:e,children:n})})}const r0=Array.from({length:10},(n,e)=>e);function a0({team:n,r:e,depth:t}){const i={"--slot":e.slot%t,"--page":Math.floor(e.slot/t),"--f":e.frac};return a.jsxs("div",{className:"bkf-row","data-tone":e.tone,"data-drum":e.drum?"1":void 0,style:i,children:[a.jsx("span",{className:"bkf-rk",children:e.rank??"·"}),a.jsxs("div",{className:"bkf-fill",children:[a.jsxs("span",{className:"bkf-art","aria-hidden":"true",children:[a.jsx("span",{className:"bkf-capl"}),a.jsx("span",{className:"bkf-mid",children:r0.map(s=>a.jsx("i",{},s))}),a.jsx("span",{className:"bkf-capr"})]}),a.jsx(Oi,{className:"bkf-mark",icon:n.icon,color:n.color}),a.jsx(i0,{name:n.name}),e.delta&&a.jsxs("span",{className:`bkf-delta ${e.delta.kind}`,children:[e.delta.text,e.delta.sub&&a.jsx("small",{children:e.delta.sub})]},e.delta.key),a.jsx("span",{className:"bkf-sc",children:a.jsx(n0,{value:e.score,ms:Op.grow})})]})]})}function o0({text:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(14,t*.3),max:Math.max(20,t*.8)}}});return a.jsx("div",{className:"bkf-labelbox",children:a.jsx("h2",{className:"bkf-label",ref:e,children:n||" "})})}function c0({plan:n,step:e,teams:t,onDone:i,actions:s}){const r=D.useMemo(()=>new Map(t.map(x=>[x.id,x])),[t]),o=wu(n,e,i),c=n.teamIds.length,l=c>18,d=l?Math.ceil(c/2):c,u=mu(n.table.rows.length,n.table.cols.length,o.table),p=n.table.rows.slice(u.rowStart,u.rowEnd),f=n.table.cols.slice(u.colStart,u.colEnd),m=o.table&&u.count>1?`${o.label} · ${u.page+1} / ${u.count}`:o.label,g=n.steps[Math.min(e,n.steps.length-1)].kind==="race"||o.table,v=c<=6?"l":c<=8?"m":"s";return a.jsxs("div",{className:"host-screen bkr-screen bkf-screen","data-teams":c,"data-size":v,"data-table":o.table?"1":void 0,"data-flash":o.flash?"1":void 0,children:[a.jsx("span",{className:"bkf-vig","data-on":o.vig?"1":void 0,"aria-hidden":"true"}),o.flash&&a.jsx("span",{className:"bkf-flash","aria-hidden":"true"}),g&&a.jsx(o0,{text:m}),a.jsx("div",{className:"bkf-pips","aria-hidden":"true",children:o.pips.map((x,h)=>a.jsx("span",{className:`bkf-pip ${x.state}`,children:x.state==="secret"?"?":x.label},h))}),a.jsxs("div",{className:"bkf-stage","data-spread":l||void 0,style:{"--n":d},children:[a.jsx("div",{className:"bkf-rows","data-hidden":o.table?"1":void 0,children:n.teamIds.map(x=>{const h=r.get(x);return h?a.jsx(a0,{team:h,depth:d,r:o.rows[x]},x):null})}),a.jsx("div",{className:"bkf-tblwrap","data-on":o.table?"1":void 0,children:a.jsxs("table",{className:"bkf-table","data-cols":f.length,style:{"--n":p.length+1},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"n",children:"КОМАНДА"}),f.map(x=>a.jsxs("th",{children:["Р",x.num]},x.idx)),a.jsx("th",{className:"t",children:"ИТОГО"})]})}),a.jsx("tbody",{children:p.map(x=>{const h=r.get(x.id);return a.jsxs("tr",{className:n.place.get(x.id)===1?"w":void 0,children:[a.jsx("td",{className:"n",children:a.jsxs("span",{className:"bkf-tn",children:[h&&a.jsx(Oi,{className:"bkf-tmark",icon:h.icon,color:h.color}),a.jsx(s0,{name:(h==null?void 0:h.name)??""})]})}),x.parts.slice(u.colStart,u.colEnd).map((w,S)=>a.jsx("td",{className:x.best[u.colStart+S]?"best":void 0,children:mi(w)},S)),a.jsx("td",{className:"t",children:mi(x.total)})]},x.id)})})]})})]}),a.jsx(St,{children:s})]})}function wu(n,e,t){const[i,s]=D.useState(()=>Jr(n,e)),r=D.useRef(t);return r.current=t,D.useLayoutEffect(()=>{const o=Up(n,e);s(Jr(n,e));const c=o.frames.map(l=>window.setTimeout(()=>s(l),l.at));return c.push(window.setTimeout(()=>r.current(e),o.durationMs)),()=>c.forEach(l=>window.clearTimeout(l))},[n,e]),n.teamIds.every(o=>i.rows[o])?i:Jr(n,e)}function fc(n){return n>15?" rows-16":n>13?" rows-14":n>11?" rows-12":n>9?" rows-10":n>6?" rows-7":""}function l0({pack:n,teams:e,plan:t,gameState:i,newGame:s}){const{game_id:r,round_number:o,question_index:c}=i,l=uu(i),d=(l==null?void 0:l.epoch)??0,u=Bp(t),p=D.useMemo(()=>t,[u]),f=kp(p,c),m=!!(l!=null&&l.auto),g=(l==null?void 0:l.gapSec)??15,v=eu(),[x,h]=D.useState(null),w=D.useCallback(T=>h({step:T,sig:u,at:bt()}),[u]);D.useEffect(()=>{h(null)},[f,u]),D.useEffect(()=>{var z,Y;if(!x||x.step!==f||x.sig!==u)return;const T=jp(p,f,m);if(T.kind!=="auto")return;const C=((z=p.steps[f])==null?void 0:z.kind)==="race"&&((Y=p.steps[f+1])==null?void 0:Y.kind)==="veil"?T.delayMs:g*1e3,I=Math.max(x.at,bt());let P,U=!1;const B=()=>{const W=Hp(I,C,bt());if(W>0){P=setTimeout(B,Math.min(W,1e3));return}fu({game_id:r,round_number:o,question_index:c,phase:"finale",finaleEpoch:d},f+1,()=>U).catch(nt)};return P=setTimeout(B,Math.min(C,1e3)),()=>{U=!0,clearTimeout(P)}},[p,u,x,f,c,m,g,r,o,d]);const S=D.useRef(0),b=hu(i),A=p.steps.length-1,M=zp(p,f),E=Gp(p,f,(x==null?void 0:x.step)===f&&x.sig===u),y=a.jsxs(a.Fragment,{children:[f<A&&a.jsx("button",{className:"ghost",onClick:()=>{confirm("Пропустить анимацию и сразу показать итоговую таблицу?")&&Qa({...b,question_index:void 0},A).catch(nt)},children:"⏭ Закончить сразу"}),M&&a.jsx("button",{onClick:()=>{if(E&&Date.now()-S.current>6e3){S.current=Date.now(),v.show("Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.");return}Qa(b,f+1).catch(nt)},children:M}),f>=A&&s,a.jsx(tu,{text:v.text})]});return n.theme!=="ny_book"?a.jsx(d0,{pack:n,plan:p,step:f,onDone:w,teams:e,actions:y}):a.jsx(c0,{plan:p,step:f,onDone:w,actions:y,teams:e.map(T=>({id:T.id,name:T.name,color:T.color,icon:T.icon}))})}function d0({pack:n,teams:e,plan:t,step:i,onDone:s,actions:r}){var b,A;const o=wu(t,i,s),c=n.theme!=="theatre"&&!Tt(n.theme),l=mu(t.finalOrder.length,t.table.cols.length,c&&o.table),d=rn([t,o,l.page],{minScale:.3}),u=(A=(b=Object.values(o.rows).find(M=>{var E;return!M.drum&&((E=M.delta)==null?void 0:E.sub)}))==null?void 0:b.delta)==null?void 0:A.sub,p=o.label||(o.flash?t.finalOrder.filter(M=>t.place.get(M)===1).length>1?"Победители игры":"Победитель игры":u?`Тайный победитель · ${u}`:"Тайный победитель"),f=M=>Math.round(M*100)/100,m=new Map(e.map(M=>[M.id,M])),g=o.table?t.finalOrder:[...t.teamIds].sort((M,E)=>o.rows[M].slot-o.rows[E].slot),v=g.flatMap(M=>{var I;const E=m.get(M);if(!E)return[];const y=o.rows[M],T=o.table?t.place.get(M):y.rank,C=o.table?t.total.get(M):y.score;return[{team:E,place:T??0,total:f(C??0),shared:o.table&&g.some(P=>P!==M&&t.place.get(P)===T),delta:y.drum?"…":((I=y.delta)==null?void 0:I.text)??"",hidden:C==null}]}),x=new Map((o.table?t.table.rows:[]).map(M=>[M.id,t.scoredIdx.reduce((E,y,T)=>(E[y]=f(M.parts[T]),E),[])])),h=a.jsx(St,{children:r});if(n.theme==="theatre")return o.table?a.jsxs(a.Fragment,{children:[a.jsx(dc,{rows:v,scores:x,pack:n,revealed:v.length}),h]}):a.jsxs(a.Fragment,{children:[a.jsx(Jt,{title:"Финал игры",label:p,children:a.jsx("section",{className:"th-fin-scene th-fin-board",children:a.jsxs("table",{ref:d,className:"th-fin-table th-secret-live",style:{"--th-fin-rows":Math.max(5,v.length)},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"th-fin-place",children:"Место"}),a.jsx("th",{className:"th-fin-name",children:"Команда"}),a.jsx("th",{children:"Баллы"}),a.jsx("th",{children:"Итого"})]})}),a.jsx("tbody",{children:v.map(M=>a.jsxs("tr",{className:"th-fin-line","data-place":M.place,children:[a.jsx("td",{className:"th-fin-place",children:M.place||"·"}),a.jsx("td",{className:"th-fin-name",children:M.team.name}),a.jsx("td",{children:M.delta}),a.jsx("td",{children:M.hidden?"?":M.total})]},M.team.id))})]})})}),h]});if(Tt(n.theme)){const M=o.table?t.scoredIdx:[],E=uc(v,x,M,Wn);return a.jsxs(a.Fragment,{children:[a.jsx(hc,{reveal:E.length,flipKey:null,view:{kind:"final",title:"Финал игры",sub:p,flip:!1,cols:M.map(y=>Ft(n,y)),rows:E.map((y,T)=>({...y,secret:o.table?void 0:{hidden:v[T].hidden,delta:v[T].delta}}))}}),h]})}const w=o.table?v.slice(l.rowStart,l.rowEnd):v,S=t.table.cols.slice(l.colStart,l.colEnd);return a.jsxs("div",{className:"host-screen grid-bg fin-screen secret-results",children:[a.jsxs("div",{className:"mono-tag",children:[p,o.table&&l.count>1&&` · ${l.page+1} / ${l.count}`]}),a.jsx("div",{className:"fin-breakdown",children:a.jsx("div",{className:"fin-table-wrap",children:a.jsxs("table",{ref:d,className:`fin-table${fc(w.length)}`,style:{"--half":Math.ceil(w.length/2)},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),o.table?S.map(M=>a.jsxs("th",{children:["Р",M.num]},M.idx)):a.jsx("th",{children:"Баллы"}),a.jsx("th",{children:"Σ"})]})}),a.jsx("tbody",{children:w.map(M=>a.jsxs("tr",{className:`fin-row is-in${M.place===1?" fin-first":""}`,style:{"--tc":M.team.color},children:[a.jsx("td",{className:"fin-pos",children:M.place||"·"}),a.jsx("td",{className:"secret-name",children:a.jsx("span",{className:"sb-name",children:M.team.name})}),o.table?S.map(E=>{var y;return a.jsx("td",{children:(y=x.get(M.team.id))==null?void 0:y[E.idx]},E.idx)}):a.jsx("td",{children:M.delta}),a.jsx("td",{children:a.jsx("b",{children:M.hidden?"?":M.total})})]},M.team.id))})]})})}),h]})}function Su(n,e=!0){var i,s;const t=((i=n.settings)==null?void 0:i.finale_music)??((s=n.settings)==null?void 0:s.bg_music);D.useEffect(()=>{if(!e||!t)return;let r,o=!1;const c=()=>{if(o||document.hidden||r&&!r.paused)return;r||(r=Cn(),r.src=rt(t),r.loop=!0,r.volume=.55);const d=r;d.play().then(()=>{o&&d.pause()}).catch(()=>{})},l=Tp(()=>{o=!0});return document.addEventListener("visibilitychange",c),c(),()=>{o=!0,document.removeEventListener("visibilitychange",c),l(),r&&oc(r)}},[t,e])}const u0={1:["#f6d56a","#b8861b","#7b5410"],2:["#eef2f6","#9aa7b4","#5b6671"],3:["#ecae7a","#a8612c","#6b3a17"]};function pc({place:n}){const[e,t,i]=u0[n],s=`fm${n}`;let r="";for(let o=0;o<10;o++){const c=o*Math.PI/5-Math.PI/2,l=o%2?7:17;r+=`${o?"L":"M"}${(50+Math.cos(c)*l).toFixed(1)} ${(54+Math.sin(c)*l).toFixed(1)}`}return a.jsxs("svg",{className:`fin-medal m${n}`,viewBox:"0 0 100 124","aria-hidden":"true",children:[a.jsx("defs",{children:a.jsxs("radialGradient",{id:s,cx:"35%",cy:"30%",children:[a.jsx("stop",{offset:"0",stopColor:e}),a.jsx("stop",{offset:".6",stopColor:t}),a.jsx("stop",{offset:"1",stopColor:i})]})}),a.jsx("path",{d:"M30 56 L18 120 L40 108 L50 123 L60 108 L82 120 L70 56Z",fill:"#b3263a",stroke:"#7a1626",strokeWidth:"2"}),a.jsx("circle",{cx:"50",cy:"48",r:"40",fill:`url(#${s})`,stroke:i,strokeWidth:"3"}),a.jsx("circle",{cx:"50",cy:"48",r:"31",fill:"none",stroke:"rgba(255,255,255,.55)",strokeWidth:"2"}),a.jsx("path",{d:`${r}Z`,transform:"translate(0 -6)",fill:"rgba(255,255,255,.92)"})]})}const ul=["🥇","🥈","🥉"];function eo({theme:n,place:e}){return n==="classic"?a.jsx(h0,{place:e}):n==="potter"?a.jsx(p0,{place:e}):n==="new_year"?a.jsx(f0,{place:e}):n==="ny_book"?a.jsx(pc,{place:e>=1&&e<=3?e:3}):a.jsx("span",{className:"award-emoji",children:ul[e-1]??ul[2]})}function h0({place:n}){return a.jsxs("div",{className:`award-hex p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"ah-orbit"}),a.jsx("span",{className:"ah-face",children:a.jsx("b",{children:n})})]})}function f0({place:n}){return a.jsxs("div",{className:`award-bauble p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"ab-cap"}),a.jsxs("span",{className:"ab-ball",children:[a.jsx("span",{className:"ab-shine"}),a.jsx("b",{children:n})]})]})}function p0({place:n}){return a.jsxs("div",{className:`award-merlin p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"am-ribbon"}),a.jsxs("span",{className:"am-disc",children:[a.jsx("span",{className:"am-shine"}),a.jsx("b",{children:n})]})]})}function Rr({theme:n}){return n==="new_year"?a.jsx("div",{className:"title-deco",children:"🎄 ❄ 🎁 ❄ 🎄"}):n==="potter"?a.jsx("div",{className:"title-deco mg-glow",children:"✧ ◆ ✦ ◆ ✧"}):null}function m0(n){const e=n.join(" ").split(/\s+/).filter(Boolean);return Math.min(20,e.reduce((t,i)=>Math.max(t,i.length),0))}const Tn=D.forwardRef(function({theme:e,lines:t},i){const s=m0(t),r=t.join(`
`),o=Qh(r,e==="classic"),c=e==="classic"?o.split(`
`):t;if(e!=="new_year")return a.jsx("h1",{ref:i,className:"neon-title title-anim","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((d,u)=>a.jsxs("span",{style:u===t.length-1&&t.length>1?{color:"var(--accent)"}:{},children:[c[u]??d,a.jsx("br",{})]},u))});let l=0;return a.jsx("h1",{ref:i,className:"neon-title","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((d,u)=>a.jsx("span",{style:{display:"block"},children:[...d].map((p,f)=>p===" "?a.jsx("span",{children:" "},f):a.jsx("span",{className:"ny-letter",style:{animationDelay:`${.06*l++}s`},children:p},f))},u))})});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mc="185",x0=0,hl=1,g0=2,xr=1,_0=2,_s=3,qn=0,Vt=1,En=2,Nn=0,ki=1,xi=2,fl=3,pl=4,v0=5,ri=100,M0=101,y0=102,b0=103,w0=104,S0=200,E0=201,T0=202,A0=203,to=204,no=205,R0=206,C0=207,N0=208,P0=209,L0=210,I0=211,D0=212,F0=213,U0=214,io=0,so=1,ro=2,$i=3,ao=4,oo=5,co=6,lo=7,Eu=0,O0=1,B0=2,mn=0,Tu=1,Au=2,Ru=3,Cu=4,Nu=5,Pu=6,Lu=7,Iu=300,gi=301,Xi=302,na=303,ia=304,kr=306,uo=1e3,An=1001,ho=1002,Pt=1003,k0=1004,ks=1005,Ut=1006,sa=1007,li=1008,qt=1009,Du=1010,Fu=1011,Es=1012,xc=1013,_n=1014,fn=1015,Ln=1016,gc=1017,_c=1018,Ts=1020,Uu=35902,Ou=35899,Bu=1021,ku=1022,sn=1023,In=1026,di=1027,ju=1028,vc=1029,_i=1030,Mc=1031,yc=1033,gr=33776,_r=33777,vr=33778,Mr=33779,fo=35840,po=35841,mo=35842,xo=35843,go=36196,_o=37492,vo=37496,Mo=37488,yo=37489,Cr=37490,bo=37491,wo=37808,So=37809,Eo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,No=37815,Po=37816,Lo=37817,Io=37818,Do=37819,Fo=37820,Uo=37821,Oo=36492,Bo=36494,ko=36495,jo=36283,zo=36284,Nr=36285,Go=36286,j0=3200,Ho=0,z0=1,Vn="",Zt="srgb",Pr="srgb-linear",Lr="linear",it="srgb",wi=7680,ml=519,G0=512,H0=513,V0=514,bc=515,W0=516,$0=517,wc=518,X0=519,xl=35044,gl="300 es",pn=2e3,As=2001;function q0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Y0(){const n=Ir("canvas");return n.style.display="block",n}const _l={};function vl(...n){const e="THREE."+n.shift();console.log(e,...n)}function zu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=zu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=zu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){const e=n.join(" ");e in _l||(_l[e]=!0,ke(...n))}function K0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Z0={[io]:so,[ro]:co,[ao]:lo,[$i]:oo,[so]:io,[co]:ro,[lo]:ao,[oo]:$i};class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ra=Math.PI/180,Vo=180/Math.PI;function Ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function J0(n,e){return(n%e+e)%e}function aa(n,e,t){return(1-t)*n+t*e}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;let Ke=Uc;class Ji{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,c){let l=i[s+0],d=i[s+1],u=i[s+2],p=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(p!==v||l!==f||d!==m||u!==g){let x=l*f+d*m+u*g+p*v;x<0&&(f=-f,m=-m,g=-g,v=-v,x=-x);let h=1-c;if(x<.9995){const w=Math.acos(x),S=Math.sin(w);h=Math.sin(h*w)/S,c=Math.sin(c*w)/S,l=l*h+f*c,d=d*h+m*c,u=u*h+g*c,p=p*h+v*c}else{l=l*h+f*c,d=d*h+m*c,u=u*h+g*c,p=p*h+v*c;const w=1/Math.sqrt(l*l+d*d+u*u+p*p);l*=w,d*=w,u*=w,p*=w}}e[t]=l,e[t+1]=d,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,o){const c=i[s],l=i[s+1],d=i[s+2],u=i[s+3],p=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=c*g+u*p+l*m-d*f,e[t+1]=l*g+u*f+d*p-c*m,e[t+2]=d*g+u*m+c*f-l*p,e[t+3]=u*g-c*p-l*f-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,l=Math.sin,d=c(i/2),u=c(s/2),p=c(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*p+d*m*g,this._y=d*m*p-f*u*g,this._z=d*u*g+f*m*p,this._w=d*u*p-f*m*g;break;case"YXZ":this._x=f*u*p+d*m*g,this._y=d*m*p-f*u*g,this._z=d*u*g-f*m*p,this._w=d*u*p+f*m*g;break;case"ZXY":this._x=f*u*p-d*m*g,this._y=d*m*p+f*u*g,this._z=d*u*g+f*m*p,this._w=d*u*p-f*m*g;break;case"ZYX":this._x=f*u*p-d*m*g,this._y=d*m*p+f*u*g,this._z=d*u*g-f*m*p,this._w=d*u*p+f*m*g;break;case"YZX":this._x=f*u*p+d*m*g,this._y=d*m*p+f*u*g,this._z=d*u*g-f*m*p,this._w=d*u*p-f*m*g;break;case"XZY":this._x=f*u*p-d*m*g,this._y=d*m*p-f*u*g,this._z=d*u*g+f*m*p,this._w=d*u*p+f*m*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],c=t[5],l=t[9],d=t[2],u=t[6],p=t[10],f=i+c+p;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-d)*m,this._z=(o-s)*m}else if(i>c&&i>p){const m=2*Math.sqrt(1+i-c-p);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+d)/m}else if(c>p){const m=2*Math.sqrt(1+c-i-p);this._w=(r-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+p-i-c);this._w=(o-s)/m,this._x=(r+d)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,c=t._x,l=t._y,d=t._z,u=t._w;return this._x=i*u+o*c+s*d-r*l,this._y=s*u+o*l+r*c-i*d,this._z=r*u+o*d+i*l-s*c,this._w=o*u-i*c-s*l-r*d,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let l=1-t;if(c<.9995){const d=Math.acos(c),u=Math.sin(d);l=Math.sin(l*d)/u,t=Math.sin(t*d)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Oc=class Oc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,c=e.z,l=e.w,d=2*(o*s-c*i),u=2*(c*t-r*s),p=2*(r*i-o*t);return this.x=t+l*d+o*p-c*u,this.y=i+l*u+c*d-r*p,this.z=s+l*p+r*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*o-i*l,this.z=i*c-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oc.prototype.isVector3=!0;let J=Oc;const oa=new J,Ml=new Ji,Bc=class Bc{constructor(e,t,i,s,r,o,c,l,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,d)}set(e,t,i,s,r,o,c,l,d){const u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[3],l=i[6],d=i[1],u=i[4],p=i[7],f=i[2],m=i[5],g=i[8],v=s[0],x=s[3],h=s[6],w=s[1],S=s[4],b=s[7],A=s[2],M=s[5],E=s[8];return r[0]=o*v+c*w+l*A,r[3]=o*x+c*S+l*M,r[6]=o*h+c*b+l*E,r[1]=d*v+u*w+p*A,r[4]=d*x+u*S+p*M,r[7]=d*h+u*b+p*E,r[2]=f*v+m*w+g*A,r[5]=f*x+m*S+g*M,r[8]=f*h+m*b+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8];return t*o*u-t*c*d-i*r*u+i*c*l+s*r*d-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8],p=u*o-c*d,f=c*l-u*r,m=d*r-o*l,g=t*p+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=p*v,e[1]=(s*d-u*i)*v,e[2]=(c*i-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-c*t)*v,e[6]=m*v,e[7]=(i*l-d*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,c){const l=Math.cos(r),d=Math.sin(r);return this.set(i*l,i*d,-i*(l*o+d*c)+o+e,-s*d,s*l,-s*(-d*o+l*c)+c+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ca.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bc.prototype.isMatrix3=!0;let ze=Bc;const ca=new ze,yl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q0(){const n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ji("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ji("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:e,whitePoint:i,transfer:Lr,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const qe=Q0();function Pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Si;class ex{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Si===void 0&&(Si=Ir("canvas")),Si.width=e.width,Si.height=e.height;const s=Si.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Si}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ir("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pn(t[i]/255)*255):t[i]=Pn(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tx=0;class Sc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(la(s[o].image)):r.push(la(s[o]))}else r=la(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function la(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ex.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let nx=0;const da=new J;class Ot extends Mi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=An,s=An,r=Ut,o=li,c=sn,l=qt,d=Ot.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Ns(),this.name="",this.source=new Sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uo:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uo:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Iu;Ot.DEFAULT_ANISOTROPY=1;const kc=class kc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,d=l[0],u=l[4],p=l[8],f=l[1],m=l[5],g=l[9],v=l[2],x=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+v)<.1&&Math.abs(g+x)<.1&&Math.abs(d+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(d+1)/2,b=(m+1)/2,A=(h+1)/2,M=(u+f)/4,E=(p+v)/4,y=(g+x)/4;return S>b&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=E/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=y/r),this.set(i,s,r,t),this}let w=Math.sqrt((x-g)*(x-g)+(p-v)*(p-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(x-g)/w,this.y=(p-v)/w,this.z=(f-u)/w,this.w=Math.acos((d+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;let pt=kc;class ix extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new Ot(s),o=i.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends ix{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gu extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sx extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Or=class Or{constructor(e,t,i,s,r,o,c,l,d,u,p,f,m,g,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,d,u,p,f,m,g,v,x)}set(e,t,i,s,r,o,c,l,d,u,p,f,m,g,v,x){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=c,h[13]=l,h[2]=d,h[6]=u,h[10]=p,h[14]=f,h[3]=m,h[7]=g,h[11]=v,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Or().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),o=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),d=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*p,g=c*u,v=c*p;t[0]=l*u,t[4]=-l*p,t[8]=d,t[1]=m+g*d,t[5]=f-v*d,t[9]=-c*l,t[2]=v-f*d,t[6]=g+m*d,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*p,g=d*u,v=d*p;t[0]=f+v*c,t[4]=g*c-m,t[8]=o*d,t[1]=o*p,t[5]=o*u,t[9]=-c,t[2]=m*c-g,t[6]=v+f*c,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*p,g=d*u,v=d*p;t[0]=f-v*c,t[4]=-o*p,t[8]=g+m*c,t[1]=m+g*c,t[5]=o*u,t[9]=v-f*c,t[2]=-o*d,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*p,g=c*u,v=c*p;t[0]=l*u,t[4]=g*d-m,t[8]=f*d+v,t[1]=l*p,t[5]=v*d+f,t[9]=m*d-g,t[2]=-d,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*d,g=c*l,v=c*d;t[0]=l*u,t[4]=v-f*p,t[8]=g*p+m,t[1]=p,t[5]=o*u,t[9]=-c*u,t[2]=-d*u,t[6]=m*p+g,t[10]=f-v*p}else if(e.order==="XZY"){const f=o*l,m=o*d,g=c*l,v=c*d;t[0]=l*u,t[4]=-p,t[8]=d*u,t[1]=f*p+v,t[5]=o*u,t[9]=m*p-g,t[2]=g*p-m,t[6]=c*u,t[10]=v*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,ax)}lookAt(e,t,i){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Bn.crossVectors(i,$t),Bn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Bn.crossVectors(i,$t)),Bn.normalize(),js.crossVectors($t,Bn),s[0]=Bn.x,s[4]=js.x,s[8]=$t.x,s[1]=Bn.y,s[5]=js.y,s[9]=$t.y,s[2]=Bn.z,s[6]=js.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[4],l=i[8],d=i[12],u=i[1],p=i[5],f=i[9],m=i[13],g=i[2],v=i[6],x=i[10],h=i[14],w=i[3],S=i[7],b=i[11],A=i[15],M=s[0],E=s[4],y=s[8],T=s[12],C=s[1],I=s[5],P=s[9],U=s[13],B=s[2],z=s[6],Y=s[10],W=s[14],ne=s[3],Z=s[7],he=s[11],pe=s[15];return r[0]=o*M+c*C+l*B+d*ne,r[4]=o*E+c*I+l*z+d*Z,r[8]=o*y+c*P+l*Y+d*he,r[12]=o*T+c*U+l*W+d*pe,r[1]=u*M+p*C+f*B+m*ne,r[5]=u*E+p*I+f*z+m*Z,r[9]=u*y+p*P+f*Y+m*he,r[13]=u*T+p*U+f*W+m*pe,r[2]=g*M+v*C+x*B+h*ne,r[6]=g*E+v*I+x*z+h*Z,r[10]=g*y+v*P+x*Y+h*he,r[14]=g*T+v*U+x*W+h*pe,r[3]=w*M+S*C+b*B+A*ne,r[7]=w*E+S*I+b*z+A*Z,r[11]=w*y+S*P+b*Y+A*he,r[15]=w*T+S*U+b*W+A*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],c=e[5],l=e[9],d=e[13],u=e[2],p=e[6],f=e[10],m=e[14],g=e[3],v=e[7],x=e[11],h=e[15],w=l*m-d*f,S=c*m-d*p,b=c*f-l*p,A=o*m-d*u,M=o*f-l*u,E=o*p-c*u;return t*(v*w-x*S+h*b)-i*(g*w-x*A+h*M)+s*(g*S-v*A+h*E)-r*(g*b-v*M+x*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],c=e[9],l=e[2],d=e[6],u=e[10];return t*(o*u-c*d)-i*(r*u-c*l)+s*(r*d-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8],p=e[9],f=e[10],m=e[11],g=e[12],v=e[13],x=e[14],h=e[15],w=t*c-i*o,S=t*l-s*o,b=t*d-r*o,A=i*l-s*c,M=i*d-r*c,E=s*d-r*l,y=u*v-p*g,T=u*x-f*g,C=u*h-m*g,I=p*x-f*v,P=p*h-m*v,U=f*h-m*x,B=w*U-S*P+b*I+A*C-M*T+E*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return e[0]=(c*U-l*P+d*I)*z,e[1]=(s*P-i*U-r*I)*z,e[2]=(v*E-x*M+h*A)*z,e[3]=(f*M-p*E-m*A)*z,e[4]=(l*C-o*U-d*T)*z,e[5]=(t*U-s*C+r*T)*z,e[6]=(x*b-g*E-h*S)*z,e[7]=(u*E-f*b+m*S)*z,e[8]=(o*P-c*C+d*y)*z,e[9]=(i*C-t*P-r*y)*z,e[10]=(g*M-v*b+h*w)*z,e[11]=(p*b-u*M-m*w)*z,e[12]=(c*T-o*I-l*y)*z,e[13]=(t*I-i*T+s*y)*z,e[14]=(v*S-g*A-x*w)*z,e[15]=(u*A-p*S+f*w)*z,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,c=e.y,l=e.z,d=r*o,u=r*c;return this.set(d*o+i,d*c-s*l,d*l+s*c,0,d*c+s*l,u*c+i,u*l-s*o,0,d*l-s*c,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,c=t._z,l=t._w,d=r+r,u=o+o,p=c+c,f=r*d,m=r*u,g=r*p,v=o*u,x=o*p,h=c*p,w=l*d,S=l*u,b=l*p,A=i.x,M=i.y,E=i.z;return s[0]=(1-(v+h))*A,s[1]=(m+b)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-b)*M,s[5]=(1-(f+h))*M,s[6]=(x+w)*M,s[7]=0,s[8]=(g+S)*E,s[9]=(x-w)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ei.set(s[0],s[1],s[2]).length();const c=Ei.set(s[4],s[5],s[6]).length(),l=Ei.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qt.copy(this);const d=1/o,u=1/c,p=1/l;return Qt.elements[0]*=d,Qt.elements[1]*=d,Qt.elements[2]*=d,Qt.elements[4]*=u,Qt.elements[5]*=u,Qt.elements[6]*=u,Qt.elements[8]*=p,Qt.elements[9]*=p,Qt.elements[10]*=p,t.setFromRotationMatrix(Qt),i.x=o,i.y=c,i.z=l,this}makePerspective(e,t,i,s,r,o,c=pn,l=!1){const d=this.elements,u=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(c===pn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(c===As)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=f,d[12]=0,d[1]=0,d[5]=p,d[9]=m,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=v,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,s,r,o,c=pn,l=!1){const d=this.elements,u=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(c===pn)g=-2/(o-r),v=-(o+r)/(o-r);else if(c===As)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=0,d[12]=f,d[1]=0,d[5]=p,d[9]=0,d[13]=m,d[2]=0,d[6]=0,d[10]=g,d[14]=v,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Or.prototype.isMatrix4=!0;let mt=Or;const Ei=new J,Qt=new mt,rx=new J(0,0,0),ax=new J(1,1,1),Bn=new J,js=new J,$t=new J,wl=new mt,Sl=new Ji;class Yn{constructor(e=0,t=0,i=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],c=s[8],l=s[1],d=s[5],u=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Hu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ox=0;const El=new J,Ti=new Ji,Mn=new mt,zs=new J,rs=new J,cx=new J,lx=new Ji,Tl=new J(1,0,0),Al=new J(0,1,0),Rl=new J(0,0,1),Cl={type:"added"},dx={type:"removed"},Ai={type:"childadded",child:null},ua={type:"childremoved",child:null};class jt extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new J,t=new Yn,i=new Ji,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new ze}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(Tl,e)}rotateY(e){return this.rotateOnAxis(Al,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return El.copy(e).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tl,e)}translateY(e){return this.translateOnAxis(Al,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zs.copy(e):zs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(rs,zs,this.up):Mn.lookAt(zs,rs,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dx),ua.child=e,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let d=0,u=l.length;d<u;d++){const p=l[d];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,d=this.material.length;l<d;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){const c=o(e.geometries),l=o(e.materials),d=o(e.textures),u=o(e.images),p=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(c){const l=[];for(const d in c){const u=c[d];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}jt.DEFAULT_UP=new J(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ui extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ux={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const c=this._targetRay,l=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,i),h=this._getHandJoint(d,v);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}const u=d.joints["index-finger-tip"],p=d.joints["thumb-tip"],f=u.position.distanceTo(p.position),m=.02,g=.005;d.inputState.pinching&&f>m+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=m-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function fa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=J0(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=fa(o,r,e+1/3),this.g=fa(o,r,e),this.b=fa(o,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Vu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return qe.workingToColorSpace(Dt.copy(this),e),Math.round(Ye(Dt.r*255,0,255))*65536+Math.round(Ye(Dt.g*255,0,255))*256+Math.round(Ye(Dt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Dt.copy(this),t);const i=Dt.r,s=Dt.g,r=Dt.b,o=Math.max(i,s,r),c=Math.min(i,s,r);let l,d;const u=(c+o)/2;if(c===o)l=0,d=0;else{const p=o-c;switch(d=u<=.5?p/(o+c):p/(2-o-c),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=d,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Zt){qe.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,i=Dt.g,s=Dt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Gs);const i=aa(kn.h,Gs.h,t),s=aa(kn.s,Gs.s,t),r=aa(kn.l,Gs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new Xe;Xe.NAMES=Vu;class jr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new jr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wu extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const en=new J,yn=new J,pa=new J,bn=new J,Ri=new J,Ci=new J,Nl=new J,ma=new J,xa=new J,ga=new J,_a=new pt,va=new pt,Ma=new pt;class nn{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),en.subVectors(e,t),s.cross(en);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){en.subVectors(s,t),yn.subVectors(i,t),pa.subVectors(e,t);const o=en.dot(en),c=en.dot(yn),l=en.dot(pa),d=yn.dot(yn),u=yn.dot(pa),p=o*d-c*c;if(p===0)return r.set(0,0,0),null;const f=1/p,m=(d*l-c*u)*f,g=(o*u-c*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,i,s,r,o,c,l){return this.getBarycoord(e,t,i,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(o,bn.y),l.addScaledVector(c,bn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return _a.setScalar(0),va.setScalar(0),Ma.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,i),Ma.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(va,r.y),o.addScaledVector(Ma,r.z),o}static isFrontFacing(e,t,i,s){return en.subVectors(i,t),yn.subVectors(e,t),en.cross(yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),en.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return nn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,c;Ri.subVectors(s,i),Ci.subVectors(r,i),ma.subVectors(e,i);const l=Ri.dot(ma),d=Ci.dot(ma);if(l<=0&&d<=0)return t.copy(i);xa.subVectors(e,s);const u=Ri.dot(xa),p=Ci.dot(xa);if(u>=0&&p<=u)return t.copy(s);const f=l*p-u*d;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ri,o);ga.subVectors(e,r);const m=Ri.dot(ga),g=Ci.dot(ga);if(g>=0&&m<=g)return t.copy(r);const v=m*d-l*g;if(v<=0&&d>=0&&g<=0)return c=d/(d-g),t.copy(i).addScaledVector(Ci,c);const x=u*g-m*p;if(x<=0&&p-u>=0&&m-g>=0)return Nl.subVectors(r,s),c=(p-u)/(p-u+(m-g)),t.copy(s).addScaledVector(Nl,c);const h=1/(x+v+f);return o=v*h,c=f*h,t.copy(i).addScaledVector(Ri,o).addScaledVector(Ci,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Vs.subVectors(this.max,as),Ni.subVectors(e.a,as),Pi.subVectors(e.b,as),Li.subVectors(e.c,as),jn.subVectors(Pi,Ni),zn.subVectors(Li,Pi),Zn.subVectors(Ni,Li);let t=[0,-jn.z,jn.y,0,-zn.z,zn.y,0,-Zn.z,Zn.y,jn.z,0,-jn.x,zn.z,0,-zn.x,Zn.z,0,-Zn.x,-jn.y,jn.x,0,-zn.y,zn.x,0,-Zn.y,Zn.x,0];return!ya(t,Ni,Pi,Li,Vs)||(t=[1,0,0,0,1,0,0,0,1],!ya(t,Ni,Pi,Li,Vs))?!1:(Ws.crossVectors(jn,zn),t=[Ws.x,Ws.y,Ws.z],ya(t,Ni,Pi,Li,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wn=[new J,new J,new J,new J,new J,new J,new J,new J],tn=new J,Hs=new Ps,Ni=new J,Pi=new J,Li=new J,jn=new J,zn=new J,Zn=new J,as=new J,Vs=new J,Ws=new J,Jn=new J;function ya(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Jn.fromArray(n,r);const c=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),d=t.dot(Jn),u=i.dot(Jn);if(Math.max(-Math.max(l,d,u),Math.min(l,d,u))>c)return!1}return!0}const wt=new J,$s=new Ke;let hx=0;class zt extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class $u extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xu extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const fx=new Ps,os=new J,ba=new J;class zr{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):fx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);const t=os.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ba)),this.expandByPoint(os.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let px=0;const Kt=new mt,wa=new jt,Ii=new J,Xt=new Ps,cs=new Ps,Ct=new J;class Bt extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q0(e)?Xu:$u)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,i){return Kt.makeTranslation(e,t,i),this.applyMatrix4(Kt),this}scale(e,t,i){return Kt.makeScale(e,t,i),this.applyMatrix4(Kt),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];cs.setFromBufferAttribute(c),this.morphTargetsRelative?(Ct.addVectors(Xt.min,cs.min),Xt.expandByPoint(Ct),Ct.addVectors(Xt.max,cs.max),Xt.expandByPoint(Ct)):(Xt.expandByPoint(cs.min),Xt.expandByPoint(cs.max))}Xt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const c=t[r],l=this.morphTargetsRelative;for(let d=0,u=c.count;d<u;d++)Ct.fromBufferAttribute(c,d),l&&(Ii.fromBufferAttribute(e,d),Ct.add(Ii)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const c=[],l=[];for(let y=0;y<i.count;y++)c[y]=new J,l[y]=new J;const d=new J,u=new J,p=new J,f=new Ke,m=new Ke,g=new Ke,v=new J,x=new J;function h(y,T,C){d.fromBufferAttribute(i,y),u.fromBufferAttribute(i,T),p.fromBufferAttribute(i,C),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),u.sub(d),p.sub(d),m.sub(f),g.sub(f);const I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(I),x.copy(p).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(I),c[y].add(v),c[T].add(v),c[C].add(v),l[y].add(x),l[T].add(x),l[C].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let y=0,T=w.length;y<T;++y){const C=w[y],I=C.start,P=C.count;for(let U=I,B=I+P;U<B;U+=3)h(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new J,b=new J,A=new J,M=new J;function E(y){A.fromBufferAttribute(s,y),M.copy(A);const T=c[y];S.copy(T),S.sub(A.multiplyScalar(A.dot(T))).normalize(),b.crossVectors(M,T);const I=b.dot(l[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,I)}for(let y=0,T=w.length;y<T;++y){const C=w[y],I=C.start,P=C.count;for(let U=I,B=I+P;U<B;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new J,r=new J,o=new J,c=new J,l=new J,d=new J,u=new J,p=new J;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),d.fromBufferAttribute(i,x),c.add(u),l.add(u),d.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,d.x,d.y,d.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(c,l){const d=c.array,u=c.itemSize,p=c.normalized,f=new d.constructor(l.length*u);let m=0,g=0;for(let v=0,x=l.length;v<x;v++){c.isInterleavedBufferAttribute?m=l[v]*c.data.stride+c.offset:m=l[v]*u;for(let h=0;h<u;h++)f[g++]=d[m++]}return new zt(f,u,p)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const c in s){const l=s[c],d=e(l,i);t.setAttribute(c,d)}const r=this.morphAttributes;for(const c in r){const l=[],d=r[c];for(let u=0,p=d.length;u<p;u++){const f=d[u],m=e(f,i);l.push(m)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,l=o.length;c<l;c++){const d=o[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const d=i[l];e.data.attributes[l]=d.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],u=[];for(let p=0,f=d.length;p<f;p++){const m=d[p];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const d in s){const u=s[d];this.setAttribute(d,u.clone(t))}const r=e.morphAttributes;for(const d in r){const u=[],p=r[d];for(let f=0,m=p.length;f<m;f++)u.push(p[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,u=o.length;d<u;d++){const p=o[d];this.addGroup(p.start,p.count,p.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let mx=0;class Qi extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=ki,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==to&&(i.blendSrc=this.blendSrc),this.blendDst!==no&&(i.blendDst=this.blendDst),this.blendEquation!==ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const c in r){const l=r[c];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Sn=new J,Sa=new J,Xs=new J,Gn=new J,Ea=new J,qs=new J,Ta=new J;class qu{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sa.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Sa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),c=Gn.dot(this.direction),l=-Gn.dot(Xs),d=Gn.lengthSq(),u=Math.abs(1-o*o);let p,f,m,g;if(u>0)if(p=o*l-c,f=o*c-l,g=r*u,p>=0)if(f>=-g)if(f<=g){const v=1/u;p*=v,f*=v,m=p*(p+o*f+2*c)+f*(o*p+f+2*l)+d}else f=r,p=Math.max(0,-(o*f+c)),m=-p*p+f*(f+2*l)+d;else f=-r,p=Math.max(0,-(o*f+c)),m=-p*p+f*(f+2*l)+d;else f<=-g?(p=Math.max(0,-(-o*r+c)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+d):f<=g?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+d):(p=Math.max(0,-(o*r+c)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+d);else f=o>0?-r:r,p=Math.max(0,-(o*f+c)),m=-p*p+f*(f+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Sa).addScaledVector(Xs,f),m}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const i=Sn.dot(this.direction),s=Sn.dot(Sn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),c=i-o,l=i+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,c,l;const d=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return d>=0?(i=(e.min.x-f.x)*d,s=(e.max.x-f.x)*d):(i=(e.max.x-f.x)*d,s=(e.min.x-f.x)*d),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(c=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(c=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,s,r){Ea.subVectors(t,e),qs.subVectors(i,e),Ta.crossVectors(Ea,qs);let o=this.direction.dot(Ta),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Gn.subVectors(this.origin,e);const l=c*this.direction.dot(qs.crossVectors(Gn,qs));if(l<0)return null;const d=c*this.direction.dot(Ea.cross(Gn));if(d<0||l+d>o)return null;const u=-c*Gn.dot(Ta);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xn extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pl=new mt,Qn=new qu,Ys=new zr,Ll=new J,Ks=new J,Zs=new J,Js=new J,Aa=new J,Qs=new J,Il=new J,er=new J;class ht extends jt{constructor(e=new Bt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(r&&c){Qs.set(0,0,0);for(let l=0,d=r.length;l<d;l++){const u=c[l],p=r[l];u!==0&&(Aa.fromBufferAttribute(p,e),o?Qs.addScaledVector(Aa,u):Qs.addScaledVector(Aa.sub(t),u))}t.add(Qs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(Ys.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Ys,Ll)===null||Qn.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Pl.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,d=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const x=f[g],h=o[x.materialIndex],w=Math.max(x.start,m.start),S=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let b=w,A=S;b<A;b+=3){const M=c.getX(b),E=c.getX(b+1),y=c.getX(b+2);s=tr(this,h,e,i,d,u,p,M,E,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let x=g,h=v;x<h;x+=3){const w=c.getX(x),S=c.getX(x+1),b=c.getX(x+2);s=tr(this,o,e,i,d,u,p,w,S,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const x=f[g],h=o[x.materialIndex],w=Math.max(x.start,m.start),S=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let b=w,A=S;b<A;b+=3){const M=b,E=b+1,y=b+2;s=tr(this,h,e,i,d,u,p,M,E,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let x=g,h=v;x<h;x+=3){const w=x,S=x+1,b=x+2;s=tr(this,o,e,i,d,u,p,w,S,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function xx(n,e,t,i,s,r,o,c){let l;if(e.side===Vt?l=i.intersectTriangle(o,r,s,!0,c):l=i.intersectTriangle(s,r,o,e.side===qn,c),l===null)return null;er.copy(c),er.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(er);return d<t.near||d>t.far?null:{distance:d,point:er.clone(),object:n}}function tr(n,e,t,i,s,r,o,c,l,d){n.getVertexPosition(c,Ks),n.getVertexPosition(l,Zs),n.getVertexPosition(d,Js);const u=xx(n,e,t,i,Ks,Zs,Js,Il);if(u){const p=new J;nn.getBarycoord(Il,Ks,Zs,Js,p),s&&(u.uv=nn.getInterpolatedAttribute(s,c,l,d,p,new Ke)),r&&(u.uv1=nn.getInterpolatedAttribute(r,c,l,d,p,new Ke)),o&&(u.normal=nn.getInterpolatedAttribute(o,c,l,d,p,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:c,b:l,c:d,normal:new J,materialIndex:0};nn.getNormal(Ks,Zs,Js,f.normal),u.face=f,u.barycoord=p}return u}class gx extends Ot{constructor(e=null,t=1,i=1,s,r,o,c,l,d=Pt,u=Pt,p,f){super(null,o,c,l,d,u,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ra=new J,_x=new J,vx=new ze;class si{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ra.subVectors(i,t).cross(_x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ra),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||vx.getNormalMatrix(e),s=this.coplanarPoint(Ra).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new zr,Mx=new Ke(.5,.5),nr=new J;class Ec{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pn,i=!1){const s=this.planes,r=e.elements,o=r[0],c=r[1],l=r[2],d=r[3],u=r[4],p=r[5],f=r[6],m=r[7],g=r[8],v=r[9],x=r[10],h=r[11],w=r[12],S=r[13],b=r[14],A=r[15];if(s[0].setComponents(d-o,m-u,h-g,A-w).normalize(),s[1].setComponents(d+o,m+u,h+g,A+w).normalize(),s[2].setComponents(d+c,m+p,h+v,A+S).normalize(),s[3].setComponents(d-c,m-p,h-v,A-S).normalize(),i)s[4].setComponents(l,f,x,b).normalize(),s[5].setComponents(d-l,m-f,h-x,A-b).normalize();else if(s[4].setComponents(d-l,m-f,h-x,A-b).normalize(),t===pn)s[5].setComponents(d+l,m+f,h+x,A+b).normalize();else if(t===As)s[5].setComponents(l,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);const t=Mx.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(nr.x=s.normal.x>0?e.max.x:e.min.x,nr.y=s.normal.y>0?e.max.y:e.min.y,nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gr extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dl=new mt,Wo=new qu,ir=new zr,sr=new J;class Tc extends jt{constructor(e=new Bt,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,e.ray.intersectsSphere(ir)===!1)return;Dl.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(Dl);const c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,d=i.index,p=i.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=f,v=m;g<v;g++){const x=d.getX(g);sr.fromBufferAttribute(p,x),Fl(sr,x,l,s,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let g=f,v=m;g<v;g++)sr.fromBufferAttribute(p,g),Fl(sr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}}function Fl(n,e,t,i,s,r,o){const c=Wo.distanceSqToPoint(n);if(c<t){const l=new J;Wo.closestPointToPoint(n,l),l.applyMatrix4(i);const d=s.ray.origin.distanceTo(l);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Yu extends Ot{constructor(e=[],t=gi,i,s,r,o,c,l,d,u){super(e,t,i,s,r,o,c,l,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ku extends Ot{constructor(e,t,i,s,r,o,c,l,d){super(e,t,i,s,r,o,c,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Ot{constructor(e,t,i=_n,s,r,o,c=Pt,l=Pt,d,u=In,p=1){if(u!==In&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:p};super(f,s,r,o,c,l,u,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yx extends qi{constructor(e,t=_n,i=gi,s,r,o=Pt,c=Pt,l,d=In){const u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,c,l,d),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zu extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vi extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],d=[],u=[],p=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2));function g(v,x,h,w,S,b,A,M,E,y,T){const C=b/E,I=A/y,P=b/2,U=A/2,B=M/2,z=E+1,Y=y+1;let W=0,ne=0;const Z=new J;for(let he=0;he<Y;he++){const pe=he*I-U;for(let ge=0;ge<z;ge++){const Oe=ge*C-P;Z[v]=Oe*w,Z[x]=pe*S,Z[h]=B,d.push(Z.x,Z.y,Z.z),Z[v]=0,Z[x]=0,Z[h]=M>0?1:-1,u.push(Z.x,Z.y,Z.z),p.push(ge/E),p.push(1-he/y),W+=1}}for(let he=0;he<y;he++)for(let pe=0;pe<E;pe++){const ge=f+pe+z*he,Oe=f+pe+z*(he+1),ye=f+(pe+1)+z*(he+1),Be=f+(pe+1)+z*he;l.push(ge,Oe,Be),l.push(Oe,ye,Be),ne+=6}c.addGroup(m,ne,T),m+=ne,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gi extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:l};const d=this;s=Math.floor(s),r=Math.floor(r);const u=[],p=[],f=[],m=[];let g=0;const v=[],x=i/2;let h=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(m,2));function w(){const b=new J,A=new J;let M=0;const E=(t-e)/i;for(let y=0;y<=r;y++){const T=[],C=y/r,I=C*(t-e)+e;for(let P=0;P<=s;P++){const U=P/s,B=U*l+c,z=Math.sin(B),Y=Math.cos(B);A.x=I*z,A.y=-C*i+x,A.z=I*Y,p.push(A.x,A.y,A.z),b.set(z,E,Y).normalize(),f.push(b.x,b.y,b.z),m.push(U,1-C),T.push(g++)}v.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){const C=v[T][y],I=v[T+1][y],P=v[T+1][y+1],U=v[T][y+1];(e>0||T!==0)&&(u.push(C,I,U),M+=3),(t>0||T!==r-1)&&(u.push(I,P,U),M+=3)}d.addGroup(h,M,0),h+=M}function S(b){const A=g,M=new Ke,E=new J;let y=0;const T=b===!0?e:t,C=b===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,x*C,0),f.push(0,C,0),m.push(.5,.5),g++;const I=g;for(let P=0;P<=s;P++){const B=P/s*l+c,z=Math.cos(B),Y=Math.sin(B);E.x=T*Y,E.y=x*C,E.z=T*z,p.push(E.x,E.y,E.z),f.push(0,C,0),M.x=z*.5+.5,M.y=Y*.5*C+.5,m.push(M.x,M.y),g++}for(let P=0;P<s;P++){const U=A+P,B=I+P;b===!0?u.push(B,B+1,U):u.push(B+1,B,U),y+=3}d.addGroup(h,y,b===!0?1:2),h+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ac extends Gi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,c=Math.PI*2){super(0,e,t,i,s,r,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(e){return new Ac(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class es extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,c=Math.floor(i),l=Math.floor(s),d=c+1,u=l+1,p=e/c,f=t/l,m=[],g=[],v=[],x=[];for(let h=0;h<u;h++){const w=h*f-o;for(let S=0;S<d;S++){const b=S*p-r;g.push(b,-w,0),v.push(0,0,1),x.push(S/c),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<c;w++){const S=w+d*h,b=w+d*(h+1),A=w+1+d*(h+1),M=w+1+d*h;m.push(S,b,M),m.push(b,A,M)}this.setIndex(m),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}class Dr extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+c,Math.PI);let d=0;const u=[],p=new J,f=new J,m=[],g=[],v=[],x=[];for(let h=0;h<=i;h++){const w=[],S=h/i,b=o+S*c,A=e*Math.cos(b),M=Math.sqrt(e*e-A*A);let E=0;h===0&&o===0?E=.5/t:h===i&&l===Math.PI&&(E=-.5/t);for(let y=0;y<=t;y++){const T=y/t,C=s+T*r;p.x=-M*Math.cos(C),p.y=A,p.z=M*Math.sin(C),g.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),x.push(T+E,1-S),w.push(d++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){const S=u[h][w+1],b=u[h][w],A=u[h+1][w],M=u[h+1][w+1];(h!==0||o>0)&&m.push(S,b,M),(h!==i-1||l<Math.PI)&&m.push(b,A,M)}this.setIndex(m),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rc extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:c},i=Math.floor(i),s=Math.floor(s);const l=[],d=[],u=[],p=[],f=new J,m=new J,g=new J;for(let v=0;v<=i;v++){const x=o+v/i*c;for(let h=0;h<=s;h++){const w=h/s*r;m.x=(e+t*Math.cos(x))*Math.cos(w),m.y=(e+t*Math.cos(x))*Math.sin(w),m.z=t*Math.sin(x),d.push(m.x,m.y,m.z),f.x=e*Math.cos(w),f.y=e*Math.sin(w),g.subVectors(m,f).normalize(),u.push(g.x,g.y,g.z),p.push(h/s),p.push(v/i)}}for(let v=1;v<=i;v++)for(let x=1;x<=s;x++){const h=(s+1)*v+x-1,w=(s+1)*(v-1)+x-1,S=(s+1)*(v-1)+x,b=(s+1)*v+x;l.push(h,w,b),l.push(w,S,b)}this.setIndex(l),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Yi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Ul(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ul(s[0])){const r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kt(n){const e={};for(let t=0;t<n.length;t++){const i=Yi(n[t]);for(const s in i)e[s]=i[s]}return e}function Ul(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ju(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const wx={clone:Yi,merge:kt};var Sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=bx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Tx extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ti extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ax extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=j0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rx extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qu extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ca=new mt,Ol=new J,Bl=new J;class Cx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ol.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ol),Bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bl),t.updateMatrixWorld(),Ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===As||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rr=new J,ar=new Ji,ln=new J;class eh extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rr,ar,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rr,ar,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new J,kl=new Ke,jl=new Ke;class Ht extends eh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,kl,jl),t.subVectors(jl,kl)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/d,s*=o.width/l,i*=o.height/d}const c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Nx extends Cx{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}}class fi extends Qu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class th extends eh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,c-=u*this.view.offsetY,l=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nh extends Qu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Di=-90,Fi=1;class Px extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(Di,Fi,e,t);s.layers=this.layers,this.add(s);const r=new Ht(Di,Fi,e,t);r.layers=this.layers,this.add(r);const o=new Ht(Di,Fi,e,t);o.layers=this.layers,this.add(o);const c=new Ht(Di,Fi,e,t);c.layers=this.layers,this.add(c);const l=new Ht(Di,Fi,e,t);l.layers=this.layers,this.add(l);const d=new Ht(Di,Fi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,c,l]=t;for(const d of t)this.remove(d);if(e===pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,c,l,d,u]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lx extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const jc=class jc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};jc.prototype.isMatrix2=!0;let zl=jc;function Gl(n,e,t,i){const s=Ix(i);switch(t){case Bu:return n*e;case ju:return n*e/s.components*s.byteLength;case vc:return n*e/s.components*s.byteLength;case _i:return n*e*2/s.components*s.byteLength;case Mc:return n*e*2/s.components*s.byteLength;case ku:return n*e*3/s.components*s.byteLength;case sn:return n*e*4/s.components*s.byteLength;case yc:return n*e*4/s.components*s.byteLength;case gr:case _r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vr:case Mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case po:case xo:return Math.max(n,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(n,8)*Math.max(e,8)/2;case go:case _o:case Mo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case Cr:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case ko:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jo:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nr:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ix(n){switch(n){case qt:case Du:return{byteLength:1,components:1};case Es:case Fu:case Ln:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case _n:case xc:case fn:return{byteLength:4,components:1};case Uu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ih(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Dx(n){const e=new WeakMap;function t(c,l){const d=c.array,u=c.usage,p=d.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,d,u),c.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:p}}function i(c,l,d){const u=l.array,p=l.updateRanges;if(n.bindBuffer(d,c),p.length===0)n.bufferSubData(d,0,u);else{p.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<p.length;m++){const g=p[f],v=p[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,p[f]=v)}p.length=f+1;for(let m=0,g=p.length;m<g;m++){const v=p[m];n.bufferSubData(d,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:s,remove:r,update:o}}var Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ux=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ag=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,e_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,M_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,D_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,G_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,H_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,K_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ev=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,av=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:Fx,alphahash_pars_fragment:Ux,alphamap_fragment:Ox,alphamap_pars_fragment:Bx,alphatest_fragment:kx,alphatest_pars_fragment:jx,aomap_fragment:zx,aomap_pars_fragment:Gx,batching_pars_vertex:Hx,batching_vertex:Vx,begin_vertex:Wx,beginnormal_vertex:$x,bsdfs:Xx,iridescence_fragment:qx,bumpmap_pars_fragment:Yx,clipping_planes_fragment:Kx,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:Jx,clipping_planes_vertex:Qx,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:cg,emissivemap_fragment:lg,emissivemap_pars_fragment:dg,colorspace_fragment:ug,colorspace_pars_fragment:hg,envmap_fragment:fg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Ag,envmap_vertex:gg,fog_vertex:_g,fog_pars_vertex:vg,fog_fragment:Mg,fog_pars_fragment:yg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Pg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Dg,lights_fragment_maps:Fg,lights_fragment_end:Ug,lightprobes_pars_fragment:Og,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:zg,map_fragment:Gg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:e_,normal_pars_fragment:t_,normal_pars_vertex:n_,normal_vertex:i_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:a_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:c_,opaque_fragment:l_,packing:d_,premultiplied_alpha_fragment:u_,project_vertex:h_,dithering_fragment:f_,dithering_pars_fragment:p_,roughnessmap_fragment:m_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:__,shadowmap_vertex:v_,shadowmask_pars_fragment:M_,skinbase_vertex:y_,skinning_pars_vertex:b_,skinning_vertex:w_,skinnormal_vertex:S_,specularmap_fragment:E_,specularmap_pars_fragment:T_,tonemapping_fragment:A_,tonemapping_pars_fragment:R_,transmission_fragment:C_,transmission_pars_fragment:N_,uv_pars_fragment:P_,uv_pars_vertex:L_,uv_vertex:I_,worldpos_vertex:D_,background_vert:F_,background_frag:U_,backgroundCube_vert:O_,backgroundCube_frag:B_,cube_vert:k_,cube_frag:j_,depth_vert:z_,depth_frag:G_,distance_vert:H_,distance_frag:V_,equirect_vert:W_,equirect_frag:$_,linedashed_vert:X_,linedashed_frag:q_,meshbasic_vert:Y_,meshbasic_frag:K_,meshlambert_vert:Z_,meshlambert_frag:J_,meshmatcap_vert:Q_,meshmatcap_frag:ev,meshnormal_vert:tv,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:av,meshtoon_vert:ov,meshtoon_frag:cv,points_vert:lv,points_frag:dv,shadow_vert:uv,shadow_frag:hv,sprite_vert:fv,sprite_frag:pv},we={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},hn={basic:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:kt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:kt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Xe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:kt([we.points,we.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:kt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:kt([we.common,we.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:kt([we.sprite,we.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:kt([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:kt([we.lights,we.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};hn.physical={uniforms:kt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const or={r:0,b:0,g:0},mv=new mt,sh=new ze;sh.set(-1,0,0,0,1,0,0,0,1);function xv(n,e,t,i,s,r){const o=new Xe(0);let c=s===!0?0:1,l,d,u=null,p=0,f=null;function m(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){const b=w.backgroundBlurriness>0;S=e.get(S,b)}return S}function g(w){let S=!1;const b=m(w);b===null?x(o,c):b&&b.isColor&&(x(b,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,S){const b=m(S);b&&(b.isCubeTexture||b.mapping===kr)?(d===void 0&&(d=new ht(new vi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Yi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=b,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(sh),d.material.toneMapped=qe.getTransfer(b.colorSpace)!==it,(u!==b||p!==b.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,u=b,p=b.version,f=n.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ht(new es(2,2),new vn({name:"BackgroundMaterial",uniforms:Yi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(b.colorSpace)!==it,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,p=b.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function x(w,S){w.getRGB(or,Ju(n)),t.buffers.color.setClear(or.r,or.g,or.b,S,r)}function h(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),c=S,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,x(o,c)},render:g,addToRenderList:v,dispose:h}}function gv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function c(I,P,U,B,z){let Y=!1;const W=p(I,B,U,P);r!==W&&(r=W,d(r.object)),Y=m(I,B,U,z),Y&&g(I,B,U,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(I,P,U,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function d(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function p(I,P,U,B){const z=B.wireframe===!0;let Y=i[P.id];Y===void 0&&(Y={},i[P.id]=Y);const W=I.isInstancedMesh===!0?I.id:0;let ne=Y[W];ne===void 0&&(ne={},Y[W]=ne);let Z=ne[U.id];Z===void 0&&(Z={},ne[U.id]=Z);let he=Z[z];return he===void 0&&(he=f(l()),Z[z]=he),he}function f(I){const P=[],U=[],B=[];for(let z=0;z<t;z++)P[z]=0,U[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:I,attributes:{},index:null}}function m(I,P,U,B){const z=r.attributes,Y=P.attributes;let W=0;const ne=U.getAttributes();for(const Z in ne)if(ne[Z].location>=0){const pe=z[Z];let ge=Y[Z];if(ge===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),pe===void 0||pe.attribute!==ge||ge&&pe.data!==ge.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function g(I,P,U,B){const z={},Y=P.attributes;let W=0;const ne=U.getAttributes();for(const Z in ne)if(ne[Z].location>=0){let pe=Y[Z];pe===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor));const ge={};ge.attribute=pe,pe&&pe.data&&(ge.data=pe.data),z[Z]=ge,W++}r.attributes=z,r.attributesNum=W,r.index=B}function v(){const I=r.newAttributes;for(let P=0,U=I.length;P<U;P++)I[P]=0}function x(I){h(I,0)}function h(I,P){const U=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;U[I]=1,B[I]===0&&(n.enableVertexAttribArray(I),B[I]=1),z[I]!==P&&(n.vertexAttribDivisor(I,P),z[I]=P)}function w(){const I=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==I[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function S(I,P,U,B,z,Y,W){W===!0?n.vertexAttribIPointer(I,P,U,z,Y):n.vertexAttribPointer(I,P,U,B,z,Y)}function b(I,P,U,B){v();const z=B.attributes,Y=U.getAttributes(),W=P.defaultAttributeValues;for(const ne in Y){const Z=Y[ne];if(Z.location>=0){let he=z[ne];if(he===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(he=I.instanceColor)),he!==void 0){const pe=he.normalized,ge=he.itemSize,Oe=e.get(he);if(Oe===void 0)continue;const ye=Oe.buffer,Be=Oe.type,q=Oe.bytesPerElement,O=Be===n.INT||Be===n.UNSIGNED_INT||he.gpuType===xc;if(he.isInterleavedBufferAttribute){const K=he.data,ue=K.stride,Ae=he.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<Z.locationSize;ve++)h(Z.location+ve,K.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<Z.locationSize;ve++)x(Z.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let ve=0;ve<Z.locationSize;ve++)S(Z.location+ve,ge/Z.locationSize,Be,pe,ue*q,(Ae+ge/Z.locationSize*ve)*q,O)}else{if(he.isInstancedBufferAttribute){for(let K=0;K<Z.locationSize;K++)h(Z.location+K,he.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let K=0;K<Z.locationSize;K++)x(Z.location+K);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let K=0;K<Z.locationSize;K++)S(Z.location+K,ge/Z.locationSize,Be,pe,ge*q,ge/Z.locationSize*K*q,O)}}else if(W!==void 0){const pe=W[ne];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(Z.location,pe);break;case 3:n.vertexAttrib3fv(Z.location,pe);break;case 4:n.vertexAttrib4fv(Z.location,pe);break;default:n.vertexAttrib1fv(Z.location,pe)}}}}w()}function A(){T();for(const I in i){const P=i[I];for(const U in P){const B=P[U];for(const z in B){const Y=B[z];for(const W in Y)u(Y[W].object),delete Y[W];delete B[z]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;const P=i[I.id];for(const U in P){const B=P[U];for(const z in B){const Y=B[z];for(const W in Y)u(Y[W].object),delete Y[W];delete B[z]}}delete i[I.id]}function E(I){for(const P in i){const U=i[P];for(const B in U){const z=U[B];if(z[I.id]===void 0)continue;const Y=z[I.id];for(const W in Y)u(Y[W].object),delete Y[W];delete z[I.id]}}}function y(I){for(const P in i){const U=i[P],B=I.isInstancedMesh===!0?I.id:0,z=U[B];if(z!==void 0){for(const Y in z){const W=z[Y];for(const ne in W)u(W[ne].object),delete W[ne];delete z[Y]}delete U[B],Object.keys(U).length===0&&delete i[P]}}}function T(){C(),o=!0,r!==s&&(r=s,d(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:x,disableUnusedAttributes:w}}function _v(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function o(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function c(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let f=0;for(let m=0;m<u;m++)f+=d[m];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function vv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==sn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){const y=E===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==qt&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==fn&&!y)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=l(d);u!==d&&(ke("WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const p=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:b,maxSamples:A,samples:M}}function Mv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new si,c=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const m=p.length!==0||f||i!==0||s;return s=f,i=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=u(p,f,0)},this.setState=function(p,f,m){const g=p.clippingPlanes,v=p.clipIntersection,x=p.clipShadows,h=n.get(p);if(!s||g===null||g.length===0||r&&!x)r?u(null):d();else{const w=r?0:i,S=w*4;let b=h.clippingState||null;l.value=b,b=u(g,f,S,m);for(let A=0;A!==S;++A)b[A]=t[A];h.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,f,m,g){const v=p!==null?p.length:0;let x=null;if(v!==0){if(x=l.value,g!==!0||x===null){const h=m+v*4,w=f.matrixWorldInverse;c.getNormalMatrix(w),(x===null||x.length<h)&&(x=new Float32Array(h));for(let S=0,b=m;S!==v;++S,b+=4)o.copy(p[S]).applyMatrix4(w,c),o.normal.toArray(x,b),x[b+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}const $n=4,Hl=[.125,.215,.35,.446,.526,.582],ai=20,yv=256,ls=new th,Vl=new Xe;let Na=null,Pa=0,La=0,Ia=!1;const bv=new J;class Wl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:c=bv}=r;Na=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Na,Pa,La),this._renderer.xr.enabled=Ia,e.scissorTest=!1,Ui(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Na=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Ln,format:sn,colorSpace:Pr,depthBuffer:!1},s=$l(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wv(r)),this._blurMaterial=Ev(r,e,t),this._ggxMaterial=Sv(r,e,t)}return s}_compileMaterial(e){const t=new ht(new Bt,e);this._renderer.compile(t,ls)}_sceneToCubeUV(e,t,i,s,r){const l=new Ht(90,1,t,i),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,m=p.toneMapping;p.getClearColor(Vl),p.toneMapping=mn,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new vi,new Xn({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,x=v.material;let h=!1;const w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,h=!0):(x.color.copy(Vl),h=!0);for(let S=0;S<6;S++){const b=S%3;b===0?(l.up.set(0,d[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):b===1?(l.up.set(0,0,d[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,d[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));const A=this._cubeSize;Ui(s,b*A,S>2?A:0,A,A),p.setRenderTarget(s),h&&p.render(v,l),p.render(e,l)}p.toneMapping=m,p.autoClear=f,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===gi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=e;const l=this._cubeSize;Ui(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ls)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const l=o.uniforms,d=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),p=Math.sqrt(d*d-u*u),f=0+d*1.25,m=p*f,{_lodMax:g}=this,v=this._sizeLods[i],x=3*v*(i>g-$n?i-g+$n:0),h=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=g-t,Ui(r,x,h,3*v,2*v),s.setRenderTarget(r),s.render(c,ls),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Ui(e,x,h,3*v,2*v),s.setRenderTarget(e),s.render(c,ls)}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,c){const l=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");const u=3,p=this._lodMeshes[s];p.material=d;const f=d.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),v=r/g,x=isFinite(r)?1+Math.floor(u*v):ai;x>ai&&ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ai}`);const h=[];let w=0;for(let E=0;E<ai;++E){const y=E/v,T=Math.exp(-y*y/2);h.push(T),E===0?w+=T:E<x&&(w+=2*T)}for(let E=0;E<h.length;E++)h[E]=h[E]/w;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=h,f.latitudinal.value=o==="latitudinal",c&&(f.poleAxis.value=c);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const b=this._sizeLods[s],A=3*b*(s>S-$n?s-S+$n:0),M=4*(this._cubeSize-b);Ui(t,A,M,3*b,2*b),l.setRenderTarget(t),l.render(p,ls)}}function wv(n){const e=[],t=[],i=[];let s=n;const r=n-$n+1+Hl.length;for(let o=0;o<r;o++){const c=Math.pow(2,s);e.push(c);let l=1/c;o>n-$n?l=Hl[o-n+$n-1]:o===0&&(l=0),t.push(l);const d=1/(c-2),u=-d,p=1+d,f=[u,u,p,u,p,p,u,u,p,p,u,p],m=6,g=6,v=3,x=2,h=1,w=new Float32Array(v*g*m),S=new Float32Array(x*g*m),b=new Float32Array(h*g*m);for(let M=0;M<m;M++){const E=M%3*2/3-1,y=M>2?0:-1,T=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];w.set(T,v*g*M),S.set(f,x*g*M);const C=[M,M,M,M,M,M];b.set(C,h*g*M)}const A=new Bt;A.setAttribute("position",new zt(w,v)),A.setAttribute("uv",new zt(S,x)),A.setAttribute("faceIndex",new zt(b,h)),i.push(new ht(A,null)),s>$n&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function $l(n,e,t){const i=new xn(n,e,t);return i.texture.mapping=kr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ui(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Sv(n,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:yv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ev(n,e,t){const i=new Float32Array(ai),s=new J(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Xl(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ql(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Hr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class rh extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new vi(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Nn});r.uniforms.tEquirect.value=t;const o=new ht(s,r),c=t.minFilter;return t.minFilter===li&&(t.minFilter=Ut),new Px(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function Tv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?o(f):r(f)}function r(f){if(f&&f.isTexture){const m=f.mapping;if(m===na||m===ia)if(e.has(f)){const g=e.get(f).texture;return c(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const v=new rh(g.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",d),c(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){const m=f.mapping,g=m===na||m===ia,v=m===gi||m===Xi;if(g||v){let x=t.get(f);const h=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new Wl(n)),x=g?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{const w=f.image;return g&&w&&w.height>0||v&&w&&l(w)?(i===null&&(i=new Wl(n)),x=g?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function c(f,m){return m===na?f.mapping=gi:m===ia&&(f.mapping=Xi),f}function l(f){let m=0;const g=6;for(let v=0;v<g;v++)f[v]!==void 0&&m++;return m===g}function d(f){const m=f.target;m.removeEventListener("dispose",d);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(f){const m=f.target;m.removeEventListener("dispose",u);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Av(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function Rv(n,e,t,i){const s={},r=new WeakMap;function o(p){const f=p.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(p,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(p){const f=p.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function d(p){const f=[],m=p.index,g=p.attributes.position;let v=0;if(g===void 0)return;if(m!==null){const w=m.array;v=m.version;for(let S=0,b=w.length;S<b;S+=3){const A=w[S+0],M=w[S+1],E=w[S+2];f.push(A,M,M,E,E,A)}}else{const w=g.array;v=g.version;for(let S=0,b=w.length/3-1;S<b;S+=3){const A=S+0,M=S+1,E=S+2;f.push(A,M,M,E,E,A)}}const x=new(g.count>=65535?Xu:$u)(f,1);x.version=v;const h=r.get(p);h&&e.remove(h),r.set(p,x)}function u(p){const f=r.get(p);if(f){const m=p.index;m!==null&&f.version<m.version&&d(p)}else d(p);return r.get(p)}return{get:c,update:l,getWireframeAttribute:u}}function Cv(n,e,t){let i;function s(p){i=p}let r,o;function c(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),t.update(f,i,1)}function d(p,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,p*o,m),t.update(f,i,m))}function u(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,m);let v=0;for(let x=0;x<m;x++)v+=f[x];t.update(v,i,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=d,this.renderMultiDraw=u}function Nv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Pv(n,e,t){const i=new WeakMap,s=new pt;function r(o,c,l){const d=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0;let f=i.get(c);if(f===void 0||f.count!==p){let T=function(){E.dispose(),i.delete(c),c.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const m=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],h=c.morphAttributes.normal||[],w=c.morphAttributes.color||[];let S=0;m===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let b=c.attributes.position.count*S,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*A*4*p),E=new Gu(M,b,A,p);E.type=fn,E.needsUpdate=!0;const y=S*4;for(let C=0;C<p;C++){const I=x[C],P=h[C],U=w[C],B=b*A*4*C;for(let z=0;z<I.count;z++){const Y=z*y;m===!0&&(s.fromBufferAttribute(I,z),M[B+Y+0]=s.x,M[B+Y+1]=s.y,M[B+Y+2]=s.z,M[B+Y+3]=0),g===!0&&(s.fromBufferAttribute(P,z),M[B+Y+4]=s.x,M[B+Y+5]=s.y,M[B+Y+6]=s.z,M[B+Y+7]=0),v===!0&&(s.fromBufferAttribute(U,z),M[B+Y+8]=s.x,M[B+Y+9]=s.y,M[B+Y+10]=s.z,M[B+Y+11]=U.itemSize===4?s.w:1)}}f={count:p,texture:E,size:new Ke(b,A)},i.set(c,f),c.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<d.length;v++)m+=d[v];const g=c.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",d)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Lv(n,e,t,i,s){let r=new WeakMap;function o(d){const u=s.render.frame,p=d.geometry,f=e.get(d,p);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),r.get(d)!==u&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),r.set(d,u))),d.isSkinnedMesh){const m=d.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return f}function c(){r=new WeakMap}function l(d){const u=d.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}const Iv={[Tu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Cu]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Nu]:"CUSTOM_TONE_MAPPING"};function Dv(n,e,t,i,s,r){const o=new xn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new qi(e,t):void 0}),c=new xn(e,t,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Bt;l.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const d=new Tx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ht(l,d),p=new th(-1,1,1,-1,0,1);let f=null,m=null,g=!1,v,x=null,h=[],w=!1;this.setSize=function(S,b){o.setSize(S,b),c.setSize(S,b);for(let A=0;A<h.length;A++){const M=h[A];M.setSize&&M.setSize(S,b)}},this.setEffects=function(S){h=S,w=h.length>0&&h[0].isRenderPass===!0;const b=o.width,A=o.height;for(let M=0;M<h.length;M++){const E=h[M];E.setSize&&E.setSize(b,A)}},this.begin=function(S,b){if(g||S.toneMapping===mn&&h.length===0)return!1;if(x=b,b!==null){const A=b.width,M=b.height;(o.width!==A||o.height!==M)&&this.setSize(A,M)}return w===!1&&S.setRenderTarget(o),v=S.toneMapping,S.toneMapping=mn,!0},this.hasRenderPass=function(){return w},this.end=function(S,b){S.toneMapping=v,g=!0;let A=o,M=c;for(let E=0;E<h.length;E++){const y=h[E];if(y.enabled!==!1&&(y.render(S,M,A,b),y.needsSwap!==!1)){const T=A;A=M,M=T}}if(f!==S.outputColorSpace||m!==S.toneMapping){f=S.outputColorSpace,m=S.toneMapping,d.defines={},qe.getTransfer(f)===it&&(d.defines.SRGB_TRANSFER="");const E=Iv[m];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(x),S.render(u,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),c.dispose(),l.dispose(),d.dispose()}}const ah=new Ot,$o=new qi(1,1),oh=new Gu,ch=new sx,lh=new Yu,Yl=[],Kl=[],Zl=new Float32Array(16),Jl=new Float32Array(9),Ql=new Float32Array(4);function ts(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Yl[s];if(r===void 0&&(r=new Float32Array(s),Yl[s]=r),e!==0){i.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(r,c)}return r}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vr(n,e){let t=Kl[e];t===void 0&&(t=new Int32Array(e),Kl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Fv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function Bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function kv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Ql.set(i),n.uniformMatrix2fv(this.addr,!1,Ql),Rt(t,i)}}function jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Jl.set(i),n.uniformMatrix3fv(this.addr,!1,Jl),Rt(t,i)}}function zv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Zl.set(i),n.uniformMatrix4fv(this.addr,!1,Zl),Rt(t,i)}}function Gv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function Vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function $v(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function Kv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($o.compareFunction=t.isReversedDepthBuffer()?wc:bc,r=$o):r=ah,t.setTexture2D(e||r,s)}function Zv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ch,s)}function Jv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||lh,s)}function Qv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||oh,s)}function eM(n){switch(n){case 5126:return Fv;case 35664:return Uv;case 35665:return Ov;case 35666:return Bv;case 35674:return kv;case 35675:return jv;case 35676:return zv;case 5124:case 35670:return Gv;case 35667:case 35671:return Hv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return $v;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function tM(n,e){n.uniform1fv(this.addr,e)}function nM(n,e){const t=ts(e,this.size,2);n.uniform2fv(this.addr,t)}function iM(n,e){const t=ts(e,this.size,3);n.uniform3fv(this.addr,t)}function sM(n,e){const t=ts(e,this.size,4);n.uniform4fv(this.addr,t)}function rM(n,e){const t=ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function aM(n,e){const t=ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oM(n,e){const t=ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cM(n,e){n.uniform1iv(this.addr,e)}function lM(n,e){n.uniform2iv(this.addr,e)}function dM(n,e){n.uniform3iv(this.addr,e)}function uM(n,e){n.uniform4iv(this.addr,e)}function hM(n,e){n.uniform1uiv(this.addr,e)}function fM(n,e){n.uniform2uiv(this.addr,e)}function pM(n,e){n.uniform3uiv(this.addr,e)}function mM(n,e){n.uniform4uiv(this.addr,e)}function xM(n,e,t){const i=this.cache,s=e.length,r=Vr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$o:o=ah;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function gM(n,e,t){const i=this.cache,s=e.length,r=Vr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ch,r[o])}function _M(n,e,t){const i=this.cache,s=e.length,r=Vr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lh,r[o])}function vM(n,e,t){const i=this.cache,s=e.length,r=Vr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||oh,r[o])}function MM(n){switch(n){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return sM;case 35674:return rM;case 35675:return aM;case 35676:return oM;case 5124:case 35670:return cM;case 35667:case 35671:return lM;case 35668:case 35672:return dM;case 35669:case 35673:return uM;case 5125:return hM;case 36294:return fM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return vM}}class yM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eM(t.type)}}class bM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MM(t.type)}}class wM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const c=s[r];c.setValue(e,t[c.id],i)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function ed(n,e){n.seq.push(e),n.map[e.id]=e}function SM(n,e,t){const i=n.name,s=i.length;for(Da.lastIndex=0;;){const r=Da.exec(i),o=Da.lastIndex;let c=r[1];const l=r[2]==="]",d=r[3];if(l&&(c=c|0),d===void 0||d==="["&&o+2===s){ed(t,d===void 0?new yM(c,n,e):new bM(c,n,e));break}else{let p=t.map[c];p===void 0&&(p=new wM(c),ed(t,p)),t=p}}}class yr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=e.getActiveUniform(t,o),l=e.getUniformLocation(t,c.name);SM(c,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const c=t[r],l=i[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function td(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const EM=37297;let TM=0;function AM(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const nd=new ze;function RM(n){qe._getMatrix(nd,qe.workingColorSpace,n);const e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case Lr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function id(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+AM(n.getShaderSource(e),c)}else return r}function CM(n,e){const t=RM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const NM={[Tu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[Cu]:"ACESFilmic",[Pu]:"AgX",[Lu]:"Neutral",[Nu]:"Custom"};function PM(n,e){const t=NM[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new J;function LM(){qe.getLuminanceCoefficients(cr);const n=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function DM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function FM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function vs(n){return n!==""}function sd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(n){return n.replace(UM,BM)}const OM=new Map;function BM(n,e){let t=He[e];if(t===void 0){const i=OM.get(e);if(i!==void 0)t=He[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Xo(t)}const kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(n){return n.replace(kM,jM)}function jM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const zM={[xr]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function GM(n){return zM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const HM={[gi]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE",[kr]:"ENVMAP_TYPE_CUBE_UV"};function VM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":HM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const WM={[Xi]:"ENVMAP_MODE_REFRACTION"};function $M(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":WM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const XM={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[O0]:"ENVMAP_BLENDING_MIX",[B0]:"ENVMAP_BLENDING_ADD"};function qM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":XM[n.combine]||"ENVMAP_BLENDING_NONE"}function YM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function KM(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const l=GM(t),d=VM(t),u=$M(t),p=qM(t),f=YM(t),m=IM(t),g=DM(r),v=s.createProgram();let x,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),h.length>0&&(h+=`
`)):(x=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),h=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?He.tonemapping_pars_fragment:"",t.toneMapping!==mn?PM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,CM("linearToOutputTexel",t.outputColorSpace),LM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=Xo(o),o=sd(o,t),o=rd(o,t),c=Xo(c),c=sd(c,t),c=rd(c,t),o=ad(o),c=ad(c),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const S=w+x+o,b=w+h+c,A=td(s,s.VERTEX_SHADER,S),M=td(s,s.FRAGMENT_SHADER,b);s.attachShader(v,A),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(I){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(M)||"",z=P.trim(),Y=U.trim(),W=B.trim();let ne=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,M);else{const he=id(s,A,"vertex"),pe=id(s,M,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+he+`
`+pe)}else z!==""?ke("WebGLProgram: Program Info Log:",z):(Y===""||W==="")&&(Z=!1);Z&&(I.diagnostics={runnable:ne,programLog:z,vertexShader:{log:Y,prefix:x},fragmentShader:{log:W,prefix:h}})}s.deleteShader(A),s.deleteShader(M),y=new yr(s,v),T=FM(s,v)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,EM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=TM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=M,this}let ZM=0;class JM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new QM(e),t.set(e,i)),i}}class QM{constructor(e){this.id=ZM++,this.code=e,this.usedTimes=0}}function ey(n){return n===_i||n===Cr||n===Nr}function ty(n,e,t,i,s,r){const o=new Hu,c=new JM,l=new Set,d=[],u=new Map,p=i.logarithmicDepthBuffer;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,T,C,I,P,U){const B=I.fog,z=P.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ne=e.get(y.envMap||Y,W),Z=ne&&ne.mapping===kr?ne.image.height:null,he=m[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&ke("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const pe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ge=pe!==void 0?pe.length:0;let Oe=0;z.morphAttributes.position!==void 0&&(Oe=1),z.morphAttributes.normal!==void 0&&(Oe=2),z.morphAttributes.color!==void 0&&(Oe=3);let ye,Be,q,O;if(he){const Ne=hn[he];ye=Ne.vertexShader,Be=Ne.fragmentShader}else{ye=y.vertexShader,Be=y.fragmentShader;const Ne=c.getVertexShaderStage(y),gt=c.getFragmentShaderStage(y);c.update(y,Ne,gt),q=Ne.id,O=gt.id}const K=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ae=P.isInstancedMesh===!0,ve=P.isBatchedMesh===!0,Fe=!!y.map,je=!!y.matcap,Ze=!!ne,$e=!!y.aoMap,Ve=!!y.lightMap,ut=!!y.bumpMap&&y.wireframe===!1,ft=!!y.normalMap,xt=!!y.displacementMap,vt=!!y.emissiveMap,ct=!!y.metalnessMap,xe=!!y.roughnessMap,L=y.anisotropy>0,ce=y.clearcoat>0,re=y.dispersion>0,R=y.iridescence>0,_=y.sheen>0,F=y.transmission>0,k=L&&!!y.anisotropyMap,G=ce&&!!y.clearcoatMap,Q=ce&&!!y.clearcoatNormalMap,$=ce&&!!y.clearcoatRoughnessMap,j=R&&!!y.iridescenceMap,V=R&&!!y.iridescenceThicknessMap,se=_&&!!y.sheenColorMap,de=_&&!!y.sheenRoughnessMap,ae=!!y.specularMap,oe=!!y.specularColorMap,me=!!y.specularIntensityMap,be=F&&!!y.transmissionMap,Le=F&&!!y.thicknessMap,H=!!y.gradientMap,Me=!!y.alphaMap,le=y.alphaTest>0,_e=!!y.alphaHash,Te=!!y.extensions;let fe=mn;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(fe=n.toneMapping);const Ie={shaderID:he,shaderType:y.type,shaderName:y.name,vertexShader:ye,fragmentShader:Be,defines:y.defines,customVertexShaderID:q,customFragmentShaderID:O,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ve,batchingColor:ve&&P._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&P.instanceColor!==null,instancingMorph:Ae&&P.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:je,envMap:Ze,envMapMode:Ze&&ne.mapping,envMapCubeUVHeight:Z,aoMap:$e,lightMap:Ve,bumpMap:ut,normalMap:ft,displacementMap:xt,emissiveMap:vt,normalMapObjectSpace:ft&&y.normalMapType===z0,normalMapTangentSpace:ft&&y.normalMapType===Ho,packedNormalMap:ft&&y.normalMapType===Ho&&ey(y.normalMap.format),metalnessMap:ct,roughnessMap:xe,anisotropy:L,anisotropyMap:k,clearcoat:ce,clearcoatMap:G,clearcoatNormalMap:Q,clearcoatRoughnessMap:$,dispersion:re,iridescence:R,iridescenceMap:j,iridescenceThicknessMap:V,sheen:_,sheenColorMap:se,sheenRoughnessMap:de,specularMap:ae,specularColorMap:oe,specularIntensityMap:me,transmission:F,transmissionMap:be,thicknessMap:Le,gradientMap:H,opaque:y.transparent===!1&&y.blending===ki&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:le,alphaHash:_e,combine:y.combine,mapUv:Fe&&g(y.map.channel),aoMapUv:$e&&g(y.aoMap.channel),lightMapUv:Ve&&g(y.lightMap.channel),bumpMapUv:ut&&g(y.bumpMap.channel),normalMapUv:ft&&g(y.normalMap.channel),displacementMapUv:xt&&g(y.displacementMap.channel),emissiveMapUv:vt&&g(y.emissiveMap.channel),metalnessMapUv:ct&&g(y.metalnessMap.channel),roughnessMapUv:xe&&g(y.roughnessMap.channel),anisotropyMapUv:k&&g(y.anisotropyMap.channel),clearcoatMapUv:G&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Q&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:V&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&g(y.sheenRoughnessMap.channel),specularMapUv:ae&&g(y.specularMap.channel),specularColorMapUv:oe&&g(y.specularColorMap.channel),specularIntensityMapUv:me&&g(y.specularIntensityMap.channel),transmissionMapUv:be&&g(y.transmissionMap.channel),thicknessMapUv:Le&&g(y.thicknessMap.channel),alphaMapUv:Me&&g(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ft||L),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Fe||Me),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&ft===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&qe.getTransfer(y.map.colorSpace)===it,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&qe.getTransfer(y.emissiveMap.colorSpace)===it,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===En,flipSided:y.side===Vt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function x(y){const T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)T.push(C),T.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(h(T,y),w(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function h(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function w(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){const T=m[y.type];let C;if(T){const I=hn[T];C=wx.clone(I.uniforms)}else C=y.uniforms;return C}function b(y,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new KM(n,T,y,s),d.push(C),u.set(T,C)),C}function A(y){if(--y.usedTimes===0){const T=d.indexOf(y);d[T]=d[d.length-1],d.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){c.remove(y)}function E(){c.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:A,releaseShaderCache:M,programs:d,dispose:E}}function ny(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,l){n.get(o)[c]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function iy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function cd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ld(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function c(f,m,g,v,x,h){let w=n[e];return w===void 0?(w={id:f.id,object:f,geometry:m,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:x,group:h},n[e]=w):(w.id=f.id,w.object=f,w.geometry=m,w.material=g,w.materialVariant=o(f),w.groupOrder=v,w.renderOrder=f.renderOrder,w.z=x,w.group=h),e++,w}function l(f,m,g,v,x,h){const w=c(f,m,g,v,x,h);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function d(f,m,g,v,x,h){const w=c(f,m,g,v,x,h);g.transmission>0?i.unshift(w):g.transparent===!0?s.unshift(w):t.unshift(w)}function u(f,m,g){t.length>1&&t.sort(f||iy),i.length>1&&i.sort(m||cd),s.length>1&&s.sort(m||cd),g&&(t.reverse(),i.reverse(),s.reverse())}function p(){for(let f=e,m=n.length;f<m;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:d,finish:p,sort:u}}function sy(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ld,n.set(i,[o])):s>=r.length?(o=new ld,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ry(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Xe};break;case"SpotLight":t={position:new J,direction:new J,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function ay(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let oy=0;function cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ly(n){const e=new ry,t=ay(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new J);const s=new J,r=new mt,o=new mt;function c(d){let u=0,p=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,g=0,v=0,x=0,h=0,w=0,S=0,b=0,A=0,M=0,E=0;d.sort(cy);for(let T=0,C=d.length;T<C;T++){const I=d[T],P=I.color,U=I.intensity,B=I.distance;let z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_i?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=P.r*U,p+=P.g*U,f+=P.b*U;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(I.sh.coefficients[Y],U);E++}else if(I.isDirectionalLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=Y,m++}else if(I.isSpotLight){const Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(P).multiplyScalar(U),Y.distance=B,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,i.spot[v]=Y;const W=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,W.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[v]=W.matrix,I.castShadow){const ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=z,b++}v++}else if(I.isRectAreaLight){const Y=e.get(I);Y.color.copy(P).multiplyScalar(U),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=Y,x++}else if(I.isPointLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){const W=I.shadow,ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,ne.shadowCameraNear=W.camera.near,ne.shadowCameraFar=W.camera.far,i.pointShadow[g]=ne,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=Y,g++}else if(I.isHemisphereLight){const Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(U),Y.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[h]=Y,h++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;const y=i.hash;(y.directionalLength!==m||y.pointLength!==g||y.spotLength!==v||y.rectAreaLength!==x||y.hemiLength!==h||y.numDirectionalShadows!==w||y.numPointShadows!==S||y.numSpotShadows!==b||y.numSpotMaps!==A||y.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=x,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=b+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,y.directionalLength=m,y.pointLength=g,y.spotLength=v,y.rectAreaLength=x,y.hemiLength=h,y.numDirectionalShadows=w,y.numPointShadows=S,y.numSpotShadows=b,y.numSpotMaps=A,y.numLightProbes=E,i.version=oy++)}function l(d,u){let p=0,f=0,m=0,g=0,v=0;const x=u.matrixWorldInverse;for(let h=0,w=d.length;h<w;h++){const S=d[h];if(S.isDirectionalLight){const b=i.directional[p];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),p++}else if(S.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),m++}else if(S.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(x),v++}}}return{setup:c,setupView:l,state:i}}function dd(n){const e=new ly(n),t=[],i=[],s=[];function r(f){p.camera=f,t.length=0,i.length=0,s.length=0}function o(f){t.push(f)}function c(f){i.push(f)}function l(f){s.push(f)}function d(){e.setup(t)}function u(f){e.setupView(t,f)}const p={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:d,setupLightsView:u,pushLight:o,pushShadow:c,pushLightProbeGrid:l}}function dy(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let c;return o===void 0?(c=new dd(n),e.set(s,[c])):r>=o.length?(c=new dd(n),o.push(c)):c=o[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}const uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fy=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],py=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],ud=new mt,ds=new J,Fa=new J;function my(n,e,t){let i=new Ec;const s=new Ke,r=new Ke,o=new pt,c=new Ax,l=new Rx,d={},u=t.maxTextureSize,p={[qn]:Vt,[Vt]:qn,[En]:En},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:uy,fragmentShader:hy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let h=this.type;this.render=function(M,E,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===_0&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=xr);const T=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Nn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=h!==this.type;U&&E.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=M.length;B<z;B++){const Y=M[B],W=Y.shadow;if(W===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ne=W.getFrameExtents();s.multiply(ne),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y));const Z=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===_s){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new xn(s.x,s.y,{format:_i,type:Ln,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new qi(s.x,s.y,fn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=In,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt}else Y.isPointLight?(W.map=new rh(s.x),W.map.depthTexture=new yx(s.x,_n)):(W.map=new xn(s.x,s.y),W.map.depthTexture=new qi(s.x,s.y,_n)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=In,this.type===xr?(W.map.depthTexture.compareFunction=Z?wc:bc,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt);W.camera.updateProjectionMatrix()}const he=W.map.isWebGLCubeRenderTarget?6:1;for(let pe=0;pe<he;pe++){if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(W.map),n.clear());const ge=W.getViewport(pe);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),P.viewport(o)}if(Y.isPointLight){const ge=W.camera,Oe=W.matrix,ye=Y.distance||ge.far;ye!==ge.far&&(ge.far=ye,ge.updateProjectionMatrix()),ds.setFromMatrixPosition(Y.matrixWorld),ge.position.copy(ds),Fa.copy(ge.position),Fa.add(fy[pe]),ge.up.copy(py[pe]),ge.lookAt(Fa),ge.updateMatrixWorld(),Oe.makeTranslation(-ds.x,-ds.y,-ds.z),ud.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ud,ge.coordinateSystem,ge.reversedDepth)}else W.updateMatrices(Y);i=W.getFrustum(),b(E,y,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===_s&&w(W,y),W.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(T,C,I)};function w(M,E){const y=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xn(s.x,s.y,{format:_i,type:Ln})),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,y,f,v,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,y,m,v,null)}function S(M,E,y,T){let C=null;const I=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)C=I;else if(C=y.isPointLight===!0?l:c,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=C.uuid,U=E.uuid;let B=d[P];B===void 0&&(B={},d[P]=B);let z=B[U];z===void 0&&(z=C.clone(),B[U]=z,E.addEventListener("dispose",A)),C=z}if(C.visible=E.visible,C.wireframe=E.wireframe,T===_s?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:p[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const P=n.properties.get(C);P.light=y}return C}function b(M,E,y,T,C){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===_s)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);const U=e.update(M),B=M.material;if(Array.isArray(B)){const z=U.groups;for(let Y=0,W=z.length;Y<W;Y++){const ne=z[Y],Z=B[ne.materialIndex];if(Z&&Z.visible){const he=S(M,Z,T,C);M.onBeforeShadow(n,M,E,y,U,he,ne),n.renderBufferDirect(y,null,U,he,M,ne),M.onAfterShadow(n,M,E,y,U,he,ne)}}}else if(B.visible){const z=S(M,B,T,C);M.onBeforeShadow(n,M,E,y,U,z,null),n.renderBufferDirect(y,null,U,z,M,null),M.onAfterShadow(n,M,E,y,U,z,null)}}const P=M.children;for(let U=0,B=P.length;U<B;U++)b(P[U],E,y,T,C)}function A(M){M.target.removeEventListener("dispose",A);for(const y in d){const T=d[y],C=M.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function xy(n,e){function t(){let H=!1;const Me=new pt;let le=null;const _e=new pt(0,0,0,0);return{setMask:function(Te){le!==Te&&!H&&(n.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){H=Te},setClear:function(Te,fe,Ie,Ne,gt){gt===!0&&(Te*=Ne,fe*=Ne,Ie*=Ne),Me.set(Te,fe,Ie,Ne),_e.equals(Me)===!1&&(n.clearColor(Te,fe,Ie,Ne),_e.copy(Me))},reset:function(){H=!1,le=null,_e.set(-1,0,0,0)}}}function i(){let H=!1,Me=!1,le=null,_e=null,Te=null;return{setReversed:function(fe){if(Me!==fe){const Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Me=fe;const Ne=Te;Te=null,this.setClear(Ne)}},getReversed:function(){return Me},setTest:function(fe){fe?K(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(fe){le!==fe&&!H&&(n.depthMask(fe),le=fe)},setFunc:function(fe){if(Me&&(fe=Z0[fe]),_e!==fe){switch(fe){case io:n.depthFunc(n.NEVER);break;case so:n.depthFunc(n.ALWAYS);break;case ro:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case ao:n.depthFunc(n.EQUAL);break;case oo:n.depthFunc(n.GEQUAL);break;case co:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=fe}},setLocked:function(fe){H=fe},setClear:function(fe){Te!==fe&&(Te=fe,Me&&(fe=1-fe),n.clearDepth(fe))},reset:function(){H=!1,le=null,_e=null,Te=null,Me=!1}}}function s(){let H=!1,Me=null,le=null,_e=null,Te=null,fe=null,Ie=null,Ne=null,gt=null;return{setTest:function(lt){H||(lt?K(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(lt){Me!==lt&&!H&&(n.stencilMask(lt),Me=lt)},setFunc:function(lt,an,on){(le!==lt||_e!==an||Te!==on)&&(n.stencilFunc(lt,an,on),le=lt,_e=an,Te=on)},setOp:function(lt,an,on){(fe!==lt||Ie!==an||Ne!==on)&&(n.stencilOp(lt,an,on),fe=lt,Ie=an,Ne=on)},setLocked:function(lt){H=lt},setClear:function(lt){gt!==lt&&(n.clearStencil(lt),gt=lt)},reset:function(){H=!1,Me=null,le=null,_e=null,Te=null,fe=null,Ie=null,Ne=null,gt=null}}}const r=new t,o=new i,c=new s,l=new WeakMap,d=new WeakMap;let u={},p={},f={},m=new WeakMap,g=[],v=null,x=!1,h=null,w=null,S=null,b=null,A=null,M=null,E=null,y=new Xe(0,0,0),T=0,C=!1,I=null,P=null,U=null,B=null,z=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ne=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=ne>=2);let he=null,pe={};const ge=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ye=new pt().fromArray(ge),Be=new pt().fromArray(Oe);function q(H,Me,le,_e){const Te=new Uint8Array(4),fe=n.createTexture();n.bindTexture(H,fe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<le;Ie++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Me+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return fe}const O={};O[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),K(n.DEPTH_TEST),o.setFunc($i),ut(!1),ft(hl),K(n.CULL_FACE),$e(Nn);function K(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function ue(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Ae(H,Me){return f[H]!==Me?(n.bindFramebuffer(H,Me),f[H]=Me,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function ve(H,Me){let le=g,_e=!1;if(H){le=m.get(Me),le===void 0&&(le=[],m.set(Me,le));const Te=H.textures;if(le.length!==Te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ie=Te.length;fe<Ie;fe++)le[fe]=n.COLOR_ATTACHMENT0+fe;le.length=Te.length,_e=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,_e=!0);_e&&n.drawBuffers(le)}function Fe(H){return v!==H?(n.useProgram(H),v=H,!0):!1}const je={[ri]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[y0]:n.FUNC_REVERSE_SUBTRACT};je[b0]=n.MIN,je[w0]=n.MAX;const Ze={[S0]:n.ZERO,[E0]:n.ONE,[T0]:n.SRC_COLOR,[to]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[N0]:n.DST_COLOR,[R0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[no]:n.ONE_MINUS_SRC_ALPHA,[P0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[D0]:n.ONE_MINUS_CONSTANT_COLOR,[F0]:n.CONSTANT_ALPHA,[U0]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(H,Me,le,_e,Te,fe,Ie,Ne,gt,lt){if(H===Nn){x===!0&&(ue(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),H!==v0){if(H!==h||lt!==C){if((w!==ri||A!==ri)&&(n.blendEquation(n.FUNC_ADD),w=ri,A=ri),lt)switch(H){case ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFunc(n.ONE,n.ONE);break;case fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",H);break}else switch(H){case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",H);break}S=null,b=null,M=null,E=null,y.set(0,0,0),T=0,h=H,C=lt}return}Te=Te||Me,fe=fe||le,Ie=Ie||_e,(Me!==w||Te!==A)&&(n.blendEquationSeparate(je[Me],je[Te]),w=Me,A=Te),(le!==S||_e!==b||fe!==M||Ie!==E)&&(n.blendFuncSeparate(Ze[le],Ze[_e],Ze[fe],Ze[Ie]),S=le,b=_e,M=fe,E=Ie),(Ne.equals(y)===!1||gt!==T)&&(n.blendColor(Ne.r,Ne.g,Ne.b,gt),y.copy(Ne),T=gt),h=H,C=!1}function Ve(H,Me){H.side===En?ue(n.CULL_FACE):K(n.CULL_FACE);let le=H.side===Vt;Me&&(le=!le),ut(le),H.blending===ki&&H.transparent===!1?$e(Nn):$e(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const _e=H.stencilWrite;c.setTest(_e),_e&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),vt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){I!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),I=H)}function ft(H){H!==x0?(K(n.CULL_FACE),H!==P&&(H===hl?n.cullFace(n.BACK):H===g0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),P=H}function xt(H){H!==U&&(W&&n.lineWidth(H),U=H)}function vt(H,Me,le){H?(K(n.POLYGON_OFFSET_FILL),(B!==Me||z!==le)&&(B=Me,z=le,o.getReversed()&&(Me=-Me),n.polygonOffset(Me,le))):ue(n.POLYGON_OFFSET_FILL)}function ct(H){H?K(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function xe(H){H===void 0&&(H=n.TEXTURE0+Y-1),he!==H&&(n.activeTexture(H),he=H)}function L(H,Me,le){le===void 0&&(he===null?le=n.TEXTURE0+Y-1:le=he);let _e=pe[le];_e===void 0&&(_e={type:void 0,texture:void 0},pe[le]=_e),(_e.type!==H||_e.texture!==Me)&&(he!==le&&(n.activeTexture(le),he=le),n.bindTexture(H,Me||O[H]),_e.type=H,_e.texture=Me)}function ce(){const H=pe[he];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function _(){try{n.texSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function F(){try{n.texSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function k(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function G(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function Q(){try{n.texStorage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function $(){try{n.texStorage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function j(){try{n.texImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function V(){try{n.texImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function se(H){return p[H]!==void 0?p[H]:n.getParameter(H)}function de(H,Me){p[H]!==Me&&(n.pixelStorei(H,Me),p[H]=Me)}function ae(H){ye.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function oe(H){Be.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Be.copy(H))}function me(H,Me){let le=d.get(Me);le===void 0&&(le=new WeakMap,d.set(Me,le));let _e=le.get(H);_e===void 0&&(_e=n.getUniformBlockIndex(Me,H.name),le.set(H,_e))}function be(H,Me){const _e=d.get(Me).get(H);l.get(Me)!==_e&&(n.uniformBlockBinding(Me,_e,H.__bindingPointIndex),l.set(Me,_e))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},he=null,pe={},f={},m=new WeakMap,g=[],v=null,x=!1,h=null,w=null,S=null,b=null,A=null,M=null,E=null,y=new Xe(0,0,0),T=0,C=!1,I=null,P=null,U=null,B=null,z=null,ye.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:K,disable:ue,bindFramebuffer:Ae,drawBuffers:ve,useProgram:Fe,setBlending:$e,setMaterial:Ve,setFlipSided:ut,setCullFace:ft,setLineWidth:xt,setPolygonOffset:vt,setScissorTest:ct,activeTexture:xe,bindTexture:L,unbindTexture:ce,compressedTexImage2D:re,compressedTexImage3D:R,texImage2D:j,texImage3D:V,pixelStorei:de,getParameter:se,updateUBOMapping:me,uniformBlockBinding:be,texStorage2D:Q,texStorage3D:$,texSubImage2D:_,texSubImage3D:F,compressedTexSubImage2D:k,compressedTexSubImage3D:G,scissor:ae,viewport:oe,reset:Le}}function gy(n,e,t,i,s,r,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ke,u=new WeakMap,p=new Set;let f;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,_){return g?new OffscreenCanvas(R,_):Ir("canvas")}function x(R,_,F){let k=1;const G=re(R);if((G.width>F||G.height>F)&&(k=F/Math.max(G.width,G.height)),k<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(k*G.width),$=Math.floor(k*G.height);f===void 0&&(f=v(Q,$));const j=_?v(Q,$):f;return j.width=Q,j.height=$,j.getContext("2d").drawImage(R,0,0,Q,$),ke("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+Q+"x"+$+")."),j}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),R;return R}function h(R){return R.generateMipmaps}function w(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,_,F,k,G,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $;k&&($=e.get("EXT_texture_norm16"),$||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===n.RED&&(F===n.FLOAT&&(j=n.R32F),F===n.HALF_FLOAT&&(j=n.R16F),F===n.UNSIGNED_BYTE&&(j=n.R8),F===n.UNSIGNED_SHORT&&$&&(j=$.R16_EXT),F===n.SHORT&&$&&(j=$.R16_SNORM_EXT)),_===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(j=n.R8UI),F===n.UNSIGNED_SHORT&&(j=n.R16UI),F===n.UNSIGNED_INT&&(j=n.R32UI),F===n.BYTE&&(j=n.R8I),F===n.SHORT&&(j=n.R16I),F===n.INT&&(j=n.R32I)),_===n.RG&&(F===n.FLOAT&&(j=n.RG32F),F===n.HALF_FLOAT&&(j=n.RG16F),F===n.UNSIGNED_BYTE&&(j=n.RG8),F===n.UNSIGNED_SHORT&&$&&(j=$.RG16_EXT),F===n.SHORT&&$&&(j=$.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(j=n.RG8UI),F===n.UNSIGNED_SHORT&&(j=n.RG16UI),F===n.UNSIGNED_INT&&(j=n.RG32UI),F===n.BYTE&&(j=n.RG8I),F===n.SHORT&&(j=n.RG16I),F===n.INT&&(j=n.RG32I)),_===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(j=n.RGB8UI),F===n.UNSIGNED_SHORT&&(j=n.RGB16UI),F===n.UNSIGNED_INT&&(j=n.RGB32UI),F===n.BYTE&&(j=n.RGB8I),F===n.SHORT&&(j=n.RGB16I),F===n.INT&&(j=n.RGB32I)),_===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),F===n.UNSIGNED_INT&&(j=n.RGBA32UI),F===n.BYTE&&(j=n.RGBA8I),F===n.SHORT&&(j=n.RGBA16I),F===n.INT&&(j=n.RGBA32I)),_===n.RGB&&(F===n.UNSIGNED_SHORT&&$&&(j=$.RGB16_EXT),F===n.SHORT&&$&&(j=$.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),_===n.RGBA){const V=Q?Lr:qe.getTransfer(G);F===n.FLOAT&&(j=n.RGBA32F),F===n.HALF_FLOAT&&(j=n.RGBA16F),F===n.UNSIGNED_BYTE&&(j=V===it?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&$&&(j=$.RGBA16_EXT),F===n.SHORT&&$&&(j=$.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function A(R,_){let F;return R?_===null||_===_n||_===Ts?F=n.DEPTH24_STENCIL8:_===fn?F=n.DEPTH32F_STENCIL8:_===Es&&(F=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===_n||_===Ts?F=n.DEPTH_COMPONENT24:_===fn?F=n.DEPTH_COMPONENT32F:_===Es&&(F=n.DEPTH_COMPONENT16),F}function M(R,_){return h(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Ut?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function E(R){const _=R.target;_.removeEventListener("dispose",E),T(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&p.delete(_)}function y(R){const _=R.target;_.removeEventListener("dispose",y),I(_)}function T(R){const _=i.get(R);if(_.__webglInit===void 0)return;const F=R.source,k=m.get(F);if(k){const G=k[_.__cacheKey];G.usedTimes--,G.usedTimes===0&&C(R),Object.keys(k).length===0&&m.delete(F)}i.remove(R)}function C(R){const _=i.get(R);n.deleteTexture(_.__webglTexture);const F=R.source,k=m.get(F);delete k[_.__cacheKey],o.memory.textures--}function I(R){const _=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(_.__webglFramebuffer[k]))for(let G=0;G<_.__webglFramebuffer[k].length;G++)n.deleteFramebuffer(_.__webglFramebuffer[k][G]);else n.deleteFramebuffer(_.__webglFramebuffer[k]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[k])}else{if(Array.isArray(_.__webglFramebuffer))for(let k=0;k<_.__webglFramebuffer.length;k++)n.deleteFramebuffer(_.__webglFramebuffer[k]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let k=0;k<_.__webglColorRenderbuffer.length;k++)_.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[k]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=R.textures;for(let k=0,G=F.length;k<G;k++){const Q=i.get(F[k]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(F[k])}i.remove(R)}let P=0;function U(){P=0}function B(){return P}function z(R){P=R}function Y(){const R=P;return R>=s.maxTextures&&ke("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function W(R){const _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function ne(R,_){const F=i.get(R);if(R.isVideoTexture&&L(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){const k=R.image;if(k===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(F,R,_);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+_)}function Z(R,_){const F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ue(F,R,_);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+_)}function he(R,_){const F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ue(F,R,_);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+_)}function pe(R,_){const F=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){Ae(F,R,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+_)}const ge={[uo]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[ho]:n.MIRRORED_REPEAT},Oe={[Pt]:n.NEAREST,[k0]:n.NEAREST_MIPMAP_NEAREST,[ks]:n.NEAREST_MIPMAP_LINEAR,[Ut]:n.LINEAR,[sa]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},ye={[G0]:n.NEVER,[X0]:n.ALWAYS,[H0]:n.LESS,[bc]:n.LEQUAL,[V0]:n.EQUAL,[wc]:n.GEQUAL,[W0]:n.GREATER,[$0]:n.NOTEQUAL};function Be(R,_){if(_.type===fn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ut||_.magFilter===sa||_.magFilter===ks||_.magFilter===li||_.minFilter===Ut||_.minFilter===sa||_.minFilter===ks||_.minFilter===li)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ge[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ge[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ge[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Oe[_.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Oe[_.minFilter]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ye[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Pt||_.minFilter!==ks&&_.minFilter!==li||_.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function q(R,_){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",E));const k=_.source;let G=m.get(k);G===void 0&&(G={},m.set(k,G));const Q=W(_);if(Q!==R.__cacheKey){G[Q]===void 0&&(G[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),G[Q].usedTimes++;const $=G[R.__cacheKey];$!==void 0&&(G[R.__cacheKey].usedTimes--,$.usedTimes===0&&C(_)),R.__cacheKey=Q,R.__webglTexture=G[Q].texture}return F}function O(R,_,F){return Math.floor(Math.floor(R/F)/_)}function K(R,_,F,k){const Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,F,k,_.data);else{Q.sort((de,ae)=>de.start-ae.start);let $=0;for(let de=1;de<Q.length;de++){const ae=Q[$],oe=Q[de],me=ae.start+ae.count,be=O(oe.start,_.width,4),Le=O(ae.start,_.width,4);oe.start<=me+1&&be===Le&&O(oe.start+oe.count-1,_.width,4)===be?ae.count=Math.max(ae.count,oe.start+oe.count-ae.start):(++$,Q[$]=oe)}Q.length=$+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),V=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let de=0,ae=Q.length;de<ae;de++){const oe=Q[de],me=Math.floor(oe.start/4),be=Math.ceil(oe.count/4),Le=me%_.width,H=Math.floor(me/_.width),Me=be,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,Le,H,Me,le,F,k,_.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function ue(R,_,F){let k=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(k=n.TEXTURE_3D);const G=q(R,_),Q=_.source;t.bindTexture(k,R.__webglTexture,n.TEXTURE0+F);const $=i.get(Q);if(Q.version!==$.__version||G===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const le=qe.getPrimaries(qe.workingColorSpace),_e=_.colorSpace===Vn?null:qe.getPrimaries(_.colorSpace),Te=_.colorSpace===Vn||le===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let V=x(_.image,!1,s.maxTextureSize);V=ce(_,V);const se=r.convert(_.format,_.colorSpace),de=r.convert(_.type);let ae=b(_.internalFormat,se,de,_.normalized,_.colorSpace,_.isVideoTexture);Be(k,_);let oe;const me=_.mipmaps,be=_.isVideoTexture!==!0,Le=$.__version===void 0||G===!0,H=Q.dataReady,Me=M(_,V);if(_.isDepthTexture)ae=A(_.format===di,_.type),Le&&(be?t.texStorage2D(n.TEXTURE_2D,1,ae,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,ae,V.width,V.height,0,se,de,null));else if(_.isDataTexture)if(me.length>0){be&&Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,me[0].width,me[0].height);for(let le=0,_e=me.length;le<_e;le++)oe=me[le],be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,se,de,oe.data);_.generateMipmaps=!1}else be?(Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,V.width,V.height),H&&K(_,V,se,de)):t.texImage2D(n.TEXTURE_2D,0,ae,V.width,V.height,0,se,de,V.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){be&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ae,me[0].width,me[0].height,V.depth);for(let le=0,_e=me.length;le<_e;le++)if(oe=me[le],_.format!==sn)if(se!==null)if(be){if(H)if(_.layerUpdates.size>0){const Te=Gl(oe.width,oe.height,_.format,_.type);for(const fe of _.layerUpdates){const Ie=oe.data.subarray(fe*Te/oe.data.BYTES_PER_ELEMENT,(fe+1)*Te/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,fe,oe.width,oe.height,1,se,Ie)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,se,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ae,oe.width,oe.height,V.depth,0,oe.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,se,de,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ae,oe.width,oe.height,V.depth,0,se,de,oe.data)}else{be&&Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,me[0].width,me[0].height);for(let le=0,_e=me.length;le<_e;le++)oe=me[le],_.format!==sn?se!==null?be?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,oe.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,se,de,oe.data)}else if(_.isDataArrayTexture)if(be){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ae,V.width,V.height,V.depth),H)if(_.layerUpdates.size>0){const le=Gl(V.width,V.height,_.format,_.type);for(const _e of _.layerUpdates){const Te=V.data.subarray(_e*le/V.data.BYTES_PER_ELEMENT,(_e+1)*le/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,V.width,V.height,1,se,de,Te)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,se,de,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,V.width,V.height,V.depth,0,se,de,V.data);else if(_.isData3DTexture)be?(Le&&t.texStorage3D(n.TEXTURE_3D,Me,ae,V.width,V.height,V.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,se,de,V.data)):t.texImage3D(n.TEXTURE_3D,0,ae,V.width,V.height,V.depth,0,se,de,V.data);else if(_.isFramebufferTexture){if(Le)if(be)t.texStorage2D(n.TEXTURE_2D,Me,ae,V.width,V.height);else{let le=V.width,_e=V.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,ae,le,_e,0,se,de,null),le>>=1,_e>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){const le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),V.parentNode!==le){le.appendChild(V),p.add(_),le.onpaint=_e=>{const Te=_e.changedElements;for(const fe of p)Te.includes(fe.image)&&(fe.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{const Te=n.RGBA,fe=n.RGBA,Ie=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,fe,Ie,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(be&&Le){const le=re(me[0]);t.texStorage2D(n.TEXTURE_2D,Me,ae,le.width,le.height)}for(let le=0,_e=me.length;le<_e;le++)oe=me[le],be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,se,de,oe):t.texImage2D(n.TEXTURE_2D,le,ae,se,de,oe);_.generateMipmaps=!1}else if(be){if(Le){const le=re(V);t.texStorage2D(n.TEXTURE_2D,Me,ae,le.width,le.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,de,V)}else t.texImage2D(n.TEXTURE_2D,0,ae,se,de,V);h(_)&&w(k),$.__version=Q.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Ae(R,_,F){if(_.image.length!==6)return;const k=q(R,_),G=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+F);const Q=i.get(G);if(G.version!==Q.__version||k===!0){t.activeTexture(n.TEXTURE0+F);const $=qe.getPrimaries(qe.workingColorSpace),j=_.colorSpace===Vn?null:qe.getPrimaries(_.colorSpace),V=_.colorSpace===Vn||$===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const se=_.isCompressedTexture||_.image[0].isCompressedTexture,de=_.image[0]&&_.image[0].isDataTexture,ae=[];for(let fe=0;fe<6;fe++)!se&&!de?ae[fe]=x(_.image[fe],!0,s.maxCubemapSize):ae[fe]=de?_.image[fe].image:_.image[fe],ae[fe]=ce(_,ae[fe]);const oe=ae[0],me=r.convert(_.format,_.colorSpace),be=r.convert(_.type),Le=b(_.internalFormat,me,be,_.normalized,_.colorSpace),H=_.isVideoTexture!==!0,Me=Q.__version===void 0||k===!0,le=G.dataReady;let _e=M(_,oe);Be(n.TEXTURE_CUBE_MAP,_);let Te;if(se){H&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Le,oe.width,oe.height);for(let fe=0;fe<6;fe++){Te=ae[fe].mipmaps;for(let Ie=0;Ie<Te.length;Ie++){const Ne=Te[Ie];_.format!==sn?me!==null?H?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ne.width,Ne.height,me,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Le,Ne.width,Ne.height,0,Ne.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ne.width,Ne.height,me,be,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Le,Ne.width,Ne.height,0,me,be,Ne.data)}}}else{if(Te=_.mipmaps,H&&Me){Te.length>0&&_e++;const fe=re(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(de){H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ae[fe].width,ae[fe].height,me,be,ae[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Le,ae[fe].width,ae[fe].height,0,me,be,ae[fe].data);for(let Ie=0;Ie<Te.length;Ie++){const gt=Te[Ie].image[fe].image;H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,gt.width,gt.height,me,be,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Le,gt.width,gt.height,0,me,be,gt.data)}}else{H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,me,be,ae[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Le,me,be,ae[fe]);for(let Ie=0;Ie<Te.length;Ie++){const Ne=Te[Ie];H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,me,be,Ne.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Le,me,be,Ne.image[fe])}}}h(_)&&w(n.TEXTURE_CUBE_MAP),Q.__version=G.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ve(R,_,F,k,G,Q){const $=r.convert(F.format,F.colorSpace),j=r.convert(F.type),V=b(F.internalFormat,$,j,F.normalized,F.colorSpace),se=i.get(_),de=i.get(F);if(de.__renderTarget=_,!se.__hasExternalTextures){const ae=Math.max(1,_.width>>Q),oe=Math.max(1,_.height>>Q);G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?t.texImage3D(G,Q,V,ae,oe,_.depth,0,$,j,null):t.texImage2D(G,Q,V,ae,oe,0,$,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),xe(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,G,de.__webglTexture,0,ct(_)):(G===n.TEXTURE_2D||G>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,G,de.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(R,_,F){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){const k=_.depthTexture,G=k&&k.isDepthTexture?k.type:null,Q=A(_.stencilBuffer,G),$=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(_),Q,_.width,_.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(_),Q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,R)}else{const k=_.textures;for(let G=0;G<k.length;G++){const Q=k[G],$=r.convert(Q.format,Q.colorSpace),j=r.convert(Q.type),V=b(Q.internalFormat,$,j,Q.normalized,Q.colorSpace);xe(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(_),V,_.width,_.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(_),V,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,V,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(R,_,F){const k=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const G=i.get(_.depthTexture);if(G.__renderTarget=_,(!G.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k){if(G.__webglInit===void 0&&(G.__webglInit=!0,_.depthTexture.addEventListener("dispose",E)),G.__webglTexture===void 0){G.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Be(n.TEXTURE_CUBE_MAP,_.depthTexture);const se=r.convert(_.depthTexture.format),de=r.convert(_.depthTexture.type);let ae;_.depthTexture.format===In?ae=n.DEPTH_COMPONENT24:_.depthTexture.format===di&&(ae=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ae,_.width,_.height,0,se,de,null)}}else ne(_.depthTexture,0);const Q=G.__webglTexture,$=ct(_),j=k?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,V=_.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===In)xe(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,j,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,V,j,Q,0);else if(_.depthTexture.format===di)xe(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,j,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,V,j,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){const _=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){const k=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),k){const G=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,k.removeEventListener("dispose",G)};k.addEventListener("dispose",G),_.__depthDisposeCallback=G}_.__boundDepthTexture=k}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let k=0;k<6;k++)je(_.__webglFramebuffer[k],R,k);else{const k=R.texture.mipmaps;k&&k.length>0?je(_.__webglFramebuffer[0],R,0):je(_.__webglFramebuffer,R,0)}else if(F){_.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[k]),_.__webglDepthbuffer[k]===void 0)_.__webglDepthbuffer[k]=n.createRenderbuffer(),Fe(_.__webglDepthbuffer[k],R,!1);else{const G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Q)}}else{const k=R.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Fe(_.__webglDepthbuffer,R,!1);else{const G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,_,F){const k=i.get(R);_!==void 0&&ve(k.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Ze(R)}function Ve(R){const _=R.texture,F=i.get(R),k=i.get(_);R.addEventListener("dispose",y);const G=R.textures,Q=R.isWebGLCubeRenderTarget===!0,$=G.length>1;if($||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=_.version,o.memory.textures++),Q){F.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[j]=[];for(let V=0;V<_.mipmaps.length;V++)F.__webglFramebuffer[j][V]=n.createFramebuffer()}else F.__webglFramebuffer[j]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)F.__webglFramebuffer[j]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if($)for(let j=0,V=G.length;j<V;j++){const se=i.get(G[j]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&xe(R)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let j=0;j<G.length;j++){const V=G[j];F.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[j]);const se=r.convert(V.format,V.colorSpace),de=r.convert(V.type),ae=b(V.internalFormat,se,de,V.normalized,V.colorSpace,R.isXRRenderTarget===!0),oe=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,F.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),Be(n.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)ve(F.__webglFramebuffer[j][V],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,V);else ve(F.__webglFramebuffer[j],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);h(_)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){for(let j=0,V=G.length;j<V;j++){const se=G[j],de=i.get(se);let ae=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,de.__webglTexture),Be(ae,se),ve(F.__webglFramebuffer,R,se,n.COLOR_ATTACHMENT0+j,ae,0),h(se)&&w(ae)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,k.__webglTexture),Be(j,_),_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)ve(F.__webglFramebuffer[V],R,_,n.COLOR_ATTACHMENT0,j,V);else ve(F.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,j,0);h(_)&&w(j),t.unbindTexture()}R.depthBuffer&&Ze(R)}function ut(R){const _=R.textures;for(let F=0,k=_.length;F<k;F++){const G=_[F];if(h(G)){const Q=S(R),$=i.get(G).__webglTexture;t.bindTexture(Q,$),w(Q),t.unbindTexture()}}}const ft=[],xt=[];function vt(R){if(R.samples>0){if(xe(R)===!1){const _=R.textures,F=R.width,k=R.height;let G=n.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(R),j=_.length>1;if(j)for(let se=0;se<_.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer);const V=R.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let se=0;se<_.length;se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(G|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(G|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const de=i.get(_[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,F,k,0,0,F,k,G,n.NEAREST),l===!0&&(ft.length=0,xt.length=0,ft.push(n.COLOR_ATTACHMENT0+se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ft.push(Q),xt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let se=0;se<_.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const de=i.get(_[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function xe(R){const _=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function L(R){const _=o.render.frame;u.get(R)!==_&&(u.set(R,_),R.update())}function ce(R,_){const F=R.colorSpace,k=R.format,G=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Pr&&F!==Vn&&(qe.getTransfer(F)===it?(k!==sn||G!==qt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",F)),_}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(d.width=R.naturalWidth||R.width,d.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(d.width=R.displayWidth,d.height=R.displayHeight):(d.width=R.width,d.height=R.height),d}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.getTextureUnits=B,this.setTextureUnits=z,this.setTexture2D=ne,this.setTexture2DArray=Z,this.setTexture3D=he,this.setTextureCube=pe,this.rebindTextures=$e,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=xe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function _y(n,e){function t(i,s=Vn){let r;const o=qe.getTransfer(s);if(i===qt)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Fu)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===_n)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===ku)return n.RGB;if(i===sn)return n.RGBA;if(i===In)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===ju)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===_i)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===gr||i===_r||i===vr||i===Mr)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fo||i===po||i===mo||i===xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===_o||i===vo||i===Mo||i===yo||i===Cr||i===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===go||i===_o)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mo)return r.COMPRESSED_R11_EAC;if(i===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cr)return r.COMPRESSED_RG11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wo||i===So||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===No||i===Po||i===Lo||i===Io||i===Do||i===Fo||i===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===So)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===To)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ao)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Co)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Bo||i===ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oo)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jo||i===zo||i===Nr||i===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vn({vertexShader:vy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class by extends Mi{constructor(e,t){super();const i=this;let s=null,r=1,o=null,c="local-floor",l=1,d=null,u=null,p=null,f=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",x=new yy,h={},w=t.getContextAttributes();let S=null,b=null;const A=[],M=[],E=new Ke;let y=null;const T=new Ht;T.viewport=new pt;const C=new Ht;C.viewport=new pt;const I=[T,C],P=new Lx;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let O=A[q];return O===void 0&&(O=new ha,A[q]=O),O.getTargetRaySpace()},this.getControllerGrip=function(q){let O=A[q];return O===void 0&&(O=new ha,A[q]=O),O.getGripSpace()},this.getHand=function(q){let O=A[q];return O===void 0&&(O=new ha,A[q]=O),O.getHandSpace()};function z(q){const O=M.indexOf(q.inputSource);if(O===-1)return;const K=A[O];K!==void 0&&(K.update(q.inputSource,q.frame,d||o),K.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",W);for(let q=0;q<A.length;q++){const O=M[q];O!==null&&(M[q]=null,A[q].disconnect(O))}U=null,B=null,x.reset();for(const q in h)delete h[q];e.setRenderTarget(S),m=null,f=null,p=null,s=null,b=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){c=q,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(q){d=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",W),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ue=null,Ae=null;w.depth&&(Ae=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=w.stencil?di:In,ue=w.stencil?Ts:_n);const ve={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new xn(f.textureWidth,f.textureHeight,{format:sn,type:qt,depthTexture:new qi(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const K={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new xn(m.framebufferWidth,m.framebufferHeight,{format:sn,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await s.requestReferenceSpace(c),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(q){for(let O=0;O<q.removed.length;O++){const K=q.removed[O],ue=M.indexOf(K);ue>=0&&(M[ue]=null,A[ue].disconnect(K))}for(let O=0;O<q.added.length;O++){const K=q.added[O];let ue=M.indexOf(K);if(ue===-1){for(let ve=0;ve<A.length;ve++)if(ve>=M.length){M.push(K),ue=ve;break}else if(M[ve]===null){M[ve]=K,ue=ve;break}if(ue===-1)break}const Ae=A[ue];Ae&&Ae.connect(K)}}const ne=new J,Z=new J;function he(q,O,K){ne.setFromMatrixPosition(O.matrixWorld),Z.setFromMatrixPosition(K.matrixWorld);const ue=ne.distanceTo(Z),Ae=O.projectionMatrix.elements,ve=K.projectionMatrix.elements,Fe=Ae[14]/(Ae[10]-1),je=Ae[14]/(Ae[10]+1),Ze=(Ae[9]+1)/Ae[5],$e=(Ae[9]-1)/Ae[5],Ve=(Ae[8]-1)/Ae[0],ut=(ve[8]+1)/ve[0],ft=Fe*Ve,xt=Fe*ut,vt=ue/(-Ve+ut),ct=vt*-Ve;if(O.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ct),q.translateZ(vt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ae[10]===-1)q.projectionMatrix.copy(O.projectionMatrix),q.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const xe=Fe+vt,L=je+vt,ce=ft-ct,re=xt+(ue-ct),R=Ze*je/L*xe,_=$e*je/L*xe;q.projectionMatrix.makePerspective(ce,re,R,_,xe,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function pe(q,O){O===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(O.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let O=q.near,K=q.far;x.texture!==null&&(x.depthNear>0&&(O=x.depthNear),x.depthFar>0&&(K=x.depthFar)),P.near=C.near=T.near=O,P.far=C.far=T.far=K,(U!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,B=P.far),P.layers.mask=q.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;const ue=q.parent,Ae=P.cameras;pe(P,ue);for(let ve=0;ve<Ae.length;ve++)pe(Ae[ve],ue);Ae.length===2?he(P,T,C):P.projectionMatrix.copy(T.projectionMatrix),ge(q,P,ue)};function ge(q,O,K){K===null?q.matrix.copy(O.matrixWorld):(q.matrix.copy(K.matrixWorld),q.matrix.invert(),q.matrix.multiply(O.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(O.projectionMatrix),q.projectionMatrixInverse.copy(O.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(q){return h[q]};let Oe=null;function ye(q,O){if(u=O.getViewerPose(d||o),g=O,u!==null){const K=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ue=!1;K.length!==P.cameras.length&&(P.cameras.length=0,ue=!0);for(let je=0;je<K.length;je++){const Ze=K[je];let $e=null;if(m!==null)$e=m.getViewport(Ze);else{const ut=p.getViewSubImage(f,Ze);$e=ut.viewport,je===0&&(e.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(b))}let Ve=I[je];Ve===void 0&&(Ve=new Ht,Ve.layers.enable(je),Ve.viewport=new pt,I[je]=Ve),Ve.matrix.fromArray(Ze.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ze.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set($e.x,$e.y,$e.width,$e.height),je===0&&(P.matrix.copy(Ve.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ue===!0&&P.cameras.push(Ve)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=i.getBinding();const je=p.getDepthInformation(K[0]);je&&je.isValid&&je.texture&&x.init(je,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),p=i.getBinding();for(let je=0;je<K.length;je++){const Ze=K[je].camera;if(Ze){let $e=h[Ze];$e||($e=new Zu,h[Ze]=$e);const Ve=p.getCameraImage(Ze);$e.sourceTexture=Ve}}}}for(let K=0;K<A.length;K++){const ue=M[K],Ae=A[K];ue!==null&&Ae!==void 0&&Ae.update(ue,O,d||o)}Oe&&Oe(q,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),g=null}const Be=new ih;Be.setAnimationLoop(ye),this.setAnimationLoop=function(q){Oe=q},this.dispose=function(){}}}const wy=new mt,dh=new ze;dh.set(-1,0,0,0,1,0,0,0,1);function Sy(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,Ju(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,w,S,b){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),p(x,h)):h.isMeshPhongMaterial?(r(x,h),u(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),f(x,h),h.isMeshPhysicalMaterial&&m(x,h,b)):h.isMeshMatcapMaterial?(r(x,h),g(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),v(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(o(x,h),h.isLineDashedMaterial&&c(x,h)):h.isPointsMaterial?l(x,h,w,S):h.isSpriteMaterial?d(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Vt&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Vt&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);const w=e.get(h),S=w.envMap,b=w.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(dh),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function o(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function c(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,w,S){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*w,x.scale.value=S*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function d(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function u(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function p(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function f(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function m(x,h,w){x.ior.value=h.ior,h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vt&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function v(x,h){const w=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ey(n,e,t,i){let s={},r={},o=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,A){const M=A.program;i.uniformBlockBinding(b,M)}function d(b,A){let M=s[b.id];M===void 0&&(x(b),M=u(b),s[b.id]=M,b.addEventListener("dispose",w));const E=A.program;i.updateUBOMapping(b,E);const y=e.render.frame;r[b.id]!==y&&(f(b),r[b.id]=y)}function u(b){const A=p();b.__bindingPointIndex=A;const M=n.createBuffer(),E=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,M),M}function p(){for(let b=0;b<c;b++)if(o.indexOf(b)===-1)return o.push(b),b;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const A=s[b.id],M=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,T=M.length;y<T;y++){const C=M[y];if(Array.isArray(C))for(let I=0,P=C.length;I<P;I++)m(C[I],y,I,E);else m(C,y,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,A,M,E){if(v(b,A,M,E)===!0){const y=b.__offset,T=b.value;if(Array.isArray(T)){let C=0;for(let I=0;I<T.length;I++){const P=T[I],U=h(P);g(P,b.__data,C),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(C+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function g(b,A,M){typeof b=="number"||typeof b=="boolean"?A[0]=b:b.isMatrix3?(A[0]=b.elements[0],A[1]=b.elements[1],A[2]=b.elements[2],A[3]=0,A[4]=b.elements[3],A[5]=b.elements[4],A[6]=b.elements[5],A[7]=0,A[8]=b.elements[6],A[9]=b.elements[7],A[10]=b.elements[8],A[11]=0):ArrayBuffer.isView(b)?A.set(new b.constructor(b.buffer,b.byteOffset,A.length)):b.toArray(A,M)}function v(b,A,M,E){const y=b.value,T=A+"_"+M;if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{const C=E[T];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function x(b){const A=b.uniforms;let M=0;const E=16;for(let T=0,C=A.length;T<C;T++){const I=Array.isArray(A[T])?A[T]:[A[T]];for(let P=0,U=I.length;P<U;P++){const B=I[P],z=Array.isArray(B.value)?B.value:[B.value];for(let Y=0,W=z.length;Y<W;Y++){const ne=z[Y],Z=h(ne),he=M%E,pe=he%Z.boundary,ge=he+pe;M+=pe,ge!==0&&E-ge<Z.storage&&(M+=E-ge),B.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=Z.storage}}}const y=M%E;return y>0&&(M+=E-y),b.__size=M,b.__cache={},this}function h(b){const A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),A}function w(b){const A=b.target;A.removeEventListener("dispose",w);const M=o.indexOf(A.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function S(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:d,dispose:S}}const Ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let dn=null;function Ay(){return dn===null&&(dn=new gx(Ty,16,16,_i,Ln),dn.name="DFG_LUT",dn.minFilter=Ut,dn.magFilter=Ut,dn.wrapS=An,dn.wrapT=An,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}class uh{constructor(e={}){const{canvas:t=Y0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=qt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const v=m,x=new Set([yc,Mc,vc]),h=new Set([qt,_n,Es,Ts,gc,_c]),w=new Uint32Array(4),S=new Int32Array(4),b=new J;let A=null,M=null;const E=[],y=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,P=null,U=null,B=null,z=null;this._outputColorSpace=Zt;let Y=0,W=0,ne=null,Z=-1,he=null;const pe=new pt,ge=new pt;let Oe=null;const ye=new Xe(0);let Be=0,q=t.width,O=t.height,K=1,ue=null,Ae=null;const ve=new pt(0,0,q,O),Fe=new pt(0,0,q,O);let je=!1;const Ze=new Ec;let $e=!1,Ve=!1;const ut=new mt,ft=new J,xt=new pt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function xe(){return ne===null?K:1}let L=i;function ce(N,X){return t.getContext(N,X)}try{const N={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mc}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",an,!1),L===null){const X="webgl2";if(L=ce(X,N),L===null)throw ce(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(N){throw Qe("WebGLRenderer: "+N.message),N}let re,R,_,F,k,G,Q,$,j,V,se,de,ae,oe,me,be,Le,H,Me,le,_e,Te,fe;function Ie(){re=new Av(L),re.init(),_e=new _y(L,re),R=new vv(L,re,e,_e),_=new xy(L,re),R.reversedDepthBuffer&&f&&_.buffers.depth.setReversed(!0),U=L.createFramebuffer(),B=L.createFramebuffer(),z=L.createFramebuffer(),F=new Nv(L),k=new ny,G=new gy(L,re,_,k,R,_e,F),Q=new Tv(C),$=new Dx(L),Te=new gv(L,$),j=new Rv(L,$,F,Te),V=new Lv(L,j,$,Te,F),H=new Pv(L,R,G),me=new Mv(k),se=new ty(C,Q,re,R,Te,me),de=new Sy(C,k),ae=new sy,oe=new dy(re),Le=new xv(C,Q,_,V,g,l),be=new my(C,V,R),fe=new Ey(L,F,R,_),Me=new _v(L,re,F),le=new Cv(L,re,F),F.programs=se.programs,C.capabilities=R,C.extensions=re,C.properties=k,C.renderLists=ae,C.shadowMap=be,C.state=_,C.info=F}Ie(),v!==qt&&(T=new Dv(v,t.width,t.height,c,s,r));const Ne=new by(C,L);this.xr=Ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const N=re.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=re.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(N){N!==void 0&&(K=N,this.setSize(q,O,!1))},this.getSize=function(N){return N.set(q,O)},this.setSize=function(N,X,ie=!0){if(Ne.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}q=N,O=X,t.width=Math.floor(N*K),t.height=Math.floor(X*K),ie===!0&&(t.style.width=N+"px",t.style.height=X+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(q*K,O*K).floor()},this.setDrawingBufferSize=function(N,X,ie){q=N,O=X,K=ie,t.width=Math.floor(N*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,N,X)},this.setEffects=function(N){if(v===qt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let X=0;X<N.length;X++)if(N[X].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(pe)},this.getViewport=function(N){return N.copy(ve)},this.setViewport=function(N,X,ie,ee){N.isVector4?ve.set(N.x,N.y,N.z,N.w):ve.set(N,X,ie,ee),_.viewport(pe.copy(ve).multiplyScalar(K).round())},this.getScissor=function(N){return N.copy(Fe)},this.setScissor=function(N,X,ie,ee){N.isVector4?Fe.set(N.x,N.y,N.z,N.w):Fe.set(N,X,ie,ee),_.scissor(ge.copy(Fe).multiplyScalar(K).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(N){_.setScissorTest(je=N)},this.setOpaqueSort=function(N){ue=N},this.setTransparentSort=function(N){Ae=N},this.getClearColor=function(N){return N.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(N=!0,X=!0,ie=!0){let ee=0;if(N){let te=!1;if(ne!==null){const Ee=ne.texture.format;te=x.has(Ee)}if(te){const Ee=ne.texture.type,Ce=h.has(Ee),Se=Le.getClearColor(),Pe=Le.getClearAlpha(),De=Se.r,Ge=Se.g,We=Se.b;Ce?(w[0]=De,w[1]=Ge,w[2]=We,w[3]=Pe,L.clearBufferuiv(L.COLOR,0,w)):(S[0]=De,S[1]=Ge,S[2]=We,S[3]=Pe,L.clearBufferiv(L.COLOR,0,S))}else ee|=L.COLOR_BUFFER_BIT}X&&(ee|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&L.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),Le.dispose(),ae.dispose(),oe.dispose(),k.dispose(),Q.dispose(),V.dispose(),Te.dispose(),fe.dispose(),se.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Gc),Ne.removeEventListener("sessionend",Hc),Kn.stop()};function gt(N){N.preventDefault(),vl("WebGLRenderer: Context Lost."),I=!0}function lt(){vl("WebGLRenderer: Context Restored."),I=!1;const N=F.autoReset,X=be.enabled,ie=be.autoUpdate,ee=be.needsUpdate,te=be.type;Ie(),F.autoReset=N,be.enabled=X,be.autoUpdate=ie,be.needsUpdate=ee,be.type=te}function an(N){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function on(N){const X=N.target;X.removeEventListener("dispose",on),Uh(X)}function Uh(N){Oh(N),k.remove(N)}function Oh(N){const X=k.get(N).programs;X!==void 0&&(X.forEach(function(ie){se.releaseProgram(ie)}),N.isShaderMaterial&&se.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,ie,ee,te,Ee){X===null&&(X=vt);const Ce=te.isMesh&&te.matrixWorld.determinantAffine()<0,Se=jh(N,X,ie,ee,te);_.setMaterial(ee,Ce);let Pe=ie.index,De=1;if(ee.wireframe===!0){if(Pe=j.getWireframeAttribute(ie),Pe===void 0)return;De=2}const Ge=ie.drawRange,We=ie.attributes.position;let Ue=Ge.start*De,st=(Ge.start+Ge.count)*De;Ee!==null&&(Ue=Math.max(Ue,Ee.start*De),st=Math.min(st,(Ee.start+Ee.count)*De)),Pe!==null?(Ue=Math.max(Ue,0),st=Math.min(st,Pe.count)):We!=null&&(Ue=Math.max(Ue,0),st=Math.min(st,We.count));const Mt=st-Ue;if(Mt<0||Mt===1/0)return;Te.setup(te,ee,Se,ie,Pe);let _t,at=Me;if(Pe!==null&&(_t=$.get(Pe),at=le,at.setIndex(_t)),te.isMesh)ee.wireframe===!0?(_.setLineWidth(ee.wireframeLinewidth*xe()),at.setMode(L.LINES)):at.setMode(L.TRIANGLES);else if(te.isLine){let Lt=ee.linewidth;Lt===void 0&&(Lt=1),_.setLineWidth(Lt*xe()),te.isLineSegments?at.setMode(L.LINES):te.isLineLoop?at.setMode(L.LINE_LOOP):at.setMode(L.LINE_STRIP)}else te.isPoints?at.setMode(L.POINTS):te.isSprite&&at.setMode(L.TRIANGLES);if(te.isBatchedMesh)if(re.get("WEBGL_multi_draw"))at.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Lt=te._multiDrawStarts,Re=te._multiDrawCounts,Wt=te._multiDrawCount,Je=Pe?$.get(Pe).bytesPerElement:1,Yt=k.get(ee).currentProgram.getUniforms();for(let cn=0;cn<Wt;cn++)Yt.setValue(L,"_gl_DrawID",cn),at.render(Lt[cn]/Je,Re[cn])}else if(te.isInstancedMesh)at.renderInstances(Ue,Mt,te.count);else if(ie.isInstancedBufferGeometry){const Lt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Re=Math.min(ie.instanceCount,Lt);at.renderInstances(Ue,Mt,Re)}else at.render(Ue,Mt)};function zc(N,X,ie){N.transparent===!0&&N.side===En&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,Is(N,X,ie),N.side=qn,N.needsUpdate=!0,Is(N,X,ie),N.side=En):Is(N,X,ie)}this.compile=function(N,X,ie=null){ie===null&&(ie=N),M=oe.get(ie),M.init(X),y.push(M),ie.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),N!==ie&&N.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),M.setupLights();const ee=new Set;return N.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){const Se=Ee[Ce];zc(Se,ie,te),ee.add(Se)}else zc(Ee,ie,te),ee.add(Ee)}),M=y.pop(),ee},this.compileAsync=function(N,X,ie=null){const ee=this.compile(N,X,ie);return new Promise(te=>{function Ee(){if(ee.forEach(function(Ce){k.get(Ce).currentProgram.isReady()&&ee.delete(Ce)}),ee.size===0){te(N);return}setTimeout(Ee,10)}re.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Wr=null;function Bh(N){Wr&&Wr(N)}function Gc(){Kn.stop()}function Hc(){Kn.start()}const Kn=new ih;Kn.setAnimationLoop(Bh),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(N){Wr=N,Ne.setAnimationLoop(N),N===null?Kn.stop():Kn.start()},Ne.addEventListener("sessionstart",Gc),Ne.addEventListener("sessionend",Hc),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(N,X);const ie=Ne.enabled===!0&&Ne.isPresenting===!0,ee=T!==null&&(ne===null||ie)&&T.begin(C,ne);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(X),X=Ne.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,X,ne),M=oe.get(N,y.length),M.init(X),M.state.textureUnits=G.getTextureUnits(),y.push(M),ut.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Ze.setFromProjectionMatrix(ut,pn,X.reversedDepth),Ve=this.localClippingEnabled,$e=me.init(this.clippingPlanes,Ve),A=ae.get(N,E.length),A.init(),E.push(A),Ne.enabled===!0&&Ne.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&$r(Ce,X,-1/0,C.sortObjects)}$r(N,X,0,C.sortObjects),A.finish(),C.sortObjects===!0&&A.sort(ue,Ae,X.reversedDepth),ct=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,ct&&Le.addToRenderList(A,N),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$e===!0&&me.beginShadows();const te=M.state.shadowsArray;if(be.render(te,N,X),$e===!0&&me.endShadows(),(ee&&T.hasRenderPass())===!1){const Ce=A.opaque,Se=A.transmissive;if(M.setupLights(),X.isArrayCamera){const Pe=X.cameras;if(Se.length>0)for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De];Wc(Ce,Se,N,We)}ct&&Le.render(N);for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De];Vc(A,N,We,We.viewport)}}else Se.length>0&&Wc(Ce,Se,N,X),ct&&Le.render(N),Vc(A,N,X)}ne!==null&&W===0&&(G.updateMultisampleRenderTarget(ne),G.updateRenderTargetMipmap(ne)),ee&&T.end(C),N.isScene===!0&&N.onAfterRender(C,N,X),Te.resetDefaultState(),Z=-1,he=null,y.pop(),y.length>0?(M=y[y.length-1],G.setTextureUnits(M.state.textureUnits),$e===!0&&me.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,E.pop(),E.length>0?A=E[E.length-1]:A=null,P!==null&&P.renderEnd()};function $r(N,X,ie,ee){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLightProbeGrid)M.pushLightProbeGrid(N);else if(N.isLight)M.pushLight(N),N.castShadow&&M.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Ze.intersectsSprite(N)){ee&&xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ut);const Ce=V.update(N),Se=N.material;Se.visible&&A.push(N,Ce,Se,ie,xt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Ze.intersectsObject(N))){const Ce=V.update(N),Se=N.material;if(ee&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xt.copy(N.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),xt.copy(Ce.boundingSphere.center)),xt.applyMatrix4(N.matrixWorld).applyMatrix4(ut)),Array.isArray(Se)){const Pe=Ce.groups;for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De],Ue=Se[We.materialIndex];Ue&&Ue.visible&&A.push(N,Ce,Ue,ie,xt.z,We)}}else Se.visible&&A.push(N,Ce,Se,ie,xt.z,null)}}const Ee=N.children;for(let Ce=0,Se=Ee.length;Ce<Se;Ce++)$r(Ee[Ce],X,ie,ee)}function Vc(N,X,ie,ee){const{opaque:te,transmissive:Ee,transparent:Ce}=N;M.setupLightsView(ie),$e===!0&&me.setGlobalState(C.clippingPlanes,ie),ee&&_.viewport(pe.copy(ee)),te.length>0&&Ls(te,X,ie),Ee.length>0&&Ls(Ee,X,ie),Ce.length>0&&Ls(Ce,X,ie),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Wc(N,X,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){const Ue=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new xn(1,1,{generateMipmaps:!0,type:Ue?Ln:qt,minFilter:li,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace})}const Ee=M.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||pe;Ee.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);const Se=C.getRenderTarget(),Pe=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(Ee),C.getClearColor(ye),Be=C.getClearAlpha(),Be<1&&C.setClearColor(16777215,.5),C.clear(),ct&&Le.render(ie);const Ge=C.toneMapping;C.toneMapping=mn;const We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),$e===!0&&me.setGlobalState(C.clippingPlanes,ee),Ls(N,ie,ee),G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let st=0,Mt=X.length;st<Mt;st++){const _t=X[st],{object:at,geometry:Lt,material:Re,group:Wt}=_t;if(Re.side===En&&at.layers.test(ee.layers)){const Je=Re.side;Re.side=Vt,Re.needsUpdate=!0,$c(at,ie,ee,Lt,Re,Wt),Re.side=Je,Re.needsUpdate=!0,Ue=!0}}Ue===!0&&(G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee))}C.setRenderTarget(Se,Pe,De),C.setClearColor(ye,Be),We!==void 0&&(ee.viewport=We),C.toneMapping=Ge}function Ls(N,X,ie){const ee=X.isScene===!0?X.overrideMaterial:null;for(let te=0,Ee=N.length;te<Ee;te++){const Ce=N[te],{object:Se,geometry:Pe,group:De}=Ce;let Ge=Ce.material;Ge.allowOverride===!0&&ee!==null&&(Ge=ee),Se.layers.test(ie.layers)&&$c(Se,X,ie,Pe,Ge,De)}}function $c(N,X,ie,ee,te,Ee){N.onBeforeRender(C,X,ie,ee,te,Ee),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),te.onBeforeRender(C,X,ie,ee,N,Ee),te.transparent===!0&&te.side===En&&te.forceSinglePass===!1?(te.side=Vt,te.needsUpdate=!0,C.renderBufferDirect(ie,X,ee,te,N,Ee),te.side=qn,te.needsUpdate=!0,C.renderBufferDirect(ie,X,ee,te,N,Ee),te.side=En):C.renderBufferDirect(ie,X,ee,te,N,Ee),N.onAfterRender(C,X,ie,ee,te,Ee)}function Is(N,X,ie){X.isScene!==!0&&(X=vt);const ee=k.get(N),te=M.state.lights,Ee=M.state.shadowsArray,Ce=te.state.version,Se=se.getParameters(N,te.state,Ee,X,ie,M.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Se);let De=ee.programs;ee.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?X.environment:null,ee.fog=X.fog;const Ge=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ee.envMap=Q.get(N.envMap||ee.environment,Ge),ee.envMapRotation=ee.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,De===void 0&&(N.addEventListener("dispose",on),De=new Map,ee.programs=De);let We=De.get(Pe);if(We!==void 0){if(ee.currentProgram===We&&ee.lightsStateVersion===Ce)return qc(N,Se),We}else Se.uniforms=se.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,ie,Se),N.onBeforeCompile(Se,C),We=se.acquireProgram(Se,Pe),De.set(Pe,We),ee.uniforms=Se.uniforms;const Ue=ee.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ue.clippingPlanes=me.uniform),qc(N,Se),ee.needsLights=Gh(N),ee.lightsStateVersion=Ce,ee.needsLights&&(Ue.ambientLightColor.value=te.state.ambient,Ue.lightProbe.value=te.state.probe,Ue.directionalLights.value=te.state.directional,Ue.directionalLightShadows.value=te.state.directionalShadow,Ue.spotLights.value=te.state.spot,Ue.spotLightShadows.value=te.state.spotShadow,Ue.rectAreaLights.value=te.state.rectArea,Ue.ltc_1.value=te.state.rectAreaLTC1,Ue.ltc_2.value=te.state.rectAreaLTC2,Ue.pointLights.value=te.state.point,Ue.pointLightShadows.value=te.state.pointShadow,Ue.hemisphereLights.value=te.state.hemi,Ue.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ue.spotLightMatrix.value=te.state.spotLightMatrix,Ue.spotLightMap.value=te.state.spotLightMap,Ue.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.lightProbeGrid=M.state.lightProbeGridArray.length>0,ee.currentProgram=We,ee.uniformsList=null,We}function Xc(N){if(N.uniformsList===null){const X=N.currentProgram.getUniforms();N.uniformsList=yr.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function qc(N,X){const ie=k.get(N);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function kh(N,X){if(N.length===0)return null;if(N.length===1)return N[0].texture!==null?N[0]:null;b.setFromMatrixPosition(X.matrixWorld);for(let ie=0,ee=N.length;ie<ee;ie++){const te=N[ie];if(te.texture!==null&&te.boundingBox.containsPoint(b))return te}return null}function jh(N,X,ie,ee,te){X.isScene!==!0&&(X=vt),G.resetTextureUnits();const Ee=X.fog,Ce=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?X.environment:null,Se=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:qe.workingColorSpace,Pe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,De=Q.get(ee.envMap||Ce,Pe),Ge=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,We=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ue=!!ie.morphAttributes.position,st=!!ie.morphAttributes.normal,Mt=!!ie.morphAttributes.color;let _t=mn;ee.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(_t=C.toneMapping);const at=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Lt=at!==void 0?at.length:0,Re=k.get(ee),Wt=M.state.lights;if($e===!0&&(Ve===!0||N!==he)){const dt=N===he&&ee.id===Z;me.setState(ee,N,dt)}let Je=!1;ee.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Wt.state.version||Re.outputColorSpace!==Se||te.isBatchedMesh&&Re.batching===!1||!te.isBatchedMesh&&Re.batching===!0||te.isBatchedMesh&&Re.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Re.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Re.instancing===!1||!te.isInstancedMesh&&Re.instancing===!0||te.isSkinnedMesh&&Re.skinning===!1||!te.isSkinnedMesh&&Re.skinning===!0||te.isInstancedMesh&&Re.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Re.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Re.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Re.instancingMorph===!1&&te.morphTexture!==null||Re.envMap!==De||ee.fog===!0&&Re.fog!==Ee||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==me.numPlanes||Re.numIntersection!==me.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==We||Re.morphTargets!==Ue||Re.morphNormals!==st||Re.morphColors!==Mt||Re.toneMapping!==_t||Re.morphTargetsCount!==Lt||!!Re.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Je=!0):(Je=!0,Re.__version=ee.version);let Yt=Re.currentProgram;Je===!0&&(Yt=Is(ee,X,te),P&&ee.isNodeMaterial&&P.onUpdateProgram(ee,Yt,Re));let cn=!1,Fn=!1,yi=!1;const ot=Yt.getUniforms(),yt=Re.uniforms;if(_.useProgram(Yt.program)&&(cn=!0,Fn=!0,yi=!0),ee.id!==Z&&(Z=ee.id,Fn=!0),Re.needsLights){const dt=kh(M.state.lightProbeGridArray,te);Re.lightProbeGrid!==dt&&(Re.lightProbeGrid=dt,Fn=!0)}if(cn||he!==N){_.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ot.setValue(L,"projectionMatrix",N.projectionMatrix),ot.setValue(L,"viewMatrix",N.matrixWorldInverse);const On=ot.map.cameraPosition;On!==void 0&&On.setValue(L,ft.setFromMatrixPosition(N.matrixWorld)),R.logarithmicDepthBuffer&&ot.setValue(L,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ot.setValue(L,"isOrthographic",N.isOrthographicCamera===!0),he!==N&&(he=N,Fn=!0,yi=!0)}if(Re.needsLights&&(Wt.state.directionalShadowMap.length>0&&ot.setValue(L,"directionalShadowMap",Wt.state.directionalShadowMap,G),Wt.state.spotShadowMap.length>0&&ot.setValue(L,"spotShadowMap",Wt.state.spotShadowMap,G),Wt.state.pointShadowMap.length>0&&ot.setValue(L,"pointShadowMap",Wt.state.pointShadowMap,G)),te.isSkinnedMesh){ot.setOptional(L,te,"bindMatrix"),ot.setOptional(L,te,"bindMatrixInverse");const dt=te.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),ot.setValue(L,"boneTexture",dt.boneTexture,G))}te.isBatchedMesh&&(ot.setOptional(L,te,"batchingTexture"),ot.setValue(L,"batchingTexture",te._matricesTexture,G),ot.setOptional(L,te,"batchingIdTexture"),ot.setValue(L,"batchingIdTexture",te._indirectTexture,G),ot.setOptional(L,te,"batchingColorTexture"),te._colorsTexture!==null&&ot.setValue(L,"batchingColorTexture",te._colorsTexture,G));const Un=ie.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&H.update(te,ie,Yt),(Fn||Re.receiveShadow!==te.receiveShadow)&&(Re.receiveShadow=te.receiveShadow,ot.setValue(L,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&X.environment!==null&&(yt.envMapIntensity.value=X.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Ay()),Fn){if(ot.setValue(L,"toneMappingExposure",C.toneMappingExposure),Re.needsLights&&zh(yt,yi),Ee&&ee.fog===!0&&de.refreshFogUniforms(yt,Ee),de.refreshMaterialUniforms(yt,ee,K,O,M.state.transmissionRenderTarget[N.id]),Re.needsLights&&Re.lightProbeGrid){const dt=Re.lightProbeGrid;yt.probesSH.value=dt.texture,yt.probesMin.value.copy(dt.boundingBox.min),yt.probesMax.value.copy(dt.boundingBox.max),yt.probesResolution.value.copy(dt.resolution)}yr.upload(L,Xc(Re),yt,G)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(yr.upload(L,Xc(Re),yt,G),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ot.setValue(L,"center",te.center),ot.setValue(L,"modelViewMatrix",te.modelViewMatrix),ot.setValue(L,"normalMatrix",te.normalMatrix),ot.setValue(L,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){const dt=ee.uniformsGroups;for(let On=0,bi=dt.length;On<bi;On++){const Yc=dt[On];fe.update(Yc,Yt),fe.bind(Yc,Yt)}}return Yt}function zh(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function Gh(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(N,X,ie){const ee=k.get(N);ee.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),k.get(N.texture).__webglTexture=X,k.get(N.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,X){const ie=k.get(N);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,ie=0){ne=N,Y=X,W=ie;let ee=null,te=!1,Ee=!1;if(N){const Se=k.get(N);if(Se.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(L.FRAMEBUFFER,Se.__webglFramebuffer),pe.copy(N.viewport),ge.copy(N.scissor),Oe=N.scissorTest,_.viewport(pe),_.scissor(ge),_.setScissorTest(Oe),Z=-1;return}else if(Se.__webglFramebuffer===void 0)G.setupRenderTarget(N);else if(Se.__hasExternalTextures)G.rebindTextures(N,k.get(N.texture).__webglTexture,k.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Ge=N.depthTexture;if(Se.__boundDepthTexture!==Ge){if(Ge!==null&&k.has(Ge)&&(N.width!==Ge.image.width||N.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(N)}}const Pe=N.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ee=!0);const De=k.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(De[X])?ee=De[X][ie]:ee=De[X],te=!0):N.samples>0&&G.useMultisampledRTT(N)===!1?ee=k.get(N).__webglMultisampledFramebuffer:Array.isArray(De)?ee=De[ie]:ee=De,pe.copy(N.viewport),ge.copy(N.scissor),Oe=N.scissorTest}else pe.copy(ve).multiplyScalar(K).floor(),ge.copy(Fe).multiplyScalar(K).floor(),Oe=je;if(ie!==0&&(ee=U),_.bindFramebuffer(L.FRAMEBUFFER,ee)&&_.drawBuffers(N,ee),_.viewport(pe),_.scissor(ge),_.setScissorTest(Oe),te){const Se=k.get(N.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,Se.__webglTexture,ie)}else if(Ee){const Se=X;for(let Pe=0;Pe<N.textures.length;Pe++){const De=k.get(N.textures[Pe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Pe,De.__webglTexture,ie,Se)}}else if(N!==null&&ie!==0){const Se=k.get(N.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,ie)}Z=-1},this.readRenderTargetPixels=function(N,X,ie,ee,te,Ee,Ce,Se=0){if(!(N&&N.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=k.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){_.bindFramebuffer(L.FRAMEBUFFER,Pe);try{const De=N.textures[Se],Ge=De.format,We=De.type;if(N.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),!R.textureFormatReadable(Ge)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(We)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-ee&&ie>=0&&ie<=N.height-te&&L.readPixels(X,ie,ee,te,_e.convert(Ge),_e.convert(We),Ee)}finally{const De=ne!==null?k.get(ne).__webglFramebuffer:null;_.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(N,X,ie,ee,te,Ee,Ce,Se=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=k.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe)if(X>=0&&X<=N.width-ee&&ie>=0&&ie<=N.height-te){_.bindFramebuffer(L.FRAMEBUFFER,Pe);const De=N.textures[Se],Ge=De.format,We=De.type;if(N.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),!R.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.bufferData(L.PIXEL_PACK_BUFFER,Ee.byteLength,L.STREAM_READ),L.readPixels(X,ie,ee,te,_e.convert(Ge),_e.convert(We),0);const st=ne!==null?k.get(ne).__webglFramebuffer:null;_.bindFramebuffer(L.FRAMEBUFFER,st);const Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await K0(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ee),L.deleteBuffer(Ue),L.deleteSync(Mt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,X=null,ie=0){const ee=Math.pow(2,-ie),te=Math.floor(N.image.width*ee),Ee=Math.floor(N.image.height*ee),Ce=X!==null?X.x:0,Se=X!==null?X.y:0;G.setTexture2D(N,0),L.copyTexSubImage2D(L.TEXTURE_2D,ie,0,0,Ce,Se,te,Ee),_.unbindTexture()},this.copyTextureToTexture=function(N,X,ie=null,ee=null,te=0,Ee=0){let Ce,Se,Pe,De,Ge,We,Ue,st,Mt;const _t=N.isCompressedTexture?N.mipmaps[Ee]:N.image;if(ie!==null)Ce=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,De=ie.min.x,Ge=ie.min.y,We=ie.isBox3?ie.min.z:0;else{const yt=Math.pow(2,-te);Ce=Math.floor(_t.width*yt),Se=Math.floor(_t.height*yt),N.isDataArrayTexture?Pe=_t.depth:N.isData3DTexture?Pe=Math.floor(_t.depth*yt):Pe=1,De=0,Ge=0,We=0}ee!==null?(Ue=ee.x,st=ee.y,Mt=ee.z):(Ue=0,st=0,Mt=0);const at=_e.convert(X.format),Lt=_e.convert(X.type);let Re;X.isData3DTexture?(G.setTexture3D(X,0),Re=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(G.setTexture2DArray(X,0),Re=L.TEXTURE_2D_ARRAY):(G.setTexture2D(X,0),Re=L.TEXTURE_2D),_.activeTexture(L.TEXTURE0),_.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),_.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),_.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);const Wt=_.getParameter(L.UNPACK_ROW_LENGTH),Je=_.getParameter(L.UNPACK_IMAGE_HEIGHT),Yt=_.getParameter(L.UNPACK_SKIP_PIXELS),cn=_.getParameter(L.UNPACK_SKIP_ROWS),Fn=_.getParameter(L.UNPACK_SKIP_IMAGES);_.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),_.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),_.pixelStorei(L.UNPACK_SKIP_PIXELS,De),_.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),_.pixelStorei(L.UNPACK_SKIP_IMAGES,We);const yi=N.isDataArrayTexture||N.isData3DTexture,ot=X.isDataArrayTexture||X.isData3DTexture;if(N.isDepthTexture){const yt=k.get(N),Un=k.get(X),dt=k.get(yt.__renderTarget),On=k.get(Un.__renderTarget);_.bindFramebuffer(L.READ_FRAMEBUFFER,dt.__webglFramebuffer),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let bi=0;bi<Pe;bi++)yi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(N).__webglTexture,te,We+bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(X).__webglTexture,Ee,Mt+bi)),L.blitFramebuffer(De,Ge,Ce,Se,Ue,st,Ce,Se,L.DEPTH_BUFFER_BIT,L.NEAREST);_.bindFramebuffer(L.READ_FRAMEBUFFER,null),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(te!==0||N.isRenderTargetTexture||k.has(N)){const yt=k.get(N),Un=k.get(X);_.bindFramebuffer(L.READ_FRAMEBUFFER,B),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let dt=0;dt<Pe;dt++)yi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.__webglTexture,te,We+dt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yt.__webglTexture,te),ot?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Un.__webglTexture,Ee,Mt+dt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Un.__webglTexture,Ee),te!==0?L.blitFramebuffer(De,Ge,Ce,Se,Ue,st,Ce,Se,L.COLOR_BUFFER_BIT,L.NEAREST):ot?L.copyTexSubImage3D(Re,Ee,Ue,st,Mt+dt,De,Ge,Ce,Se):L.copyTexSubImage2D(Re,Ee,Ue,st,De,Ge,Ce,Se);_.bindFramebuffer(L.READ_FRAMEBUFFER,null),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ot?N.isDataTexture||N.isData3DTexture?L.texSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,Lt,_t.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,_t.data):L.texSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,Lt,_t):N.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ee,Ue,st,Ce,Se,at,Lt,_t.data):N.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ee,Ue,st,_t.width,_t.height,at,_t.data):L.texSubImage2D(L.TEXTURE_2D,Ee,Ue,st,Ce,Se,at,Lt,_t);_.pixelStorei(L.UNPACK_ROW_LENGTH,Wt),_.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),_.pixelStorei(L.UNPACK_SKIP_PIXELS,Yt),_.pixelStorei(L.UNPACK_SKIP_ROWS,cn),_.pixelStorei(L.UNPACK_SKIP_IMAGES,Fn),Ee===0&&X.generateMipmaps&&L.generateMipmap(Re),_.unbindTexture()},this.initRenderTarget=function(N){k.get(N).__webglFramebuffer===void 0&&G.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?G.setTextureCube(N,0):N.isData3DTexture?G.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?G.setTexture2DArray(N,0):G.setTexture2D(N,0),_.unbindTexture()},this.resetState=function(){Y=0,W=0,ne=null,_.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const Ry=[{text:"Вопросы кончились",sub:"сближение с массивом данных",crack:0,light:2875596},{text:"Считаем результаты..",sub:"манёвр уклонения выполнен",crack:1,light:15357964},{text:"Финал уже близко",sub:"отказ двигателя левого борта",crack:2,light:16723804},{text:"Кто же победил?",sub:"критический разлом системы",crack:4,light:10116351,final:!0}],Ua=[3400,2700,2200,1900],qo=640,hd=560,Cy=320,fd=["#2be0cc","#ea580c","#9a5cff","#ff2f5c","#4d9fff"],Oa=220,lr=300,pd=.46,md=820,us=n=>-(n+1)*qo,Ny=n=>n===1?1:1-Math.pow(2,-10*n),hs=n=>new Promise(e=>setTimeout(e,n));function Py(){const n=new ui,e=[],t=new ti({color:8003624,metalness:.55,roughness:.38,emissive:1705224,emissiveIntensity:.4}),i=new Ac(.42,.95,12),s=new ht(i,t);s.rotation.x=Math.PI/2,s.position.set(0,0,-1.55),n.add(s),e.push(i,t);const r=new Gi(.42,.36,1.9,12),o=new ht(r,t);o.rotation.x=Math.PI/2,o.position.set(0,0,-.15),n.add(o),e.push(r);const c=new vi(.5,.14,1),l=new ti({color:1316636,metalness:.5,roughness:.6}),d=new ht(c,l);d.position.set(.08,.38,-.1),d.rotation.z=.1,n.add(d),e.push(c,l);const u=new ti({color:790547,emissive:2875596,emissiveIntensity:2.2,metalness:.2,roughness:.3}),p=new Dr(.13,12,12),f=new ht(p,u);f.position.set(0,-.05,-2),n.add(f),e.push(p,u);const m=new Dr(.06,8,8);[-.22,.22].forEach(T=>{const C=new ht(m,u);C.position.set(T,.12,-1.7),n.add(C)}),e.push(m);const g=new Gi(.06,.06,1.4,6),v=new ti({color:1711394,metalness:.7,roughness:.4});e.push(g,v);const x=new vi(.04,.86,.05),h=new ti({color:658447,metalness:.4,roughness:.6});e.push(x,h);const w=new Gi(.5,.5,.07,16),S=new ti({color:1382429,metalness:.6,roughness:.45});e.push(w,S);const b=new Rc(.6,.09,8,20);e.push(b);function A(T,C){const I=new ui,P=new ht(g,v);P.rotation.z=Math.PI/2,P.position.set(T*.72,-.08,.15),I.add(P);const U=T*1.45,B=new ht(w,S);B.rotation.x=Math.PI/2,B.position.set(U,-.08,.15),I.add(B);const z=new ti({color:855826,metalness:.75,roughness:.3,emissive:C,emissiveIntensity:1.4}),Y=new ht(b,z);Y.position.copy(B.position),I.add(Y),e.push(z);const W=new ui;W.position.copy(B.position);for(let ne=0;ne<5;ne++){const Z=new ht(x,h);Z.rotation.z=ne/5*Math.PI,W.add(Z)}return I.add(W),{pod:I,rim:Y,spokes:W}}const M=A(-1,2875596),E=A(1,15357964);n.add(M.pod,E.pod);const y=new fi(2875596,2.2,14,2);return y.position.set(0,0,-1.4),n.add(y),{group:n,rotorL:M,rotorR:E,engineLight:y,disposables:e}}function Ly(n=60){const e=new Bt,t=new Float32Array(n*3),i=new Float32Array(n),s=new Float32Array(n*3);e.setAttribute("position",new zt(t,3));const r=new Gr({color:16757575,size:2.6,transparent:!0,opacity:.9,blending:xi,depthWrite:!1}),o=new Tc(e,r);let c=0;function l(u,p,f,m){for(let g=0;g<m;g++){const v=c;c=(c+1)%n,i[v]=.4+Math.random()*.35,t[v*3]=u,t[v*3+1]=p,t[v*3+2]=f,s[v*3]=(Math.random()-.5)*3.2,s[v*3+1]=(Math.random()-.5)*3.2-1,s[v*3+2]=(Math.random()-.5)*3.2}}function d(u){for(let p=0;p<n;p++){if(i[p]<=0){t[p*3+1]=-9999;continue}i[p]-=u,t[p*3]+=s[p*3]*u,t[p*3+1]+=s[p*3+1]*u,t[p*3+2]+=s[p*3+2]*u,i[p]<=0&&(t[p*3+1]=-9999)}e.attributes.position.needsUpdate=!0}return{points:o,geo:e,mat:r,spawn:l,tick:d}}function Iy({onDone:n,phases:e=Ry}){const t=D.useRef(null),i=D.useRef(null),s=D.useRef(null),r=D.useRef(null),o=D.useRef(null),c=D.useRef(null),l=D.useRef(null),d=D.useRef(n);d.current=n;const u=D.useRef(e);u.current=e;const p=D.useRef(()=>{});$d();const f=D.useMemo(()=>e.map(m=>m.text).join(" → "),[e]);return D.useEffect(()=>{let m=!1,g=!1;const v=()=>{g||(g=!0,d.current())};p.current=v;const x=u.current,h=l.current,w=i.current,S=(w==null?void 0:w.getContext("2d"))??null;let b=[],A=0;function M(){w&&(w.width=window.innerWidth,w.height=window.innerHeight)}M();function E(xe,L){b=[];let ce=0;const re=7;function R(F,k,G,Q,$,j){const V=3+Math.floor(Math.random()*4),se=[[F,k]];let de=G,ae=F,oe=k;for(let me=0;me<V;me++){de+=(Math.random()-.5)*.9;const be=Q/V*(.55+Math.random()*.85);if(ae+=Math.cos(de)*be,oe+=Math.sin(de)*be,se.push([ae,oe]),$>0&&Math.random()<.58){const Le=de+(Math.random()<.5?1:-1)*(.4+Math.random()*1.1);R(ae,oe,Le,Q*(.3+Math.random()*.35),$-1,j*.76)}}b.push({pts:se,color:fd[ce++%fd.length],width:j})}for(let F=0;F<re;F++){const k=xe*(.1+Math.random()*.8),G=L*(.08+Math.random()*.84),Q=7+Math.floor(Math.random()*7);let $=Math.random()*Math.PI*2;for(let j=0;j<Q;j++){$+=Math.PI*2/Q*(.55+Math.random()*.9);const V=Math.max(xe,L)*(.16+Math.random()*.46);R(k,G,$,V,2,.9)}}b.slice().forEach(F=>{if(F.pts.length<3||Math.random()>=.55)return;const[k,G]=F.pts[1+Math.floor(Math.random()*(F.pts.length-2))];R(k,G,Math.random()*Math.PI*2,Math.max(xe,L)*(.08+Math.random()*.22),1,.55)})}function y(xe){if(!S||xe<=0)return;const L=Math.min(1,xe/2.5),ce=Math.round(b.length*L);for(let re=0;re<ce;re++){const R=b[re];S.lineWidth=R.width*(.9+xe*.1),S.strokeStyle=R.color,S.globalAlpha=.7+xe*.07,S.shadowColor=R.color,S.shadowBlur=5+xe*2.4,S.beginPath(),R.pts.forEach(([_,F],k)=>k===0?S.moveTo(_,F):S.lineTo(_,F)),S.stroke()}S.globalAlpha=1,S.shadowBlur=0}function T(xe,L,ce){S&&(S.clearRect(0,0,L,ce),y(xe))}function C(xe=!1){const L=o.current;if(!L)return;const ce=xe?"fincine-hit-big":"fincine-hit";L.classList.remove("fincine-hit","fincine-hit-big"),L.offsetWidth,L.classList.add(ce)}function I(){h&&(h.currentTime=0,h.play().catch(()=>{}))}let P=null,U=null,B=null,z=0,Y=!1,W=-1;const Z=document.createElement("canvas").getContext("2d");Z.font=`700 ${Oa}px "Rajdhani", sans-serif`;const he=[],pe=[];function ge(xe,L,ce=1){const re=xe.toUpperCase(),R=Oa*.05,_=Math.ceil(Z.measureText(re).width),F=Math.max(200,_+140+R*2),k=document.createElement("canvas");k.width=F,k.height=lr;const G=k.getContext("2d");G.font=`700 ${Oa}px "Rajdhani", sans-serif`,G.textAlign="center",G.textBaseline="middle",G.lineJoin="round",G.shadowColor=L,G.shadowBlur=60,G.strokeStyle="#eef6f4",G.lineWidth=R,G.strokeText(re,F/2,lr/2),G.fillStyle="#eef6f4",G.fillText(re,F/2,lr/2);const Q=new Ku(k);Q.anisotropy=4;let $=F*pd*ce,j=lr*pd*ce;if($>md*ce){const V=md*ce/$;$*=V,j*=V}return{tex:Q,worldW:$,worldH:j}}function Oe(xe,L,ce,re){const{tex:R,worldW:_,worldH:F}=ge(xe,ce,re),k=new es(_,F),G=new Xn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Q=new ht(k,G);Q.position.set(0,8,L),Q.visible=!1,U.add(Q);const $=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:2875596,opacity:0})),j=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:16723804,opacity:0}));return $.position.copy(Q.position),j.position.copy(Q.position),$.visible=!1,j.visible=!1,U.add($),U.add(j),pe.push(k,G,R,$.material,j.material),{mesh:Q,ghostCy:$,ghostMg:j}}const ye={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0,focusY:null,droneRoll:0,droneBob:0,engineOutT:0,impactT:0};let Be,q,O=null,K=null,ue=0;function Ae(){const xe=t.current;if(!xe)return;P=new uh({canvas:xe,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),P.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),U=new Wu,U.fog=new jr(263946,.0012),B=new Ht(58,window.innerWidth/window.innerHeight,1,6e3),B.position.set(0,0,40),U.add(new nh(928300,1));const L=qo*x.length+600,ce=700,re=new Bt,R=new Float32Array(ce*3),_=new Float32Array(ce*3),F=[2875596,10116351,15357964];for(let $=0;$<ce;$++){const j=60+Math.random()*280,V=Math.random()*Math.PI*2;R[$*3]=Math.cos(V)*j,R[$*3+1]=Math.sin(V)*j,R[$*3+2]=-Math.random()*L;const se=new Xe(F[$%F.length]);_[$*3]=se.r,_[$*3+1]=se.g,_[$*3+2]=se.b}re.setAttribute("position",new zt(R,3)),re.setAttribute("color",new zt(_,3));const k=new Gr({size:3,vertexColors:!0,transparent:!0,opacity:.8});U.add(new Tc(re,k)),pe.push(re,k),x.forEach(($,j)=>{const V=us(j),se="#"+$.light.toString(16).padStart(6,"0");he.push(Oe($.text,V,se,$.final?1.35:1));const de=new fi($.light,2.6,950,2);de.position.set(0,40,V+60),U.add(de)}),Be=new fi(15357964,3.4,550,2),q=new fi(10116351,2.2,550,2),U.add(Be),U.add(q),O=Py(),B.add(O.group),O.group.position.set(1.3,-1,-6.5),K=Ly(),O.group.add(K.points),pe.push(K.geo,K.mat),U.add(B),Y=!0,ve();const G=Math.random()*1e3;ye.camZ=-qo*.6;function Q($){if(!P||!U||!B||!O||!K)return;const j=ue?Math.min(.05,($-ue)/1e3):.016;ue=$;const V=.15+Math.min(1,Math.max(0,(W+1)/x.length))*.85,se=ye.impactT;se>0&&(ye.impactT=Math.max(0,se-j));const de=Math.sin($*.0016+G)*(1+V*2.2+se*6)+Math.sin($*.0043)*.5*V,ae=Math.cos($*.002+G)*(.9+V*1.8+se*5)+Math.cos($*.0038)*.45*V;B.position.x=de+ye.camX,B.position.y=ae+6,B.position.z=ye.camZ+ye.warpKick;const oe=ye.yawKick,me=B.position.x+Math.sin(oe)*640,be=ye.focusY??B.position.y-4;B.lookAt(me,be,ye.focusZ),B.rotateZ(-oe*.55);const Le=58+ye.fovKick*(14+V*10)+se*24;Math.abs(B.fov-Le)>.01&&(B.fov=Le,B.updateProjectionMatrix()),Be.position.set(Math.sin($*6e-4)*80,30,ye.camZ-120),q.position.set(Math.cos($*7e-4)*80,-10,ye.camZ-200),ye.droneRoll=ye.droneRoll*.9+-oe*1.4*.1;const H=1.6+V*2.4;ye.droneBob=Math.sin($*.001*H)*(.12+V*.35),O.group.rotation.z=ye.droneRoll*.6+(se>0?Math.sin($*.09)*1.15*se:0),O.group.rotation.x=Math.sin($*.0013)*.06*(1+V)+(se>0?Math.cos($*.11)*.75*se:0);const Me=j*(6+V*10);O.rotorR.spokes.rotation.z+=Me;let le=-1+ye.droneBob;ye.engineOutT>0?(ye.engineOutT-=j,le-=1-Math.max(0,ye.engineOutT)/.5<1?Math.sin((.5-ye.engineOutT)*9)*.4:0,O.rotorL.spokes.rotation.z+=Me*.12,O.rotorL.rim.material.emissiveIntensity=Math.random()*.6,Math.random()<.5&&K.spawn(-1.45,-.08,.15,2)):(O.rotorL.spokes.rotation.z+=Me,O.rotorL.rim.material.emissiveIntensity=1.4+Math.sin($*.01)*.3),O.group.position.y=le,O.group.position.x=1.3+Math.sin($*9e-4)*.25*(1+V),O.group.position.z=-6.5-(se>0?se*2.6:0),K.tick(j),he.forEach(_e=>{_e.mesh.visible&&_e.mesh.quaternion.copy(B.quaternion),_e.ghostCy.visible&&_e.ghostCy.quaternion.copy(B.quaternion),_e.ghostMg.visible&&_e.ghostMg.quaternion.copy(B.quaternion)}),P.render(U,B),z=requestAnimationFrame(Q)}z=requestAnimationFrame(Q)}function ve(){!Y||!P||!B||(P.setSize(window.innerWidth,window.innerHeight),B.aspect=window.innerWidth/window.innerHeight,B.updateProjectionMatrix())}function Fe(){ve(),M(),E(window.innerWidth,window.innerHeight),T(A,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Fe,{passive:!0});function je(xe,L=600){const ce=W;W=xe;const re=he[xe];if(!re)return;re.mesh.visible=!0,re.mesh.material.opacity=0;const R=ce>=0?he[ce]:null,_=performance.now();function F(){const k=Math.min(1,(performance.now()-_)/L);re.mesh.material.opacity=k,R&&(R.mesh.material.opacity=1-k),k<1?requestAnimationFrame(F):R&&(R.mesh.visible=!1)}F()}function Ze(xe=.5){if(W<0)return;const L=he[W];if(!L)return;const ce=(14+Math.random()*12)*(.7+xe*.6),re=Math.min(1,.45+xe*.3);L.ghostCy.visible=!0,L.ghostCy.material.opacity=re,L.ghostCy.position.x=-ce,L.ghostMg.visible=!0,L.ghostMg.material.opacity=re,L.ghostMg.position.x=ce,setTimeout(()=>{L.ghostCy.material.opacity=0,L.ghostCy.visible=!1,L.ghostCy.position.x=0,L.ghostMg.material.opacity=0,L.ghostMg.visible=!1,L.ghostMg.position.x=0},(120+Math.random()*90)*(.8+xe*.5)),xe>.75&&Math.random()<.65&&setTimeout(()=>Ze(xe*.55),70+Math.random()*70)}async function $e(xe,L,ce,re,R){const _=ye.camZ,F=ye.camX,k=performance.now();return ye.warpKick=(Math.random()-.5)*40,ye.yawKick=R*re,ye.fovKick=1,new Promise(G=>{function Q($){if(m){G();return}const j=Math.min(1,($-k)/ce),V=Ny(j);ye.camZ=_+(xe-_)*V,ye.camX=F+(L-F)*V,ye.warpKick*=.91,ye.yawKick*=.972,ye.fovKick*=.96,j<1?requestAnimationFrame(Q):G()}requestAnimationFrame(Q)})}function Ve(xe=1,L=420){if(!Y||!S||!t.current)return;const ce=window.innerWidth,re=window.innerHeight,R=performance.now()+L;function _(){if(performance.now()>R){T(A,ce,re);return}S.clearRect(0,0,ce,re),y(A);const k=5+Math.floor(Math.random()*9*xe);for(let Q=0;Q<k;Q++){const $=Math.random()*re,j=4+Math.random()*56*xe,V=(Math.random()-.5)*150*xe;try{S.drawImage(t.current,0,$,ce,j,V,$,ce,j)}catch{}}S.globalCompositeOperation="screen";const G=Math.round(6*xe);for(let Q=0;Q<G;Q++){const $=Math.random()*re;S.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],S.globalAlpha=.35+Math.random()*.35,S.lineWidth=.6+Math.random()*1.8,S.beginPath(),S.moveTo(0,$),S.lineTo(ce,$),S.stroke()}if(S.globalCompositeOperation="source-over",S.globalAlpha=1,Math.random()<xe*.14){S.globalAlpha=.5;for(let Q=0;Q<240;Q++)S.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",S.fillRect(Math.random()*ce,Math.random()*re,2,2);S.globalAlpha=1}requestAnimationFrame(_)}_()}function ut(xe=1,L=340){if(!Y||!S)return;const ce=window.innerWidth,re=window.innerHeight,R=ce/2,_=re/2,F=14+Math.floor(14*xe),k=Array.from({length:F},()=>Math.random()*Math.PI*2),G=performance.now();function Q(){const j=(performance.now()-G)/L;if(j>=1){T(A,ce,re);return}S.save(),S.globalCompositeOperation="screen",k.forEach(V=>{const se=30+j*340,de=se+100+Math.random()*170,ae=R+Math.cos(V)*se,oe=_+Math.sin(V)*se,me=R+Math.cos(V)*de,be=_+Math.sin(V)*de;S.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",S.globalAlpha=(1-j)*(.3+Math.random()*.34)*xe,S.lineWidth=1.2+Math.random()*2,S.beginPath(),S.moveTo(ae,oe),S.lineTo(me,be),S.stroke()}),S.restore(),requestAnimationFrame(Q)}Q()}async function ft(xe=900){const L=window.innerWidth,ce=window.innerHeight;if(!S)return;const re=performance.now(),R=b.map(()=>Math.random()*.25);await new Promise(_=>{function F(){if(m){_();return}const k=Math.min(1,(performance.now()-re)/xe);S.clearRect(0,0,L,ce),b.forEach((G,Q)=>{const $=Math.min(1,Math.max(0,(k-R[Q])/(1-R[Q])));if($<=0)return;const j=G.pts,V=j.length-1,se=$*V;S.lineWidth=G.width*(1+k*.45),S.strokeStyle=G.color,S.globalAlpha=.65+k*.32,S.shadowColor=G.color,S.shadowBlur=3+k*6,S.beginPath(),S.moveTo(j[0][0],j[0][1]);for(let oe=0;oe<Math.floor(se);oe++)S.lineTo(j[oe+1][0],j[oe+1][1]);const de=Math.floor(se),ae=se-de;if(de<V&&ae>0){const[oe,me]=j[de],[be,Le]=j[de+1];S.lineTo(oe+(be-oe)*ae,me+(Le-me)*ae)}S.stroke()}),S.globalAlpha=1,S.shadowBlur=0,k<1?requestAnimationFrame(F):_()}F()})}async function xt(){ye.impactT=.55,C(!0),K&&(K.spawn(0,-.05,-2,28),K.spawn(-1.45,-.08,.15,16),K.spawn(1.45,-.08,.15,16)),Ve(1.6,340),ut(1.4,260),await hs(160)}async function vt(){C(!0);const xe=c.current;if(!xe)return;xe.innerHTML="";const L=window.innerWidth,ce=window.innerHeight,re=12,R=8,_=L/re,F=ce/R,k=L/2,G=ce/2,Q=[];for(let $=0;$<R;$++)for(let j=0;j<re;j++){const V=j*_,se=$*F,de=()=>(Math.random()-.5)*16,ae=document.createElement("div");ae.className="fincine-shard",ae.style.left=V+"px",ae.style.top=se+"px",ae.style.width=_+2+"px",ae.style.height=F+2+"px",ae.style.clipPath=`polygon(${de()}px ${de()}px, ${_+de()}px ${de()}px, ${_+de()}px ${F+de()}px, ${de()}px ${F+de()}px)`,xe.appendChild(ae);const oe=V+_/2-k,me=se+F/2-G,be=Math.hypot(oe,me)||1;Q.push({div:ae,dx:oe/be,dy:me/be,delay:be/Math.max(L,ce)*200+Math.random()*70})}Q.forEach(({div:$,dx:j,dy:V,delay:se})=>{const de=70+Math.random()*160,ae=460+Math.random()*460,oe=(Math.random()-.5)*460;$.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.96,offset:0},{transform:`translate(${j*de}px, ${V*de-22}px) rotate(${oe*.3}deg) scale(.9)`,opacity:.9,offset:.2},{transform:`translate(${j*de*1.4}px, ${V*de+ae}px) rotate(${oe}deg) scale(.32)`,opacity:0,offset:1}],{duration:1250,delay:se,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await hs(1530),xe.innerHTML=""}async function ct(){if(E(window.innerWidth,window.innerHeight),Ae(),I(),s.current&&s.current.classList.add("fincine-on"),await hs(900),!m){for(let xe=0;xe<x.length&&!m;xe++){const L=x[xe];A=L.crack,r.current&&(r.current.innerHTML=L.final?L.sub:`${L.sub} · рассинхрон канала <b>${L.crack}/4</b>`),je(xe),ye.focusZ=us(xe),L.final&&(ye.focusY=8);const ce=xe%2===0?1:-1;if(L.final){const re=us(xe)+hd+280;if(await $e(re,0,Ua[xe]??2200,.35,ce),m||(Ze(.4+L.crack*.2),Ve(Math.min(1.5,.45+L.crack*.27),300),T(A,window.innerWidth,window.innerHeight),await hs(700),await $e(us(xe)-Cy,-150,950,.5,ce),m))return}else{const re=ce*70,R=us(xe)+hd;if(L.crack>=2&&setTimeout(()=>{m||(ye.engineOutT=.5)},Ua[xe]*.4),await $e(R,re,Ua[xe]??2200,.55+L.crack*.1,ce),m)return}Ze(.4+L.crack*.2),Ve(Math.min(1.5,.45+L.crack*.27),L.final?360:240+L.crack*30),L.final||ut(.8+L.crack*.2,300+L.crack*20),L.crack>=3&&C(!0),T(A,window.innerWidth,window.innerHeight)}m||(await xt(),!m&&(await ft(850),!m&&(await hs(140),await vt(),!m&&v())))}}return ct(),()=>{m=!0,window.removeEventListener("resize",Fe),cancelAnimationFrame(z),pe.forEach(xe=>xe.dispose()),O==null||O.disposables.forEach(xe=>xe.dispose()),P==null||P.dispose();try{h==null||h.pause()}catch{}}},[]),a.jsxs("div",{className:"fincine-root",onClick:()=>p.current(),children:[a.jsx("canvas",{ref:t,className:"fincine-gl"}),a.jsx("canvas",{ref:i,className:"fincine-crack"}),a.jsx("div",{ref:c,className:"fincine-shatter-layer"}),a.jsx("div",{className:"fincine-vignette"}),a.jsx("div",{className:"fincine-scanlines"}),a.jsx("div",{ref:o,className:"fincine-noise"}),a.jsxs("div",{ref:s,className:"fincine-label","aria-hidden":!f,children:[a.jsx("div",{className:"fincine-eyebrow",children:"// финальный заход"}),a.jsx("div",{ref:r,className:"fincine-sub"})]}),a.jsx("div",{className:"fincine-skip",children:"нажмите, чтобы пропустить →"}),a.jsx(nc,{}),a.jsx("audio",{ref:l,src:"/quiz-party/intro.mp3",preload:"auto"})]})}function fs(){return a.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&nu()},children:"⟲ Новая игра"})}function Dy({pack:n,gameState:e}){var he,pe,ge,Oe,ye,Be;const t=e.game_id,i=Dn(t),s=Zi(t),r=Vp(e),{totals:o,roundScores:c,rows:l,places:d,scored:u,plan:p}=Wp(n,i,s,r),f=r==="bar",m=r==="secret",{game_id:g,round_number:v}=e,x=((he=uu(e))==null?void 0:he.epoch)??0,h=e.question_index??0,[w,S]=D.useState(!((pe=n.settings)!=null&&pe.show_final_cinematic));Su(n,w);const b=D.useRef(null),A=rn([l.length],{shrinkBefore:b,minScale:.3}),M=u.map(({r:q,i:O})=>{var Ae;let K=null,ue=-1/0;for(const ve of i){const Fe=((Ae=c.get(ve.id))==null?void 0:Ae[O])??0;Fe>ue&&(ue=Fe,K=ve)}return{round:q,idx:O,team:K,score:ue}}),E=3e3,y=1e4,T=M.length,C=()=>void Qa(hu(e),h+1).catch(nt);D.useEffect(()=>{if(!$p({bookFin:m,bar:f,step:h,winnerStep:T,cinematicDone:w}))return;const q=h===T?y:E,O={game_id:g,round_number:v,phase:"finale",question_index:h,finaleEpoch:x};let K=!1;const ue=setTimeout(()=>void fu(O,h+1,()=>K).catch(nt),q);return()=>{K=!0,clearTimeout(ue)}},[m,f,h,T,w,g,v,x]);const[I,P]=D.useState(0);D.useEffect(()=>{if(P(0),m||l.length===0)return;let q=!1,O=0,K;const ue=()=>{q||(O+=1,P(O),!(O>=l.length)&&(K=setTimeout(ue,Math.max(320,900-90*O))))};return K=setTimeout(ue,Math.max(320,900-90*O)),()=>{q=!0,clearTimeout(K)}},[l.length,h,f,m]);const U=Tt(n.theme);if(!w)return n.theme==="theatre"?a.jsx(gm,{onDone:()=>S(!0)}):U?a.jsx(qm,{hues:i.map(q=>Rn(q.color)),onDone:()=>S(!0)}):a.jsx(Iy,{onDone:()=>S(!0)});if(p)return a.jsx(l0,{pack:n,teams:i,plan:p,gameState:e,newGame:a.jsx(fs,{})},x);if(n.theme==="theatre"){const q=f?d.length:T+1;return a.jsxs(a.Fragment,{children:[a.jsx(xm,{places:d,pack:n,rows:l,scores:c,bar:f,step:h,revealed:I,winners:M}),a.jsx(St,{children:h<q?a.jsx("button",{onClick:C,children:"Дальше →"}):a.jsx(fs,{})})]})}if(U){const q=a.jsx(St,{children:a.jsx(fs,{})}),O=u.map(ve=>ve.i),K={kind:"final",title:"Итоги игры",sub:"разбивка по раундам",flip:!1,cols:O.map(ve=>Ft(n,ve)),rows:uc(l,c,O,Wn)},ue=a.jsxs(a.Fragment,{children:[a.jsx(hc,{view:K,reveal:I,flipKey:null}),q]}),Ae=C;if(f){if(h>=d.length)return ue;const ve=new Set(d.slice(0,h+1)),Fe=ym(l,Wn,Rn).filter(je=>ve.has(je.place));return a.jsx(Bi,{view:{state:"medals",slots:Fe},step:`medals-${h}`,only:d[h]-1,onClick:Ae})}if(h<T){const ve=M.map(Fe=>({n:Ft(n,Fe.idx),name:Fe.round.title_lines.join(" ").replace(/\s+/g," ").trim(),team:Fe.team?{name:Fe.team.name,color:Wn(Fe.team.color)}:null,pts:Fe.team?Fe.score:0}));return a.jsx(Bi,{view:{state:"retro",cards:ve,shown:h+1},step:`retro-${h}`,only:h,onClick:Ae})}if(h===T){const ve=l.filter(Fe=>Fe.place===1);return a.jsx(Bi,{view:{state:"winner",names:ve.map(Fe=>({name:Fe.team.name,color:Wn(Fe.team.color)})),sum:((ge=ve[0])==null?void 0:ge.total)??0,hues:i.map(Fe=>Rn(Fe.color))},step:"winner",onClick:Ae})}return ue}const B=["#ffd700","#ff2fa0","#00e5ff","#b6ff3c","#ff8c42"],z=a.jsx(a.Fragment,{children:Array.from({length:5},(q,O)=>a.jsxs("div",{className:"fw-burst",style:{left:`${12+O*19}%`,top:`${18+O%3*14}%`},children:[a.jsx("span",{className:"fw-flash",style:{background:`radial-gradient(circle, ${B[O%B.length]}55, transparent 70%)`,"--dur":`${2.2+O*.3}s`,"--delay":`${O*.45}s`}}),Array.from({length:10},(K,ue)=>a.jsx("span",{className:"fw-spark",style:{background:B[(O+ue)%B.length],"--a":`${ue*36}deg`,"--dur":`${2.2+O*.3}s`,"--delay":`${O*.45}s`}},ue))]},O))}),Y=n.theme==="ny_book",W=Y?` bk-fin bk-fin-v${hp()}`:"",ne=Y?[...fp]:["РЕЗУЛЬТАТЫ"],Z=a.jsxs("div",{className:"fin-breakdown",children:[a.jsx("div",{className:"mono-tag",children:"РАЗБИВКА ПО РАУНДАМ"}),a.jsx("div",{className:"fin-table-wrap",children:a.jsxs("table",{ref:A,className:`fin-table${fc(l.length)}`,style:{"--half":Math.ceil(l.length/2)},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),n.rounds.map((q,O)=>!q.off_scoreboard&&a.jsxs("th",{children:["Р",Ft(n,O),Y&&a.jsx("small",{className:"fin-rname",children:q.title_lines.join(" ").replace(/\s+/g," ").trim()})]},q.id)),a.jsx("th",{children:Y?"Итого":"Σ"})]})}),a.jsx("tbody",{children:l.map(({team:q,place:O,shared:K},ue)=>{const Ae=ue>=l.length-I;return a.jsxs("tr",{style:{"--tc":q.color},className:`fin-row${O<=3?" top3":""}${O===1?" fin-first":""}${Ae?" is-in":" is-veiled"}`,children:[a.jsxs("td",{className:"fin-pos",children:[O<=3&&a.jsx(pc,{place:O}),O,K&&a.jsx("span",{className:"sb-eq",children:"="})]}),a.jsx("td",{style:{color:q.color},children:n.theme==="ny_book"?a.jsx(Br,{em:!0,ch:1.9,name:q.name,color:q.color,icon:q.icon}):a.jsx("span",{className:"sb-name",children:q.name})}),n.rounds.map((ve,Fe)=>{var je;return!ve.off_scoreboard&&a.jsx("td",{children:((je=c.get(q.id))==null?void 0:je[Fe])??0},ve.id)}),a.jsx("td",{children:a.jsx("b",{children:o.get(q.id)??0})})]},q.id)})})]})})]});if(f){if(h>=d.length)return a.jsxs("div",{className:`host-screen grid-bg fin-screen${W}`,children:[z,a.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),a.jsx(Tn,{ref:b,theme:n.theme,lines:ne}),Z,a.jsx(St,{children:a.jsx(fs,{})})]});const q=d[h],O=l.filter(K=>K.place===q);return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:C,children:[q===1&&z,a.jsx("div",{className:"mono-tag",children:"НАГРАЖДЕНИЕ"}),a.jsxs("div",{className:`fin-award p${q}`,children:[a.jsxs("div",{className:"fin-award-place",children:[q," МЕСТО"]}),a.jsx("div",{className:"fin-award-medal",children:a.jsx(eo,{theme:n.theme,place:q})}),O.length>0?O.map(K=>Y?a.jsxs("div",{className:"fin-award-name bk-aw",children:[K.team.icon&&a.jsx(Oi,{className:"bk-aw-mark",icon:K.team.icon,color:K.team.color}),K.team.name]},K.team.id):a.jsx("div",{className:"fin-award-name",style:{color:K.team.color},children:K.team.name},K.team.id)):a.jsx("div",{className:"fin-award-name",children:"—"})]})]})}if(h<T){const q=M[h];return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:C,children:[a.jsx("div",{className:"mono-tag",children:"ВСПОМИНАЕМ ИГРУ"}),a.jsxs("div",{className:"fin-slide",children:[a.jsxs("div",{className:"fin-slide-round",children:["Раунд ",Ft(n,q.idx)," · ",q.round.title_lines.join(" ")]}),a.jsx("div",{className:"fin-slide-label",children:"лучший результат"}),Y&&q.team?a.jsxs("div",{className:"fin-slide-team bk-aw",children:[q.team.icon&&a.jsx(Oi,{className:"bk-aw-mark",icon:q.team.icon,color:q.team.color}),q.team.name]}):a.jsx("div",{className:"fin-slide-team",style:{color:(Oe=q.team)==null?void 0:Oe.color},children:((ye=q.team)==null?void 0:ye.name)??"—"})]}),a.jsx("div",{className:"fin-progress",children:a.jsx("i",{style:{animationDuration:"3s"}})},h),a.jsx("div",{className:"fin-dots",children:M.map((O,K)=>a.jsx("span",{className:K===h?"on":""},K))})]})}if(h===T){const q=l.filter(O=>O.place===1);return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:C,children:[z,a.jsx("div",{className:"mono-tag",children:q.length>1?"ПОБЕДИТЕЛИ ИГРЫ":"ПОБЕДИТЕЛЬ ИГРЫ"}),a.jsxs("div",{className:"fin-award p1",children:[a.jsx("div",{className:"fin-award-medal",children:a.jsx(eo,{theme:n.theme,place:1})}),q.length>0?q.map(O=>Y?a.jsxs("div",{className:"fin-award-name bk-aw",children:[O.team.icon&&a.jsx(Oi,{className:"bk-aw-mark",icon:O.team.icon,color:O.team.color}),O.team.name]},O.team.id):a.jsx("div",{className:"fin-award-name",style:{color:O.team.color},children:O.team.name},O.team.id)):a.jsx("div",{className:"fin-award-name",children:"—"}),a.jsx("div",{className:"fin-award-score",children:((Be=q[0])==null?void 0:Be.total)??0})]}),a.jsx("div",{className:"fin-progress",children:a.jsx("i",{style:{animationDuration:"10s"}})},"w")]})}return a.jsxs("div",{className:`host-screen grid-bg fin-screen${W}`,children:[z,a.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),a.jsx(Tn,{ref:Y?b:void 0,theme:n.theme,lines:ne}),Z,a.jsx(St,{children:a.jsx(fs,{})})]})}const Yo=1e3,Ms=292,Fy=Array.from({length:70},(n,e)=>({x:e*977%1900+10,y:e*613%1040+20,s:2+e%3,d:e%9*.6})),Uy=[{x:60,y:80,w:860,h:860}];function hh(n,e,t){const i=tf(n.bb,e,t);return{g:i,cx:o=>i.OX+(o-n.bb.c0)*i.P+i.P/2,cy:o=>i.OY+(o-n.bb.r0)*i.P+i.P/2,orb:i.P*(e==="complete"?.72:.62)}}function fh({m:n,mode:e,title:t,qn:i,qcount:s,cur:r,next:o=null,past:c,shown:l,curLit:d,clue:u,parts:p,lifts:f,tally:m,n:g,total:v,rootRef:x,cls:h="",bottom:w,right:S,maxW:b,side:A,timer:M=!0}){var q;const E=e!=="question",y=e==="complete",{cx:T,cy:C,orb:I}=hh(n,e,{bottom:w,right:S,maxW:b}),P=r!=null?n.wordCells(r):[],U=new Set(P.map(O=>`${O.r},${O.c}`)),B=new Set(o!=null?n.wordCells(o).map(O=>`${O.r},${O.c}`):[]),z=O=>n.wordCells(O).map((K,ue)=>`${ue?"L":"M"} ${T(K.c)} ${C(K.r)}`).join(" "),Y=r!=null?((q=n.W(r))==null?void 0:q.word)??"":"",W=Xd(Math.max(1,...(p??[]).map(O=>O.rows.length)),Math.max(Y.length,...(p??[]).map(O=>{var K;return((K=n.W(O.num))==null?void 0:K.word.length)??0}))),ne=W.ROWH===88&&W.COL===62&&W.lt===54,Z=ne?void 0:{"--lt":`${W.lt}px`,"--ltf":`${Math.round(W.lt*.555)}px`,"--gap":`${W.COL-W.lt}px`},he=O=>{const K=n.cellNums(O),ue=`${O.r},${O.c}`,Ae=K.some(Fe=>l(Fe)),ve=U.has(ue)&&!y;return y?"rev":ve?d?"rev":E?"seal":"act":Ae?"rev":K.some(Fe=>c(Fe))?"seal":"cold"},pe=O=>O.rows.map((K,ue)=>a.jsxs("div",{className:`cwC-trow ${O.cls}`,"data-ti":ue,style:{top:W.ROW0+ue*W.ROWH-W.ROWH/2,...ne?null:{height:W.ROWH,...Z},...O.hidden?{opacity:0}:null},children:[a.jsx("span",{className:`cwC-nm ${O.cls}`,style:{color:K.color},children:K.name}),a.jsx("span",{className:"cwC-cells",children:O.covered?a.jsx("span",{className:"cwC-al",children:Array.from({length:n.W(O.num).word.length},(Ae,ve)=>a.jsx("i",{className:"cwC-lt cov",children:a.jsx("b",{className:"ch",style:{opacity:0},children:"•"})},ve))}):a.jsx(By,{answer:K.answer,word:n.W(O.num).word,judged:O.judged})}),!O.covered&&O.judged&&a.jsx(ky,{v:K.verdict})]},K.key)),ge=O=>a.jsxs("div",{className:`cwC-ans ${O.cls}`,style:{top:Ms-44,...Z,...O.hidden?{opacity:0}:null},children:[a.jsx("span",{className:`cwC-lab ${O.cls}`,children:"Правильный ответ"}),a.jsx("span",{className:"cwC-cells",children:a.jsx("span",{className:"cwC-al",children:[...n.W(O.num).word.toUpperCase()].map((K,ue)=>a.jsx("i",{className:"cwC-lt ok big",children:a.jsx("b",{className:"ch",style:O.covered?{opacity:0}:void 0,children:K})},ue))})})]}),Oe=O=>a.jsxs("div",{className:`cwC-rec ${O.cls}${Sr(O.clue)}`,style:O.hidden?{opacity:0}:void 0,children:[a.jsxs("em",{children:["Разбор · слово ",O.num," · ",n.dirRu(O.num),O.recExtra??""]}),O.clue,O.note?a.jsx("span",{className:"cwC-rnote",children:O.note}):null]}),ye=m?ef(m.rows.length,n.nums.length):null,Be=!ye||ye.step===92&&ye.pip===40;return a.jsxs(gn,{rects:Uy,n:g,rootRef:x,cls:`s3 cw cwC ${h}`,children:[ic(t,i,s),a.jsx("div",{className:"cwC-dust","aria-hidden":!0,children:Fy.map((O,K)=>a.jsx("i",{style:{left:O.x,top:O.y,width:O.s,height:O.s,animationDelay:`${O.d}s`}},K))}),a.jsxs("div",{className:"cwC-map",children:[a.jsxs("svg",{className:"cwC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[n.nums.map(O=>{const K=y||c(O),ue=O===r&&!y;return a.jsx("path",{className:`cwC-line${ue?" now":K?" old":""}`,"data-n":O,...O===o?{"data-nx":1}:{},d:z(O)},O)}),f&&P.map((O,K)=>{const ue=Yo+K*W.COL+W.COL/2,Ae=T(O.c),ve=C(O.r);return a.jsx("path",{className:"cwC-beam","data-k":K,d:`M ${Ae} ${ve} C ${Ae+120} ${ve} ${ue-160} ${Ms} ${ue} ${Ms}`},K)})]}),n.cells.map(O=>{const K=n.cellNums(O),ue=`${O.r},${O.c}`,Ae=U.has(ue)&&!y,ve=P.findIndex(Fe=>Fe===O);return a.jsxs("div",{className:`cwC-orb ${he(O)}${O.words.length>1?" x":""}`,"data-n":K.join(" "),style:{left:T(O.c)-I/2,top:C(O.r)-I/2,width:I,height:I,"--d":`${(O.r*3+O.c)%7*.5}s`},...Ae&&E?{"data-cur":1,"data-k":ve,...K.some(Fe=>l(Fe))?{"data-old":1}:{}}:{},...B.has(ue)?{"data-nx":1}:{},children:[O.words.length>1&&a.jsx("i",{className:"flare"}),a.jsx("span",{className:"core",children:a.jsx("b",{className:"ch",style:{fontSize:I*.56},children:O.ch})}),O.num&&a.jsx("em",{className:"num",style:{left:-I*.1,top:-I*.28},children:O.num})]},ue)})]}),A,!E&&u&&a.jsxs("div",{className:"cwC-clue",children:[r!=null&&a.jsxs("div",{className:"k",children:["слово ",r," · ",n.dirRu(r)," · ",Y.length," ",Oy(Y.length)]}),a.jsx("div",{className:`t${Sr(u.text)}`,children:u.text}),u.answer?a.jsx("div",{className:"cwC-open",children:u.answer}):null,u.note?a.jsx("div",{className:"cwC-note",children:u.note}):null]}),E&&!y&&p&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"cwC-veil"}),p.map(O=>a.jsxs(D.Fragment,{children:[Oe(O),ge(O),pe(O),O.cls==="p1"&&f&&P.map((K,ue)=>a.jsx("div",{className:"cwC-lift","data-k":ue,style:{left:Yo+ue*W.COL,top:Ms-W.lt/2,...ne?null:{width:W.lt,height:W.lt,...Z}},children:a.jsx("i",{className:"cwC-lt ok big"})},"l"+ue))]},O.cls+O.num))]}),y&&m&&a.jsxs("div",{className:"cwC-tally",children:[a.jsxs("div",{className:"cwC-rec pd",children:[a.jsx("em",{children:"Кроссворд разгадан"}),"Угадано слов из ",n.nums.length]}),m.rows.map((O,K)=>a.jsxs("div",{className:"cwC-tr",style:{top:ye.top+K*ye.step,...Be?null:{height:Math.min(80,ye.step),"--pip":`${ye.pip}px`,"--pipf":`${Math.round(ye.pip/2)}px`}},children:[a.jsx("span",{className:"cwC-nm",style:{color:O.color},children:O.name}),a.jsx("span",{className:"pips",children:n.nums.map((ue,Ae)=>a.jsx("i",{className:O.pips[Ae]===!0?"ok":O.pips[Ae]===!1?"no":"nil",children:ue},ue))}),a.jsx("b",{className:"sum",children:O.sum})]},O.key))]}),!E&&M&&a.jsx(sc,{n:g,total:v})]})}const Oy=n=>{const e=n%10,t=n%100;return e===1&&t!==11?"буква":e>=2&&e<=4&&(t<12||t>14)?"буквы":"букв"};function By({answer:n,word:e,judged:t=!0}){if(n==null)return a.jsx("span",{className:"cwC-none",children:"не ответили"});const i=nf(n,e);if(!i)return a.jsx("span",{className:`cwC-txt${Sr(n)}`,children:a.jsx("b",{className:"ch",children:n})});const s=Math.max(e.length,i.length);return a.jsx("span",{className:"cwC-al",children:Array.from({length:s},(r,o)=>{const c=i[o];return a.jsx("i",{className:`cwC-lt ${c?t?c.st:"neu":"miss"}`,children:a.jsx("b",{className:"ch",children:(c==null?void 0:c.ch)??""})},o)})})}function ky({v:n}){return a.jsx("span",{className:`cwC-mk ${n===!0?"ok":n===!1?"no":"nil"}`,children:n===!0?a.jsxs(a.Fragment,{children:[a.jsx("b",{children:"✓"}),a.jsx("em",{children:"+1"})]}):n===!1?a.jsx("b",{children:"✗"}):a.jsx("b",{children:"—"})})}function jy(n,e,t){const i=Sr(n),s=i.includes("xxl")?31:i.includes("xl")?38:i.includes("lg")?44:52,o=40+Math.max(1,Math.ceil(n.length/(1260/(s*.52))))*s*1.14+(e?62:0)+(t?Math.ceil(t.length/90)*30:0);return Math.round(1046-o-24)}function zy({m:n,title:e,qn:t,qcount:i,cur:s,past:r,clue:o,answer:c,note:l,n:d,total:u,side:p,sideN:f}){const m=D.useRef(null),g=D.useMemo(()=>tt.utils.selector(m),[]),v=jy(o,!!c,c?l:""),x=f?1300:void 0;D.useLayoutEffect(()=>{const b=tt.timeline();return b.fromTo(g(".cwC-dust i"),{opacity:0},{opacity:1,duration:1,stagger:.01},0).fromTo(g(".cwC-line"),{strokeDashoffset:900},{strokeDashoffset:0,duration:1.2,stagger:.08,ease:"power2.out"},.2).fromTo(g(".cwC-orb"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.5,stagger:{each:.016,from:"random"},ease:"back.out(2)"},.4).fromTo(g(".cwC-clue"),{y:30,opacity:0},{y:0,opacity:1,duration:.7},1.2).fromTo(g(".cwC-side"),{opacity:0},{opacity:1,duration:.7},.8),()=>{b.kill()}},[]);const h=!!c,w=D.useRef(h);D.useLayoutEffect(()=>{if(!h||w.current){w.current=h;return}w.current=!0;const b=tt.timeline();return b.fromTo(g(".cwC-orb.rev .ch"),{opacity:0},{opacity:1,duration:.4,stagger:.1},0).fromTo(g(".cwC-open, .cwC-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5,stagger:.15},.3),()=>{b.kill()}},[h]);const S=f>0&&p?a.jsx("div",{className:`cwC-side${f>2?" grid":""}`,style:{left:1340,right:40,top:110,height:Math.max(180,v-130)},children:p}):null;return a.jsx(fh,{m:n,mode:"question",title:e,qn:t,qcount:i,cur:s,past:b=>r.has(b),shown:()=>!1,curLit:h,clue:{text:o,answer:c??void 0,note:c&&l?l:void 0},n:d,total:u,rootRef:m,cls:`st-question${h?" open":""}`,bottom:v,right:x,side:S})}function Gy({m:n,title:e,qn:t,qcount:i,cur:s,reviewed:r,revealed:o,checked:c,clue:l,note:d,rows:u,answered:p,tally:f,side:m,sideN:g}){var P;const v=D.useRef(null),x=D.useMemo(()=>tt.utils.selector(v),[]),[h,w]=D.useState(o?"open":"covered"),[S,b]=D.useState(!1);D.useEffect(()=>{o?h==="covered"&&w("anim"):w("covered")},[o]);const A=c&&h==="open",M=S&&f?"complete":"review",E=s!=null?((P=n.W(s))==null?void 0:P.word)??"":"",y=Xd(u.length,E.length);D.useLayoutEffect(()=>{const U=tt.timeline();return U.fromTo(x(".cwC-veil"),{opacity:0},{opacity:1,duration:.6},0).fromTo(x(".cwC-rec, .cwC-lab, .cwC-nm, .cwC-trow, .cwC-ans, .cwC-side"),{opacity:0,y:-14},{opacity:1,y:0,duration:.5,stagger:.03},.1),()=>{U.kill()}},[]),D.useLayoutEffect(()=>{if(h!=="anim"||s==null)return;const U=n.wordCells(s),B=Math.max(1,U.length),{cx:z,cy:Y,orb:W}=hh(n,"review",{maxW:Xr.review}),ne=tt.timeline({onComplete:()=>w(ge=>ge==="anim"?"open":ge)});ne.fromTo(x(".cwC-ans .ch, .cwC-trow .ch"),{opacity:0},{opacity:0,duration:.01},0).fromTo(x(".cwC-ans .cwC-lt, .cwC-trow .cwC-lt, .cwC-trow .cwC-none, .cwC-trow .cwC-txt"),{opacity:0,scale:.4},{opacity:0,scale:.4,duration:.01},0);const Z=Math.min(.12,.5/B);U.forEach((ge,Oe)=>{const ye=x(`.cwC-lift[data-k="${Oe}"]`)[0],Be=z(ge.c)-(Yo+Oe*y.COL+y.lt/2),q=Y(ge.r)-Ms,O=.1+Oe*Z,K=O+.9;ye&&ne.fromTo(ye,{x:Be,y:q,scale:W/y.lt,opacity:1},{keyframes:[{x:Be*.4,y:q*.4-60,scale:1.1,duration:.5,ease:"sine.inOut"},{x:0,y:0,scale:1,duration:.4,ease:"power2.out"}]},O).to(ye,{opacity:0,duration:.15},K),ne.fromTo(x(`.cwC-beam[data-k="${Oe}"]`),{strokeDashoffset:600,opacity:0},{strokeDashoffset:0,opacity:.9,duration:.5,ease:"power1.out"},O).to(x(`.cwC-beam[data-k="${Oe}"]`),{opacity:0,duration:.4},K-.1).fromTo(x(`.cwC-ans .cwC-lt:nth-child(${Oe+1})`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.2},K).fromTo(x(`.cwC-ans .cwC-lt:nth-child(${Oe+1}) .ch`),{opacity:0},{opacity:1,duration:.2},K).fromTo(x(`.cwC-orb[data-cur][data-k="${Oe}"]`),{"--on":0,"--glow":.6},{"--on":1,"--glow":1,duration:.35,ease:"power1.out"},K)});const he=Math.max(.1+(B-1)*Z+.9+.5,2),pe=Math.min(.55,2.4/Math.max(1,u.length));return u.forEach((ge,Oe)=>{ne.fromTo(x(`.cwC-trow[data-ti="${Oe}"] .cwC-lt, .cwC-trow[data-ti="${Oe}"] .cwC-none, .cwC-trow[data-ti="${Oe}"] .cwC-txt`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.3,stagger:.04,ease:"back.out(2)"},he+Oe*pe).fromTo(x(`.cwC-trow[data-ti="${Oe}"] .ch`),{opacity:0},{opacity:1,duration:.25,stagger:.04},he+Oe*pe+.1)}),ne.to({},{duration:.3}),()=>{ne.kill()}},[h]),D.useLayoutEffect(()=>{if(!A||M!=="review")return;const U=tt.timeline();return U.fromTo(x(".cwC-mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:.12,ease:"back.out(2.5)"},0),()=>{U.kill()}},[A]);const T=!!f&&A;D.useEffect(()=>{if(!T){b(!1);return}const U=setTimeout(()=>b(!0),8e3);return()=>clearTimeout(U)},[T]),D.useLayoutEffect(()=>{if(M!=="complete")return;const U=tt.timeline();return U.fromTo(x(".cwC-orb"),{"--glow":.4,scale:1},{"--glow":1,scale:1.12,duration:.5,yoyo:!0,repeat:1,stagger:{each:.02,from:"center"}},.2).fromTo(x(".cwC-tally > *"),{opacity:0,x:20},{opacity:1,x:0,duration:.45,stagger:.1},.6),()=>{U.kill()}},[M]);const C=h==="covered",I=s!=null?[{num:s,cls:"p1",covered:C,clue:l,judged:A,recExtra:C&&u.length?` · ответили ${p} ${sf(p)}`:"",note:A&&d?d:void 0,rows:u.map(U=>({...U,verdict:A?U.verdict:null}))}]:[];return a.jsx(fh,{m:n,mode:M,title:e,qn:t,qcount:i,cur:s,past:U=>r.has(U),shown:U=>r.has(U),curLit:h==="open",parts:I,lifts:h==="anim",tally:M==="complete"&&f?{rows:f}:void 0,n:null,total:1,rootRef:v,cls:`st-${M==="complete"?"complete":"review"} rev`,timer:!1,maxW:M==="complete"?Xr.complete:Xr.review,side:M==="review"&&g>0&&m?a.jsx("div",{className:`cwC-side${g>1?" row":""}`,style:{left:44,top:96,width:540,height:190},children:m}):void 0})}const xd=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n),Ki=n=>{var e;return((e=n.settings)==null?void 0:e.grid)??null};function ph(n){const e=Ki(n),t=D.useMemo(()=>rf(e),[e]),i=D.useMemo(()=>af(e,n.questions),[e,n.questions]);return{m:t,nums:i}}const mh=(n,e)=>a.jsx("div",{className:"cwC-sc",children:a.jsx("img",{src:n,alt:""})},e);function Hy({pack:n,round:e,q:t,qIndex:i,qCount:s,gameState:r,effectsSlot:o,actionsSlot:c}){var y;const{m:l,nums:d}=ph(e),u=r.timer_started_at,p=ec(u,e.timer_seconds,!0),m=((y=n.settings)!=null&&y.answers_reveal&&e.answers_reveal==="after_question",e.answers_reveal??"after_round")==="after_question"&&r.reveal,g=new Set(d.slice(0,i).filter(T=>T!=null)),v=t.media.question??[],x=t.media.hidden?[]:v.filter(iu),h=v.filter(T=>/\.(mp4|webm)$/i.test(T)),w=t.media.answer??[],S=m?w.filter(T=>!xd(T)):[],b=m?w.find(xd):void 0,A=S.length?S:x,M=t.answer.mode==="crossword_word"?t.answer.word:"",E=[...A.slice(0,4).map((T,C)=>mh(rt(T),C)),...t.media.hidden?[]:h.map((T,C)=>a.jsx("div",{className:"cwC-sc",children:a.jsx(Zc,{src:rt(T),hidden:!1,waitFor:!!t.media.voice,go:!!u})},"v"+C))];return a.jsxs(a.Fragment,{children:[a.jsx(nc,{}),o,b&&a.jsx(qd,{src:rt(b)}),t.media.hidden&&h.map((T,C)=>a.jsx(Zc,{src:rt(T),hidden:!0,waitFor:!!t.media.voice,go:!!u},C)),a.jsx(zy,{m:l,title:e.title_lines.join(" "),qn:i+1,qcount:s,cur:d[i]??null,past:g,clue:t.question_text.trim(),answer:m?M.toUpperCase():null,note:t.answer_note??"",n:u?p.left:e.timer_seconds,total:e.timer_seconds,side:E,sideN:E.length}),c]})}function Vy({pack:n,round:e,q:t,step:i,answers:s,teams:r,allTeams:o,revealed:c,checked:l,paper:d,effects:u,imgs:p,video:f,actions:m}){const{m:g,nums:v}=ph(e),x=(T,C)=>C?C.is_correct??ci(T.answer,C.answer_text):null,h=s.filter(T=>T.question_ref===`q-${t.id}`),w=[...r,...o.filter(T=>!r.some(C=>C.id===T.id)&&s.some(C=>C.team_id===T.id))],S=T=>Hi(Rn(T)),b=d?[]:w.map(T=>{var P;const C=h.find(U=>U.team_id===T.id),I=((P=C==null?void 0:C.answer_text)==null?void 0:P.trim())||null;return{key:T.id,name:`${"icon"in T&&T.icon?`${T.icon} `:""}${T.name}`,color:S(T.color),answer:I,verdict:x(t,C)}}),A=h.filter(T=>{var C;return(C=T.answer_text)==null?void 0:C.trim()}).length,M=new Set(v.slice(0,i).filter(T=>T!=null)),E=i>=e.questions.length-1;let y=null;return E&&!d&&w.length&&(y=w.map((T,C)=>{const I=g.nums.map(P=>{const U=v.indexOf(P),B=e.questions[U];return B?x(B,s.find(z=>z.question_ref===`q-${B.id}`&&z.team_id===T.id)):null});return{key:T.id,name:T.name,color:S(T.color),pips:I,sum:I.filter(P=>P===!0).length,i:C}}).sort((T,C)=>C.sum-T.sum||T.i-C.i)),a.jsxs(a.Fragment,{children:[u,a.jsx(Gy,{m:g,title:e.title_lines.join(" "),qn:i+1,qcount:e.questions.length,cur:v[i]??null,reviewed:M,revealed:c,checked:l,clue:t.question_text.trim(),note:t.answer_note??"",rows:b,answered:A,tally:y,side:[...f?[a.jsx("div",{className:"cwC-sc",children:f},"v")]:[],...p.slice(0,f?1:2).map((T,C)=>mh(rt(T),C))],sideN:Math.min(2,p.length+(f?1:0))}),m]})}const Ba={top:92,bottom:1050,head:56};function Wy(n){if(n<=7)return{cols:1,rowH:null,gap:8,nameFs:21,txtFs:32,mk:56,txtLines:2,padL:44};const e=n<=12?1:2,t=Math.ceil(n/e),i=n<=12?6:5,s=Math.floor((Ba.bottom-Ba.top-Ba.head-i*(t-1))/t),r=Math.min(1,s/118);return e===1?{cols:e,rowH:s,gap:i,nameFs:Math.round(Math.max(15,21*Math.sqrt(r))),txtFs:Math.round(Math.max(20,32*r)),mk:Math.round(Math.max(30,56*r)),txtLines:s>=90?2:1,padL:34}:{cols:e,rowH:s,gap:i,nameFs:s>=60?15:13,txtFs:s>=60?20:17,mk:s>=60?30:24,txtLines:1,padL:22}}const un={width:1800,gap:10,labH:100};function xh(n){if(n<=0)return{cols:0,rows:0,cw:null,rowH:0,gap:0,nameFs:17,txtFs:25,mk:34,lift:0,height:0};if(n===6)return{cols:6,rows:1,cw:null,rowH:un.labH,gap:10,nameFs:17,txtFs:25,mk:34,lift:0,height:un.labH};const e=n<=6?1:n<=12?2:n<=24?3:4,t=Math.ceil(n/e),i=(un.width-un.gap*5)/6,s=Math.min(e===1?i:440,Math.floor((un.width-un.gap*(t-1))/t)),r=e===1?un.labH:e===2?56:e===3?40:32,o=e===1?10:6,c=e*r+(e-1)*o,l=e===1?[17,25,34]:e===2?[15,21,30]:e===3?[13,17,24]:[12,15,22];return{cols:t,rows:e,cw:s,rowH:r,gap:o,nameFs:l[0],txtFs:l[1],mk:l[2],lift:Math.max(0,c-un.labH),height:c}}function Cc(n,e,t,i,s=Math.round(t*.6),r=.52){const o=Math.max(1,n.length);for(let c=t;c>s;c-=1)if(Math.ceil(o*r*c/e)<=i)return c;return s}const gh="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",_h=(n,e)=>n.text==null?"nil":e?n.ok===!0?"ok":n.ok===!1?"no":"un":"un",vh=n=>n==="ok"?"✓":n==="no"?"✗":n==="nil"?"—":null,Mh=n=>n.stake!=null&&n.stake!==0&&n.text!=null?a.jsxs("small",{className:"stk",children:[" · ",n.stake]}):null;function $y({rows:n,phase:e="all",judged:t=!0,lay:i,count:s}){const r=!!i,o=i?{"--rh":`${i.rowH??118}px`,"--gap":`${i.gap}px`,"--nfs":`${i.nameFs}px`,"--tfs":`${i.txtFs}px`,"--mks":`${i.mk}px`,"--tl":i.txtLines,"--pl":`${i.padL}px`,"--cols":i.cols}:void 0,c=i?(580-(i.cols-1)*12)/i.cols-i.padL-i.mk-30:0;return a.jsxs("div",{className:`s4-teams${r?` g c${i.cols}`:""}`,style:o,children:[a.jsxs("div",{className:"s4-th",children:["Ответы команд",s!=null&&a.jsx("span",{className:"s4-cnt",children:s})]}),n.map((l,d)=>{const u=_h(l,t),p=e==="all"||t?vh(u):null,f=l.text??"не ответили",m=r&&l.text!=null?Cc(f,c,i.txtFs,i.txtLines):void 0;return a.jsxs("div",{className:`s4-ta ${u}`,"data-i":d,children:[a.jsx("svg",{className:"s4-ta-bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:gh})}),a.jsx("span",{className:"nm",style:{color:l.color},children:l.name}),e!=="open"&&a.jsx("span",{className:"dots",children:"• • •"}),e!=="dots"&&a.jsxs("span",{className:"txt",style:m&&m!==i.txtFs?{fontSize:m}:void 0,children:[f,Mh(l)]}),(e==="all"||p!=null)&&a.jsx("i",{className:"mk",children:p})]},l.key)})]})}function yh({rows:n,top:e=958,phase:t="all",judged:i=!0,lay:s,count:r}){const o=!!s,c={top:e};s&&Object.assign(c,{"--cols":s.cols,"--cw":s.cw!=null?`${s.cw}px`:"1fr","--rh":`${s.rowH}px`,"--gap":`${s.gap}px`,"--nfs":`${s.nameFs}px`,"--tfs":`${s.txtFs}px`,"--mks":`${s.mk}px`});const l=s?s.cw??(un.width-un.gap*5)/6:0;return a.jsxs(a.Fragment,{children:[r!=null&&a.jsx("div",{className:"s4-scnt",style:{top:e-40},children:r}),a.jsx("div",{className:`s4-strip${o?` g r${s.rows}`:""}`,style:c,children:n.map(d=>{const u=_h(d,i),p=t==="all"||i?vh(u):null,f=d.text??"не ответили",m=o&&d.text!=null?Cc(f,l-s.mk-40,s.txtFs,1):void 0;return a.jsxs("div",{className:`s4-sl ${u}`,children:[a.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:gh})}),a.jsx("span",{className:"nm",style:{color:d.color},children:d.name}),o&&t!=="open"&&t!=="all"&&a.jsx("span",{className:"dots",children:"• • •"}),t!=="dots"&&a.jsxs("span",{className:"txt",style:m&&m!==s.txtFs?{fontSize:m}:void 0,children:[f,Mh(d)]}),(t==="all"||p!=null)&&a.jsx("i",{className:"mk",children:p})]},d.key)})})]})}const Xy="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",qy={text:"revtext",mc:"revmc",img:"revimg",imgopt:"revimgopt"},Ko={top:84,width:1160};function bh(n){const e=(t,i)=>Math.ceil(Math.max(1,n.length)*.5*t/Ko.width)<=i;for(const[t,i]of[[40,3],[34,4],[30,5]])if(e(t,i))return t;return 26}const Yy=(n,e=bh(n))=>Ko.top+Math.ceil(Math.max(1,n.length)*.5*e/Ko.width)*e*1.14;function ka(n,e,t,i,s=40){const r=n.toUpperCase().split(/\s+/).filter(Boolean);for(let o=t;o>=s;o-=2){const c=u=>u.length*(.66*o+6);if(r.some(u=>c(u)>e))continue;let l=1,d=0;for(const u of r){const p=(d?.35*o:0)+c(u);d&&d+p>e?(l++,d=c(u)):d+=p}if(l*o<=i)return{fs:o,lines:l}}return{fs:s,lines:3}}function Ky(n,e=0){var f;const t=bh(n.question),i=Yy(n.question,t),s=Math.max(190,Math.round(i+22));let r=[],o=[];if(n.kind==="img"&&n.photos.length){const m=n.photos.slice(0,4),g=((f=n.captions)!=null&&f.length?620:710)-s;if(m.length===1&&!m[0].video)r=[mr(m[0],380+e,s,640,880-s)];else if(m.length===1)r=[mr(m[0],650+e,s,900,g)];else{const x=m.reduce((A,M)=>A+M.w/M.h,0),h=Math.round(Math.min(g,(1160-40*(m.length-1))/x)),w=m.map(A=>Math.round(A.w/A.h*h)),S=w.reduce((A,M)=>A+M,0)+40*(m.length-1);let b=Math.round(650+e-S/2);r=w.map(A=>{const M={x:b,y:s,w:A,h};return b+=A+40,M})}o=m.map(v=>v.video?Xy:v.src)}if(n.kind==="imgopt"&&n.photos.length){const m=n.photos.length,g=m<=3?m:m===4?2:3,v=Math.ceil(m/g),x=1200/g,h=(890-s+40)/v;r=n.photos.map((w,S)=>mr(w,60+e+x*(S%g+.5),Math.round(s+Math.floor(S/g)*h),x-80,Math.min(520,h-40))),o=n.photos.map(w=>w.src)}const c=Math.max(1,n.options.length),l=1160/c,d=n.kind==="img"&&n.photos.length===1&&!n.photos[0].video,u=d?ka(n.answer,540,330,104):n.kind==="img"?ka(n.answer,1160,104,150):ka(n.answer,1160,150,250),p=d?Math.max(s+70,s+Math.round(r[0].h/2)-40):0;return{side:d,sideTop:p,dx:e,recallFs:t,frame:{rects:r,srcs:o},ans:u,ansBase:n.kind==="img"?104:150,cx:m=>70+e+l*(m+.5),optW:Math.min(270,Math.round(l-20)),flower:Math.min(1,l/290),optFs:Math.min(32,...n.options.map(m=>Cc(m.text,Math.min(270,Math.round(l-20)),32,3,20,.56))),noteTop:n.kind==="text"?730:n.kind==="mc"?900:992}}function Zy(n,e){n.fromTo(e(".s4-recall"),{opacity:0,y:-10},{opacity:1,y:0,duration:.5},.1)}function Jy(n,e){n.fromTo(e(".s4-th, .s4-ta"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.07},.3).fromTo(e(".s4-ta .txt, .s4-ta .mk"),{opacity:0},{opacity:0,duration:.01},.3)}function Qy(n,e,t){n.to(e(".s4-ta .dots"),{opacity:0,duration:.3,stagger:.06},t).fromTo(e(".s4-ta .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.07},t)}function e1(n,e,t,i=.2){n.fromTo(e(".s4-ta .mk"),{opacity:0,scale:0,rotation:-40},{opacity:1,scale:1,rotation:0,duration:.4,stagger:i,ease:"back.out(2.4)"},t)}const wh=n=>n.replace(/\s/g,"").length;function t1(n,e,t,i,s,r=!1){const{R:o,k:c}=s,l=wh(t.answer);if(t.kind==="text")return n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},o-.4).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},o).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},o+.1).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1.2},o+.6).fromTo(e(".s4-fl"),{scale:0,rotation:-60},{scale:1,rotation:0,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},o+l*c+.3),{show:o+.9,mark:o+l*c+1.2};if(t.kind==="mc"){const u=t.correct;return t.options.forEach((p,f)=>{f===u?n.fromTo(e(`.s4-mf[data-i="${f}"]`),{scale:1},{scale:1.25,svgOrigin:"0 0",duration:.9,ease:"back.out(2)"},o+.9).fromTo(e(`.s4-mf[data-i="${f}"] .pt`),{fill:"#c9b6ff"},{fill:"#ffd986",duration:.9},o+.9).fromTo(e(`.s4-halo[data-i="${f}"]`),{opacity:0,attr:{r:36}},{opacity:1,attr:{r:124},duration:.9,ease:"power2.out"},o+.9).fromTo(e(`.s4-opt[data-i="${f}"]`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.6},o+1):u>=0&&n.to(e(`.s4-mf[data-i="${f}"]`),{scale:.62,rotation:f%2?-16:16,svgOrigin:"0 0",duration:1,ease:"power2.inOut"},o+.2+f*.1).to(e(`.s4-mf[data-i="${f}"] .pt`),{fill:"#5d5a7a",duration:1},o+.2+f*.1).to(e(`.s4-opt[data-i="${f}"]`),{opacity:.45,duration:.8},o+.3+f*.1)}),n.fromTo(e(".s4-gl"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.3,ease:"power1.in"},o),{show:o+.9,mark:o+2.3}}if(t.kind==="img"){const u=s.lt??o+1.1,p=i.bloom.map((m,g)=>g),f=m=>Object.fromEntries(p.map(g=>[g,m]));return r&&p.length&&n.fromTo(i.grow,f(0),{...f(1),duration:.6,ease:"power2.out"},o).fromTo(i.reveal,f(0),{...f(1),duration:.6,ease:"power2.inOut"},o+.2),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o),p.length&&n.fromTo(i.bloom,f(0),{...f(1),duration:1.4,ease:"power1.out"},o+.6),n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},u-.3).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},u-.1).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},u).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1},u+.3),{show:u+.5,mark:u+1.9}}const d=t.correct;return t.photos.forEach((u,p)=>{p===d?n.fromTo(i.bloom,{[p]:0},{[p]:1,duration:1.4,ease:"power1.out"},o+.8):d>=0&&n.fromTo(i.reveal,{[p]:1},{[p]:0,duration:1.1,ease:"power2.in"},o+.2+p*.12)}),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o+.5).fromTo(e(".s4-capt"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},o+1.8),{show:o+1.4,mark:o+2.8}}const gd=(n,e,t,i)=>Array.from({length:n},(s,r)=>a.jsx("g",{transform:`rotate(${r*360/n})`,children:a.jsx("ellipse",{className:"pt",cx:"0",cy:i,rx:e,ry:t})},r));function ja(n){const e=n.toUpperCase().split(/\s+/).filter(Boolean);return e.length<=1?(e[0]??"").split("").map((t,i)=>a.jsx("span",{className:"l",children:t},i)):e.map((t,i)=>a.jsx("span",{className:"wd",children:t.split("").map((s,r)=>a.jsx("span",{className:"l",children:s},r))},i))}function n1({d:n,ly:e,fs:t,rows:i,phase:s="all",judged:r=!0,colLay:o,count:c,shown:l=!0,n:d=null,rootRef:u,cls:p="",video:f}){const{dx:m}=e,g=M=>M+m,v=[{x:g(40),y:80,w:1220,h:900},...i?[{x:1270,y:90,w:620,h:860}]:[]],x=e.recallFs!==40?{fontSize:e.recallFs,left:g(70)}:m?{left:g(70)}:void 0,h=M=>({left:g(70),width:1160,top:M,...e.ans.fs!==e.ansBase?{fontSize:e.ans.fs}:{}}),w=n.answer.trim().includes(" ")?" wrap":"",S=n.correct,b=n.kind==="img"?n.photos.findIndex(M=>M.video):-1,A=b>=0?e.frame.rects[b]:null;return a.jsxs(gn,{rects:v,n:d,rootRef:u,cls:`s3 s4 st-${qy[n.kind]}${p}`,children:[a.jsxs("div",{className:"s3-head",children:[a.jsx("b",{children:n.title}),a.jsxs("span",{children:["разбор · вопрос ",n.qn," / ",n.qcount]})]}),e.frame.rects.length>0&&a.jsx(Mu,{rects:e.frame.rects,srcs:e.frame.srcs,fs:t}),n.kind==="text"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:g(120),top:330,width:1060,height:340}}),a.jsx("div",{className:"s4-lab",style:{left:g(70),width:1160,top:300},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans${w}`,style:h(350),children:ja(n.answer)}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-vine",d:`M ${g(250)} 650 C ${g(380)} 690 ${g(520)} 620 ${g(650)} 660 S ${g(920)} 690 ${g(1020)} 640`}),a.jsx("path",{className:"s4-vine-light",d:`M ${g(250)} 650 C ${g(380)} 690 ${g(520)} 620 ${g(650)} 660 S ${g(920)} 690 ${g(1020)} 640`}),a.jsx("g",{transform:`translate(${g(1100)} 636)`,children:a.jsxs("g",{className:"s4-fl",children:[gd(8,13,26,-30),a.jsx("circle",{r:"12",className:"ct"})]})})]})]})]}),n.kind==="mc"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-ground",d:`M ${g(70)} 700 C ${g(400)} 690 ${g(800)} 712 ${g(1230)} 696`}),l&&S>=0&&a.jsx("path",{className:"s4-gl",d:`M ${g(70)} 700 C ${g(300)} 692 ${e.cx(S)-200} 706 ${e.cx(S)} 700`}),n.options.map((M,E)=>a.jsxs("g",{transform:`translate(${e.cx(E)} 520)${e.flower<1?` scale(${e.flower.toFixed(3)})`:""}`,children:[a.jsx("path",{className:"s4-stem",d:"M 0 60 C -10 110 10 150 0 180"}),a.jsx("circle",{className:"s4-halo","data-i":E,r:"124"}),a.jsxs("g",{className:"s4-mf","data-i":E,children:[gd(8,22,44,-52),a.jsx("circle",{r:"34",className:"ct"})]})]},M.key))]}),n.options.map((M,E)=>a.jsxs("div",{className:"s4-opt","data-i":E,style:{left:e.cx(E)-e.optW/2,top:730,...e.optW!==270?{width:e.optW}:{},...e.optFs!==32?{fontSize:e.optFs}:{}},children:[a.jsx("b",{children:M.key}),a.jsx("span",{children:M.text})]},M.key)),n.options.map((M,E)=>a.jsx("b",{className:"s4-key",style:{left:e.cx(E)-24,top:496},children:M.key},M.key))]}),n.kind==="img"&&e.side&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:g(700),top:e.sideTop-90,width:620,height:330}}),a.jsx("div",{className:"s4-lab",style:{left:g(740),width:540,top:e.sideTop-48},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans sm${w}`,style:{left:g(740),width:540,top:e.sideTop,fontSize:e.ans.fs},children:ja(n.answer)})]})]}),n.kind==="img"&&!e.side&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&n.captions&&e.frame.rects.map((M,E)=>n.captions[E]&&a.jsx("div",{className:"s4-rcap",style:{left:M.x-20,top:M.y+M.h+26,width:M.w+40},children:n.captions[E].first?a.jsxs(a.Fragment,{children:[n.captions[E].plain,a.jsx("b",{children:n.captions[E].hot})]}):a.jsxs(a.Fragment,{children:[a.jsx("b",{children:n.captions[E].hot}),n.captions[E].plain]})},"rc"+E)),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:g(120),top:760,width:1060,height:240}}),a.jsx("div",{className:"s4-lab",style:{left:g(70),width:1160,top:744},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans sm${w}`,style:h(780),children:ja(n.answer)}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-vine",d:`M ${g(330)} 944 C ${g(440)} 970 ${g(520)} 920 ${g(650)} 950 S ${g(860)} 972 ${g(970)} 936`}),a.jsx("path",{className:"s4-vine-light",d:`M ${g(330)} 944 C ${g(440)} 970 ${g(520)} 920 ${g(650)} 950 S ${g(860)} 972 ${g(970)} 936`})]})]})]}),n.kind==="imgopt"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),e.frame.rects.map((M,E)=>a.jsx("b",{className:"s4-pk",style:{left:M.x-6,top:M.y-6},children:n.keys[E]},E)),l&&S>=0&&a.jsxs("div",{className:"s4-capt",style:m?{left:g(70)}:void 0,children:["Ответ: ",a.jsx("b",{children:n.keys[S]}),n.caption?` — ${n.caption}`:""]})]}),i&&a.jsx($y,{rows:i,phase:s,judged:r,lay:o,count:c}),A&&f&&a.jsx("div",{className:"s4-vid",style:{left:A.x,top:A.y,width:A.w,height:A.h},children:f}),r&&l&&n.note&&a.jsx("div",{className:"s4-note",style:{left:g(70),top:e.noteTop},children:n.note})]})}const za=60,i1=290,s1=960,Ga=226,r1=(n,e)=>{var t;return((t=n.correct_pairs.find(i=>i.startsWith(e)))==null?void 0:t.slice(e.length))??""},Nc=n=>n.items.map((e,t)=>n.right.indexOf(r1(n,String(t+1))));function a1(n,e,t){const i=t>4?26:n.length>60?25:n.length>40?27:30,s=Math.ceil(n.length*.5*i/Math.max(80,e-(t>4?86:100)));return Math.max(t>4?100:120,Math.round(s*i*1.14+26))}function o1(n,e={}){const t=!!e.long,i=e.lift??0,s=n.items.length,r=n.items.map(b=>b.kind==="img"?b.w/b.h:0),o=n.items.filter(b=>b.kind==="txt").length,c=s>4?250:i1,l=r.reduce((b,A)=>b+A,0),d=Math.round(Math.min((s>4?300:380)-i,l?(1800-za*(s-1)-c*o)/l:380)),u=n.items.map((b,A)=>b.kind==="img"?Math.round(r[A]*d):c),p=u.reduce((b,A)=>b+A,0)+za*(s-1);let f=s1-p/2;const m=u.map(b=>{const A={x:f,y:Ga,w:b,h:d};return f+=b+za,A}),g=s>4?250:t?400:330,v=m.map(b=>{const A=Math.max(g,Math.min(470,Math.round(b.w*.97)));return{x:b.x+b.w/2-A/2,y:Ga+d+56,w:A,h:0}}),x=n.right.length,h=1450,w=h/Math.max(1,x),S=n.right.map((b,A)=>({cx:400+w*(A+.5)+(A%2?14:-14),y:(s>4?A%2?790:640:A%2?936:t?796:806)-i}));if(e.stripTop!=null){const b=Nc(n),A=T=>{const C=b.indexOf(T);return C>=0?v[C].w:g},M=Math.max(...S.map((T,C)=>T.y+a1(n.right_labels[C]??"",A(C),s))),E=Math.max(0,M-(e.stripTop-52)),y=Ga+d+40;S.forEach(T=>{T.y=Math.max(y,T.y-E)})}return{img:m,fin:v,bank:S,h:d,lift:i,minW:g}}const _d=n=>n.length>60?" xl":n.length>40?" lg":"";function c1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function l1(n,e){n.fromTo(e(".mt-img"),{opacity:0,scale:.92},{opacity:1,scale:1,duration:.6,stagger:.1,ease:"power2.out"},.3).fromTo(e(".mtC-bud"),{scale:0},{scale:1,duration:.4,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},.8).fromTo(e(".mt-lab"),{opacity:0,y:40,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.4)"},.9)}function d1(n,e,t,i,s){const r=Nc(t);t.items.forEach((o,c)=>{const l=s.t0+c*s.step,d=r[c]>=0?e(`.mt-lab[data-k="${r[c]}"]`)[0]:void 0,u=i.bank[r[c]],p=i.fin[c];n.fromTo(e(`.mtC-img[data-k="${c}"]`),{"--hl":0},{"--hl":1,duration:.3,yoyo:!0,repeat:1},l).fromTo(e(`.mtC-stalk[data-k="${c}"]`),{strokeDashoffset:400},{strokeDashoffset:0,duration:.55,ease:"power2.out"},l+.1).fromTo(e(`.mtC-leaf[data-k="${c}"]`),{opacity:0},{opacity:1,duration:.3,stagger:.12},l+.35),d&&u&&n.fromTo(d,{x:0,y:0,rotation:r[c]%2?3:-3},{keyframes:[{y:-60,rotation:0,duration:.3,ease:"power2.out"},{x:p.x+p.w/2-u.cx,y:p.y-u.y,duration:.6,ease:"power2.inOut"}]},l+.35),n.fromTo(e(`.mt-num[data-k="${c}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.45,ease:"back.out(2.2)"},l+1)}),n.fromTo(e(".mt-pairs > *"),{opacity:0,y:10},{opacity:1,y:0,duration:.35,stagger:.08},s.pairsAt)}function u1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:r,strip:o,cls:c=""}){const l=Nc(n),d=n.items.length,u=e.lift,p=[...e.img,{x:300,y:(d>4?620:780)-u,w:1500,h:280},{x:360,y:40,w:1200,h:90}];return a.jsxs(gn,{rects:p,n:s,rootRef:r,cls:`s3 mt mtC st-${t?"reveal":"question"}${i?" done":""} n${d}${c}`,children:[ic(n.title,n.qn,n.qcount),a.jsx("div",{className:"s3-q mt-q",children:n.text.split(" ").map((f,m)=>a.jsxs("span",{className:"w",children:[f," "]},m))}),a.jsxs("svg",{className:"mtC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("ellipse",{className:"mtC-meadow",cx:"1040",cy:(d>4?740:900)-u,rx:"900",ry:"170"}),t&&n.items.map((f,m)=>{const g=e.img[m],v=e.fin[m],x=g.x+g.w/2,h=g.y+g.h+4,w=v.y+2;return a.jsxs("g",{children:[a.jsx("path",{className:"mtC-stalk","data-k":m,d:`M ${x} ${h} C ${x-10} ${h+18} ${x+10} ${w-18} ${x} ${w}`}),a.jsxs("g",{transform:`translate(${x} ${(h+w)/2})`,children:[a.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 0 C 16 -14 34 -12 40 -4 C 28 4 12 6 0 0 Z"}),a.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 4 C -16 -8 -34 -6 -40 2 C -28 10 -12 12 0 4 Z"})]})]},m)})]}),e.img.map((f,m)=>{const g=n.items[m];return a.jsxs("div",{className:`mt-img mtC-img${g.kind==="txt"?" txtcard":""}`,"data-k":m,style:{left:f.x,top:f.y,width:f.w,height:f.h},children:[g.kind==="img"?a.jsx("img",{src:g.src,alt:""}):a.jsx("span",{className:`mtC-itxt${_d(g.text)}`,children:g.text}),a.jsx("b",{className:"mt-imgno",children:m+1}),!t&&a.jsx("i",{className:"mtC-bud",style:{left:f.w/2-14}})]},m)}),n.right.map((f,m)=>{const g=l.indexOf(m),v=g>=0?e.fin[g].w:e.minW,x=i&&g>=0?e.fin[g]:{x:e.bank[m].cx-v/2,y:e.bank[m].y};return a.jsxs("div",{className:`mt-lab mtC-lab${_d(n.right_labels[m]??"")}`,"data-k":m,style:{left:x.x,top:x.y,width:v},children:[a.jsx("svg",{className:"mt-labbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:"M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z"})}),a.jsx("span",{className:"key",children:f}),a.jsx("span",{className:"txt",children:n.right_labels[m]??""}),t&&g>=0&&a.jsx("b",{className:"mt-num","data-k":g,children:g+1})]},f)}),o&&a.jsx(yh,{...o}),t&&a.jsx("div",{className:"mt-pairs",style:u?{top:884-u}:void 0,children:n.items.map((f,m)=>a.jsxs("span",{children:[a.jsx("b",{children:m+1})," — ",a.jsx("b",{children:n.right[l[m]]??"—"})]},m))}),a.jsx(sc,{n:s,total:n.timer})]})}const h1="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function f1(n,e={}){const t=n.choices.length,i=!!e.long,s=858-(e.lift??0),r=t>=6?244:t===5?292:n.media?300:360,o=t>=6?112:t===5?140:i?196:150,c=n.media?470:380,l=1880,d=Array.from({length:t},(f,m)=>c+r/2+(t===1?0:m*(l-c-r)/(t-1))),u=d.map(f=>({x:f,y:s-130-o/2})),p=n.choices.map((f,m)=>({x:d[m],y:350+m%2*(i?130:60)}));return{n:t,cw:r,ch:o,slot:u,home:p,xs:d,VY:s}}const p1=n=>n.length>50?" xl":n.length>28?" lg":"",m1=(n,e)=>n.correct_order.indexOf(e);function x1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function g1(n,e){n.fromTo(e(".orA-vine"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:1.4,ease:"power2.inOut"},.1).fromTo(e(".orA-bud"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.4,stagger:.2,ease:"back.out(2)"},.5).fromTo(e(".or-place"),{opacity:0},{opacity:1,duration:.4,stagger:.15},.6).fromTo(e(".or-card"),{opacity:0,y:-30,rotation:-4},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.5)"},.8)}function _1(n,e,t,i,s){const r=t.choices.map(c=>c.key),o=s.step;t.correct_order.split("").forEach((c,l)=>{const d=r.indexOf(c),u=d>=0?e(`.or-card[data-i="${d}"]`)[0]:void 0,p=i.home[d],f=i.slot[l],m=s.t0+l*o;u&&p&&f&&n.fromTo(u,{x:0,y:0,rotation:d%2?3:-3},{keyframes:[{x:(f.x-p.x)*.5,y:(f.y-p.y)*.5-50,rotation:f.x>p.x?7:-7,duration:o*.5,ease:"sine.inOut"},{x:f.x-p.x,y:f.y-p.y,rotation:0,duration:o*.45,ease:"power2.out"}]},m),n.fromTo(e(`.orA-stem[data-j="${l}"]`),{strokeDashoffset:120},{strokeDashoffset:0,duration:.3},m+o*.75).fromTo(e(`.orA-fl[data-j="${l}"]`),{scale:0},{scale:1,svgOrigin:"0 0",duration:.5,ease:"back.out(2.2)"},m+o*.8).to(e(`.orA-bud[data-j="${l}"]`),{scale:0,svgOrigin:"0 0",duration:.2},m+o*.75).fromTo(e(`.or-pos[data-i="${d}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.4,ease:"back.out(2.2)"},m+o*.9)}),n.fromTo(e(".orA-light"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:.4+i.n*o,ease:"none"},s.t0)}function v1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:r,strip:o,media:c,cls:l=""}){const d=e.VY,u=g=>m1(n,g),p=[...e.home,...e.slot].map(g=>({x:g.x-e.cw/2,y:g.y-e.ch/2,w:e.cw,h:e.ch})).concat([{x:360,y:40,w:1200,h:90}]),f=[{x:360,y:d},...e.xs.map((g,v)=>({x:g,y:d+(v%2?12:-12)})),{x:1850,y:d-6}],m=f.reduce((g,v,x)=>x===0?`M ${v.x} ${v.y}`:`${g} C ${(f[x-1].x+v.x)/2} ${f[x-1].y} ${(f[x-1].x+v.x)/2} ${v.y} ${v.x} ${v.y}`,"");return a.jsxs(gn,{rects:p,n:s,rootRef:r,cls:`s3 or orA st-${t?"reveal":"question"}${i?" done":""} n${e.n}${l}`,children:[ic(n.title,n.qn,n.qcount),a.jsx("div",{className:"s3-q or-q",style:n.media?{left:470,right:240}:void 0,children:n.text.split(" ").map((g,v)=>a.jsxs("span",{className:"w",children:[g," "]},v))}),n.media&&a.jsx("figure",{className:"or-media",children:a.jsx("img",{src:c??n.media,alt:""})}),a.jsxs("svg",{className:"orA-back",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"orA-vine",d:m}),a.jsx("path",{className:"orA-light",d:m}),a.jsxs("g",{className:"orA-seed",transform:`translate(360 ${d})`,children:[a.jsx("ellipse",{rx:"26",ry:"17"}),a.jsx("path",{d:"M -6 -14 C -2 -30 8 -34 16 -32"})]}),a.jsx("g",{transform:`translate(1850 ${d-6})`,children:a.jsxs("g",{className:"orA-flower",children:[Array.from({length:8},(g,v)=>a.jsx("g",{transform:`rotate(${v*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-26",rx:"12",ry:"26"})},v)),a.jsx("circle",{r:"11"})]})}),e.slot.map((g,v)=>a.jsxs("g",{transform:`translate(${g.x} ${f[v+1].y})`,children:[a.jsx("path",{className:"orA-stem","data-j":v,d:`M 0 0 L 0 ${g.y+e.ch/2-f[v+1].y}`}),a.jsx("ellipse",{className:"orA-bud","data-j":v,rx:"18",ry:"22",cy:"-6"}),a.jsxs("g",{className:"orA-fl","data-j":v,style:i?{transform:"scale(1)"}:void 0,children:[Array.from({length:7},(x,h)=>a.jsx("g",{transform:`rotate(${h*51.4})`,children:a.jsx("ellipse",{cx:"0",cy:"-22",rx:"11",ry:"22"})},h)),a.jsx("circle",{r:"9"})]})]},v))]}),e.slot.map((g,v)=>a.jsx("b",{className:"or-place",style:{left:g.x,top:d+38},children:v+1},v)),n.choices.map((g,v)=>{const x=i&&u(g.key)>=0?e.slot[u(g.key)]:e.home[v];return a.jsxs("div",{className:`or-card orA-card${p1(g.text)}${t?" placed":""}`,"data-i":v,style:{left:x.x-e.cw/2,top:x.y-e.ch/2,width:e.cw,height:e.ch},children:[a.jsx("svg",{className:"or-cardbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:h1})}),a.jsx("span",{className:"key",children:g.key}),a.jsx("span",{className:"txt",children:g.text}),t&&u(g.key)>=0&&a.jsx("em",{className:"or-pos","data-i":v,children:u(g.key)+1})]},g.key)}),o&&a.jsx(yh,{top:968,...o}),a.jsx(sc,{n:s,total:n.timer})]})}function M1(n,e,t){const i=n.answer;return i.mode==="match"?"match":i.mode==="order"?"order":i.mode==="choice"?t.qImgs>0&&t.qImgs===i.choices.length?"imgopt":"mc":e==="rebus"||t.revealImgs>0||t.video?"img":"text"}function y1(n,e){const t=n.answer,i=e.trim();if(t.mode==="choice"){const s=t.choices.find(r=>Gf(i,r.key));return s&&s.text.trim()?`${s.key} · ${s.text.trim()}`:i}return t.mode==="match"?i.split(/[,;]\s*/).map(s=>s.trim()).filter(Boolean).join(" "):i}function b1(n,e,t,i,s){const r=`q-${n.id}`,o=i.filter(u=>u.question_ref===r),c=[...e,...t.filter(u=>!e.some(p=>p.id===u.id)&&o.some(p=>p.team_id===u.id))];let l=0;return{rows:c.map(u=>{var m;const p=o.find(g=>g.team_id===u.id),f=((m=p==null?void 0:p.answer_text)==null?void 0:m.trim())||"";return f&&l++,{key:u.id,name:`${u.icon?`${u.icon} `:""}${u.name}`,color:Hi(Rn(u.color??"")),text:f?y1(n,f):null,ok:s&&p&&f?p.is_correct??ci(n.answer,p.answer_text):null,stake:(p==null?void 0:p.stake)??null}}),answered:l}}function w1(n,e,t){return n<=1?t:Math.max(.05,Math.min(t,(e-.3-1.45)/(n-1)))}function S1(n,e,t){return Math.max(.35,Math.min(t,(e-.3-.4)/Math.max(.9,n-.1)))}const vd=(n,e=.7)=>Math.min(.14,e/Math.max(1,n-1));function E1(n,e){const[t,i]=D.useState(n?"open":"covered"),[s,r]=D.useState(0);D.useEffect(()=>{n?t==="covered"&&i("anim"):t!=="covered"&&(i("covered"),r(c=>c+1))},[n]);const o=D.useCallback(()=>i(c=>c==="anim"?"open":c),[]);return{stage:t,epoch:s,judged:e&&t==="open",done:o}}const Pc=n=>n==="covered"?"dots":n;function Lc(n,e,t,i,s,r){const o=D.useRef(null),c=D.useMemo(()=>tt.utils.selector(o),[]),l=D.useRef(n==="open"),d=D.useRef(!1);return D.useLayoutEffect(()=>{const u=tt.timeline();return i(u,c),l.current&&u.progress(1),()=>{u.kill()}},[]),D.useLayoutEffect(()=>{if(n==="covered"||d.current)return;d.current=!0;const u=tt.timeline({onComplete:t});if(s(u,c),n==="open"){u.progress(1);return}return()=>{u.progress()<1&&(d.current=!1,u.kill())}},[n]),D.useLayoutEffect(()=>{if(!e)return;const u=tt.timeline();return r(u,c),()=>{u.kill()}},[e]),o}const Sh=(n,e,t)=>n.to(e(".s4-sl .dots"),{opacity:0,duration:.3,stagger:.04},t).fromTo(e(".s4-sl .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.05},t),Eh=(n,e)=>{const t=e(".s4-sl .mk").length;return n.fromTo(e(".s4-sl .mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:Math.min(.1,2/Math.max(1,t)),ease:"back.out(2.4)"},0)},Th=(n,e)=>n.fromTo(e(".s4-sl, .s4-scnt"),{opacity:0,y:14},{opacity:1,y:0,duration:.4,stagger:.05},.6);function T1({inp:n,rows:e,answered:t,revealed:i,checked:s,revealMs:r,video:o}){const{stage:c,epoch:l,judged:d,done:u}=E1(i,s),p=n.kind==="match"?n.allImgs.slice(0,n.left.length):n.kind==="order"?n.allImgs.slice(0,1):n.kind==="imgopt"?n.allImgs:c==="covered"?n.qImgs:n.aImgs,f=D.useMemo(()=>[...new Set([...n.allImgs,...n.qImgs,...n.aImgs])],[n]),m=Ep(f),g=m?p.map(A=>m[f.indexOf(A)]??{w:1200,h:900}):null,v=g?JSON.stringify(p.map((A,M)=>[A,g[M].w,g[M].h])):"",x=D.useMemo(()=>v?JSON.parse(v).map(([A,M,E])=>({src:A,w:M,h:E})):[],[v]),h=e&&e.length?e:null,w=h?`Ответили: ${t} из ${h.length}`:void 0,S=(r+600)/1e3;if(!g)return a.jsx("div",{className:"s1 fo-wait"});const b={stage:c,judged:d,done:u,rows:h,count:w,doneS:S};return n.kind==="match"?a.jsx(R1,{inp:n,photos:x,...b},l):n.kind==="order"?a.jsx(C1,{inp:n,photos:x,...b},l):a.jsxs(a.Fragment,{children:[a.jsx(A1,{inp:n,photos:x,video:o,...b},l),o&&n.kind!=="img"&&a.jsx("div",{className:"s4-vid corner",children:o})]})}function A1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,video:c}){const l=t!=="covered",d=D.useRef(n.kind==="img"&&t==="covered"&&e.length===0),u=n.kind,p=D.useMemo(()=>{var S;const w=u==="img"&&l&&c?[{src:"",w:16,h:9,video:!0},...e].slice(0,4):e;return{kind:u,title:n.title,qn:n.qn,qcount:n.qcount,question:n.question,answer:n.answer,options:n.options,correct:u==="imgopt"||u==="mc"?n.options.findIndex(b=>b.key===n.correctKey):-1,photos:u==="img"||u==="imgopt"?w:[],keys:n.options.map(b=>b.key),caption:((S=n.options.find(b=>b.key===n.correctKey))==null?void 0:S.text.trim())??"",note:n.note,captions:n.captions}},[n,e,l,u,!!c]),f=!!r,m=D.useMemo(()=>Ky(p,f?0:310),[p,f]),g=D.useMemo(()=>{const w=m.frame.rects.length;return{grow:Array(w).fill(1),reveal:Array(w).fill(1),bloom:Array(w).fill(0),pulse:0}},[m]),v=D.useMemo(()=>Wy((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),x=wh(p.answer),h=Lc(t,i,s,(w,S)=>{Zy(w,S),Jy(w,S)},(w,S)=>{const b=u==="text"?{R:.4,k:vd(x)}:u==="img"?{R:0,k:vd(x),lt:.35}:{R:.2,k:.14},{show:A}=t1(w,S,p,g,b,d.current);Qy(w,S,A)},(w,S)=>{e1(w,S,0,Math.min(.2,2.4/Math.max(1,(r==null?void 0:r.length)??1))),w.fromTo(S(".s4-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5},.2)});return a.jsx(n1,{d:p,ly:m,fs:g,rows:r,phase:Pc(t),judged:i,colLay:v,count:o,shown:l,rootRef:h,cls:r?" fg":" fg paper",video:c})}function R1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,doneS:c}){const l=D.useMemo(()=>({title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,items:n.left.map((w,S)=>e[S]?{kind:"img",src:e[S].src,w:e[S].w,h:e[S].h}:{kind:"txt",text:n.hasAudio?`Трек ${w}`:w}),right:n.right,right_labels:n.right.map((w,S)=>n.rightLabels[S]??""),correct_pairs:n.pairs}),[n,e]),d=D.useMemo(()=>xh((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),u=958-d.lift,p=l.right_labels.some(w=>w.length>60),f=!!r,m=D.useMemo(()=>o1(l,{long:p,lift:d.lift,stripTop:f?u:void 0}),[l,p,d,f,u]),g=l.items.length,v=w1(g,c,g>4?.95:1.25),x=.3+(g-1)*v+1,h=Lc(t,i,s,(w,S)=>{c1(w,S),l1(w,S),Th(w,S)},(w,S)=>{d1(w,S,l,m,{t0:.3,step:v,pairsAt:x}),Sh(w,S,x+.4)},(w,S)=>{Eh(w,S)});return a.jsx(u1,{S:l,Ly:m,rev:t!=="covered",done:!1,n:null,rootRef:h,cls:" fg",strip:r?{rows:r,top:u,phase:Pc(t),judged:i,lay:d,count:o}:null})}function C1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,doneS:c}){const l=D.useMemo(()=>{var g;return{title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,choices:n.options,correct_order:n.correctOrder,media:((g=e[0])==null?void 0:g.src)??null}},[n,e]),d=D.useMemo(()=>xh((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),u=l.choices.some(g=>g.text.length>50),p=D.useMemo(()=>f1(l,{long:u,lift:d.lift}),[l,u,d]),f=S1(p.n,c,p.n>5?.85:1),m=Lc(t,i,s,(g,v)=>{x1(g,v),g1(g,v),Th(g,v)},(g,v)=>{_1(g,v,l,p,{t0:.3,step:f}),Sh(g,v,.3+p.n*f+.2)},(g,v)=>{Eh(g,v)});return a.jsx(v1,{S:l,Ly:p,rev:t!=="covered",done:!1,n:null,rootRef:m,cls:" fg",strip:r?{rows:r,top:968-d.lift,phase:Pc(t),judged:i,lay:d,count:o}:null})}function N1(n,e){const t=(r,o)=>{const c=(r??"").trim();if(!c)return null;const l=o?Math.max(0,c.length-3):3;return o?{plain:c.slice(0,l),hot:c.slice(l),first:o}:{plain:c.slice(l),hot:c.slice(0,l),first:o}},i=t(n,!0),s=t(e,!1);return i||s?[i??{plain:"",hot:"",first:!0},s??{plain:"",hot:"",first:!1}]:void 0}const Md=n=>!/\.(mp3|mp4|webm|wav|m4a|ogg)$/i.test(n),P1=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n);function L1({round:n,q:e,step:t,answers:i,teams:s,allTeams:r,revealed:o,checked:c,paper:l,revealMs:d,answerText:u,effects:p,video:f,actions:m}){const g=D.useMemo(()=>{var B;const A=e.media.question??[],M=e.media.answer??[],E=A.filter(Md),y=M.filter(Md),T=y.length?y:E,C=!!e.media.hidden&&A.some(z=>/\.(mp4|webm)$/i.test(z)),I=M1(e,n.mechanic,{qImgs:E.length,revealImgs:T.length,video:C}),P=e.answer,U=P.mode==="choice"||P.mode==="order"?P.choices.map(z=>({key:z.key,text:z.text})):[];return{kind:I,title:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qn:t+1,qcount:n.questions.length,question:e.question_text.trim(),answer:u,options:U,correctKey:P.mode==="choice"?P.correct_choice:"",correctOrder:P.mode==="order"?P.correct_order:"",left:P.mode==="match"?P.left:[],right:P.mode==="match"?P.right:[],rightLabels:P.mode==="match"?P.right_labels??[]:[],pairs:P.mode==="match"?P.correct_pairs:[],qImgs:e.media.hidden?[]:E.map(rt),aImgs:T.map(rt),allImgs:(I==="imgopt"||!e.media.hidden?E:[]).map(rt),hasAudio:A.some(P1),note:((B=e.answer_note)==null?void 0:B.trim())??"",captions:n.mechanic==="rebus"?N1(e.service.word1,e.service.word2):void 0}},[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),e.answer_note,u,n.mechanic,n.title_lines.join("|"),n.questions.length,t]),{rows:v,answered:x}=b1(e,s,r,i,c),h=D.useMemo(()=>ou(e,rt,u),[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),u]),[w,S]=D.useState(!0);D.useEffect(()=>{if(!o){S(!0);return}const A=setTimeout(()=>S(!1),1e3);return()=>clearTimeout(A)},[o,e.id]),D.useEffect(()=>{o&&bp.set({hidden:!1})},[o]);const b=(o?w:!0)&&a.jsx("div",{className:`fo-x ${o?"fo-xout":""}`,children:a.jsx(cu,{q:h,roundName:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Вопрос ${t+1} из ${n.questions.length}`,startedAt:null,seconds:n.timer_seconds,reveal:!1,calm:!0,instant:!0,noTimer:!0})});return o?a.jsxs(a.Fragment,{children:[p,b,a.jsx("div",{className:"fo-x fo-xin",children:a.jsx(T1,{inp:g,rows:l?null:v,answered:x,revealed:o,checked:c,revealMs:d,video:f},e.id)}),m]}):a.jsxs(a.Fragment,{children:[p,b,m]})}const yd=100,bd=600,wd=500;function I1(n){const e=n.answer;return e.mode==="choice"?mf+xf+gf:e.mode==="match"?yd+bd*Math.max(0,Math.min(e.left.length,6)-1)+wd:e.mode==="order"?yd+bd*Math.max(0,e.correct_order.length-1)+wd:1200}function ps({src:n}){const e=D.useRef(null);return D.useEffect(()=>{const t=e.current;if(!t)return;t.currentTime=0,t.play().catch(()=>{});const i=setTimeout(()=>{try{t.pause()}catch{}},1e4);return()=>{clearTimeout(i);try{t.pause()}catch{}}},[n]),a.jsx("div",{className:"reveal-video",children:a.jsx("video",{ref:e,src:n,playsInline:!0,muted:!1})})}function D1({pack:n,round:e,q:t,gameState:i}){var W,ne;const s=((W=n.settings)==null?void 0:W.play_mode)==="paper",r=Zi(i.game_id,i.round_number),o=i.reveal,c=Dn(i.game_id),[l,d]=D.useState([]);D.useEffect(()=>{Hh()||Vh.from("teams").select("id,name,color,icon").then(({data:Z})=>d(Z??[]))},[]);const u=D.useMemo(()=>r.filter(Z=>Z.question_ref===`q-${t.id}`),[r,t.id]),p=e.questions.length,f=i.question_index,m=D.useRef(pp);m.current=mp(m.current,`${i.game_id}:${i.round_number}:${f}`,o);const g=m.current.live,{phase:v,game_id:x,round_number:h}=i;D.useEffect(()=>{if(o)return;const Z=Et({game_id:x,phase:v,round_number:h,question_index:f}),he=setTimeout(()=>{Wi(Z).catch(nt)},3e3);return()=>clearTimeout(he)},[o,f,x,v,h]);const w=JSON.stringify([f,t.id]),[S,b]=D.useState(null),A=o&&S===w,M=I1(t);D.useEffect(()=>{if(b(null),!o)return;const Z=setTimeout(()=>b(w),M+600);return()=>clearTimeout(Z)},[o,w,M]);const E=D.useRef(new Map);D.useEffect(()=>{if(!A){E.current.clear();return}document.hidden||u.forEach(Z=>{if(Z.is_correct!=null||E.current.get(Z.id)===Z.answer_text)return;const he=ci(t.answer,Z.answer_text);he!==null&&(E.current.set(Z.id,Z.answer_text),pu.patchAnswer(Z.id,{is_correct:he},{onlyUngraded:!0}).catch(()=>{E.current.delete(Z.id)}))})},[A,t.answer,u]);const{questionImgs:y,revealImgs:T}=Yd(t.media),C=t.media.hidden?(t.media.question??[]).find(Z=>/\.(mp4|webm)$/i.test(Z)):void 0,I=(ne=t.media.answer)==null?void 0:ne.find(Z=>/\.(mp3|wav|m4a|ogg)$/i.test(Z)),P=o&&I?a.jsx(qd,{src:rt(I)},t.id):null,U=a.jsxs(St,{children:[f>0&&a.jsx("button",{className:"ghost",onClick:()=>void Er(f-1,!0,Et(i)).catch(nt),children:"← Назад"}),o?f<p-1?a.jsx("button",{onClick:()=>void Er(f+1,!1,Et(i)).catch(nt),children:"Следующий вопрос →"}):a.jsx(Cs,{pack:n,gameState:i}):a.jsx("button",{onClick:()=>void Wi(Et(i)).catch(nt),children:"Показать ответ →"})]});if(n.theme==="theatre"&&(t.answer.mode==="order"||t.answer.mode==="match"||e.mechanic==="crossword"&&Ki(e)))return a.jsx(of,{pack:n,round:e,q:t,step:f,answers:r,teams:c,allTeams:l,revealed:o,checked:A,paper:s,effects:P,video:o&&C?a.jsx(ps,{src:rt(C)}):void 0,imgs:o?T:t.media.hidden?[]:y,actions:U},t.id);if(e.mechanic==="crossword"&&Tt(n.theme)&&Ki(e))return a.jsx(Vy,{pack:n,round:e,q:t,step:f,answers:r,teams:c,allTeams:l,revealed:o,checked:A,paper:s,effects:P,video:o&&C?a.jsx(ps,{src:rt(C)}):void 0,imgs:o?T:t.media.hidden?[]:y,actions:U},t.id);if((n.theme==="theatre"||Tt(n.theme))&&e.mechanic==="sprint"){const Z=n.theme==="theatre"?cf:lf;return a.jsxs(a.Fragment,{children:[a.jsx(Z,{title:e.title_lines.join(" "),count:p,step:f,q:{text:t.question_text,answer:ys(t)},shown:o,verdicts:A,answers:s?null:u.map(he=>{const pe=c.find(ge=>ge.id===he.team_id)??l.find(ge=>ge.id===he.team_id);return{team:(pe==null?void 0:pe.name)??"—",color:Wn(pe==null?void 0:pe.color),text:he.answer_text||"—",ok:A?he.is_correct??ci(t.answer,he.answer_text):null}}),qImgs:t.media.hidden?[]:y.map(rt),aImgs:T.map(rt),note:t.answer_note||void 0,extra:P}),U]})}if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(Jt,{title:e.title_lines.join(" "),label:`Вопрос ${f+1} из ${p}`,children:a.jsx(Kd,{q:t,shown:o,video:o&&C?a.jsx(ps,{src:rt(C)}):null,entries:s||!o?[]:u.map(Z=>{var he;return{name:((he=c.find(pe=>pe.id===Z.team_id)??l.find(pe=>pe.id===Z.team_id))==null?void 0:he.name)??"—",text:Z.answer_text||"—",ok:A?Z.is_correct??ci(t.answer,Z.answer_text):null}})})},t.id),P,U]});if(Tt(n.theme)&&e.mechanic!=="crossword"&&e.mechanic!=="anagram"&&t.answer.mode!=="crossword_word"&&t.answer.mode!=="anagram")return a.jsx(L1,{round:e,q:t,step:f,answers:r,teams:c,allTeams:l,revealed:o,checked:A,paper:s,revealMs:M,answerText:ys(t),effects:P,video:o&&C?a.jsx(ps,{src:rt(C)}):void 0,actions:U},t.id);if(!o&&e.mechanic!=="anagram"&&t.answer.mode!=="anagram")return a.jsx(Zd,{pack:n,round:e,roundIdx:i.round_number,q:t,qIndex:f,qCount:p,timeLow:!1,reveal:!1,timerRunning:!1,timerStartedAt:null,quiet:!0,timerSlot:null,effectsSlot:null,actionsSlot:U});const B=df(t)&&uf(t.service,"answer",[],n.theme,hf(t))!==null,z=ff(n.theme,e.mechanic,t,o,B),Y=z?P:a.jsxs(a.Fragment,{children:[C&&a.jsx(ps,{src:rt(C)}),P]});return a.jsx(pf,{pack:n,round:e,q:t,step:f,total:p,roundIdx:i.round_number,paper:s,presentation:o?z?"configured":"auto":"question",rows:u,teamOf:Z=>c.find(he=>he.id===Z)??l.find(he=>he.id===Z),shownOf:Z=>Z.is_correct??ci(t.answer,Z.answer_text),checked:A,revealLive:g,actions:U,extra:Y},z?"configured":"auto")}function F1({pack:n,round:e,gameState:t}){var h;const{state:i,setState:s}=am(t.game_id,t.round_number),r=Dn(t.game_id),o=Zi(t.game_id,t.round_number,400),c=D.useMemo(()=>e.questions.map(w=>({id:w.id,hidden:w.hidden})),[e.questions]),l=e.settings;D.useEffect(()=>{var A;const w=l.bg_music??((A=n.settings)==null?void 0:A.bg_music);if(!w)return;let S=!1;const b=Cn();return b.src=rt(w),b.loop=!0,b.volume=.6,b.play().then(()=>{if(S)try{b.pause(),b.src=""}catch{}}).catch(()=>{}),()=>{S=!0;try{b.pause(),b.src=""}catch{}}},[e.id,l.bg_music,(h=n.settings)==null?void 0:h.bg_music]);const d=D.useRef(!1),u=async w=>{if(!d.current){d.current=!0,s(w);try{await om(t.game_id,t.round_number,w),w.finished&&!(i!=null&&i.finished)&&(await cm(t.game_id,t.round_number,al(tl(w),l.timeoutPenalty??10)),Rp(e.id,Cp(i,w)).catch(S=>console.warn("банк блица: неотыгранные не вернулись —",S instanceof Error?S.message:S)))}finally{d.current=!1}}};D.useEffect(()=>{if(i||r.length<2)return;const w=setTimeout(()=>{const S=[...r].sort(()=>Math.random()-.5).map(b=>b.id);u(Hf(S,l.teamSeconds??60))},3e3);return()=>clearTimeout(w)},[i,r.length]),D.useEffect(()=>{if(!i||i.finished||i.current)return;const w=setTimeout(()=>{const S=Vf(c,i.used);if(!S)return void u(qr(i));Ap(S.id).catch(()=>{}),u(Wf(i,S.id,bt()))},el);return()=>clearTimeout(w)},[i==null?void 0:i.current,i==null?void 0:i.turn,i==null?void 0:i.finished]);const p=i==null?void 0:i.current,f=p?e.questions.find(w=>w.id===p.questionId):void 0,m=i?$f(i):void 0;D.useEffect(()=>{if(!i||!p||!f||!m)return;const w=o.find(b=>b.team_id===m&&b.question_ref===`q-${f.id}`);if(!(w!=null&&w.answer_text)||p.lastAnswer===w.answer_text)return;if(w.answer_text===Xf){u(Yr(Ds(i,bt()),bt()));return}const S=ci(f.answer,w.answer_text)===!0;u(qf(i,bt(),S?"ok":"no",w.answer_text))},[o,p==null?void 0:p.questionId,p==null?void 0:p.lastAnswer]);const g=(p==null?void 0:p.verdict)==="no"&&p.attempts+1>=Yf;if(D.useEffect(()=>{if(!i||!(p!=null&&p.verdict))return;const S=Math.max(0,(g?Zf:el)-(bt()-(p.pausedAt??bt()))),b=setTimeout(()=>{const A=bt(),M=Ds(i,A),E=o.find(y=>y.team_id===m&&y.question_ref===`q-${p.questionId}`);E&&pu.patchAnswer(E.id,{is_correct:p.verdict==="ok"}).catch(()=>{}),u(p.verdict==="ok"?Kr(M,A):Zr(M,A))},S);return()=>clearTimeout(b)},[p==null?void 0:p.verdict,p==null?void 0:p.lastAnswer]),n.theme==="theatre"||Tt(n.theme)){const w=n.theme==="theatre"?_f:vf;return a.jsxs(a.Fragment,{children:[a.jsx(w,{state:i,teams:r,bank:c,teamSeconds:l.teamSeconds??60,penalty:l.timeoutPenalty??10,question:S=>{const b=e.questions.find(A=>A.id===S);return b?{text:b.question_text,answer:ys(b)}:void 0}}),a.jsx(St,{children:i!=null&&i.finished?a.jsx(Cs,{pack:n,gameState:t}):i&&a.jsxs(a.Fragment,{children:[(p==null?void 0:p.verdict)&&a.jsxs("button",{className:"ghost",onClick:()=>{const S=bt(),b=Ds(i,S);u(p.verdict==="ok"?Zr(b,S):Kr(b,S))},children:["Исправить на «",p.verdict==="ok"?"неверно":"верно","»"]}),p&&p.verdict!=="ok"&&a.jsx("button",{className:"ghost",onClick:()=>void u(Yr(i,bt())),children:"Скип −1"}),a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&u(qr(i))},children:"Завершить раунд"})]})})]})}if(!i)return a.jsxs("div",{className:"host-screen grid-bg bz-screen",children:[a.jsx("div",{className:"host-topbar",children:a.jsx("span",{className:"mono-tag",children:"БЛИЦ"})}),a.jsx(Jc,{teams:r,rolling:!0,book:n.theme==="ny_book"})]});if(i.finished){const w=al(tl(i),l.timeoutPenalty??10);return a.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[a.jsx("div",{className:"mono-tag",children:"ИТОГИ БЛИЦА"}),a.jsxs("table",{className:"score-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),a.jsx("th",{children:"Очки"}),a.jsx("th",{children:"Баллы"})]})}),a.jsx("tbody",{children:w.map(S=>{var b;return a.jsxs("tr",{children:[a.jsxs("td",{children:[S.place,S.shared?"=":""]}),a.jsx("td",{children:((b=r.find(A=>A.id===S.teamId))==null?void 0:b.name)??"—"}),a.jsx("td",{children:S.points}),a.jsx("td",{children:S.score})]},S.teamId)})})]}),a.jsx(hi,{pack:n,gameState:t})]})}const v=i.current!=null||Object.values(i.correct).some(w=>w>0)||Object.values(i.missed).some(w=>w>0),x=!p&&i.lastReveal?(()=>{const w=e.questions.find(S=>S.id===i.lastReveal.questionId);if(w)return{questionText:w.question_text,answerText:ys(w),verdict:i.lastReveal.verdict}})():void 0;return a.jsxs(a.Fragment,{children:[a.jsx(Mf,{book:n.theme==="ny_book",teams:r,state:i,bank:c,questionText:f==null?void 0:f.question_text,verdict:p==null?void 0:p.verdict,reveal:x,answerText:Kf(p)?ys(f):void 0,dice:v?void 0:a.jsx(Jc,{teams:r,rolling:!1,pickedId:i.order[0],book:n.theme==="ny_book"})}),a.jsxs(St,{children:[(p==null?void 0:p.verdict)&&a.jsxs("button",{className:"ghost",onClick:()=>{const w=bt(),S=Ds(i,w);u(p.verdict==="ok"?Zr(S,w):Kr(S,w))},children:["Исправить на «",p.verdict==="ok"?"неверно":"верно","»"]}),p&&p.verdict!=="ok"&&a.jsx("button",{className:"ghost",onClick:()=>void u(Yr(i,bt())),children:"Скип −1"}),a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&u(qr(i))},children:"Завершить раунд"})]})]})}function U1(n,e,t){const i=new Set(n.filter(s=>!s.hidden).map(s=>`q-${s.id}`));return e.filter(s=>{var r;return s.team_id===t&&i.has(s.question_ref)&&!!((r=s.answer_text)!=null&&r.trim())}).length}const O1=3e3;function Sd(n,e,t){let i=!1,s,r=0;function o(){i=!0,clearTimeout(s),e==null||e.removeEventListener("ended",c)}function c(){i||(o(),t())}function l(){if(!e||e.paused||e.ended||e.error||e.currentTime<=r){c();return}r=e.currentTime,s=setTimeout(l,O1)}return s=setTimeout(l,n),e==null||e.addEventListener("ended",c),o}function B1(n){const e=Math.max(0,Math.floor(n));return e===0?{cols:1,ch:0,timer:330,title:150,width:0}:e===1?{cols:1,ch:190,timer:300,title:140,width:760}:e===2?{cols:2,ch:170,timer:300,title:140,width:1400}:e===3?{cols:3,ch:160,timer:290,title:130,width:1500}:e===4?{cols:2,ch:150,timer:270,title:130,width:1300}:e<=6?{cols:3,ch:140,timer:250,title:120,width:1500}:e<=8?{cols:3,ch:124,timer:230,title:110,width:1500}:e<=12?{cols:3,ch:100,timer:200,title:100,width:1500}:e<=16?{cols:4,ch:100,timer:180,title:90,width:1500}:e<=20?{cols:4,ch:90,timer:150,title:80,width:1560}:e<=24?{cols:4,ch:80,timer:130,title:70,width:1560}:{cols:6,ch:56,timer:120,title:66,width:1560}}function Ah(){return a.jsx("span",{className:"th-moon",children:a.jsx("img",{src:Qo("moon.webp"),alt:""})})}function k1({round:n,num:e,meta:t,grid:i}){return a.jsx(Jt,{title:"Раунд "+e,label:"",className:"th-close",children:a.jsxs("div",{className:"th-bill",children:[a.jsxs("div",{children:[i||a.jsx(Ah,{}),a.jsx(ws,{children:n.title_lines.join(" ")})]}),a.jsxs(ws,{children:[n.rules.map((s,r)=>a.jsx("p",{children:s},r)),t&&a.jsx("small",{children:t})]})]})})}function j1({slide:n,rounds:e,stats:t}){const i=n.images??[];return a.jsx(Jt,{title:n.title||"Правила",label:"",children:a.jsxs("div",{className:"th-rules",children:[(n.body||n.note)&&a.jsxs(ws,{children:[n.body,n.note&&a.jsx("div",{children:n.note})]}),i.length>0&&a.jsx(yf,{files:i}),(n.show_rounds||n.show_stats)&&a.jsxs(ws,{children:[n.show_rounds&&e.map((s,r)=>a.jsxs("div",{children:[r+1," · ",s.name," — ",s.count]},s.id)),n.show_stats&&t&&a.jsxs("div",{children:[t.roundsCount," раундов · ",t.questionsCount," вопросов · ",t.totalMinutes," мин",t.hasMiniGame?" · Мини-игра":"",t.musicTracks?" · Треков "+t.musicTracks:""]})]})]})})}function z1({seconds:n,startedAt:e,num:t,entries:i}){const{left:s}=ec(e,n);return a.jsx(Jt,{title:"Раунд "+t,label:"Отвечайте",seconds:s,total:n,children:a.jsxs("div",{className:"th-rules",children:[a.jsx(ws,{children:"Отвечайте"}),i.length>0&&a.jsx(bf,{entries:i})]})})}function G1({pack:n,round:e,gameState:t}){const i=D.useMemo(()=>e.questions.filter(b=>!b.hidden),[e.questions]),[s,r]=D.useState(0),o=i[s],c=s+1>=i.length,{phase:l,game_id:d,round_number:u,question_index:p}=t,f=D.useCallback(()=>{su({phase:l,game_id:d,round_number:u,question_index:p}).catch(nt)},[l,d,u,p]),m=D.useCallback(()=>{c?f():r(s+1)},[c,f,s]),g=(e.settings.recapSec??5)*1e3,v=o==null?void 0:o.media.voice,x=o==null?void 0:o.id;if(D.useEffect(()=>{if(x==null){f();return}if(!v)return Sd(g,null,m);let b=!1;const A=Cn();A.src=Vi(v);const M=rc(A,"повтор вопросов"),E=Sd(g,A,m);return A.play().then(()=>{b&&A.pause()}).catch(()=>{}),()=>{b=!0,E(),M(),oc(A)}},[x,v,g,m,f]),!o)return null;const h=a.jsxs(St,{children:[a.jsx("button",{className:"ghost",onClick:f,children:"Пропустить повтор"}),a.jsx("button",{onClick:m,children:c?"К ответам →":"Следующий →"})]});if(n.theme==="theatre"&&(o.answer.mode==="order"||o.answer.mode==="match"||e.mechanic==="crossword"&&Ki(e)))return a.jsxs(a.Fragment,{children:[a.jsx(wf,{q:o,round:e,step:s,open:!1,imgs:o.media.hidden?[]:Yd(o.media).questionImgs}),h]});if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(Jt,{title:e.title_lines.join(" "),label:`Повтор · ${s+1} из ${i.length}`,children:a.jsx(Kd,{q:o,shown:!1})},o.id),h]});if(Tt(n.theme))return a.jsxs(a.Fragment,{children:[a.jsx(Km,{q:o,roundName:e.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Повтор вопросов · ${s+1} из ${i.length}`,seconds:e.timer_seconds},o.id),h]});const w=(o.media.question??[]).filter(iu),S=!!o.question_text.trim();return a.jsxs("div",{className:`host-screen grid-bg recap-screen${w.length?" has-media":""}${S?"":" no-qtext"}`,children:[a.jsxs("div",{className:"host-topbar",children:[a.jsx("span",{className:"mono-tag",children:"ПОВТОР ВОПРОСОВ"}),a.jsxs("span",{className:"qnum",children:[s+1," / ",i.length]})]}),a.jsxs("div",{className:"recap-body",children:[S&&a.jsx("p",{className:`q-text${Np(o.question_text)}`,children:o.question_text}),w.length>0&&a.jsx("div",{className:`q-media-grid n${Math.min(w.length,4)}${w.length>1?" eq-row":""}${w.length>4?" wrap2":""}`,style:Pp(o),children:w.map((b,A)=>a.jsx(Sf,{src:rt(b)},A))})]},o.id),a.jsx("div",{className:"recap-dots","aria-hidden":"true",children:i.map((b,A)=>a.jsx("i",{className:A===s?"on":A<s?"done":""},A))}),h]})}function H1({pack:n,round:e,gameState:t}){var g;const i=e.settings.answerTimeSeconds??60,s=((g=n.settings)==null?void 0:g.play_mode)==="paper",r=Dn(s?null:t.game_id),o=Zi(s?null:t.game_id,t.round_number),c=e.questions.filter(v=>!v.hidden).length,l=r.map(v=>{const x=U1(e.questions,o,v.id);return{team:v,got:x,done:x>=c}}),d=Jf(n,e,"bg_music",void 0);D.useEffect(()=>{if(!d)return;let v=!1;const x=Cn();return x.src=rt(d),x.loop=!0,x.volume=.6,x.play().then(()=>{v&&x.pause()}).catch(()=>{}),()=>{v=!0,oc(x)}},[e.id,d]);const u=a.jsxs(St,{children:[a.jsx("button",{className:"ghost dark",onClick:()=>void pi(e.questions.length-1,Et(t)).catch(nt),children:"← Назад"}),a.jsx("button",{onClick:()=>void Er(0,!1,Et(t)).catch(nt),children:"К ответам →"})]});if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(z1,{num:Ft(n,t.round_number),startedAt:t.timer_started_at,seconds:i,entries:s?[]:l.map(({team:v,got:x,done:h})=>({name:v.name,text:x+" / "+c,ok:h?!0:null}))}),u]});if(Tt(n.theme))return a.jsxs(a.Fragment,{children:[a.jsx(Ym,{num:Ft(n,t.round_number),paper:s,startedAt:t.timer_started_at,seconds:i,teams:s?null:l.map(({team:v,got:x,done:h})=>({id:v.id,name:v.name,color:Wn(v.color),got:x,total:c,done:h}))}),u]});const p=n.theme==="ny_book",f=B1(s?0:r.length),m=p&&!s?{"--at-cols":f.cols,"--at-title":`calc(${f.title} * var(--u))`,"--at-timer":`calc(${f.timer} * var(--u))`,"--at-w":`calc(${f.width} * var(--u))`}:void 0;return a.jsxs("div",{className:`host-screen grid-bg${s?" paper-answer-time":""}`,style:m,"data-at-n":p&&!s?r.length:void 0,children:[!p&&a.jsxs("div",{className:"mono-tag",children:["РАУНД ",Ft(n,t.round_number)," :: ОЖИДАЮ ОТВЕТЫ"]}),a.jsx("div",{className:"answer-pulse",children:a.jsx(Tn,{theme:n.theme,lines:[s?"СДАВАЙТЕ БЛАНКИ":"ОТВЕЧАЙТЕ!"]})}),(!p||s)&&a.jsx("div",{className:"meta-line",children:s?"ПЕРЕДАЙТЕ БЛАНКИ ВЕДУЩЕМУ":"КАПИТАНЫ ОТПРАВЛЯЮТ ОТВЕТЫ С ТЕЛЕФОНОВ"}),a.jsx(xs,{startedAt:t.timer_started_at,seconds:i,theme:n.theme,variant:"ring"}),!s&&a.jsx("div",{className:"answer-time-teams",children:l.map(({team:v,got:x,done:h})=>n.theme==="ny_book"?a.jsx("div",{className:"at-team bk-at",children:a.jsx(Br,{name:v.name,ch:f.ch,color:v.color,icon:v.icon,score:`${x}/${c}`,state:h?"selected":x===0?"none":"normal"})},v.id):a.jsxs("div",{className:`at-team${h?" done":""}`,children:[a.jsx("span",{style:{color:v.color},children:v.name})," · ",x,"/",c]},v.id))}),u]})}const V1=25e3,W1=3,ni=new Map;function $1(){const n=globalThis;return n.OfflineAudioContext??n.webkitOfflineAudioContext??null}async function X1(n){var o;const e=$1();if(!e)return{ok:!1,reason:"unsupported"};let t;const i=new AbortController,s=setTimeout(()=>i.abort(),V1);try{const c=await fetch(n,{signal:i.signal});if(!c.ok)return{ok:!1,reason:"network"};const l=Number(c.headers.get("content-length"));if(l&&Qr({bytes:l})){try{await((o=c.body)==null?void 0:o.cancel())}catch{}return{ok:!1,reason:"too_big"}}t=await c.arrayBuffer()}catch{return{ok:!1,reason:"network"}}finally{clearTimeout(s)}const r=Qr({bytes:t.byteLength});if(r)return{ok:!1,reason:r};try{const c=await new e(2,1,44100).decodeAudioData(t),l=Qr({durationSec:c.duration});if(l)return{ok:!1,reason:l};const d=[];for(let p=0;p<c.numberOfChannels;p++)d.push(c.getChannelData(p));const u=Xp(qp(d),c.sampleRate);return{ok:!0,url:URL.createObjectURL(new Blob([u],{type:"audio/wav"}))}}catch{return{ok:!1,reason:"decode"}}}function Rh(n,e){const t=ni.get(n);if(t)return t;const i=X1(e);for(ni.set(n,i),i.then(s=>{s.ok||ni.delete(n)});ni.size>W1;){const s=ni.keys().next().value,r=ni.get(s);ni.delete(s),r==null||r.then(o=>{o.ok&&URL.revokeObjectURL(o.url)})}return i}const q1=15e3;async function Y1(n){const e=n.prepare??Rh;let t;const i=new Promise(o=>{t=setTimeout(()=>o({ok:!1,reason:"network"}),n.waitMs??q1)});let s;try{s=await Promise.race([e(n.path,n.src),i])}finally{clearTimeout(t)}if(n.isCancelled())return;if(!s.ok){n.report({state:"failed",reason:s.reason});return}const r=Cn();r.src=s.url,n.onAudio(r),n.report({state:"ok"}),r.play().then(()=>{if(n.isCancelled())try{r.pause(),r.src=""}catch{}}).catch(()=>{})}function K1(n,e,t,i){Y1({path:e,src:Vi(e),isCancelled:t,onAudio:i,report:s=>{const r=s.state==="ok"?{qid:n,state:"ok"}:{qid:n,state:"failed",reason:s.reason};lu(null,o=>{const c=o.reverse;return s.state==="ok"&&!(c&&c.state==="failed")||c&&c.qid===r.qid&&c.state===r.state&&c.reason===r.reason?null:{...o,reverse:r}}).catch(()=>{})}})}function dr(n){n&&(n.onended=null,n.onerror=null,n.pause(),n.removeAttribute("src"),n.load())}function Ed({q:n,round:e,timerRunning:t,pack:i,startedAt:s,seconds:r,manual:o=!1,gameId:c,roundNumber:l,questionIndex:d}){var b,A;const u=(n.media.question??[]).some(Qf),p=D.useRef(null),[f]=D.useState(t),m=o&&!u,g=m?t:!f,v=n.media.voice,x=(b=n.media.question)==null?void 0:b.find(M=>/\.(mp3|wav|m4a|ogg)$/i.test(M)),h=!!n.media.reverse;D.useEffect(()=>{Lp()},[n.id]),D.useEffect(()=>{if(!g)return;let M=!1,E=!1,y=null,T;function C(){if(!(M||E)){if(E=!0,x&&h)K1(n.id,x,()=>M,I=>{y=I});else if(x){const I=Cn();y=I,I.src=Vi(x),I.play().then(()=>{M&&dr(I)}).catch(()=>{})}m||nl(c&&l!=null?{gameId:c,roundNumber:l,questionIndex:d,questionRef:`q-${n.id}`}:void 0).catch(nt)}}if(v){const I=Cn();p.current=I,I.src=Vi(v),T=rc(I,"озвучка вопроса"),I.onended=C,I.onerror=()=>{!M&&!Ef(I,v)&&C()};const P=I.src.startsWith("blob:");I.play().then(()=>{M&&dr(I)}).catch(U=>{!M&&!Tf(I,U,P)&&C()})}else C();return()=>{M=!0,T==null||T(),dr(p.current),p.current=null,dr(y)}},[g,m,v,x,h,n.id,c,l,d]),D.useEffect(()=>{if(t||o)return;const M=setInterval(()=>{if(t)return;const E=p.current;E&&!E.paused&&!E.ended||nl(c&&l!=null?{gameId:c,roundNumber:l,questionIndex:d,questionRef:`q-${n.id}`}:void 0).catch(nt)},2e3);return()=>clearInterval(M)},[n.id,t,o,c,l,d]);const w=D.useRef(null),S=e.settings.bg_music??((A=i==null?void 0:i.settings)==null?void 0:A.bg_music);return D.useEffect(()=>{if(!t||!S||u)return;let M=!1;const E=Cn();return E.src=rt(S),E.loop=!0,E.volume=.6,E.play().then(()=>{if(M)try{E.pause(),E.src=""}catch{}}).catch(()=>{}),w.current=E,()=>{M=!0,w.current=null;try{E.pause(),E.src=""}catch{}}},[t,n.id,S,u]),D.useEffect(()=>{const M=w.current;if(!M)return;let E;const y=(r??e.timer_seconds??60)*1e3,T=s?y-(bt()-new Date(s).getTime()):y,C=window.setTimeout(()=>{E=window.setInterval(()=>{M.volume=Math.max(0,M.volume-.1),M.volume<=.01&&(E&&clearInterval(E),M.pause())},80)},Math.max(0,T)+3e3);return()=>{clearTimeout(C),E&&clearInterval(E)}},[t,n.id,s,r,e.timer_seconds,S,u]),null}const Z1=[[35,3.2,1.2],[55,2.4,1.1],[71.4,-1.6,2.3],[85.1,-3.2,3.8]];function Td(n,e){!n||matchMedia("(prefers-reduced-motion: reduce)").matches||(n.getAnimations().forEach(t=>t.cancel()),n.animate([{opacity:0,translate:e?"-34%":"0"},{opacity:.95,translate:e?"-26%":"0",offset:.27},{opacity:1,translate:"0",offset:.56},{opacity:0,translate:"0"}],{duration:e?1800:950,easing:"ease-in-out"}))}function J1(n){const e=Array.from(n.querySelectorAll(".tl-print")),t=n.querySelector(".tl-lists");for(const i of e)i.style.removeProperty("font-size");t==null||t.style.removeProperty("font-size");for(let i=0;i<18;i++){const s=e.filter(o=>o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1);if(t&&t.scrollHeight>t.clientHeight+1&&s.push(t),!s.length)return;const r=s.map(o=>parseFloat(getComputedStyle(o).fontSize)*.94);s.forEach((o,c)=>{o.style.fontSize=r[c]+"px"})}}function Q1(n){const e=Math.floor(420/Math.ceil(n.length/2)),t=[];return n.forEach((i,s)=>{let r="",o=0;const c=()=>{t[o]??(t[o]=[]),t[o++].push({index:s,line:r}),r=""};for(const l of i)r&&r.length+l.length+3>e&&c(),r+=(r?" · ":"")+l;r&&c()}),t}function eb({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:r,onGroupsClose:o,leaving:c,onLeft:l}){var I;const d=D.useRef(null),u=D.useRef(null),p=JSON.stringify(i),f=s&&i.length>0,m=Q1(i),g=f?m.length:Math.ceil(n.length/8),[v,x]=D.useState(0),h=v<g?v:0,w=Math.ceil(n.length/Math.max(1,g)),S=h*w,b=D.useRef({teams:n,published:p}),[A,M]=D.useState([]),[E,y]=D.useState(!1),T=JSON.stringify(n.map(P=>[P.id,P.name]));D.useLayoutEffect(()=>{const P=b.current;if(b.current={teams:n,published:p},P.published!==p?(x(0),y(!0)):f||y(!1),f)return;const U=new Set(P.teams.map(z=>z.id)),B=n.filter(z=>!U.has(z.id));B.length&&(x(Math.floor(n.indexOf(B[B.length-1])/w)),M(B.map(z=>z.id)),Td(u.current,!P.teams.length))},[n,p,w,f]),D.useEffect(()=>{if(!A.length)return;const P=window.setTimeout(()=>M([]),1400);return()=>clearTimeout(P)},[A]),D.useEffect(()=>{if(g<2)return;const P=window.setInterval(()=>{document.hidden||x(U=>(U+1)%g)},f?11500:7200);return()=>clearInterval(P)},[g,f,p,T]),D.useLayoutEffect(()=>{const P=d.current;if(!P)return;const U=()=>J1(P),B=new ResizeObserver(U);return B.observe(P),document.fonts.addEventListener("loadingdone",U),U(),()=>{B.disconnect(),document.fonts.removeEventListener("loadingdone",U)}},[h,T,f,p]),D.useEffect(()=>{if(f||c)return;const P=window.setInterval(()=>{document.hidden||Td(u.current,!0)},47e3);return()=>clearInterval(P)},[f,c]),D.useEffect(()=>{if(!i.length)return;function P(U){U.key==="Escape"&&f&&o(),U.key==="Enter"&&!f&&U.target===document.body&&r()}return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[f,i.length,o,r]),D.useEffect(()=>{if(!c||!l)return;const P=window.setTimeout(l,matchMedia("(prefers-reduced-motion: reduce)").matches?0:820);return()=>clearTimeout(P)},[c,l]);const C=n.slice(S,S+w);return a.jsxs("div",{ref:d,className:`tl-house${c?" tl-leaving":""}${f?" tl-casting":""}${t?" tl-paper":""}`,children:[a.jsx("div",{className:"tl-wing tl-west"}),a.jsx("div",{className:"tl-wing tl-east"}),a.jsx("div",{className:"tl-sky"}),a.jsx("div",{className:"tl-practicals"}),a.jsx("div",{className:"tl-beam",ref:u}),!f&&a.jsxs("div",{className:"tl-company",children:[C.map((P,U)=>{const[B,z,Y]=Z1[Math.floor(U/2)],W={top:B+"%",[U%2?"right":"left"]:Y+"%",rotate:(U%2?-z:z)+"deg","--enamel":P.color};return a.jsx("div",{"data-side":U%2,"data-online":P.alive||t,className:`tl-sign${P.name.length>29?" tl-long":""}${A.includes(P.id)?" tl-arrival":""}`,style:W,children:a.jsx("div",{className:"tl-print",children:P.name})},P.id)}),g>1&&a.jsxs("div",{className:"tl-range",children:["Команды ",S+1,"–",S+C.length," из ",n.length]})]}),a.jsxs("div",{className:"tl-welcome",children:[a.jsx("img",{src:"/quiz-party/theatre/logo.webp",className:"tl-brand",alt:"Квиз Парти"}),a.jsxs("div",{className:"tl-message",children:[a.jsx("div",{className:"tl-caption",children:f?"Составы":n.length?"Сбор команд":a.jsxs(a.Fragment,{children:["Ожидаем",a.jsx("br",{}),"команды"]})}),!t&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tl-joinline",children:"Присоединяйтесь по QR-коду"}),a.jsx(Ss,{value:e,quiet:!0,ink:"#320d25",title:"QR для подключения"})]}),f&&g>1&&a.jsxs("div",{className:"tl-joinline",children:[h+1," / ",g]})]})]}),f&&a.jsx("div",{className:`tl-lists${E?" tl-reveal":""}`,onClick:o,children:(I=m[h])==null?void 0:I.map(({index:P,line:U},B)=>a.jsxs("div",{style:{animationDelay:B*.07+"s"},children:[a.jsxs("b",{children:["Команда ",P+1]}),U]},P))},p),i.length>0&&!f&&a.jsx("button",{className:"tl-reopen",type:"button",onClick:r,children:"Составы команд"})]})}function Ad({pack:n}){var e,t;return D.useEffect(()=>{var l,d;const i=((l=n==null?void 0:n.settings)==null?void 0:l.lobby_music)??((d=n==null?void 0:n.settings)==null?void 0:d.bg_music);if(!i)return;const s=Cn();s.src=rt(i),s.loop=!0,s.volume=.45;let r=!1,o=!1;const c=()=>{o||r||(o=!0,s.play().then(()=>{if(r)try{s.pause(),s.src=""}catch{}}).catch(()=>{}),window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c))};return s.play().then(()=>{if(o=!0,r)try{s.pause(),s.src=""}catch{}}).catch(()=>{r||(window.addEventListener("pointerdown",c),window.addEventListener("keydown",c))}),()=>{r=!0,window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c);try{s.pause(),s.src=""}catch{}}},[(e=n==null?void 0:n.settings)==null?void 0:e.lobby_music,(t=n==null?void 0:n.settings)==null?void 0:t.bg_music]),null}function tb({pack:n,navigation:e}){const{slide:t,from:i}=e,s=n.rounds.filter(p=>!p.off_scoreboard).map(p=>({id:p.id,name:(p.title_lines??[]).join(" ")||"—",count:p.questions.filter(f=>!f.hidden).length})),r=Dn(i.game_id??null),o=Af(n,r.length),c=Tt(n.theme),l=c&&(t.images??[]).length===1?[rt(t.images[0])]:[],d=Rf(l),u=a.jsx(St,{children:a.jsx(nb,{navigation:e})});if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(j1,{slide:t,rounds:s,stats:o,mediaUrl:rt}),u]});if(c){const p=vm({slide:t,rounds:s,stats:o,image:l.length?{src:l[0],...d.sizes[0]}:null});if(p)return a.jsxs(a.Fragment,{children:[l.length&&!d.ready?null:a.jsx($m,{view:p}),u]})}return a.jsxs(a.Fragment,{children:[a.jsx(Cf,{slide:t,rounds:s,stats:o,mediaUrl:rt}),u]})}function nb({navigation:n}){const{slides:e,index:t,from:i,next:s}=n,r=o=>void ep(o,i).catch(nt);return a.jsxs(a.Fragment,{children:[t>0&&a.jsx("button",{className:"ghost",onClick:()=>r(t-1),children:"← Назад"}),t+1<e.length&&a.jsx("button",{className:"ghost",onClick:()=>r(t+1),children:"Дальше →"}),a.jsx("button",{onClick:()=>void s.run().catch(nt),children:s.button})]})}const ib=["stands_crowd.webp","village_mid.webp","village_2.webp","spruce_set.webp","butterfly.webp"];let Ha=!1;function sb(n,e=fetch){if(!Ha){Ha=!0;for(const t of ib)e(`${n}arena/${t}`).then(i=>i.blob()).catch(()=>{Ha=!1})}}let ur=null;const rb=1e-4;function Rd(){try{if(ur){ur.state==="suspended"&&ur.resume().catch(()=>{});return}const n=window.AudioContext??window.webkitAudioContext;if(!n)return;const e=new n,t=Math.max(1,Math.floor(e.sampleRate*2)),i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);for(let c=0;c<t;c++)s[c]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=i,r.loop=!0;const o=e.createGain();o.gain.value=rb,r.connect(o),o.connect(e.destination),r.start(),ur=e,e.state==="suspended"&&e.resume().catch(()=>{})}catch{}}function ab(){const n=()=>Rd();return Rd(),window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),()=>{window.removeEventListener("pointerdown",n),window.removeEventListener("keydown",n)}}function Cd({state:n,seconds:e,reveal:t,advance:i}){const{game_id:s,phase:r,round_number:o,question_index:c,timer_started_at:l}=n,d=t&&!n.reveal;return D.useEffect(()=>{if(!l||!d)return;const u=Date.parse(l)+e*1e3-bt();if(!Number.isFinite(u))return;const p={game_id:s,phase:r,round_number:o,question_index:c,timer_started_at:l},f=setTimeout(()=>void Wi(p).catch(nt),Math.max(0,u));return()=>clearTimeout(f)},[s,r,o,c,l,e,d]),D.useEffect(()=>{if(!l||!(i>0))return;const u=Date.parse(l)+(e+i)*1e3-bt();if(!Number.isFinite(u))return;const p={game_id:s,phase:r,round_number:o,question_index:c,timer_started_at:l},f=setTimeout(()=>void pi(c+1,p).catch(nt),Math.max(500,u));return()=>clearTimeout(f)},[s,r,o,c,l,e,i]),null}function Ch({hue:n,id:e}){const t=`hsl(${n} 90% 88%)`,i=`hsl(${n} 78% 62%)`,s=`hsl(${n} 60% 26%)`;return a.jsxs("svg",{className:"b-lan",viewBox:"-60 0 120 170","aria-hidden":!0,children:[a.jsxs("defs",{children:[a.jsxs("radialGradient",{id:`bl-${e}`,cx:"50%",cy:"58%",r:"60%",children:[a.jsx("stop",{offset:"0",stopColor:"#fffdf0"}),a.jsx("stop",{offset:".22",stopColor:t}),a.jsx("stop",{offset:".62",stopColor:i}),a.jsx("stop",{offset:"1",stopColor:s})]}),a.jsxs("radialGradient",{id:`bg-${e}`,children:[a.jsx("stop",{offset:"0",stopColor:`hsl(${n} 95% 76%)`,stopOpacity:".65"}),a.jsx("stop",{offset:"1",stopColor:`hsl(${n} 95% 60%)`,stopOpacity:"0"})]})]}),a.jsx("ellipse",{className:"glow",cx:"0",cy:"92",rx:"92",ry:"98",fill:`url(#bg-${e})`}),a.jsx("g",{className:"cordg",children:a.jsx("line",{className:"cord",x1:"0",y1:"0",x2:"0",y2:"34",stroke:"#c9a566",strokeWidth:"2.4"})}),a.jsx("g",{transform:"translate(0 34)",children:a.jsxs("g",{className:"lbody",children:[a.jsx("ellipse",{cx:"0",cy:"4",rx:"13",ry:"5",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"1.6"}),a.jsx("path",{d:"M 0 8 C 32 12 46 54 31 96 C 23 116 9 128 0 134 C -9 128 -23 116 -31 96 C -46 54 -32 12 0 8 Z",fill:`url(#bl-${e})`,stroke:"#d9b36a",strokeWidth:"2"}),a.jsxs("g",{className:"ribs",fill:"none",stroke:"#d9b36a",strokeWidth:"1.8",opacity:".85",children:[a.jsx("path",{d:"M 0 8 C 14 40 14 100 0 134"}),a.jsx("path",{d:"M 0 8 C -14 40 -14 100 0 134"}),a.jsx("path",{d:"M 0 8 C 28 40 30 96 0 134"}),a.jsx("path",{d:"M 0 8 C -28 40 -30 96 0 134"})]}),a.jsx("ellipse",{cx:"-14",cy:"44",rx:"6",ry:"14",fill:"#fff",opacity:".35",transform:"rotate(14 -14 44)"}),a.jsx("path",{d:"M -10 136 L 0 156 L 10 136 Z",fill:"#d9b36a",opacity:".9"}),a.jsx("path",{d:"M -18 130 L -14 150 L -6 134 Z M 18 130 L 14 150 L 6 134 Z",fill:"#b88c46",opacity:".8"})]})})]})}const et={x:960,y:592,rx:250,ry:270},br=704,wr=1216,ob=[{py:322,ey:200},{py:474,ey:420},{py:626,ey:630}],cb=[{py:304,ey:188},{py:424,ey:366},{py:544,ey:522},{py:664,ey:664}],lb=n=>n<=12?ob:cb,Zo=(n,e,t,i)=>{const s=n[t],r=e<0?br:wr,o=e<0?-30:1950,c=(i-r)/(o-r);return s.py+(s.ey-s.py)*c+Math.sin(c*Math.PI)*38},db=n=>n<=4?44:n<=6?38:n<=9?34:n<=12?31:n<=16?27:24;function ub(n){const e=lb(n),t=e.length,i=Math.ceil(n/2),s=Math.max(1,Math.ceil(i/t)),r=c=>(n<=6?580:570)-c*(s===2?300:215),o=[];for(let c=0;c<n;c++){const l=c%2?1:-1,d=Math.floor(c/2),u=Math.floor(d/t),p=d%t,f=l<0?r(u):1920-r(u);o.push({x:f,ay:Zo(e,l,p,f),side:l,k:p,col:u})}return{slots:o,ropes:e,cols:s,sc:n<=6?1.15:n<=12?.8:n<=16?.72:.62,nameW:s===1?270:s===2?204:150,fs:db(n)}}const hb=(n,e)=>`M ${et.x} ${et.y} C ${et.x+(n-et.x)*.2} ${et.y-260}, ${n-(n-et.x)*.35} ${e-180}, ${n} ${e}`,Va={Q:.735,U:.694,I:.304,Z:.599," ":.25,P:.577,A:.647,R:.616,T:.575,Y:.638},fb=n=>{const e=(n-380)/1160;return 66+Math.sin(Math.max(0,Math.min(1,e))*Math.PI)*54},pb=(()=>{let i=960-[..."QUIZ PARTY"].reduce((s,r)=>s+Va[r]*170+12,-12)/2;return[..."QUIZ PARTY"].flatMap((s,r)=>{const o=i+Va[s]*170/2;return i+=Va[s]*170+12,s===" "?[]:[{c:s,i:r,x:o}]})})(),Jo=24,Nd=Array.from({length:Jo},(n,e)=>{const t=e/Jo*Math.PI*2-Math.PI/2;return{x:et.x+Math.cos(t)*et.rx,y:et.y+Math.sin(t)*et.ry}}),Ic=n=>Math.min(Jo,4+n*2);function mb({teams:n,layout:e,fresh:t,qr:i,qrLit:s,litN:r,wait:o,rootRef:c,children:l}){const d=wp(),{slots:u,ropes:p,sc:f,nameW:m}=e,g=[-1,1].flatMap(h=>p.flatMap((w,S)=>Array.from({length:9},(b,A)=>{const M=h<0?br:wr,E=M+h*(40+A*76);return{x:E,y:Zo(p,h,S,E)+4,o:S*9+A+(h<0?0:1)}}))).sort((h,w)=>h.o-w.o),v=Array.from({length:9},(h,w)=>{const S=w/8;return{x:960+(w%2?14:-14)*(1-S*.4),y:1040-S*190,w:120-S*70,h:24-S*12}}),x=r;return a.jsxs("div",{className:"lb3 lb3-b s1",ref:c,children:[!d&&a.jsx(Sp,{rects:[],hazeK:0}),a.jsx("div",{className:"b-grade"}),a.jsxs("svg",{className:"lb3-bg b-bg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsxs("defs",{children:[a.jsxs("radialGradient",{id:"bMoonG",children:[a.jsx("stop",{offset:"0",stopColor:"#fff7dc",stopOpacity:".95"}),a.jsx("stop",{offset:".3",stopColor:"#ffe6a8",stopOpacity:".5"}),a.jsx("stop",{offset:"1",stopColor:"#ffe6a8",stopOpacity:"0"})]}),a.jsxs("radialGradient",{id:"bMoon",cx:"40%",cy:"38%",r:"70%",children:[a.jsx("stop",{offset:"0",stopColor:"#fffdf2"}),a.jsx("stop",{offset:".6",stopColor:"#f3e2ae"}),a.jsx("stop",{offset:"1",stopColor:"#c9b27a"})]}),a.jsxs("linearGradient",{id:"bWood",x1:"0",y1:"0",x2:"1",y2:"0",children:[a.jsx("stop",{offset:"0",stopColor:"#1a0f08"}),a.jsx("stop",{offset:".35",stopColor:"#6b4526"}),a.jsx("stop",{offset:".6",stopColor:"#4a2e18"}),a.jsx("stop",{offset:"1",stopColor:"#140b06"})]}),a.jsxs("linearGradient",{id:"bText",x1:"0",y1:"0",x2:"0",y2:"1",children:[a.jsx("stop",{offset:"0",stopColor:"#fffbe6"}),a.jsx("stop",{offset:".5",stopColor:"#ffe29a"}),a.jsx("stop",{offset:"1",stopColor:"#f0b350"})]}),a.jsxs("radialGradient",{id:"bPool",children:[a.jsx("stop",{offset:"0",stopColor:"#ffd98a",stopOpacity:".5"}),a.jsx("stop",{offset:"1",stopColor:"#ffd98a",stopOpacity:"0"})]}),a.jsxs("radialGradient",{id:"bGoldG",children:[a.jsx("stop",{offset:"0",stopColor:"#ffd68a",stopOpacity:".3"}),a.jsx("stop",{offset:"1",stopColor:"#ffd68a",stopOpacity:"0"})]}),a.jsx("filter",{id:"bBlur2",children:a.jsx("feGaussianBlur",{stdDeviation:"5"})}),a.jsxs("filter",{id:"bNoise",x:"0",y:"0",width:"100%",height:"100%",children:[a.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.02 0.3",numOctaves:"3",seed:"3"}),a.jsx("feColorMatrix",{type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.4 -1"})]})]}),a.jsx("circle",{cx:et.x,cy:et.y,r:"430",fill:"url(#bMoonG)",opacity:".5"}),a.jsx("g",{transform:`translate(${et.x} ${et.y})`,children:a.jsxs("g",{className:"b-moon",children:[a.jsx("circle",{r:"210",fill:"url(#bMoon)"}),a.jsx("circle",{cx:"-70",cy:"-50",r:"34",fill:"#cdb67f",opacity:".5"}),a.jsx("circle",{cx:"50",cy:"40",r:"52",fill:"#cdb67f",opacity:".38"}),a.jsx("circle",{cx:"-20",cy:"96",r:"22",fill:"#cdb67f",opacity:".45"}),a.jsx("circle",{cx:"94",cy:"-84",r:"20",fill:"#cdb67f",opacity:".4"})]})}),v.map((h,w)=>a.jsxs("g",{className:"b-stones",children:[a.jsx("ellipse",{cx:h.x,cy:h.y,rx:h.w,ry:h.h,fill:"#17352c",stroke:"#0a1d17",strokeWidth:"2"}),a.jsx("ellipse",{className:"b-stone",cx:h.x,cy:h.y,rx:h.w*.9,ry:h.h*.8,fill:"url(#bPool)",opacity:w<2+Math.min(1,n.length/12)*7?.9:.18})]},w)),a.jsxs("g",{className:"b-ringg",children:[[br,wr].map((h,w)=>a.jsxs("g",{children:[a.jsx("rect",{x:h-32,y:"250",width:"64",height:"590",rx:"14",fill:"url(#bWood)"}),[0,1,2,3,4,5,6].map(S=>a.jsx("path",{d:`M ${h-32} ${300+S*80} h 64`,stroke:"#0a0502",strokeWidth:"3",opacity:".6"},S)),a.jsx("rect",{x:h-32,y:"250",width:"64",height:"590",rx:"14",filter:"url(#bNoise)",opacity:".5"}),a.jsx("rect",{x:h-42,y:"236",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"}),a.jsx("rect",{x:h-42,y:"826",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"})]},w)),a.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx,ry:et.ry,fill:"none",stroke:"#0e0804",strokeWidth:"38"}),a.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx,ry:et.ry,fill:"none",stroke:"url(#bWood)",strokeWidth:"30"}),[0,1,2].map(h=>a.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx+(h-1)*7,ry:et.ry+(h-1)*7,fill:"none",stroke:h===1?"#9b6a3a":"#2f1c0e",strokeWidth:"3",strokeDasharray:h===1?"70 22":"40 40",opacity:".8"},h)),Nd.filter((h,w)=>w%2===0).map((h,w)=>a.jsxs("g",{transform:`translate(${h.x} ${h.y}) rotate(${w*47%360})`,children:[a.jsx("ellipse",{cx:"14",cy:"-6",rx:"15",ry:"6",fill:"#2f7a4a",stroke:"#144a2a",strokeWidth:"1.2"}),a.jsx("ellipse",{cx:"-12",cy:"7",rx:"12",ry:"5",fill:"#3f9a5c",stroke:"#144a2a",strokeWidth:"1.2"})]},`l${w}`)),Nd.map((h,w)=>a.jsx("g",{transform:`translate(${h.x} ${h.y})`,children:a.jsx("circle",{className:`b-rb${w<x?" on":""}`,r:"8",fill:"#ffe2a0",opacity:w<x?1:.28,style:{filter:"drop-shadow(0 0 7px #ffc766)"}})},w))]}),a.jsx("g",{className:"b-ropes",fill:"none",stroke:"#c9a566",strokeWidth:"2.4",opacity:".85",children:[-1,1].flatMap(h=>p.map((w,S)=>{const b=h<0?br:wr,A=h<0?-30:1950,M=Array.from({length:21},(E,y)=>{const T=b+(A-b)*(y/20);return`${T.toFixed(0)} ${Zo(p,h,S,T).toFixed(0)}`});return a.jsx("path",{d:`M ${M.join(" L ")}`},`${h}${S}`)}))}),g.map((h,w)=>a.jsx("circle",{className:"b-bulb",cx:h.x,cy:h.y,r:"4.5",fill:"#ffe2a0",opacity:w<10+n.length*4?.9:.25,style:{filter:"drop-shadow(0 0 6px #ffc766)"}},w)),u.map((h,w)=>a.jsx("ellipse",{cx:h.x,cy:h.ay+80,rx:"140",ry:"120",fill:"url(#bPool)",opacity:".35"},`p${n[w].id}`)),a.jsx("g",{className:"b-gold",opacity:"0",children:a.jsx("ellipse",{cx:"960",cy:et.y,rx:"980",ry:"500",fill:"url(#bGoldG)"})}),u.map((h,w)=>a.jsx("path",{className:"b-spark","data-id":n[w].id,d:hb(h.x,h.ay),pathLength:1,fill:"none",stroke:"#fff6cf",strokeWidth:"7",strokeLinecap:"round",strokeDasharray:"0.07 1.2",opacity:"0",style:{filter:"drop-shadow(0 0 10px #ffd37a)"}},`k${n[w].id}`)),a.jsxs("g",{className:"b-logo",children:[a.jsx("path",{className:"b-swag",d:"M 380 66 C 640 140 1280 140 1540 66",fill:"none",stroke:"#c9a566",strokeWidth:"3"}),Array.from({length:15},(h,w)=>{const S=w/14,b=380+S*1160,A=66+Math.sin(S*Math.PI)*54+4;return a.jsx("circle",{className:"b-swag",cx:b,cy:A+2,r:"5",fill:"#ffe2a0",style:{filter:"drop-shadow(0 0 6px #ffc766)"}},w)}),pb.map(h=>a.jsxs("g",{children:[a.jsx("line",{className:"b-cordL",x1:h.x,y1:fb(h.x)+2,x2:h.x,y2:"112",stroke:"#c9a566",strokeWidth:"2"}),a.jsx("text",{className:"b-letter-glow",x:h.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"#ffd98a",filter:"url(#bBlur2)",opacity:".85",children:h.c}),a.jsx("text",{className:"b-letter",x:h.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"url(#bText)",stroke:"#8a5a22",strokeWidth:"3",children:h.c})]},h.i))]})]}),i&&a.jsxs("div",{className:"b-stand",style:{left:64,top:806,"--lit":s?1:.3},children:[a.jsxs("svg",{viewBox:"0 0 270 270","aria-hidden":!0,children:[a.jsx("ellipse",{className:"b-aura",cx:"135",cy:"125",rx:"200",ry:"170",fill:"url(#bPool)",opacity:s?1:0}),a.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"#2a1a0e",stroke:"#d9b36a",strokeWidth:"4"}),a.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"none",stroke:"#ffe2a0",strokeWidth:"2",opacity:"var(--lit)",style:{filter:"drop-shadow(0 0 8px #ffc766)"}}),[34,80,135,190,236].map((h,w)=>a.jsx("circle",{cx:h,cy:w%2?16:20,r:"4.5",fill:"#ffe2a0",opacity:".75",style:{filter:"drop-shadow(0 0 5px #ffc766)"}},w))]}),a.jsx("div",{className:"b-qrbox",children:i}),a.jsx("div",{className:"b-qrcap",children:"Сканируй, чтобы играть"})]}),u.map((h,w)=>{const S=n[w];return a.jsxs("div",{className:`b-team side${h.side<0?"L":"R"}${t.has(S.id)?" fresh":""}`,"data-id":S.id,style:{left:h.x,top:h.ay,"--tc":Hi(S.hue),"--sc":f,"--nm":`${S.name.length>26?Math.round(e.fs*.84):e.fs}px`,"--nw":`${m}px`},children:[a.jsx("div",{className:"b-scale",children:a.jsx(Ch,{hue:S.hue,id:S.id})}),a.jsx("div",{className:"nm",children:a.jsx("span",{children:S.name})})]},S.id)}),o&&a.jsx("div",{className:"b-wait",children:"ждём команды…"}),l]})}const oi=3.4,Fr=.11,Ur=.8,Pd=.9;function xb(n){const e=n.reduce((r,o)=>r+o.length,0);let t=2166136261;for(const r of n.flat())for(let o=0;o<r.length;o++)t^=r.charCodeAt(o),t=Math.imul(t,16777619);const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=Array.from({length:e},(r,o)=>o);for(let r=e-1;r>0;r--){const o=Math.floor(i()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}function Dc(n){const e=n.flatMap((t,i)=>t.map((s,r)=>({name:s,gi:i,j:r})));return{people:e,order:xb(n),N:e.length,groups:n}}function Nh(n,e){const t=Math.max(1,...e.map(s=>s.length)),i=Math.min(n,4);return s=>{const r=1100+(s%i-(i-1)/2)*410;if(n<=4)return{cx:r,names:650,sigil:330,size:190,pitch:Math.max(28,Math.min(52,380/t))};const o=t<=4;return s<4?{cx:r,names:o?420:300,sigil:o?210:130,size:o?140:110,pitch:Math.max(26,Math.min(44,(o?140:250)/t))}:{cx:r,names:o?780:740,sigil:o?570:575,size:o?140:110,pitch:Math.max(26,Math.min(44,280/t))}}}const gb=(n,e,t)=>{const i=n*Math.PI*2+e*Math.PI*6;return{x:1030+Math.cos(i)*(t>4?760:700),y:540+Math.sin(i)*230-Math.sin(e*Math.PI)*30}};function _b(n,e,t,i){D.useEffect(()=>{if(!t||!t.length||!i)return;const{people:s,order:r,N:o}=Dc(t),c=t.length,l=Nh(c,t),d=s.map(p=>{const f=l(p.gi);return{x:f.cx,y:f.names+p.j*f.pitch}}),u=()=>{const p=n()+(i==="done"||i==="back"?20:0),f=o*Fr+Ur,m=Math.max(0,Math.min(1,(p-Pd)/(oi+f-Pd))),g=i==="intro"?0:Math.max(0,Math.min(1,(p-oi)/f));e.current.forEach((v,x)=>{if(!v)return;const h=Math.max(0,Math.min(1,(g*f-r[x]*Fr)/Ur)),w=h*h*(3-2*h),S=gb(r[x]/o,m,c),b=d[x];v.style.transform=`translate(${S.x+(b.x-S.x)*w-b.x}px, ${S.y+(b.y-S.y)*w-b.y}px) scale(${.82+.18*w})`,v.style.opacity=String(i==="back"?0:Math.min(1,m*14)),v.classList.toggle("landed",w>.98)})};return tt.ticker.add(u),u(),()=>tt.ticker.remove(u)},[t,i])}function vb({groups:n,pills:e}){const{people:t}=Dc(n),i=n.length,s=Nh(i,n),r=t.length;return a.jsxs("div",{className:`rz3 rz-B${i>4?" k8":""}`,children:[a.jsxs("div",{className:"rz-head",children:[a.jsx("b",{children:"Составы команд"}),a.jsxs("span",{children:[i," · ",r," чел."]})]}),n.map((o,c)=>{const l=s(c),d=Rn(Tr(c));return a.jsxs("div",{className:"rz-grp","data-g":c,style:{left:l.cx-190,top:l.sigil,width:380},children:[a.jsx("div",{className:"rz-sg b-sg",style:{height:l.size},children:a.jsx(Ch,{hue:d,id:`sg${c}`})}),a.jsxs("div",{className:"rz-gn",style:{color:Hi(d)},children:["Команда ",c+1]})]},c)}),t.map((o,c)=>{const l=s(o.gi);return a.jsx("span",{ref:d=>{d&&(e.current[c]=d)},className:"rz-n",style:{left:l.cx-115,top:l.names+o.j*l.pitch-20,opacity:0,"--tc":Hi(Rn(Tr(o.gi)))},children:o.name},c)})]})}function Mb(n,e,t,i,s,r){const{groups:o,order:c,people:l,N:d}=Dc(t);if(i==="back"){n.fromTo(e(s),{opacity:0},{opacity:1,duration:1.2,stagger:.05},.5).fromTo(e(".rz-veil"),{opacity:1},{opacity:0,duration:1.2,ease:"power2.inOut"},.3).fromTo(e(".rz-head, .rz-grp"),{opacity:1},{opacity:0,duration:.8,stagger:.04},.2);return}if(i==="done"){n.set(e(s),{opacity:0},0).set(e(".rz-veil, .rz-head, .rz-grp"),{opacity:1},0).fromTo(e(".rz-grp .rz-gn"),{opacity:.35,scale:.92},{opacity:1,scale:1,duration:.7,stagger:.12,ease:"back.out(2)"},.3).fromTo(e(".rz-grp .rz-sg"),{filter:"brightness(1.9)"},{filter:"brightness(1)",duration:1.2,stagger:.12},.3).to({},{duration:2.4},0);return}if(n.to(e(s),{opacity:0,duration:.8},.1).fromTo(e(".rz-veil"),{opacity:0},{opacity:1,duration:.8},.1).fromTo(e(".rz-head"),{opacity:0,y:14},{opacity:1,y:0,duration:.6},.5),i==="intro"){n.to({},{duration:4.6},0);return}n.fromTo(e(".rz-grp"),{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.1},oi-1),o.forEach((u,p)=>{const f=Math.max(...u.map((m,g)=>c[l.findIndex(v=>v.gi===p&&v.j===g)]))*Fr+Ur;n.fromTo(e(`.rz-grp[data-g="${p}"] .rz-sg`),{filter:"brightness(1)"},{filter:"brightness(1.9)",duration:.4,yoyo:!0,repeat:1},oi+f),r==null||r(oi+f,p),n.fromTo(e(`.rz-grp[data-g="${p}"] .rz-gn`),{scale:.9},{scale:1,duration:.5,ease:"back.out(2)"},oi+f)}),n.to({},{duration:oi+d*Fr+Ur+.8},.1)}const Fc=n=>`.b-team[data-id="${CSS.escape(n)}"]`;function yb(n,e,t,i=0){n.fromTo(e(".b-bg"),{opacity:0},{opacity:1,duration:1},i).fromTo(e(".b-moon"),{opacity:0,scale:.7},{opacity:1,scale:1,duration:1.4,ease:"power2.out",transformOrigin:"0px 0px"},i+.2).fromTo(e(".b-ringg"),{opacity:0},{opacity:1,duration:1},i+.5).fromTo(e(".b-rb"),{opacity:0,scale:0},{opacity:s=>{var r;return(r=e(".b-rb")[s])!=null&&r.classList.contains("on")?1:.28},scale:1,duration:.4,stagger:{each:.045,from:"start"},ease:"back.out(3)",transformOrigin:"0px 0px"},i+.8).fromTo(e(".b-swag, .b-cordL"),{opacity:0},{opacity:1,duration:.8},i+1).fromTo(e(".b-letter"),{opacity:0,y:-50},{opacity:1,y:0,duration:.7,stagger:.07,ease:"back.out(1.6)"},i+1.2).fromTo(e(".b-letter-glow"),{opacity:.2},{opacity:1,duration:1,stagger:.05},i+1.9).fromTo(e(".b-stand"),{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power2.out"},i+.9),t.wait&&n.fromTo(e(".b-wait"),{opacity:0,y:10},{opacity:1,y:0,duration:.8},i+2.2),t.settled&&n.fromTo(e(".b-team:not(.fresh)"),{opacity:0},{opacity:1,duration:1.2,stagger:.06},i+.9)}function bb(n,e,t,i,s){const r=Fc(t),o=Ic(i);n.set(e(r),{visibility:"visible"},s).fromTo(e(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},s).fromTo(e(".b-rb"),{scale:1},{scale:1.9,duration:.25,yoyo:!0,repeat:1,stagger:.012,transformOrigin:"0px 0px"},s).fromTo(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{strokeDashoffset:.08,opacity:1},{strokeDashoffset:-1,duration:.85,ease:"power1.inOut"},s+.15).to(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{opacity:0,duration:.2},s+.85).fromTo(e(`${r} .cordg`),{scaleY:0},{scaleY:1,duration:.45,ease:"power2.out",transformOrigin:"0px 0px"},s+.9).fromTo(e(`${r} .lbody`),{scale:.18,opacity:0,y:-10},{scale:1,opacity:1,y:0,duration:.8,ease:"back.out(1.7)",transformOrigin:"0px 0px"},s+1.2).fromTo(e(`${r} .ribs`),{scaleX:.2},{scaleX:1,duration:.7,ease:"power2.out",transformOrigin:"0px 0px"},s+1.3).fromTo(e(`${r} .glow`),{opacity:0},{opacity:1,duration:.9},s+1.4).fromTo(e(`${r} .b-lan`),{rotation:-5},{rotation:0,duration:1.6,ease:"elastic.out(1,0.35)",transformOrigin:"50% 0%"},s+1.7).fromTo(e(`${r} .nm`),{clipPath:"inset(0 100% 0 0)",opacity:0},{clipPath:"inset(0 0% 0 0)",opacity:1,duration:.8,ease:"power1.inOut"},s+1.8).to(e(".b-rb"),{opacity:c=>c<o?1:.28,duration:.5},s+.3)}function Wa(n,e,t,i){const s=Fc(t);n.to(e(`${s} .glow`),{opacity:.08,duration:1},i).to(e(`${s} .lbody`),{filter:"saturate(.2) brightness(.45)",y:10,duration:1.2},i).to(e(`${s} .nm`),{opacity:.38,duration:1},i)}function wb(n,e,t,i){const s=Fc(t);n.to(e(`${s} .glow`),{opacity:1,duration:.8},i).to(e(`${s} .lbody`),{filter:"none",y:0,duration:.9},i).to(e(`${s} .nm`),{opacity:1,duration:.8},i)}function $a(n,e,t){n.fromTo(e(".b-stand"),{"--lit":.3},{"--lit":1,duration:1.1},t).fromTo(e(".b-aura"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:1.2,transformOrigin:"50% 50%"},t)}function Sb(n,e,t){n.to(e(".b-stand"),{"--lit":.3,duration:.8},t).to(e(".b-aura"),{opacity:0,duration:.8},t)}function Eb(n,e,t,i){n.to(e(".b-rb"),{opacity:s=>s<Ic(t)?1:.28,duration:.6},i)}function Tb(n,e,t,i=0){n.to(e(".b-team .nm"),{opacity:0,duration:.7},i+1).to(e(".b-team"),{x:s=>{var r;return(et.x-(((r=t[s])==null?void 0:r.x)??et.x))*.9},y:s=>{var r;return(et.y-(((r=t[s])==null?void 0:r.y)??et.y))*.9},scale:.15,opacity:0,duration:1.5,stagger:.06,ease:"power2.in",transformOrigin:"0px 0px"},i+1.1).to(e(".b-stand, .b-wait"),{opacity:0,y:40,duration:.9},i+1.6).to(e(".b-bulb, .b-ropes, .b-stones"),{opacity:0,duration:1},i+2.2).to(e(".b-logo"),{opacity:0,y:-80,duration:1,ease:"power2.in"},i+2.4).to(e(".b-rb"),{opacity:0,duration:.8,stagger:.02},i+2.5).to(e(".b-moon"),{scale:1.5,y:-130,opacity:0,duration:1.8,ease:"power2.in",transformOrigin:"0px 0px"},i+3).to(e(".b-ringg"),{y:100,opacity:0,duration:1.6,ease:"power2.in"},i+3.4).to(e(".b-grade"),{opacity:0,duration:1.4},i+3.6)}function Ab({value:n,ink:e="#0d1a15"}){return a.jsx("div",{className:"fo-qr",children:a.jsx(Ss,{value:n,quiet:!0,ink:e,title:"QR для подключения"})})}const Rb=".b-team, .b-wait";function Cb({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:r,onGroupsClose:o,leaving:c,onLeft:l}){const d=D.useRef(null),u=D.useMemo(()=>n.map(P=>({id:P.id,name:P.name,hue:Rn(P.color),alive:P.alive})),[n]),p=D.useMemo(()=>ub(u.length),[u.length]),f=D.useMemo(()=>tt.utils.selector(d),[]),m=D.useRef(new Set(u.map(P=>P.id))),[,g]=D.useState(0),v=new Set(u.filter(P=>!m.current.has(P.id)).map(P=>P.id)),x=D.useRef(new Map(u.map(P=>[P.id,P.alive]))),h=D.useRef(new Set),w=D.useRef(Ic(u.length)),S=i.map(P=>P.join(",")).join("|"),b=i.length>0&&s,[A,M]=D.useState(i.length?s?"done":"back":void 0),E=D.useRef(null),y=D.useRef([]);_b(()=>{var P;return((P=E.current)==null?void 0:P.time())??0},y,i.length?i:null,A),D.useLayoutEffect(()=>{const P=tt.timeline();return yb(P,f,{settled:!i.length,wait:u.length===0&&!i.length}),u.filter(U=>!U.alive).forEach(U=>{const B=tt.timeline();Wa(B,f,U.id,0),B.progress(1)}),()=>{P.kill()}},[]),D.useLayoutEffect(()=>{const P=u.filter(B=>!m.current.has(B.id)&&!h.current.has(B.id));P.forEach((B,z)=>{h.current.add(B.id);const Y=tt.timeline({onComplete:()=>{m.current.add(B.id),h.current.delete(B.id),g(W=>W+1)}});bb(Y,f,B.id,u.length,z*.35),B.alive||Wa(Y,f,B.id,2.6+z*.35)}),u.forEach(B=>{const z=x.current.get(B.id);if(z!==void 0&&z!==B.alive&&m.current.has(B.id)){const Y=tt.timeline();B.alive?wb(Y,f,B.id,0):Wa(Y,f,B.id,0)}x.current.set(B.id,B.alive)}),!P.length&&u.length!==m.current.size&&Eb(tt.timeline(),f,u.length,0);const U=new Set(u.map(B=>B.id));m.current.forEach(B=>{U.has(B)||m.current.delete(B)})},[u.map(P=>`${P.id}:${P.alive}`).join("|")]);const T=D.useRef(b),C=D.useRef(S),I=D.useRef(!0);return D.useLayoutEffect(()=>{if(!i.length){M(void 0),T.current=!1,C.current=S,I.current=!1;return}const P=C.current!==S,U=T.current;C.current=S,T.current=b;const B=z=>{var ne;(ne=E.current)==null||ne.kill();const Y=tt.timeline();Mb(Y,f,i,z,Rb,Z=>{Y.fromTo(f(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},Z)}),E.current=Y,M(z);const W=tt.timeline();z==="back"?$a(W,f,.2):$a(W,f,0)};if(I.current){I.current=!1,B(b?"done":"back");return}b&&(P||!U)?B(P?"run":"done"):!b&&U&&B("back")},[S,b]),D.useEffect(()=>{i.length?$a(tt.timeline(),f,0):Sb(tt.timeline(),f,0)},[i.length]),D.useEffect(()=>{if(!b)return;const P=U=>{U.key==="Escape"&&o()};return addEventListener("keydown",P),()=>removeEventListener("keydown",P)},[b,o]),D.useLayoutEffect(()=>{if(!c)return;const P=p.slots.map((B,z)=>({id:u[z].id,x:B.x,y:B.ay})),U=tt.timeline({onComplete:()=>l==null?void 0:l()});return Tb(U,f,P,0),()=>{U.kill()}},[c]),a.jsxs(mb,{teams:u,layout:p,fresh:v,qr:t?null:a.jsx(Ab,{value:e}),qrLit:i.length>0,litN:w.current,wait:u.length===0&&!t&&!i.length,rootRef:d,children:[i.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"rz-veil",onClick:b?o:void 0,style:{pointerEvents:b?"auto":"none"}}),a.jsx(vb,{groups:i,pills:y})]}),i.length>0&&!b&&a.jsx("button",{type:"button",className:"lb3-grp-btn",onClick:r,children:"СОСТАВЫ КОМАНД"})]})}function Nb({teams:n,paper:e}){const t=xp(n.length);if(t.mode==="invite")return a.jsxs("div",{className:"bk-teams is-invite",children:[a.jsx("div",{className:"bk-teams-head",children:a.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"})}),a.jsx("p",{className:"bk-invite-big",children:"Ждём первую команду"}),a.jsx("p",{className:"bk-invite-sub",children:e?"Ведущий впишет названия — они появятся на этой странице":"Отсканируйте код слева — название вашей команды появится здесь"})]});const i=n.length,s=i<=4?1:i<=16?2:3,r=Math.ceil(i/s),o=600,c=8,l=Math.max(52,Math.min(s===1?150:120,Math.floor((o-c*(r-1))/r))),d=i>s*8?n.slice(0,s*8-1):n,u=i-d.length;return a.jsxs("div",{className:`bk-teams is-${t.mode} bk-tcards`,style:{"--cols":s,"--per":r,"--ch":l},children:[a.jsxs("div",{className:"bk-teams-head",children:[a.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"}),a.jsx("b",{children:n.length})]}),a.jsxs("ol",{className:"bk-teams-grid bk-tc-grid",style:{gridTemplateColumns:`repeat(${s}, minmax(0, 1fr))`,gridAutoFlow:"row",gridTemplateRows:"none",gap:`${c}px 14px`,alignContent:"start"},children:[d.map(p=>a.jsx("li",{className:"bk-tc-item",children:a.jsx(Br,{scene:!0,name:p.name,ch:l,color:p.color,icon:p.icon,away:!p.alive})},p.id)),u>0&&a.jsxs("li",{className:"bk-tc-item bk-tc-more",children:["+",u," ещё"]})]})]})}function Pb(){return a.jsx("div",{className:"bk-ribbon","aria-hidden":"true"})}function Lb({paper:n}){return n?a.jsxs("div",{className:`bk-invite${n?" is-paper":""}`,children:[a.jsx("p",{className:"bk-invite-title",children:"Добро пожаловать!"}),a.jsx("p",{className:"bk-invite-text",children:"Бланки — на столах. Впишите название команды и передайте ведущему."})]}):null}function Ib({lit:n,children:e}){return a.jsxs("div",{className:`bk-qr${n?" is-lit":""}`,children:[a.jsx("div",{className:"bk-qr-card"}),a.jsx("div",{className:"bk-qr-tile",children:e})]})}function Db({theme:n,teams:e,playerUrl:t,showQr:i,lit:s}){return n==="ny_book"?a.jsxs(a.Fragment,{children:[a.jsxs(Fs,{where:sl,children:[a.jsx(Pb,{}),a.jsx(Nb,{teams:e,paper:!i}),a.jsx(Lb,{paper:!i})]}),i&&a.jsx(Fs,{where:rl,children:a.jsx(Ib,{lit:s,children:a.jsx(Ss,{value:t,quiet:!0,ink:"#2a1a12",title:"QR для подключения",className:"ny-qr-svg"})})})]}):a.jsxs(a.Fragment,{children:[e.length>0&&a.jsx(Fs,{where:sl,children:a.jsx(gp,{teams:e})}),i&&a.jsx(Fs,{where:rl,children:a.jsx(_p,{lit:s,children:a.jsx(Ss,{value:t,quiet:!0,ink:"#0b1735",title:"QR для подключения",className:"ny-qr-svg"})})})]})}function Fb(n){const e=Math.max(1,Math.floor(n));return e===1?{cols:1,ch:120,fs:32,cell:560}:e===2?{cols:2,ch:110,fs:30,cell:430}:e===3?{cols:3,ch:96,fs:26,cell:296}:e===4?{cols:2,ch:92,fs:26,cell:430}:e<=6?{cols:3,ch:84,fs:25,cell:0}:e<=8?{cols:4,ch:76,fs:22,cell:0}:e===9?{cols:3,ch:66,fs:21,cell:0}:e<=12?{cols:4,ch:62,fs:20,cell:0}:e<=18?{cols:6,ch:50,fs:19,cell:0,tight:!0}:{cols:6,ch:44,fs:17,cell:0,tight:!0}}function Ub(n){const e=n%10,t=n%100;return e===1&&t!==11?"команда":e>=2&&e<=4&&(t<12||t>14)?"команды":"команд"}function Ob({groups:n,onClose:e}){const t=n.reduce((r,o)=>r+o.length,0),i=Fb(n.length),s=D.useRef(null);return D.useEffect(()=>{const r=s.current,o=r==null?void 0:r.firstElementChild;if(!r||!o)return;const c=Math.max(.5,11/i.fs),l=()=>{let u=1;for(o.style.setProperty("--gm-k","1");r.scrollHeight>r.clientHeight+2&&u>c+.001;)u=Math.max(c,u-.04),o.style.setProperty("--gm-k",u.toFixed(2));r.dataset.over=r.scrollHeight>r.clientHeight+2?"1":"0"};l();const d=typeof ResizeObserver<"u"?new ResizeObserver(l):null;return d==null||d.observe(r),window.addEventListener("resize",l),()=>{d==null||d.disconnect(),window.removeEventListener("resize",l)}},[n,i.fs]),a.jsxs(Nf,{theme:"ny_book",kind:"grp",load:"l",onClose:e,children:[a.jsxs("div",{className:"bk-gm-head",children:[a.jsxs("div",{className:"bk-gm-titles",children:[a.jsx("h2",{className:"bk-gm-title",children:"СОСТАВЫ КОМАНД"}),a.jsxs("span",{className:"bk-gm-sum",children:[n.length," ",Ub(n.length)," · ",t," чел."]})]}),a.jsx("button",{className:"bk-gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),a.jsx("div",{className:"bk-gm-scroll",ref:s,children:a.jsx("div",{className:"bk-gm-grid","data-count":n.length,style:{"--gm-cols":i.cols,"--gm-fs":i.fs,"--gm-cw":i.cell?`calc(${i.cell} * var(--u))`:"1fr",...i.tight?{"--gm-gy":8,"--gm-in":4,"--gm-pb":6}:{}},children:n.map((r,o)=>a.jsxs("div",{className:"bk-gm-team",children:[a.jsx(Br,{name:`Команда ${o+1}`,ch:i.ch,color:Tr(o)}),r.length?a.jsx("p",{className:"bk-gm-players",children:r.map((c,l)=>a.jsx("span",{className:"bk-gm-p",children:Pf(c,!0)},l))}):a.jsx("p",{className:"bk-gm-players is-empty",children:"состав пока пуст"})]},o))})})]})}function Ld({lines:n,size:e="lg"}){const t=D.useMemo(()=>n.map(l=>Lf(l)),[n]),[i,s]=e==="lg"?[30,132]:[30,64],[r,o]=D.useState(0);D.useEffect(()=>{const l=[window.setTimeout(()=>o(1),400),window.setTimeout(()=>o(2),1600)];return()=>l.forEach(clearTimeout)},[]);const c=rn([t.join("|"),e,r],{range:()=>{const l=Jd({w:window.innerWidth,h:window.innerHeight});return{min:i*l,max:s*l}}});return a.jsxs("div",{className:`bk-rt bk-rt-${e}`,children:[a.jsx("div",{className:"bk-rt-box",children:a.jsx("div",{ref:c,className:"bk-rt-h",role:"heading","aria-level":1,lang:"ru",children:t.map((l,d)=>a.jsxs("span",{className:"bk-rt-line",children:[l,a.jsx("br",{})]},d))})}),a.jsxs("div",{className:"bk-rt-rule","aria-hidden":"true",children:[a.jsx("i",{}),a.jsx("b",{children:"❖"}),a.jsx("i",{})]})]})}const Ph="qp-fx-enabled",Bb=4e3,kb={classic:520,potter:700};function jb(){try{const n=localStorage.getItem(Ph);return n===null?!0:n==="1"}catch{return!0}}function zb(n){try{localStorage.setItem(Ph,n?"1":"0")}catch{}}function Gb(){return typeof location<"u"&&location.href.includes("nofx=1")}function Hb({theme:n,trigger:e,hud:t}){const[i,s]=D.useState(jb),r=D.useRef(null),o=D.useRef(0),[c,l]=D.useState(null);D.useEffect(()=>(document.documentElement.classList.toggle("fx-force-motion",i),()=>{document.documentElement.classList.remove("fx-force-motion")}),[i]),D.useEffect(()=>{const u=r.current===null;if(r.current=e,u||!i||n==="new_year"||Gb())return;const p=Date.now();p-o.current<Bb||(o.current=p,l(p))},[e]),D.useEffect(()=>{if(c===null)return;const u=(kb[n]??300)+50,p=setTimeout(()=>l(null),u);return()=>clearTimeout(p)},[c,n]);const d=n==="classic"||n==="potter";return a.jsxs(a.Fragment,{children:[d&&a.jsx("button",{type:"button",className:"fx-toggle","aria-pressed":i,title:i?"Эффекты перехода включены — выключить":"Эффекты перехода выключены — включить",onClick:()=>s(u=>{const p=!u;return zb(p),p}),children:"✨"}),c!==null&&n==="classic"&&a.jsx(Wb,{},c),c!==null&&n==="potter"&&a.jsx($b,{},c),n==="classic"&&t&&a.jsx(Vb,{label:t},t)]})}function Vb({label:n}){const[e,t]=D.useState(()=>90+Math.floor(Math.random()*10));return D.useEffect(()=>{const i=setInterval(()=>t(90+Math.floor(Math.random()*10)),1400);return()=>clearInterval(i)},[]),a.jsxs("div",{className:"fx-hud","aria-hidden":"true",children:["SYS://",n," · SIG ",e,"%"]})}function Wb(){return a.jsxs("div",{className:"fx-flash fx-cyber","aria-hidden":"true",children:[a.jsx("span",{className:"fx-beam"}),a.jsx("span",{className:"fx-rgb"})]})}function $b(){const n=Array.from({length:22},(e,t)=>t);return a.jsx("div",{className:"fx-flash fx-potter","aria-hidden":"true",children:n.map(e=>a.jsx("span",{className:"fx-mote",style:{"--a":`${Math.round(e/n.length*360)}deg`,"--d":`${40+e%5*16}px`,animationDelay:`${e%4*.015}s`}},e))})}function Lh({name:n,icon:e,color:t,hi:i=.56,lo:s=.26,className:r=""}){const{text:o,onFit:c}=If(n,()=>Df*Jd({w:window.innerWidth,h:window.innerHeight})),l=rn([o,i,s],{onFit:c,range:()=>{var u,p;const d=((p=(u=l.current)==null?void 0:u.parentElement)==null?void 0:p.clientHeight)??0;return{min:Math.max(9,d*s),max:Math.max(12,d*i)}}});return D.useLayoutEffect(()=>{const d=l.current,u=d==null?void 0:d.closest(".bkr-line");if(!d||!u)return;const p=()=>u.toggleAttribute("data-two",d.offsetHeight>parseFloat(getComputedStyle(d).lineHeight)*1.5);p();const f=new ResizeObserver(p);return f.observe(d),()=>f.disconnect()},[n]),a.jsxs("span",{className:`bkr-who${r?" "+r:""}`,children:[e&&a.jsx(Oi,{className:"bkr-mark",icon:e,color:t}),a.jsx("span",{className:"bkr-nmbox",children:a.jsx("span",{className:"bkr-nm",ref:l,children:o})})]})}function Xb({place:n,children:e}){return a.jsx("span",{className:`bkr-seal s${n}`,children:e})}function Ih({delta:n}){const e=Jm(n);return e?a.jsx("span",{className:`bkr-chip ${e.kind}`,children:e.text}):a.jsx("span",{className:"bkr-chip none","aria-hidden":"true"})}function qb({kicker:n,title:e}){return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"bkr-kicker",children:n}),a.jsx("h2",{className:"bkr-h1",children:e})]})}function Yb({rows:n,plan:e,revealedFrom:t,total:i,delta:s,label:r}){return n.length===0?null:a.jsxs("div",{className:"bkr-rest",style:{"--rows":e.perCol,"--cols":e.cols},children:[r&&a.jsx("div",{className:"bkr-rest-label",children:r}),a.jsx("div",{className:"bkr-listbox",children:a.jsx("div",{className:"bkr-list",children:n.map((o,c)=>a.jsx("div",{className:`bkr-row ${t(c)?"is-in":"is-veiled"}`,children:a.jsxs("div",{className:"bkr-line",children:[a.jsx("span",{className:"bkr-place",children:o.place}),a.jsx(Lh,{name:o.team.name,icon:o.team.icon,color:o.team.color,hi:.6,lo:.3}),a.jsx("span",{className:"bkr-score",children:mi(i(o))}),s&&a.jsx(Ih,{delta:s(o)})]})},o.team.id))})})]})}function Kb({rows:n,revealed:e,total:t,delta:i,actions:s}){const r=t0(n),o=n.length,c=d=>n.indexOf(d),l=d=>d>=o-e;return a.jsxs("div",{className:"host-screen bkr-screen bkr-interim","data-size":r.size,"data-teams":o,children:[a.jsx(qb,{kicker:"ПОЛОЖЕНИЕ КОМАНД",title:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),a.jsx("div",{className:"bkr-podium",children:r.podiumOrder.map(d=>a.jsxs("div",{className:`bkr-pod p${d.place} ${l(c(d))?"is-in":"is-veiled"}${c(d)===0?" is-lead":""}`,children:[a.jsx(pc,{place:Math.min(3,Math.max(1,d.place))}),a.jsx(Lh,{name:d.team.name,icon:d.team.icon,color:d.team.color,hi:.55,lo:.26,className:"bkr-pod-who"}),a.jsxs("span",{className:"bkr-pod-sum",children:[a.jsx(Xb,{place:d.place,children:mi(t(d))}),a.jsx(Ih,{delta:i(d)})]})]},d.team.id))}),a.jsx(Yb,{rows:r.rest,plan:r.list,revealedFrom:d=>l(d+3),total:t,delta:i,label:r.rest.length>0&&r.size!=="s"?"ОСТАЛЬНЫЕ КОМАНДЫ":void 0}),a.jsx(St,{children:s})]})}function Zb({pack:n,gameState:e}){var S;const t=Dn(e.game_id),i=Zi(e.game_id),s=D.useMemo(()=>Yp(n,t,i),[n,t,i]),{totals:r,roundScores:o,scored:c,rows:l}=s,[d,u]=D.useState(0);D.useEffect(()=>{if(u(0),!l.length)return;let b=0;const A=setInterval(()=>{u(++b),b>=l.length&&clearInterval(A)},2200);return()=>clearInterval(A)},[l.length]);const p=D.useRef(null),f=rn([l.length,c.length],{shrinkBefore:p}),m=n.theme==="classic"||n.theme==="potter",g=Tt(n.theme),v=D.useMemo(()=>m||g?Kp(t,i,e.round_number,s):[],[m,g,t,i,e.round_number,s]),x=D.useRef(new Map),h=D.useRef(!1),w=D.useRef(null);if(D.useLayoutEffect(()=>()=>{var b;(b=w.current)==null||b.call(w),h.current=!1},[m]),D.useLayoutEffect(()=>{if(!m||!l.length||d<l.length||h.current||(h.current=!0,!(typeof document<"u"&&document.documentElement.classList.contains("fx-force-motion"))&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const A=new Map(v.map((I,P)=>[I,P])),M=[];if(l.forEach(({team:I},P)=>{const U=x.current.get(I.id);if(!U)return;const z=(A.get(I.id)??P)-P;if(z===0)return;const Y=U.getBoundingClientRect().height;U.style.transition="none",U.style.transform=`translateY(${z*Y}px)`,U.classList.add("sb-flip"),M.push(U)}),!M.length)return;M[0].offsetHeight;const E=()=>M.forEach(I=>{I.style.transition="",I.style.transform=""}),y=requestAnimationFrame(E),T=()=>{cancelAnimationFrame(y),E(),M.forEach(I=>I.classList.remove("sb-flip")),w.current=null},C=setTimeout(T,900);w.current=()=>{clearTimeout(C),T()}},[m,d,l,v]),n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(dc,{rows:l,scores:o,pack:n,round:e.round_number,revealed:d}),a.jsx(hi,{pack:n,gameState:e})]});if(g){const b=c.map(T=>T.i),A=Mm(b,e.round_number,l.map(T=>b.map(C=>(o.get(T.team.id)??[])[C]??0))),M=b.slice(0,A),E=b.some(T=>T<e.round_number),y={kind:"regular",title:"Табло",sub:`после раунда ${A} из ${c.length}`,flip:!1,cols:M.map(T=>Ft(n,T)),rows:uc(l,o,M,Wn,E?{order:v}:void 0)};return a.jsxs(a.Fragment,{children:[a.jsx(hc,{view:y,reveal:d,flipKey:E?String(e.round_number):null}),a.jsx(hi,{pack:n,gameState:e})]})}if(n.theme==="ny_book"){const b=!((S=n.rounds[e.round_number])!=null&&S.off_scoreboard);return a.jsx(Kb,{rows:l,revealed:d,total:A=>r.get(A.team.id)??0,delta:A=>b?(o.get(A.team.id)??[])[e.round_number]??0:null,actions:a.jsx(Cs,{pack:n,gameState:e})})}return a.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[a.jsx("div",{className:"mono-tag",children:"ПОЛОЖЕНИЕ КОМАНД"}),a.jsx("h2",{className:"sb-title",ref:p,children:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),a.jsx("div",{className:"sb-table-wrap",children:a.jsxs("table",{ref:f,className:`score-table${fc(l.length)}`,children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),c.map(({r:b},A)=>a.jsxs("th",{children:["Р",A+1]},b.id)),a.jsx("th",{children:"Σ"})]})}),a.jsx("tbody",{children:l.map(({team:b,place:A,shared:M,total:E},y)=>{const T=y>=l.length-d;return a.jsxs("tr",{ref:C=>{C?x.current.set(b.id,C):x.current.delete(b.id)},className:`sb-row${T?" is-in":" is-veiled"}${A===1?" leader":""}`,children:[a.jsxs("td",{children:[A<=3?a.jsx("span",{className:"sb-medal",children:a.jsx(eo,{theme:n.theme,place:A})}):A,M&&a.jsx("span",{className:"sb-eq",children:"="})]}),a.jsx("td",{style:{color:b.color,fontFamily:"var(--font-display)"},children:a.jsx("span",{className:"sb-name",children:b.name})}),c.map(({r:C,i:I})=>{var P;return a.jsx("td",{children:((P=o.get(b.id))==null?void 0:P[I])??0},C.id)}),a.jsx("td",{className:"total",children:E})]},b.id)})})]})}),a.jsx(hi,{pack:n,gameState:e})]})}function Xa({rules:n,delay:e,minScale:t=.5}){const i=rn([n.join("|")],{items:".rule-item",minScale:t});return a.jsxs("div",{className:"rules-frame","data-count":n.length,children:[a.jsx("div",{className:"rules-frame-label",children:"ПРАВИЛА"}),a.jsx("div",{className:"rules-fit",children:a.jsx("div",{className:"rules-body",ref:i,children:n.map((s,r)=>a.jsxs("div",{className:"rule-item",style:{animationDelay:`${e(r)}s`},children:[a.jsx("span",{className:"idx",children:String(r+1).padStart(2,"0")}),s]},r))})})]})}function Dh(n,e){const t=tp(500),[i]=D.useState(t),s=n?Date.parse(n):NaN,r=Number.isFinite(s)?s:i;return Qp(r+e*1e3-t)}function Jb({pack:n,round:e,gameState:t}){const i=Zp(e),s=Dh(t.timer_started_at,i);return n.theme==="theatre"?a.jsxs(a.Fragment,{children:[a.jsx(vu,{seconds:s,total:i}),a.jsx(hi,{pack:n,gameState:t})]}):Tt(n.theme)?a.jsxs(a.Fragment,{children:[a.jsx(Bi,{view:{state:"break",clock:Ar(s),sub:"Антракт · скоро продолжим"},step:"break"}),a.jsx(hi,{pack:n,gameState:t})]}):a.jsxs("div",{className:"host-screen grid-bg break-screen",children:[n.theme!=="potter"&&a.jsx("div",{className:"mono-tag accent",children:"АНТРАКТ"}),a.jsx(Tn,{theme:n.theme,lines:["ПЕРЕРЫВ"]}),a.jsx(Rr,{theme:n.theme}),n.theme==="potter"&&a.jsx(Qd,{left:s,seconds:i,low:s<=30}),a.jsx("div",{className:"break-timer",children:Ar(s)}),a.jsx(hi,{pack:n,gameState:t})]})}function Qb({pack:n,gameState:e}){const t=Jp,i=Dh(e.timer_started_at,t);Su(n);const s=Dn(Tt(n.theme)?e.game_id:null),r=a.jsx(St,{children:a.jsx("button",{onClick:()=>void np(e.pack_id,!0,Et(e)).catch(nt),children:"К итогам →"})});return n.theme==="theatre"?a.jsxs(a.Fragment,{children:[a.jsx(vu,{counting:!0,seconds:i,total:t}),r]}):Tt(n.theme)?a.jsxs(a.Fragment,{children:[a.jsx(Bi,{view:{state:"antic",hues:s.map(o=>Rn(o.color)),title:"Подводим итоги",sub:"Скоро объявим победителей",clock:Ar(i)},step:`antic-${s.length>0}`}),r]}):a.jsxs("div",{className:"host-screen grid-bg break-screen counting-screen",children:[a.jsx("div",{className:"mono-tag accent",children:"ПОДВОДИМ ИТОГИ"}),a.jsx(Tn,{theme:n.theme,lines:["СЧИТАЕМ","БАЛЛЫ"]}),a.jsx(Rr,{theme:n.theme}),n.theme==="potter"&&a.jsx(Qd,{left:i,seconds:t,low:i<=30}),a.jsx("div",{className:"break-timer",children:Ar(i)}),a.jsx("div",{className:"counting-sub",children:"Скоро объявим победителей"}),r]})}function qa({path:n}){const[e]=D.useState(()=>Vi(n)),t=D.useRef(null);return D.useEffect(()=>{const i=t.current;return i?rc(i,"правила раунда"):void 0},[]),a.jsx("audio",{ref:t,autoPlay:!0,src:e})}const Id=/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i;function hr(n,e=0){const t=[];return e===0&&n.rules_audio&&t.push(n.rules_audio),n.mechanic==="melody_duel"||n.mechanic==="maze"||n.questions.filter(i=>!i.hidden).forEach((i,s)=>{if(s<e)return;const r=i.media;if(r){r.voice&&t.push(r.voice);for(const o of r.question??[])Id.test(o)&&t.push(o);for(const o of r.answer??[])Id.test(o)&&t.push(o)}}),t}function ew(n,e,t){const i=n.rounds,s=Math.min(Math.max(e,0),Math.max(i.length-1,0)),r=[];i[s]&&r.push(...hr(i[s],t));for(let o=s+1;o<i.length;o++)r.push(...hr(i[o]));for(let o=0;o<s;o++)r.push(...hr(i[o]));return i[s]&&t>0&&r.push(...hr(i[s],0)),[...new Set(r)]}const tw=2e3,nw=1500;function iw(){const n=gs.status(),e=Ka.get(),t={state:tm(n.done,n.failed,n.total),done:n.done,failed:n.failed,total:n.total};return e.count>0&&(t.stalls=e.count,t.maxStallSec=Math.round(e.maxMs/100)/10),t}function sw(n,e){var x,h,w,S,b;const t=(e==null?void 0:e.pack_id)??null,i=(e==null?void 0:e.round_number)??0,s=(e==null?void 0:e.question_index)??0,r=D.useMemo(()=>n&&t?ew(n,i,s):[],[n,t,i,s]);D.useEffect(()=>{gs.setList(r)},[r]),D.useEffect(()=>{const A=()=>{document.hidden||gs.kick()};return document.addEventListener("visibilitychange",A),()=>document.removeEventListener("visibilitychange",A)},[]);const o=D.useRef(Math.random().toString(36).slice(2,8)),c=D.useRef(e);c.current=e;const l=D.useRef(0),d=D.useRef(null),u=D.useRef(null),p=D.useRef(!1);D.useEffect(()=>{const A=()=>{var U;u.current=null;const T=c.current;if(!T||p.current)return;const C=iw(),I=Us(C),P=(U=T.melody)==null?void 0:U.voice;(C.total===0?!P:(P==null?void 0:P.by)===o.current&&Us(P)===I)||(p.current=!0,l.current=Date.now(),lu(T,B=>{const z=B.voice;if(!em(z,o.current,bt()))return null;if(C.total===0){if(!z)return null;const Y={...B};return delete Y.voice,Y}return z&&z.by===o.current&&Us(z)===I?null:{...B,voice:{...C,retry:z==null?void 0:z.retry,by:o.current,at:Wh()}}}).catch(()=>{}).finally(()=>{p.current=!1}))},M=()=>{if(u.current!=null)return;const T=Math.max(nw,l.current+tw-Date.now());u.current=window.setTimeout(A,T)};d.current=M;const E=gs.subscribe(M),y=Ka.subscribe(M);return M(),()=>{E(),y(),d.current=null,u.current!=null&&(clearTimeout(u.current),u.current=null)}},[]);const f=`${((h=(x=e==null?void 0:e.melody)==null?void 0:x.voice)==null?void 0:h.by)??""}|${Us((w=e==null?void 0:e.melody)==null?void 0:w.voice)}`;D.useEffect(()=>{var A;(A=d.current)==null||A.call(d)},[f]);const m=e==null?void 0:e.game_id;D.useEffect(()=>{Ka.reset()},[m]);const g=(b=(S=e==null?void 0:e.melody)==null?void 0:S.voice)==null?void 0:b.retry,v=D.useRef(g);D.useEffect(()=>{g!==v.current&&(v.current=g,g!=null&&gs.retryFailed())},[g])}const ms=[{text:"ВЫ ГОТОВЫ?",sub:"канал синхронизирован",crack:0,light:2875596},{text:"УСАЖИВАЙТЕСЬ ПОУДОБНЕЕ",sub:"протокол начат",crack:1,light:15357964},{text:"ВЫБИРАЙТЕ КАПИТАНОВ",sub:"формирование команд",crack:2,light:2875596},{text:"ПОЧТИ ЗАГРУЗИЛИ ВОПРОСЫ...",sub:"база вопросов синхронизируется",crack:3,light:15357964},{text:"ВСЕ НА МЕСТЕ",sub:"все каналы подтверждены",crack:3,light:10116351},{text:"ПОГНАЛИ!",sub:"раунд 01 // на связи",crack:4,light:15357964,final:!0}],Fh=620,rw=560,aw=300,Dd=2800,fr=850,Fd=["#2be0cc","#ea580c","#9a5cff","#ff3d7f","#4d9fff","#c6ff3d"],Ud=210,Ya=300,Od=.42,Bd=740,pr=n=>-(n+1)*Fh,ow=n=>n===1?1:1-Math.pow(2,-10*n),ii=n=>new Promise(e=>setTimeout(e,n)),kd=["SYNC","AUTH","NODE","PING","LOAD","SCAN","LINK","BUFF","CORE","GRID"];function jd(n){return Array.from({length:n},(e,t)=>`0x${Math.floor(Math.random()*65535).toString(16).toUpperCase().padStart(4,"0")} ${kd[t%kd.length]}`)}function cw({onDone:n,theatre:e=!1}){const t=D.useRef(null),i=D.useRef(null),s=D.useRef(null),r=D.useRef(null),o=D.useRef(null),c=D.useRef(null),l=D.useRef(null),d=D.useRef(null),u=D.useRef(null),p=D.useRef(null),f=D.useRef(n);f.current=n,$d();const m=D.useMemo(()=>jd(16),[]),g=D.useMemo(()=>jd(16),[]);return D.useEffect(()=>{let v=!1,x=!1;const h=()=>{x||(x=!0,f.current())};let w=null;function S(){if(!w)try{const L=window.AudioContext??window.webkitAudioContext;w=new L}catch{}return w}function b(){const L=S();if(!L)return;L.state==="suspended"&&L.resume();const ce=L.currentTime,re=L.createOscillator();re.type="sine",re.frequency.setValueAtTime(130,ce),re.frequency.exponentialRampToValueAtTime(42,ce+.16);const R=L.createGain();R.gain.setValueAtTime(1,ce),R.gain.exponentialRampToValueAtTime(.001,ce+.38),re.connect(R).connect(L.destination),re.start(ce),re.stop(ce+.42);const _=Math.floor(L.sampleRate*.14),F=L.createBuffer(1,_,L.sampleRate),k=F.getChannelData(0);for(let j=0;j<_;j++)k[j]=(Math.random()*2-1)*Math.pow(1-j/_,2.2);const G=L.createBufferSource();G.buffer=F;const Q=L.createBiquadFilter();Q.type="lowpass",Q.frequency.value=850;const $=L.createGain();$.gain.setValueAtTime(.55,ce),$.gain.exponentialRampToValueAtTime(.001,ce+.13),G.connect(Q).connect($).connect(L.destination),G.start(ce)}function A(){const L=s.current;L&&(L.currentTime=0,L.play().catch(()=>{}))}const M=i.current,E=(M==null?void 0:M.getContext("2d"))??null;let y=[],T=0;function C(){M&&(M.width=window.innerWidth,M.height=window.innerHeight)}C();function I(L,ce){y=[];let re=0;const R=6;function _(k,G,Q,$,j,V){const se=3+Math.floor(Math.random()*3),de=[[k,G]];let ae=Q,oe=k,me=G;for(let be=0;be<se;be++){ae+=(Math.random()-.5)*.6;const Le=$/se;if(oe+=Math.cos(ae)*Le,me+=Math.sin(ae)*Le,de.push([oe,me]),j>0&&Math.random()<.5){const H=ae+(Math.random()<.5?1:-1)*(.5+Math.random()*.9);_(oe,me,H,$*(.35+Math.random()*.3),j-1,V*.78)}}y.push({pts:de,color:Fd[re++%Fd.length],width:V})}const F=[ce*(.06+Math.random()*.1),ce*(.84+Math.random()*.1)];for(let k=0;k<R;k++){const G=L*(.15+Math.random()*.7),Q=k<F.length?F[k]:ce*(.1+Math.random()*.8),$=9+Math.floor(Math.random()*6);for(let j=0;j<$;j++){const V=j/$*Math.PI*2+(Math.random()-.5)*.4,se=Math.max(L,ce)*(.18+Math.random()*.38);_(G,Q,V,se,2,.9)}}}function P(L){if(!E||L<=0)return;const ce=Math.min(1,L/2.4),re=Math.round(y.length*ce);for(let R=0;R<re;R++){const _=y[R];E.lineWidth=_.width*(.9+L*.1),E.strokeStyle=_.color,E.globalAlpha=.75+L*.1,E.shadowColor=_.color,E.shadowBlur=5+L*2.2,E.beginPath(),_.pts.forEach(([F,k],G)=>G===0?E.moveTo(F,k):E.lineTo(F,k)),E.stroke()}E.globalAlpha=1,E.shadowBlur=0}function U(L,ce,re){E&&(E.clearRect(0,0,ce,re),P(L))}function B(){const L=u.current;L&&(L.classList.remove("intro-hit"),L.offsetWidth,L.classList.add("intro-hit"))}function z(){var ce,re,R,_;const L=(ce=o.current)==null?void 0:ce.firstElementChild;L&&(L.classList.remove("intro-rgbslam"),L.offsetWidth,L.classList.add("intro-rgbslam")),(re=o.current)==null||re.classList.remove("intro-jitter"),(R=o.current)==null||R.offsetWidth,(_=o.current)==null||_.classList.add("intro-jitter"),B(),Ve()}async function Y(){for(let L=5;L>=1&&!v;L--){const ce=o.current;if(!ce)return;ce.innerHTML="";const re=document.createElement("div");re.className="intro-glyph",re.setAttribute("data-t",String(L)),re.textContent=String(L),ce.appendChild(re),z(),b(),await re.animate([{transform:"scale(.4)",opacity:0,filter:"blur(14px)"},{transform:"scale(1.22)",opacity:1,filter:"blur(0px)",offset:.55},{transform:"scale(1)",opacity:1,filter:"blur(0px)"}],{duration:fr*.7,easing:"cubic-bezier(.2,1.4,.4,1)"}).finished,await ii(fr*.3)}}let W=null,ne=null,Z=null,he=0,pe=!1,ge=-1;const ye=document.createElement("canvas").getContext("2d");ye.font=`700 ${Ud}px "Rajdhani", sans-serif`;const Be=[],q=[];function O(L,ce){const re=Math.ceil(ye.measureText(L).width),R=Math.max(200,re+120),_=document.createElement("canvas");_.width=R,_.height=Ya;const F=_.getContext("2d");F.font=`700 ${Ud}px "Rajdhani", sans-serif`,F.textAlign="center",F.textBaseline="middle",F.shadowColor=ce,F.shadowBlur=56,F.fillStyle="#d24e01",F.fillText(L,R/2,Ya/2);const k=new Ku(_);k.anisotropy=4;let G=R*Od,Q=Ya*Od;if(G>Bd){const $=Bd/G;G*=$,Q*=$}return{tex:k,worldW:G,worldH:Q}}function K(L,ce,re){const{tex:R,worldW:_,worldH:F}=O(L,re),k=new es(_,F),G=new Xn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Q=new ht(k,G);Q.position.set(0,10,ce),Q.visible=!1,ne.add(Q);const $=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:2875596,opacity:0})),j=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:10116351,opacity:0}));return $.position.copy(Q.position),j.position.copy(Q.position),$.visible=!1,j.visible=!1,ne.add($),ne.add(j),q.push(k,G,R,$.material,j.material),{mesh:Q,ghostCy:$,ghostMg:j}}const ue={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0};let Ae,ve;function Fe(){const L=t.current;if(!L)return;W=new uh({canvas:L,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),W.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ne=new Wu,ne.fog=new jr(263946,.0011),Z=new Ht(62,window.innerWidth/window.innerHeight,1,6e3),Z.position.set(0,0,40),ne.add(new nh(928300,1.1));const ce=Fh*ms.length+500,re=900,R=new Bt,_=new Float32Array(re*3),F=new Float32Array(re*3),k=[2875596,15357964,15357964,10116351];for(let j=0;j<re;j++){const V=60+Math.random()*260,se=Math.random()*Math.PI*2;_[j*3]=Math.cos(se)*V,_[j*3+1]=Math.sin(se)*V,_[j*3+2]=-Math.random()*ce;const de=new Xe(k[j%k.length]);F[j*3]=de.r,F[j*3+1]=de.g,F[j*3+2]=de.b}R.setAttribute("position",new zt(_,3)),R.setAttribute("color",new zt(F,3));const G=new Gr({size:3.4,vertexColors:!0,transparent:!0,opacity:.85});ne.add(new Tc(R,G)),q.push(R,G),ms.forEach((j,V)=>{const se=pr(V),de="#"+j.light.toString(16).padStart(6,"0");Be.push(K(j.text,se,de));const ae=new fi(j.light,2.4,900,2);ae.position.set(0,40,se+60),ne.add(ae)}),Ae=new fi(15357964,4,550,2),ve=new fi(10116351,2.6,550,2),ne.add(Ae),ne.add(ve),pe=!0,je();const Q=Math.random()*1e3;ue.camZ=0;function $(j){if(!W||!ne||!Z)return;{const ae=Math.sin(j*.0016+Q)*1.1+Math.sin(j*.0043)*.5,oe=Math.cos(j*.002+Q)*.9+Math.cos(j*.0038)*.45;Z.position.x=ae+ue.camX,Z.position.y=oe+6}Z.position.z=ue.camZ+ue.warpKick;const V=ue.yawKick,se=Z.position.x+Math.sin(V)*640;Z.lookAt(se,Z.position.y-4,ue.focusZ),Z.rotateZ(-V*.5);const de=62+ue.fovKick*14;Z.fov!==de&&(Z.fov=de,Z.updateProjectionMatrix()),Ae.position.set(Math.sin(j*6e-4)*80,30,ue.camZ-120),ve.position.set(Math.cos(j*7e-4)*80,-10,ue.camZ-200),Be.forEach(ae=>{ae.mesh.visible&&ae.mesh.quaternion.copy(Z.quaternion),ae.ghostCy.visible&&ae.ghostCy.quaternion.copy(Z.quaternion),ae.ghostMg.visible&&ae.ghostMg.quaternion.copy(Z.quaternion)}),W.render(ne,Z),he=requestAnimationFrame($)}he=requestAnimationFrame($)}function je(){!pe||!W||!Z||(W.setSize(window.innerWidth,window.innerHeight),Z.aspect=window.innerWidth/window.innerHeight,Z.updateProjectionMatrix())}function Ze(){je(),C(),I(window.innerWidth,window.innerHeight),U(T,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Ze,{passive:!0});function $e(L,ce=650){const re=ge;ge=L;const R=Be[L];if(!R)return;R.mesh.visible=!0,R.mesh.material.opacity=0;const _=re>=0?Be[re]:null,F=performance.now();function k(){const G=Math.min(1,(performance.now()-F)/ce);R.mesh.material.opacity=G,_&&(_.mesh.material.opacity=1-G),G<1?requestAnimationFrame(k):_&&(_.mesh.visible=!1)}k()}function Ve(){if(ge<0)return;const L=Be[ge];if(!L)return;const ce=16+Math.random()*14;L.ghostCy.visible=!0,L.ghostCy.material.opacity=.6,L.ghostCy.position.x=-ce,L.ghostMg.visible=!0,L.ghostMg.material.opacity=.6,L.ghostMg.position.x=ce,setTimeout(()=>{L.ghostCy.material.opacity=0,L.ghostCy.visible=!1,L.ghostCy.position.x=0,L.ghostMg.material.opacity=0,L.ghostMg.visible=!1,L.ghostMg.position.x=0},140+Math.random()*100)}async function ut(L,ce,re,R,_){const F=ue.camZ,k=ue.camX,G=performance.now();return ue.warpKick=(Math.random()-.5)*34,ue.yawKick=_*R,ue.fovKick=1,new Promise(Q=>{function $(j){const V=Math.min(1,(j-G)/re),se=ow(V);ue.camZ=F+(L-F)*se,ue.camX=k+(ce-k)*se,ue.warpKick*=.92,ue.yawKick*=.975,ue.fovKick*=.965,V<1?requestAnimationFrame($):Q()}requestAnimationFrame($)})}function ft(L=1,ce=420){if(!pe||!E||!t.current)return;const re=window.innerWidth,R=window.innerHeight,_=performance.now()+ce;function F(){if(performance.now()>_){U(T,re,R);return}E.clearRect(0,0,re,R),P(T);const G=5+Math.floor(Math.random()*8*L);for(let $=0;$<G;$++){const j=Math.random()*R,V=4+Math.random()*52*L,se=(Math.random()-.5)*130*L;try{E.drawImage(t.current,0,j,re,V,se,j,re,V)}catch{}}const Q=Math.round(6*L);E.globalCompositeOperation="screen";for(let $=0;$<Q;$++){const j=Math.random()*R;E.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],E.globalAlpha=.35+Math.random()*.35,E.lineWidth=.6+Math.random()*1.6,E.beginPath(),E.moveTo(0,j),E.lineTo(re,j),E.stroke()}if(E.globalCompositeOperation="source-over",E.globalAlpha=1,Math.random()<L*.12){E.globalAlpha=.5;for(let $=0;$<220;$++)E.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",E.fillRect(Math.random()*re,Math.random()*R,2,2);E.globalAlpha=1}requestAnimationFrame(F)}F()}function xt(L=1,ce=340){if(!pe||!E)return;const re=window.innerWidth,R=window.innerHeight,_=re/2,F=R/2,k=12+Math.floor(10*L),G=Array.from({length:k},()=>Math.random()*Math.PI*2),Q=performance.now();function $(){const V=(performance.now()-Q)/ce;if(V>=1){U(T,re,R);return}E.save(),E.globalCompositeOperation="screen",G.forEach(se=>{const de=30+V*300,ae=de+90+Math.random()*150,oe=_+Math.cos(se)*de,me=F+Math.sin(se)*de,be=_+Math.cos(se)*ae,Le=F+Math.sin(se)*ae;E.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",E.globalAlpha=(1-V)*(.28+Math.random()*.32)*L,E.lineWidth=1.2+Math.random()*1.8,E.beginPath(),E.moveTo(oe,me),E.lineTo(be,Le),E.stroke()}),E.restore(),requestAnimationFrame($)}$()}async function vt(L=900){const ce=window.innerWidth,re=window.innerHeight;if(!E)return;const R=performance.now(),_=y.map(()=>Math.random()*.25);await new Promise(F=>{function k(){const G=Math.min(1,(performance.now()-R)/L);E.clearRect(0,0,ce,re),y.forEach((Q,$)=>{const j=Math.min(1,Math.max(0,(G-_[$])/(1-_[$])));if(j<=0)return;const V=Q.pts,se=V.length-1,de=j*se;E.lineWidth=Q.width*(1+G*.4),E.strokeStyle=Q.color,E.globalAlpha=.65+G*.3,E.shadowColor=Q.color,E.shadowBlur=3+G*5,E.beginPath(),E.moveTo(V[0][0],V[0][1]);for(let me=0;me<Math.floor(de);me++)E.lineTo(V[me+1][0],V[me+1][1]);const ae=Math.floor(de),oe=de-ae;if(ae<se&&oe>0){const[me,be]=V[ae],[Le,H]=V[ae+1];E.lineTo(me+(Le-me)*oe,be+(H-be)*oe)}E.stroke()}),E.globalAlpha=1,E.shadowBlur=0,G<1?requestAnimationFrame(k):F()}k()})}async function ct(){var j;B(),(j=o.current)==null||j.classList.add("intro-jitter");const L=p.current;if(!L)return;L.innerHTML="";const ce=window.innerWidth,re=window.innerHeight,R=11,_=8,F=ce/R,k=re/_,G=ce/2,Q=re/2,$=[];for(let V=0;V<_;V++)for(let se=0;se<R;se++){const de=se*F,ae=V*k,oe=()=>(Math.random()-.5)*16,me=document.createElement("div");me.className="intro-shard",me.style.left=de+"px",me.style.top=ae+"px",me.style.width=F+2+"px",me.style.height=k+2+"px",me.style.clipPath=`polygon(${oe()}px ${oe()}px, ${F+oe()}px ${oe()}px, ${F+oe()}px ${k+oe()}px, ${oe()}px ${k+oe()}px)`,L.appendChild(me);const be=de+F/2-G,Le=ae+k/2-Q,H=Math.hypot(be,Le)||1;$.push({div:me,dx:be/H,dy:Le/H,delay:H/Math.max(ce,re)*220+Math.random()*80})}$.forEach(({div:V,dx:se,dy:de,delay:ae})=>{const oe=60+Math.random()*140,me=420+Math.random()*420,be=(Math.random()-.5)*420;V.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.95,offset:0},{transform:`translate(${se*oe}px, ${de*oe-20}px) rotate(${be*.3}deg) scale(.9)`,opacity:.9,offset:.22},{transform:`translate(${se*oe*1.4}px, ${de*oe+me}px) rotate(${be}deg) scale(.35)`,opacity:0,offset:1}],{duration:1300,delay:ae,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await ii(1600),L.innerHTML=""}async function xe(){var L;if(e){for(const ce of["3","2","1","Занавес!"]){if(v)return;o.current&&(o.current.textContent=ce),b(),await ii(fr)}if(await ii(fr),v)return;A();for(const ce of ms){if(v)return;o.current&&(o.current.textContent=ce.text),await ii(Dd)}await ii(2650),v||h();return}if(I(window.innerWidth,window.innerHeight),Fe(),r.current&&(r.current.style.display="flex"),await Y(),!v){r.current&&(r.current.style.display="none"),(L=l.current)==null||L.classList.add("intro-on"),A();for(let ce=0;ce<ms.length&&!v;ce++){const re=ms[ce];T=re.crack,d.current&&(d.current.innerHTML=re.final?re.sub:`${re.sub} · трещина канала <b>${re.crack}/4</b>`),$e(ce),ue.focusZ=pr(ce);const R=ce%2===0?1:-1,_=re.final?0:R*60,F=re.final?pr(ce)-aw:pr(ce)+rw;if(await ut(F,_,Dd,.5+re.crack*.09,R),v)return;z(),ft(Math.min(1,.5+re.crack*.14),re.final?300:260),re.final||xt(.8+re.crack*.1,320),U(T,window.innerWidth,window.innerHeight)}v||(await vt(900),!v&&(await ii(150),await ct(),!v&&h()))}}return xe(),()=>{v=!0,window.removeEventListener("resize",Ze),cancelAnimationFrame(he),q.forEach(L=>L.dispose()),W==null||W.dispose(),w==null||w.close().catch(()=>{})}},[e]),e?a.jsx(Jt,{title:"",label:"",className:"th-close",children:a.jsxs("div",{className:"th-prologue",children:[a.jsx(Ah,{}),a.jsx("img",{src:Qo("logo.webp"),alt:"Квиз Парти"}),a.jsx("div",{ref:o,"aria-live":"polite"}),a.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})}):a.jsx("div",{className:"host-screen grid-bg intro-screen",children:a.jsxs("div",{className:"intro-root",children:[a.jsx("canvas",{ref:t,className:"intro-gl"}),a.jsx("canvas",{ref:i,className:"intro-crack"}),a.jsx("div",{ref:p,className:"intro-shatter-layer"}),a.jsx("div",{className:"intro-vignette"}),a.jsx("div",{className:"intro-scanlines"}),a.jsx("div",{ref:u,className:"intro-noise"}),a.jsx("div",{className:"intro-bracket tl",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket tr",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket bl",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket br",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-ticker left",children:a.jsx("div",{className:"intro-ticker-col",children:[...m,...m].map((v,x)=>a.jsx("span",{className:x%6===0?"hi":void 0,children:v},x))})}),a.jsx("div",{className:"intro-ticker right",children:a.jsx("div",{className:"intro-ticker-col",children:[...g,...g].map((v,x)=>a.jsx("span",{className:x%5===0?"hi":void 0,children:v},x))})}),a.jsxs("div",{ref:r,className:"intro-stage",children:[a.jsx("div",{className:"intro-eyebrow",children:"protocol // boot sequence"}),a.jsx("div",{ref:o,className:"intro-frame"}),a.jsx("div",{ref:c,className:"intro-subline",children:"инициализация канала связи…"})]}),a.jsx("div",{ref:l,className:"intro-flight-label",children:a.jsx("div",{ref:d,className:"intro-subline"})}),a.jsx(nc,{}),a.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})})}function zd(n,e){const t=Math.max(1,Math.ceil(n/12)),i=Math.ceil(n/t),s=e%t*i;return{pages:t,start:s,end:Math.min(n,s+i)}}function lw({teams:n,paper:e}){const t=n.length,{pages:i}=zd(t,0),[s,r]=D.useState(i-1);D.useEffect(()=>{if(r(i-1),i===1)return;const l=setInterval(()=>{document.hidden||r(d=>(d+1)%i)},6500);return()=>clearInterval(l)},[t,i]);const{start:o,end:c}=zd(t,s);return a.jsxs("div",{className:t>6?"lobby-teams lobby-many":"lobby-teams",children:[t>0&&a.jsxs("div",{className:"mono-tag",children:["ПОДКЛЮЧИЛИСЬ (",t,")",i>1&&` · ${o+1}–${c}`]}),t===0&&!e&&a.jsx("span",{style:{opacity:.5},children:"ждём команды…"}),n.slice(o,c).map(l=>a.jsx("span",{className:"lobby-team team-chip-fx",style:{"--tc":l.color,opacity:Za(l)?1:.4},children:a.jsx(ip,{team:l,markClass:"lobby-team-icon"})},l.id))]})}const dw=D.lazy(()=>Vd(()=>import("./MazeRound--lKYzO1t.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])).then(n=>({default:n.MazeBoard}))),uw=D.lazy(()=>Vd(()=>import("./DuelRound-DyfTIC1E.js"),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,21,18])).then(n=>({default:n.DuelBoard})));function Dw(){var l,d,u,p;const{gameState:n,loading:e,roomId:t}=lm(),i=dm(n,"host");if(nm(n),D.useEffect(()=>ab(),[]),!e&&!t)return a.jsx(um,{route:"/"});const s=(i==null?void 0:i.theme)??"classic",r=n?n.phase==="finale"||n.phase==="recap"?`${n.phase}-${n.round_number}`:`${n.phase}-${n.round_number}-${n.question_index}`:"",o=(n==null?void 0:n.phase)==="question"?`Q-${((n.round_number+1)*97+n.question_index).toString(16).toUpperCase().padStart(3,"0")}`:null,c=au(s)&&(n==null?void 0:n.phase)==="question"&&i?vp((l=i.rounds[n.round_number])==null?void 0:l.questions[n.question_index],(d=i.rounds[n.round_number])==null?void 0:d.mechanic):!1;return a.jsxs(Mp,{theme:s,isProjector:!0,phase:n==null?void 0:n.phase,plain:c,paper:((u=i==null?void 0:i.settings)==null?void 0:u.play_mode)==="paper",turn:n?{game_id:n.game_id,phase:n.phase,round_number:n.round_number,question_index:n.question_index}:null,children:[s==="new_year"&&a.jsx(yp,{trigger:`${n==null?void 0:n.phase}-${n==null?void 0:n.round_number}-${n==null?void 0:n.question_index}`}),a.jsx(hw,{gameState:n,pack:i}),a.jsx(Hb,{theme:s,trigger:r,hud:o}),a.jsx(Zm,{on:Tt(s),phase:n==null?void 0:n.phase}),i&&a.jsx("div",{className:`pack-badge${(n==null?void 0:n.phase)==="lobby"&&((p=i.settings)==null?void 0:p.play_mode)!=="paper"?" pack-badge-lobby":""}`,children:i.name}),a.jsx(im,{corner:!0})]})}function Gd({theme:n}){return n!=="classic"?null:a.jsxs("div",{className:"cyber-deco","aria-hidden":"true",children:[a.jsx("span",{className:"cd-line"}),a.jsx("span",{className:"cd-chip",children:"◆"}),a.jsx("span",{className:"cd-line"})]})}function hw({gameState:n,pack:e}){var S,b,A,M,E,y,T;const[t,i]=D.useState([]),[s,r]=D.useState("");D.useEffect(()=>{sp().then(i).catch(()=>i([]))},[]);const o=Dn((n==null?void 0:n.game_id)??null),c=D.useMemo(()=>sm(o),[o]),l=D.useMemo(()=>{const C=`${location.origin}${location.pathname}#/player?room=${rp()??""}`;return n!=null&&n.pack_id?`${C}&pack=${n.pack_id}`:C},[n==null?void 0:n.pack_id]),d=((n==null?void 0:n.random_groups)??[]).filter(C=>Array.isArray(C)&&C.length>0),u=d.map(C=>C.join(",")).join("|"),[p,f]=D.useState(!0);D.useEffect(()=>{f(!0)},[u]);const m=d.length>0&&p;gw((S=e==null?void 0:e.rounds)==null?void 0:S[(n==null?void 0:n.round_number)??0],(n==null?void 0:n.question_index)??0),sw(e??null,n??null);const g=((A=(b=e==null?void 0:e.rounds)==null?void 0:b[(n==null?void 0:n.round_number)??0])==null?void 0:A.mechanic)==="race"||((E=(M=e==null?void 0:e.rounds)==null?void 0:M[((n==null?void 0:n.round_number)??0)+1])==null?void 0:E.mechanic)==="race";if(D.useEffect(()=>{g&&sb("/quiz-party/")},[g]),_w(e,(n==null?void 0:n.round_number)??0),!n)return a.jsx("div",{className:"host-screen grid-bg",children:"Загрузка…"});const v=((y=e==null?void 0:e.settings)==null?void 0:y.play_mode)==="paper",x=a.jsxs(St,{children:[a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Сбросить игру и выбрать другой пакет?")&&nu()},children:"⟲ Сменить пакет"}),a.jsx("button",{onClick:()=>{var C,I;return void cp({intro:!!((C=e==null?void 0:e.settings)!=null&&C.show_intro),slide:ol((I=e==null?void 0:e.settings)==null?void 0:I.info_slides,0)??void 0},Et(n)).catch(nt)},children:"К первому раунду →"})]});if(n.phase==="lobby"&&n.pack_id&&e&&(e.theme==="theatre"||Tt(e.theme))){const C=e.theme==="theatre"?eb:Cb;return a.jsxs(a.Fragment,{children:[a.jsx(Ad,{pack:e}),a.jsx(C,{teams:c.map(I=>({id:I.id,name:I.name,color:I.color,alive:Za(I)})),playerUrl:l,paper:v,groups:d,groupsOpen:p,onGroupsOpen:()=>f(!0),onGroupsClose:()=>f(!1)}),x]})}if(n.phase==="lobby"||!n.pack_id||!e)return a.jsxs("div",{className:`host-screen grid-bg lobby-screen${v?" paper-lobby":""}`,children:[n.phase==="lobby"&&!!n.pack_id&&e&&a.jsx(Ad,{pack:e}),((e==null?void 0:e.theme)??"classic")==="classic"?a.jsxs("div",{className:"cyber-lobby-head",children:[a.jsx(Hd,{side:"left"}),a.jsxs("div",{className:"clh-title",children:[a.jsx(Tn,{theme:"classic",lines:["QUIZ","PARTY"]}),a.jsx(Gd,{theme:"classic"})]}),a.jsx(Hd,{side:"right"})]}):a.jsxs(a.Fragment,{children:[a.jsx(Tn,{theme:(e==null?void 0:e.theme)??"classic",lines:["QUIZ PARTY"]}),a.jsx(Rr,{theme:(e==null?void 0:e.theme)??"classic"})]}),n.pack_id?a.jsxs(a.Fragment,{children:[m&&a.jsx(xw,{groups:d,book:(e==null?void 0:e.theme)==="ny_book",onClose:()=>f(!1)}),d.length>0&&!p&&a.jsx("button",{className:"ghost dark lobby-groups-btn",onClick:()=>f(!0),children:"СОСТАВЫ КОМАНД"}),au(e==null?void 0:e.theme)?a.jsx(Db,{theme:e.theme,showQr:!v,lit:m,playerUrl:l,teams:c.map(C=>({id:C.id,name:C.name,icon:C.icon,color:C.color,alive:Za(C)}))}):a.jsxs(a.Fragment,{children:[a.jsx(lw,{teams:c,paper:v}),!v&&a.jsx(Ss,{className:`lobby-qr-corner${m?" lobby-qr-lit":""}`,value:l,title:"QR для подключения"}),!v&&m&&a.jsx("div",{className:"lobby-qr-hint",children:"СКАНИРУЙ, ЧТОБЫ ИГРАТЬ"})]}),x]}):a.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[a.jsxs("select",{value:s,onChange:C=>r(C.target.value),style:{fontSize:"1.2rem"},children:[a.jsx("option",{value:"",children:"— выбрать пакет —"}),t.map(C=>a.jsxs("option",{value:C.id,children:[C.name," (",C.status==="ready"?"готов":C.status==="played"?"сыгран":C.status,")"]},C.id))]}),a.jsx("button",{disabled:!s,style:{fontSize:"1.2rem"},onClick:()=>{const C=t.find(I=>I.id===s);C&&C.status==="draft"&&!confirm("Пакет — черновик (валидатор не пройден). Играть как есть?")||ap(s)},children:"Начать игру"})]})]});if(n.phase==="intro")return a.jsx(cw,{theatre:e.theme==="theatre",onDone:()=>{var C;op(0,ol((C=e==null?void 0:e.settings)==null?void 0:C.info_slides,0)??void 0)}});const h=e.rounds[n.round_number];if(!h)return a.jsx("div",{className:"host-screen grid-bg",children:"Раунд не найден — проверь пакет"});const w=h.questions[n.question_index];if(n.phase==="round_intro"){const C=h.settings.grid,I=a.jsx(St,{children:h.mechanic==="anagram"?a.jsx(pw,{round:h,gameState:n}):a.jsx("button",{onClick:()=>void pi(0,Et(n)).catch(nt),children:h.mechanic==="jeopardy"?"Начать раунд →":h.mechanic==="race"?"К скачкам →":h.mechanic==="melody"?"К трекам →":h.mechanic==="four_pics"||h.mechanic==="sprint"?"Поехали →":"Первый вопрос →"})});return e.theme==="theatre"?a.jsxs(a.Fragment,{children:[h.rules_audio&&a.jsx(qa,{path:h.rules_audio},h.rules_audio),a.jsx(k1,{round:h,num:Ft(e,n.round_number),meta:ns(h),grid:h.mechanic==="crossword"&&C?a.jsx(Ff,{grid:C}):null},h.id),I]}):Tt(e.theme)?a.jsxs(a.Fragment,{children:[h.rules_audio&&a.jsx(qa,{path:h.rules_audio},h.rules_audio),a.jsx(Xm,{kind:Em(h.mechanic),intro:{num:Ft(e,n.round_number),titleLines:h.title_lines,meta:ns(h),rules:h.rules}}),I]}):a.jsxs("div",{className:"host-screen grid-bg round-intro",children:[h.rules_audio&&a.jsx(qa,{path:h.rules_audio},h.rules_audio),e.theme==="potter"&&a.jsx("div",{className:"mg-veil","aria-hidden":!0}),h.mechanic==="crossword"&&C&&e.theme==="ny_book"?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),a.jsxs("div",{className:"bk-cw",children:[a.jsxs("div",{className:"bk-cw-left",children:[a.jsx(Ld,{lines:h.title_lines,size:"sm"}),a.jsx("div",{className:"meta-line",children:ns(h)}),a.jsx("div",{className:"bk-cw-grid",children:a.jsx(cl,{grid:C,cellSize:(()=>{const P=Math.min(innerWidth/1920,innerHeight/1080);return Math.max(10,Math.floor(Math.min(640*P/C.cols,350*P/C.rows,64*P)))})()})})]}),a.jsx("div",{className:"bk-cw-right",children:h.rules.length>0&&a.jsx(Xa,{rules:h.rules,minScale:.3,delay:P=>.5+P*.6})})]})]}):h.mechanic==="crossword"&&C?a.jsxs("div",{className:"cw-layout",children:[a.jsx(cl,{grid:C,cellSize:e.theme==="ny_book"?Math.max(24,Math.min(68,Math.floor(Math.min(innerWidth*.3/C.cols,innerHeight*.55/C.rows)))):Math.max(18,Math.min(44,Math.floor(Math.min(innerWidth*.48/C.cols,innerHeight*.8/C.rows))))}),a.jsxs("div",{className:"side",children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),a.jsx(Tn,{theme:e.theme,lines:h.title_lines}),a.jsx("div",{className:"meta-line",style:{alignSelf:"flex-start"},children:ns(h)}),e.theme==="ny_book"?h.rules.length>0&&a.jsx(Xa,{rules:h.rules,minScale:.3,delay:P=>.5+P*.6}):h.rules.map((P,U)=>a.jsxs("div",{className:"rule-item",style:{animationDelay:`${.5+U*.5}s`},children:[a.jsx("span",{className:"idx",children:String(U+1).padStart(2,"0")}),P]},U))]})]}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),a.jsxs("div",{className:"ri-main",children:[e.theme==="ny_book"?a.jsx(Ld,{lines:h.title_lines}):a.jsx(Tn,{theme:e.theme,lines:h.title_lines}),a.jsx(Rr,{theme:e.theme}),a.jsx(Gd,{theme:e.theme}),a.jsx("div",{className:"meta-line",children:ns(h)})]}),h.rules.length>0&&a.jsx(Xa,{rules:h.rules,minScale:e.theme==="ny_book"?.3:.5,delay:P=>(e.theme==="classic"?1.3:e.theme==="potter"?1.7:.5)+P*.7})]}),I]})}if(n.phase==="question"&&h.mechanic==="sprint"){const C=a.jsx(St,{children:a.jsx("button",{className:"ghost dark",onClick:()=>void Er(0,!1,Et(n)).catch(nt),children:"К ответам →"})});return e.theme==="theatre"||Tt(e.theme)?a.jsxs(a.Fragment,{children:[a.jsx(Qc,{pack:e,round:h,gameState:n,timerNode:null}),C]}):a.jsxs("div",{className:"host-screen grid-bg",children:[a.jsx(Qc,{pack:e,round:h,gameState:n,timerNode:a.jsx(xs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme})}),C]})}if(n.phase==="question"&&h.mechanic==="blitz")return a.jsx(F1,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="race")return a.jsx(Uf,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`);if(n.phase==="question"&&h.mechanic==="melody_duel")return a.jsx(D.Suspense,{fallback:a.jsx("div",{className:"host-screen grid-bg"}),children:a.jsx(uw,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&h.mechanic==="maze")return a.jsx(D.Suspense,{fallback:a.jsx("div",{className:"host-screen grid-bg"}),children:a.jsx(dw,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&h.mechanic==="melody")return a.jsx(Of,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="four_pics")return a.jsx(Bf,{pack:e,round:h,gameState:n,timerNode:(C,I,P)=>{var U,B;return a.jsx(xs,{startedAt:((B=(U=n.melody)==null?void 0:U.rv)==null?void 0:B.startedAt)??null,seconds:C,theme:e.theme,chime:P},I)}});if(n.phase==="question"&&h.mechanic==="jeopardy")return a.jsx(kf,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="anagram"&&w){const C=n.question_index+1>=h.questions.length;return a.jsx(jf,{pack:e,round:h,roundIdx:n.round_number,q:w,qIndex:n.question_index,qCount:h.questions.length,gameState:n,timerSlot:n.reveal&&!n.timer_started_at?null:a.jsx(xs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme},w.id),effectsSlot:a.jsxs(a.Fragment,{children:[!(n.reveal&&!n.timer_started_at)&&a.jsx(Ed,{questionIndex:n.question_index,startedAt:n.timer_started_at,seconds:h.timer_seconds,q:w,round:h,pack:e,timerRunning:!!n.timer_started_at,manual:v,gameId:n.game_id,roundNumber:n.round_number},JSON.stringify([n.game_id,n.round_number,w.id,v])),a.jsx(Cd,{state:n,seconds:h.timer_seconds,reveal:!0,advance:C?0:h.settings.autoAdvanceSec??0})]}),actionsSlot:a.jsx(fw,{pack:e,round:h,gameState:n})},w.id)}if(n.phase==="question"&&w){const C=!!n.timer_started_at&&(bt()-new Date(n.timer_started_at).getTime())/1e3>h.timer_seconds-10,I=((T=e.settings)!=null&&T.answers_reveal&&h.answers_reveal==="after_question",h.answers_reveal??"after_round"),P=h.mechanic!=="jeopardy"&&a.jsxs(a.Fragment,{children:[a.jsx(Ed,{questionIndex:n.question_index,startedAt:n.timer_started_at,seconds:h.timer_seconds,q:w,round:h,pack:e,timerRunning:!!n.timer_started_at,manual:v,gameId:n.game_id,roundNumber:n.round_number},JSON.stringify([n.game_id,n.round_number,w.id,v])),a.jsx(Cd,{state:n,seconds:h.timer_seconds,reveal:I==="after_question",advance:n.question_index+1>=h.questions.length?0:h.settings.autoAdvanceSec??0})]}),U=a.jsxs(St,{children:[a.jsx(mw,{gameState:n}),(I==="after_question"||h.mechanic==="jeopardy")&&!n.reveal&&a.jsx("button",{onClick:()=>void Wi(),children:"Показать ответ"}),n.question_index+1<h.questions.length?a.jsx("button",{onClick:()=>void pi(n.question_index+1,Et(n)).catch(nt),children:"Дальше →"}):I==="after_round"?a.jsx("button",{onClick:()=>void su(Et(n)).catch(nt),children:"Время ответов →"}):a.jsx(Cs,{pack:e,gameState:n})]});return e.theme==="theatre"&&(w.answer.mode==="order"||w.answer.mode==="match"||h.mechanic==="crossword"&&Ki(h))?a.jsx(zf,{pack:e,round:h,q:w,qIndex:n.question_index,qCount:h.questions.length,gameState:n,effectsSlot:P,actionsSlot:U},w.id):h.mechanic==="crossword"&&Tt(e.theme)&&Ki(h)?a.jsx(Hy,{pack:e,round:h,q:w,qIndex:n.question_index,qCount:h.questions.length,gameState:n,effectsSlot:P,actionsSlot:U},w.id):a.jsx(Zd,{pack:e,round:h,roundIdx:n.round_number,q:w,qIndex:n.question_index,qCount:h.questions.length,timeLow:C,reveal:n.reveal,timerRunning:!!n.timer_started_at,timerStartedAt:n.timer_started_at,timerSlot:h.mechanic!=="jeopardy"&&a.jsx(xs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme},w.id),effectsSlot:P,actionsSlot:U})}if(n.phase==="info"){const C=rm(e,n);if(C.slide)return a.jsx(tb,{pack:e,navigation:C})}return n.phase==="recap"?a.jsx(G1,{pack:e,round:h,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="answer_time"?a.jsx(H1,{pack:e,round:h,gameState:n}):n.phase==="show_answers"&&w?a.jsx(D1,{pack:e,round:h,q:w,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="scoreboard"?a.jsx(Zb,{pack:e,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="break"?a.jsx(Jb,{pack:e,round:h,gameState:n}):n.phase==="counting"?a.jsx(Qb,{pack:e,gameState:n}):n.phase==="finale"?a.jsx(Dy,{pack:e,gameState:n},n.game_id):a.jsxs("div",{className:"host-screen grid-bg",children:[a.jsxs("div",{className:"mono-tag",children:["ФАЗА: ",n.phase]}),n.phase==="question"&&!w&&a.jsx("p",{style:{opacity:.7},children:"В этом раунде нет вопросов — добавь их в редакторе"}),a.jsx(St,{children:a.jsx("button",{onClick:()=>void ac("round_intro"),children:"← К титулу раунда"})})]})}function fw({pack:n,round:e,gameState:t}){var f,m;const i=eu(),s=du(t.game_id),r=ru(s,e.questions),o=Dn(t.game_id),c=Zi(t.game_id,t.round_number),l=dp(o,c,((f=e.questions[t.question_index])==null?void 0:f.id)??"",((m=n.settings)==null?void 0:m.play_mode)==="paper"),d=il({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:bt(),wasRun:r,allAnswered:l}),u=()=>{const g=up(t.question_index),v=Et(t);(g.kind==="shown"?Ja(g.index,v):ac("round_intro",v)).catch(nt)},p=()=>{const g=il({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:bt(),wasRun:r,allAnswered:l});if(g.kind==="wait")return i.show(g.text);const v=Et(t);if(g.kind==="reveal")return void Wi(v).catch(nt);if(g.kind==="next")return void(g.shown?Ja(g.index,v):pi(g.index,v)).catch(nt)};return a.jsxs(St,{children:[a.jsx(tu,{text:i.text}),a.jsx("button",{className:"ghost",onClick:u,children:t.question_index>0?"← Назад":"← К титулу"}),!t.reveal&&a.jsx("button",{onClick:()=>void Wi(Et(t)).catch(nt),children:"Показать ответ"}),d.kind==="afterRound"?a.jsx(Cs,{pack:n,gameState:t}):a.jsx("button",{onClick:p,children:"Дальше →"})]})}function pw({round:n,gameState:e}){const t=du(e.game_id),i=lp(ru(t,n.questions));return a.jsx("button",{onClick:()=>void(i.shown?Ja(0,Et(e)):pi(0,Et(e))).catch(nt),children:"Первый вопрос →"})}function mw({gameState:n}){return n.question_index>0?a.jsx("button",{className:"ghost",onClick:()=>void pi(n.question_index-1,Et(n)).catch(nt),children:"← Назад"}):a.jsx("button",{className:"ghost",onClick:()=>void ac("round_intro",Et(n)).catch(nt),children:"← К титулу"})}function Hd({side:n}){const e=n==="left"?["SYS::READY","NET 100%","NODE 07","SYNC OK","BUF 4096","CH 02"]:["LINK UP","PING 12ms","QUEUE 0","AUTH OK","TEMP 41C","RUN"];return a.jsxs("div",{className:`cyber-panel cp-${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"cp-bar"}),a.jsx("div",{className:"cp-rows",children:e.map((t,i)=>a.jsx("span",{className:"cp-row",style:{animationDelay:`${i*.4}s`},children:t},t))}),a.jsx("div",{className:"cp-code",children:Array.from({length:14},(t,i)=>a.jsx("i",{style:{width:`${2+i*7%5}px`}},i))})]})}function xw({groups:n,onClose:e,book:t}){if(D.useEffect(()=>{const s=r=>{r.key==="Escape"&&e()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e]),t)return a.jsx(Ob,{groups:n,onClose:e});const i=n.reduce((s,r)=>s+r.length,0);return a.jsx("div",{className:"groups-overlay",onClick:e,children:a.jsxs("div",{className:"groups-modal","data-count":n.length,onClick:s=>s.stopPropagation(),children:[a.jsxs("div",{className:"gm-head",children:[a.jsxs("span",{className:"mono-tag",children:["СОСТАВЫ КОМАНД · ",n.length," · ",i," чел."]}),a.jsx("button",{className:"gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),a.jsx("div",{className:"lg-list",children:n.map((s,r)=>a.jsxs("div",{className:"lg-team",children:[a.jsxs("div",{className:"lg-name",style:{color:Tr(r)},children:["Команда ",r+1]}),a.jsx("div",{className:"lg-players",children:s.join(" · ")})]},r))})]})})}function gw(n,e){D.useEffect(()=>{if(!n)return;const i=n.questions.filter(c=>!c.hidden)[e+1];if(!i)return;const s=[...i.media.question??[],...i.media.answer??[],...i.media.voice?[i.media.voice]:[]],r=i.media.reverse?(i.media.question??[]).find(c=>/\.(mp3|wav|m4a|ogg)$/i.test(c)):void 0;r&&Rh(r,Vi(r));const o=[];for(const c of s){if(/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i.test(c))continue;const l=rt(c);if(/\.(mp3|wav|m4a|aac|ogg|opus|flac|mp4|webm)$/i.test(c)){const d=document.createElement(/\.(mp4|webm)$/i.test(c)?"video":"audio");d.preload="auto",d.src=l,o.push(d)}else{const d=new Image;d.src=l,o.push(d)}}return()=>{for(const c of o)try{c.src=""}catch{}}},[n,e])}function _w(n,e){D.useEffect(()=>{if(!n)return;const t=[n.rounds[e],n.rounds[e+1]].filter(s=>!!s);if(t.length===0)return;const i=[...Ip({id:n.id,rounds:t})];return Dp(i),()=>Fp(i)},[n,e])}export{Dw as HostScreen,Lp as stopAllMedia};
