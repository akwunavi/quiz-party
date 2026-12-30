const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MazeRound-DkL9M2Ol.js","assets/index-CaZFbFRG.js","assets/vendor-BbIxR9j-.js","assets/index-Dd9YAgx2.css","assets/teamColors-DpbgaOkN.js","assets/index-BZTutii7.js","assets/localPin-DkJiSnQz.js","assets/pollLoop-D5qyQDFL.js","assets/teamColors-BoOT--UU.css","assets/answerTimeout-Dosxz8Iq.js","assets/answerTimeout-CbPaeoeV.css","assets/JeopardyRound-CHp7lDiM.js","assets/jeopardyActions-CPRi8rTy.js","assets/MelStar-Duz9FqbR.js","assets/shell-Cr5cfJep.js","assets/shell-DbFvJ6M2.css","assets/JeopardyRound-CmkwPFco.css","assets/snippetRecovery-t1d9-New.js","assets/useMazeAutoJudge-DzELicSi.js","assets/duelView-CHAJyU6f.js","assets/mazeView-CF0NT1ZY.js","assets/DuelRound-ZUoVajei.js","assets/useEnsureDuelSeed-ZSTsSHoS.js"])))=>i.map(i=>d[i]);
import{j as a,s as bt,i as zh,a as Gh,b as Hh,_ as Hd}from"./index-CaZFbFRG.js";import{s as $r,a as Vh,F as Wh,f as Vd,b as $h,c as Xh,d as qh,e as Wd,n as Yh,r as Kh,g as Ya,h as $d,i as Zh,j as Jh,k as Qh,l as ef,m as Xr,o as tf,p as nf,q as sf,C as rf,t as af,v as Ds,u as of,w as cf,x as lf,G as df,L as uf,y as hf,z as ff}from"./voiceStatus-BJotO0Rg.js";import{u as rn,S as Jt,d as Ft,a as Jo,b as Qo,m as rt,T as Oi,H as St,c as Xd,q as nt,e as qd,i as Tt,o as pf,f as ec,g as Rn,h as Yd,A as tc,j as Dn,k as Zi,r as Kd,l as Zd,Q as qc,n as Jd,p as ci,s as mf,t as Et,v as Hi,w as Qd,x as ys,P as eu,y as tu,z as xf,B as gf,C as _f,D as vf,E as Mf,F as yf,G as bf,I as wr,J as wf,K as qr,L as Sf,N as Yc,M as Ef,O as Tf,R as Yr,U as Fs,V as Af,W as Rf,X as Kr,Y as Zr,Z as Kc,_ as Cf,$ as Nf,a0 as Pf,a1 as ws,a2 as Lf,a3 as If,a4 as nu,a5 as Vi,a6 as nc,a7 as Df,a8 as Ff,a9 as Uf,aa as Of,ab as xs,ac as mi,ad as Bf,ae as kf,af as jf,ag as zf,ah as Gf,ai as Zc,aj as Hf,ak as Vf,al as Sr,am as Wf,an as $f,ao as Xf,ap as iu,aq as qf,ar as su,as as Yf,at as Kf,au as gs,av as Ka,aw as Zf,ax as Za,ay as Jf,az as Qf,aA as ep,aB as tp,aC as np,aD as ns,aE as ip,aF as ic,aG as sp,aH as rp,aI as ap,aJ as op,aK as ru,aL as Ja,aM as cp,aN as Jc,aO as lp}from"./teamColors-DpbgaOkN.js";import{m as dp,u as Rs,a as au,S as gn,s as Qc,R as up,B as hp,b as fp,c as pp,i as mp,t as Wi,d as sc,D as xp,e as Wn,f as gp,h as Cn,g as Or,r as ou,j as _p,k as rc,l as Er,T as ac,n as vp,o as Mp,p as yp,G as Jr,q as bp,v as wp,w as Sp,x as Ep,F as Tp,A as Ap,y as Cs,z as Rp,C as Cp,E as el,H as hi,I as Np,P as Pp,J as Lp,K as Ip,L as Dp,M as Fp,N as Up,O as Op,Q as Bp,U as kp,V as jp,W as zp,X as tl,Y as Gp,Z as Hp,_ as Vp,$ as Wp,a0 as $p,a1 as Xp,a2 as qp}from"./JeopardyRound-CHp7lDiM.js";import{r as D,a as Yp}from"./vendor-BbIxR9j-.js";import{g as tt,f as Kp,F as Zp}from"./shell-Cr5cfJep.js";import{f as cu,F as lu,u as Jp}from"./fromQuestion-ek_yxZ5U.js";import{b as Qp,B as em,R as tm,r as nm,N as Us,a as nl,c as il,i as du,d as im,T as sm,S as rm}from"./MelStar-Duz9FqbR.js";import{r as uu}from"./index-BZTutii7.js";import{m as am,b as sl,a as om,c as cm,u as hu,s as lm,p as dm,d as um,e as rl,f as hm,g as fu}from"./jeopardyActions-CPRi8rTy.js";import{u as fm,s as al,a as pm,b as mm,c as xm,R as gm}from"./useGameState-CQ5cRv7t.js";import{Q as Ss}from"./QrCode-C7ZILGrG.js";import{C as ol}from"./CrosswordView-BeIfiqgy.js";import"./localPin-DkJiSnQz.js";import"./pollLoop-D5qyQDFL.js";function oc(n,e,t=8e3,i=!1){const[s,r]=D.useState(0);return D.useEffect(()=>{if(i&&r(0),!e||n<=1)return;const o=window.setInterval(()=>r(c=>(c+1)%n),t);return()=>window.clearInterval(o)},[n,e,t,i]),s%Math.max(1,n)}function cl(n,e,t,i=6){const s=Math.max(1,Math.ceil(e/Math.max(1,i))),r=Math.max(1,Math.ceil(n/12)),o=s*r,c=t%o,l=c%s,u=Math.floor(c/s);return{count:o,page:c,rowStart:Math.floor(u*n/r),rowEnd:Math.floor((u+1)*n/r),colStart:Math.floor(l*e/s),colEnd:Math.floor((l+1)*e/s)}}function pu(n,e,t,i=6){const{count:s}=cl(n,e,0,i),r=oc(s,t,8e3,!0);return cl(n,e,t?r:0,i)}const bs=n=>String(Math.round(n*100)/100).replace(".",",").replace("-","−"),mu=n=>n;function xu({page:n,count:e}){return e>1?a.jsxs("span",{className:"th-fin-page",children:[n+1," / ",e]}):null}function cc(){return a.jsx("section",{className:"th-fin-scene th-fin-empty",children:a.jsx("p",{className:"th-fin-notice",children:"Команды ещё не зарегистрированы"})})}function lc({pack:n,rows:e,scores:t,revealed:i,round:s}){const r=n.rounds.flatMap((w,E)=>!w.off_scoreboard&&(s===void 0||E<=s||e.some(({team:M})=>{var T;return(T=t.get(M.id))==null?void 0:T[E]}))?[E]:[]),c=e.some(({team:w})=>w.name.length>35)?8:12,u=e.some(({team:w})=>r.some(E=>{var M;return bs(((M=t.get(w.id))==null?void 0:M[E])??0).length>4}))?3:5,h=Math.max(1,Math.ceil(r.length/u)),f=Math.ceil(e.length/c)*h,d=i>=e.length,m=oc(f,d),g=Math.max(0,e.length-i),b=d||!e.length?m:Math.floor(Math.min(e.length-1,g)/c)*h,x=Math.floor(b/h)*c,p=e.slice(x,x+c),_=b%h*u,S=r.slice(_,_+u),v=p.map(({team:w,total:E,place:M})=>[w.name,E,M,...S.map(T=>{var P;return(P=t.get(w.id))==null?void 0:P[T]})].join("|")).join(`
`),A=rn([v,b],{minScale:.55});return a.jsx(Jt,{title:s===void 0?"Финал игры":"Промежуточные итоги",label:s===void 0?"Итоговая таблица":d?"Табло открыто":"Раскрытие табло",children:e.length?a.jsxs("section",{className:"th-fin-scene th-fin-board",children:[a.jsxs("table",{ref:A,className:"th-fin-table","aria-label":"Разбивка очков по раундам",style:mu({"--th-fin-rows":Math.max(p.length,5)}),children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"th-fin-place",children:"Место"}),a.jsx("th",{className:"th-fin-name",children:"Команда"}),S.map(w=>a.jsxs("th",{title:n.rounds[w].title_lines.join(" "),children:["Р",Ft(n,w)]},w)),a.jsx("th",{className:"th-fin-total",children:"Итого"})]})}),a.jsx("tbody",{children:p.map(({team:w,total:E,place:M,shared:T},P)=>a.jsxs("tr",{"data-place":M,className:"th-fin-line","data-hidden":x+P<g,"aria-hidden":x+P<g,children:[a.jsxs("td",{className:"th-fin-place",children:[M,T&&"="]}),a.jsx("td",{className:"th-fin-name",children:w.name}),S.map(I=>{var L,U;return a.jsx("td",{children:n.rounds[I].mechanic==="wager"&&s!==void 0?"—":(n.rounds[I].mechanic==="wager"&&(((L=t.get(w.id))==null?void 0:L[I])??0)>0?"+":"")+bs(((U=t.get(w.id))==null?void 0:U[I])??0)},I)}),a.jsx("td",{className:"th-fin-total",children:bs(E)})]},w.id))})]}),a.jsx(xu,{page:b,count:f})]}):a.jsx(cc,{})})}const _m=Array.from({length:80},(n,e)=>{const t=e*Math.PI/40,i=e%2?60:62;return 80+i*Math.cos(t)+","+(80+i*Math.sin(t))}).join(" ");function gu({place:n}){return a.jsx("div",{className:"th-fin-medal","data-place":n,"aria-hidden":"true",children:a.jsxs("svg",{viewBox:"0 0 160 160",children:[a.jsx("path",{d:"M53 22 58 2 80 13 102 2 107 22 90 45H70Z",className:"th-fin-medal-ribbon"}),a.jsx("path",{d:"m64 110-22 46 21-4 9 7 11-27 12 27 9-7 21 4-23-46Z",className:"th-fin-medal-ribbon"}),a.jsx("polygon",{points:_m,className:"th-fin-medal-edge"}),a.jsx("circle",{cx:"80",cy:"80",r:"55",className:"th-fin-medal-face"}),a.jsx("circle",{cx:"80",cy:"80",r:"49",className:"th-fin-medal-line"}),a.jsx("circle",{cx:"80",cy:"80",r:"44",className:"th-fin-medal-bead"}),a.jsx("path",{d:"M61 114Q37 90 51 59M99 114Q123 90 109 59",className:"th-fin-medal-stem"}),a.jsx("path",{d:"M54 105q-18-2-14-12 9 1 17 10m-9-15q-13-7-10-15 9 4 12 13m0-14q-7-11-3-18 7 6 5 17m54 34q18-2 14-12-9 1-17 10m9-15q13-7 10-15-9 4-12 13m0-14q7-11 3-18-7 6-5 17",className:"th-fin-medal-leaves"}),a.jsx("text",{x:"80",y:"94",textAnchor:"middle",className:"th-fin-medal-rank",children:["","I","II","III"][n]})]})})}function vm(){return a.jsx("div",{className:"th-fin-confetti","aria-hidden":"true",children:Array.from({length:38},(n,e)=>a.jsx("i",{style:mu({"--th-fin-x":4+e*43%93+"%","--th-fin-y":12+e*19%66+"%","--th-fin-a":e*31%180+"deg","--th-fin-duration":1.3+e%7*.18+"s"})},e))})}function Mm({rows:n,place:e,show:t}){const i=n.filter(l=>l.place===e),s=i.some(({team:l})=>l.name.length>35)?6:8,r=Math.ceil(i.length/s),o=oc(r,!0,t&&r?Math.floor(1e4/r):6e3),c=i.slice(o*s,(o+1)*s);return i.length?a.jsxs("section",{className:"th-fin-scene th-fin-award th-fin-scenery",children:[e===1&&a.jsx(vm,{}),a.jsxs("div",{className:"th-fin-award-focus",children:[a.jsx(gu,{place:e}),a.jsx("div",{className:"th-fin-award-names","data-many":c.length>=2,children:c.map(({team:l})=>a.jsx("strong",{className:"th-fin-award-name",children:l.name},l.id))}),t&&a.jsxs("div",{className:"th-fin-award-score",children:[bs(i[0].total)," очков"]})]}),a.jsx(xu,{page:o,count:r})]}):a.jsx(cc,{})}function ym({pack:n,winners:e,step:t}){const{round:i,idx:s,team:r,score:o}=e[t],c=i.title_lines.join(" "),l=rn([c,r==null?void 0:r.name],{items:"h3,strong"});return a.jsxs("section",{className:"th-fin-scene th-fin-retro th-fin-scenery",children:[a.jsx("div",{className:"th-fin-wrap",children:a.jsxs("article",{ref:l,className:"th-fin-retro-card",children:[a.jsxs("span",{className:"th-fin-retro-marker",children:["Раунд ",Ft(n,s)]}),a.jsx("h3",{children:c}),a.jsxs("span",{className:"th-fin-retro-score",children:["Лучший результат · ",r?bs(o):"—"]}),a.jsx("strong",{className:"th-fin-award-name",children:(r==null?void 0:r.name)??"—"})]})}),a.jsx("div",{className:"th-fin-retro-progress",children:e.map((u,h)=>a.jsx("i",{"data-progress":h<t?"done":h===t?"active":"next"},u.idx))})]})}function bm({bar:n,step:e,winners:t,places:i,...s}){const r=n?i[e]:e===t.length?1:void 0;return r?a.jsx(Jt,{title:"Финал игры",label:n?["","Первое место","Второе место","Третье место"][r]:"Победители",children:a.jsx(Mm,{rows:s.rows,place:r,show:!n},r)}):!n&&t[e]?a.jsx(Jt,{title:"Финал игры",label:"Вспоминаем игру",children:s.rows.length?a.jsx(ym,{pack:s.pack,winners:t,step:e}):a.jsx(cc,{})}):a.jsx(lc,{...s})}function wm({onDone:n}){const e=D.useRef(n);return D.useEffect(()=>{e.current=n},[n]),D.useEffect(()=>{const t=window.setTimeout(()=>e.current(),5600);return()=>window.clearTimeout(t)},[]),a.jsx(Jt,{title:"Финал игры",label:"Вступление",children:a.jsxs("section",{className:"th-fin-scene th-fin-overture th-fin-scenery",children:[a.jsx(gu,{place:1}),a.jsx("p",{className:"th-fin-notice",children:"Подводим итоги"})]})})}function _u({seconds:n,total:e,counting:t=!1}){return a.jsx(Jt,{title:t?"Подсчёт":"Антракт",label:t?"Подсчёт очков":n?"Перерыв":"Звонок",seconds:n,total:e,children:a.jsxs("section",{className:"th-fin-scene th-fin-letter",children:[a.jsx("span",{className:"th-fin-hanger",children:a.jsx("img",{src:Jo("moon.webp"),alt:""})}),a.jsxs("div",{children:[a.jsx("strong",{children:t?"Считаем баллы":n?"Антракт":"Третий звонок"}),a.jsx("p",{children:t?"Жюри подводит итоги":"Возвращаемся в зал"})]})]})})}function vu({rects:n,srcs:e,fs:t,panel:i}){const s=D.useRef(null);return D.useEffect(()=>{const r=s.current.getContext("2d"),o=dp({rects:n,srcs:e,panel:i},40),c=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,1920,1080),o(r,t)};return tt.ticker.add(c),()=>tt.ticker.remove(c)},[n,e,t,i]),a.jsx("canvas",{ref:s,className:"s4-cv",width:1920,height:1080,"aria-hidden":!0})}function pr(n,e,t,i,s){const r=Math.min(i/n.w,s/n.h),o=Math.round(n.w*r),c=Math.round(n.h*r);return{x:Math.round(e-o/2),y:t,w:o,h:c}}const Sm=n=>n<60?`~${n} мин`:`~${Math.floor(n/60)} ч ${n%60?`${n%60} мин`:""}`.trim();function Em(n){var u;const e=n.slide,t=(e.body??"").split(`
`).map(h=>h.trim()).filter(Boolean),i=e.images??[],s=e.show_rounds&&n.rounds.length?n.rounds.map((h,f)=>({n:f+1,name:h.name,count:h.count})):null,r=e.show_stats&&n.stats?n.stats:null,o=r?[[r.roundsCount,"раундов"],[r.questionsCount,"вопросов"],...r.hasMiniGame?[[1,"мини-игра"]]:[],...r.musicTracks>0?[[r.musicTracks,"треков"]]:[],[Sm(r.totalMinutes),"на игру"]]:null;if(i.length>1||i.length===1&&(s||o||t.length===0))return null;const c=i.length===1&&n.image?{src:n.image.src,w:n.image.w,h:n.image.h}:null;if(i.length===1&&!c)return null;const l=t.length===0?"rstats":c?"rimg":t.length>5?"dense":"rules";return{title:(e.title??"").trim()||"ПРАВИЛА",lines:t,rounds:s,stats:o,note:((u=e.note)==null?void 0:u.trim())||null,photo:c,layout:l}}function Mu(n,e){const t=n<=8;let i=t?84:66,s=t?9:5;const r=t?200:168;if(n>12){const m=(1060-r)/n;s=m>=44?4:3,i=Math.floor(m-s)}const o=t?790:760,c=t?76:58,l=t?60:46,u=1150-o,h=e>0?Math.min(c,Math.floor(u/e)):c,f=Math.max(14,Math.min(l,h-Math.max(6,Math.round(h*.2)),i-8)),d=n>12||h<c||f<l;return{big:t,rh:i,gap:s,y0:r,brLeft:o,step:h,berry:f,custom:d,nameFs:i>=60?27:Math.max(14,Math.floor(i*.6)),medFs:Math.min(30,Math.round(i*.43)),totFs:Math.min(44,Math.round(i*.78)),berryFs:Math.min(t?32:26,Math.round(f*.56)),colFs:Math.min(24,Math.max(13,Math.round(f*.55)))}}function Tm(n,e,t){let i=n.filter(s=>s<=e).length;return t.forEach(s=>s.forEach((r,o)=>{r!==0&&o+1>i&&(i=o+1)})),Math.min(i,n.length)}function dc(n,e,t,i,s){const r=s?new Map(s.order.map((o,c)=>[o,c])):null;return n.map((o,c)=>{const l=e.get(o.team.id)??[],u=r==null?void 0:r.get(o.team.id);return{id:o.team.id,name:o.team.name,color:i(o.team.color),place:o.place,sum:o.total,scores:t.map(h=>l[h]??0),...s?{delta:u==null?0:u-c,prevIdx:u}:{}}})}function Am(n,e,t){return[...new Set(n.map(s=>s.place))].filter(s=>s<=3).sort((s,r)=>s-r).map(s=>{var o;const r=n.filter(c=>c.place===s);return{k:s-1,place:s,sum:((o=r[0])==null?void 0:o.total)??0,names:r.map(c=>({name:c.team.name,color:e(c.team.color),hue:t(c.team.color)}))}})}function Rm(n){if(n<=0)return[];const e=Math.ceil(n/6),t=Math.ceil(n/e),i=Math.min(280,Math.floor((1800-(t-1)*20)/t)),s=i+20,r=e===1?0:e===2?380:270,o=e===1?400:e===2?240:200;return Array.from({length:n},(c,l)=>{const u=Math.floor(l/t),h=l%t,f=Math.min(t,n-u*t);return{x:(n===6?60:Math.round((1920-(f*s-20))/2))+h*s,y:o+u*r,w:i}})}function Cm(n,e){return!n||!e||n===e?null:e==="finale"?"bloom":n==="lobby"&&(e==="info"||e==="intro"||e==="round_intro")?"vine":n==="info"&&e==="round_intro"?"wind":n==="round_intro"&&e==="question"?"fly":e==="scoreboard"?"petal":n==="scoreboard"&&e==="break"?"mist":null}const Tr=n=>`${String(Math.floor(Math.max(0,n)/60)).padStart(2,"0")}:${String(Math.max(0,n)%60).padStart(2,"0")}`,Qr=n=>n%10===1&&n%100!==11?"балл":n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"балла":"баллов";function Nm(n){if(n<=0)return{cols:1,rowH:84,fz:32};const e=n<=7?1:n<=16?2:3,t=Math.ceil(n/e),i=Math.min(84,Math.floor((800-(t-1)*10)/t));return{cols:e,rowH:i,fz:Math.min(32,Math.max(15,Math.round(i*.42)))}}function Pm(n){switch(n){case"crossword":return"crossword";case"jeopardy":return"jeopardy";case"melody":return"melody";case"anagram":return"anagram";case"sprint":return"sprint";case"blitz":return"blitz";case"four_pics":return"reveal";default:return"standard"}}const Lm=n=>Math.min(112,Math.floor(1500/Math.max(1,...n.map(e=>e.length)))),Im=n=>Math.max(0,...n.map(e=>e.length))>24;function Dm(n,e=20){if(!Im(n))return n;const t=[];for(const i of n){let s="";for(const r of i.split(/\s+/).filter(Boolean))s&&(s+" "+r).length>e?(t.push(s),s=r):s=s?s+" "+r:r;s&&t.push(s)}return t}const Fm="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function Um({v:n,onReady:e}){const t=n.lines,i=n.layout==="dense",s=n.layout==="rimg"&&!!n.photo,r=n.stats,o=D.useMemo(()=>({grow:[0],reveal:[0],bloom:[0],pulse:0}),[]),c=n.photo,l=D.useMemo(()=>c?[pr(c,1560,250,560,600)]:[],[c]),u=t.length>7?29:t.length>5?34:40,h=JSON.stringify(n),f=Rs(),{root:d}=au(e,(x,p)=>{x.fromTo(p(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(p(".ru-vine"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.6,ease:"power2.inOut"},.2).fromTo(p(".ru-pl"),{opacity:0,x:-24,clipPath:"inset(0 100% 0 0 round 40px)"},{opacity:1,x:0,clipPath:"inset(0 0% 0 0 round 40px)",duration:.6,stagger:i?.3:.45,ease:"power2.out"},.9);const _=.9+t.length*(i?.3:.45);x.fromTo(p(".ru-rd"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.1},.9).fromTo(p(".ru-st"),{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,stagger:.12,ease:"back.out(2)"},1.6).fromTo(p(".ru-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},_),s&&x.fromTo(o.grow,{0:0},{0:1,duration:1.1,ease:"power2.inOut"},.4).fromTo(o.reveal,{0:0},{0:1,duration:.95,ease:"power2.inOut"},1.4).fromTo(o,{pulse:0},{pulse:1.15,duration:1.1},.4)},null,[h,o]),m=[{x:60,y:30,w:1160,h:980},{x:1250,y:180,w:620,h:780}],g=t.length===0,b=s?!1:!!n.rounds;return D.useLayoutEffect(()=>{const x=d.current;if(!x)return;const p=E=>x.querySelector(E),_=p(".ru-note"),S=_?_.offsetTop-12:1060,v=p(".ru-title");if(v){v.style.fontSize=g?"170px":"";const E=p(".ru-right"),M=g&&E&&E.offsetHeight>0?E.offsetLeft:1880;let T=parseFloat(getComputedStyle(v).fontSize)||120;for(;v.offsetLeft+v.offsetWidth>M&&T>48;)T-=4,v.style.fontSize=`${T}px`}const A=p(".ru-list");if(A){A.style.setProperty("--fz",`${u}px`);let E=u;for(;A.offsetTop+A.offsetHeight>S&&E>18;)E-=1,A.style.setProperty("--fz",`${E}px`)}const w=p(".ru-right");if(w){w.style.transform="";const E=w.offsetHeight,M=S-w.offsetTop;E>M&&E>0&&(w.style.transformOrigin="0 0",w.style.transform=`scale(${Math.max(.4,M/E).toFixed(3)})`)}},[h,u,f,g,d]),a.jsxs(gn,{rects:m,n:null,rootRef:d,cls:`s5 ru ru-${n.layout}`,children:[a.jsx("h1",{className:"ru-title",style:g?{fontSize:170,top:330}:void 0,children:n.title.split("").map((x,p)=>a.jsx("span",{className:"ch",children:x===" "?" ":x},p))}),!g&&a.jsx("svg",{className:"ru-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:a.jsx("path",{className:"ru-vine",d:"M 66 190 C 40 330 96 450 60 620 S 96 880 70 1010"})}),!g&&a.jsx("ol",{className:"ru-list",style:{"--fz":`${u}px`},children:t.map((x,p)=>a.jsxs("li",{className:"ru-pl",children:[a.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:Fm})}),a.jsx("span",{className:"idx",children:String(p+1).padStart(2,"0")}),a.jsx("span",{className:"t",children:x})]},p))}),a.jsxs("div",{className:`ru-right${s?" img":""}`,children:[b&&n.rounds&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"ru-h",children:"Раунды вечера"}),a.jsx("ul",{className:"ru-rounds",children:n.rounds.map((x,p)=>a.jsxs("li",{className:"ru-rd",children:[a.jsx("b",{children:x.n}),a.jsx("span",{children:x.name}),x.count>0&&a.jsxs("em",{children:[x.count," вопр."]})]},p))})]}),r&&a.jsx("div",{className:"ru-stats",children:r.map(([x,p],_)=>a.jsxs("div",{className:"ru-st",children:[a.jsx("b",{className:String(x).length>5?"sm":"",children:x}),a.jsx("span",{children:p})]},_))})]}),s&&c&&a.jsxs(a.Fragment,{children:[a.jsx(vu,{rects:l,srcs:[c.src],fs:o}),c.caption&&a.jsx("div",{className:"ru-cap",style:{left:l[0].x,width:l[0].w,top:l[0].y+l[0].h+28},children:c.caption})]}),n.note&&a.jsx("div",{className:"ru-note",children:n.note})]})}const Om={crossword:"#ffd98a",standard:"#7ff2d8",jeopardy:"#c9b6ff",melody:"#8fc8ff",anagram:"#ffc27a"},Bm={sprint:{cls:"spA",emblem:fp},blitz:{cls:"bz bzC",mood:"calm",emblem:hp},reveal:{cls:"rv rvA",emblem:up}};function km({id:n}){if(n==="crossword")return a.jsxs("svg",{className:"em em-cw",viewBox:"0 0 290 270",width:"270","aria-hidden":!0,children:[a.jsx("path",{className:"vn vh",d:"M 4 184 L 284 184"}),a.jsx("path",{className:"vn vv",d:"M 90 14 L 90 262"}),[..."РОМАН"].map((c,l)=>a.jsxs("g",{className:"ce r",transform:`translate(${14+l*50} 162)`,children:[a.jsx("rect",{width:44,height:44,rx:"6"}),a.jsx("text",{x:44/2,y:44/2+1,children:c})]},"r"+l)),[..."ГЕРОЙ"].map((c,l)=>l===3?null:a.jsxs("g",{className:"ce c",transform:`translate(64 ${12+l*50})`,children:[a.jsx("rect",{width:44,height:44,rx:"6"}),a.jsx("text",{x:44/2,y:44/2+1,children:c})]},"c"+l))]});if(n==="standard")return a.jsx("svg",{className:"em em-q",viewBox:"0 40 220 220",width:"180","aria-hidden":!0,children:a.jsx("g",{transform:"translate(110 222)",children:a.jsxs("g",{className:"qb",children:[Array.from({length:8},(i,s)=>a.jsx("g",{transform:`rotate(${s*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-22",rx:"9",ry:"20"})},s)),a.jsx("circle",{r:"8"})]})})});if(n==="jeopardy")return a.jsx("svg",{className:"em em-jp",viewBox:"0 0 260 260",width:"240","aria-hidden":!0,children:a.jsxs("g",{transform:"translate(130 130)",children:[[["100",-45],["200",45],["300",135],["400",225]].map(([i,s],r)=>a.jsx("g",{transform:`rotate(${s})`,children:a.jsxs("g",{className:"jpt","data-i":r,children:[a.jsx("path",{d:"M 0 -26 C -34 -50 -38 -98 0 -112 C 38 -98 34 -50 0 -26 Z"}),a.jsx("g",{transform:"translate(0 -72)",children:a.jsx("text",{textAnchor:"middle",dominantBaseline:"middle",style:{transform:`rotate(${-s}deg)`},children:i})})]})},r)),a.jsx("circle",{r:"24",className:"jpc"})]})});if(n==="melody")return a.jsxs("svg",{className:"em em-ml",viewBox:"0 0 290 240",width:"270","aria-hidden":!0,children:[a.jsx("path",{className:"ms",d:"M 14 44 C 90 6 200 6 276 46"}),[60,145,230].map((i,s)=>a.jsx("g",{transform:`translate(${i} ${30+(s===1?-4:6)})`,children:a.jsxs("g",{className:"bell","data-i":s,children:[a.jsx("path",{className:"bs",d:"M 0 0 L 0 26"}),a.jsx("path",{className:"bc",d:"M -34 96 C -30 60 -18 34 0 30 C 18 34 30 60 34 96 C 20 90 -20 90 -34 96 Z"}),a.jsx("circle",{className:"bk",cy:"102",r:"7"})]})},s)),[[40,150],[250,120],[150,180]].map(([i,s],r)=>a.jsx("text",{className:"nt",x:i,y:s,"data-i":r,children:"♪"},r))]});const e="ЛЕТО",t=[2,0,3,1];return a.jsxs("svg",{className:"em em-an",viewBox:"0 0 270 230",width:"250","aria-hidden":!0,children:[[...e].map((i,s)=>a.jsx("path",{className:"cup",d:`M ${16+s*62} 168 C ${16+s*62+4} 196 ${16+s*62+22} 206 ${16+s*62+28} 206 C ${16+s*62+36} 206 ${16+s*62+52} 196 ${16+s*62+56} 168 C ${16+s*62+40} 178 ${16+s*62+16} 178 ${16+s*62} 168 Z`},s)),[...e].map((i,s)=>a.jsx("g",{transform:`translate(${44+s*62} 120)`,children:a.jsxs("g",{className:"sd","data-o":t[s],"data-i":s,children:[a.jsx("circle",{r:"25"}),a.jsx("text",{y:"2",children:i})]})},s))]})}function jm(n,e,t){mp(n,e);const i=.9;t==="crossword"&&n.fromTo(e(".em .vn"),{strokeDashoffset:300,opacity:1},{strokeDashoffset:0,duration:.9,stagger:.25,ease:"power2.out"},i).fromTo(e(".em .ce.r"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.3).fromTo(e(".em .ce.c"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.9),t==="standard"&&n.fromTo(e(".em .qb"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},i+.2),t==="jeopardy"&&n.fromTo(e(".em .jpt"),{scale:0,opacity:0},{scale:1,opacity:1,svgOrigin:"0 0",duration:.5,stagger:.18,ease:"back.out(2)"},i).to(e('.em .jpt[data-i="1"]'),{y:-22,duration:.6,ease:"sine.inOut",yoyo:!0,repeat:1},i+1.2),t==="melody"&&n.fromTo(e(".em .bell"),{rotation:-26,opacity:0},{rotation:0,opacity:1,svgOrigin:"0 0",duration:1.2,stagger:.25,ease:"elastic.out(1,0.35)"},i).fromTo(e(".em .nt"),{opacity:0,y:14},{opacity:1,y:-16,duration:.7,stagger:.2},i+.8),t==="anagram"&&n.fromTo(e(".em .sd"),{y:-150,opacity:0},{y:0,opacity:1,duration:.7,stagger:.16,ease:"bounce.out"},i).fromTo(e(".em .cup"),{opacity:0},{opacity:1,duration:.4,stagger:.1},i-.2)}function zm({kind:n,intro:e,onReady:t}){const i=Bm[n],s=Dm(e.titleLines),r=Lm(s),o=`${n}|${JSON.stringify(e)}`,c=Rs(),{root:l}=au(t,(h,f)=>jm(h,f,n),null,[o]);D.useLayoutEffect(()=>{const h=l.current;if(!h)return;const f=h.querySelector(".s1-intro-main"),d=h.querySelector(".s1-intro-title"),m=h.querySelector(".s1-intro-rules");m&&Qc([...m.querySelectorAll(".t")],()=>m.offsetTop+m.offsetHeight<=1050,22);const g=m?m.offsetLeft:1880,b=()=>Math.max(0,...[...(d==null?void 0:d.querySelectorAll(".ln"))??[]].map(x=>[...x.children].reduce((p,_)=>p+_.offsetWidth,0)));f&&d&&Qc([d],()=>{const x=f.offsetLeft+f.clientWidth/2,p=i?Math.min(b(),f.clientWidth):b();return x+p/2<=g&&x-p/2>=20&&f.offsetTop+f.offsetHeight<=1050},40)},[o,c,l,i]);const u=a.jsx(pp,{intro:s===e.titleLines?e:{...e,titleLines:s},emblem:i?i.emblem:a.jsx(km,{id:n})});return i?a.jsx(gn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:i.cls,moodOverride:i.mood,children:u}):a.jsx(gn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:`rv ri ri-${n}`,children:a.jsx("div",{style:{"--acc":Om[n],"--tfs":`${r}px`},children:u})})}const Gm="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",Hm=["","gold","silver","bronze"];function Vm({v:n,rootRef:e,reveal:t}){const{rows:i,flip:s,cols:r}=n,o=i.length,c=r.length,l=Mu(o,c),{big:u,rh:h,gap:f,y0:d,custom:m}=l,g=Array.from({length:c},(w,E)=>Math.max(0,...i.map(M=>M.scores[E]??0))),b=t!==void 0,x=w=>!b||w>=o-t,p=Rs(),_=i.map(w=>{var E;return w.name+(((E=w.secret)==null?void 0:E.delta)??"")}).join("|");D.useLayoutEffect(()=>{const w=e.current;w&&w.querySelectorAll(".bd-nm").forEach(E=>{E.style.fontSize=m?`${l.nameFs}px`:"";let M=parseFloat(getComputedStyle(E).fontSize)||27;for(;E.offsetHeight>h-4&&M>12;)M-=1,E.style.fontSize=`${M}px`})},[_,h,m,l.nameFs,p,e]);const S=[{x:200,y:20,w:1520,h:1040}],v=i.map((w,E)=>E>0&&w.place>0&&i[E-1].place===w.place?E:-1).filter(w=>w>=0),A=w=>m?w:void 0;return a.jsxs(gn,{rects:S,n:null,rootRef:e,cls:`s5 bd bd-${n.kind}${u?" big":""}${b?" bd-game":""}${b&&t>=o?" all-in":""}`,children:[a.jsxs("div",{className:"bd-title",children:[a.jsx("b",{children:n.title}),a.jsx("span",{children:n.sub})]}),a.jsxs("div",{className:"bd-colh",style:{top:d-40},children:[r.map((w,E)=>a.jsx("i",{className:E===c-1&&s?"last":"",style:{left:m?l.brLeft+E*l.step:(u?790:760)+E*(u?76:58),width:m?l.berry:u?60:46,...m?{fontSize:l.colFs}:{}},children:w},E)),a.jsx("em",{children:"Σ"})]}),i.map((w,E)=>{var T,P;const M=w.delta??0;return a.jsxs("div",{className:`bd-row${w.place>0&&w.place<=3?" pod p"+w.place:""}${b&&x(E)?" is-in":""}`,"data-i":E,style:{top:d+E*(h+f),height:h,...m?{"--rh":`${h}px`}:{}},children:[a.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:Gm})}),a.jsx("span",{className:`bd-med ${Hm[w.place]??""}`,style:A({fontSize:l.medFs}),children:w.place||"·"}),a.jsx("span",{className:"bd-chip",style:M===0?{visibility:"hidden",...A({fontSize:Math.min(22,Math.round(h*.55))})}:A({fontSize:Math.min(22,Math.round(h*.55))}),children:M>0?`▲ ${M}`:`▼ ${-M}`}),a.jsxs("span",{className:"bd-nm",style:{color:w.color},children:[w.name,((T=w.secret)==null?void 0:T.delta)&&" · "+w.secret.delta]}),a.jsx("span",{className:"bd-brs",style:A({left:l.brLeft,gap:l.step-l.berry}),children:Array.from({length:c},(I,L)=>{const U=w.scores[L]??0;return a.jsx("i",{className:`bd-bry${U===g[L]&&g[L]>0?" best":""}${U===0?" z":""}${s&&L===c-1?" last":""}`,style:A({width:l.berry,height:l.berry,fontSize:l.berryFs}),children:U},L)})}),a.jsx("span",{className:"bd-tot",style:A({fontSize:l.totFs}),children:s?a.jsxs(a.Fragment,{children:[a.jsx("b",{className:"a",children:w.prevSum??w.sum}),a.jsx("b",{className:"b",children:w.sum})]}):a.jsx("b",{children:(P=w.secret)!=null&&P.hidden?"?":w.sum})})]},w.id)}),v.map(w=>a.jsxs("svg",{className:`bd-knot${b&&x(w-1)?" is-in":""}`,style:{top:d+w*(h+f)-f-12,...m?{width:Math.min(70,h+4)}:{}},viewBox:"0 0 60 30","aria-hidden":!0,children:[a.jsx("path",{d:"M 6 4 C 20 4 18 26 30 26 C 42 26 40 4 54 4"}),a.jsx("circle",{cx:"30",cy:"15",r:"6"})]},w))]})}function is({hue:n,o:e=1}){const t=`hsl(${n} 55% 74%)`,i=`hsl(${n} 40% 28%)`;return a.jsxs("svg",{className:"lb-fl",viewBox:"-90 -82 180 250","aria-hidden":!0,children:[a.jsx("path",{className:"stem",d:"M 0 56 C -10 100 10 130 0 164"}),a.jsx("path",{className:"lf",d:"M 0 112 C -30 100 -50 112 -56 126 C -34 130 -14 126 0 112 Z"}),a.jsx("path",{className:"lf",d:"M 0 128 C 30 114 50 124 58 138 C 34 144 14 140 0 128 Z"}),a.jsx("g",{transform:"translate(0 0)",children:a.jsxs("g",{className:"bl",style:{transform:`scale(${e})`},children:[Array.from({length:8},(s,r)=>a.jsx("g",{transform:`rotate(${r*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-36",rx:"19",ry:"38",style:{fill:t,stroke:i}})},r)),a.jsx("circle",{r:"17",className:"ct"})]})})]})}const Os=n=>Math.sin(n*91.7+13.1)*43758.5453%1,Wm=[32,352,205,150,270,12,185,48,320,95,228,0],ll=(n,e)=>n.length?n[e%n.length]:Wm[e%12];function $m(n,e,t,i){const s=t.state;s==="last"&&n.fromTo(e(".fl-lab, .fl-q"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6,stagger:.15},.2).fromTo(e(".fl-ans .l"),{opacity:0,scale:.25,y:40},{opacity:1,scale:1,y:0,duration:.55,stagger:.13,ease:"back.out(2)"},1.1).fromTo(e(".fl-vine"),{strokeDashoffset:1200},{strokeDashoffset:0,duration:1.6,ease:"power1.inOut"},2).fromTo(e(".fl-dawn"),{opacity:0},{opacity:1,duration:2.4,ease:"power1.in"},2.4).fromTo(e(".fl-go"),{opacity:0,x:-20},{opacity:1,x:0,duration:.6},3.4),s==="antic"&&(n.fromTo(e(".fl-bud"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.6,stagger:.07,ease:"back.out(1.6)"},.2).fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.6).fromTo(e(".fl-orb"),{x:0,y:0,opacity:0},{opacity:1,x:r=>0*r,duration:.01},.8),e(".fl-orb").forEach((r,o)=>{const c=o/30*Math.PI*2,l=520+o%5*60;n.fromTo(r,{x:Math.cos(c)*l,y:Math.sin(c)*l*.5},{x:0,y:0,duration:2.6,ease:"power2.in"},1+o%10*.08)}),n.fromTo(e(".fl-pod"),{scale:.7},{scale:1.1,duration:3,ease:"power2.in"},1).fromTo(e(".fl-pod"),{rotation:-3},{rotation:3,duration:.12,yoyo:!0,repeat:15,ease:"none"},2.6).fromTo(e(".fl-flash"),{opacity:0},{opacity:.9,duration:.5,yoyo:!0,repeat:1},4.2)),s==="medals"&&(i===void 0?[2,1,0]:[i]).forEach((o,c)=>{const l=.5+c*1.5;n.fromTo(e(`.fl-md[data-k="${o}"] .stem`),{scaleY:0},{scaleY:1,duration:.7,ease:"power2.out",transformOrigin:"50% 100%"},l).fromTo(e(`.fl-md[data-k="${o}"] .bl`),{scale:.2},{scale:1,svgOrigin:"0 0",duration:.9,ease:"back.out(1.8)"},l+.5).fromTo(e(`.fl-md[data-k="${o}"] .disc, .fl-md[data-k="${o}"] .nm, .fl-md[data-k="${o}"] .pt`),{opacity:0,y:14},{opacity:1,y:0,duration:.55,stagger:.12},l+1.1)}),s==="retro"&&t.cards.forEach((r,o)=>{if(i!==void 0&&o!==i)return;const c=i===void 0?o:0;n.fromTo(e(`.fl-rc[data-i="${o}"]`),{opacity:0,y:40,scale:.9},{opacity:1,y:0,scale:1,duration:.6,ease:"back.out(1.5)"},.4+c*.7).fromTo(e(`.fl-rc[data-i="${o}"] .win`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.5},.8+c*.7)}),s==="winner"&&n.fromTo(e(".fl-rays"),{opacity:0,rotation:-30},{opacity:1,rotation:0,duration:2,ease:"power2.out"},.1).fromTo(e(".fl-big .stem"),{scaleY:0},{scaleY:1,duration:.8,ease:"power2.out",transformOrigin:"50% 100%"},.3).fromTo(e(".fl-big .bl"),{scale:.15},{scale:1,svgOrigin:"0 0",duration:1.6,ease:"back.out(1.5)"},.9).fromTo(e(".fl-w1"),{opacity:0,y:-14},{opacity:1,y:0,duration:.7},2).fromTo(e(".fl-w2 .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.04,ease:"back.out(1.8)"},2.3).fromTo(e(".fl-w3"),{opacity:0},{opacity:1,duration:.7},3.2).fromTo(e(".fl-pet"),{opacity:0,y:-80},{opacity:.95,y:r=>120+r%7*120,rotation:r=>r%2?160:-160,duration:3.4,stagger:.07,ease:"sine.out"},2.2),s==="party"&&(n.fromTo(e(".fl-lant"),{y:1200,opacity:0},{y:0,opacity:1,duration:3.6,stagger:.12,ease:"power2.out"},.2).fromTo(e(".fl-th .ch"),{opacity:0,y:36,rotation:-7},{opacity:1,y:0,rotation:0,duration:.6,stagger:.05,ease:"back.out(1.8)"},1).fromTo(e(".fl-pod3 > *"),{opacity:0,y:14},{opacity:1,y:0,duration:.5,stagger:.2},2.4),e(".fl-fw").forEach((r,o)=>n.fromTo(r,{scale:0,opacity:1},{scale:1,duration:1.1,ease:"power2.out"},1.2+o*.5).to(r,{opacity:0,duration:1.2},1.9+o*.5))),s==="break"&&n.fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.2).fromTo(e(".fl-clock"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:.8,ease:"back.out(1.6)"},.6)}const ea=n=>n.split("").map((e,t)=>a.jsx("span",{className:"ch",children:e===" "?" ":e},t));function Xm({v:n,rootRef:e}){const t=n.state,i=t==="winner"||t==="party"||t==="medals"||t==="last",s="hues"in n?n.hues:[],r=s.join(","),o=D.useMemo(()=>Array.from({length:46},(h,f)=>({x:120+Math.abs(Os(f))*1680,d:Math.abs(Os(f+7))*3,s:.6+Math.abs(Os(f+3))*.9,h:ll(s,f),y:90+Math.abs(Os(f+11))*880})),[r]),c=Rs(),l=JSON.stringify(n);D.useLayoutEffect(()=>{const h=e.current;if(!h)return;h.querySelectorAll(".fl-md").forEach(d=>{const m=d.querySelector(".nm"),g=d.querySelector(".pt");if(!m||!g)return;m.style.fontSize="";let b=parseFloat(getComputedStyle(m).fontSize)||38;for(;m.offsetTop+m.offsetHeight+50>1070&&b>16;)b-=2,m.style.fontSize=`${b}px`;const x=m.offsetTop+m.offsetHeight+8;g.offsetTop<x&&(g.style.top=`${x}px`)});const f=h.querySelector(".fl-w2");if(f){const d=f.style.fontSize;let m=parseFloat(d)||100;const g=f.querySelector(":scope > div")?[...f.querySelectorAll(":scope > div")]:[f],b=()=>Math.max(0,...g.map(x=>[...x.querySelectorAll(":scope > .ch")].reduce((p,_)=>p+_.offsetWidth,0)));for(;(b()>f.clientWidth||f.offsetHeight>170)&&m>30;)m-=4,f.style.fontSize=`${m}px`}},[l,c,e]);const u=[{x:300,y:200,w:1400,h:700}];return a.jsxs(gn,{rects:u,n:null,rootRef:e,cls:`s5 fl fl-${t}`,moodOverride:i?"warning":void 0,children:[n.state==="last"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-dawn"}),a.jsxs("div",{className:"fl-lab",style:{left:120,width:1500,top:120},children:["Последний ответ · раунд ",n.round," · вопрос ",n.q," из ",n.of]}),a.jsx("div",{className:"fl-q",style:{left:120,width:1500,top:180},children:n.text}),a.jsx("div",{className:"fl-ans",style:{left:120,width:1500,top:380},children:n.answer.toUpperCase().split("").map((h,f)=>a.jsx("span",{className:"l",children:h},f))}),a.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:a.jsx("path",{className:"fl-vine",d:"M 220 740 C 520 790 760 700 1020 750 S 1500 800 1780 740"})}),a.jsx("div",{className:"fl-go",children:"Подводим итоги →"})]}),n.state==="antic"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:90},children:n.title??"Подводим итоги"}),a.jsx("div",{className:"fl-t2",style:{left:300,width:1500,top:190},children:n.sub??"Скоро объявим победителей"}),n.hues.map((h,f)=>{const d=f/n.hues.length*Math.PI*2-Math.PI/2;return a.jsx("div",{className:"fl-bud",style:{left:1100+Math.cos(d)*640-40,top:590+Math.sin(d)*300-40},children:a.jsx(is,{hue:h,o:.38})},f)}),a.jsx("div",{className:"fl-pod",style:{left:1010,top:490},children:a.jsx(is,{hue:46,o:.5})}),Array.from({length:30},(h,f)=>a.jsx("i",{className:"fl-orb",style:{left:1091,top:581}},f)),a.jsx("div",{className:"fl-flash"}),n.clock&&a.jsx("div",{className:"fl-clock fl-clock-sm",children:n.clock})]}),n.state==="medals"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:50},children:"Награждение"}),n.slots.map(h=>{var b;const[f,d]=[[1100,250],[560,330],[1640,420]][h.k]??[1100,250],m=["gold","silver","bronze"][h.k],g=h.names.length>1||h.names.some(x=>x.name.length>20);return a.jsxs("div",{className:"fl-md","data-k":h.k,style:{left:f-200,top:0,width:400},children:[a.jsx("div",{className:"stem",style:{left:197,top:d+90,height:720-d}}),a.jsx("div",{className:"fl-fw1",style:{left:100,top:d-100},children:a.jsx(is,{hue:((b=h.names[0])==null?void 0:b.hue)??46,o:1})}),a.jsx("div",{className:`disc ${m}`,style:{left:160,top:d-10},children:h.place}),a.jsx("div",{className:"nm",style:{top:800,color:h.names.length===1?h.names[0].color:void 0},children:h.names.length===1?h.names[0].name:h.names.map((x,p)=>a.jsx("div",{style:{color:x.color},children:x.name},p))}),a.jsxs("div",{className:"pt",style:{top:800+(g?118:70)},children:[h.sum," ",Qr(h.sum)]})]},h.k)})]}),n.state==="retro"&&(()=>{const h=Rm(n.cards.length),f=n.cards.length!==6,d=[...new Set(h.map(m=>m.y))];return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:d.length>1?40:60},children:"Победители раундов"}),a.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:d.map(m=>a.jsx("path",{className:"fl-limb",d:"M 70 380 C 500 340 1400 420 1850 360",transform:m!==400?`translate(0 ${m-400})`:void 0},m))}),n.cards.map((m,g)=>{var b,x;return g>=(n.shown??n.cards.length)?null:a.jsxs("div",{className:"fl-rc","data-i":g,style:{left:h[g].x,top:h[g].y,...f&&h[g].w!==280?{width:h[g].w}:{},...d.length>2?{minHeight:230}:{}},children:[a.jsx("i",{className:"cord"}),a.jsx("b",{className:"rn",children:m.n}),a.jsx("span",{className:"rname",children:m.name}),a.jsx("span",{className:"win",style:{color:(b=m.team)==null?void 0:b.color},children:((x=m.team)==null?void 0:x.name)??"—"}),a.jsxs("em",{children:[m.pts," ",Qr(m.pts)]})]},g)})]})})(),n.state==="winner"&&a.jsxs(a.Fragment,{children:[a.jsx("svg",{className:"fl-rays",viewBox:"-960 -540 1920 1080","aria-hidden":!0,children:Array.from({length:16},(h,f)=>a.jsx("path",{d:"M 0 0 L -60 -1200 L 60 -1200 Z",transform:`rotate(${f*22.5})`},f))}),a.jsx("div",{className:"fl-w1",style:{left:300,width:1500,top:60},children:n.names.length>1?"ПОБЕДИТЕЛИ":"ПОБЕДИТЕЛЬ"}),a.jsxs("div",{className:"fl-big",style:{left:770,top:150},children:[a.jsx("div",{className:"stem"}),a.jsx(is,{hue:46,o:1})]}),a.jsx("div",{className:"fl-w2",style:{left:300,width:1500,top:700,fontSize:n.names.length>1||n.names.some(h=>h.name.length>20)?64:100},children:n.names.length===1?ea(n.names[0].name):n.names.map((h,f)=>a.jsx("div",{children:ea(h.name)},f))}),a.jsxs("div",{className:"fl-w3",style:{left:300,width:1500,top:880},children:[n.sum," ",Qr(n.sum)]}),o.map((h,f)=>a.jsx("i",{className:"fl-pet",style:{left:h.x,top:-40,"--h":h.h,transform:`scale(${h.s})`}},f))]}),n.state==="party"&&a.jsxs(a.Fragment,{children:[Array.from({length:5},(h,f)=>a.jsx("div",{className:"fl-fw",style:{left:260+f*350,top:180+f%2*150},children:Array.from({length:14},(d,m)=>a.jsx("i",{style:{transform:`rotate(${m*25.7}deg) translateY(-110px)`,background:Wi(ll(s,f*3+m))}},m))},f)),o.slice(0,26).map((h,f)=>a.jsx("div",{className:"fl-lant",style:{left:h.x,top:h.y,transform:`scale(${h.s*.9})`},children:a.jsx(is,{hue:h.h,o:1})},f)),a.jsx("div",{className:"fl-th",style:{left:300,width:1500,top:380},children:ea("Спасибо за игру!")}),a.jsx("div",{className:"fl-pod3",style:{left:300,width:1500,top:560},children:n.top.map((h,f)=>a.jsxs("span",{style:{color:h.color},children:[a.jsx("b",{children:f+1}),h.name]},f))})]}),n.state==="break"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:210,width:1500,top:150},children:"Перерыв"}),a.jsx("div",{className:"fl-t2",style:{left:210,width:1500,top:270},children:n.sub}),a.jsx("div",{className:"fl-clock",children:n.clock})]})]})}const Bs=n=>Math.abs(Math.sin(n*91.7+13.1)*43758.5453%1),qm=()=>Array.from({length:40},(n,e)=>({y:60+Bs(e)*960,d:Bs(e+5)*.5,s:.7+Bs(e+9),r:Bs(e+3)*360}));function Ym({state:n,bits:e}){return a.jsxs(a.Fragment,{children:[n==="vine"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tr-veil"}),a.jsx("svg",{className:"tr-vine",viewBox:"0 0 1920 1080","aria-hidden":!0,children:Array.from({length:7},(t,i)=>a.jsx("path",{d:`M ${130+i*280} -20 C ${60+i*280} 260 ${230+i*280} 420 ${130+i*280} 560 S ${60+i*280} 860 ${150+i*280} 1100`},i))})]}),n==="wind"&&e.slice(0,26).map((t,i)=>a.jsx("i",{className:"tr-leaf",style:{top:t.y,transform:`scale(${t.s})`}},i)),n==="fly"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tr-flash"}),Array.from({length:36},(t,i)=>a.jsx("i",{className:"tr-orb",style:{left:960,top:540}},i))]}),n==="petal"&&e.map((t,i)=>a.jsx("i",{className:"tr-pet",style:{top:t.y-140,"--h":i*37%360}},i)),n==="mist"&&[0,1,2,3].map(t=>a.jsx("div",{className:"tr-fog",style:{top:t*270}},t)),n==="bloom"&&a.jsxs("svg",{className:"tr-iris",viewBox:"-300 -300 600 600","aria-hidden":!0,children:[Array.from({length:8},(t,i)=>a.jsx("g",{transform:`rotate(${i*45})`,children:a.jsx("ellipse",{className:"p",cx:"0",cy:"-150",rx:"60",ry:"150"})},i)),a.jsx("circle",{r:"46",fill:"#f0c055"})]})]})}function Km(n,e,t,i){t==="vine"&&n.set(e(".tr-vine path"),{strokeDashoffset:0},0).set(e(".tr-veil"),{opacity:1},0).to(e(".tr-vine path"),{strokeDashoffset:-1400,duration:.7,stagger:.06,ease:"power2.in"},.1).to(e(".tr-veil"),{opacity:0,duration:.5},.2),t==="wind"&&n.fromTo(e(".tr-leaf"),{x:-400,opacity:0,rotation:s=>s*40},{x:2400,opacity:1,rotation:s=>s*40+540,duration:1.5,stagger:.03,ease:"power1.inOut"},0),t==="fly"&&(e(".tr-orb").forEach((s,r)=>n.fromTo(s,{x:0,y:0,opacity:1,scale:.4},{x:Math.cos(r)*(300+r%7*120),y:Math.sin(r)*(200+r%5*90),scale:1.2,duration:.9,ease:"power2.out"},0).to(s,{opacity:0,duration:.6},.8)),n.fromTo(e(".tr-flash"),{opacity:.95},{opacity:0,duration:.45},0)),t==="petal"&&n.fromTo(e(".tr-pet"),{x:-200,opacity:0},{x:s=>2100+s%4*80,opacity:1,y:s=>i[s].y+140,rotation:s=>i[s].r+500,duration:1.7,stagger:.025,ease:"sine.inOut"},0),t==="mist"&&n.set(e(".tr-fog"),{xPercent:0},0).to(e(".tr-fog"),{xPercent:110,duration:.8,stagger:.1,ease:"power2.in"},.1),t==="bloom"&&n.set(e(".tr-iris"),{scale:1,rotation:50},0).to(e(".tr-iris"),{scale:3.2,opacity:0,rotation:90,duration:.8,ease:"power2.out"},0)}function Zm({kind:n,onDone:e}){const t=D.useRef(null),i=D.useMemo(qm,[]),s=D.useRef(e);return s.current=e,D.useLayoutEffect(()=>{const r=tt.utils.selector(t),o=tt.timeline({onComplete:()=>s.current()});return Km(o,r,n,i),()=>{o.kill()}},[n,i]),a.jsx("div",{ref:t,className:`s5 tr tr-ov tr-${n}`,"aria-hidden":!0,children:a.jsx(Ym,{state:n,bits:i})})}const yu=n=>{n.tl.play()};function Jm({view:n}){return a.jsx("div",{className:"fo-screen",children:a.jsx(Um,{v:n,onReady:yu})})}function Qm({kind:n,intro:e}){return a.jsx("div",{className:"fo-screen",children:a.jsx(zm,{kind:n,intro:e,onReady:yu})})}function uc({view:n,reveal:e,flipKey:t}){const i=D.useRef(null);sc(i,"in",(u,h)=>{u.fromTo(h(".bd-title"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6},.1).fromTo(h(".bd-colh"),{opacity:0},{opacity:1,duration:.5},.4)});const s=n.rows.length,r=s>0&&e>=s,o=Mu(s,n.cols.length),c=D.useRef(null),l=D.useRef(n.rows);return l.current=n.rows,D.useLayoutEffect(()=>{if(!r||!t||c.current===t||!i.current||(c.current=t,typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const u=tt.utils.selector(i),h=tt.timeline({delay:.6});l.current.forEach((f,d)=>{const m=((f.prevIdx??d)-d)*(o.rh+o.gap);m&&h.fromTo(u(`.bd-row[data-i="${d}"]`),{y:m},{y:0,duration:1.3,ease:"power3.inOut",clearProps:"transform"},0)})},[r,t]),a.jsx("div",{className:"fo-screen",children:a.jsx(Vm,{v:n,rootRef:i,reveal:e})})}function Bi({view:n,step:e,only:t,onClick:i}){const s=D.useRef(null),r=D.useRef(n);return r.current=n,sc(s,e,(o,c)=>$m(o,c,r.current,t)),a.jsx("div",{className:"fo-screen",onClick:i,children:a.jsx(Xm,{v:n,rootRef:s})})}function e0({hues:n,onDone:e}){const t=D.useRef(e);return t.current=e,D.useEffect(()=>{const i=setTimeout(()=>t.current(),5600);return()=>clearTimeout(i)},[]),a.jsx(Bi,{view:{state:"antic",hues:n},step:"antic"})}function t0({num:n,paper:e,startedAt:t,seconds:i,teams:s}){const r=D.useRef(null),o=Qo(t,i,!0);sc(r,"in",(f,d)=>{f.fromTo(d(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(d(".at5-sub"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},.5).fromTo(d(".at5-timer"),{clipPath:"inset(100% -40% 0 -40%)"},{clipPath:"inset(0% -40% 0 -40%)",duration:1.3,ease:"power2.out"},.2).fromTo(d(".at5-t"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.05},.8)});const c=Nm((s==null?void 0:s.length)??0),l=Rs(),u=(s??[]).map(f=>f.name).join("|");D.useLayoutEffect(()=>{var f;(f=r.current)==null||f.querySelectorAll(".at5-t .nm").forEach(d=>{d.style.fontSize="";const m=d.parentElement;let g=parseFloat(getComputedStyle(d).fontSize)||30;for(;d.offsetHeight>m.clientHeight-6&&g>12;)g-=1,d.style.fontSize=`${g}px`})},[u,l,c.rowH,c.fz]);const h=e?"Сдавайте бланки":"Отвечайте!";return a.jsx("div",{className:"fo-screen",children:a.jsxs(gn,{rects:e?[{x:560,y:160,w:800,h:880}]:[{x:60,y:30,w:600,h:1e3},{x:680,y:220,w:1200,h:830}],n:t?o.left:null,rootRef:r,cls:`s5 ru at5${e?" paper":""}`,children:[a.jsx("h1",{className:"ru-title",children:h.split("").map((f,d)=>a.jsx("span",{className:"ch",children:f===" "?" ":f},d))}),a.jsxs("div",{className:"at5-sub",children:["Раунд ",n," · ",e?"передайте бланки ведущему":"капитаны отправляют ответы с телефонов"]}),a.jsx("div",{className:"at5-timer",children:a.jsx(xp,{n:o.left,total:i,size:e?420:380,seeds:24,stem:e?530:585})}),s&&a.jsx("ul",{className:"at5-teams",style:{gridTemplateColumns:`repeat(${c.cols}, 1fr)`,gridAutoRows:c.rowH,"--fz":`${c.fz}px`},children:s.map(f=>a.jsxs("li",{className:`at5-t${f.done?" done":""}`,children:[a.jsx("span",{className:"nm",style:{color:f.color},children:f.name}),a.jsxs("em",{children:[f.got,"/",f.total]})]},f.id))})]})})}function n0({q:n,roundName:e,qno:t,seconds:i}){const s=D.useMemo(()=>cu(n,rt,""),[n.id,n.question_text,JSON.stringify(n.media),JSON.stringify(n.answer)]);return a.jsx("div",{className:"fo-screen",children:a.jsx(lu,{q:s,roundName:e,qno:t,startedAt:null,seconds:i,reveal:!1,calm:!0,from:"D"})})}function i0({on:n,phase:e}){const t=D.useRef(e),[i,s]=D.useState(null);D.useLayoutEffect(()=>{const o=n?Cm(t.current,e):null;t.current=e,o&&(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches||s(c=>({kind:o,n:((c==null?void 0:c.n)??0)+1})))},[n,e]);const r=D.useCallback(()=>s(null),[]);return!n||!i?null:a.jsx(Zm,{kind:i.kind,onDone:r},i.n)}function fi(n){if(!Number.isFinite(n))return"0";const e=Math.round(n*100)/100;return String(Object.is(e,-0)?0:e)}function s0(n){if(n==null||!Number.isFinite(n))return null;const e=Math.round(n*100)/100;return e===0?{text:"0",kind:"zero"}:e>0?{text:`+${fi(e)}`,kind:"up"}:{text:`−${fi(-e)}`,kind:"dn"}}const r0=n=>n<=5?"l":n<=10?"m":"s";function a0(n){return{cols:2,perCol:Math.max(1,Math.ceil(n/2))}}function o0(n){const e=n.slice(0,3),t=n.slice(3),i=e.length===3?[e[1],e[0],e[2]]:e.length===2?[e[1],e[0]]:e;return{podium:e,rest:t,podiumOrder:i,size:r0(n.length),list:a0(t.length)}}function c0({value:n,ms:e}){const[t,i]=D.useState(n),s=D.useRef(n);return D.useEffect(()=>{var h;const r=s.current,o=typeof window<"u"&&((h=window.matchMedia)==null?void 0:h.call(window,"(prefers-reduced-motion: reduce)").matches);if(n==null||r==null||o||r===n){s.current=n,i(n);return}const c=performance.now();let l=0;const u=()=>{const f=Math.min(1,(performance.now()-c)/e),d=f>=1?n:Math.round(r+(n-r)*(1-Math.pow(1-f,2)));s.current=d,i(d),f<1&&(l=requestAnimationFrame(u))};return l=requestAnimationFrame(u),()=>cancelAnimationFrame(l)},[n,e]),a.jsx(a.Fragment,{children:t==null?"?":fi(t)})}function l0({name:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.12),max:Math.max(12,t*.6)}}});return D.useLayoutEffect(()=>{const t=e.current,i=t==null?void 0:t.closest(".bkf-row");if(!t||!i)return;const s=()=>i.toggleAttribute("data-two",t.offsetHeight>parseFloat(getComputedStyle(t).lineHeight)*1.5);s();const r=new ResizeObserver(s);return r.observe(t),()=>r.disconnect()},[n]),a.jsx("span",{className:"bkf-nmbox",children:a.jsx("span",{className:"bkf-nm",ref:e,children:n})})}function d0({name:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.1),max:Math.max(12,t*.6)}}});return a.jsx("span",{className:"bkf-tnbox",children:a.jsx("span",{className:"bkf-tnm",ref:e,children:n})})}const u0=Array.from({length:10},(n,e)=>e);function h0({team:n,r:e,depth:t}){const i={"--slot":e.slot%t,"--page":Math.floor(e.slot/t),"--f":e.frac};return a.jsxs("div",{className:"bkf-row","data-tone":e.tone,"data-drum":e.drum?"1":void 0,style:i,children:[a.jsx("span",{className:"bkf-rk",children:e.rank??"·"}),a.jsxs("div",{className:"bkf-fill",children:[a.jsxs("span",{className:"bkf-art","aria-hidden":"true",children:[a.jsx("span",{className:"bkf-capl"}),a.jsx("span",{className:"bkf-mid",children:u0.map(s=>a.jsx("i",{},s))}),a.jsx("span",{className:"bkf-capr"})]}),a.jsx(Oi,{className:"bkf-mark",icon:n.icon,color:n.color}),a.jsx(l0,{name:n.name}),e.delta&&a.jsxs("span",{className:`bkf-delta ${e.delta.kind}`,children:[e.delta.text,e.delta.sub&&a.jsx("small",{children:e.delta.sub})]},e.delta.key),a.jsx("span",{className:"bkf-sc",children:a.jsx(c0,{value:e.score,ms:Wh.grow})})]})]})}function f0({text:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(14,t*.3),max:Math.max(20,t*.8)}}});return a.jsx("div",{className:"bkf-labelbox",children:a.jsx("h2",{className:"bkf-label",ref:e,children:n||" "})})}function p0({plan:n,step:e,teams:t,onDone:i,actions:s}){const r=D.useMemo(()=>new Map(t.map(S=>[S.id,S])),[t]),o=bu(n,e,i),c=n.teamIds.length,l=c>18,u=l?Math.ceil(c/2):c,h=pu(n.table.rows.length,n.table.cols.length,o.table,10),f=n.table.rows.slice(h.rowStart,h.rowEnd),d=n.table.cols.slice(h.colStart,h.colEnd),m=S=>fi(S).replace(/[.,]/g,"").length*.6+.55,g=Math.max(2.4,...f.flatMap(S=>S.parts.slice(h.colStart,h.colEnd).map(m))),b=Math.max(3,...f.map(S=>m(S.total))),x=o.table&&h.count>1?`${o.label} · ${h.page+1} / ${h.count}`:o.label,p=n.steps[Math.min(e,n.steps.length-1)].kind==="race"||o.table,_=c<=6?"l":c<=8?"m":"s";return a.jsxs("div",{className:"host-screen bkr-screen bkf-screen","data-teams":c,"data-size":_,"data-table":o.table?"1":void 0,"data-flash":o.flash?"1":void 0,children:[a.jsx("span",{className:"bkf-vig","data-on":o.vig?"1":void 0,"aria-hidden":"true"}),o.flash&&a.jsx("span",{className:"bkf-flash","aria-hidden":"true"}),p&&a.jsx(f0,{text:x}),a.jsx("div",{className:"bkf-pips","aria-hidden":"true",children:o.pips.map((S,v)=>a.jsx("span",{className:`bkf-pip ${S.state}`,children:S.state==="secret"?"?":S.label},v))}),a.jsxs("div",{className:"bkf-stage","data-spread":l||void 0,style:{"--n":u},children:[a.jsx("div",{className:"bkf-rows","data-hidden":o.table?"1":void 0,children:n.teamIds.map(S=>{const v=r.get(S);return v?a.jsx(h0,{team:v,depth:u,r:o.rows[S]},S):null})}),a.jsx("div",{className:"bkf-tblwrap","data-on":o.table?"1":void 0,children:a.jsxs("table",{className:"bkf-table","data-cols":d.length,style:{"--n":f.length+1,"--cell-fit":`${58/Math.max(1,d.length)/g}cqw`,"--total-fit":`${12/b}cqw`},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"n",children:"КОМАНДА"}),d.map(S=>a.jsxs("th",{children:["Р",S.num]},S.idx)),a.jsx("th",{className:"t",children:"ИТОГО"})]})}),a.jsx("tbody",{children:f.map(S=>{const v=r.get(S.id);return a.jsxs("tr",{className:n.place.get(S.id)===1?"w":void 0,children:[a.jsx("td",{className:"n",children:a.jsxs("span",{className:"bkf-tn",children:[v&&a.jsx(Oi,{className:"bkf-tmark",icon:v.icon,color:v.color}),a.jsx(d0,{name:(v==null?void 0:v.name)??""})]})}),S.parts.slice(h.colStart,h.colEnd).map((A,w)=>a.jsx("td",{className:S.best[h.colStart+w]?"best":void 0,children:fi(A)},w)),a.jsx("td",{className:"t",children:fi(S.total)})]},S.id)})})]})})]}),a.jsx(St,{children:s})]})}function bu(n,e,t){const[i,s]=D.useState(()=>$r(n,e)),r=D.useRef(t);return r.current=t,D.useLayoutEffect(()=>{const o=Vh(n,e);s($r(n,e));const c=o.frames.map(l=>window.setTimeout(()=>s(l),l.at));return c.push(window.setTimeout(()=>r.current(e),o.durationMs)),()=>c.forEach(l=>window.clearTimeout(l))},[n,e]),n.teamIds.every(o=>i.rows[o])?i:$r(n,e)}function hc(n){return n>15?" rows-16":n>13?" rows-14":n>11?" rows-12":n>9?" rows-10":n>6?" rows-7":""}function m0({pack:n,teams:e,plan:t,gameState:i,newGame:s}){const{game_id:r,round_number:o,question_index:c}=i,l=Vd(i),u=(l==null?void 0:l.epoch)??0,h=$h(t),f=D.useMemo(()=>t,[h]),d=Xh(f,c),m=!!(l!=null&&l.auto),g=(l==null?void 0:l.gapSec)??15,b=Xd(),[x,p]=D.useState(null),_=D.useCallback(T=>p({step:T,sig:h,at:bt()}),[h]);D.useEffect(()=>{p(null)},[d,h]),D.useEffect(()=>{var O,q;if(!x||x.step!==d||x.sig!==h)return;const T=qh(f,d,m);if(T.kind!=="auto")return;const P=((O=f.steps[d])==null?void 0:O.kind)==="race"&&((q=f.steps[d+1])==null?void 0:q.kind)==="veil"?T.delayMs:g*1e3,I=Math.max(x.at,bt());let L,U=!1;const k=()=>{const W=Zh(I,P,bt());if(W>0){L=setTimeout(k,Math.min(W,1e3));return}$d({game_id:r,round_number:o,question_index:c,phase:"finale",finaleEpoch:u},d+1,()=>U).catch(nt)};return L=setTimeout(k,Math.min(P,1e3)),()=>{U=!0,clearTimeout(L)}},[f,h,x,d,c,m,g,r,o,u]);const S=D.useRef(0),v=Wd(i),A=f.steps.length-1,w=Yh(f,d),E=Kh(f,d,(x==null?void 0:x.step)===d&&x.sig===h),M=a.jsxs(a.Fragment,{children:[d<A&&a.jsx("button",{className:"ghost",onClick:()=>{confirm("Пропустить анимацию и сразу показать итоговую таблицу?")&&Ya({...v,question_index:void 0},A).catch(nt)},children:"⏭ Закончить сразу"}),w&&a.jsx("button",{onClick:()=>{if(E&&Date.now()-S.current>6e3){S.current=Date.now(),b.show("Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.");return}Ya(v,d+1).catch(nt)},children:w}),d>=A&&s,a.jsx(qd,{text:b.text})]});return n.theme!=="ny_book"?a.jsx(x0,{pack:n,plan:f,step:d,onDone:_,teams:e,actions:M}):a.jsx(p0,{plan:f,step:d,onDone:_,actions:M,teams:e.map(T=>({id:T.id,name:T.name,color:T.color,icon:T.icon}))})}function x0({pack:n,teams:e,plan:t,step:i,onDone:s,actions:r}){var v,A;const o=bu(t,i,s),c=n.theme!=="theatre"&&!Tt(n.theme),l=pu(t.finalOrder.length,t.table.cols.length,c&&o.table),u=rn([t,o,l.page],{minScale:.3}),h=(A=(v=Object.values(o.rows).find(w=>{var E;return!w.drum&&((E=w.delta)==null?void 0:E.sub)}))==null?void 0:v.delta)==null?void 0:A.sub,f=o.label||(o.flash?t.finalOrder.filter(w=>t.place.get(w)===1).length>1?"Победители игры":"Победитель игры":h?`Тайный победитель · ${h}`:"Тайный победитель"),d=w=>Math.round(w*100)/100,m=new Map(e.map(w=>[w.id,w])),g=o.table?t.finalOrder:[...t.teamIds].sort((w,E)=>o.rows[w].slot-o.rows[E].slot),b=g.flatMap(w=>{var I;const E=m.get(w);if(!E)return[];const M=o.rows[w],T=o.table?t.place.get(w):M.rank,P=o.table?t.total.get(w):M.score;return[{team:E,place:T??0,total:d(P??0),shared:o.table&&g.some(L=>L!==w&&t.place.get(L)===T),delta:M.drum?"…":((I=M.delta)==null?void 0:I.text)??"",hidden:P==null}]}),x=new Map((o.table?t.table.rows:[]).map(w=>[w.id,t.scoredIdx.reduce((E,M,T)=>(E[M]=d(w.parts[T]),E),[])])),p=a.jsx(St,{children:r});if(n.theme==="theatre")return o.table?a.jsxs(a.Fragment,{children:[a.jsx(lc,{rows:b,scores:x,pack:n,revealed:b.length}),p]}):a.jsxs(a.Fragment,{children:[a.jsx(Jt,{title:"Финал игры",label:f,children:a.jsx("section",{className:"th-fin-scene th-fin-board",children:a.jsxs("table",{ref:u,className:"th-fin-table th-secret-live",style:{"--th-fin-rows":Math.max(5,b.length)},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"th-fin-place",children:"Место"}),a.jsx("th",{className:"th-fin-name",children:"Команда"}),a.jsx("th",{children:"Баллы"}),a.jsx("th",{children:"Итого"})]})}),a.jsx("tbody",{children:b.map(w=>a.jsxs("tr",{className:"th-fin-line","data-place":w.place,children:[a.jsx("td",{className:"th-fin-place",children:w.place||"·"}),a.jsx("td",{className:"th-fin-name",children:w.team.name}),a.jsx("td",{children:w.delta}),a.jsx("td",{children:w.hidden?"?":w.total})]},w.team.id))})]})})}),p]});if(Tt(n.theme)){const w=o.table?t.scoredIdx:[],E=dc(b,x,w,Wn);return a.jsxs(a.Fragment,{children:[a.jsx(uc,{reveal:E.length,flipKey:null,view:{kind:"final",title:"Финал игры",sub:f,flip:!1,cols:w.map(M=>Ft(n,M)),rows:E.map((M,T)=>({...M,secret:o.table?void 0:{hidden:b[T].hidden,delta:b[T].delta}}))}}),p]})}const _=o.table?b.slice(l.rowStart,l.rowEnd):b,S=t.table.cols.slice(l.colStart,l.colEnd);return a.jsxs("div",{className:"host-screen grid-bg fin-screen secret-results",children:[a.jsxs("div",{className:"mono-tag",children:[f,o.table&&l.count>1&&` · ${l.page+1} / ${l.count}`]}),a.jsx("div",{className:"fin-breakdown",children:a.jsx("div",{className:"fin-table-wrap",children:a.jsxs("table",{ref:u,className:`fin-table${hc(_.length)}`,style:{"--half":Math.ceil(_.length/2)},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),o.table?S.map(w=>a.jsxs("th",{children:["Р",w.num]},w.idx)):a.jsx("th",{children:"Баллы"}),a.jsx("th",{children:"Σ"})]})}),a.jsx("tbody",{children:_.map(w=>a.jsxs("tr",{className:`fin-row is-in${w.place===1?" fin-first":""}`,style:{"--tc":w.team.color},children:[a.jsx("td",{className:"fin-pos",children:w.place||"·"}),a.jsx("td",{className:"secret-name",children:a.jsx("span",{className:"sb-name",children:w.team.name})}),o.table?S.map(E=>{var M;return a.jsx("td",{children:(M=x.get(w.team.id))==null?void 0:M[E.idx]},E.idx)}):a.jsx("td",{children:w.delta}),a.jsx("td",{children:a.jsx("b",{children:w.hidden?"?":w.total})})]},w.team.id))})]})})}),p]})}function wu(n,e=!0){var i,s;const t=((i=n.settings)==null?void 0:i.finale_music)??((s=n.settings)==null?void 0:s.bg_music);D.useEffect(()=>{if(!e||!t)return;let r,o=!1;const c=()=>{if(o||document.hidden||r&&!r.paused)return;r||(r=Rn(),r.src=rt(t),r.loop=!0,r.volume=.55);const u=r;u.play().then(()=>{o&&u.pause()}).catch(()=>{})},l=pf(()=>{o=!0});return document.addEventListener("visibilitychange",c),c(),()=>{o=!0,document.removeEventListener("visibilitychange",c),l(),r&&ec(r)}},[t,e])}const g0={1:["#f6d56a","#b8861b","#7b5410"],2:["#eef2f6","#9aa7b4","#5b6671"],3:["#ecae7a","#a8612c","#6b3a17"]};function Su({place:n}){const[e,t,i]=g0[n],s=`fm${n}`;let r="";for(let o=0;o<10;o++){const c=o*Math.PI/5-Math.PI/2,l=o%2?7:17;r+=`${o?"L":"M"}${(50+Math.cos(c)*l).toFixed(1)} ${(54+Math.sin(c)*l).toFixed(1)}`}return a.jsxs("svg",{className:`fin-medal m${n}`,viewBox:"0 0 100 124","aria-hidden":"true",children:[a.jsx("defs",{children:a.jsxs("radialGradient",{id:s,cx:"35%",cy:"30%",children:[a.jsx("stop",{offset:"0",stopColor:e}),a.jsx("stop",{offset:".6",stopColor:t}),a.jsx("stop",{offset:"1",stopColor:i})]})}),a.jsx("path",{d:"M30 56 L18 120 L40 108 L50 123 L60 108 L82 120 L70 56Z",fill:"#b3263a",stroke:"#7a1626",strokeWidth:"2"}),a.jsx("circle",{cx:"50",cy:"48",r:"40",fill:`url(#${s})`,stroke:i,strokeWidth:"3"}),a.jsx("circle",{cx:"50",cy:"48",r:"31",fill:"none",stroke:"rgba(255,255,255,.55)",strokeWidth:"2"}),a.jsx("path",{d:`${r}Z`,transform:"translate(0 -6)",fill:"rgba(255,255,255,.92)"})]})}const dl=["🥇","🥈","🥉"];function Qa({theme:n,place:e}){return n==="classic"?a.jsx(_0,{place:e}):n==="potter"?a.jsx(M0,{place:e}):n==="new_year"?a.jsx(v0,{place:e}):n==="ny_book"?a.jsx(Su,{place:e>=1&&e<=3?e:3}):a.jsx("span",{className:"award-emoji",children:dl[e-1]??dl[2]})}function _0({place:n}){return a.jsxs("div",{className:`award-hex p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"ah-orbit"}),a.jsx("span",{className:"ah-face",children:a.jsx("b",{children:n})})]})}function v0({place:n}){return a.jsxs("div",{className:`award-bauble p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"ab-cap"}),a.jsxs("span",{className:"ab-ball",children:[a.jsx("span",{className:"ab-shine"}),a.jsx("b",{children:n})]})]})}function M0({place:n}){return a.jsxs("div",{className:`award-merlin p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"am-ribbon"}),a.jsxs("span",{className:"am-disc",children:[a.jsx("span",{className:"am-shine"}),a.jsx("b",{children:n})]})]})}function Ar({theme:n}){return n==="new_year"?a.jsx("div",{className:"title-deco",children:"🎄 ❄ 🎁 ❄ 🎄"}):n==="potter"?a.jsx("div",{className:"title-deco mg-glow",children:"✧ ◆ ✦ ◆ ✧"}):null}function y0(n){const e=n.join(" ").split(/\s+/).filter(Boolean);return Math.min(20,e.reduce((t,i)=>Math.max(t,i.length),0))}const Tn=D.forwardRef(function({theme:e,lines:t},i){const s=y0(t),r=t.join(`
`),o=gp(r,e==="classic"),c=e==="classic"?o.split(`
`):t;if(e!=="new_year")return a.jsx("h1",{ref:i,className:"neon-title title-anim","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((u,h)=>a.jsxs("span",{style:h===t.length-1&&t.length>1?{color:"var(--accent)"}:{},children:[c[h]??u,a.jsx("br",{})]},h))});let l=0;return a.jsx("h1",{ref:i,className:"neon-title","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((u,h)=>a.jsx("span",{style:{display:"block"},children:[...u].map((f,d)=>f===" "?a.jsx("span",{children:" "},d):a.jsx("span",{className:"ny-letter",style:{animationDelay:`${.06*l++}s`},children:f},d))},h))})});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fc="185",b0=0,ul=1,w0=2,mr=1,S0=2,_s=3,qn=0,Vt=1,En=2,Nn=0,ki=1,xi=2,hl=3,fl=4,E0=5,ri=100,T0=101,A0=102,R0=103,C0=104,N0=200,P0=201,L0=202,I0=203,eo=204,to=205,D0=206,F0=207,U0=208,O0=209,B0=210,k0=211,j0=212,z0=213,G0=214,no=0,io=1,so=2,$i=3,ro=4,ao=5,oo=6,co=7,Eu=0,H0=1,V0=2,mn=0,Tu=1,Au=2,Ru=3,Cu=4,Nu=5,Pu=6,Lu=7,Iu=300,gi=301,Xi=302,ta=303,na=304,Br=306,lo=1e3,An=1001,uo=1002,Pt=1003,W0=1004,ks=1005,Ut=1006,ia=1007,li=1008,qt=1009,Du=1010,Fu=1011,Es=1012,pc=1013,_n=1014,fn=1015,Ln=1016,mc=1017,xc=1018,Ts=1020,Uu=35902,Ou=35899,Bu=1021,ku=1022,sn=1023,In=1026,di=1027,ju=1028,gc=1029,_i=1030,_c=1031,vc=1033,xr=33776,gr=33777,_r=33778,vr=33779,ho=35840,fo=35841,po=35842,mo=35843,xo=36196,go=37492,_o=37496,vo=37488,Mo=37489,Rr=37490,yo=37491,bo=37808,wo=37809,So=37810,Eo=37811,To=37812,Ao=37813,Ro=37814,Co=37815,No=37816,Po=37817,Lo=37818,Io=37819,Do=37820,Fo=37821,Uo=36492,Oo=36494,Bo=36495,ko=36283,jo=36284,Cr=36285,zo=36286,$0=3200,Go=0,X0=1,Vn="",Zt="srgb",Nr="srgb-linear",Pr="linear",it="srgb",wi=7680,pl=519,q0=512,Y0=513,K0=514,Mc=515,Z0=516,J0=517,yc=518,Q0=519,ml=35044,xl="300 es",pn=2e3,As=2001;function ex(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tx(){const n=Lr("canvas");return n.style.display="block",n}const gl={};function _l(...n){const e="THREE."+n.shift();console.log(e,...n)}function zu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=zu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=zu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){const e=n.join(" ");e in gl||(gl[e]=!0,ke(...n))}function nx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const ix={[no]:io,[so]:oo,[ro]:co,[$i]:ao,[io]:no,[oo]:so,[co]:ro,[ao]:$i};class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,Ho=180/Math.PI;function Ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function sx(n,e){return(n%e+e)%e}function ra(n,e,t){return(1-t)*n+t*e}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Dc=class Dc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dc.prototype.isVector2=!0;let Ke=Dc;class Ji{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,c){let l=i[s+0],u=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],m=r[o+1],g=r[o+2],b=r[o+3];if(f!==b||l!==d||u!==m||h!==g){let x=l*d+u*m+h*g+f*b;x<0&&(d=-d,m=-m,g=-g,b=-b,x=-x);let p=1-c;if(x<.9995){const _=Math.acos(x),S=Math.sin(_);p=Math.sin(p*_)/S,c=Math.sin(c*_)/S,l=l*p+d*c,u=u*p+m*c,h=h*p+g*c,f=f*p+b*c}else{l=l*p+d*c,u=u*p+m*c,h=h*p+g*c,f=f*p+b*c;const _=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=_,u*=_,h*=_,f*=_}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const c=i[s],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=c*g+h*f+l*m-u*d,e[t+1]=l*g+h*d+u*f-c*m,e[t+2]=u*g+h*m+c*d-l*f,e[t+3]=h*g-c*f-l*d-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,l=Math.sin,u=c(i/2),h=c(s/2),f=c(r/2),d=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+u*m*g,this._y=u*m*f-d*h*g,this._z=u*h*g+d*m*f,this._w=u*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+u*m*g,this._y=u*m*f-d*h*g,this._z=u*h*g-d*m*f,this._w=u*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-u*m*g,this._y=u*m*f+d*h*g,this._z=u*h*g+d*m*f,this._w=u*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-u*m*g,this._y=u*m*f+d*h*g,this._z=u*h*g-d*m*f,this._w=u*h*f+d*m*g;break;case"YZX":this._x=d*h*f+u*m*g,this._y=u*m*f+d*h*g,this._z=u*h*g-d*m*f,this._w=u*h*f-d*m*g;break;case"XZY":this._x=d*h*f-u*m*g,this._y=u*m*f-d*h*g,this._z=u*h*g+d*m*f,this._w=u*h*f+d*m*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],c=t[5],l=t[9],u=t[2],h=t[6],f=t[10],d=i+c+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-u)*m,this._z=(o-s)*m}else if(i>c&&i>f){const m=2*Math.sqrt(1+i-c-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+u)/m}else if(c>f){const m=2*Math.sqrt(1+c-i-f);this._w=(r-u)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-i-c);this._w=(o-s)/m,this._x=(r+u)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,c=t._x,l=t._y,u=t._z,h=t._w;return this._x=i*h+o*c+s*u-r*l,this._y=s*h+o*l+r*c-i*u,this._z=r*h+o*u+i*l-s*c,this._w=o*h-i*c-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let l=1-t;if(c<.9995){const u=Math.acos(c),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fc=class Fc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,c=e.z,l=e.w,u=2*(o*s-c*i),h=2*(c*t-r*s),f=2*(r*i-o*t);return this.x=t+l*u+o*f-c*h,this.y=i+l*h+c*u-r*f,this.z=s+l*f+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*o-i*l,this.z=i*c-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;let J=Fc;const aa=new J,vl=new Ji,Uc=class Uc{constructor(e,t,i,s,r,o,c,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,u)}set(e,t,i,s,r,o,c,l,u){const h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[3],l=i[6],u=i[1],h=i[4],f=i[7],d=i[2],m=i[5],g=i[8],b=s[0],x=s[3],p=s[6],_=s[1],S=s[4],v=s[7],A=s[2],w=s[5],E=s[8];return r[0]=o*b+c*_+l*A,r[3]=o*x+c*S+l*w,r[6]=o*p+c*v+l*E,r[1]=u*b+h*_+f*A,r[4]=u*x+h*S+f*w,r[7]=u*p+h*v+f*E,r[2]=d*b+m*_+g*A,r[5]=d*x+m*S+g*w,r[8]=d*p+m*v+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],u=e[7],h=e[8];return t*o*h-t*c*u-i*r*h+i*c*l+s*r*u-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],u=e[7],h=e[8],f=h*o-c*u,d=c*l-h*r,m=u*r-o*l,g=t*f+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*u-h*i)*b,e[2]=(c*i-s*o)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-c*t)*b,e[6]=m*b,e[7]=(i*l-u*t)*b,e[8]=(o*t-i*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,c){const l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*c)+o+e,-s*u,s*l,-s*(-u*o+l*c)+c+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oa.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uc.prototype.isMatrix3=!0;let ze=Uc;const oa=new ze,Ml=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rx(){const n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ji("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ji("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Pr,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const qe=rx();function Pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Si;class ax{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Si===void 0&&(Si=Lr("canvas")),Si.width=e.width,Si.height=e.height;const s=Si.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Si}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pn(t[i]/255)*255):t[i]=Pn(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ox=0;class bc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(ca(s[o].image)):r.push(ca(s[o]))}else r=ca(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ax.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let cx=0;const la=new J;class Ot extends Mi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=An,s=An,r=Ut,o=li,c=sn,l=qt,u=Ot.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Ns(),this.name="",this.source=new bc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Iu;Ot.DEFAULT_ANISOTROPY=1;const Oc=class Oc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,u=l[0],h=l[4],f=l[8],d=l[1],m=l[5],g=l[9],b=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+x)<.1&&Math.abs(u+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(u+1)/2,v=(m+1)/2,A=(p+1)/2,w=(h+d)/4,E=(f+b)/4,M=(g+x)/4;return S>v&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=E/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=M/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=M/r),this.set(i,s,r,t),this}let _=Math.sqrt((x-g)*(x-g)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(f-b)/_,this.z=(d-h)/_,this.w=Math.acos((u+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oc.prototype.isVector4=!0;let pt=Oc;class lx extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new Ot(s),o=i.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new bc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends lx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gu extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dx extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ur=class Ur{constructor(e,t,i,s,r,o,c,l,u,h,f,d,m,g,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,u,h,f,d,m,g,b,x)}set(e,t,i,s,r,o,c,l,u,h,f,d,m,g,b,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=c,p[13]=l,p[2]=u,p[6]=h,p[10]=f,p[14]=d,p[3]=m,p[7]=g,p[11]=b,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ur().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),o=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*h,m=o*f,g=c*h,b=c*f;t[0]=l*h,t[4]=-l*f,t[8]=u,t[1]=m+g*u,t[5]=d-b*u,t[9]=-c*l,t[2]=b-d*u,t[6]=g+m*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,m=l*f,g=u*h,b=u*f;t[0]=d+b*c,t[4]=g*c-m,t[8]=o*u,t[1]=o*f,t[5]=o*h,t[9]=-c,t[2]=m*c-g,t[6]=b+d*c,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,m=l*f,g=u*h,b=u*f;t[0]=d-b*c,t[4]=-o*f,t[8]=g+m*c,t[1]=m+g*c,t[5]=o*h,t[9]=b-d*c,t[2]=-o*u,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,m=o*f,g=c*h,b=c*f;t[0]=l*h,t[4]=g*u-m,t[8]=d*u+b,t[1]=l*f,t[5]=b*u+d,t[9]=m*u-g,t[2]=-u,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*u,g=c*l,b=c*u;t[0]=l*h,t[4]=b-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*h,t[9]=-c*h,t[2]=-u*h,t[6]=m*f+g,t[10]=d-b*f}else if(e.order==="XZY"){const d=o*l,m=o*u,g=c*l,b=c*u;t[0]=l*h,t[4]=-f,t[8]=u*h,t[1]=d*f+b,t[5]=o*h,t[9]=m*f-g,t[2]=g*f-m,t[6]=c*h,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ux,e,hx)}lookAt(e,t,i){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Bn.crossVectors(i,$t),Bn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Bn.crossVectors(i,$t)),Bn.normalize(),js.crossVectors($t,Bn),s[0]=Bn.x,s[4]=js.x,s[8]=$t.x,s[1]=Bn.y,s[5]=js.y,s[9]=$t.y,s[2]=Bn.z,s[6]=js.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[4],l=i[8],u=i[12],h=i[1],f=i[5],d=i[9],m=i[13],g=i[2],b=i[6],x=i[10],p=i[14],_=i[3],S=i[7],v=i[11],A=i[15],w=s[0],E=s[4],M=s[8],T=s[12],P=s[1],I=s[5],L=s[9],U=s[13],k=s[2],O=s[6],q=s[10],W=s[14],ne=s[3],Z=s[7],he=s[11],pe=s[15];return r[0]=o*w+c*P+l*k+u*ne,r[4]=o*E+c*I+l*O+u*Z,r[8]=o*M+c*L+l*q+u*he,r[12]=o*T+c*U+l*W+u*pe,r[1]=h*w+f*P+d*k+m*ne,r[5]=h*E+f*I+d*O+m*Z,r[9]=h*M+f*L+d*q+m*he,r[13]=h*T+f*U+d*W+m*pe,r[2]=g*w+b*P+x*k+p*ne,r[6]=g*E+b*I+x*O+p*Z,r[10]=g*M+b*L+x*q+p*he,r[14]=g*T+b*U+x*W+p*pe,r[3]=_*w+S*P+v*k+A*ne,r[7]=_*E+S*I+v*O+A*Z,r[11]=_*M+S*L+v*q+A*he,r[15]=_*T+S*U+v*W+A*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],c=e[5],l=e[9],u=e[13],h=e[2],f=e[6],d=e[10],m=e[14],g=e[3],b=e[7],x=e[11],p=e[15],_=l*m-u*d,S=c*m-u*f,v=c*d-l*f,A=o*m-u*h,w=o*d-l*h,E=o*f-c*h;return t*(b*_-x*S+p*v)-i*(g*_-x*A+p*w)+s*(g*S-b*A+p*E)-r*(g*v-b*w+x*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10];return t*(o*h-c*u)-i*(r*h-c*l)+s*(r*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],u=e[7],h=e[8],f=e[9],d=e[10],m=e[11],g=e[12],b=e[13],x=e[14],p=e[15],_=t*c-i*o,S=t*l-s*o,v=t*u-r*o,A=i*l-s*c,w=i*u-r*c,E=s*u-r*l,M=h*b-f*g,T=h*x-d*g,P=h*p-m*g,I=f*x-d*b,L=f*p-m*b,U=d*p-m*x,k=_*U-S*L+v*I+A*P-w*T+E*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/k;return e[0]=(c*U-l*L+u*I)*O,e[1]=(s*L-i*U-r*I)*O,e[2]=(b*E-x*w+p*A)*O,e[3]=(d*w-f*E-m*A)*O,e[4]=(l*P-o*U-u*T)*O,e[5]=(t*U-s*P+r*T)*O,e[6]=(x*v-g*E-p*S)*O,e[7]=(h*E-d*v+m*S)*O,e[8]=(o*L-c*P+u*M)*O,e[9]=(i*P-t*L-r*M)*O,e[10]=(g*w-b*v+p*_)*O,e[11]=(f*v-h*w-m*_)*O,e[12]=(c*T-o*I-l*M)*O,e[13]=(t*I-i*T+s*M)*O,e[14]=(b*S-g*A-x*_)*O,e[15]=(h*A-f*S+d*_)*O,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,c=e.y,l=e.z,u=r*o,h=r*c;return this.set(u*o+i,u*c-s*l,u*l+s*c,0,u*c+s*l,h*c+i,h*l-s*o,0,u*l-s*c,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,c=t._z,l=t._w,u=r+r,h=o+o,f=c+c,d=r*u,m=r*h,g=r*f,b=o*h,x=o*f,p=c*f,_=l*u,S=l*h,v=l*f,A=i.x,w=i.y,E=i.z;return s[0]=(1-(b+p))*A,s[1]=(m+v)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(d+p))*w,s[6]=(x+_)*w,s[7]=0,s[8]=(g+S)*E,s[9]=(x-_)*E,s[10]=(1-(d+b))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ei.set(s[0],s[1],s[2]).length();const c=Ei.set(s[4],s[5],s[6]).length(),l=Ei.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qt.copy(this);const u=1/o,h=1/c,f=1/l;return Qt.elements[0]*=u,Qt.elements[1]*=u,Qt.elements[2]*=u,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=f,Qt.elements[9]*=f,Qt.elements[10]*=f,t.setFromRotationMatrix(Qt),i.x=o,i.y=c,i.z=l,this}makePerspective(e,t,i,s,r,o,c=pn,l=!1){const u=this.elements,h=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s);let g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(c===pn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(c===As)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=b,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,c=pn,l=!1){const u=this.elements,h=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s);let g,b;if(l)g=1/(o-r),b=o/(o-r);else if(c===pn)g=-2/(o-r),b=-(o+r)/(o-r);else if(c===As)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=g,u[14]=b,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ur.prototype.isMatrix4=!0;let mt=Ur;const Ei=new J,Qt=new mt,ux=new J(0,0,0),hx=new J(1,1,1),Bn=new J,js=new J,$t=new J,bl=new mt,wl=new Ji;class Yn{constructor(e=0,t=0,i=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],c=s[8],l=s[1],u=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Hu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fx=0;const Sl=new J,Ti=new Ji,Mn=new mt,zs=new J,rs=new J,px=new J,mx=new Ji,El=new J(1,0,0),Tl=new J(0,1,0),Al=new J(0,0,1),Rl={type:"added"},xx={type:"removed"},Ai={type:"childadded",child:null},da={type:"childremoved",child:null};class jt extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new J,t=new Yn,i=new Ji,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new ze}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(Al,e)}translateOnAxis(e,t){return Sl.copy(e).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(Al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zs.copy(e):zs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(rs,zs,this.up):Mn.lookAt(zs,rs,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xx),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,px),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,mx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const f=l[u];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,u=this.material.length;l<u;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){const c=o(e.geometries),l=o(e.materials),u=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(c){const l=[];for(const u in c){const h=c[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}jt.DEFAULT_UP=new J(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ui extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gx={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const c=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const b of e.hand.values()){const x=t.getJointPose(b,i),p=this._getHandJoint(u,b);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;u.inputState.pinching&&d>m+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=m-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=sx(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ha(o,r,e+1/3),this.g=ha(o,r,e),this.b=ha(o,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Vu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return qe.workingToColorSpace(Dt.copy(this),e),Math.round(Ye(Dt.r*255,0,255))*65536+Math.round(Ye(Dt.g*255,0,255))*256+Math.round(Ye(Dt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Dt.copy(this),t);const i=Dt.r,s=Dt.g,r=Dt.b,o=Math.max(i,s,r),c=Math.min(i,s,r);let l,u;const h=(c+o)/2;if(c===o)l=0,u=0;else{const f=o-c;switch(u=h<=.5?f/(o+c):f/(2-o-c),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Zt){qe.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,i=Dt.g,s=Dt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Gs);const i=ra(kn.h,Gs.h,t),s=ra(kn.s,Gs.s,t),r=ra(kn.l,Gs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new Xe;Xe.NAMES=Vu;class kr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new kr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wu extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const en=new J,yn=new J,fa=new J,bn=new J,Ri=new J,Ci=new J,Cl=new J,pa=new J,ma=new J,xa=new J,ga=new pt,_a=new pt,va=new pt;class nn{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),en.subVectors(e,t),s.cross(en);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){en.subVectors(s,t),yn.subVectors(i,t),fa.subVectors(e,t);const o=en.dot(en),c=en.dot(yn),l=en.dot(fa),u=yn.dot(yn),h=yn.dot(fa),f=o*u-c*c;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(u*l-c*h)*d,g=(o*h-c*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,i,s,r,o,c,l){return this.getBarycoord(e,t,i,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(o,bn.y),l.addScaledVector(c,bn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),va.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ga,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(e,t,i,s){return en.subVectors(i,t),yn.subVectors(e,t),en.cross(yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),en.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return nn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,c;Ri.subVectors(s,i),Ci.subVectors(r,i),pa.subVectors(e,i);const l=Ri.dot(pa),u=Ci.dot(pa);if(l<=0&&u<=0)return t.copy(i);ma.subVectors(e,s);const h=Ri.dot(ma),f=Ci.dot(ma);if(h>=0&&f<=h)return t.copy(s);const d=l*f-h*u;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ri,o);xa.subVectors(e,r);const m=Ri.dot(xa),g=Ci.dot(xa);if(g>=0&&m<=g)return t.copy(r);const b=m*u-l*g;if(b<=0&&u>=0&&g<=0)return c=u/(u-g),t.copy(i).addScaledVector(Ci,c);const x=h*g-m*f;if(x<=0&&f-h>=0&&m-g>=0)return Cl.subVectors(r,s),c=(f-h)/(f-h+(m-g)),t.copy(s).addScaledVector(Cl,c);const p=1/(x+b+d);return o=b*p,c=d*p,t.copy(i).addScaledVector(Ri,o).addScaledVector(Ci,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Vs.subVectors(this.max,as),Ni.subVectors(e.a,as),Pi.subVectors(e.b,as),Li.subVectors(e.c,as),jn.subVectors(Pi,Ni),zn.subVectors(Li,Pi),Zn.subVectors(Ni,Li);let t=[0,-jn.z,jn.y,0,-zn.z,zn.y,0,-Zn.z,Zn.y,jn.z,0,-jn.x,zn.z,0,-zn.x,Zn.z,0,-Zn.x,-jn.y,jn.x,0,-zn.y,zn.x,0,-Zn.y,Zn.x,0];return!Ma(t,Ni,Pi,Li,Vs)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,Ni,Pi,Li,Vs))?!1:(Ws.crossVectors(jn,zn),t=[Ws.x,Ws.y,Ws.z],Ma(t,Ni,Pi,Li,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wn=[new J,new J,new J,new J,new J,new J,new J,new J],tn=new J,Hs=new Ps,Ni=new J,Pi=new J,Li=new J,jn=new J,zn=new J,Zn=new J,as=new J,Vs=new J,Ws=new J,Jn=new J;function Ma(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Jn.fromArray(n,r);const c=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),u=t.dot(Jn),h=i.dot(Jn);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>c)return!1}return!0}const wt=new J,$s=new Ke;let _x=0;class zt extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_x++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ml,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class $u extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xu extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const vx=new Ps,os=new J,ya=new J;class jr{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):vx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);const t=os.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ya)),this.expandByPoint(os.copy(e.center).sub(ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Mx=0;const Kt=new mt,ba=new jt,Ii=new J,Xt=new Ps,cs=new Ps,Ct=new J;class Bt extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ex(e)?Xu:$u)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,i){return Kt.makeTranslation(e,t,i),this.applyMatrix4(Kt),this}scale(e,t,i){return Kt.makeScale(e,t,i),this.applyMatrix4(Kt),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];cs.setFromBufferAttribute(c),this.morphTargetsRelative?(Ct.addVectors(Xt.min,cs.min),Xt.expandByPoint(Ct),Ct.addVectors(Xt.max,cs.max),Xt.expandByPoint(Ct)):(Xt.expandByPoint(cs.min),Xt.expandByPoint(cs.max))}Xt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const c=t[r],l=this.morphTargetsRelative;for(let u=0,h=c.count;u<h;u++)Ct.fromBufferAttribute(c,u),l&&(Ii.fromBufferAttribute(e,u),Ct.add(Ii)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const c=[],l=[];for(let M=0;M<i.count;M++)c[M]=new J,l[M]=new J;const u=new J,h=new J,f=new J,d=new Ke,m=new Ke,g=new Ke,b=new J,x=new J;function p(M,T,P){u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,P),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,P),h.sub(u),f.sub(u),m.sub(d),g.sub(d);const I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(I),x.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(I),c[M].add(b),c[T].add(b),c[P].add(b),l[M].add(x),l[T].add(x),l[P].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let M=0,T=_.length;M<T;++M){const P=_[M],I=P.start,L=P.count;for(let U=I,k=I+L;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new J,v=new J,A=new J,w=new J;function E(M){A.fromBufferAttribute(s,M),w.copy(A);const T=c[M];S.copy(T),S.sub(A.multiplyScalar(A.dot(T))).normalize(),v.crossVectors(w,T);const I=v.dot(l[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,I)}for(let M=0,T=_.length;M<T;++M){const P=_[M],I=P.start,L=P.count;for(let U=I,k=I+L;U<k;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const s=new J,r=new J,o=new J,c=new J,l=new J,u=new J,h=new J,f=new J;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),b=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,x),c.add(h),l.add(h),u.add(h),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(c,l){const u=c.array,h=c.itemSize,f=c.normalized,d=new u.constructor(l.length*h);let m=0,g=0;for(let b=0,x=l.length;b<x;b++){c.isInterleavedBufferAttribute?m=l[b]*c.data.stride+c.offset:m=l[b]*h;for(let p=0;p<h;p++)d[g++]=u[m++]}return new zt(d,h,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const c in s){const l=s[c],u=e(l,i);t.setAttribute(c,u)}const r=this.morphAttributes;for(const c in r){const l=[],u=r[c];for(let h=0,f=u.length;h<f;h++){const d=u[h],m=e(d,i);l.push(m)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,l=o.length;c<l;c++){const u=o[c];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let f=0,d=u.length;f<d;f++){const m=u[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const h=s[u];this.setAttribute(u,h.clone(t))}const r=e.morphAttributes;for(const u in r){const h=[],f=r[u];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,h=o.length;u<h;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let yx=0;class Qi extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=ki,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=to,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eo&&(i.blendSrc=this.blendSrc),this.blendDst!==to&&(i.blendDst=this.blendDst),this.blendEquation!==ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const c in r){const l=r[c];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Sn=new J,wa=new J,Xs=new J,Gn=new J,Sa=new J,qs=new J,Ea=new J;class qu{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wa.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(wa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),c=Gn.dot(this.direction),l=-Gn.dot(Xs),u=Gn.lengthSq(),h=Math.abs(1-o*o);let f,d,m,g;if(h>0)if(f=o*l-c,d=o*c-l,g=r*h,f>=0)if(d>=-g)if(d<=g){const b=1/h;f*=b,d*=b,m=f*(f+o*d+2*c)+d*(o*f+d+2*l)+u}else d=r,f=Math.max(0,-(o*d+c)),m=-f*f+d*(d+2*l)+u;else d=-r,f=Math.max(0,-(o*d+c)),m=-f*f+d*(d+2*l)+u;else d<=-g?(f=Math.max(0,-(-o*r+c)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+u):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+u):(f=Math.max(0,-(o*r+c)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+u);else d=o>0?-r:r,f=Math.max(0,-(o*d+c)),m=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wa).addScaledVector(Xs,d),m}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const i=Sn.dot(this.direction),s=Sn.dot(Sn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),c=i-o,l=i+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,c,l;const u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(c=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(c=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,s,r){Sa.subVectors(t,e),qs.subVectors(i,e),Ea.crossVectors(Sa,qs);let o=this.direction.dot(Ea),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Gn.subVectors(this.origin,e);const l=c*this.direction.dot(qs.crossVectors(Gn,qs));if(l<0)return null;const u=c*this.direction.dot(Sa.cross(Gn));if(u<0||l+u>o)return null;const h=-c*Gn.dot(Ea);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xn extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nl=new mt,Qn=new qu,Ys=new jr,Pl=new J,Ks=new J,Zs=new J,Js=new J,Ta=new J,Qs=new J,Ll=new J,er=new J;class ht extends jt{constructor(e=new Bt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(r&&c){Qs.set(0,0,0);for(let l=0,u=r.length;l<u;l++){const h=c[l],f=r[l];h!==0&&(Ta.fromBufferAttribute(f,e),o?Qs.addScaledVector(Ta,h):Qs.addScaledVector(Ta.sub(t),h))}t.add(Qs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(Ys.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Ys,Pl)===null||Qn.origin.distanceToSquared(Pl)>(e.far-e.near)**2))&&(Nl.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(Nl),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){const x=d[g],p=o[x.materialIndex],_=Math.max(x.start,m.start),S=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let v=_,A=S;v<A;v+=3){const w=c.getX(v),E=c.getX(v+1),M=c.getX(v+2);s=tr(this,p,e,i,u,h,f,w,E,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let x=g,p=b;x<p;x+=3){const _=c.getX(x),S=c.getX(x+1),v=c.getX(x+2);s=tr(this,o,e,i,u,h,f,_,S,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){const x=d[g],p=o[x.materialIndex],_=Math.max(x.start,m.start),S=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let v=_,A=S;v<A;v+=3){const w=v,E=v+1,M=v+2;s=tr(this,p,e,i,u,h,f,w,E,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let x=g,p=b;x<p;x+=3){const _=x,S=x+1,v=x+2;s=tr(this,o,e,i,u,h,f,_,S,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function bx(n,e,t,i,s,r,o,c){let l;if(e.side===Vt?l=i.intersectTriangle(o,r,s,!0,c):l=i.intersectTriangle(s,r,o,e.side===qn,c),l===null)return null;er.copy(c),er.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(er);return u<t.near||u>t.far?null:{distance:u,point:er.clone(),object:n}}function tr(n,e,t,i,s,r,o,c,l,u){n.getVertexPosition(c,Ks),n.getVertexPosition(l,Zs),n.getVertexPosition(u,Js);const h=bx(n,e,t,i,Ks,Zs,Js,Ll);if(h){const f=new J;nn.getBarycoord(Ll,Ks,Zs,Js,f),s&&(h.uv=nn.getInterpolatedAttribute(s,c,l,u,f,new Ke)),r&&(h.uv1=nn.getInterpolatedAttribute(r,c,l,u,f,new Ke)),o&&(h.normal=nn.getInterpolatedAttribute(o,c,l,u,f,new J),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:c,b:l,c:u,normal:new J,materialIndex:0};nn.getNormal(Ks,Zs,Js,d.normal),h.face=d,h.barycoord=f}return h}class wx extends Ot{constructor(e=null,t=1,i=1,s,r,o,c,l,u=Pt,h=Pt,f,d){super(null,o,c,l,u,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Aa=new J,Sx=new J,Ex=new ze;class si{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Aa.subVectors(i,t).cross(Sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Aa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ex.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new jr,Tx=new Ke(.5,.5),nr=new J;class wc{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pn,i=!1){const s=this.planes,r=e.elements,o=r[0],c=r[1],l=r[2],u=r[3],h=r[4],f=r[5],d=r[6],m=r[7],g=r[8],b=r[9],x=r[10],p=r[11],_=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(u-o,m-h,p-g,A-_).normalize(),s[1].setComponents(u+o,m+h,p+g,A+_).normalize(),s[2].setComponents(u+c,m+f,p+b,A+S).normalize(),s[3].setComponents(u-c,m-f,p-b,A-S).normalize(),i)s[4].setComponents(l,d,x,v).normalize(),s[5].setComponents(u-l,m-d,p-x,A-v).normalize();else if(s[4].setComponents(u-l,m-d,p-x,A-v).normalize(),t===pn)s[5].setComponents(u+l,m+d,p+x,A+v).normalize();else if(t===As)s[5].setComponents(l,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);const t=Tx.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(nr.x=s.normal.x>0?e.max.x:e.min.x,nr.y=s.normal.y>0?e.max.y:e.min.y,nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zr extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Il=new mt,Vo=new qu,ir=new jr,sr=new J;class Sc extends jt{constructor(e=new Bt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,e.ray.intersectsSphere(ir)===!1)return;Il.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(Il);const c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,b=m;g<b;g++){const x=u.getX(g);sr.fromBufferAttribute(f,x),Dl(sr,x,l,s,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,b=m;g<b;g++)sr.fromBufferAttribute(f,g),Dl(sr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}}function Dl(n,e,t,i,s,r,o){const c=Vo.distanceSqToPoint(n);if(c<t){const l=new J;Vo.closestPointToPoint(n,l),l.applyMatrix4(i);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Yu extends Ot{constructor(e=[],t=gi,i,s,r,o,c,l,u,h){super(e,t,i,s,r,o,c,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ku extends Ot{constructor(e,t,i,s,r,o,c,l,u){super(e,t,i,s,r,o,c,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Ot{constructor(e,t,i=_n,s,r,o,c=Pt,l=Pt,u,h=In,f=1){if(h!==In&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,r,o,c,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ax extends qi{constructor(e,t=_n,i=gi,s,r,o=Pt,c=Pt,l,u=In){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,c,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zu extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vi extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],u=[],h=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function g(b,x,p,_,S,v,A,w,E,M,T){const P=v/E,I=A/M,L=v/2,U=A/2,k=w/2,O=E+1,q=M+1;let W=0,ne=0;const Z=new J;for(let he=0;he<q;he++){const pe=he*I-U;for(let ge=0;ge<O;ge++){const Oe=ge*P-L;Z[b]=Oe*_,Z[x]=pe*S,Z[p]=k,u.push(Z.x,Z.y,Z.z),Z[b]=0,Z[x]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(ge/E),f.push(1-he/M),W+=1}}for(let he=0;he<M;he++)for(let pe=0;pe<E;pe++){const ge=d+pe+O*he,Oe=d+pe+O*(he+1),ye=d+(pe+1)+O*(he+1),Be=d+(pe+1)+O*he;l.push(ge,Oe,Be),l.push(Oe,ye,Be),ne+=6}c.addGroup(m,ne,T),m+=ne,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gi extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:l};const u=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],m=[];let g=0;const b=[],x=i/2;let p=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(m,2));function _(){const v=new J,A=new J;let w=0;const E=(t-e)/i;for(let M=0;M<=r;M++){const T=[],P=M/r,I=P*(t-e)+e;for(let L=0;L<=s;L++){const U=L/s,k=U*l+c,O=Math.sin(k),q=Math.cos(k);A.x=I*O,A.y=-P*i+x,A.z=I*q,f.push(A.x,A.y,A.z),v.set(O,E,q).normalize(),d.push(v.x,v.y,v.z),m.push(U,1-P),T.push(g++)}b.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){const P=b[T][M],I=b[T+1][M],L=b[T+1][M+1],U=b[T][M+1];(e>0||T!==0)&&(h.push(P,I,U),w+=3),(t>0||T!==r-1)&&(h.push(I,L,U),w+=3)}u.addGroup(p,w,0),p+=w}function S(v){const A=g,w=new Ke,E=new J;let M=0;const T=v===!0?e:t,P=v===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,x*P,0),d.push(0,P,0),m.push(.5,.5),g++;const I=g;for(let L=0;L<=s;L++){const k=L/s*l+c,O=Math.cos(k),q=Math.sin(k);E.x=T*q,E.y=x*P,E.z=T*O,f.push(E.x,E.y,E.z),d.push(0,P,0),w.x=O*.5+.5,w.y=q*.5*P+.5,m.push(w.x,w.y),g++}for(let L=0;L<s;L++){const U=A+L,k=I+L;v===!0?h.push(k,k+1,U):h.push(k+1,k,U),M+=3}u.addGroup(p,M,v===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ec extends Gi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,c=Math.PI*2){super(0,e,t,i,s,r,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(e){return new Ec(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class es extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,c=Math.floor(i),l=Math.floor(s),u=c+1,h=l+1,f=e/c,d=t/l,m=[],g=[],b=[],x=[];for(let p=0;p<h;p++){const _=p*d-o;for(let S=0;S<u;S++){const v=S*f-r;g.push(v,-_,0),b.push(0,0,1),x.push(S/c),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<c;_++){const S=_+u*p,v=_+u*(p+1),A=_+1+u*(p+1),w=_+1+u*p;m.push(S,v,w),m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ir extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+c,Math.PI);let u=0;const h=[],f=new J,d=new J,m=[],g=[],b=[],x=[];for(let p=0;p<=i;p++){const _=[],S=p/i,v=o+S*c,A=e*Math.cos(v),w=Math.sqrt(e*e-A*A);let E=0;p===0&&o===0?E=.5/t:p===i&&l===Math.PI&&(E=-.5/t);for(let M=0;M<=t;M++){const T=M/t,P=s+T*r;f.x=-w*Math.cos(P),f.y=A,f.z=w*Math.sin(P),g.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),x.push(T+E,1-S),_.push(u++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const S=h[p][_+1],v=h[p][_],A=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&m.push(S,v,w),(p!==i-1||l<Math.PI)&&m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tc extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:c},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],h=[],f=[],d=new J,m=new J,g=new J;for(let b=0;b<=i;b++){const x=o+b/i*c;for(let p=0;p<=s;p++){const _=p/s*r;m.x=(e+t*Math.cos(x))*Math.cos(_),m.y=(e+t*Math.cos(x))*Math.sin(_),m.z=t*Math.sin(x),u.push(m.x,m.y,m.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(m,d).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let x=1;x<=s;x++){const p=(s+1)*b+x-1,_=(s+1)*(b-1)+x-1,S=(s+1)*(b-1)+x,v=(s+1)*b+x;l.push(p,_,v),l.push(_,S,v)}this.setIndex(l),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Yi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Fl(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){const r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kt(n){const e={};for(let t=0;t<n.length;t++){const i=Yi(n[t]);for(const s in i)e[s]=i[s]}return e}function Fl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ju(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const Cx={clone:Yi,merge:kt};var Nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nx,this.fragmentShader=Px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lx extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ti extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ix extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dx extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qu extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ra=new mt,Ul=new J,Ol=new J;class Fx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Ol.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ol),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===As||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rr=new J,ar=new Ji,ln=new J;class eh extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rr,ar,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rr,ar,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new J,Bl=new Ke,kl=new Ke;class Ht extends eh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,Bl,kl),t.subVectors(kl,Bl)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}const c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ux extends Fx{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}}class pi extends Qu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ux}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class th extends eh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nh extends Qu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Di=-90,Fi=1;class Ox extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(Di,Fi,e,t);s.layers=this.layers,this.add(s);const r=new Ht(Di,Fi,e,t);r.layers=this.layers,this.add(r);const o=new Ht(Di,Fi,e,t);o.layers=this.layers,this.add(o);const c=new Ht(Di,Fi,e,t);c.layers=this.layers,this.add(c);const l=new Ht(Di,Fi,e,t);l.layers=this.layers,this.add(l);const u=new Ht(Di,Fi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,c,l]=t;for(const u of t)this.remove(u);if(e===pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,c,l,u,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bx extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Bc=class Bc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Bc.prototype.isMatrix2=!0;let jl=Bc;function zl(n,e,t,i){const s=kx(i);switch(t){case Bu:return n*e;case ju:return n*e/s.components*s.byteLength;case gc:return n*e/s.components*s.byteLength;case _i:return n*e*2/s.components*s.byteLength;case _c:return n*e*2/s.components*s.byteLength;case ku:return n*e*3/s.components*s.byteLength;case sn:return n*e*4/s.components*s.byteLength;case vc:return n*e*4/s.components*s.byteLength;case xr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _r:case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(n,16)*Math.max(e,8)/4;case ho:case po:return Math.max(n,8)*Math.max(e,8)/2;case xo:case go:case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _o:case Rr:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ko:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cr:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kx(n){switch(n){case qt:case Du:return{byteLength:1,components:1};case Es:case Fu:case Ln:return{byteLength:2,components:1};case mc:case xc:return{byteLength:2,components:4};case _n:case pc:case fn:return{byteLength:4,components:1};case Uu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ih(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jx(n){const e=new WeakMap;function t(c,l){const u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){const h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],b=f[m];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const b=f[m];n.bufferSubData(u,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:r,update:o}}var zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,Kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dg=`#define PI 3.141592653589793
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
}`,jg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,lv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:zx,alphahash_pars_fragment:Gx,alphamap_fragment:Hx,alphamap_pars_fragment:Vx,alphatest_fragment:Wx,alphatest_pars_fragment:$x,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:Yx,batching_vertex:Kx,begin_vertex:Zx,beginnormal_vertex:Jx,bsdfs:Qx,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:ag,color_pars_fragment:og,color_pars_vertex:cg,color_vertex:lg,common:dg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:hg,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:xg,colorspace_fragment:gg,colorspace_pars_fragment:_g,envmap_fragment:vg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:yg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Ig,envmap_vertex:wg,fog_vertex:Sg,fog_pars_vertex:Eg,fog_fragment:Tg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Fg,lights_phong_fragment:Ug,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:kg,lights_fragment_begin:jg,lights_fragment_maps:zg,lights_fragment_end:Gg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Kg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:e_,morphcolor_vertex:t_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:r_,normal_fragment_maps:a_,normal_pars_fragment:o_,normal_pars_vertex:c_,normal_vertex:l_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:x_,premultiplied_alpha_fragment:g_,project_vertex:__,dithering_fragment:v_,dithering_pars_fragment:M_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:S_,shadowmap_vertex:E_,shadowmask_pars_fragment:T_,skinbase_vertex:A_,skinning_pars_vertex:R_,skinning_vertex:C_,skinnormal_vertex:N_,specularmap_fragment:P_,specularmap_pars_fragment:L_,tonemapping_fragment:I_,tonemapping_pars_fragment:D_,transmission_fragment:F_,transmission_pars_fragment:U_,uv_pars_fragment:O_,uv_pars_vertex:B_,uv_vertex:k_,worldpos_vertex:j_,background_vert:z_,background_frag:G_,backgroundCube_vert:H_,backgroundCube_frag:V_,cube_vert:W_,cube_frag:$_,depth_vert:X_,depth_frag:q_,distance_vert:Y_,distance_frag:K_,equirect_vert:Z_,equirect_frag:J_,linedashed_vert:Q_,linedashed_frag:ev,meshbasic_vert:tv,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:av,meshnormal_vert:ov,meshnormal_frag:cv,meshphong_vert:lv,meshphong_frag:dv,meshphysical_vert:uv,meshphysical_frag:hv,meshtoon_vert:fv,meshtoon_frag:pv,points_vert:mv,points_frag:xv,shadow_vert:gv,shadow_frag:_v,sprite_vert:vv,sprite_frag:Mv},we={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},hn={basic:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:kt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:kt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Xe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:kt([we.points,we.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:kt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:kt([we.common,we.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:kt([we.sprite,we.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:kt([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:kt([we.lights,we.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};hn.physical={uniforms:kt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const or={r:0,b:0,g:0},yv=new mt,sh=new ze;sh.set(-1,0,0,0,1,0,0,0,1);function bv(n,e,t,i,s,r){const o=new Xe(0);let c=s===!0?0:1,l,u,h=null,f=0,d=null;function m(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const v=_.backgroundBlurriness>0;S=e.get(S,v)}return S}function g(_){let S=!1;const v=m(_);v===null?x(o,c):v&&v.isColor&&(x(v,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(_,S){const v=m(S);v&&(v.isCubeTexture||v.mapping===Br)?(u===void 0&&(u=new ht(new vi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Yi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(sh),u.material.toneMapped=qe.getTransfer(v.colorSpace)!==it,(h!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ht(new es(2,2),new vn({name:"BackgroundMaterial",uniforms:Yi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(v.colorSpace)!==it,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,S){_.getRGB(or,Ju(n)),t.buffers.color.setClear(or.r,or.g,or.b,S,r)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),c=S,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,x(o,c)},render:g,addToRenderList:b,dispose:p}}function wv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function c(I,L,U,k,O){let q=!1;const W=f(I,k,U,L);r!==W&&(r=W,u(r.object)),q=m(I,k,U,O),q&&g(I,k,U,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(I,L,U,k),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,L,U,k){const O=k.wireframe===!0;let q=i[L.id];q===void 0&&(q={},i[L.id]=q);const W=I.isInstancedMesh===!0?I.id:0;let ne=q[W];ne===void 0&&(ne={},q[W]=ne);let Z=ne[U.id];Z===void 0&&(Z={},ne[U.id]=Z);let he=Z[O];return he===void 0&&(he=d(l()),Z[O]=he),he}function d(I){const L=[],U=[],k=[];for(let O=0;O<t;O++)L[O]=0,U[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:k,object:I,attributes:{},index:null}}function m(I,L,U,k){const O=r.attributes,q=L.attributes;let W=0;const ne=U.getAttributes();for(const Z in ne)if(ne[Z].location>=0){const pe=O[Z];let ge=q[Z];if(ge===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),pe===void 0||pe.attribute!==ge||ge&&pe.data!==ge.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(I,L,U,k){const O={},q=L.attributes;let W=0;const ne=U.getAttributes();for(const Z in ne)if(ne[Z].location>=0){let pe=q[Z];pe===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor));const ge={};ge.attribute=pe,pe&&pe.data&&(ge.data=pe.data),O[Z]=ge,W++}r.attributes=O,r.attributesNum=W,r.index=k}function b(){const I=r.newAttributes;for(let L=0,U=I.length;L<U;L++)I[L]=0}function x(I){p(I,0)}function p(I,L){const U=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;U[I]=1,k[I]===0&&(n.enableVertexAttribArray(I),k[I]=1),O[I]!==L&&(n.vertexAttribDivisor(I,L),O[I]=L)}function _(){const I=r.newAttributes,L=r.enabledAttributes;for(let U=0,k=L.length;U<k;U++)L[U]!==I[U]&&(n.disableVertexAttribArray(U),L[U]=0)}function S(I,L,U,k,O,q,W){W===!0?n.vertexAttribIPointer(I,L,U,O,q):n.vertexAttribPointer(I,L,U,k,O,q)}function v(I,L,U,k){b();const O=k.attributes,q=U.getAttributes(),W=L.defaultAttributeValues;for(const ne in q){const Z=q[ne];if(Z.location>=0){let he=O[ne];if(he===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(he=I.instanceColor)),he!==void 0){const pe=he.normalized,ge=he.itemSize,Oe=e.get(he);if(Oe===void 0)continue;const ye=Oe.buffer,Be=Oe.type,Y=Oe.bytesPerElement,B=Be===n.INT||Be===n.UNSIGNED_INT||he.gpuType===pc;if(he.isInterleavedBufferAttribute){const K=he.data,ue=K.stride,Ae=he.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<Z.locationSize;ve++)p(Z.location+ve,K.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<Z.locationSize;ve++)x(Z.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let ve=0;ve<Z.locationSize;ve++)S(Z.location+ve,ge/Z.locationSize,Be,pe,ue*Y,(Ae+ge/Z.locationSize*ve)*Y,B)}else{if(he.isInstancedBufferAttribute){for(let K=0;K<Z.locationSize;K++)p(Z.location+K,he.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let K=0;K<Z.locationSize;K++)x(Z.location+K);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let K=0;K<Z.locationSize;K++)S(Z.location+K,ge/Z.locationSize,Be,pe,ge*Y,ge/Z.locationSize*K*Y,B)}}else if(W!==void 0){const pe=W[ne];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(Z.location,pe);break;case 3:n.vertexAttrib3fv(Z.location,pe);break;case 4:n.vertexAttrib4fv(Z.location,pe);break;default:n.vertexAttrib1fv(Z.location,pe)}}}}_()}function A(){T();for(const I in i){const L=i[I];for(const U in L){const k=L[U];for(const O in k){const q=k[O];for(const W in q)h(q[W].object),delete q[W];delete k[O]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;const L=i[I.id];for(const U in L){const k=L[U];for(const O in k){const q=k[O];for(const W in q)h(q[W].object),delete q[W];delete k[O]}}delete i[I.id]}function E(I){for(const L in i){const U=i[L];for(const k in U){const O=U[k];if(O[I.id]===void 0)continue;const q=O[I.id];for(const W in q)h(q[W].object),delete q[W];delete O[I.id]}}}function M(I){for(const L in i){const U=i[L],k=I.isInstancedMesh===!0?I.id:0,O=U[k];if(O!==void 0){for(const q in O){const W=O[q];for(const ne in W)h(W[ne].object),delete W[ne];delete O[q]}delete U[k],Object.keys(U).length===0&&delete i[L]}}}function T(){P(),o=!0,r!==s&&(r=s,u(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:x,disableUnusedAttributes:_}}function Sv(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function c(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function Ev(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==sn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){const M=E===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==qt&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==fn&&!M)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const h=l(u);h!==u&&(ke("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:w}}function Tv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new si,c=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||s;return s=d,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,b=f.clipIntersection,x=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!x)r?h(null):u();else{const _=r?0:i,S=_*4;let v=p.clippingState||null;l.value=v,v=h(g,d,S,m);for(let A=0;A!==S;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,m,g){const b=f!==null?f.length:0;let x=null;if(b!==0){if(x=l.value,g!==!0||x===null){const p=m+b*4,_=d.matrixWorldInverse;c.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let S=0,v=m;S!==b;++S,v+=4)o.copy(f[S]).applyMatrix4(_,c),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}const $n=4,Gl=[.125,.215,.35,.446,.526,.582],ai=20,Av=256,ls=new th,Hl=new Xe;let Ca=null,Na=0,Pa=0,La=!1;const Rv=new J;class Vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:c=Rv}=r;Ca=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Na,Pa),this._renderer.xr.enabled=La,e.scissorTest=!1,Ui(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Ln,format:sn,colorSpace:Nr,depthBuffer:!1},s=Wl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Cv(r)),this._blurMaterial=Pv(r,e,t),this._ggxMaterial=Nv(r,e,t)}return s}_compileMaterial(e){const t=new ht(new Bt,e);this._renderer.compile(t,ls)}_sceneToCubeUV(e,t,i,s,r){const l=new Ht(90,1,t,i),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Hl),f.toneMapping=mn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new vi,new Xn({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,x=b.material;let p=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Hl),p=!0);for(let S=0;S<6;S++){const v=S%3;v===0?(l.up.set(0,u[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,u[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,u[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const A=this._cubeSize;Ui(s,v*A,S>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(b,l),f.render(e,l)}f.toneMapping=m,f.autoClear=d,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===gi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=e;const l=this._cubeSize;Ui(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ls)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const l=o.uniforms,u=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(u*u-h*h),d=0+u*1.25,m=f*d,{_lodMax:g}=this,b=this._sizeLods[i],x=3*b*(i>g-$n?i-g+$n:0),p=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=g-t,Ui(r,x,p,3*b,2*b),s.setRenderTarget(r),s.render(c,ls),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Ui(e,x,p,3*b,2*b),s.setRenderTarget(e),s.render(c,ls)}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,c){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[s];f.material=u;const d=u.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),b=r/g,x=isFinite(r)?1+Math.floor(h*b):ai;x>ai&&ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ai}`);const p=[];let _=0;for(let E=0;E<ai;++E){const M=E/b,T=Math.exp(-M*M/2);p.push(T),E===0?_+=T:E<x&&(_+=2*T)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",c&&(d.poleAxis.value=c);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;const v=this._sizeLods[s],A=3*v*(s>S-$n?s-S+$n:0),w=4*(this._cubeSize-v);Ui(t,A,w,3*v,2*v),l.setRenderTarget(t),l.render(f,ls)}}function Cv(n){const e=[],t=[],i=[];let s=n;const r=n-$n+1+Gl.length;for(let o=0;o<r;o++){const c=Math.pow(2,s);e.push(c);let l=1/c;o>n-$n?l=Gl[o-n+$n-1]:o===0&&(l=0),t.push(l);const u=1/(c-2),h=-u,f=1+u,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,b=3,x=2,p=1,_=new Float32Array(b*g*m),S=new Float32Array(x*g*m),v=new Float32Array(p*g*m);for(let w=0;w<m;w++){const E=w%3*2/3-1,M=w>2?0:-1,T=[E,M,0,E+2/3,M,0,E+2/3,M+1,0,E,M,0,E+2/3,M+1,0,E,M+1,0];_.set(T,b*g*w),S.set(d,x*g*w);const P=[w,w,w,w,w,w];v.set(P,p*g*w)}const A=new Bt;A.setAttribute("position",new zt(_,b)),A.setAttribute("uv",new zt(S,x)),A.setAttribute("faceIndex",new zt(v,p)),i.push(new ht(A,null)),s>$n&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Wl(n,e,t){const i=new xn(n,e,t);return i.texture.mapping=Br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ui(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Nv(n,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Av,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gr(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Pv(n,e,t){const i=new Float32Array(ai),s=new J(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gr(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function $l(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gr(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Xl(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Gr(){return`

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
			`},s=new vi(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Nn});r.uniforms.tEquirect.value=t;const o=new ht(s,r),c=t.minFilter;return t.minFilter===li&&(t.minFilter=Ut),new Ox(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function Lv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){const m=d.mapping;if(m===ta||m===na)if(e.has(d)){const g=e.get(d).texture;return c(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const b=new rh(g.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",u),c(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const m=d.mapping,g=m===ta||m===na,b=m===gi||m===Xi;if(g||b){let x=t.get(d);const p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Vl(n)),x=g?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{const _=d.image;return g&&_&&_.height>0||b&&_&&l(_)?(i===null&&(i=new Vl(n)),x=g?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function c(d,m){return m===ta?d.mapping=gi:m===na&&(d.mapping=Xi),d}function l(d){let m=0;const g=6;for(let b=0;b<g;b++)d[b]!==void 0&&m++;return m===g}function u(d){const m=d.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(d){const m=d.target;m.removeEventListener("dispose",h);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Iv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function Dv(n,e,t,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)e.update(d[m],n.ARRAY_BUFFER)}function u(f){const d=[],m=f.index,g=f.attributes.position;let b=0;if(g===void 0)return;if(m!==null){const _=m.array;b=m.version;for(let S=0,v=_.length;S<v;S+=3){const A=_[S+0],w=_[S+1],E=_[S+2];d.push(A,w,w,E,E,A)}}else{const _=g.array;b=g.version;for(let S=0,v=_.length/3-1;S<v;S+=3){const A=S+0,w=S+1,E=S+2;d.push(A,w,w,E,E,A)}}const x=new(g.count>=65535?Xu:$u)(d,1);x.version=b;const p=r.get(f);p&&e.remove(p),r.set(f,x)}function h(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&u(f)}else u(f);return r.get(f)}return{get:c,update:l,getWireframeAttribute:h}}function Fv(n,e,t){let i;function s(f){i=f}let r,o;function c(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function u(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let b=0;for(let x=0;x<m;x++)b+=d[x];t.update(b,i,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Uv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ov(n,e,t){const i=new WeakMap,s=new pt;function r(o,c,l){const u=o.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(c);if(d===void 0||d.count!==f){let T=function(){E.dispose(),i.delete(c),c.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const m=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],_=c.morphAttributes.color||[];let S=0;m===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let v=c.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*A*4*f),E=new Gu(w,v,A,f);E.type=fn,E.needsUpdate=!0;const M=S*4;for(let P=0;P<f;P++){const I=x[P],L=p[P],U=_[P],k=v*A*4*P;for(let O=0;O<I.count;O++){const q=O*M;m===!0&&(s.fromBufferAttribute(I,O),w[k+q+0]=s.x,w[k+q+1]=s.y,w[k+q+2]=s.z,w[k+q+3]=0),g===!0&&(s.fromBufferAttribute(L,O),w[k+q+4]=s.x,w[k+q+5]=s.y,w[k+q+6]=s.z,w[k+q+7]=0),b===!0&&(s.fromBufferAttribute(U,O),w[k+q+8]=s.x,w[k+q+9]=s.y,w[k+q+10]=s.z,w[k+q+11]=U.itemSize===4?s.w:1)}}d={count:f,texture:E,size:new Ke(v,A)},i.set(c,d),c.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<u.length;b++)m+=u[b];const g=c.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Bv(n,e,t,i,s){let r=new WeakMap;function o(u){const h=s.render.frame,f=u.geometry,d=e.get(u,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const m=u.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function c(){r=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:c}}const kv={[Tu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Cu]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Nu]:"CUSTOM_TONE_MAPPING"};function jv(n,e,t,i,s,r){const o=new xn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new qi(e,t):void 0}),c=new xn(e,t,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Bt;l.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const u=new Lx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ht(l,u),f=new th(-1,1,1,-1,0,1);let d=null,m=null,g=!1,b,x=null,p=[],_=!1;this.setSize=function(S,v){o.setSize(S,v),c.setSize(S,v);for(let A=0;A<p.length;A++){const w=p[A];w.setSize&&w.setSize(S,v)}},this.setEffects=function(S){p=S,_=p.length>0&&p[0].isRenderPass===!0;const v=o.width,A=o.height;for(let w=0;w<p.length;w++){const E=p[w];E.setSize&&E.setSize(v,A)}},this.begin=function(S,v){if(g||S.toneMapping===mn&&p.length===0)return!1;if(x=v,v!==null){const A=v.width,w=v.height;(o.width!==A||o.height!==w)&&this.setSize(A,w)}return _===!1&&S.setRenderTarget(o),b=S.toneMapping,S.toneMapping=mn,!0},this.hasRenderPass=function(){return _},this.end=function(S,v){S.toneMapping=b,g=!0;let A=o,w=c;for(let E=0;E<p.length;E++){const M=p[E];if(M.enabled!==!1&&(M.render(S,w,A,v),M.needsSwap!==!1)){const T=A;A=w,w=T}}if(d!==S.outputColorSpace||m!==S.toneMapping){d=S.outputColorSpace,m=S.toneMapping,u.defines={},qe.getTransfer(d)===it&&(u.defines.SRGB_TRANSFER="");const E=kv[m];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(x),S.render(h,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),c.dispose(),l.dispose(),u.dispose()}}const ah=new Ot,Wo=new qi(1,1),oh=new Gu,ch=new dx,lh=new Yu,ql=[],Yl=[],Kl=new Float32Array(16),Zl=new Float32Array(9),Jl=new Float32Array(4);function ts(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ql[s];if(r===void 0&&(r=new Float32Array(s),ql[s]=r),e!==0){i.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(r,c)}return r}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hr(n,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function Hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function Vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function Wv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Jl.set(i),n.uniformMatrix2fv(this.addr,!1,Jl),Rt(t,i)}}function $v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Zl.set(i),n.uniformMatrix3fv(this.addr,!1,Zl),Rt(t,i)}}function Xv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Kl.set(i),n.uniformMatrix4fv(this.addr,!1,Kl),Rt(t,i)}}function qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function Kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function Jv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function eM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function tM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function nM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wo.compareFunction=t.isReversedDepthBuffer()?yc:Mc,r=Wo):r=ah,t.setTexture2D(e||r,s)}function iM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ch,s)}function sM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||lh,s)}function rM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||oh,s)}function aM(n){switch(n){case 5126:return zv;case 35664:return Gv;case 35665:return Hv;case 35666:return Vv;case 35674:return Wv;case 35675:return $v;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Kv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Qv;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}function oM(n,e){n.uniform1fv(this.addr,e)}function cM(n,e){const t=ts(e,this.size,2);n.uniform2fv(this.addr,t)}function lM(n,e){const t=ts(e,this.size,3);n.uniform3fv(this.addr,t)}function dM(n,e){const t=ts(e,this.size,4);n.uniform4fv(this.addr,t)}function uM(n,e){const t=ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hM(n,e){const t=ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fM(n,e){const t=ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pM(n,e){n.uniform1iv(this.addr,e)}function mM(n,e){n.uniform2iv(this.addr,e)}function xM(n,e){n.uniform3iv(this.addr,e)}function gM(n,e){n.uniform4iv(this.addr,e)}function _M(n,e){n.uniform1uiv(this.addr,e)}function vM(n,e){n.uniform2uiv(this.addr,e)}function MM(n,e){n.uniform3uiv(this.addr,e)}function yM(n,e){n.uniform4uiv(this.addr,e)}function bM(n,e,t){const i=this.cache,s=e.length,r=Hr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wo:o=ah;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function wM(n,e,t){const i=this.cache,s=e.length,r=Hr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ch,r[o])}function SM(n,e,t){const i=this.cache,s=e.length,r=Hr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lh,r[o])}function EM(n,e,t){const i=this.cache,s=e.length,r=Hr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||oh,r[o])}function TM(n){switch(n){case 5126:return oM;case 35664:return cM;case 35665:return lM;case 35666:return dM;case 35674:return uM;case 35675:return hM;case 35676:return fM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return xM;case 35669:case 35673:return gM;case 5125:return _M;case 36294:return vM;case 36295:return MM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return EM}}class AM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=aM(t.type)}}class RM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TM(t.type)}}class CM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const c=s[r];c.setValue(e,t[c.id],i)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function Ql(n,e){n.seq.push(e),n.map[e.id]=e}function NM(n,e,t){const i=n.name,s=i.length;for(Ia.lastIndex=0;;){const r=Ia.exec(i),o=Ia.lastIndex;let c=r[1];const l=r[2]==="]",u=r[3];if(l&&(c=c|0),u===void 0||u==="["&&o+2===s){Ql(t,u===void 0?new AM(c,n,e):new RM(c,n,e));break}else{let f=t.map[c];f===void 0&&(f=new CM(c),Ql(t,f)),t=f}}}class Mr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=e.getActiveUniform(t,o),l=e.getUniformLocation(t,c.name);NM(c,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const c=t[r],l=i[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function ed(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const PM=37297;let LM=0;function IM(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const td=new ze;function DM(n){qe._getMatrix(td,qe.workingColorSpace,n);const e=`mat3( ${td.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case Pr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+IM(n.getShaderSource(e),c)}else return r}function FM(n,e){const t=DM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const UM={[Tu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[Cu]:"ACESFilmic",[Pu]:"AgX",[Lu]:"Neutral",[Nu]:"Custom"};function OM(n,e){const t=UM[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new J;function BM(){qe.getLuminanceCoefficients(cr);const n=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function jM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function vs(n){return n!==""}function id(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(n){return n.replace(GM,VM)}const HM=new Map;function VM(n,e){let t=He[e];if(t===void 0){const i=HM.get(e);if(i!==void 0)t=He[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return $o(t)}const WM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(WM,$M)}function $M(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const XM={[mr]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function qM(n){return XM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const YM={[gi]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE",[Br]:"ENVMAP_TYPE_CUBE_UV"};function KM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":YM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const ZM={[Xi]:"ENVMAP_MODE_REFRACTION"};function JM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ZM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const QM={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[V0]:"ENVMAP_BLENDING_ADD"};function ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":QM[n.combine]||"ENVMAP_BLENDING_NONE"}function ty(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ny(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const l=qM(t),u=KM(t),h=JM(t),f=ey(t),d=ty(t),m=kM(t),g=jM(r),b=s.createProgram();let x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(x=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?He.tonemapping_pars_fragment:"",t.toneMapping!==mn?OM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,FM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=$o(o),o=id(o,t),o=sd(o,t),c=$o(c),c=id(c,t),c=sd(c,t),o=rd(o),c=rd(c),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=_+x+o,v=_+p+c,A=ed(s,s.VERTEX_SHADER,S),w=ed(s,s.FRAGMENT_SHADER,v);s.attachShader(b,A),s.attachShader(b,w),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function E(I){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(b)||"",U=s.getShaderInfoLog(A)||"",k=s.getShaderInfoLog(w)||"",O=L.trim(),q=U.trim(),W=k.trim();let ne=!0,Z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,A,w);else{const he=nd(s,A,"vertex"),pe=nd(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+he+`
`+pe)}else O!==""?ke("WebGLProgram: Program Info Log:",O):(q===""||W==="")&&(Z=!1);Z&&(I.diagnostics={runnable:ne,programLog:O,vertexShader:{log:q,prefix:x},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(w),M=new Mr(s,b),T=zM(s,b)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(b,PM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LM++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=w,this}let iy=0;class sy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ry(e),t.set(e,i)),i}}class ry{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}}function ay(n){return n===_i||n===Rr||n===Cr}function oy(n,e,t,i,s,r){const o=new Hu,c=new sy,l=new Set,u=[],h=new Map,f=i.logarithmicDepthBuffer;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function b(M,T,P,I,L,U){const k=I.fog,O=L.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,ne=e.get(M.envMap||q,W),Z=ne&&ne.mapping===Br?ne.image.height:null,he=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&ke("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const pe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=pe!==void 0?pe.length:0;let Oe=0;O.morphAttributes.position!==void 0&&(Oe=1),O.morphAttributes.normal!==void 0&&(Oe=2),O.morphAttributes.color!==void 0&&(Oe=3);let ye,Be,Y,B;if(he){const Ne=hn[he];ye=Ne.vertexShader,Be=Ne.fragmentShader}else{ye=M.vertexShader,Be=M.fragmentShader;const Ne=c.getVertexShaderStage(M),gt=c.getFragmentShaderStage(M);c.update(M,Ne,gt),Y=Ne.id,B=gt.id}const K=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,ve=L.isBatchedMesh===!0,Fe=!!M.map,je=!!M.matcap,Ze=!!ne,$e=!!M.aoMap,Ve=!!M.lightMap,ut=!!M.bumpMap&&M.wireframe===!1,ft=!!M.normalMap,xt=!!M.displacementMap,vt=!!M.emissiveMap,ct=!!M.metalnessMap,xe=!!M.roughnessMap,N=M.anisotropy>0,ce=M.clearcoat>0,re=M.dispersion>0,R=M.iridescence>0,y=M.sheen>0,F=M.transmission>0,j=N&&!!M.anisotropyMap,G=ce&&!!M.clearcoatMap,Q=ce&&!!M.clearcoatNormalMap,$=ce&&!!M.clearcoatRoughnessMap,z=R&&!!M.iridescenceMap,V=R&&!!M.iridescenceThicknessMap,se=y&&!!M.sheenColorMap,de=y&&!!M.sheenRoughnessMap,ae=!!M.specularMap,oe=!!M.specularColorMap,me=!!M.specularIntensityMap,be=F&&!!M.transmissionMap,Le=F&&!!M.thicknessMap,H=!!M.gradientMap,Me=!!M.alphaMap,le=M.alphaTest>0,_e=!!M.alphaHash,Te=!!M.extensions;let fe=mn;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(fe=n.toneMapping);const Ie={shaderID:he,shaderType:M.type,shaderName:M.name,vertexShader:ye,fragmentShader:Be,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:B,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ve,batchingColor:ve&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Fe,matcap:je,envMap:Ze,envMapMode:Ze&&ne.mapping,envMapCubeUVHeight:Z,aoMap:$e,lightMap:Ve,bumpMap:ut,normalMap:ft,displacementMap:xt,emissiveMap:vt,normalMapObjectSpace:ft&&M.normalMapType===X0,normalMapTangentSpace:ft&&M.normalMapType===Go,packedNormalMap:ft&&M.normalMapType===Go&&ay(M.normalMap.format),metalnessMap:ct,roughnessMap:xe,anisotropy:N,anisotropyMap:j,clearcoat:ce,clearcoatMap:G,clearcoatNormalMap:Q,clearcoatRoughnessMap:$,dispersion:re,iridescence:R,iridescenceMap:z,iridescenceThicknessMap:V,sheen:y,sheenColorMap:se,sheenRoughnessMap:de,specularMap:ae,specularColorMap:oe,specularIntensityMap:me,transmission:F,transmissionMap:be,thicknessMap:Le,gradientMap:H,opaque:M.transparent===!1&&M.blending===ki&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:le,alphaHash:_e,combine:M.combine,mapUv:Fe&&g(M.map.channel),aoMapUv:$e&&g(M.aoMap.channel),lightMapUv:Ve&&g(M.lightMap.channel),bumpMapUv:ut&&g(M.bumpMap.channel),normalMapUv:ft&&g(M.normalMap.channel),displacementMapUv:xt&&g(M.displacementMap.channel),emissiveMapUv:vt&&g(M.emissiveMap.channel),metalnessMapUv:ct&&g(M.metalnessMap.channel),roughnessMapUv:xe&&g(M.roughnessMap.channel),anisotropyMapUv:j&&g(M.anisotropyMap.channel),clearcoatMapUv:G&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Q&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:V&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:de&&g(M.sheenRoughnessMap.channel),specularMapUv:ae&&g(M.specularMap.channel),specularColorMapUv:oe&&g(M.specularColorMap.channel),specularIntensityMapUv:me&&g(M.specularIntensityMap.channel),transmissionMapUv:be&&g(M.transmissionMap.channel),thicknessMapUv:Le&&g(M.thicknessMap.channel),alphaMapUv:Me&&g(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ft||N),vertexNormals:!!O.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Fe||Me),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||O.attributes.normal===void 0&&ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Fe&&M.map.isVideoTexture===!0&&qe.getTransfer(M.map.colorSpace)===it,decodeVideoTextureEmissive:vt&&M.emissiveMap.isVideoTexture===!0&&qe.getTransfer(M.emissiveMap.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===En,flipSided:M.side===Vt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Te&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&M.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function x(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)T.push(P),T.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(p(T,M),_(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function p(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function _(M,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function S(M){const T=m[M.type];let P;if(T){const I=hn[T];P=Cx.clone(I.uniforms)}else P=M.uniforms;return P}function v(M,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new ny(n,T,M,s),u.push(P),h.set(T,P)),P}function A(M){if(--M.usedTimes===0){const T=u.indexOf(M);u[T]=u[u.length-1],u.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){c.remove(M)}function E(){c.dispose()}return{getParameters:b,getProgramCacheKey:x,getUniforms:S,acquireProgram:v,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:E}}function cy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,l){n.get(o)[c]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ly(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function od(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function c(d,m,g,b,x,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:x,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=m,_.material=g,_.materialVariant=o(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=x,_.group=p),e++,_}function l(d,m,g,b,x,p){const _=c(d,m,g,b,x,p);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):t.push(_)}function u(d,m,g,b,x,p){const _=c(d,m,g,b,x,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,m,g){t.length>1&&t.sort(d||ly),i.length>1&&i.sort(m||od),s.length>1&&s.sort(m||od),g&&(t.reverse(),i.reverse(),s.reverse())}function f(){for(let d=e,m=n.length;d<m;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:u,finish:f,sort:h}}function dy(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new cd,n.set(i,[o])):s>=r.length?(o=new cd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Xe};break;case"SpotLight":t={position:new J,direction:new J,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function hy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let fy=0;function py(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function my(n){const e=new uy,t=hy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new J);const s=new J,r=new mt,o=new mt;function c(u){let h=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,g=0,b=0,x=0,p=0,_=0,S=0,v=0,A=0,w=0,E=0;u.sort(py);for(let T=0,P=u.length;T<P;T++){const I=u[T],L=I.color,U=I.intensity,k=I.distance;let O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_i?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=L.r*U,f+=L.g*U,d+=L.b*U;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],U);E++}else if(I.isDirectionalLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=I.shadow.matrix,_++}i.directional[m]=q,m++}else if(I.isSpotLight){const q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(L).multiplyScalar(U),q.distance=k,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[b]=q;const W=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,W.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[b]=W.matrix,I.castShadow){const ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,i.spotShadow[b]=ne,i.spotShadowMap[b]=O,v++}b++}else if(I.isRectAreaLight){const q=e.get(I);q.color.copy(L).multiplyScalar(U),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=q,x++}else if(I.isPointLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const W=I.shadow,ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,ne.shadowCameraNear=W.camera.near,ne.shadowCameraFar=W.camera.far,i.pointShadow[g]=ne,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=q,g++}else if(I.isHemisphereLight){const q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(U),q.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[p]=q,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const M=i.hash;(M.directionalLength!==m||M.pointLength!==g||M.spotLength!==b||M.rectAreaLength!==x||M.hemiLength!==p||M.numDirectionalShadows!==_||M.numPointShadows!==S||M.numSpotShadows!==v||M.numSpotMaps!==A||M.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=x,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,M.directionalLength=m,M.pointLength=g,M.spotLength=b,M.rectAreaLength=x,M.hemiLength=p,M.numDirectionalShadows=_,M.numPointShadows=S,M.numSpotShadows=v,M.numSpotMaps=A,M.numLightProbes=E,i.version=fy++)}function l(u,h){let f=0,d=0,m=0,g=0,b=0;const x=h.matrixWorldInverse;for(let p=0,_=u.length;p<_;p++){const S=u[p];if(S.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(S.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),m++}else if(S.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){const v=i.hemi[b];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(x),b++}}}return{setup:c,setupView:l,state:i}}function ld(n){const e=new my(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function o(d){t.push(d)}function c(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function h(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:u,setupLightsView:h,pushLight:o,pushShadow:c,pushLightProbeGrid:l}}function xy(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let c;return o===void 0?(c=new ld(n),e.set(s,[c])):r>=o.length?(c=new ld(n),o.push(c)):c=o[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}const gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,vy=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],My=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],dd=new mt,ds=new J,Da=new J;function yy(n,e,t){let i=new wc;const s=new Ke,r=new Ke,o=new pt,c=new Ix,l=new Dx,u={},h=t.maxTextureSize,f={[qn]:Vt,[Vt]:qn,[En]:En},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:gy,fragmentShader:_y}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ht(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(w,E,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===S0&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=mr);const T=n.getRenderTarget(),P=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Nn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==this.type;U&&E.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=w.length;k<O;k++){const q=w[k],W=q.shadow;if(W===void 0){ke("WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ne=W.getFrameExtents();s.multiply(ne),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y));const Z=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===_s){if(q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new xn(s.x,s.y,{format:_i,type:Ln,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),W.map.texture.name=q.name+".shadowMap",W.map.depthTexture=new qi(s.x,s.y,fn),W.map.depthTexture.name=q.name+".shadowMapDepth",W.map.depthTexture.format=In,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt}else q.isPointLight?(W.map=new rh(s.x),W.map.depthTexture=new Ax(s.x,_n)):(W.map=new xn(s.x,s.y),W.map.depthTexture=new qi(s.x,s.y,_n)),W.map.depthTexture.name=q.name+".shadowMap",W.map.depthTexture.format=In,this.type===mr?(W.map.depthTexture.compareFunction=Z?yc:Mc,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt);W.camera.updateProjectionMatrix()}const he=W.map.isWebGLCubeRenderTarget?6:1;for(let pe=0;pe<he;pe++){if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(W.map),n.clear());const ge=W.getViewport(pe);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),L.viewport(o)}if(q.isPointLight){const ge=W.camera,Oe=W.matrix,ye=q.distance||ge.far;ye!==ge.far&&(ge.far=ye,ge.updateProjectionMatrix()),ds.setFromMatrixPosition(q.matrixWorld),ge.position.copy(ds),Da.copy(ge.position),Da.add(vy[pe]),ge.up.copy(My[pe]),ge.lookAt(Da),ge.updateMatrixWorld(),Oe.makeTranslation(-ds.x,-ds.y,-ds.z),dd.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),W._frustum.setFromProjectionMatrix(dd,ge.coordinateSystem,ge.reversedDepth)}else W.updateMatrices(q);i=W.getFrustum(),v(E,M,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===_s&&_(W,M),W.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(T,P,I)};function _(w,E){const M=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new xn(s.x,s.y,{format:_i,type:Ln})),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,M,d,b,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,M,m,b,null)}function S(w,E,M,T){let P=null;const I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)P=I;else if(P=M.isPointLight===!0?l:c,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const L=P.uuid,U=E.uuid;let k=u[L];k===void 0&&(k={},u[L]=k);let O=k[U];O===void 0&&(O=P.clone(),k[U]=O,E.addEventListener("dispose",A)),P=O}if(P.visible=E.visible,P.wireframe=E.wireframe,T===_s?P.side=E.shadowSide!==null?E.shadowSide:E.side:P.side=E.shadowSide!==null?E.shadowSide:f[E.side],P.alphaMap=E.alphaMap,P.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,P.map=E.map,P.clipShadows=E.clipShadows,P.clippingPlanes=E.clippingPlanes,P.clipIntersection=E.clipIntersection,P.displacementMap=E.displacementMap,P.displacementScale=E.displacementScale,P.displacementBias=E.displacementBias,P.wireframeLinewidth=E.wireframeLinewidth,P.linewidth=E.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=n.properties.get(P);L.light=M}return P}function v(w,E,M,T,P){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===_s)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const U=e.update(w),k=w.material;if(Array.isArray(k)){const O=U.groups;for(let q=0,W=O.length;q<W;q++){const ne=O[q],Z=k[ne.materialIndex];if(Z&&Z.visible){const he=S(w,Z,T,P);w.onBeforeShadow(n,w,E,M,U,he,ne),n.renderBufferDirect(M,null,U,he,w,ne),w.onAfterShadow(n,w,E,M,U,he,ne)}}}else if(k.visible){const O=S(w,k,T,P);w.onBeforeShadow(n,w,E,M,U,O,null),n.renderBufferDirect(M,null,U,O,w,null),w.onAfterShadow(n,w,E,M,U,O,null)}}const L=w.children;for(let U=0,k=L.length;U<k;U++)v(L[U],E,M,T,P)}function A(w){w.target.removeEventListener("dispose",A);for(const M in u){const T=u[M],P=w.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function by(n,e){function t(){let H=!1;const Me=new pt;let le=null;const _e=new pt(0,0,0,0);return{setMask:function(Te){le!==Te&&!H&&(n.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){H=Te},setClear:function(Te,fe,Ie,Ne,gt){gt===!0&&(Te*=Ne,fe*=Ne,Ie*=Ne),Me.set(Te,fe,Ie,Ne),_e.equals(Me)===!1&&(n.clearColor(Te,fe,Ie,Ne),_e.copy(Me))},reset:function(){H=!1,le=null,_e.set(-1,0,0,0)}}}function i(){let H=!1,Me=!1,le=null,_e=null,Te=null;return{setReversed:function(fe){if(Me!==fe){const Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Me=fe;const Ne=Te;Te=null,this.setClear(Ne)}},getReversed:function(){return Me},setTest:function(fe){fe?K(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(fe){le!==fe&&!H&&(n.depthMask(fe),le=fe)},setFunc:function(fe){if(Me&&(fe=ix[fe]),_e!==fe){switch(fe){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=fe}},setLocked:function(fe){H=fe},setClear:function(fe){Te!==fe&&(Te=fe,Me&&(fe=1-fe),n.clearDepth(fe))},reset:function(){H=!1,le=null,_e=null,Te=null,Me=!1}}}function s(){let H=!1,Me=null,le=null,_e=null,Te=null,fe=null,Ie=null,Ne=null,gt=null;return{setTest:function(lt){H||(lt?K(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(lt){Me!==lt&&!H&&(n.stencilMask(lt),Me=lt)},setFunc:function(lt,an,on){(le!==lt||_e!==an||Te!==on)&&(n.stencilFunc(lt,an,on),le=lt,_e=an,Te=on)},setOp:function(lt,an,on){(fe!==lt||Ie!==an||Ne!==on)&&(n.stencilOp(lt,an,on),fe=lt,Ie=an,Ne=on)},setLocked:function(lt){H=lt},setClear:function(lt){gt!==lt&&(n.clearStencil(lt),gt=lt)},reset:function(){H=!1,Me=null,le=null,_e=null,Te=null,fe=null,Ie=null,Ne=null,gt=null}}}const r=new t,o=new i,c=new s,l=new WeakMap,u=new WeakMap;let h={},f={},d={},m=new WeakMap,g=[],b=null,x=!1,p=null,_=null,S=null,v=null,A=null,w=null,E=null,M=new Xe(0,0,0),T=0,P=!1,I=null,L=null,U=null,k=null,O=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ne=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=ne>=2);let he=null,pe={};const ge=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ye=new pt().fromArray(ge),Be=new pt().fromArray(Oe);function Y(H,Me,le,_e){const Te=new Uint8Array(4),fe=n.createTexture();n.bindTexture(H,fe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<le;Ie++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Me+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return fe}const B={};B[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),K(n.DEPTH_TEST),o.setFunc($i),ut(!1),ft(ul),K(n.CULL_FACE),$e(Nn);function K(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function ue(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Ae(H,Me){return d[H]!==Me?(n.bindFramebuffer(H,Me),d[H]=Me,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function ve(H,Me){let le=g,_e=!1;if(H){le=m.get(Me),le===void 0&&(le=[],m.set(Me,le));const Te=H.textures;if(le.length!==Te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ie=Te.length;fe<Ie;fe++)le[fe]=n.COLOR_ATTACHMENT0+fe;le.length=Te.length,_e=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,_e=!0);_e&&n.drawBuffers(le)}function Fe(H){return b!==H?(n.useProgram(H),b=H,!0):!1}const je={[ri]:n.FUNC_ADD,[T0]:n.FUNC_SUBTRACT,[A0]:n.FUNC_REVERSE_SUBTRACT};je[R0]=n.MIN,je[C0]=n.MAX;const Ze={[N0]:n.ZERO,[P0]:n.ONE,[L0]:n.SRC_COLOR,[eo]:n.SRC_ALPHA,[B0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[D0]:n.DST_ALPHA,[I0]:n.ONE_MINUS_SRC_COLOR,[to]:n.ONE_MINUS_SRC_ALPHA,[O0]:n.ONE_MINUS_DST_COLOR,[F0]:n.ONE_MINUS_DST_ALPHA,[k0]:n.CONSTANT_COLOR,[j0]:n.ONE_MINUS_CONSTANT_COLOR,[z0]:n.CONSTANT_ALPHA,[G0]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(H,Me,le,_e,Te,fe,Ie,Ne,gt,lt){if(H===Nn){x===!0&&(ue(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),H!==E0){if(H!==p||lt!==P){if((_!==ri||A!==ri)&&(n.blendEquation(n.FUNC_ADD),_=ri,A=ri),lt)switch(H){case ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFunc(n.ONE,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",H);break}else switch(H){case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",H);break}S=null,v=null,w=null,E=null,M.set(0,0,0),T=0,p=H,P=lt}return}Te=Te||Me,fe=fe||le,Ie=Ie||_e,(Me!==_||Te!==A)&&(n.blendEquationSeparate(je[Me],je[Te]),_=Me,A=Te),(le!==S||_e!==v||fe!==w||Ie!==E)&&(n.blendFuncSeparate(Ze[le],Ze[_e],Ze[fe],Ze[Ie]),S=le,v=_e,w=fe,E=Ie),(Ne.equals(M)===!1||gt!==T)&&(n.blendColor(Ne.r,Ne.g,Ne.b,gt),M.copy(Ne),T=gt),p=H,P=!1}function Ve(H,Me){H.side===En?ue(n.CULL_FACE):K(n.CULL_FACE);let le=H.side===Vt;Me&&(le=!le),ut(le),H.blending===ki&&H.transparent===!1?$e(Nn):$e(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const _e=H.stencilWrite;c.setTest(_e),_e&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),vt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){I!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),I=H)}function ft(H){H!==b0?(K(n.CULL_FACE),H!==L&&(H===ul?n.cullFace(n.BACK):H===w0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),L=H}function xt(H){H!==U&&(W&&n.lineWidth(H),U=H)}function vt(H,Me,le){H?(K(n.POLYGON_OFFSET_FILL),(k!==Me||O!==le)&&(k=Me,O=le,o.getReversed()&&(Me=-Me),n.polygonOffset(Me,le))):ue(n.POLYGON_OFFSET_FILL)}function ct(H){H?K(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function xe(H){H===void 0&&(H=n.TEXTURE0+q-1),he!==H&&(n.activeTexture(H),he=H)}function N(H,Me,le){le===void 0&&(he===null?le=n.TEXTURE0+q-1:le=he);let _e=pe[le];_e===void 0&&(_e={type:void 0,texture:void 0},pe[le]=_e),(_e.type!==H||_e.texture!==Me)&&(he!==le&&(n.activeTexture(le),he=le),n.bindTexture(H,Me||B[H]),_e.type=H,_e.texture=Me)}function ce(){const H=pe[he];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function y(){try{n.texSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function F(){try{n.texSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function G(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function Q(){try{n.texStorage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function $(){try{n.texStorage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function z(){try{n.texImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function V(){try{n.texImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function se(H){return f[H]!==void 0?f[H]:n.getParameter(H)}function de(H,Me){f[H]!==Me&&(n.pixelStorei(H,Me),f[H]=Me)}function ae(H){ye.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function oe(H){Be.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Be.copy(H))}function me(H,Me){let le=u.get(Me);le===void 0&&(le=new WeakMap,u.set(Me,le));let _e=le.get(H);_e===void 0&&(_e=n.getUniformBlockIndex(Me,H.name),le.set(H,_e))}function be(H,Me){const _e=u.get(Me).get(H);l.get(Me)!==_e&&(n.uniformBlockBinding(Me,_e,H.__bindingPointIndex),l.set(Me,_e))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},he=null,pe={},d={},m=new WeakMap,g=[],b=null,x=!1,p=null,_=null,S=null,v=null,A=null,w=null,E=null,M=new Xe(0,0,0),T=0,P=!1,I=null,L=null,U=null,k=null,O=null,ye.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:K,disable:ue,bindFramebuffer:Ae,drawBuffers:ve,useProgram:Fe,setBlending:$e,setMaterial:Ve,setFlipSided:ut,setCullFace:ft,setLineWidth:xt,setPolygonOffset:vt,setScissorTest:ct,activeTexture:xe,bindTexture:N,unbindTexture:ce,compressedTexImage2D:re,compressedTexImage3D:R,texImage2D:z,texImage3D:V,pixelStorei:de,getParameter:se,updateUBOMapping:me,uniformBlockBinding:be,texStorage2D:Q,texStorage3D:$,texSubImage2D:y,texSubImage3D:F,compressedTexSubImage2D:j,compressedTexSubImage3D:G,scissor:ae,viewport:oe,reset:Le}}function wy(n,e,t,i,s,r,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ke,h=new WeakMap,f=new Set;let d;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(R,y){return g?new OffscreenCanvas(R,y):Lr("canvas")}function x(R,y,F){let j=1;const G=re(R);if((G.width>F||G.height>F)&&(j=F/Math.max(G.width,G.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(j*G.width),$=Math.floor(j*G.height);d===void 0&&(d=b(Q,$));const z=y?b(Q,$):d;return z.width=Q,z.height=$,z.getContext("2d").drawImage(R,0,0,Q,$),ke("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+Q+"x"+$+")."),z}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),R;return R}function p(R){return R.generateMipmaps}function _(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,y,F,j,G,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $;j&&($=e.get("EXT_texture_norm16"),$||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=y;if(y===n.RED&&(F===n.FLOAT&&(z=n.R32F),F===n.HALF_FLOAT&&(z=n.R16F),F===n.UNSIGNED_BYTE&&(z=n.R8),F===n.UNSIGNED_SHORT&&$&&(z=$.R16_EXT),F===n.SHORT&&$&&(z=$.R16_SNORM_EXT)),y===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.R8UI),F===n.UNSIGNED_SHORT&&(z=n.R16UI),F===n.UNSIGNED_INT&&(z=n.R32UI),F===n.BYTE&&(z=n.R8I),F===n.SHORT&&(z=n.R16I),F===n.INT&&(z=n.R32I)),y===n.RG&&(F===n.FLOAT&&(z=n.RG32F),F===n.HALF_FLOAT&&(z=n.RG16F),F===n.UNSIGNED_BYTE&&(z=n.RG8),F===n.UNSIGNED_SHORT&&$&&(z=$.RG16_EXT),F===n.SHORT&&$&&(z=$.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RG8UI),F===n.UNSIGNED_SHORT&&(z=n.RG16UI),F===n.UNSIGNED_INT&&(z=n.RG32UI),F===n.BYTE&&(z=n.RG8I),F===n.SHORT&&(z=n.RG16I),F===n.INT&&(z=n.RG32I)),y===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RGB8UI),F===n.UNSIGNED_SHORT&&(z=n.RGB16UI),F===n.UNSIGNED_INT&&(z=n.RGB32UI),F===n.BYTE&&(z=n.RGB8I),F===n.SHORT&&(z=n.RGB16I),F===n.INT&&(z=n.RGB32I)),y===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),F===n.UNSIGNED_INT&&(z=n.RGBA32UI),F===n.BYTE&&(z=n.RGBA8I),F===n.SHORT&&(z=n.RGBA16I),F===n.INT&&(z=n.RGBA32I)),y===n.RGB&&(F===n.UNSIGNED_SHORT&&$&&(z=$.RGB16_EXT),F===n.SHORT&&$&&(z=$.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),y===n.RGBA){const V=Q?Pr:qe.getTransfer(G);F===n.FLOAT&&(z=n.RGBA32F),F===n.HALF_FLOAT&&(z=n.RGBA16F),F===n.UNSIGNED_BYTE&&(z=V===it?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&$&&(z=$.RGBA16_EXT),F===n.SHORT&&$&&(z=$.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function A(R,y){let F;return R?y===null||y===_n||y===Ts?F=n.DEPTH24_STENCIL8:y===fn?F=n.DEPTH32F_STENCIL8:y===Es&&(F=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===_n||y===Ts?F=n.DEPTH_COMPONENT24:y===fn?F=n.DEPTH_COMPONENT32F:y===Es&&(F=n.DEPTH_COMPONENT16),F}function w(R,y){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function E(R){const y=R.target;y.removeEventListener("dispose",E),T(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&f.delete(y)}function M(R){const y=R.target;y.removeEventListener("dispose",M),I(y)}function T(R){const y=i.get(R);if(y.__webglInit===void 0)return;const F=R.source,j=m.get(F);if(j){const G=j[y.__cacheKey];G.usedTimes--,G.usedTimes===0&&P(R),Object.keys(j).length===0&&m.delete(F)}i.remove(R)}function P(R){const y=i.get(R);n.deleteTexture(y.__webglTexture);const F=R.source,j=m.get(F);delete j[y.__cacheKey],o.memory.textures--}function I(R){const y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let G=0;G<y.__webglFramebuffer[j].length;G++)n.deleteFramebuffer(y.__webglFramebuffer[j][G]);else n.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)n.deleteFramebuffer(y.__webglFramebuffer[j]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=R.textures;for(let j=0,G=F.length;j<G;j++){const Q=i.get(F[j]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(F[j])}i.remove(R)}let L=0;function U(){L=0}function k(){return L}function O(R){L=R}function q(){const R=L;return R>=s.maxTextures&&ke("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function W(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function ne(R,y){const F=i.get(R);if(R.isVideoTexture&&N(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){const j=R.image;if(j===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(F,R,y);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+y)}function Z(R,y){const F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ue(F,R,y);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+y)}function he(R,y){const F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ue(F,R,y);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+y)}function pe(R,y){const F=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){Ae(F,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+y)}const ge={[lo]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},Oe={[Pt]:n.NEAREST,[W0]:n.NEAREST_MIPMAP_NEAREST,[ks]:n.NEAREST_MIPMAP_LINEAR,[Ut]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},ye={[q0]:n.NEVER,[Q0]:n.ALWAYS,[Y0]:n.LESS,[Mc]:n.LEQUAL,[K0]:n.EQUAL,[yc]:n.GEQUAL,[Z0]:n.GREATER,[J0]:n.NOTEQUAL};function Be(R,y){if(y.type===fn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ut||y.magFilter===ia||y.magFilter===ks||y.magFilter===li||y.minFilter===Ut||y.minFilter===ia||y.minFilter===ks||y.minFilter===li)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ge[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ge[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ge[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Oe[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Oe[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pt||y.minFilter!==ks&&y.minFilter!==li||y.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Y(R,y){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",E));const j=y.source;let G=m.get(j);G===void 0&&(G={},m.set(j,G));const Q=W(y);if(Q!==R.__cacheKey){G[Q]===void 0&&(G[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),G[Q].usedTimes++;const $=G[R.__cacheKey];$!==void 0&&(G[R.__cacheKey].usedTimes--,$.usedTimes===0&&P(y)),R.__cacheKey=Q,R.__webglTexture=G[Q].texture}return F}function B(R,y,F){return Math.floor(Math.floor(R/F)/y)}function K(R,y,F,j){const Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,F,j,y.data);else{Q.sort((de,ae)=>de.start-ae.start);let $=0;for(let de=1;de<Q.length;de++){const ae=Q[$],oe=Q[de],me=ae.start+ae.count,be=B(oe.start,y.width,4),Le=B(ae.start,y.width,4);oe.start<=me+1&&be===Le&&B(oe.start+oe.count-1,y.width,4)===be?ae.count=Math.max(ae.count,oe.start+oe.count-ae.start):(++$,Q[$]=oe)}Q.length=$+1;const z=t.getParameter(n.UNPACK_ROW_LENGTH),V=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let de=0,ae=Q.length;de<ae;de++){const oe=Q[de],me=Math.floor(oe.start/4),be=Math.ceil(oe.count/4),Le=me%y.width,H=Math.floor(me/y.width),Me=be,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,Le,H,Me,le,F,j,y.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function ue(R,y,F){let j=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=n.TEXTURE_3D);const G=Y(R,y),Q=y.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+F);const $=i.get(Q);if(Q.version!==$.__version||G===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const le=qe.getPrimaries(qe.workingColorSpace),_e=y.colorSpace===Vn?null:qe.getPrimaries(y.colorSpace),Te=y.colorSpace===Vn||le===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let V=x(y.image,!1,s.maxTextureSize);V=ce(y,V);const se=r.convert(y.format,y.colorSpace),de=r.convert(y.type);let ae=v(y.internalFormat,se,de,y.normalized,y.colorSpace,y.isVideoTexture);Be(j,y);let oe;const me=y.mipmaps,be=y.isVideoTexture!==!0,Le=$.__version===void 0||G===!0,H=Q.dataReady,Me=w(y,V);if(y.isDepthTexture)ae=A(y.format===di,y.type),Le&&(be?t.texStorage2D(n.TEXTURE_2D,1,ae,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,ae,V.width,V.height,0,se,de,null));else if(y.isDataTexture)if(me.length>0){be&&Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,me[0].width,me[0].height);for(let le=0,_e=me.length;le<_e;le++)oe=me[le],be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,se,de,oe.data);y.generateMipmaps=!1}else be?(Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,V.width,V.height),H&&K(y,V,se,de)):t.texImage2D(n.TEXTURE_2D,0,ae,V.width,V.height,0,se,de,V.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){be&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ae,me[0].width,me[0].height,V.depth);for(let le=0,_e=me.length;le<_e;le++)if(oe=me[le],y.format!==sn)if(se!==null)if(be){if(H)if(y.layerUpdates.size>0){const Te=zl(oe.width,oe.height,y.format,y.type);for(const fe of y.layerUpdates){const Ie=oe.data.subarray(fe*Te/oe.data.BYTES_PER_ELEMENT,(fe+1)*Te/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,fe,oe.width,oe.height,1,se,Ie)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,se,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ae,oe.width,oe.height,V.depth,0,oe.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,se,de,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ae,oe.width,oe.height,V.depth,0,se,de,oe.data)}else{be&&Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,me[0].width,me[0].height);for(let le=0,_e=me.length;le<_e;le++)oe=me[le],y.format!==sn?se!==null?be?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,oe.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,se,de,oe.data)}else if(y.isDataArrayTexture)if(be){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ae,V.width,V.height,V.depth),H)if(y.layerUpdates.size>0){const le=zl(V.width,V.height,y.format,y.type);for(const _e of y.layerUpdates){const Te=V.data.subarray(_e*le/V.data.BYTES_PER_ELEMENT,(_e+1)*le/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,V.width,V.height,1,se,de,Te)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,se,de,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,V.width,V.height,V.depth,0,se,de,V.data);else if(y.isData3DTexture)be?(Le&&t.texStorage3D(n.TEXTURE_3D,Me,ae,V.width,V.height,V.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,se,de,V.data)):t.texImage3D(n.TEXTURE_3D,0,ae,V.width,V.height,V.depth,0,se,de,V.data);else if(y.isFramebufferTexture){if(Le)if(be)t.texStorage2D(n.TEXTURE_2D,Me,ae,V.width,V.height);else{let le=V.width,_e=V.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,ae,le,_e,0,se,de,null),le>>=1,_e>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),V.parentNode!==le){le.appendChild(V),f.add(y),le.onpaint=_e=>{const Te=_e.changedElements;for(const fe of f)Te.includes(fe.image)&&(fe.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{const Te=n.RGBA,fe=n.RGBA,Ie=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,fe,Ie,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(be&&Le){const le=re(me[0]);t.texStorage2D(n.TEXTURE_2D,Me,ae,le.width,le.height)}for(let le=0,_e=me.length;le<_e;le++)oe=me[le],be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,se,de,oe):t.texImage2D(n.TEXTURE_2D,le,ae,se,de,oe);y.generateMipmaps=!1}else if(be){if(Le){const le=re(V);t.texStorage2D(n.TEXTURE_2D,Me,ae,le.width,le.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,de,V)}else t.texImage2D(n.TEXTURE_2D,0,ae,se,de,V);p(y)&&_(j),$.__version=Q.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ae(R,y,F){if(y.image.length!==6)return;const j=Y(R,y),G=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+F);const Q=i.get(G);if(G.version!==Q.__version||j===!0){t.activeTexture(n.TEXTURE0+F);const $=qe.getPrimaries(qe.workingColorSpace),z=y.colorSpace===Vn?null:qe.getPrimaries(y.colorSpace),V=y.colorSpace===Vn||$===z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const se=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,ae=[];for(let fe=0;fe<6;fe++)!se&&!de?ae[fe]=x(y.image[fe],!0,s.maxCubemapSize):ae[fe]=de?y.image[fe].image:y.image[fe],ae[fe]=ce(y,ae[fe]);const oe=ae[0],me=r.convert(y.format,y.colorSpace),be=r.convert(y.type),Le=v(y.internalFormat,me,be,y.normalized,y.colorSpace),H=y.isVideoTexture!==!0,Me=Q.__version===void 0||j===!0,le=G.dataReady;let _e=w(y,oe);Be(n.TEXTURE_CUBE_MAP,y);let Te;if(se){H&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Le,oe.width,oe.height);for(let fe=0;fe<6;fe++){Te=ae[fe].mipmaps;for(let Ie=0;Ie<Te.length;Ie++){const Ne=Te[Ie];y.format!==sn?me!==null?H?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ne.width,Ne.height,me,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Le,Ne.width,Ne.height,0,Ne.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ne.width,Ne.height,me,be,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Le,Ne.width,Ne.height,0,me,be,Ne.data)}}}else{if(Te=y.mipmaps,H&&Me){Te.length>0&&_e++;const fe=re(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(de){H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ae[fe].width,ae[fe].height,me,be,ae[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Le,ae[fe].width,ae[fe].height,0,me,be,ae[fe].data);for(let Ie=0;Ie<Te.length;Ie++){const gt=Te[Ie].image[fe].image;H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,gt.width,gt.height,me,be,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Le,gt.width,gt.height,0,me,be,gt.data)}}else{H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,me,be,ae[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Le,me,be,ae[fe]);for(let Ie=0;Ie<Te.length;Ie++){const Ne=Te[Ie];H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,me,be,Ne.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Le,me,be,Ne.image[fe])}}}p(y)&&_(n.TEXTURE_CUBE_MAP),Q.__version=G.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ve(R,y,F,j,G,Q){const $=r.convert(F.format,F.colorSpace),z=r.convert(F.type),V=v(F.internalFormat,$,z,F.normalized,F.colorSpace),se=i.get(y),de=i.get(F);if(de.__renderTarget=y,!se.__hasExternalTextures){const ae=Math.max(1,y.width>>Q),oe=Math.max(1,y.height>>Q);G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?t.texImage3D(G,Q,V,ae,oe,y.depth,0,$,z,null):t.texImage2D(G,Q,V,ae,oe,0,$,z,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),xe(y)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,G,de.__webglTexture,0,ct(y)):(G===n.TEXTURE_2D||G>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,G,de.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(R,y,F){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){const j=y.depthTexture,G=j&&j.isDepthTexture?j.type:null,Q=A(y.stencilBuffer,G),$=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(y)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(y),Q,y.width,y.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,R)}else{const j=y.textures;for(let G=0;G<j.length;G++){const Q=j[G],$=r.convert(Q.format,Q.colorSpace),z=r.convert(Q.type),V=v(Q.internalFormat,$,z,Q.normalized,Q.colorSpace);xe(y)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(y),V,y.width,y.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(y),V,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,V,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(R,y,F){const j=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const G=i.get(y.depthTexture);if(G.__renderTarget=y,(!G.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j){if(G.__webglInit===void 0&&(G.__webglInit=!0,y.depthTexture.addEventListener("dispose",E)),G.__webglTexture===void 0){G.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Be(n.TEXTURE_CUBE_MAP,y.depthTexture);const se=r.convert(y.depthTexture.format),de=r.convert(y.depthTexture.type);let ae;y.depthTexture.format===In?ae=n.DEPTH_COMPONENT24:y.depthTexture.format===di&&(ae=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ae,y.width,y.height,0,se,de,null)}}else ne(y.depthTexture,0);const Q=G.__webglTexture,$=ct(y),z=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,V=y.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===In)xe(y)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,z,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,V,z,Q,0);else if(y.depthTexture.format===di)xe(y)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,z,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,V,z,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){const y=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const G=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",G)};j.addEventListener("dispose",G),y.__depthDisposeCallback=G}y.__boundDepthTexture=j}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)je(y.__webglFramebuffer[j],R,j);else{const j=R.texture.mipmaps;j&&j.length>0?je(y.__webglFramebuffer[0],R,0):je(y.__webglFramebuffer,R,0)}else if(F){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=n.createRenderbuffer(),Fe(y.__webglDepthbuffer[j],R,!1);else{const G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Q)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Fe(y.__webglDepthbuffer,R,!1);else{const G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,y,F){const j=i.get(R);y!==void 0&&ve(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Ze(R)}function Ve(R){const y=R.texture,F=i.get(R),j=i.get(y);R.addEventListener("dispose",M);const G=R.textures,Q=R.isWebGLCubeRenderTarget===!0,$=G.length>1;if($||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=y.version,o.memory.textures++),Q){F.__webglFramebuffer=[];for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[z]=[];for(let V=0;V<y.mipmaps.length;V++)F.__webglFramebuffer[z][V]=n.createFramebuffer()}else F.__webglFramebuffer[z]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let z=0;z<y.mipmaps.length;z++)F.__webglFramebuffer[z]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if($)for(let z=0,V=G.length;z<V;z++){const se=i.get(G[z]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&xe(R)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let z=0;z<G.length;z++){const V=G[z];F.__webglColorRenderbuffer[z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[z]);const se=r.convert(V.format,V.colorSpace),de=r.convert(V.type),ae=v(V.internalFormat,se,de,V.normalized,V.colorSpace,R.isXRRenderTarget===!0),oe=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,F.__webglColorRenderbuffer[z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Be(n.TEXTURE_CUBE_MAP,y);for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0)for(let V=0;V<y.mipmaps.length;V++)ve(F.__webglFramebuffer[z][V],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,V);else ve(F.__webglFramebuffer[z],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);p(y)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){for(let z=0,V=G.length;z<V;z++){const se=G[z],de=i.get(se);let ae=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,de.__webglTexture),Be(ae,se),ve(F.__webglFramebuffer,R,se,n.COLOR_ATTACHMENT0+z,ae,0),p(se)&&_(ae)}t.unbindTexture()}else{let z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,j.__webglTexture),Be(z,y),y.mipmaps&&y.mipmaps.length>0)for(let V=0;V<y.mipmaps.length;V++)ve(F.__webglFramebuffer[V],R,y,n.COLOR_ATTACHMENT0,z,V);else ve(F.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,z,0);p(y)&&_(z),t.unbindTexture()}R.depthBuffer&&Ze(R)}function ut(R){const y=R.textures;for(let F=0,j=y.length;F<j;F++){const G=y[F];if(p(G)){const Q=S(R),$=i.get(G).__webglTexture;t.bindTexture(Q,$),_(Q),t.unbindTexture()}}}const ft=[],xt=[];function vt(R){if(R.samples>0){if(xe(R)===!1){const y=R.textures,F=R.width,j=R.height;let G=n.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(R),z=y.length>1;if(z)for(let se=0;se<y.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer);const V=R.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let se=0;se<y.length;se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(G|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(G|=n.STENCIL_BUFFER_BIT)),z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const de=i.get(y[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,F,j,0,0,F,j,G,n.NEAREST),l===!0&&(ft.length=0,xt.length=0,ft.push(n.COLOR_ATTACHMENT0+se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ft.push(Q),xt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),z)for(let se=0;se<y.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const de=i.get(y[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function xe(R){const y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function N(R){const y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function ce(R,y){const F=R.colorSpace,j=R.format,G=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Nr&&F!==Vn&&(qe.getTransfer(F)===it?(j!==sn||G!==qt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",F)),y}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=U,this.getTextureUnits=k,this.setTextureUnits=O,this.setTexture2D=ne,this.setTexture2DArray=Z,this.setTexture3D=he,this.setTextureCube=pe,this.rebindTextures=$e,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=xe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Sy(n,e){function t(i,s=Vn){let r;const o=qe.getTransfer(s);if(i===qt)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Fu)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===_n)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===ku)return n.RGB;if(i===sn)return n.RGBA;if(i===In)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===ju)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===_i)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===vc)return n.RGBA_INTEGER;if(i===xr||i===gr||i===_r||i===vr)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===fo||i===po||i===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xo||i===go||i===_o||i===vo||i===Mo||i===Rr||i===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xo||i===go)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_o)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vo)return r.COMPRESSED_R11_EAC;if(i===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rr)return r.COMPRESSED_RG11_EAC;if(i===yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bo||i===wo||i===So||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===No||i===Po||i===Lo||i===Io||i===Do||i===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ao)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Po)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Do)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uo||i===Oo||i===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uo)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ko||i===jo||i===Cr||i===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`;class Ay{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vn({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ry extends Mi{constructor(e,t){super();const i=this;let s=null,r=1,o=null,c="local-floor",l=1,u=null,h=null,f=null,d=null,m=null,g=null;const b=typeof XRWebGLBinding<"u",x=new Ay,p={},_=t.getContextAttributes();let S=null,v=null;const A=[],w=[],E=new Ke;let M=null;const T=new Ht;T.viewport=new pt;const P=new Ht;P.viewport=new pt;const I=[T,P],L=new Bx;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let B=A[Y];return B===void 0&&(B=new ua,A[Y]=B),B.getTargetRaySpace()},this.getControllerGrip=function(Y){let B=A[Y];return B===void 0&&(B=new ua,A[Y]=B),B.getGripSpace()},this.getHand=function(Y){let B=A[Y];return B===void 0&&(B=new ua,A[Y]=B),B.getHandSpace()};function O(Y){const B=w.indexOf(Y.inputSource);if(B===-1)return;const K=A[B];K!==void 0&&(K.update(Y.inputSource,Y.frame,u||o),K.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<A.length;Y++){const B=w[Y];B!==null&&(w[Y]=null,A[Y].disconnect(B))}U=null,k=null,x.reset();for(const Y in p)delete p[Y];e.setRenderTarget(S),m=null,d=null,f=null,s=null,v=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){c=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",q),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ue=null,Ae=null;_.depth&&(Ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?di:In,ue=_.stencil?Ts:_n);const ve={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new xn(d.textureWidth,d.textureHeight,{format:sn,type:qt,depthTexture:new qi(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new xn(m.framebufferWidth,m.framebufferHeight,{format:sn,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(c),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Y){for(let B=0;B<Y.removed.length;B++){const K=Y.removed[B],ue=w.indexOf(K);ue>=0&&(w[ue]=null,A[ue].disconnect(K))}for(let B=0;B<Y.added.length;B++){const K=Y.added[B];let ue=w.indexOf(K);if(ue===-1){for(let ve=0;ve<A.length;ve++)if(ve>=w.length){w.push(K),ue=ve;break}else if(w[ve]===null){w[ve]=K,ue=ve;break}if(ue===-1)break}const Ae=A[ue];Ae&&Ae.connect(K)}}const ne=new J,Z=new J;function he(Y,B,K){ne.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(K.matrixWorld);const ue=ne.distanceTo(Z),Ae=B.projectionMatrix.elements,ve=K.projectionMatrix.elements,Fe=Ae[14]/(Ae[10]-1),je=Ae[14]/(Ae[10]+1),Ze=(Ae[9]+1)/Ae[5],$e=(Ae[9]-1)/Ae[5],Ve=(Ae[8]-1)/Ae[0],ut=(ve[8]+1)/ve[0],ft=Fe*Ve,xt=Fe*ut,vt=ue/(-Ve+ut),ct=vt*-Ve;if(B.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ct),Y.translateZ(vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(B.projectionMatrix),Y.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const xe=Fe+vt,N=je+vt,ce=ft-ct,re=xt+(ue-ct),R=Ze*je/N*xe,y=$e*je/N*xe;Y.projectionMatrix.makePerspective(ce,re,R,y,xe,N),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pe(Y,B){B===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(B.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let B=Y.near,K=Y.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(K=x.depthFar)),L.near=P.near=T.near=B,L.far=P.far=T.far=K,(U!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,k=L.far),L.layers.mask=Y.layers.mask|6,T.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;const ue=Y.parent,Ae=L.cameras;pe(L,ue);for(let ve=0;ve<Ae.length;ve++)pe(Ae[ve],ue);Ae.length===2?he(L,T,P):L.projectionMatrix.copy(T.projectionMatrix),ge(Y,L,ue)};function ge(Y,B,K){K===null?Y.matrix.copy(B.matrixWorld):(Y.matrix.copy(K.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(B.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(B.projectionMatrix),Y.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ho*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let Oe=null;function ye(Y,B){if(h=B.getViewerPose(u||o),g=B,h!==null){const K=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let ue=!1;K.length!==L.cameras.length&&(L.cameras.length=0,ue=!0);for(let je=0;je<K.length;je++){const Ze=K[je];let $e=null;if(m!==null)$e=m.getViewport(Ze);else{const ut=f.getViewSubImage(d,Ze);$e=ut.viewport,je===0&&(e.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(v))}let Ve=I[je];Ve===void 0&&(Ve=new Ht,Ve.layers.enable(je),Ve.viewport=new pt,I[je]=Ve),Ve.matrix.fromArray(Ze.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ze.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set($e.x,$e.y,$e.width,$e.height),je===0&&(L.matrix.copy(Ve.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ue===!0&&L.cameras.push(Ve)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();const je=f.getDepthInformation(K[0]);je&&je.isValid&&je.texture&&x.init(je,s.renderState)}if(Ae&&Ae.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let je=0;je<K.length;je++){const Ze=K[je].camera;if(Ze){let $e=p[Ze];$e||($e=new Zu,p[Ze]=$e);const Ve=f.getCameraImage(Ze);$e.sourceTexture=Ve}}}}for(let K=0;K<A.length;K++){const ue=w[K],Ae=A[K];ue!==null&&Ae!==void 0&&Ae.update(ue,B,u||o)}Oe&&Oe(Y,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),g=null}const Be=new ih;Be.setAnimationLoop(ye),this.setAnimationLoop=function(Y){Oe=Y},this.dispose=function(){}}}const Cy=new mt,dh=new ze;dh.set(-1,0,0,0,1,0,0,0,1);function Ny(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Ju(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,S,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&m(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),b(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&c(x,p)):p.isPointsMaterial?l(x,p,_,S):p.isSpriteMaterial?u(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Vt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Vt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const _=e.get(p),S=_.envMap,v=_.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(dh),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function c(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,S){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=S*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function b(x,p){const _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Py(n,e,t,i){let s={},r={},o=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,A){const w=A.program;i.uniformBlockBinding(v,w)}function u(v,A){let w=s[v.id];w===void 0&&(x(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",_));const E=A.program;i.updateUBOMapping(v,E);const M=e.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){const A=f();v.__bindingPointIndex=A;const w=n.createBuffer(),E=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,w),w}function f(){for(let v=0;v<c;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const A=s[v.id],w=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,T=w.length;M<T;M++){const P=w[M];if(Array.isArray(P))for(let I=0,L=P.length;I<L;I++)m(P[I],M,I,E);else m(P,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,A,w,E){if(b(v,A,w,E)===!0){const M=v.__offset,T=v.value;if(Array.isArray(T)){let P=0;for(let I=0;I<T.length;I++){const L=T[I],U=p(L);g(L,v.__data,P),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(P+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function g(v,A,w){typeof v=="number"||typeof v=="boolean"?A[0]=v:v.isMatrix3?(A[0]=v.elements[0],A[1]=v.elements[1],A[2]=v.elements[2],A[3]=0,A[4]=v.elements[3],A[5]=v.elements[4],A[6]=v.elements[5],A[7]=0,A[8]=v.elements[6],A[9]=v.elements[7],A[10]=v.elements[8],A[11]=0):ArrayBuffer.isView(v)?A.set(new v.constructor(v.buffer,v.byteOffset,A.length)):v.toArray(A,w)}function b(v,A,w,E){const M=v.value,T=A+"_"+w;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{const P=E[T];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function x(v){const A=v.uniforms;let w=0;const E=16;for(let T=0,P=A.length;T<P;T++){const I=Array.isArray(A[T])?A[T]:[A[T]];for(let L=0,U=I.length;L<U;L++){const k=I[L],O=Array.isArray(k.value)?k.value:[k.value];for(let q=0,W=O.length;q<W;q++){const ne=O[q],Z=p(ne),he=w%E,pe=he%Z.boundary,ge=he+pe;w+=pe,ge!==0&&E-ge<Z.storage&&(w+=E-ge),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=Z.storage}}}const M=w%E;return M>0&&(w+=E-M),v.__size=w,v.__cache={},this}function p(v){const A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=48,A.storage=48):v.isMatrix4?(A.boundary=64,A.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),A}function _(v){const A=v.target;A.removeEventListener("dispose",_);const w=o.indexOf(A.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function S(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:u,dispose:S}}const Ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let dn=null;function Iy(){return dn===null&&(dn=new wx(Ly,16,16,_i,Ln),dn.name="DFG_LUT",dn.minFilter=Ut,dn.magFilter=Ut,dn.wrapS=An,dn.wrapT=An,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}class uh{constructor(e={}){const{canvas:t=tx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=qt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const b=m,x=new Set([vc,_c,gc]),p=new Set([qt,_n,Es,Ts,mc,xc]),_=new Uint32Array(4),S=new Int32Array(4),v=new J;let A=null,w=null;const E=[],M=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,L=null,U=null,k=null,O=null;this._outputColorSpace=Zt;let q=0,W=0,ne=null,Z=-1,he=null;const pe=new pt,ge=new pt;let Oe=null;const ye=new Xe(0);let Be=0,Y=t.width,B=t.height,K=1,ue=null,Ae=null;const ve=new pt(0,0,Y,B),Fe=new pt(0,0,Y,B);let je=!1;const Ze=new wc;let $e=!1,Ve=!1;const ut=new mt,ft=new J,xt=new pt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function xe(){return ne===null?K:1}let N=i;function ce(C,X){return t.getContext(C,X)}try{const C={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fc}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",an,!1),N===null){const X="webgl2";if(N=ce(X,C),N===null)throw ce(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(C){throw Qe("WebGLRenderer: "+C.message),C}let re,R,y,F,j,G,Q,$,z,V,se,de,ae,oe,me,be,Le,H,Me,le,_e,Te,fe;function Ie(){re=new Iv(N),re.init(),_e=new Sy(N,re),R=new Ev(N,re,e,_e),y=new by(N,re),R.reversedDepthBuffer&&d&&y.buffers.depth.setReversed(!0),U=N.createFramebuffer(),k=N.createFramebuffer(),O=N.createFramebuffer(),F=new Uv(N),j=new cy,G=new wy(N,re,y,j,R,_e,F),Q=new Lv(P),$=new jx(N),Te=new wv(N,$),z=new Dv(N,$,F,Te),V=new Bv(N,z,$,Te,F),H=new Ov(N,R,G),me=new Tv(j),se=new oy(P,Q,re,R,Te,me),de=new Ny(P,j),ae=new dy,oe=new xy(re),Le=new bv(P,Q,y,V,g,l),be=new yy(P,V,R),fe=new Py(N,F,R,y),Me=new Sv(N,re,F),le=new Fv(N,re,F),F.programs=se.programs,P.capabilities=R,P.extensions=re,P.properties=j,P.renderLists=ae,P.shadowMap=be,P.state=y,P.info=F}Ie(),b!==qt&&(T=new jv(b,t.width,t.height,c,s,r));const Ne=new Ry(P,N);this.xr=Ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(Y,B,!1))},this.getSize=function(C){return C.set(Y,B)},this.setSize=function(C,X,ie=!0){if(Ne.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=C,B=X,t.width=Math.floor(C*K),t.height=Math.floor(X*K),ie===!0&&(t.style.width=C+"px",t.style.height=X+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(Y*K,B*K).floor()},this.setDrawingBufferSize=function(C,X,ie){Y=C,B=X,K=ie,t.width=Math.floor(C*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(b===qt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(pe)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,X,ie,ee){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,X,ie,ee),y.viewport(pe.copy(ve).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(Fe)},this.setScissor=function(C,X,ie,ee){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,X,ie,ee),y.scissor(ge.copy(Fe).multiplyScalar(K).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(C){y.setScissorTest(je=C)},this.setOpaqueSort=function(C){ue=C},this.setTransparentSort=function(C){Ae=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ie=!0){let ee=0;if(C){let te=!1;if(ne!==null){const Ee=ne.texture.format;te=x.has(Ee)}if(te){const Ee=ne.texture.type,Ce=p.has(Ee),Se=Le.getClearColor(),Pe=Le.getClearAlpha(),De=Se.r,Ge=Se.g,We=Se.b;Ce?(_[0]=De,_[1]=Ge,_[2]=We,_[3]=Pe,N.clearBufferuiv(N.COLOR,0,_)):(S[0]=De,S[1]=Ge,S[2]=We,S[3]=Pe,N.clearBufferiv(N.COLOR,0,S))}else ee|=N.COLOR_BUFFER_BIT}X&&(ee|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&N.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),Le.dispose(),ae.dispose(),oe.dispose(),j.dispose(),Q.dispose(),V.dispose(),Te.dispose(),fe.dispose(),se.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",jc),Ne.removeEventListener("sessionend",zc),Kn.stop()};function gt(C){C.preventDefault(),_l("WebGLRenderer: Context Lost."),I=!0}function lt(){_l("WebGLRenderer: Context Restored."),I=!1;const C=F.autoReset,X=be.enabled,ie=be.autoUpdate,ee=be.needsUpdate,te=be.type;Ie(),F.autoReset=C,be.enabled=X,be.autoUpdate=ie,be.needsUpdate=ee,be.type=te}function an(C){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function on(C){const X=C.target;X.removeEventListener("dispose",on),Dh(X)}function Dh(C){Fh(C),j.remove(C)}function Fh(C){const X=j.get(C).programs;X!==void 0&&(X.forEach(function(ie){se.releaseProgram(ie)}),C.isShaderMaterial&&se.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ie,ee,te,Ee){X===null&&(X=vt);const Ce=te.isMesh&&te.matrixWorld.determinantAffine()<0,Se=Bh(C,X,ie,ee,te);y.setMaterial(ee,Ce);let Pe=ie.index,De=1;if(ee.wireframe===!0){if(Pe=z.getWireframeAttribute(ie),Pe===void 0)return;De=2}const Ge=ie.drawRange,We=ie.attributes.position;let Ue=Ge.start*De,st=(Ge.start+Ge.count)*De;Ee!==null&&(Ue=Math.max(Ue,Ee.start*De),st=Math.min(st,(Ee.start+Ee.count)*De)),Pe!==null?(Ue=Math.max(Ue,0),st=Math.min(st,Pe.count)):We!=null&&(Ue=Math.max(Ue,0),st=Math.min(st,We.count));const Mt=st-Ue;if(Mt<0||Mt===1/0)return;Te.setup(te,ee,Se,ie,Pe);let _t,at=Me;if(Pe!==null&&(_t=$.get(Pe),at=le,at.setIndex(_t)),te.isMesh)ee.wireframe===!0?(y.setLineWidth(ee.wireframeLinewidth*xe()),at.setMode(N.LINES)):at.setMode(N.TRIANGLES);else if(te.isLine){let Lt=ee.linewidth;Lt===void 0&&(Lt=1),y.setLineWidth(Lt*xe()),te.isLineSegments?at.setMode(N.LINES):te.isLineLoop?at.setMode(N.LINE_LOOP):at.setMode(N.LINE_STRIP)}else te.isPoints?at.setMode(N.POINTS):te.isSprite&&at.setMode(N.TRIANGLES);if(te.isBatchedMesh)if(re.get("WEBGL_multi_draw"))at.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Lt=te._multiDrawStarts,Re=te._multiDrawCounts,Wt=te._multiDrawCount,Je=Pe?$.get(Pe).bytesPerElement:1,Yt=j.get(ee).currentProgram.getUniforms();for(let cn=0;cn<Wt;cn++)Yt.setValue(N,"_gl_DrawID",cn),at.render(Lt[cn]/Je,Re[cn])}else if(te.isInstancedMesh)at.renderInstances(Ue,Mt,te.count);else if(ie.isInstancedBufferGeometry){const Lt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Re=Math.min(ie.instanceCount,Lt);at.renderInstances(Ue,Mt,Re)}else at.render(Ue,Mt)};function kc(C,X,ie){C.transparent===!0&&C.side===En&&C.forceSinglePass===!1?(C.side=Vt,C.needsUpdate=!0,Is(C,X,ie),C.side=qn,C.needsUpdate=!0,Is(C,X,ie),C.side=En):Is(C,X,ie)}this.compile=function(C,X,ie=null){ie===null&&(ie=C),w=oe.get(ie),w.init(X),M.push(w),ie.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),C!==ie&&C.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights();const ee=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){const Se=Ee[Ce];kc(Se,ie,te),ee.add(Se)}else kc(Ee,ie,te),ee.add(Ee)}),w=M.pop(),ee},this.compileAsync=function(C,X,ie=null){const ee=this.compile(C,X,ie);return new Promise(te=>{function Ee(){if(ee.forEach(function(Ce){j.get(Ce).currentProgram.isReady()&&ee.delete(Ce)}),ee.size===0){te(C);return}setTimeout(Ee,10)}re.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Vr=null;function Uh(C){Vr&&Vr(C)}function jc(){Kn.stop()}function zc(){Kn.start()}const Kn=new ih;Kn.setAnimationLoop(Uh),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(C){Vr=C,Ne.setAnimationLoop(C),C===null?Kn.stop():Kn.start()},Ne.addEventListener("sessionstart",jc),Ne.addEventListener("sessionend",zc),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,X);const ie=Ne.enabled===!0&&Ne.isPresenting===!0,ee=T!==null&&(ne===null||ie)&&T.begin(P,ne);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(X),X=Ne.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,X,ne),w=oe.get(C,M.length),w.init(X),w.state.textureUnits=G.getTextureUnits(),M.push(w),ut.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Ze.setFromProjectionMatrix(ut,pn,X.reversedDepth),Ve=this.localClippingEnabled,$e=me.init(this.clippingPlanes,Ve),A=ae.get(C,E.length),A.init(),E.push(A),Ne.enabled===!0&&Ne.isPresenting===!0){const Ce=P.xr.getDepthSensingMesh();Ce!==null&&Wr(Ce,X,-1/0,P.sortObjects)}Wr(C,X,0,P.sortObjects),A.finish(),P.sortObjects===!0&&A.sort(ue,Ae,X.reversedDepth),ct=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,ct&&Le.addToRenderList(A,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$e===!0&&me.beginShadows();const te=w.state.shadowsArray;if(be.render(te,C,X),$e===!0&&me.endShadows(),(ee&&T.hasRenderPass())===!1){const Ce=A.opaque,Se=A.transmissive;if(w.setupLights(),X.isArrayCamera){const Pe=X.cameras;if(Se.length>0)for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De];Hc(Ce,Se,C,We)}ct&&Le.render(C);for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De];Gc(A,C,We,We.viewport)}}else Se.length>0&&Hc(Ce,Se,C,X),ct&&Le.render(C),Gc(A,C,X)}ne!==null&&W===0&&(G.updateMultisampleRenderTarget(ne),G.updateRenderTargetMipmap(ne)),ee&&T.end(P),C.isScene===!0&&C.onAfterRender(P,C,X),Te.resetDefaultState(),Z=-1,he=null,M.pop(),M.length>0?(w=M[M.length-1],G.setTextureUnits(w.state.textureUnits),$e===!0&&me.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?A=E[E.length-1]:A=null,L!==null&&L.renderEnd()};function Wr(C,X,ie,ee){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLightProbeGrid)w.pushLightProbeGrid(C);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ze.intersectsSprite(C)){ee&&xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const Ce=V.update(C),Se=C.material;Se.visible&&A.push(C,Ce,Se,ie,xt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ze.intersectsObject(C))){const Ce=V.update(C),Se=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xt.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),xt.copy(Ce.boundingSphere.center)),xt.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Se)){const Pe=Ce.groups;for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De],Ue=Se[We.materialIndex];Ue&&Ue.visible&&A.push(C,Ce,Ue,ie,xt.z,We)}}else Se.visible&&A.push(C,Ce,Se,ie,xt.z,null)}}const Ee=C.children;for(let Ce=0,Se=Ee.length;Ce<Se;Ce++)Wr(Ee[Ce],X,ie,ee)}function Gc(C,X,ie,ee){const{opaque:te,transmissive:Ee,transparent:Ce}=C;w.setupLightsView(ie),$e===!0&&me.setGlobalState(P.clippingPlanes,ie),ee&&y.viewport(pe.copy(ee)),te.length>0&&Ls(te,X,ie),Ee.length>0&&Ls(Ee,X,ie),Ce.length>0&&Ls(Ce,X,ie),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Hc(C,X,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){const Ue=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new xn(1,1,{generateMipmaps:!0,type:Ue?Ln:qt,minFilter:li,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace})}const Ee=w.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||pe;Ee.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);const Se=P.getRenderTarget(),Pe=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(ye),Be=P.getClearAlpha(),Be<1&&P.setClearColor(16777215,.5),P.clear(),ct&&Le.render(ie);const Ge=P.toneMapping;P.toneMapping=mn;const We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),$e===!0&&me.setGlobalState(P.clippingPlanes,ee),Ls(C,ie,ee),G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let st=0,Mt=X.length;st<Mt;st++){const _t=X[st],{object:at,geometry:Lt,material:Re,group:Wt}=_t;if(Re.side===En&&at.layers.test(ee.layers)){const Je=Re.side;Re.side=Vt,Re.needsUpdate=!0,Vc(at,ie,ee,Lt,Re,Wt),Re.side=Je,Re.needsUpdate=!0,Ue=!0}}Ue===!0&&(G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Se,Pe,De),P.setClearColor(ye,Be),We!==void 0&&(ee.viewport=We),P.toneMapping=Ge}function Ls(C,X,ie){const ee=X.isScene===!0?X.overrideMaterial:null;for(let te=0,Ee=C.length;te<Ee;te++){const Ce=C[te],{object:Se,geometry:Pe,group:De}=Ce;let Ge=Ce.material;Ge.allowOverride===!0&&ee!==null&&(Ge=ee),Se.layers.test(ie.layers)&&Vc(Se,X,ie,Pe,Ge,De)}}function Vc(C,X,ie,ee,te,Ee){C.onBeforeRender(P,X,ie,ee,te,Ee),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(P,X,ie,ee,C,Ee),te.transparent===!0&&te.side===En&&te.forceSinglePass===!1?(te.side=Vt,te.needsUpdate=!0,P.renderBufferDirect(ie,X,ee,te,C,Ee),te.side=qn,te.needsUpdate=!0,P.renderBufferDirect(ie,X,ee,te,C,Ee),te.side=En):P.renderBufferDirect(ie,X,ee,te,C,Ee),C.onAfterRender(P,X,ie,ee,te,Ee)}function Is(C,X,ie){X.isScene!==!0&&(X=vt);const ee=j.get(C),te=w.state.lights,Ee=w.state.shadowsArray,Ce=te.state.version,Se=se.getParameters(C,te.state,Ee,X,ie,w.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Se);let De=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,ee.fog=X.fog;const Ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=Q.get(C.envMap||ee.environment,Ge),ee.envMapRotation=ee.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,De===void 0&&(C.addEventListener("dispose",on),De=new Map,ee.programs=De);let We=De.get(Pe);if(We!==void 0){if(ee.currentProgram===We&&ee.lightsStateVersion===Ce)return $c(C,Se),We}else Se.uniforms=se.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ie,Se),C.onBeforeCompile(Se,P),We=se.acquireProgram(Se,Pe),De.set(Pe,We),ee.uniforms=Se.uniforms;const Ue=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=me.uniform),$c(C,Se),ee.needsLights=jh(C),ee.lightsStateVersion=Ce,ee.needsLights&&(Ue.ambientLightColor.value=te.state.ambient,Ue.lightProbe.value=te.state.probe,Ue.directionalLights.value=te.state.directional,Ue.directionalLightShadows.value=te.state.directionalShadow,Ue.spotLights.value=te.state.spot,Ue.spotLightShadows.value=te.state.spotShadow,Ue.rectAreaLights.value=te.state.rectArea,Ue.ltc_1.value=te.state.rectAreaLTC1,Ue.ltc_2.value=te.state.rectAreaLTC2,Ue.pointLights.value=te.state.point,Ue.pointLightShadows.value=te.state.pointShadow,Ue.hemisphereLights.value=te.state.hemi,Ue.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ue.spotLightMatrix.value=te.state.spotLightMatrix,Ue.spotLightMap.value=te.state.spotLightMap,Ue.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.lightProbeGrid=w.state.lightProbeGridArray.length>0,ee.currentProgram=We,ee.uniformsList=null,We}function Wc(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Mr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function $c(C,X){const ie=j.get(C);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function Oh(C,X){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;v.setFromMatrixPosition(X.matrixWorld);for(let ie=0,ee=C.length;ie<ee;ie++){const te=C[ie];if(te.texture!==null&&te.boundingBox.containsPoint(v))return te}return null}function Bh(C,X,ie,ee,te){X.isScene!==!0&&(X=vt),G.resetTextureUnits();const Ee=X.fog,Ce=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?X.environment:null,Se=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:qe.workingColorSpace,Pe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,De=Q.get(ee.envMap||Ce,Pe),Ge=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,We=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ue=!!ie.morphAttributes.position,st=!!ie.morphAttributes.normal,Mt=!!ie.morphAttributes.color;let _t=mn;ee.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(_t=P.toneMapping);const at=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Lt=at!==void 0?at.length:0,Re=j.get(ee),Wt=w.state.lights;if($e===!0&&(Ve===!0||C!==he)){const dt=C===he&&ee.id===Z;me.setState(ee,C,dt)}let Je=!1;ee.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Wt.state.version||Re.outputColorSpace!==Se||te.isBatchedMesh&&Re.batching===!1||!te.isBatchedMesh&&Re.batching===!0||te.isBatchedMesh&&Re.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Re.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Re.instancing===!1||!te.isInstancedMesh&&Re.instancing===!0||te.isSkinnedMesh&&Re.skinning===!1||!te.isSkinnedMesh&&Re.skinning===!0||te.isInstancedMesh&&Re.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Re.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Re.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Re.instancingMorph===!1&&te.morphTexture!==null||Re.envMap!==De||ee.fog===!0&&Re.fog!==Ee||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==me.numPlanes||Re.numIntersection!==me.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==We||Re.morphTargets!==Ue||Re.morphNormals!==st||Re.morphColors!==Mt||Re.toneMapping!==_t||Re.morphTargetsCount!==Lt||!!Re.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Je=!0):(Je=!0,Re.__version=ee.version);let Yt=Re.currentProgram;Je===!0&&(Yt=Is(ee,X,te),L&&ee.isNodeMaterial&&L.onUpdateProgram(ee,Yt,Re));let cn=!1,Fn=!1,yi=!1;const ot=Yt.getUniforms(),yt=Re.uniforms;if(y.useProgram(Yt.program)&&(cn=!0,Fn=!0,yi=!0),ee.id!==Z&&(Z=ee.id,Fn=!0),Re.needsLights){const dt=Oh(w.state.lightProbeGridArray,te);Re.lightProbeGrid!==dt&&(Re.lightProbeGrid=dt,Fn=!0)}if(cn||he!==C){y.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ot.setValue(N,"projectionMatrix",C.projectionMatrix),ot.setValue(N,"viewMatrix",C.matrixWorldInverse);const On=ot.map.cameraPosition;On!==void 0&&On.setValue(N,ft.setFromMatrixPosition(C.matrixWorld)),R.logarithmicDepthBuffer&&ot.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ot.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),he!==C&&(he=C,Fn=!0,yi=!0)}if(Re.needsLights&&(Wt.state.directionalShadowMap.length>0&&ot.setValue(N,"directionalShadowMap",Wt.state.directionalShadowMap,G),Wt.state.spotShadowMap.length>0&&ot.setValue(N,"spotShadowMap",Wt.state.spotShadowMap,G),Wt.state.pointShadowMap.length>0&&ot.setValue(N,"pointShadowMap",Wt.state.pointShadowMap,G)),te.isSkinnedMesh){ot.setOptional(N,te,"bindMatrix"),ot.setOptional(N,te,"bindMatrixInverse");const dt=te.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),ot.setValue(N,"boneTexture",dt.boneTexture,G))}te.isBatchedMesh&&(ot.setOptional(N,te,"batchingTexture"),ot.setValue(N,"batchingTexture",te._matricesTexture,G),ot.setOptional(N,te,"batchingIdTexture"),ot.setValue(N,"batchingIdTexture",te._indirectTexture,G),ot.setOptional(N,te,"batchingColorTexture"),te._colorsTexture!==null&&ot.setValue(N,"batchingColorTexture",te._colorsTexture,G));const Un=ie.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&H.update(te,ie,Yt),(Fn||Re.receiveShadow!==te.receiveShadow)&&(Re.receiveShadow=te.receiveShadow,ot.setValue(N,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&X.environment!==null&&(yt.envMapIntensity.value=X.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Iy()),Fn){if(ot.setValue(N,"toneMappingExposure",P.toneMappingExposure),Re.needsLights&&kh(yt,yi),Ee&&ee.fog===!0&&de.refreshFogUniforms(yt,Ee),de.refreshMaterialUniforms(yt,ee,K,B,w.state.transmissionRenderTarget[C.id]),Re.needsLights&&Re.lightProbeGrid){const dt=Re.lightProbeGrid;yt.probesSH.value=dt.texture,yt.probesMin.value.copy(dt.boundingBox.min),yt.probesMax.value.copy(dt.boundingBox.max),yt.probesResolution.value.copy(dt.resolution)}Mr.upload(N,Wc(Re),yt,G)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Mr.upload(N,Wc(Re),yt,G),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ot.setValue(N,"center",te.center),ot.setValue(N,"modelViewMatrix",te.modelViewMatrix),ot.setValue(N,"normalMatrix",te.normalMatrix),ot.setValue(N,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){const dt=ee.uniformsGroups;for(let On=0,bi=dt.length;On<bi;On++){const Xc=dt[On];fe.update(Xc,Yt),fe.bind(Xc,Yt)}}return Yt}function kh(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function jh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(C,X,ie){const ee=j.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),j.get(C.texture).__webglTexture=X,j.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const ie=j.get(C);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,ie=0){ne=C,q=X,W=ie;let ee=null,te=!1,Ee=!1;if(C){const Se=j.get(C);if(Se.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(N.FRAMEBUFFER,Se.__webglFramebuffer),pe.copy(C.viewport),ge.copy(C.scissor),Oe=C.scissorTest,y.viewport(pe),y.scissor(ge),y.setScissorTest(Oe),Z=-1;return}else if(Se.__webglFramebuffer===void 0)G.setupRenderTarget(C);else if(Se.__hasExternalTextures)G.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ge=C.depthTexture;if(Se.__boundDepthTexture!==Ge){if(Ge!==null&&j.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(C)}}const Pe=C.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ee=!0);const De=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(De[X])?ee=De[X][ie]:ee=De[X],te=!0):C.samples>0&&G.useMultisampledRTT(C)===!1?ee=j.get(C).__webglMultisampledFramebuffer:Array.isArray(De)?ee=De[ie]:ee=De,pe.copy(C.viewport),ge.copy(C.scissor),Oe=C.scissorTest}else pe.copy(ve).multiplyScalar(K).floor(),ge.copy(Fe).multiplyScalar(K).floor(),Oe=je;if(ie!==0&&(ee=U),y.bindFramebuffer(N.FRAMEBUFFER,ee)&&y.drawBuffers(C,ee),y.viewport(pe),y.scissor(ge),y.setScissorTest(Oe),te){const Se=j.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Se.__webglTexture,ie)}else if(Ee){const Se=X;for(let Pe=0;Pe<C.textures.length;Pe++){const De=j.get(C.textures[Pe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Pe,De.__webglTexture,ie,Se)}}else if(C!==null&&ie!==0){const Se=j.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Se.__webglTexture,ie)}Z=-1},this.readRenderTargetPixels=function(C,X,ie,ee,te,Ee,Ce,Se=0){if(!(C&&C.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){y.bindFramebuffer(N.FRAMEBUFFER,Pe);try{const De=C.textures[Se],Ge=De.format,We=De.type;if(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Se),!R.textureFormatReadable(Ge)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(We)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ee&&ie>=0&&ie<=C.height-te&&N.readPixels(X,ie,ee,te,_e.convert(Ge),_e.convert(We),Ee)}finally{const De=ne!==null?j.get(ne).__webglFramebuffer:null;y.bindFramebuffer(N.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(C,X,ie,ee,te,Ee,Ce,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe)if(X>=0&&X<=C.width-ee&&ie>=0&&ie<=C.height-te){y.bindFramebuffer(N.FRAMEBUFFER,Pe);const De=C.textures[Se],Ge=De.format,We=De.type;if(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Se),!R.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.bufferData(N.PIXEL_PACK_BUFFER,Ee.byteLength,N.STREAM_READ),N.readPixels(X,ie,ee,te,_e.convert(Ge),_e.convert(We),0);const st=ne!==null?j.get(ne).__webglFramebuffer:null;y.bindFramebuffer(N.FRAMEBUFFER,st);const Mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nx(N,Mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ee),N.deleteBuffer(Ue),N.deleteSync(Mt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,ie=0){const ee=Math.pow(2,-ie),te=Math.floor(C.image.width*ee),Ee=Math.floor(C.image.height*ee),Ce=X!==null?X.x:0,Se=X!==null?X.y:0;G.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ie,0,0,Ce,Se,te,Ee),y.unbindTexture()},this.copyTextureToTexture=function(C,X,ie=null,ee=null,te=0,Ee=0){let Ce,Se,Pe,De,Ge,We,Ue,st,Mt;const _t=C.isCompressedTexture?C.mipmaps[Ee]:C.image;if(ie!==null)Ce=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,De=ie.min.x,Ge=ie.min.y,We=ie.isBox3?ie.min.z:0;else{const yt=Math.pow(2,-te);Ce=Math.floor(_t.width*yt),Se=Math.floor(_t.height*yt),C.isDataArrayTexture?Pe=_t.depth:C.isData3DTexture?Pe=Math.floor(_t.depth*yt):Pe=1,De=0,Ge=0,We=0}ee!==null?(Ue=ee.x,st=ee.y,Mt=ee.z):(Ue=0,st=0,Mt=0);const at=_e.convert(X.format),Lt=_e.convert(X.type);let Re;X.isData3DTexture?(G.setTexture3D(X,0),Re=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(G.setTexture2DArray(X,0),Re=N.TEXTURE_2D_ARRAY):(G.setTexture2D(X,0),Re=N.TEXTURE_2D),y.activeTexture(N.TEXTURE0),y.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),y.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),y.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const Wt=y.getParameter(N.UNPACK_ROW_LENGTH),Je=y.getParameter(N.UNPACK_IMAGE_HEIGHT),Yt=y.getParameter(N.UNPACK_SKIP_PIXELS),cn=y.getParameter(N.UNPACK_SKIP_ROWS),Fn=y.getParameter(N.UNPACK_SKIP_IMAGES);y.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),y.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),y.pixelStorei(N.UNPACK_SKIP_PIXELS,De),y.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),y.pixelStorei(N.UNPACK_SKIP_IMAGES,We);const yi=C.isDataArrayTexture||C.isData3DTexture,ot=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const yt=j.get(C),Un=j.get(X),dt=j.get(yt.__renderTarget),On=j.get(Un.__renderTarget);y.bindFramebuffer(N.READ_FRAMEBUFFER,dt.__webglFramebuffer),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let bi=0;bi<Pe;bi++)yi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,j.get(C).__webglTexture,te,We+bi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,j.get(X).__webglTexture,Ee,Mt+bi)),N.blitFramebuffer(De,Ge,Ce,Se,Ue,st,Ce,Se,N.DEPTH_BUFFER_BIT,N.NEAREST);y.bindFramebuffer(N.READ_FRAMEBUFFER,null),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||j.has(C)){const yt=j.get(C),Un=j.get(X);y.bindFramebuffer(N.READ_FRAMEBUFFER,k),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let dt=0;dt<Pe;dt++)yi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.__webglTexture,te,We+dt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,te),ot?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Un.__webglTexture,Ee,Mt+dt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Un.__webglTexture,Ee),te!==0?N.blitFramebuffer(De,Ge,Ce,Se,Ue,st,Ce,Se,N.COLOR_BUFFER_BIT,N.NEAREST):ot?N.copyTexSubImage3D(Re,Ee,Ue,st,Mt+dt,De,Ge,Ce,Se):N.copyTexSubImage2D(Re,Ee,Ue,st,De,Ge,Ce,Se);y.bindFramebuffer(N.READ_FRAMEBUFFER,null),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ot?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,Lt,_t.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,_t.data):N.texSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,Lt,_t):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ee,Ue,st,Ce,Se,at,Lt,_t.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ee,Ue,st,_t.width,_t.height,at,_t.data):N.texSubImage2D(N.TEXTURE_2D,Ee,Ue,st,Ce,Se,at,Lt,_t);y.pixelStorei(N.UNPACK_ROW_LENGTH,Wt),y.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je),y.pixelStorei(N.UNPACK_SKIP_PIXELS,Yt),y.pixelStorei(N.UNPACK_SKIP_ROWS,cn),y.pixelStorei(N.UNPACK_SKIP_IMAGES,Fn),Ee===0&&X.generateMipmaps&&N.generateMipmap(Re),y.unbindTexture()},this.initRenderTarget=function(C){j.get(C).__webglFramebuffer===void 0&&G.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?G.setTextureCube(C,0):C.isData3DTexture?G.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?G.setTexture2DArray(C,0):G.setTexture2D(C,0),y.unbindTexture()},this.resetState=function(){q=0,W=0,ne=null,y.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const Dy=[{text:"Вопросы кончились",sub:"сближение с массивом данных",crack:0,light:2875596},{text:"Считаем результаты..",sub:"манёвр уклонения выполнен",crack:1,light:15357964},{text:"Финал уже близко",sub:"отказ двигателя левого борта",crack:2,light:16723804},{text:"Кто же победил?",sub:"критический разлом системы",crack:4,light:10116351,final:!0}],Fa=[3400,2700,2200,1900],Xo=640,ud=560,Fy=320,hd=["#2be0cc","#ea580c","#9a5cff","#ff2f5c","#4d9fff"],Ua=220,lr=300,fd=.46,pd=820,us=n=>-(n+1)*Xo,Uy=n=>n===1?1:1-Math.pow(2,-10*n),hs=n=>new Promise(e=>setTimeout(e,n));function Oy(){const n=new ui,e=[],t=new ti({color:8003624,metalness:.55,roughness:.38,emissive:1705224,emissiveIntensity:.4}),i=new Ec(.42,.95,12),s=new ht(i,t);s.rotation.x=Math.PI/2,s.position.set(0,0,-1.55),n.add(s),e.push(i,t);const r=new Gi(.42,.36,1.9,12),o=new ht(r,t);o.rotation.x=Math.PI/2,o.position.set(0,0,-.15),n.add(o),e.push(r);const c=new vi(.5,.14,1),l=new ti({color:1316636,metalness:.5,roughness:.6}),u=new ht(c,l);u.position.set(.08,.38,-.1),u.rotation.z=.1,n.add(u),e.push(c,l);const h=new ti({color:790547,emissive:2875596,emissiveIntensity:2.2,metalness:.2,roughness:.3}),f=new Ir(.13,12,12),d=new ht(f,h);d.position.set(0,-.05,-2),n.add(d),e.push(f,h);const m=new Ir(.06,8,8);[-.22,.22].forEach(T=>{const P=new ht(m,h);P.position.set(T,.12,-1.7),n.add(P)}),e.push(m);const g=new Gi(.06,.06,1.4,6),b=new ti({color:1711394,metalness:.7,roughness:.4});e.push(g,b);const x=new vi(.04,.86,.05),p=new ti({color:658447,metalness:.4,roughness:.6});e.push(x,p);const _=new Gi(.5,.5,.07,16),S=new ti({color:1382429,metalness:.6,roughness:.45});e.push(_,S);const v=new Tc(.6,.09,8,20);e.push(v);function A(T,P){const I=new ui,L=new ht(g,b);L.rotation.z=Math.PI/2,L.position.set(T*.72,-.08,.15),I.add(L);const U=T*1.45,k=new ht(_,S);k.rotation.x=Math.PI/2,k.position.set(U,-.08,.15),I.add(k);const O=new ti({color:855826,metalness:.75,roughness:.3,emissive:P,emissiveIntensity:1.4}),q=new ht(v,O);q.position.copy(k.position),I.add(q),e.push(O);const W=new ui;W.position.copy(k.position);for(let ne=0;ne<5;ne++){const Z=new ht(x,p);Z.rotation.z=ne/5*Math.PI,W.add(Z)}return I.add(W),{pod:I,rim:q,spokes:W}}const w=A(-1,2875596),E=A(1,15357964);n.add(w.pod,E.pod);const M=new pi(2875596,2.2,14,2);return M.position.set(0,0,-1.4),n.add(M),{group:n,rotorL:w,rotorR:E,engineLight:M,disposables:e}}function By(n=60){const e=new Bt,t=new Float32Array(n*3),i=new Float32Array(n),s=new Float32Array(n*3);e.setAttribute("position",new zt(t,3));const r=new zr({color:16757575,size:2.6,transparent:!0,opacity:.9,blending:xi,depthWrite:!1}),o=new Sc(e,r);let c=0;function l(h,f,d,m){for(let g=0;g<m;g++){const b=c;c=(c+1)%n,i[b]=.4+Math.random()*.35,t[b*3]=h,t[b*3+1]=f,t[b*3+2]=d,s[b*3]=(Math.random()-.5)*3.2,s[b*3+1]=(Math.random()-.5)*3.2-1,s[b*3+2]=(Math.random()-.5)*3.2}}function u(h){for(let f=0;f<n;f++){if(i[f]<=0){t[f*3+1]=-9999;continue}i[f]-=h,t[f*3]+=s[f*3]*h,t[f*3+1]+=s[f*3+1]*h,t[f*3+2]+=s[f*3+2]*h,i[f]<=0&&(t[f*3+1]=-9999)}e.attributes.position.needsUpdate=!0}return{points:o,geo:e,mat:r,spawn:l,tick:u}}function ky({onDone:n,phases:e=Dy}){const t=D.useRef(null),i=D.useRef(null),s=D.useRef(null),r=D.useRef(null),o=D.useRef(null),c=D.useRef(null),l=D.useRef(null),u=D.useRef(n);u.current=n;const h=D.useRef(e);h.current=e;const f=D.useRef(()=>{});Yd();const d=D.useMemo(()=>e.map(m=>m.text).join(" → "),[e]);return D.useEffect(()=>{let m=!1,g=!1;const b=()=>{g||(g=!0,u.current())};f.current=b;const x=h.current,p=l.current,_=i.current,S=(_==null?void 0:_.getContext("2d"))??null;let v=[],A=0;function w(){_&&(_.width=window.innerWidth,_.height=window.innerHeight)}w();function E(xe,N){v=[];let ce=0;const re=7;function R(F,j,G,Q,$,z){const V=3+Math.floor(Math.random()*4),se=[[F,j]];let de=G,ae=F,oe=j;for(let me=0;me<V;me++){de+=(Math.random()-.5)*.9;const be=Q/V*(.55+Math.random()*.85);if(ae+=Math.cos(de)*be,oe+=Math.sin(de)*be,se.push([ae,oe]),$>0&&Math.random()<.58){const Le=de+(Math.random()<.5?1:-1)*(.4+Math.random()*1.1);R(ae,oe,Le,Q*(.3+Math.random()*.35),$-1,z*.76)}}v.push({pts:se,color:hd[ce++%hd.length],width:z})}for(let F=0;F<re;F++){const j=xe*(.1+Math.random()*.8),G=N*(.08+Math.random()*.84),Q=7+Math.floor(Math.random()*7);let $=Math.random()*Math.PI*2;for(let z=0;z<Q;z++){$+=Math.PI*2/Q*(.55+Math.random()*.9);const V=Math.max(xe,N)*(.16+Math.random()*.46);R(j,G,$,V,2,.9)}}v.slice().forEach(F=>{if(F.pts.length<3||Math.random()>=.55)return;const[j,G]=F.pts[1+Math.floor(Math.random()*(F.pts.length-2))];R(j,G,Math.random()*Math.PI*2,Math.max(xe,N)*(.08+Math.random()*.22),1,.55)})}function M(xe){if(!S||xe<=0)return;const N=Math.min(1,xe/2.5),ce=Math.round(v.length*N);for(let re=0;re<ce;re++){const R=v[re];S.lineWidth=R.width*(.9+xe*.1),S.strokeStyle=R.color,S.globalAlpha=.7+xe*.07,S.shadowColor=R.color,S.shadowBlur=5+xe*2.4,S.beginPath(),R.pts.forEach(([y,F],j)=>j===0?S.moveTo(y,F):S.lineTo(y,F)),S.stroke()}S.globalAlpha=1,S.shadowBlur=0}function T(xe,N,ce){S&&(S.clearRect(0,0,N,ce),M(xe))}function P(xe=!1){const N=o.current;if(!N)return;const ce=xe?"fincine-hit-big":"fincine-hit";N.classList.remove("fincine-hit","fincine-hit-big"),N.offsetWidth,N.classList.add(ce)}function I(){p&&(p.currentTime=0,p.play().catch(()=>{}))}let L=null,U=null,k=null,O=0,q=!1,W=-1;const Z=document.createElement("canvas").getContext("2d");Z.font=`700 ${Ua}px "Rajdhani", sans-serif`;const he=[],pe=[];function ge(xe,N,ce=1){const re=xe.toUpperCase(),R=Ua*.05,y=Math.ceil(Z.measureText(re).width),F=Math.max(200,y+140+R*2),j=document.createElement("canvas");j.width=F,j.height=lr;const G=j.getContext("2d");G.font=`700 ${Ua}px "Rajdhani", sans-serif`,G.textAlign="center",G.textBaseline="middle",G.lineJoin="round",G.shadowColor=N,G.shadowBlur=60,G.strokeStyle="#eef6f4",G.lineWidth=R,G.strokeText(re,F/2,lr/2),G.fillStyle="#eef6f4",G.fillText(re,F/2,lr/2);const Q=new Ku(j);Q.anisotropy=4;let $=F*fd*ce,z=lr*fd*ce;if($>pd*ce){const V=pd*ce/$;$*=V,z*=V}return{tex:Q,worldW:$,worldH:z}}function Oe(xe,N,ce,re){const{tex:R,worldW:y,worldH:F}=ge(xe,ce,re),j=new es(y,F),G=new Xn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Q=new ht(j,G);Q.position.set(0,8,N),Q.visible=!1,U.add(Q);const $=new ht(j,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:2875596,opacity:0})),z=new ht(j,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:16723804,opacity:0}));return $.position.copy(Q.position),z.position.copy(Q.position),$.visible=!1,z.visible=!1,U.add($),U.add(z),pe.push(j,G,R,$.material,z.material),{mesh:Q,ghostCy:$,ghostMg:z}}const ye={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0,focusY:null,droneRoll:0,droneBob:0,engineOutT:0,impactT:0};let Be,Y,B=null,K=null,ue=0;function Ae(){const xe=t.current;if(!xe)return;L=new uh({canvas:xe,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),L.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),U=new Wu,U.fog=new kr(263946,.0012),k=new Ht(58,window.innerWidth/window.innerHeight,1,6e3),k.position.set(0,0,40),U.add(new nh(928300,1));const N=Xo*x.length+600,ce=700,re=new Bt,R=new Float32Array(ce*3),y=new Float32Array(ce*3),F=[2875596,10116351,15357964];for(let $=0;$<ce;$++){const z=60+Math.random()*280,V=Math.random()*Math.PI*2;R[$*3]=Math.cos(V)*z,R[$*3+1]=Math.sin(V)*z,R[$*3+2]=-Math.random()*N;const se=new Xe(F[$%F.length]);y[$*3]=se.r,y[$*3+1]=se.g,y[$*3+2]=se.b}re.setAttribute("position",new zt(R,3)),re.setAttribute("color",new zt(y,3));const j=new zr({size:3,vertexColors:!0,transparent:!0,opacity:.8});U.add(new Sc(re,j)),pe.push(re,j),x.forEach(($,z)=>{const V=us(z),se="#"+$.light.toString(16).padStart(6,"0");he.push(Oe($.text,V,se,$.final?1.35:1));const de=new pi($.light,2.6,950,2);de.position.set(0,40,V+60),U.add(de)}),Be=new pi(15357964,3.4,550,2),Y=new pi(10116351,2.2,550,2),U.add(Be),U.add(Y),B=Oy(),k.add(B.group),B.group.position.set(1.3,-1,-6.5),K=By(),B.group.add(K.points),pe.push(K.geo,K.mat),U.add(k),q=!0,ve();const G=Math.random()*1e3;ye.camZ=-Xo*.6;function Q($){if(!L||!U||!k||!B||!K)return;const z=ue?Math.min(.05,($-ue)/1e3):.016;ue=$;const V=.15+Math.min(1,Math.max(0,(W+1)/x.length))*.85,se=ye.impactT;se>0&&(ye.impactT=Math.max(0,se-z));const de=Math.sin($*.0016+G)*(1+V*2.2+se*6)+Math.sin($*.0043)*.5*V,ae=Math.cos($*.002+G)*(.9+V*1.8+se*5)+Math.cos($*.0038)*.45*V;k.position.x=de+ye.camX,k.position.y=ae+6,k.position.z=ye.camZ+ye.warpKick;const oe=ye.yawKick,me=k.position.x+Math.sin(oe)*640,be=ye.focusY??k.position.y-4;k.lookAt(me,be,ye.focusZ),k.rotateZ(-oe*.55);const Le=58+ye.fovKick*(14+V*10)+se*24;Math.abs(k.fov-Le)>.01&&(k.fov=Le,k.updateProjectionMatrix()),Be.position.set(Math.sin($*6e-4)*80,30,ye.camZ-120),Y.position.set(Math.cos($*7e-4)*80,-10,ye.camZ-200),ye.droneRoll=ye.droneRoll*.9+-oe*1.4*.1;const H=1.6+V*2.4;ye.droneBob=Math.sin($*.001*H)*(.12+V*.35),B.group.rotation.z=ye.droneRoll*.6+(se>0?Math.sin($*.09)*1.15*se:0),B.group.rotation.x=Math.sin($*.0013)*.06*(1+V)+(se>0?Math.cos($*.11)*.75*se:0);const Me=z*(6+V*10);B.rotorR.spokes.rotation.z+=Me;let le=-1+ye.droneBob;ye.engineOutT>0?(ye.engineOutT-=z,le-=1-Math.max(0,ye.engineOutT)/.5<1?Math.sin((.5-ye.engineOutT)*9)*.4:0,B.rotorL.spokes.rotation.z+=Me*.12,B.rotorL.rim.material.emissiveIntensity=Math.random()*.6,Math.random()<.5&&K.spawn(-1.45,-.08,.15,2)):(B.rotorL.spokes.rotation.z+=Me,B.rotorL.rim.material.emissiveIntensity=1.4+Math.sin($*.01)*.3),B.group.position.y=le,B.group.position.x=1.3+Math.sin($*9e-4)*.25*(1+V),B.group.position.z=-6.5-(se>0?se*2.6:0),K.tick(z),he.forEach(_e=>{_e.mesh.visible&&_e.mesh.quaternion.copy(k.quaternion),_e.ghostCy.visible&&_e.ghostCy.quaternion.copy(k.quaternion),_e.ghostMg.visible&&_e.ghostMg.quaternion.copy(k.quaternion)}),L.render(U,k),O=requestAnimationFrame(Q)}O=requestAnimationFrame(Q)}function ve(){!q||!L||!k||(L.setSize(window.innerWidth,window.innerHeight),k.aspect=window.innerWidth/window.innerHeight,k.updateProjectionMatrix())}function Fe(){ve(),w(),E(window.innerWidth,window.innerHeight),T(A,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Fe,{passive:!0});function je(xe,N=600){const ce=W;W=xe;const re=he[xe];if(!re)return;re.mesh.visible=!0,re.mesh.material.opacity=0;const R=ce>=0?he[ce]:null,y=performance.now();function F(){const j=Math.min(1,(performance.now()-y)/N);re.mesh.material.opacity=j,R&&(R.mesh.material.opacity=1-j),j<1?requestAnimationFrame(F):R&&(R.mesh.visible=!1)}F()}function Ze(xe=.5){if(W<0)return;const N=he[W];if(!N)return;const ce=(14+Math.random()*12)*(.7+xe*.6),re=Math.min(1,.45+xe*.3);N.ghostCy.visible=!0,N.ghostCy.material.opacity=re,N.ghostCy.position.x=-ce,N.ghostMg.visible=!0,N.ghostMg.material.opacity=re,N.ghostMg.position.x=ce,setTimeout(()=>{N.ghostCy.material.opacity=0,N.ghostCy.visible=!1,N.ghostCy.position.x=0,N.ghostMg.material.opacity=0,N.ghostMg.visible=!1,N.ghostMg.position.x=0},(120+Math.random()*90)*(.8+xe*.5)),xe>.75&&Math.random()<.65&&setTimeout(()=>Ze(xe*.55),70+Math.random()*70)}async function $e(xe,N,ce,re,R){const y=ye.camZ,F=ye.camX,j=performance.now();return ye.warpKick=(Math.random()-.5)*40,ye.yawKick=R*re,ye.fovKick=1,new Promise(G=>{function Q($){if(m){G();return}const z=Math.min(1,($-j)/ce),V=Uy(z);ye.camZ=y+(xe-y)*V,ye.camX=F+(N-F)*V,ye.warpKick*=.91,ye.yawKick*=.972,ye.fovKick*=.96,z<1?requestAnimationFrame(Q):G()}requestAnimationFrame(Q)})}function Ve(xe=1,N=420){if(!q||!S||!t.current)return;const ce=window.innerWidth,re=window.innerHeight,R=performance.now()+N;function y(){if(performance.now()>R){T(A,ce,re);return}S.clearRect(0,0,ce,re),M(A);const j=5+Math.floor(Math.random()*9*xe);for(let Q=0;Q<j;Q++){const $=Math.random()*re,z=4+Math.random()*56*xe,V=(Math.random()-.5)*150*xe;try{S.drawImage(t.current,0,$,ce,z,V,$,ce,z)}catch{}}S.globalCompositeOperation="screen";const G=Math.round(6*xe);for(let Q=0;Q<G;Q++){const $=Math.random()*re;S.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],S.globalAlpha=.35+Math.random()*.35,S.lineWidth=.6+Math.random()*1.8,S.beginPath(),S.moveTo(0,$),S.lineTo(ce,$),S.stroke()}if(S.globalCompositeOperation="source-over",S.globalAlpha=1,Math.random()<xe*.14){S.globalAlpha=.5;for(let Q=0;Q<240;Q++)S.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",S.fillRect(Math.random()*ce,Math.random()*re,2,2);S.globalAlpha=1}requestAnimationFrame(y)}y()}function ut(xe=1,N=340){if(!q||!S)return;const ce=window.innerWidth,re=window.innerHeight,R=ce/2,y=re/2,F=14+Math.floor(14*xe),j=Array.from({length:F},()=>Math.random()*Math.PI*2),G=performance.now();function Q(){const z=(performance.now()-G)/N;if(z>=1){T(A,ce,re);return}S.save(),S.globalCompositeOperation="screen",j.forEach(V=>{const se=30+z*340,de=se+100+Math.random()*170,ae=R+Math.cos(V)*se,oe=y+Math.sin(V)*se,me=R+Math.cos(V)*de,be=y+Math.sin(V)*de;S.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",S.globalAlpha=(1-z)*(.3+Math.random()*.34)*xe,S.lineWidth=1.2+Math.random()*2,S.beginPath(),S.moveTo(ae,oe),S.lineTo(me,be),S.stroke()}),S.restore(),requestAnimationFrame(Q)}Q()}async function ft(xe=900){const N=window.innerWidth,ce=window.innerHeight;if(!S)return;const re=performance.now(),R=v.map(()=>Math.random()*.25);await new Promise(y=>{function F(){if(m){y();return}const j=Math.min(1,(performance.now()-re)/xe);S.clearRect(0,0,N,ce),v.forEach((G,Q)=>{const $=Math.min(1,Math.max(0,(j-R[Q])/(1-R[Q])));if($<=0)return;const z=G.pts,V=z.length-1,se=$*V;S.lineWidth=G.width*(1+j*.45),S.strokeStyle=G.color,S.globalAlpha=.65+j*.32,S.shadowColor=G.color,S.shadowBlur=3+j*6,S.beginPath(),S.moveTo(z[0][0],z[0][1]);for(let oe=0;oe<Math.floor(se);oe++)S.lineTo(z[oe+1][0],z[oe+1][1]);const de=Math.floor(se),ae=se-de;if(de<V&&ae>0){const[oe,me]=z[de],[be,Le]=z[de+1];S.lineTo(oe+(be-oe)*ae,me+(Le-me)*ae)}S.stroke()}),S.globalAlpha=1,S.shadowBlur=0,j<1?requestAnimationFrame(F):y()}F()})}async function xt(){ye.impactT=.55,P(!0),K&&(K.spawn(0,-.05,-2,28),K.spawn(-1.45,-.08,.15,16),K.spawn(1.45,-.08,.15,16)),Ve(1.6,340),ut(1.4,260),await hs(160)}async function vt(){P(!0);const xe=c.current;if(!xe)return;xe.innerHTML="";const N=window.innerWidth,ce=window.innerHeight,re=12,R=8,y=N/re,F=ce/R,j=N/2,G=ce/2,Q=[];for(let $=0;$<R;$++)for(let z=0;z<re;z++){const V=z*y,se=$*F,de=()=>(Math.random()-.5)*16,ae=document.createElement("div");ae.className="fincine-shard",ae.style.left=V+"px",ae.style.top=se+"px",ae.style.width=y+2+"px",ae.style.height=F+2+"px",ae.style.clipPath=`polygon(${de()}px ${de()}px, ${y+de()}px ${de()}px, ${y+de()}px ${F+de()}px, ${de()}px ${F+de()}px)`,xe.appendChild(ae);const oe=V+y/2-j,me=se+F/2-G,be=Math.hypot(oe,me)||1;Q.push({div:ae,dx:oe/be,dy:me/be,delay:be/Math.max(N,ce)*200+Math.random()*70})}Q.forEach(({div:$,dx:z,dy:V,delay:se})=>{const de=70+Math.random()*160,ae=460+Math.random()*460,oe=(Math.random()-.5)*460;$.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.96,offset:0},{transform:`translate(${z*de}px, ${V*de-22}px) rotate(${oe*.3}deg) scale(.9)`,opacity:.9,offset:.2},{transform:`translate(${z*de*1.4}px, ${V*de+ae}px) rotate(${oe}deg) scale(.32)`,opacity:0,offset:1}],{duration:1250,delay:se,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await hs(1530),xe.innerHTML=""}async function ct(){if(E(window.innerWidth,window.innerHeight),Ae(),I(),s.current&&s.current.classList.add("fincine-on"),await hs(900),!m){for(let xe=0;xe<x.length&&!m;xe++){const N=x[xe];A=N.crack,r.current&&(r.current.innerHTML=N.final?N.sub:`${N.sub} · рассинхрон канала <b>${N.crack}/4</b>`),je(xe),ye.focusZ=us(xe),N.final&&(ye.focusY=8);const ce=xe%2===0?1:-1;if(N.final){const re=us(xe)+ud+280;if(await $e(re,0,Fa[xe]??2200,.35,ce),m||(Ze(.4+N.crack*.2),Ve(Math.min(1.5,.45+N.crack*.27),300),T(A,window.innerWidth,window.innerHeight),await hs(700),await $e(us(xe)-Fy,-150,950,.5,ce),m))return}else{const re=ce*70,R=us(xe)+ud;if(N.crack>=2&&setTimeout(()=>{m||(ye.engineOutT=.5)},Fa[xe]*.4),await $e(R,re,Fa[xe]??2200,.55+N.crack*.1,ce),m)return}Ze(.4+N.crack*.2),Ve(Math.min(1.5,.45+N.crack*.27),N.final?360:240+N.crack*30),N.final||ut(.8+N.crack*.2,300+N.crack*20),N.crack>=3&&P(!0),T(A,window.innerWidth,window.innerHeight)}m||(await xt(),!m&&(await ft(850),!m&&(await hs(140),await vt(),!m&&b())))}}return ct(),()=>{m=!0,window.removeEventListener("resize",Fe),cancelAnimationFrame(O),pe.forEach(xe=>xe.dispose()),B==null||B.disposables.forEach(xe=>xe.dispose()),L==null||L.dispose();try{p==null||p.pause()}catch{}}},[]),a.jsxs("div",{className:"fincine-root",onClick:()=>f.current(),children:[a.jsx("canvas",{ref:t,className:"fincine-gl"}),a.jsx("canvas",{ref:i,className:"fincine-crack"}),a.jsx("div",{ref:c,className:"fincine-shatter-layer"}),a.jsx("div",{className:"fincine-vignette"}),a.jsx("div",{className:"fincine-scanlines"}),a.jsx("div",{ref:o,className:"fincine-noise"}),a.jsxs("div",{ref:s,className:"fincine-label","aria-hidden":!d,children:[a.jsx("div",{className:"fincine-eyebrow",children:"// финальный заход"}),a.jsx("div",{ref:r,className:"fincine-sub"})]}),a.jsx("div",{className:"fincine-skip",children:"нажмите, чтобы пропустить →"}),a.jsx(tc,{}),a.jsx("audio",{ref:l,src:"/quiz-party/intro.mp3",preload:"auto"})]})}function fs({gameId:n}){return a.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&Kd(n).catch(()=>alert("Сброс не подтверждён. Проверьте состояние игры на пульте."))},children:"⟲ Новая игра"})}function jy({pack:n,gameState:e}){var he,pe,ge,Oe,ye,Be;const t=e.game_id,i=Dn(t),s=Zi(t),r=Jh(e),{totals:o,roundScores:c,rows:l,places:u,scored:h,plan:f}=Qh(n,i,s,r),d=r==="bar",m=r==="secret",{game_id:g,round_number:b}=e,x=((he=Vd(e))==null?void 0:he.epoch)??0,p=e.question_index??0,[_,S]=D.useState(!((pe=n.settings)!=null&&pe.show_final_cinematic));wu(n,_);const v=D.useRef(null),A=rn([l.length],{shrinkBefore:v,minScale:.3}),w=h.map(({r:Y,i:B})=>{var Ae;let K=null,ue=-1/0;for(const ve of i){const Fe=((Ae=c.get(ve.id))==null?void 0:Ae[B])??0;Fe>ue&&(ue=Fe,K=ve)}return{round:Y,idx:B,team:K,score:ue}}),E=3e3,M=1e4,T=w.length,P=()=>void Ya(Wd(e),p+1).catch(nt);D.useEffect(()=>{if(!ef({bookFin:m,bar:d,step:p,winnerStep:T,cinematicDone:_}))return;const Y=p===T?M:E,B={game_id:g,round_number:b,phase:"finale",question_index:p,finaleEpoch:x};let K=!1;const ue=setTimeout(()=>void $d(B,p+1,()=>K).catch(nt),Y);return()=>{K=!0,clearTimeout(ue)}},[m,d,p,T,_,g,b,x]);const[I,L]=D.useState(0);D.useEffect(()=>{if(L(0),m||l.length===0)return;let Y=!1,B=0,K;const ue=()=>{Y||(B+=1,L(B),!(B>=l.length)&&(K=setTimeout(ue,Math.max(320,900-90*B))))};return K=setTimeout(ue,Math.max(320,900-90*B)),()=>{Y=!0,clearTimeout(K)}},[l.length,p,d,m]);const U=Tt(n.theme);if(!_)return n.theme==="theatre"?a.jsx(wm,{onDone:()=>S(!0)}):U?a.jsx(e0,{hues:i.map(Y=>Cn(Y.color)),onDone:()=>S(!0)}):a.jsx(ky,{onDone:()=>S(!0)});if(f)return a.jsx(m0,{pack:n,teams:i,plan:f,gameState:e,newGame:a.jsx(fs,{gameId:t})},x);if(n.theme==="theatre"){const Y=d?u.length:T+1;return a.jsxs(a.Fragment,{children:[a.jsx(bm,{places:u,pack:n,rows:l,scores:c,bar:d,step:p,revealed:I,winners:w}),a.jsx(St,{children:p<Y?a.jsx("button",{onClick:P,children:"Дальше →"}):a.jsx(fs,{gameId:t})})]})}if(U){const Y=a.jsx(St,{children:a.jsx(fs,{gameId:t})}),B=h.map(ve=>ve.i),K={kind:"final",title:"Итоги игры",sub:"разбивка по раундам",flip:!1,cols:B.map(ve=>Ft(n,ve)),rows:dc(l,c,B,Wn)},ue=a.jsxs(a.Fragment,{children:[a.jsx(uc,{view:K,reveal:I,flipKey:null}),Y]}),Ae=P;if(d){if(p>=u.length)return ue;const ve=new Set(u.slice(0,p+1)),Fe=Am(l,Wn,Cn).filter(je=>ve.has(je.place));return a.jsx(Bi,{view:{state:"medals",slots:Fe},step:`medals-${p}`,only:u[p]-1,onClick:Ae})}if(p<T){const ve=w.map(Fe=>({n:Ft(n,Fe.idx),name:Fe.round.title_lines.join(" ").replace(/\s+/g," ").trim(),team:Fe.team?{name:Fe.team.name,color:Wn(Fe.team.color)}:null,pts:Fe.team?Fe.score:0}));return a.jsx(Bi,{view:{state:"retro",cards:ve,shown:p+1},step:`retro-${p}`,only:p,onClick:Ae})}if(p===T){const ve=l.filter(Fe=>Fe.place===1);return a.jsx(Bi,{view:{state:"winner",names:ve.map(Fe=>({name:Fe.team.name,color:Wn(Fe.team.color)})),sum:((ge=ve[0])==null?void 0:ge.total)??0,hues:i.map(Fe=>Cn(Fe.color))},step:"winner",onClick:Ae})}return ue}const k=["#ffd700","#ff2fa0","#00e5ff","#b6ff3c","#ff8c42"],O=a.jsx(a.Fragment,{children:Array.from({length:5},(Y,B)=>a.jsxs("div",{className:"fw-burst",style:{left:`${12+B*19}%`,top:`${18+B%3*14}%`},children:[a.jsx("span",{className:"fw-flash",style:{background:`radial-gradient(circle, ${k[B%k.length]}55, transparent 70%)`,"--dur":`${2.2+B*.3}s`,"--delay":`${B*.45}s`}}),Array.from({length:10},(K,ue)=>a.jsx("span",{className:"fw-spark",style:{background:k[(B+ue)%k.length],"--a":`${ue*36}deg`,"--dur":`${2.2+B*.3}s`,"--delay":`${B*.45}s`}},ue))]},B))}),q=n.theme==="ny_book",W=q?` bk-fin bk-fin-v${Qp()}`:"",ne=q?[...em]:["РЕЗУЛЬТАТЫ"],Z=a.jsxs("div",{className:"fin-breakdown",children:[a.jsx("div",{className:"mono-tag",children:"РАЗБИВКА ПО РАУНДАМ"}),a.jsx("div",{className:"fin-table-wrap",children:a.jsxs("table",{ref:A,className:`fin-table${hc(l.length)}`,style:{"--half":Math.ceil(l.length/2)},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),n.rounds.map((Y,B)=>!Y.off_scoreboard&&a.jsxs("th",{children:["Р",Ft(n,B),q&&a.jsx("small",{className:"fin-rname",children:Y.title_lines.join(" ").replace(/\s+/g," ").trim()})]},Y.id)),a.jsx("th",{children:q?"Итого":"Σ"})]})}),a.jsx("tbody",{children:l.map(({team:Y,place:B,shared:K},ue)=>{const Ae=ue>=l.length-I;return a.jsxs("tr",{style:{"--tc":Y.color},className:`fin-row${B<=3?" top3":""}${B===1?" fin-first":""}${Ae?" is-in":" is-veiled"}`,children:[a.jsxs("td",{className:"fin-pos",children:[B<=3&&a.jsx(Su,{place:B}),B,K&&a.jsx("span",{className:"sb-eq",children:"="})]}),a.jsx("td",{style:{color:Y.color},children:n.theme==="ny_book"?a.jsx(Or,{em:!0,ch:1.9,name:Y.name,color:Y.color,icon:Y.icon}):a.jsx("span",{className:"sb-name",children:Y.name})}),n.rounds.map((ve,Fe)=>{var je;return!ve.off_scoreboard&&a.jsx("td",{children:((je=c.get(Y.id))==null?void 0:je[Fe])??0},ve.id)}),a.jsx("td",{children:a.jsx("b",{children:o.get(Y.id)??0})})]},Y.id)})})]})})]});if(d){if(p>=u.length)return a.jsxs("div",{className:`host-screen grid-bg fin-screen${W}`,children:[O,a.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),a.jsx(Tn,{ref:v,theme:n.theme,lines:ne}),Z,a.jsx(St,{children:a.jsx(fs,{gameId:t})})]});const Y=u[p],B=l.filter(K=>K.place===Y);return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:P,children:[Y===1&&O,a.jsx("div",{className:"mono-tag",children:"НАГРАЖДЕНИЕ"}),a.jsxs("div",{className:`fin-award p${Y}`,children:[a.jsxs("div",{className:"fin-award-place",children:[Y," МЕСТО"]}),a.jsx("div",{className:"fin-award-medal",children:a.jsx(Qa,{theme:n.theme,place:Y})}),B.length>0?B.map(K=>q?a.jsxs("div",{className:"fin-award-name bk-aw",children:[K.team.icon&&a.jsx(Oi,{className:"bk-aw-mark",icon:K.team.icon,color:K.team.color}),K.team.name]},K.team.id):a.jsx("div",{className:"fin-award-name",style:{color:K.team.color},children:K.team.name},K.team.id)):a.jsx("div",{className:"fin-award-name",children:"—"})]})]})}if(p<T){const Y=w[p];return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:P,children:[a.jsx("div",{className:"mono-tag",children:"ВСПОМИНАЕМ ИГРУ"}),a.jsxs("div",{className:"fin-slide",children:[a.jsxs("div",{className:"fin-slide-round",children:["Раунд ",Ft(n,Y.idx)," · ",Y.round.title_lines.join(" ")]}),a.jsx("div",{className:"fin-slide-label",children:"лучший результат"}),q&&Y.team?a.jsxs("div",{className:"fin-slide-team bk-aw",children:[Y.team.icon&&a.jsx(Oi,{className:"bk-aw-mark",icon:Y.team.icon,color:Y.team.color}),Y.team.name]}):a.jsx("div",{className:"fin-slide-team",style:{color:(Oe=Y.team)==null?void 0:Oe.color},children:((ye=Y.team)==null?void 0:ye.name)??"—"})]}),a.jsx("div",{className:"fin-progress",children:a.jsx("i",{style:{animationDuration:"3s"}})},p),a.jsx("div",{className:"fin-dots",children:w.map((B,K)=>a.jsx("span",{className:K===p?"on":""},K))})]})}if(p===T){const Y=l.filter(B=>B.place===1);return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:P,children:[O,a.jsx("div",{className:"mono-tag",children:Y.length>1?"ПОБЕДИТЕЛИ ИГРЫ":"ПОБЕДИТЕЛЬ ИГРЫ"}),a.jsxs("div",{className:"fin-award p1",children:[a.jsx("div",{className:"fin-award-medal",children:a.jsx(Qa,{theme:n.theme,place:1})}),Y.length>0?Y.map(B=>q?a.jsxs("div",{className:"fin-award-name bk-aw",children:[B.team.icon&&a.jsx(Oi,{className:"bk-aw-mark",icon:B.team.icon,color:B.team.color}),B.team.name]},B.team.id):a.jsx("div",{className:"fin-award-name",style:{color:B.team.color},children:B.team.name},B.team.id)):a.jsx("div",{className:"fin-award-name",children:"—"}),a.jsx("div",{className:"fin-award-score",children:((Be=Y[0])==null?void 0:Be.total)??0})]}),a.jsx("div",{className:"fin-progress",children:a.jsx("i",{style:{animationDuration:"10s"}})},"w")]})}return a.jsxs("div",{className:`host-screen grid-bg fin-screen${W}`,children:[O,a.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),a.jsx(Tn,{ref:q?v:void 0,theme:n.theme,lines:ne}),Z,a.jsx(St,{children:a.jsx(fs,{gameId:t})})]})}const qo=1e3,Ms=292,zy=Array.from({length:70},(n,e)=>({x:e*977%1900+10,y:e*613%1040+20,s:2+e%3,d:e%9*.6})),Gy=[{x:60,y:80,w:860,h:860}];function hh(n,e,t){const i=vp(n.bb,e,t);return{g:i,cx:o=>i.OX+(o-n.bb.c0)*i.P+i.P/2,cy:o=>i.OY+(o-n.bb.r0)*i.P+i.P/2,orb:i.P*(e==="complete"?.72:.62)}}function fh({m:n,mode:e,title:t,qn:i,qcount:s,cur:r,next:o=null,past:c,shown:l,curLit:u,clue:h,parts:f,lifts:d,tally:m,n:g,total:b,rootRef:x,cls:p="",bottom:_,right:S,maxW:v,side:A,timer:w=!0}){var Y;const E=e!=="question",M=e==="complete",{cx:T,cy:P,orb:I}=hh(n,e,{bottom:_,right:S,maxW:v}),L=r!=null?n.wordCells(r):[],U=new Set(L.map(B=>`${B.r},${B.c}`)),k=new Set(o!=null?n.wordCells(o).map(B=>`${B.r},${B.c}`):[]),O=B=>n.wordCells(B).map((K,ue)=>`${ue?"L":"M"} ${T(K.c)} ${P(K.r)}`).join(" "),q=r!=null?((Y=n.W(r))==null?void 0:Y.word)??"":"",W=ou(Math.max(1,...(f??[]).map(B=>B.rows.length)),Math.max(q.length,...(f??[]).map(B=>{var K;return((K=n.W(B.num))==null?void 0:K.word.length)??0}))),ne=W.ROWH===88&&W.COL===62&&W.lt===54,Z=ne?void 0:{"--lt":`${W.lt}px`,"--ltf":`${Math.round(W.lt*.555)}px`,"--gap":`${W.COL-W.lt}px`},he=B=>{const K=n.cellNums(B),ue=`${B.r},${B.c}`,Ae=K.some(Fe=>l(Fe)),ve=U.has(ue)&&!M;return M?"rev":ve?u?"rev":E?"seal":"act":Ae?"rev":K.some(Fe=>c(Fe))?"seal":"cold"},pe=B=>B.rows.map((K,ue)=>a.jsxs("div",{className:`cwC-trow ${B.cls}`,"data-ti":ue,style:{top:W.ROW0+ue*W.ROWH-W.ROWH/2,...ne?null:{height:W.ROWH,...Z},...B.hidden?{opacity:0}:null},children:[a.jsx("span",{className:`cwC-nm ${B.cls}`,style:{color:K.color},children:K.name}),a.jsx("span",{className:"cwC-cells",children:B.covered?a.jsx("span",{className:"cwC-al",children:Array.from({length:n.W(B.num).word.length},(Ae,ve)=>a.jsx("i",{className:"cwC-lt cov",children:a.jsx("b",{className:"ch",style:{opacity:0},children:"•"})},ve))}):a.jsx(Vy,{answer:K.answer,word:n.W(B.num).word,judged:B.judged})}),!B.covered&&B.judged&&a.jsx(Wy,{v:K.verdict})]},K.key)),ge=B=>a.jsxs("div",{className:`cwC-ans ${B.cls}`,style:{top:Ms-44,...Z,...B.hidden?{opacity:0}:null},children:[a.jsx("span",{className:`cwC-lab ${B.cls}`,children:"Правильный ответ"}),a.jsx("span",{className:"cwC-cells",children:a.jsx("span",{className:"cwC-al",children:[...n.W(B.num).word.toUpperCase()].map((K,ue)=>a.jsx("i",{className:"cwC-lt ok big",children:a.jsx("b",{className:"ch",style:B.covered?{opacity:0}:void 0,children:K})},ue))})})]}),Oe=B=>a.jsxs("div",{className:`cwC-rec ${B.cls}${Er(B.clue)}`,style:B.hidden?{opacity:0}:void 0,children:[a.jsxs("em",{children:["Разбор · слово ",B.num," · ",n.dirRu(B.num),B.recExtra??""]}),B.clue,B.note?a.jsx("span",{className:"cwC-rnote",children:B.note}):null]}),ye=m?_p(m.rows.length,n.nums.length):null,Be=!ye||ye.step===92&&ye.pip===40;return a.jsxs(gn,{rects:Gy,n:g,rootRef:x,cls:`s3 cw cwC ${p}`,children:[rc(t,i,s),a.jsx("div",{className:"cwC-dust","aria-hidden":!0,children:zy.map((B,K)=>a.jsx("i",{style:{left:B.x,top:B.y,width:B.s,height:B.s,animationDelay:`${B.d}s`}},K))}),a.jsxs("div",{className:"cwC-map",children:[a.jsxs("svg",{className:"cwC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[n.nums.map(B=>{const K=M||c(B),ue=B===r&&!M;return a.jsx("path",{className:`cwC-line${ue?" now":K?" old":""}`,"data-n":B,...B===o?{"data-nx":1}:{},d:O(B)},B)}),d&&L.map((B,K)=>{const ue=qo+K*W.COL+W.COL/2,Ae=T(B.c),ve=P(B.r);return a.jsx("path",{className:"cwC-beam","data-k":K,d:`M ${Ae} ${ve} C ${Ae+120} ${ve} ${ue-160} ${Ms} ${ue} ${Ms}`},K)})]}),n.cells.map(B=>{const K=n.cellNums(B),ue=`${B.r},${B.c}`,Ae=U.has(ue)&&!M,ve=L.findIndex(Fe=>Fe===B);return a.jsxs("div",{className:`cwC-orb ${he(B)}${B.words.length>1?" x":""}`,"data-n":K.join(" "),style:{left:T(B.c)-I/2,top:P(B.r)-I/2,width:I,height:I,"--d":`${(B.r*3+B.c)%7*.5}s`},...Ae&&E?{"data-cur":1,"data-k":ve,...K.some(Fe=>l(Fe))?{"data-old":1}:{}}:{},...k.has(ue)?{"data-nx":1}:{},children:[B.words.length>1&&a.jsx("i",{className:"flare"}),a.jsx("span",{className:"core",children:a.jsx("b",{className:"ch",style:{fontSize:I*.56},children:B.ch})}),B.num&&a.jsx("em",{className:"num",style:{left:-I*.1,top:-I*.28},children:B.num})]},ue)})]}),A,!E&&h&&a.jsxs("div",{className:"cwC-clue",children:[r!=null&&a.jsxs("div",{className:"k",children:["слово ",r," · ",n.dirRu(r)," · ",q.length," ",Hy(q.length)]}),a.jsx("div",{className:`t${Er(h.text)}`,children:h.text}),h.answer?a.jsx("div",{className:"cwC-open",children:h.answer}):null,h.note?a.jsx("div",{className:"cwC-note",children:h.note}):null]}),E&&!M&&f&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"cwC-veil"}),f.map(B=>a.jsxs(D.Fragment,{children:[Oe(B),ge(B),pe(B),B.cls==="p1"&&d&&L.map((K,ue)=>a.jsx("div",{className:"cwC-lift","data-k":ue,style:{left:qo+ue*W.COL,top:Ms-W.lt/2,...ne?null:{width:W.lt,height:W.lt,...Z}},children:a.jsx("i",{className:"cwC-lt ok big"})},"l"+ue))]},B.cls+B.num))]}),M&&m&&a.jsxs("div",{className:"cwC-tally",children:[a.jsxs("div",{className:"cwC-rec pd",children:[a.jsx("em",{children:"Кроссворд разгадан"}),"Угадано слов из ",n.nums.length]}),m.rows.map((B,K)=>a.jsxs("div",{className:"cwC-tr",style:{top:ye.top+K*ye.step,...Be?null:{height:Math.min(80,ye.step),"--pip":`${ye.pip}px`,"--pipf":`${Math.round(ye.pip/2)}px`}},children:[a.jsx("span",{className:"cwC-nm",style:{color:B.color},children:B.name}),a.jsx("span",{className:"pips",children:n.nums.map((ue,Ae)=>a.jsx("i",{className:B.pips[Ae]===!0?"ok":B.pips[Ae]===!1?"no":"nil",children:ue},ue))}),a.jsx("b",{className:"sum",children:B.sum})]},B.key))]}),!E&&w&&a.jsx(ac,{n:g,total:b})]})}const Hy=n=>{const e=n%10,t=n%100;return e===1&&t!==11?"буква":e>=2&&e<=4&&(t<12||t>14)?"буквы":"букв"};function Vy({answer:n,word:e,judged:t=!0}){if(n==null)return a.jsx("span",{className:"cwC-none",children:"не ответили"});const i=Mp(n,e);if(!i)return a.jsx("span",{className:`cwC-txt${Er(n)}`,children:a.jsx("b",{className:"ch",children:n})});const s=Math.max(e.length,i.length);return a.jsx("span",{className:"cwC-al",children:Array.from({length:s},(r,o)=>{const c=i[o];return a.jsx("i",{className:`cwC-lt ${c?t?c.st:"neu":"miss"}`,children:a.jsx("b",{className:"ch",children:(c==null?void 0:c.ch)??""})},o)})})}function Wy({v:n}){return a.jsx("span",{className:`cwC-mk ${n===!0?"ok":n===!1?"no":"nil"}`,children:n===!0?a.jsxs(a.Fragment,{children:[a.jsx("b",{children:"✓"}),a.jsx("em",{children:"+1"})]}):n===!1?a.jsx("b",{children:"✗"}):a.jsx("b",{children:"—"})})}function $y(n,e,t){const i=Er(n),s=i.includes("xxl")?31:i.includes("xl")?38:i.includes("lg")?44:52,o=40+Math.max(1,Math.ceil(n.length/(1260/(s*.52))))*s*1.14+(e?62:0)+(t?Math.ceil(t.length/90)*30:0);return Math.round(1046-o-24)}function Xy({m:n,title:e,qn:t,qcount:i,cur:s,past:r,clue:o,answer:c,note:l,n:u,total:h,side:f,sideN:d}){const m=D.useRef(null),g=D.useMemo(()=>tt.utils.selector(m),[]),b=$y(o,!!c,c?l:""),x=d?1300:void 0;D.useLayoutEffect(()=>{const v=tt.timeline();return v.fromTo(g(".cwC-dust i"),{opacity:0},{opacity:1,duration:1,stagger:.01},0).fromTo(g(".cwC-line"),{strokeDashoffset:900},{strokeDashoffset:0,duration:1.2,stagger:.08,ease:"power2.out"},.2).fromTo(g(".cwC-orb"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.5,stagger:{each:.016,from:"random"},ease:"back.out(2)"},.4).fromTo(g(".cwC-clue"),{y:30,opacity:0},{y:0,opacity:1,duration:.7},1.2).fromTo(g(".cwC-side"),{opacity:0},{opacity:1,duration:.7},.8),()=>{v.kill()}},[]);const p=!!c,_=D.useRef(p);D.useLayoutEffect(()=>{if(!p||_.current){_.current=p;return}_.current=!0;const v=tt.timeline();return v.fromTo(g(".cwC-orb.rev .ch"),{opacity:0},{opacity:1,duration:.4,stagger:.1},0).fromTo(g(".cwC-open, .cwC-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5,stagger:.15},.3),()=>{v.kill()}},[p]);const S=d>0&&f?a.jsx("div",{className:`cwC-side${d>2?" grid":""}`,style:{left:1340,right:40,top:110,height:Math.max(180,b-130)},children:f}):null;return a.jsx(fh,{m:n,mode:"question",title:e,qn:t,qcount:i,cur:s,past:v=>r.has(v),shown:()=>!1,curLit:p,clue:{text:o,answer:c??void 0,note:c&&l?l:void 0},n:u,total:h,rootRef:m,cls:`st-question${p?" open":""}`,bottom:b,right:x,side:S})}function qy({m:n,title:e,qn:t,qcount:i,cur:s,reviewed:r,revealed:o,checked:c,clue:l,note:u,rows:h,answered:f,tally:d,side:m,sideN:g}){var L;const b=D.useRef(null),x=D.useMemo(()=>tt.utils.selector(b),[]),[p,_]=D.useState(o?"open":"covered"),[S,v]=D.useState(!1);D.useEffect(()=>{o?p==="covered"&&_("anim"):_("covered")},[o]);const A=c&&p==="open",w=S&&d?"complete":"review",E=s!=null?((L=n.W(s))==null?void 0:L.word)??"":"",M=ou(h.length,E.length);D.useLayoutEffect(()=>{const U=tt.timeline();return U.fromTo(x(".cwC-veil"),{opacity:0},{opacity:1,duration:.6},0).fromTo(x(".cwC-rec, .cwC-lab, .cwC-nm, .cwC-trow, .cwC-ans, .cwC-side"),{opacity:0,y:-14},{opacity:1,y:0,duration:.5,stagger:.03},.1),()=>{U.kill()}},[]),D.useLayoutEffect(()=>{if(p!=="anim"||s==null)return;const U=n.wordCells(s),k=Math.max(1,U.length),{cx:O,cy:q,orb:W}=hh(n,"review",{maxW:Jr.review}),ne=tt.timeline({onComplete:()=>_(ge=>ge==="anim"?"open":ge)});ne.fromTo(x(".cwC-ans .ch, .cwC-trow .ch"),{opacity:0},{opacity:0,duration:.01},0).fromTo(x(".cwC-ans .cwC-lt, .cwC-trow .cwC-lt, .cwC-trow .cwC-none, .cwC-trow .cwC-txt"),{opacity:0,scale:.4},{opacity:0,scale:.4,duration:.01},0);const Z=Math.min(.12,.5/k);U.forEach((ge,Oe)=>{const ye=x(`.cwC-lift[data-k="${Oe}"]`)[0],Be=O(ge.c)-(qo+Oe*M.COL+M.lt/2),Y=q(ge.r)-Ms,B=.1+Oe*Z,K=B+.9;ye&&ne.fromTo(ye,{x:Be,y:Y,scale:W/M.lt,opacity:1},{keyframes:[{x:Be*.4,y:Y*.4-60,scale:1.1,duration:.5,ease:"sine.inOut"},{x:0,y:0,scale:1,duration:.4,ease:"power2.out"}]},B).to(ye,{opacity:0,duration:.15},K),ne.fromTo(x(`.cwC-beam[data-k="${Oe}"]`),{strokeDashoffset:600,opacity:0},{strokeDashoffset:0,opacity:.9,duration:.5,ease:"power1.out"},B).to(x(`.cwC-beam[data-k="${Oe}"]`),{opacity:0,duration:.4},K-.1).fromTo(x(`.cwC-ans .cwC-lt:nth-child(${Oe+1})`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.2},K).fromTo(x(`.cwC-ans .cwC-lt:nth-child(${Oe+1}) .ch`),{opacity:0},{opacity:1,duration:.2},K).fromTo(x(`.cwC-orb[data-cur][data-k="${Oe}"]`),{"--on":0,"--glow":.6},{"--on":1,"--glow":1,duration:.35,ease:"power1.out"},K)});const he=Math.max(.1+(k-1)*Z+.9+.5,2),pe=Math.min(.55,2.4/Math.max(1,h.length));return h.forEach((ge,Oe)=>{ne.fromTo(x(`.cwC-trow[data-ti="${Oe}"] .cwC-lt, .cwC-trow[data-ti="${Oe}"] .cwC-none, .cwC-trow[data-ti="${Oe}"] .cwC-txt`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.3,stagger:.04,ease:"back.out(2)"},he+Oe*pe).fromTo(x(`.cwC-trow[data-ti="${Oe}"] .ch`),{opacity:0},{opacity:1,duration:.25,stagger:.04},he+Oe*pe+.1)}),ne.to({},{duration:.3}),()=>{ne.kill()}},[p]),D.useLayoutEffect(()=>{if(!A||w!=="review")return;const U=tt.timeline();return U.fromTo(x(".cwC-mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:.12,ease:"back.out(2.5)"},0),()=>{U.kill()}},[A]);const T=!!d&&A;D.useEffect(()=>{if(!T){v(!1);return}const U=setTimeout(()=>v(!0),8e3);return()=>clearTimeout(U)},[T]),D.useLayoutEffect(()=>{if(w!=="complete")return;const U=tt.timeline();return U.fromTo(x(".cwC-orb"),{"--glow":.4,scale:1},{"--glow":1,scale:1.12,duration:.5,yoyo:!0,repeat:1,stagger:{each:.02,from:"center"}},.2).fromTo(x(".cwC-tally > *"),{opacity:0,x:20},{opacity:1,x:0,duration:.45,stagger:.1},.6),()=>{U.kill()}},[w]);const P=p==="covered",I=s!=null?[{num:s,cls:"p1",covered:P,clue:l,judged:A,recExtra:P&&h.length?` · ответили ${f} ${yp(f)}`:"",note:A&&u?u:void 0,rows:h.map(U=>({...U,verdict:A?U.verdict:null}))}]:[];return a.jsx(fh,{m:n,mode:w,title:e,qn:t,qcount:i,cur:s,past:U=>r.has(U),shown:U=>r.has(U),curLit:p==="open",parts:I,lifts:p==="anim",tally:w==="complete"&&d?{rows:d}:void 0,n:null,total:1,rootRef:b,cls:`st-${w==="complete"?"complete":"review"} rev`,timer:!1,maxW:w==="complete"?Jr.complete:Jr.review,side:w==="review"&&g>0&&m?a.jsx("div",{className:`cwC-side${g>1?" row":""}`,style:{left:44,top:96,width:540,height:190},children:m}):void 0})}const md=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n),Ki=n=>{var e;return((e=n.settings)==null?void 0:e.grid)??null};function ph(n){const e=Ki(n),t=D.useMemo(()=>bp(e),[e]),i=D.useMemo(()=>wp(e,n.questions),[e,n.questions]);return{m:t,nums:i}}const mh=(n,e)=>a.jsx("div",{className:"cwC-sc",children:a.jsx("img",{src:n,alt:""})},e);function Yy({pack:n,round:e,q:t,qIndex:i,qCount:s,gameState:r,effectsSlot:o,actionsSlot:c}){var M;const{m:l,nums:u}=ph(e),h=r.timer_started_at,f=Qo(h,e.timer_seconds,!0),m=((M=n.settings)!=null&&M.answers_reveal&&e.answers_reveal==="after_question",e.answers_reveal??"after_round")==="after_question"&&r.reveal,g=new Set(u.slice(0,i).filter(T=>T!=null)),b=t.media.question??[],x=t.media.hidden?[]:b.filter(Zd),p=b.filter(T=>/\.(mp4|webm)$/i.test(T)),_=t.media.answer??[],S=m?_.filter(T=>!md(T)):[],v=m?_.find(md):void 0,A=S.length?S:x,w=t.answer.mode==="crossword_word"?t.answer.word:"",E=[...A.slice(0,4).map((T,P)=>mh(rt(T),P)),...t.media.hidden?[]:p.map((T,P)=>a.jsx("div",{className:"cwC-sc",children:a.jsx(qc,{revealed:r.reveal,startedAt:h,seconds:e.timer_seconds,src:rt(T),hidden:!1,waitFor:!!t.media.voice,go:!!h})},"v"+P))];return a.jsxs(a.Fragment,{children:[a.jsx(tc,{}),o,v&&a.jsx(Jd,{src:rt(v)}),t.media.hidden&&p.map((T,P)=>a.jsx(qc,{revealed:r.reveal,startedAt:h,seconds:e.timer_seconds,src:rt(T),hidden:!0,waitFor:!!t.media.voice,go:!!h},P)),a.jsx(Xy,{m:l,title:e.title_lines.join(" "),qn:i+1,qcount:s,cur:u[i]??null,past:g,clue:t.question_text.trim(),answer:m?w.toUpperCase():null,note:t.answer_note??"",n:h?f.left:e.timer_seconds,total:e.timer_seconds,side:E,sideN:E.length}),c]})}function Ky({pack:n,round:e,q:t,step:i,answers:s,teams:r,allTeams:o,revealed:c,checked:l,paper:u,effects:h,imgs:f,video:d,actions:m}){const{m:g,nums:b}=ph(e),x=(T,P)=>P?P.is_correct??ci(T.answer,P.answer_text):null,p=s.filter(T=>T.question_ref===`q-${t.id}`),_=[...r,...o.filter(T=>!r.some(P=>P.id===T.id)&&s.some(P=>P.team_id===T.id))],S=T=>Wi(Cn(T)),v=u?[]:_.map(T=>{var L;const P=p.find(U=>U.team_id===T.id),I=((L=P==null?void 0:P.answer_text)==null?void 0:L.trim())||null;return{key:T.id,name:`${"icon"in T&&T.icon?`${T.icon} `:""}${T.name}`,color:S(T.color),answer:I,verdict:x(t,P)}}),A=p.filter(T=>{var P;return(P=T.answer_text)==null?void 0:P.trim()}).length,w=new Set(b.slice(0,i).filter(T=>T!=null)),E=i>=e.questions.length-1;let M=null;return E&&!u&&_.length&&(M=_.map((T,P)=>{const I=g.nums.map(L=>{const U=b.indexOf(L),k=e.questions[U];return k?x(k,s.find(O=>O.question_ref===`q-${k.id}`&&O.team_id===T.id)):null});return{key:T.id,name:T.name,color:S(T.color),pips:I,sum:I.filter(L=>L===!0).length,i:P}}).sort((T,P)=>P.sum-T.sum||T.i-P.i)),a.jsxs(a.Fragment,{children:[h,a.jsx(qy,{m:g,title:e.title_lines.join(" "),qn:i+1,qcount:e.questions.length,cur:b[i]??null,reviewed:w,revealed:c,checked:l,clue:t.question_text.trim(),note:t.answer_note??"",rows:v,answered:A,tally:M,side:[...d?[a.jsx("div",{className:"cwC-sc",children:d},"v")]:[],...f.slice(0,d?1:2).map((T,P)=>mh(rt(T),P))],sideN:Math.min(2,f.length+(d?1:0))}),m]})}const Oa={top:92,bottom:1050,head:56};function Zy(n){if(n<=7)return{cols:1,rowH:null,gap:8,nameFs:21,txtFs:32,mk:56,txtLines:2,padL:44};const e=n<=12?1:2,t=Math.ceil(n/e),i=n<=12?6:5,s=Math.floor((Oa.bottom-Oa.top-Oa.head-i*(t-1))/t),r=Math.min(1,s/118);return e===1?{cols:e,rowH:s,gap:i,nameFs:Math.round(Math.max(15,21*Math.sqrt(r))),txtFs:Math.round(Math.max(20,32*r)),mk:Math.round(Math.max(30,56*r)),txtLines:s>=90?2:1,padL:34}:{cols:e,rowH:s,gap:i,nameFs:s>=60?15:13,txtFs:s>=60?20:17,mk:s>=60?30:24,txtLines:1,padL:22}}const un={width:1800,gap:10,labH:100};function xh(n){if(n<=0)return{cols:0,rows:0,cw:null,rowH:0,gap:0,nameFs:17,txtFs:25,mk:34,lift:0,height:0};if(n===6)return{cols:6,rows:1,cw:null,rowH:un.labH,gap:10,nameFs:17,txtFs:25,mk:34,lift:0,height:un.labH};const e=n<=6?1:n<=12?2:n<=24?3:4,t=Math.ceil(n/e),i=(un.width-un.gap*5)/6,s=Math.min(e===1?i:440,Math.floor((un.width-un.gap*(t-1))/t)),r=e===1?un.labH:e===2?56:e===3?40:32,o=e===1?10:6,c=e*r+(e-1)*o,l=e===1?[17,25,34]:e===2?[15,21,30]:e===3?[13,17,24]:[12,15,22];return{cols:t,rows:e,cw:s,rowH:r,gap:o,nameFs:l[0],txtFs:l[1],mk:l[2],lift:Math.max(0,c-un.labH),height:c}}function Ac(n,e,t,i,s=Math.round(t*.6),r=.52){const o=Math.max(1,n.length);for(let c=t;c>s;c-=1)if(Math.ceil(o*r*c/e)<=i)return c;return s}const gh="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",_h=(n,e)=>n.text==null?"nil":e?n.ok===!0?"ok":n.ok===!1?"no":"un":"un",vh=n=>n==="ok"?"✓":n==="no"?"✗":n==="nil"?"—":null,Mh=n=>n.stake!=null&&n.stake!==0&&n.text!=null?a.jsxs("small",{className:"stk",children:[" · ",n.stake]}):null;function Jy({rows:n,phase:e="all",judged:t=!0,lay:i,count:s}){const r=!!i,o=i?{"--rh":`${i.rowH??118}px`,"--gap":`${i.gap}px`,"--nfs":`${i.nameFs}px`,"--tfs":`${i.txtFs}px`,"--mks":`${i.mk}px`,"--tl":i.txtLines,"--pl":`${i.padL}px`,"--cols":i.cols}:void 0,c=i?(580-(i.cols-1)*12)/i.cols-i.padL-i.mk-30:0;return a.jsxs("div",{className:`s4-teams${r?` g c${i.cols}`:""}`,style:o,children:[a.jsxs("div",{className:"s4-th",children:["Ответы команд",s!=null&&a.jsx("span",{className:"s4-cnt",children:s})]}),n.map((l,u)=>{const h=_h(l,t),f=e==="all"||t?vh(h):null,d=l.text??"не ответили",m=r&&l.text!=null?Ac(d,c,i.txtFs,i.txtLines):void 0;return a.jsxs("div",{className:`s4-ta ${h}`,"data-i":u,children:[a.jsx("svg",{className:"s4-ta-bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:gh})}),a.jsx("span",{className:"nm",style:{color:l.color},children:l.name}),e!=="open"&&a.jsx("span",{className:"dots",children:"• • •"}),e!=="dots"&&a.jsxs("span",{className:"txt",style:m&&m!==i.txtFs?{fontSize:m}:void 0,children:[d,Mh(l)]}),(e==="all"||f!=null)&&a.jsx("i",{className:"mk",children:f})]},l.key)})]})}function yh({rows:n,top:e=958,phase:t="all",judged:i=!0,lay:s,count:r}){const o=!!s,c={top:e};s&&Object.assign(c,{"--cols":s.cols,"--cw":s.cw!=null?`${s.cw}px`:"1fr","--rh":`${s.rowH}px`,"--gap":`${s.gap}px`,"--nfs":`${s.nameFs}px`,"--tfs":`${s.txtFs}px`,"--mks":`${s.mk}px`});const l=s?s.cw??(un.width-un.gap*5)/6:0;return a.jsxs(a.Fragment,{children:[r!=null&&a.jsx("div",{className:"s4-scnt",style:{top:e-40},children:r}),a.jsx("div",{className:`s4-strip${o?` g r${s.rows}`:""}`,style:c,children:n.map(u=>{const h=_h(u,i),f=t==="all"||i?vh(h):null,d=u.text??"не ответили",m=o&&u.text!=null?Ac(d,l-s.mk-40,s.txtFs,1):void 0;return a.jsxs("div",{className:`s4-sl ${h}`,children:[a.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:gh})}),a.jsx("span",{className:"nm",style:{color:u.color},children:u.name}),o&&t!=="open"&&t!=="all"&&a.jsx("span",{className:"dots",children:"• • •"}),t!=="dots"&&a.jsxs("span",{className:"txt",style:m&&m!==s.txtFs?{fontSize:m}:void 0,children:[d,Mh(u)]}),(t==="all"||f!=null)&&a.jsx("i",{className:"mk",children:f})]},u.key)})})]})}const Qy="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",e1={text:"revtext",mc:"revmc",img:"revimg",imgopt:"revimgopt"},Yo={top:84,width:1160};function bh(n){const e=(t,i)=>Math.ceil(Math.max(1,n.length)*.5*t/Yo.width)<=i;for(const[t,i]of[[40,3],[34,4],[30,5]])if(e(t,i))return t;return 26}const t1=(n,e=bh(n))=>Yo.top+Math.ceil(Math.max(1,n.length)*.5*e/Yo.width)*e*1.14;function Ba(n,e,t,i,s=40){const r=n.toUpperCase().split(/\s+/).filter(Boolean);for(let o=t;o>=s;o-=2){const c=h=>h.length*(.66*o+6);if(r.some(h=>c(h)>e))continue;let l=1,u=0;for(const h of r){const f=(u?.35*o:0)+c(h);u&&u+f>e?(l++,u=c(h)):u+=f}if(l*o<=i)return{fs:o,lines:l}}return{fs:s,lines:3}}function n1(n,e=0){var d;const t=bh(n.question),i=t1(n.question,t),s=Math.max(190,Math.round(i+22));let r=[],o=[];if(n.kind==="img"&&n.photos.length){const m=n.photos.slice(0,4),g=((d=n.captions)!=null&&d.length?620:710)-s;if(m.length===1&&!m[0].video)r=[pr(m[0],380+e,s,640,880-s)];else if(m.length===1)r=[pr(m[0],650+e,s,900,g)];else{const x=m.reduce((A,w)=>A+w.w/w.h,0),p=Math.round(Math.min(g,(1160-40*(m.length-1))/x)),_=m.map(A=>Math.round(A.w/A.h*p)),S=_.reduce((A,w)=>A+w,0)+40*(m.length-1);let v=Math.round(650+e-S/2);r=_.map(A=>{const w={x:v,y:s,w:A,h:p};return v+=A+40,w})}o=m.map(b=>b.video?Qy:b.src)}if(n.kind==="imgopt"&&n.photos.length){const m=n.photos.length,g=m<=3?m:m===4?2:3,b=Math.ceil(m/g),x=1200/g,p=(890-s+40)/b;r=n.photos.map((_,S)=>pr(_,60+e+x*(S%g+.5),Math.round(s+Math.floor(S/g)*p),x-80,Math.min(520,p-40))),o=n.photos.map(_=>_.src)}const c=Math.max(1,n.options.length),l=1160/c,u=n.kind==="img"&&n.photos.length===1&&!n.photos[0].video,h=u?Ba(n.answer,540,330,104):n.kind==="img"?Ba(n.answer,1160,104,150):Ba(n.answer,1160,150,250),f=u?Math.max(s+70,s+Math.round(r[0].h/2)-40):0;return{side:u,sideTop:f,dx:e,recallFs:t,frame:{rects:r,srcs:o},ans:h,ansBase:n.kind==="img"?104:150,cx:m=>70+e+l*(m+.5),optW:Math.min(270,Math.round(l-20)),flower:Math.min(1,l/290),optFs:Math.min(32,...n.options.map(m=>Ac(m.text,Math.min(270,Math.round(l-20)),32,3,20,.56))),noteTop:n.kind==="text"?730:n.kind==="mc"?900:992}}function i1(n,e){n.fromTo(e(".s4-recall"),{opacity:0,y:-10},{opacity:1,y:0,duration:.5},.1)}function s1(n,e){n.fromTo(e(".s4-th, .s4-ta"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.07},.3).fromTo(e(".s4-ta .txt, .s4-ta .mk"),{opacity:0},{opacity:0,duration:.01},.3)}function r1(n,e,t){n.to(e(".s4-ta .dots"),{opacity:0,duration:.3,stagger:.06},t).fromTo(e(".s4-ta .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.07},t)}function a1(n,e,t,i=.2){n.fromTo(e(".s4-ta .mk"),{opacity:0,scale:0,rotation:-40},{opacity:1,scale:1,rotation:0,duration:.4,stagger:i,ease:"back.out(2.4)"},t)}const wh=n=>n.replace(/\s/g,"").length;function o1(n,e,t,i,s,r=!1){const{R:o,k:c}=s,l=wh(t.answer);if(t.kind==="text")return n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},o-.4).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},o).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},o+.1).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1.2},o+.6).fromTo(e(".s4-fl"),{scale:0,rotation:-60},{scale:1,rotation:0,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},o+l*c+.3),{show:o+.9,mark:o+l*c+1.2};if(t.kind==="mc"){const h=t.correct;return t.options.forEach((f,d)=>{d===h?n.fromTo(e(`.s4-mf[data-i="${d}"]`),{scale:1},{scale:1.25,svgOrigin:"0 0",duration:.9,ease:"back.out(2)"},o+.9).fromTo(e(`.s4-mf[data-i="${d}"] .pt`),{fill:"#c9b6ff"},{fill:"#ffd986",duration:.9},o+.9).fromTo(e(`.s4-halo[data-i="${d}"]`),{opacity:0,attr:{r:36}},{opacity:1,attr:{r:124},duration:.9,ease:"power2.out"},o+.9).fromTo(e(`.s4-opt[data-i="${d}"]`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.6},o+1):h>=0&&n.to(e(`.s4-mf[data-i="${d}"]`),{scale:.62,rotation:d%2?-16:16,svgOrigin:"0 0",duration:1,ease:"power2.inOut"},o+.2+d*.1).to(e(`.s4-mf[data-i="${d}"] .pt`),{fill:"#5d5a7a",duration:1},o+.2+d*.1).to(e(`.s4-opt[data-i="${d}"]`),{opacity:.45,duration:.8},o+.3+d*.1)}),n.fromTo(e(".s4-gl"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.3,ease:"power1.in"},o),{show:o+.9,mark:o+2.3}}if(t.kind==="img"){const h=s.lt??o+1.1,f=i.bloom.map((m,g)=>g),d=m=>Object.fromEntries(f.map(g=>[g,m]));return r&&f.length&&n.fromTo(i.grow,d(0),{...d(1),duration:.6,ease:"power2.out"},o).fromTo(i.reveal,d(0),{...d(1),duration:.6,ease:"power2.inOut"},o+.2),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o),f.length&&n.fromTo(i.bloom,d(0),{...d(1),duration:1.4,ease:"power1.out"},o+.6),n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},h-.3).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},h-.1).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},h).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1},h+.3),{show:h+.5,mark:h+1.9}}const u=t.correct;return t.photos.forEach((h,f)=>{f===u?n.fromTo(i.bloom,{[f]:0},{[f]:1,duration:1.4,ease:"power1.out"},o+.8):u>=0&&n.fromTo(i.reveal,{[f]:1},{[f]:0,duration:1.1,ease:"power2.in"},o+.2+f*.12)}),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o+.5).fromTo(e(".s4-capt"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},o+1.8),{show:o+1.4,mark:o+2.8}}const xd=(n,e,t,i)=>Array.from({length:n},(s,r)=>a.jsx("g",{transform:`rotate(${r*360/n})`,children:a.jsx("ellipse",{className:"pt",cx:"0",cy:i,rx:e,ry:t})},r));function ka(n){const e=n.toUpperCase().split(/\s+/).filter(Boolean);return e.length<=1?(e[0]??"").split("").map((t,i)=>a.jsx("span",{className:"l",children:t},i)):e.map((t,i)=>a.jsx("span",{className:"wd",children:t.split("").map((s,r)=>a.jsx("span",{className:"l",children:s},r))},i))}function c1({d:n,ly:e,fs:t,rows:i,phase:s="all",judged:r=!0,colLay:o,count:c,shown:l=!0,n:u=null,rootRef:h,cls:f="",video:d}){const{dx:m}=e,g=w=>w+m,b=[{x:g(40),y:80,w:1220,h:900},...i?[{x:1270,y:90,w:620,h:860}]:[]],x=e.recallFs!==40?{fontSize:e.recallFs,left:g(70)}:m?{left:g(70)}:void 0,p=w=>({left:g(70),width:1160,top:w,...e.ans.fs!==e.ansBase?{fontSize:e.ans.fs}:{}}),_=n.answer.trim().includes(" ")?" wrap":"",S=n.correct,v=n.kind==="img"?n.photos.findIndex(w=>w.video):-1,A=v>=0?e.frame.rects[v]:null;return a.jsxs(gn,{rects:b,n:u,rootRef:h,cls:`s3 s4 st-${e1[n.kind]}${f}`,children:[a.jsxs("div",{className:"s3-head",children:[a.jsx("b",{children:n.title}),a.jsxs("span",{children:["разбор · вопрос ",n.qn," / ",n.qcount]})]}),e.frame.rects.length>0&&a.jsx(vu,{rects:e.frame.rects,srcs:e.frame.srcs,fs:t}),n.kind==="text"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:g(120),top:330,width:1060,height:340}}),a.jsx("div",{className:"s4-lab",style:{left:g(70),width:1160,top:300},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans${_}`,style:p(350),children:ka(n.answer)}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-vine",d:`M ${g(250)} 650 C ${g(380)} 690 ${g(520)} 620 ${g(650)} 660 S ${g(920)} 690 ${g(1020)} 640`}),a.jsx("path",{className:"s4-vine-light",d:`M ${g(250)} 650 C ${g(380)} 690 ${g(520)} 620 ${g(650)} 660 S ${g(920)} 690 ${g(1020)} 640`}),a.jsx("g",{transform:`translate(${g(1100)} 636)`,children:a.jsxs("g",{className:"s4-fl",children:[xd(8,13,26,-30),a.jsx("circle",{r:"12",className:"ct"})]})})]})]})]}),n.kind==="mc"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-ground",d:`M ${g(70)} 700 C ${g(400)} 690 ${g(800)} 712 ${g(1230)} 696`}),l&&S>=0&&a.jsx("path",{className:"s4-gl",d:`M ${g(70)} 700 C ${g(300)} 692 ${e.cx(S)-200} 706 ${e.cx(S)} 700`}),n.options.map((w,E)=>a.jsxs("g",{transform:`translate(${e.cx(E)} 520)${e.flower<1?` scale(${e.flower.toFixed(3)})`:""}`,children:[a.jsx("path",{className:"s4-stem",d:"M 0 60 C -10 110 10 150 0 180"}),a.jsx("circle",{className:"s4-halo","data-i":E,r:"124"}),a.jsxs("g",{className:"s4-mf","data-i":E,children:[xd(8,22,44,-52),a.jsx("circle",{r:"34",className:"ct"})]})]},w.key))]}),n.options.map((w,E)=>a.jsxs("div",{className:"s4-opt","data-i":E,style:{left:e.cx(E)-e.optW/2,top:730,...e.optW!==270?{width:e.optW}:{},...e.optFs!==32?{fontSize:e.optFs}:{}},children:[a.jsx("b",{children:w.key}),a.jsx("span",{children:w.text})]},w.key)),n.options.map((w,E)=>a.jsx("b",{className:"s4-key",style:{left:e.cx(E)-24,top:496},children:w.key},w.key))]}),n.kind==="img"&&e.side&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:g(700),top:e.sideTop-90,width:620,height:330}}),a.jsx("div",{className:"s4-lab",style:{left:g(740),width:540,top:e.sideTop-48},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans sm${_}`,style:{left:g(740),width:540,top:e.sideTop,fontSize:e.ans.fs},children:ka(n.answer)})]})]}),n.kind==="img"&&!e.side&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&n.captions&&e.frame.rects.map((w,E)=>n.captions[E]&&a.jsx("div",{className:"s4-rcap",style:{left:w.x-20,top:w.y+w.h+26,width:w.w+40},children:n.captions[E].first?a.jsxs(a.Fragment,{children:[n.captions[E].plain,a.jsx("b",{children:n.captions[E].hot})]}):a.jsxs(a.Fragment,{children:[a.jsx("b",{children:n.captions[E].hot}),n.captions[E].plain]})},"rc"+E)),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:g(120),top:760,width:1060,height:240}}),a.jsx("div",{className:"s4-lab",style:{left:g(70),width:1160,top:744},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans sm${_}`,style:p(780),children:ka(n.answer)}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-vine",d:`M ${g(330)} 944 C ${g(440)} 970 ${g(520)} 920 ${g(650)} 950 S ${g(860)} 972 ${g(970)} 936`}),a.jsx("path",{className:"s4-vine-light",d:`M ${g(330)} 944 C ${g(440)} 970 ${g(520)} 920 ${g(650)} 950 S ${g(860)} 972 ${g(970)} 936`})]})]})]}),n.kind==="imgopt"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:x,children:n.question}),e.frame.rects.map((w,E)=>a.jsx("b",{className:"s4-pk",style:{left:w.x-6,top:w.y-6},children:n.keys[E]},E)),l&&S>=0&&a.jsxs("div",{className:"s4-capt",style:m?{left:g(70)}:void 0,children:["Ответ: ",a.jsx("b",{children:n.keys[S]}),n.caption?` — ${n.caption}`:""]})]}),i&&a.jsx(Jy,{rows:i,phase:s,judged:r,lay:o,count:c}),A&&d&&a.jsx("div",{className:"s4-vid",style:{left:A.x,top:A.y,width:A.w,height:A.h},children:d}),r&&l&&n.note&&a.jsx("div",{className:"s4-note",style:{left:g(70),top:e.noteTop},children:n.note})]})}const ja=60,l1=290,d1=960,za=226,u1=(n,e)=>{var t;return((t=n.correct_pairs.find(i=>i.startsWith(e)))==null?void 0:t.slice(e.length))??""},Rc=n=>n.items.map((e,t)=>n.right.indexOf(u1(n,String(t+1))));function h1(n,e,t){const i=t>4?26:n.length>60?25:n.length>40?27:30,s=Math.ceil(n.length*.5*i/Math.max(80,e-(t>4?86:100)));return Math.max(t>4?100:120,Math.round(s*i*1.14+26))}function f1(n,e={}){const t=!!e.long,i=e.lift??0,s=n.items.length,r=n.items.map(v=>v.kind==="img"?v.w/v.h:0),o=n.items.filter(v=>v.kind==="txt").length,c=s>4?250:l1,l=r.reduce((v,A)=>v+A,0),u=Math.round(Math.min((s>4?300:380)-i,l?(1800-ja*(s-1)-c*o)/l:380)),h=n.items.map((v,A)=>v.kind==="img"?Math.round(r[A]*u):c),f=h.reduce((v,A)=>v+A,0)+ja*(s-1);let d=d1-f/2;const m=h.map(v=>{const A={x:d,y:za,w:v,h:u};return d+=v+ja,A}),g=s>4?250:t?400:330,b=m.map(v=>{const A=Math.max(g,Math.min(470,Math.round(v.w*.97)));return{x:v.x+v.w/2-A/2,y:za+u+56,w:A,h:0}}),x=n.right.length,p=1450,_=p/Math.max(1,x),S=n.right.map((v,A)=>({cx:400+_*(A+.5)+(A%2?14:-14),y:(s>4?A%2?790:640:A%2?936:t?796:806)-i}));if(e.stripTop!=null){const v=Rc(n),A=T=>{const P=v.indexOf(T);return P>=0?b[P].w:g},w=Math.max(...S.map((T,P)=>T.y+h1(n.right_labels[P]??"",A(P),s))),E=Math.max(0,w-(e.stripTop-52)),M=za+u+40;S.forEach(T=>{T.y=Math.max(M,T.y-E)})}return{img:m,fin:b,bank:S,h:u,lift:i,minW:g}}const gd=n=>n.length>60?" xl":n.length>40?" lg":"";function p1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function m1(n,e){n.fromTo(e(".mt-img"),{opacity:0,scale:.92},{opacity:1,scale:1,duration:.6,stagger:.1,ease:"power2.out"},.3).fromTo(e(".mtC-bud"),{scale:0},{scale:1,duration:.4,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},.8).fromTo(e(".mt-lab"),{opacity:0,y:40,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.4)"},.9)}function x1(n,e,t,i,s){const r=Rc(t);t.items.forEach((o,c)=>{const l=s.t0+c*s.step,u=r[c]>=0?e(`.mt-lab[data-k="${r[c]}"]`)[0]:void 0,h=i.bank[r[c]],f=i.fin[c];n.fromTo(e(`.mtC-img[data-k="${c}"]`),{"--hl":0},{"--hl":1,duration:.3,yoyo:!0,repeat:1},l).fromTo(e(`.mtC-stalk[data-k="${c}"]`),{strokeDashoffset:400},{strokeDashoffset:0,duration:.55,ease:"power2.out"},l+.1).fromTo(e(`.mtC-leaf[data-k="${c}"]`),{opacity:0},{opacity:1,duration:.3,stagger:.12},l+.35),u&&h&&n.fromTo(u,{x:0,y:0,rotation:r[c]%2?3:-3},{keyframes:[{y:-60,rotation:0,duration:.3,ease:"power2.out"},{x:f.x+f.w/2-h.cx,y:f.y-h.y,duration:.6,ease:"power2.inOut"}]},l+.35),n.fromTo(e(`.mt-num[data-k="${c}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.45,ease:"back.out(2.2)"},l+1)}),n.fromTo(e(".mt-pairs > *"),{opacity:0,y:10},{opacity:1,y:0,duration:.35,stagger:.08},s.pairsAt)}function g1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:r,strip:o,cls:c=""}){const l=Rc(n),u=n.items.length,h=e.lift,f=[...e.img,{x:300,y:(u>4?620:780)-h,w:1500,h:280},{x:360,y:40,w:1200,h:90}];return a.jsxs(gn,{rects:f,n:s,rootRef:r,cls:`s3 mt mtC st-${t?"reveal":"question"}${i?" done":""} n${u}${c}`,children:[rc(n.title,n.qn,n.qcount),a.jsx("div",{className:"s3-q mt-q",children:n.text.split(" ").map((d,m)=>a.jsxs("span",{className:"w",children:[d," "]},m))}),a.jsxs("svg",{className:"mtC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("ellipse",{className:"mtC-meadow",cx:"1040",cy:(u>4?740:900)-h,rx:"900",ry:"170"}),t&&n.items.map((d,m)=>{const g=e.img[m],b=e.fin[m],x=g.x+g.w/2,p=g.y+g.h+4,_=b.y+2;return a.jsxs("g",{children:[a.jsx("path",{className:"mtC-stalk","data-k":m,d:`M ${x} ${p} C ${x-10} ${p+18} ${x+10} ${_-18} ${x} ${_}`}),a.jsxs("g",{transform:`translate(${x} ${(p+_)/2})`,children:[a.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 0 C 16 -14 34 -12 40 -4 C 28 4 12 6 0 0 Z"}),a.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 4 C -16 -8 -34 -6 -40 2 C -28 10 -12 12 0 4 Z"})]})]},m)})]}),e.img.map((d,m)=>{const g=n.items[m];return a.jsxs("div",{className:`mt-img mtC-img${g.kind==="txt"?" txtcard":""}`,"data-k":m,style:{left:d.x,top:d.y,width:d.w,height:d.h},children:[g.kind==="img"?a.jsx("img",{src:g.src,alt:""}):a.jsx("span",{className:`mtC-itxt${gd(g.text)}`,children:g.text}),a.jsx("b",{className:"mt-imgno",children:m+1}),!t&&a.jsx("i",{className:"mtC-bud",style:{left:d.w/2-14}})]},m)}),n.right.map((d,m)=>{const g=l.indexOf(m),b=g>=0?e.fin[g].w:e.minW,x=i&&g>=0?e.fin[g]:{x:e.bank[m].cx-b/2,y:e.bank[m].y};return a.jsxs("div",{className:`mt-lab mtC-lab${gd(n.right_labels[m]??"")}`,"data-k":m,style:{left:x.x,top:x.y,width:b},children:[a.jsx("svg",{className:"mt-labbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:"M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z"})}),a.jsx("span",{className:"key",children:d}),a.jsx("span",{className:"txt",children:n.right_labels[m]??""}),t&&g>=0&&a.jsx("b",{className:"mt-num","data-k":g,children:g+1})]},d)}),o&&a.jsx(yh,{...o}),t&&a.jsx("div",{className:"mt-pairs",style:h?{top:884-h}:void 0,children:n.items.map((d,m)=>a.jsxs("span",{children:[a.jsx("b",{children:m+1})," — ",a.jsx("b",{children:n.right[l[m]]??"—"})]},m))}),a.jsx(ac,{n:s,total:n.timer})]})}const _1="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function v1(n,e={}){const t=n.choices.length,i=!!e.long,s=858-(e.lift??0),r=t>=6?244:t===5?292:n.media?300:360,o=t>=6?112:t===5?140:i?196:150,c=n.media?470:380,l=1880,u=Array.from({length:t},(d,m)=>c+r/2+(t===1?0:m*(l-c-r)/(t-1))),h=u.map(d=>({x:d,y:s-130-o/2})),f=n.choices.map((d,m)=>({x:u[m],y:350+m%2*(i?130:60)}));return{n:t,cw:r,ch:o,slot:h,home:f,xs:u,VY:s}}const M1=n=>n.length>50?" xl":n.length>28?" lg":"",y1=(n,e)=>n.correct_order.indexOf(e);function b1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function w1(n,e){n.fromTo(e(".orA-vine"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:1.4,ease:"power2.inOut"},.1).fromTo(e(".orA-bud"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.4,stagger:.2,ease:"back.out(2)"},.5).fromTo(e(".or-place"),{opacity:0},{opacity:1,duration:.4,stagger:.15},.6).fromTo(e(".or-card"),{opacity:0,y:-30,rotation:-4},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.5)"},.8)}function S1(n,e,t,i,s){const r=t.choices.map(c=>c.key),o=s.step;t.correct_order.split("").forEach((c,l)=>{const u=r.indexOf(c),h=u>=0?e(`.or-card[data-i="${u}"]`)[0]:void 0,f=i.home[u],d=i.slot[l],m=s.t0+l*o;h&&f&&d&&n.fromTo(h,{x:0,y:0,rotation:u%2?3:-3},{keyframes:[{x:(d.x-f.x)*.5,y:(d.y-f.y)*.5-50,rotation:d.x>f.x?7:-7,duration:o*.5,ease:"sine.inOut"},{x:d.x-f.x,y:d.y-f.y,rotation:0,duration:o*.45,ease:"power2.out"}]},m),n.fromTo(e(`.orA-stem[data-j="${l}"]`),{strokeDashoffset:120},{strokeDashoffset:0,duration:.3},m+o*.75).fromTo(e(`.orA-fl[data-j="${l}"]`),{scale:0},{scale:1,svgOrigin:"0 0",duration:.5,ease:"back.out(2.2)"},m+o*.8).to(e(`.orA-bud[data-j="${l}"]`),{scale:0,svgOrigin:"0 0",duration:.2},m+o*.75).fromTo(e(`.or-pos[data-i="${u}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.4,ease:"back.out(2.2)"},m+o*.9)}),n.fromTo(e(".orA-light"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:.4+i.n*o,ease:"none"},s.t0)}function E1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:r,strip:o,media:c,cls:l=""}){const u=e.VY,h=g=>y1(n,g),f=[...e.home,...e.slot].map(g=>({x:g.x-e.cw/2,y:g.y-e.ch/2,w:e.cw,h:e.ch})).concat([{x:360,y:40,w:1200,h:90}]),d=[{x:360,y:u},...e.xs.map((g,b)=>({x:g,y:u+(b%2?12:-12)})),{x:1850,y:u-6}],m=d.reduce((g,b,x)=>x===0?`M ${b.x} ${b.y}`:`${g} C ${(d[x-1].x+b.x)/2} ${d[x-1].y} ${(d[x-1].x+b.x)/2} ${b.y} ${b.x} ${b.y}`,"");return a.jsxs(gn,{rects:f,n:s,rootRef:r,cls:`s3 or orA st-${t?"reveal":"question"}${i?" done":""} n${e.n}${l}`,children:[rc(n.title,n.qn,n.qcount),a.jsx("div",{className:"s3-q or-q",style:n.media?{left:470,right:240}:void 0,children:n.text.split(" ").map((g,b)=>a.jsxs("span",{className:"w",children:[g," "]},b))}),n.media&&a.jsx("figure",{className:"or-media",children:a.jsx("img",{src:c??n.media,alt:""})}),a.jsxs("svg",{className:"orA-back",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"orA-vine",d:m}),a.jsx("path",{className:"orA-light",d:m}),a.jsxs("g",{className:"orA-seed",transform:`translate(360 ${u})`,children:[a.jsx("ellipse",{rx:"26",ry:"17"}),a.jsx("path",{d:"M -6 -14 C -2 -30 8 -34 16 -32"})]}),a.jsx("g",{transform:`translate(1850 ${u-6})`,children:a.jsxs("g",{className:"orA-flower",children:[Array.from({length:8},(g,b)=>a.jsx("g",{transform:`rotate(${b*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-26",rx:"12",ry:"26"})},b)),a.jsx("circle",{r:"11"})]})}),e.slot.map((g,b)=>a.jsxs("g",{transform:`translate(${g.x} ${d[b+1].y})`,children:[a.jsx("path",{className:"orA-stem","data-j":b,d:`M 0 0 L 0 ${g.y+e.ch/2-d[b+1].y}`}),a.jsx("ellipse",{className:"orA-bud","data-j":b,rx:"18",ry:"22",cy:"-6"}),a.jsxs("g",{className:"orA-fl","data-j":b,style:i?{transform:"scale(1)"}:void 0,children:[Array.from({length:7},(x,p)=>a.jsx("g",{transform:`rotate(${p*51.4})`,children:a.jsx("ellipse",{cx:"0",cy:"-22",rx:"11",ry:"22"})},p)),a.jsx("circle",{r:"9"})]})]},b))]}),e.slot.map((g,b)=>a.jsx("b",{className:"or-place",style:{left:g.x,top:u+38},children:b+1},b)),n.choices.map((g,b)=>{const x=i&&h(g.key)>=0?e.slot[h(g.key)]:e.home[b];return a.jsxs("div",{className:`or-card orA-card${M1(g.text)}${t?" placed":""}`,"data-i":b,style:{left:x.x-e.cw/2,top:x.y-e.ch/2,width:e.cw,height:e.ch},children:[a.jsx("svg",{className:"or-cardbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:_1})}),a.jsx("span",{className:"key",children:g.key}),a.jsx("span",{className:"txt",children:g.text}),t&&h(g.key)>=0&&a.jsx("em",{className:"or-pos","data-i":b,children:h(g.key)+1})]},g.key)}),o&&a.jsx(yh,{top:968,...o}),a.jsx(ac,{n:s,total:n.timer})]})}function T1(n,e,t){const i=n.answer;return i.mode==="match"?"match":i.mode==="order"?"order":i.mode==="choice"?t.qImgs>0&&t.qImgs===i.choices.length?"imgopt":"mc":e==="rebus"||t.revealImgs>0||t.video?"img":"text"}function A1(n,e){const t=n.answer,i=e.trim();if(t.mode==="choice"){const s=t.choices.find(r=>mf(i,r.key));return s&&s.text.trim()?`${s.key} · ${s.text.trim()}`:i}return t.mode==="match"?i.split(/[,;]\s*/).map(s=>s.trim()).filter(Boolean).join(" "):i}function R1(n,e,t,i,s){const r=`q-${n.id}`,o=i.filter(h=>h.question_ref===r),c=[...e,...t.filter(h=>!e.some(f=>f.id===h.id)&&o.some(f=>f.team_id===h.id))];let l=0;return{rows:c.map(h=>{var m;const f=o.find(g=>g.team_id===h.id),d=((m=f==null?void 0:f.answer_text)==null?void 0:m.trim())||"";return d&&l++,{key:h.id,name:`${h.icon?`${h.icon} `:""}${h.name}`,color:Wi(Cn(h.color??"")),text:d?A1(n,d):null,ok:s&&f&&d?f.is_correct??ci(n.answer,f.answer_text):null,stake:(f==null?void 0:f.stake)??null}}),answered:l}}function C1(n,e,t){return n<=1?t:Math.max(.05,Math.min(t,(e-.3-1.45)/(n-1)))}function N1(n,e,t){return Math.max(.35,Math.min(t,(e-.3-.4)/Math.max(.9,n-.1)))}const _d=(n,e=.7)=>Math.min(.14,e/Math.max(1,n-1));function P1(n,e){const[t,i]=D.useState(n?"open":"covered"),[s,r]=D.useState(0);D.useEffect(()=>{n?t==="covered"&&i("anim"):t!=="covered"&&(i("covered"),r(c=>c+1))},[n]);const o=D.useCallback(()=>i(c=>c==="anim"?"open":c),[]);return{stage:t,epoch:s,judged:e&&t==="open",done:o}}const Cc=n=>n==="covered"?"dots":n;function Nc(n,e,t,i,s,r){const o=D.useRef(null),c=D.useMemo(()=>tt.utils.selector(o),[]),l=D.useRef(n==="open"),u=D.useRef(!1);return D.useLayoutEffect(()=>{const h=tt.timeline();return i(h,c),l.current&&h.progress(1),()=>{h.kill()}},[]),D.useLayoutEffect(()=>{if(n==="covered"||u.current)return;u.current=!0;const h=tt.timeline({onComplete:t});if(s(h,c),n==="open"){h.progress(1);return}return()=>{h.progress()<1&&(u.current=!1,h.kill())}},[n]),D.useLayoutEffect(()=>{if(!e)return;const h=tt.timeline();return r(h,c),()=>{h.kill()}},[e]),o}const Sh=(n,e,t)=>n.to(e(".s4-sl .dots"),{opacity:0,duration:.3,stagger:.04},t).fromTo(e(".s4-sl .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.05},t),Eh=(n,e)=>{const t=e(".s4-sl .mk").length;return n.fromTo(e(".s4-sl .mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:Math.min(.1,2/Math.max(1,t)),ease:"back.out(2.4)"},0)},Th=(n,e)=>n.fromTo(e(".s4-sl, .s4-scnt"),{opacity:0,y:14},{opacity:1,y:0,duration:.4,stagger:.05},.6);function L1({inp:n,rows:e,answered:t,revealed:i,checked:s,revealMs:r,video:o}){const{stage:c,epoch:l,judged:u,done:h}=P1(i,s),f=n.kind==="match"?n.allImgs.slice(0,n.left.length):n.kind==="order"?n.allImgs.slice(0,1):n.kind==="imgopt"?n.allImgs:c==="covered"?n.qImgs:n.aImgs,d=D.useMemo(()=>[...new Set([...n.allImgs,...n.qImgs,...n.aImgs])],[n]),m=Jp(d),g=m?f.map(A=>m[d.indexOf(A)]??{w:1200,h:900}):null,b=g?JSON.stringify(f.map((A,w)=>[A,g[w].w,g[w].h])):"",x=D.useMemo(()=>b?JSON.parse(b).map(([A,w,E])=>({src:A,w,h:E})):[],[b]),p=e&&e.length?e:null,_=p?`Ответили: ${t} из ${p.length}`:void 0,S=(r+600)/1e3;if(!g)return a.jsx("div",{className:"s1 fo-wait"});const v={stage:c,judged:u,done:h,rows:p,count:_,doneS:S};return n.kind==="match"?a.jsx(D1,{inp:n,photos:x,...v},l):n.kind==="order"?a.jsx(F1,{inp:n,photos:x,...v},l):a.jsxs(a.Fragment,{children:[a.jsx(I1,{inp:n,photos:x,video:o,...v},l),o&&n.kind!=="img"&&a.jsx("div",{className:"s4-vid corner",children:o})]})}function I1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,video:c}){const l=t!=="covered",u=D.useRef(n.kind==="img"&&t==="covered"&&e.length===0),h=n.kind,f=D.useMemo(()=>{var S;const _=h==="img"&&l&&c?[{src:"",w:16,h:9,video:!0},...e].slice(0,4):e;return{kind:h,title:n.title,qn:n.qn,qcount:n.qcount,question:n.question,answer:n.answer,options:n.options,correct:h==="imgopt"||h==="mc"?n.options.findIndex(v=>v.key===n.correctKey):-1,photos:h==="img"||h==="imgopt"?_:[],keys:n.options.map(v=>v.key),caption:((S=n.options.find(v=>v.key===n.correctKey))==null?void 0:S.text.trim())??"",note:n.note,captions:n.captions}},[n,e,l,h,!!c]),d=!!r,m=D.useMemo(()=>n1(f,d?0:310),[f,d]),g=D.useMemo(()=>{const _=m.frame.rects.length;return{grow:Array(_).fill(1),reveal:Array(_).fill(1),bloom:Array(_).fill(0),pulse:0}},[m]),b=D.useMemo(()=>Zy((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),x=wh(f.answer),p=Nc(t,i,s,(_,S)=>{i1(_,S),s1(_,S)},(_,S)=>{const v=h==="text"?{R:.4,k:_d(x)}:h==="img"?{R:0,k:_d(x),lt:.35}:{R:.2,k:.14},{show:A}=o1(_,S,f,g,v,u.current);r1(_,S,A)},(_,S)=>{a1(_,S,0,Math.min(.2,2.4/Math.max(1,(r==null?void 0:r.length)??1))),_.fromTo(S(".s4-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5},.2)});return a.jsx(c1,{d:f,ly:m,fs:g,rows:r,phase:Cc(t),judged:i,colLay:b,count:o,shown:l,rootRef:p,cls:r?" fg":" fg paper",video:c})}function D1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,doneS:c}){const l=D.useMemo(()=>({title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,items:n.left.map((_,S)=>e[S]?{kind:"img",src:e[S].src,w:e[S].w,h:e[S].h}:{kind:"txt",text:n.hasAudio?`Трек ${_}`:_}),right:n.right,right_labels:n.right.map((_,S)=>n.rightLabels[S]??""),correct_pairs:n.pairs}),[n,e]),u=D.useMemo(()=>xh((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),h=958-u.lift,f=l.right_labels.some(_=>_.length>60),d=!!r,m=D.useMemo(()=>f1(l,{long:f,lift:u.lift,stripTop:d?h:void 0}),[l,f,u,d,h]),g=l.items.length,b=C1(g,c,g>4?.95:1.25),x=.3+(g-1)*b+1,p=Nc(t,i,s,(_,S)=>{p1(_,S),m1(_,S),Th(_,S)},(_,S)=>{x1(_,S,l,m,{t0:.3,step:b,pairsAt:x}),Sh(_,S,x+.4)},(_,S)=>{Eh(_,S)});return a.jsx(g1,{S:l,Ly:m,rev:t!=="covered",done:!1,n:null,rootRef:p,cls:" fg",strip:r?{rows:r,top:h,phase:Cc(t),judged:i,lay:u,count:o}:null})}function F1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,doneS:c}){const l=D.useMemo(()=>{var g;return{title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,choices:n.options,correct_order:n.correctOrder,media:((g=e[0])==null?void 0:g.src)??null}},[n,e]),u=D.useMemo(()=>xh((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),h=l.choices.some(g=>g.text.length>50),f=D.useMemo(()=>v1(l,{long:h,lift:u.lift}),[l,h,u]),d=N1(f.n,c,f.n>5?.85:1),m=Nc(t,i,s,(g,b)=>{b1(g,b),w1(g,b),Th(g,b)},(g,b)=>{S1(g,b,l,f,{t0:.3,step:d}),Sh(g,b,.3+f.n*d+.2)},(g,b)=>{Eh(g,b)});return a.jsx(E1,{S:l,Ly:f,rev:t!=="covered",done:!1,n:null,rootRef:m,cls:" fg",strip:r?{rows:r,top:968-u.lift,phase:Cc(t),judged:i,lay:u,count:o}:null})}function U1(n,e){const t=(r,o)=>{const c=(r??"").trim();if(!c)return null;const l=o?Math.max(0,c.length-3):3;return o?{plain:c.slice(0,l),hot:c.slice(l),first:o}:{plain:c.slice(l),hot:c.slice(0,l),first:o}},i=t(n,!0),s=t(e,!1);return i||s?[i??{plain:"",hot:"",first:!0},s??{plain:"",hot:"",first:!1}]:void 0}const vd=n=>!/\.(mp3|mp4|webm|wav|m4a|ogg)$/i.test(n),O1=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n);function B1({round:n,q:e,step:t,answers:i,teams:s,allTeams:r,revealed:o,checked:c,paper:l,revealMs:u,answerText:h,effects:f,video:d,actions:m}){const g=D.useMemo(()=>{var k;const A=e.media.question??[],w=e.media.answer??[],E=A.filter(vd),M=w.filter(vd),T=M.length?M:E,P=!!e.media.hidden&&A.some(O=>/\.(mp4|webm)$/i.test(O)),I=T1(e,n.mechanic,{qImgs:E.length,revealImgs:T.length,video:P}),L=e.answer,U=L.mode==="choice"||L.mode==="order"?L.choices.map(O=>({key:O.key,text:O.text})):[];return{kind:I,title:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qn:t+1,qcount:n.questions.length,question:e.question_text.trim(),answer:h,options:U,correctKey:L.mode==="choice"?L.correct_choice:"",correctOrder:L.mode==="order"?L.correct_order:"",left:L.mode==="match"?L.left:[],right:L.mode==="match"?L.right:[],rightLabels:L.mode==="match"?L.right_labels??[]:[],pairs:L.mode==="match"?L.correct_pairs:[],qImgs:e.media.hidden?[]:E.map(rt),aImgs:T.map(rt),allImgs:(I==="imgopt"||!e.media.hidden?E:[]).map(rt),hasAudio:A.some(O1),note:((k=e.answer_note)==null?void 0:k.trim())??"",captions:n.mechanic==="rebus"?U1(e.service.word1,e.service.word2):void 0}},[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),e.answer_note,h,n.mechanic,n.title_lines.join("|"),n.questions.length,t]),{rows:b,answered:x}=R1(e,s,r,i,c),p=D.useMemo(()=>cu(e,rt,h),[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),h]),[_,S]=D.useState(!0);D.useEffect(()=>{if(!o){S(!0);return}const A=setTimeout(()=>S(!1),1e3);return()=>clearTimeout(A)},[o,e.id]),D.useEffect(()=>{o&&Kp.set({hidden:!1})},[o]);const v=(o?_:!0)&&a.jsx("div",{className:`fo-x ${o?"fo-xout":""}`,children:a.jsx(lu,{q:p,roundName:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Вопрос ${t+1} из ${n.questions.length}`,startedAt:null,seconds:n.timer_seconds,reveal:!1,calm:!0,instant:!0,noTimer:!0})});return o?a.jsxs(a.Fragment,{children:[f,v,a.jsx("div",{className:"fo-x fo-xin",children:a.jsx(L1,{inp:g,rows:l?null:b,answered:x,revealed:o,checked:c,revealMs:u,video:d},e.id)}),m]}):a.jsxs(a.Fragment,{children:[f,v,m]})}const Md=100,yd=600,bd=500;function k1(n){const e=n.answer;return e.mode==="choice"?Mf+yf+bf:e.mode==="match"?Md+yd*Math.max(0,Math.min(e.left.length,6)-1)+bd:e.mode==="order"?Md+yd*Math.max(0,e.correct_order.length-1)+bd:1200}function ps({src:n}){const e=D.useRef(null);return D.useEffect(()=>{const t=e.current;if(!t)return;t.currentTime=0,t.play().catch(()=>{});const i=setTimeout(()=>{try{t.pause()}catch{}},1e4);return()=>{clearTimeout(i);try{t.pause()}catch{}}},[n]),a.jsx("div",{className:"reveal-video",children:a.jsx("video",{ref:e,src:n,playsInline:!0,muted:!1})})}function j1({pack:n,round:e,q:t,gameState:i}){var W,ne;const s=((W=n.settings)==null?void 0:W.play_mode)==="paper",r=Zi(i.game_id,i.round_number),o=i.reveal,c=Dn(i.game_id),[l,u]=D.useState([]);D.useEffect(()=>{zh()||Gh.from("teams").select("id,name,color,icon").then(({data:Z})=>u(Z??[]))},[]);const h=D.useMemo(()=>r.filter(Z=>Z.question_ref===`q-${t.id}`),[r,t.id]),f=e.questions.length,d=i.question_index,m=D.useRef(tm);m.current=nm(m.current,`${i.game_id}:${i.round_number}:${d}`,o);const g=m.current.live,{phase:b,game_id:x,round_number:p}=i;D.useEffect(()=>{if(o)return;const Z=Et({game_id:x,phase:b,round_number:p,question_index:d}),he=setTimeout(()=>{Hi(Z).catch(nt)},3e3);return()=>clearTimeout(he)},[o,d,x,b,p]);const _=JSON.stringify([d,t.id]),[S,v]=D.useState(null),A=o&&S===_,w=k1(t);D.useEffect(()=>{if(v(null),!o)return;const Z=setTimeout(()=>v(_),w+600);return()=>clearTimeout(Z)},[o,_,w]);const E=D.useRef(new Map);D.useEffect(()=>{if(!A){E.current.clear();return}document.hidden||h.forEach(Z=>{if(Z.is_correct!=null||E.current.get(Z.id)===Z.answer_text)return;const he=ci(t.answer,Z.answer_text);he!==null&&(E.current.set(Z.id,Z.answer_text),uu.patchAnswer(Z.id,{is_correct:he},{onlyUngraded:!0}).catch(()=>{E.current.delete(Z.id)}))})},[A,t.answer,h]);const{questionImgs:M,revealImgs:T}=Qd(t.media),P=t.media.hidden?(t.media.question??[]).find(Z=>/\.(mp4|webm)$/i.test(Z)):void 0,I=(ne=t.media.answer)==null?void 0:ne.find(Z=>/\.(mp3|wav|m4a|ogg)$/i.test(Z)),L=o&&I?a.jsx(Jd,{src:rt(I)},t.id):null,U=a.jsxs(St,{children:[d>0&&a.jsx("button",{className:"ghost",onClick:()=>void wr(d-1,!0,Et(i)).catch(nt),children:"← Назад"}),o?d<f-1?a.jsx("button",{onClick:()=>void wr(d+1,!1,Et(i)).catch(nt),children:"Следующий вопрос →"}):a.jsx(Cs,{pack:n,gameState:i}):a.jsx("button",{onClick:()=>void Hi(Et(i)).catch(nt),children:"Показать ответ →"})]});if(n.theme==="theatre"&&(t.answer.mode==="order"||t.answer.mode==="match"||e.mechanic==="crossword"&&Ki(e)))return a.jsx(Sp,{pack:n,round:e,q:t,step:d,answers:r,teams:c,allTeams:l,revealed:o,checked:A,paper:s,effects:L,video:o&&P?a.jsx(ps,{src:rt(P)}):void 0,imgs:o?T:t.media.hidden?[]:M,actions:U},t.id);if(e.mechanic==="crossword"&&Tt(n.theme)&&Ki(e))return a.jsx(Ky,{pack:n,round:e,q:t,step:d,answers:r,teams:c,allTeams:l,revealed:o,checked:A,paper:s,effects:L,video:o&&P?a.jsx(ps,{src:rt(P)}):void 0,imgs:o?T:t.media.hidden?[]:M,actions:U},t.id);if((n.theme==="theatre"||Tt(n.theme))&&e.mechanic==="sprint"){const Z=n.theme==="theatre"?Ep:Tp;return a.jsxs(a.Fragment,{children:[a.jsx(Z,{title:e.title_lines.join(" "),count:f,step:d,q:{text:t.question_text,answer:ys(t)},shown:o,verdicts:A,answers:s?null:h.map(he=>{const pe=c.find(ge=>ge.id===he.team_id)??l.find(ge=>ge.id===he.team_id);return{team:(pe==null?void 0:pe.name)??"—",color:Wn(pe==null?void 0:pe.color),text:he.answer_text||"—",ok:A?he.is_correct??ci(t.answer,he.answer_text):null}}),qImgs:t.media.hidden?[]:M.map(rt),aImgs:T.map(rt),note:t.answer_note||void 0,extra:L}),U]})}if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(Jt,{title:e.mechanic==="wager"?t.service.topic??"Последняя тема":e.title_lines.join(" "),label:`Вопрос ${d+1} из ${f}`,children:a.jsx(eu,{q:t,mechanic:e.mechanic,shown:o,video:o&&P?a.jsx(ps,{src:rt(P)}):null,entries:s||!o?[]:h.map(Z=>{var he;return{name:((he=c.find(pe=>pe.id===Z.team_id)??l.find(pe=>pe.id===Z.team_id))==null?void 0:he.name)??"—",text:Z.answer_text||"—",ok:A?Z.is_correct??ci(t.answer,Z.answer_text):null}})})},t.id),L,U]});if(Tt(n.theme)&&e.mechanic!=="crossword"&&e.mechanic!=="anagram"&&t.answer.mode!=="crossword_word"&&t.answer.mode!=="anagram")return a.jsx(B1,{round:e,q:t,step:d,answers:r,teams:c,allTeams:l,revealed:o,checked:A,paper:s,revealMs:w,answerText:ys(t),effects:L,video:o&&P?a.jsx(ps,{src:rt(P)}):void 0,actions:U},t.id);if(!o&&e.mechanic!=="anagram"&&t.answer.mode!=="anagram")return a.jsx(tu,{pack:n,round:e,roundIdx:i.round_number,q:t,qIndex:d,qCount:f,timeLow:!1,reveal:!1,timerRunning:!1,timerStartedAt:null,quiet:!0,timerSlot:null,effectsSlot:null,actionsSlot:U});const k=xf(t)&&gf(t.service,"answer",[],n.theme,_f(t))!==null,O=vf(n.theme,e.mechanic,t,o,k),q=O?L:a.jsxs(a.Fragment,{children:[P&&a.jsx(ps,{src:rt(P)}),L]});return a.jsx(Ap,{pack:n,round:e,q:t,step:d,total:f,roundIdx:i.round_number,paper:s,presentation:o?O?"configured":"auto":"question",rows:h,teamOf:Z=>c.find(he=>he.id===Z)??l.find(he=>he.id===Z),shownOf:Z=>Z.is_correct??ci(t.answer,Z.answer_text),checked:A,revealLive:g,actions:U,extra:q},O?"configured":"auto")}function z1({pack:n,round:e,gameState:t}){var _;const{state:i,setState:s,ready:r}=fm(t.game_id,t.round_number),o=Dn(t.game_id),c=Zi(t.game_id,t.round_number,400),l=D.useMemo(()=>e.questions.map(S=>({id:S.id,hidden:S.hidden})),[e.questions]),u=e.settings;D.useEffect(()=>{var w;const S=u.bg_music??((w=n.settings)==null?void 0:w.bg_music);if(!S)return;let v=!1;const A=Rn();return A.src=rt(S),A.loop=!0,A.volume=.6,A.play().then(()=>{if(v)try{A.pause(),A.src=""}catch{}}).catch(()=>{}),()=>{v=!0;try{A.pause(),A.src=""}catch{}}},[e.id,u.bg_music,(_=n.settings)==null?void 0:_.bg_music]);const h=D.useRef(!1),f=async S=>{if(!h.current){h.current=!0,s(S);try{await al(t.game_id,t.round_number,S,t.pause_ms),S.finished&&!(i!=null&&i.finished)&&(await pm(t.game_id,t.round_number,sl(Kc(S),u.timeoutPenalty??10)),om(e.id,cm(i,S)).catch(v=>console.warn("банк блица: неотыгранные не вернулись —",v instanceof Error?v.message:v)))}finally{h.current=!1}}};D.useEffect(()=>{if(!r||i||o.length<2)return;let S=!1;const v=()=>{const w=[...o].sort(()=>Math.random()-.5).map(E=>E.id);al(t.game_id,t.round_number,Nf(w,u.teamSeconds??60),t.pause_ms,!0).catch(()=>{S||(A=setTimeout(v,2e3))})};let A=setTimeout(v,3e3);return()=>{S=!0,clearTimeout(A)}},[r,i,o.length,t.game_id,t.round_number,t.pause_ms]),D.useEffect(()=>{if(!i||i.finished||i.current)return;const S=setTimeout(()=>{const v=wf(l,i.used);if(!v)return void f(qr(i));am(v.id,e.id).catch(()=>{}),f(Sf(i,v.id,bt()))},Yc);return()=>clearTimeout(S)},[i==null?void 0:i.current,i==null?void 0:i.turn,i==null?void 0:i.finished]);const d=i==null?void 0:i.current,m=d?e.questions.find(S=>S.id===d.questionId):void 0,g=i?Ef(i):void 0;D.useEffect(()=>{if(!i||!d||!m||!g)return;const S=c.find(A=>A.team_id===g&&A.question_ref===`q-${m.id}`);if(!(S!=null&&S.answer_text)||d.lastAnswer===S.answer_text)return;if(S.answer_text===Tf){f(Yr(Fs(i,bt()),bt()));return}const v=ci(m.answer,S.answer_text)===!0;f(Af(i,bt(),v?"ok":"no",S.answer_text))},[c,d==null?void 0:d.questionId,d==null?void 0:d.lastAnswer]);const b=(d==null?void 0:d.verdict)==="no"&&d.attempts+1>=Rf;if(D.useEffect(()=>{if(!i||!(d!=null&&d.verdict))return;const v=Math.max(0,(b?Pf:Yc)-(bt()-(d.pausedAt??bt()))),A=setTimeout(()=>{const w=bt(),E=Fs(i,w),M=c.find(T=>T.team_id===g&&T.question_ref===`q-${d.questionId}`);M&&uu.patchAnswer(M.id,{is_correct:d.verdict==="ok"}).catch(()=>{}),f(d.verdict==="ok"?Kr(E,w):Zr(E,w))},v);return()=>clearTimeout(A)},[d==null?void 0:d.verdict,d==null?void 0:d.lastAnswer]),n.theme==="theatre"||Tt(n.theme)){const S=n.theme==="theatre"?Rp:Cp;return a.jsxs(a.Fragment,{children:[a.jsx(S,{state:i,teams:o,bank:l,teamSeconds:u.teamSeconds??60,penalty:u.timeoutPenalty??10,question:v=>{const A=e.questions.find(w=>w.id===v);return A?{text:A.question_text,answer:ys(A)}:void 0}}),a.jsx(St,{children:i!=null&&i.finished?a.jsx(Cs,{pack:n,gameState:t}):i&&a.jsxs(a.Fragment,{children:[(d==null?void 0:d.verdict)&&a.jsxs("button",{className:"ghost",onClick:()=>{const v=bt(),A=Fs(i,v);f(d.verdict==="ok"?Zr(A,v):Kr(A,v))},children:["Исправить на «",d.verdict==="ok"?"неверно":"верно","»"]}),d&&d.verdict!=="ok"&&a.jsx("button",{className:"ghost",onClick:()=>void f(Yr(i,bt())),children:"Скип −1"}),a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&f(qr(i))},children:"Завершить раунд"})]})})]})}if(!i)return a.jsxs("div",{className:"host-screen grid-bg bz-screen",children:[a.jsx("div",{className:"host-topbar",children:a.jsx("span",{className:"mono-tag",children:"БЛИЦ"})}),a.jsx(el,{teams:o,rolling:!0,book:n.theme==="ny_book"})]});if(i.finished){const S=sl(Kc(i),u.timeoutPenalty??10);return a.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[a.jsx("div",{className:"mono-tag",children:"ИТОГИ БЛИЦА"}),a.jsxs("table",{className:"score-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),a.jsx("th",{children:"Очки"}),a.jsx("th",{children:"Баллы"})]})}),a.jsx("tbody",{children:S.map(v=>{var A;return a.jsxs("tr",{children:[a.jsxs("td",{children:[v.place,v.shared?"=":""]}),a.jsx("td",{children:((A=o.find(w=>w.id===v.teamId))==null?void 0:A.name)??"—"}),a.jsx("td",{children:v.points}),a.jsx("td",{children:v.score})]},v.teamId)})})]}),a.jsx(hi,{pack:n,gameState:t})]})}const x=i.current!=null||Object.values(i.correct).some(S=>S>0)||Object.values(i.missed).some(S=>S>0),p=!d&&i.lastReveal?(()=>{const S=e.questions.find(v=>v.id===i.lastReveal.questionId);if(S)return{questionText:S.question_text,answerText:ys(S),verdict:i.lastReveal.verdict}})():void 0;return a.jsxs(a.Fragment,{children:[a.jsx(Np,{book:n.theme==="ny_book",teams:o,state:i,bank:l,questionText:m==null?void 0:m.question_text,verdict:d==null?void 0:d.verdict,reveal:p,answerText:Cf(d)?ys(m):void 0,dice:x?void 0:a.jsx(el,{teams:o,rolling:!1,pickedId:i.order[0],book:n.theme==="ny_book"})}),a.jsxs(St,{children:[(d==null?void 0:d.verdict)&&a.jsxs("button",{className:"ghost",onClick:()=>{const S=bt(),v=Fs(i,S);f(d.verdict==="ok"?Zr(v,S):Kr(v,S))},children:["Исправить на «",d.verdict==="ok"?"неверно":"верно","»"]}),d&&d.verdict!=="ok"&&a.jsx("button",{className:"ghost",onClick:()=>void f(Yr(i,bt())),children:"Скип −1"}),a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&f(qr(i))},children:"Завершить раунд"})]})]})}function G1(n,e,t){const i=new Set(n.filter(s=>!s.hidden).map(s=>`q-${s.id}`));return e.filter(s=>{var r;return s.team_id===t&&i.has(s.question_ref)&&!!((r=s.answer_text)!=null&&r.trim())}).length}const H1=3e3;function wd(n,e,t){let i=!1,s,r=0;function o(){i=!0,clearTimeout(s),e==null||e.removeEventListener("ended",c)}function c(){i||(o(),t())}function l(){if(!e||e.paused||e.ended||e.error||e.currentTime<=r){c();return}r=e.currentTime,s=setTimeout(l,H1)}return s=setTimeout(l,n),e==null||e.addEventListener("ended",c),o}function V1(n){const e=Math.max(0,Math.floor(n));return e===0?{cols:1,ch:0,timer:330,title:150,width:0}:e===1?{cols:1,ch:190,timer:300,title:140,width:760}:e===2?{cols:2,ch:170,timer:300,title:140,width:1400}:e===3?{cols:3,ch:160,timer:290,title:130,width:1500}:e===4?{cols:2,ch:150,timer:270,title:130,width:1300}:e<=6?{cols:3,ch:140,timer:250,title:120,width:1500}:e<=8?{cols:3,ch:124,timer:230,title:110,width:1500}:e<=12?{cols:3,ch:100,timer:200,title:100,width:1500}:e<=16?{cols:4,ch:100,timer:180,title:90,width:1500}:e<=20?{cols:4,ch:90,timer:150,title:80,width:1560}:e<=24?{cols:4,ch:80,timer:130,title:70,width:1560}:{cols:6,ch:56,timer:120,title:66,width:1560}}function Ah(){return a.jsx("span",{className:"th-moon",children:a.jsx("img",{src:Jo("moon.webp"),alt:""})})}function W1({round:n,num:e,meta:t,grid:i}){return a.jsx(Jt,{title:"Раунд "+e,label:"",className:"th-close",children:a.jsxs("div",{className:"th-bill",children:[a.jsxs("div",{children:[i||a.jsx(Ah,{}),a.jsx(ws,{children:n.title_lines.join(" ")})]}),a.jsxs(ws,{children:[n.rules.map((s,r)=>a.jsx("p",{children:s},r)),t&&a.jsx("small",{children:t})]})]})})}function $1({slide:n,rounds:e,stats:t}){const i=n.images??[];return a.jsx(Jt,{title:n.title||"Правила",label:"",children:a.jsxs("div",{className:"th-rules",children:[(n.body||n.note)&&a.jsxs(ws,{children:[n.body,n.note&&a.jsx("div",{children:n.note})]}),i.length>0&&a.jsx(Lf,{files:i}),(n.show_rounds||n.show_stats)&&a.jsxs(ws,{children:[n.show_rounds&&e.map((s,r)=>a.jsxs("div",{children:[r+1," · ",s.name," — ",s.count]},s.id)),n.show_stats&&t&&a.jsxs("div",{children:[t.roundsCount," раундов · ",t.questionsCount," вопросов · ",t.totalMinutes," мин",t.hasMiniGame?" · Мини-игра":"",t.musicTracks?" · Треков "+t.musicTracks:""]})]})]})})}function X1({seconds:n,startedAt:e,num:t,entries:i}){const{left:s}=Qo(e,n);return a.jsx(Jt,{title:"Раунд "+t,label:"Отвечайте",seconds:s,total:n,children:a.jsxs("div",{className:"th-rules",children:[a.jsx(ws,{children:"Отвечайте"}),i.length>0&&a.jsx(If,{entries:i})]})})}function q1({pack:n,round:e,gameState:t}){const i=D.useMemo(()=>e.questions.filter(v=>!v.hidden),[e.questions]),[s,r]=D.useState(0),o=i[s],c=s+1>=i.length,{phase:l,game_id:u,round_number:h,question_index:f}=t,d=D.useCallback(()=>{nu({phase:l,game_id:u,round_number:h,question_index:f}).catch(nt)},[l,u,h,f]),m=D.useCallback(()=>{c?d():r(s+1)},[c,d,s]),g=(e.settings.recapSec??5)*1e3,b=o==null?void 0:o.media.voice,x=o==null?void 0:o.id;if(D.useEffect(()=>{if(x==null){d();return}if(!b)return wd(g,null,m);let v=!1;const A=Rn();A.src=Vi(b);const w=nc(A,"повтор вопросов"),E=wd(g,A,m);return A.play().then(()=>{v&&A.pause()}).catch(()=>{}),()=>{v=!0,E(),w(),ec(A)}},[x,b,g,m,d]),!o)return null;const p=a.jsxs(St,{children:[a.jsx("button",{className:"ghost",onClick:d,children:"Пропустить повтор"}),a.jsx("button",{onClick:m,children:c?"К ответам →":"Следующий →"})]});if(n.theme==="theatre"&&(o.answer.mode==="order"||o.answer.mode==="match"||e.mechanic==="crossword"&&Ki(e)))return a.jsxs(a.Fragment,{children:[a.jsx(Pp,{q:o,round:e,step:s,open:!1,imgs:o.media.hidden?[]:Qd(o.media).questionImgs}),p]});if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(Jt,{title:e.title_lines.join(" "),label:`Повтор · ${s+1} из ${i.length}`,children:a.jsx(eu,{q:o,shown:!1})},o.id),p]});if(Tt(n.theme))return a.jsxs(a.Fragment,{children:[a.jsx(n0,{q:o,roundName:e.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Повтор вопросов · ${s+1} из ${i.length}`,seconds:e.timer_seconds},o.id),p]});const _=(o.media.question??[]).filter(Zd),S=!!o.question_text.trim();return a.jsxs("div",{className:`host-screen grid-bg recap-screen${_.length?" has-media":""}${S?"":" no-qtext"}`,children:[a.jsxs("div",{className:"host-topbar",children:[a.jsx("span",{className:"mono-tag",children:"ПОВТОР ВОПРОСОВ"}),a.jsxs("span",{className:"qnum",children:[s+1," / ",i.length]})]}),a.jsxs("div",{className:"recap-body",children:[S&&a.jsx("p",{className:`q-text${Df(o.question_text)}`,children:o.question_text}),_.length>0&&a.jsx("div",{className:`q-media-grid n${Math.min(_.length,4)}${_.length>1?" eq-row":""}${_.length>4?" wrap2":""}`,style:Uf(o),children:_.map((v,A)=>a.jsx(Ff,{src:rt(v)},A))})]},o.id),a.jsx("div",{className:"recap-dots","aria-hidden":"true",children:i.map((v,A)=>a.jsx("i",{className:A===s?"on":A<s?"done":""},A))}),p]})}function Y1({pack:n,round:e,gameState:t}){var g;const i=e.settings.answerTimeSeconds??60,s=((g=n.settings)==null?void 0:g.play_mode)==="paper",r=Dn(s?null:t.game_id),o=Zi(s?null:t.game_id,t.round_number),c=e.questions.filter(b=>!b.hidden).length,l=r.map(b=>{const x=G1(e.questions,o,b.id);return{team:b,got:x,done:x>=c}}),u=Of(n,e,"bg_music",void 0);D.useEffect(()=>{if(!u)return;let b=!1;const x=Rn();return x.src=rt(u),x.loop=!0,x.volume=.6,x.play().then(()=>{b&&x.pause()}).catch(()=>{}),()=>{b=!0,ec(x)}},[e.id,u]);const h=a.jsxs(St,{children:[a.jsx("button",{className:"ghost dark",onClick:()=>void mi(e.questions.length-1,Et(t)).catch(nt),children:"← Назад"}),a.jsx("button",{onClick:()=>void wr(0,!1,Et(t)).catch(nt),children:"К ответам →"})]});if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(X1,{num:Ft(n,t.round_number),startedAt:t.timer_started_at,seconds:i,entries:s?[]:l.map(({team:b,got:x,done:p})=>({name:b.name,text:x+" / "+c,ok:p?!0:null}))}),h]});if(Tt(n.theme))return a.jsxs(a.Fragment,{children:[a.jsx(t0,{num:Ft(n,t.round_number),paper:s,startedAt:t.timer_started_at,seconds:i,teams:s?null:l.map(({team:b,got:x,done:p})=>({id:b.id,name:b.name,color:Wn(b.color),got:x,total:c,done:p}))}),h]});const f=n.theme==="ny_book",d=V1(s?0:r.length),m=f&&!s?{"--at-cols":d.cols,"--at-title":`calc(${d.title} * var(--u))`,"--at-timer":`calc(${d.timer} * var(--u))`,"--at-w":`calc(${d.width} * var(--u))`}:void 0;return a.jsxs("div",{className:`host-screen grid-bg${s?" paper-answer-time":""}`,style:m,"data-at-n":f&&!s?r.length:void 0,children:[!f&&a.jsxs("div",{className:"mono-tag",children:["РАУНД ",Ft(n,t.round_number)," :: ОЖИДАЮ ОТВЕТЫ"]}),a.jsx("div",{className:"answer-pulse",children:a.jsx(Tn,{theme:n.theme,lines:[s?"СДАВАЙТЕ БЛАНКИ":"ОТВЕЧАЙТЕ!"]})}),(!f||s)&&a.jsx("div",{className:"meta-line",children:s?"ПЕРЕДАЙТЕ БЛАНКИ ВЕДУЩЕМУ":"КАПИТАНЫ ОТПРАВЛЯЮТ ОТВЕТЫ С ТЕЛЕФОНОВ"}),a.jsx(xs,{startedAt:t.timer_started_at,seconds:i,theme:n.theme,variant:"ring"}),!s&&a.jsx("div",{className:"answer-time-teams",children:l.map(({team:b,got:x,done:p})=>n.theme==="ny_book"?a.jsx("div",{className:"at-team bk-at",children:a.jsx(Or,{name:b.name,ch:d.ch,color:b.color,icon:b.icon,score:`${x}/${c}`,state:p?"selected":x===0?"none":"normal"})},b.id):a.jsxs("div",{className:`at-team${p?" done":""}`,children:[a.jsx("span",{style:{color:b.color},children:b.name})," · ",x,"/",c]},b.id))}),h]})}const K1=25e3,Z1=3,ni=new Map;function J1(){const n=globalThis;return n.OfflineAudioContext??n.webkitOfflineAudioContext??null}async function Q1(n){var o;const e=J1();if(!e)return{ok:!1,reason:"unsupported"};let t;const i=new AbortController,s=setTimeout(()=>i.abort(),K1);try{const c=await fetch(n,{signal:i.signal});if(!c.ok)return{ok:!1,reason:"network"};const l=Number(c.headers.get("content-length"));if(l&&Xr({bytes:l})){try{await((o=c.body)==null?void 0:o.cancel())}catch{}return{ok:!1,reason:"too_big"}}t=await c.arrayBuffer()}catch{return{ok:!1,reason:"network"}}finally{clearTimeout(s)}const r=Xr({bytes:t.byteLength});if(r)return{ok:!1,reason:r};try{const c=await new e(2,1,44100).decodeAudioData(t),l=Xr({durationSec:c.duration});if(l)return{ok:!1,reason:l};const u=[];for(let f=0;f<c.numberOfChannels;f++)u.push(c.getChannelData(f));const h=tf(nf(u),c.sampleRate);return{ok:!0,url:URL.createObjectURL(new Blob([h],{type:"audio/wav"}))}}catch{return{ok:!1,reason:"decode"}}}function Rh(n,e){const t=ni.get(n);if(t)return t;const i=Q1(e);for(ni.set(n,i),i.then(s=>{s.ok||ni.delete(n)});ni.size>Z1;){const s=ni.keys().next().value,r=ni.get(s);ni.delete(s),r==null||r.then(o=>{o.ok&&URL.revokeObjectURL(o.url)})}return i}const eb=15e3;async function tb(n){const e=n.prepare??Rh;let t;const i=new Promise(o=>{t=setTimeout(()=>o({ok:!1,reason:"network"}),n.waitMs??eb)});let s;try{s=await Promise.race([e(n.path,n.src),i])}finally{clearTimeout(t)}if(n.isCancelled())return;if(!s.ok){n.report({state:"failed",reason:s.reason});return}const r=Rn();r.src=s.url,n.onAudio(r),n.report({state:"ok"}),r.play().then(()=>{if(n.isCancelled())try{r.pause(),r.src=""}catch{}}).catch(()=>{})}function nb(n,e,t,i){tb({path:e,src:Vi(e),isCancelled:t,onAudio:i,report:s=>{const r=s.state==="ok"?{qid:n,state:"ok"}:{qid:n,state:"failed",reason:s.reason};hu(null,o=>{const c=o.reverse;return s.state==="ok"&&!(c&&c.state==="failed")||c&&c.qid===r.qid&&c.state===r.state&&c.reason===r.reason?null:{...o,reverse:r}}).catch(()=>{})}})}function dr(n){n&&(n.onended=null,n.onerror=null,n.pause(),n.removeAttribute("src"),n.load())}function Sd({q:n,round:e,timerRunning:t,revealed:i=!1,pack:s,startedAt:r,seconds:o,manual:c=!1,gameId:l,roundNumber:u,questionIndex:h}){var E,M;const f=(n.media.question??[]).some(Bf),d=D.useRef(null),[m]=D.useState(t||i),[g]=D.useState(()=>!i&&t&&r?kf(r,o??e.timer_seconds??60):null),b=c&&!f,x=(E=n.media.question)==null?void 0:E.find(T=>/\.(mp3|wav|m4a|ogg)$/i.test(T)),p=!!x&&g!=null,_=m?p:!b||t,S=p?void 0:n.media.voice,v=!!n.media.reverse;D.useLayoutEffect(()=>{jf()},[n.id]),D.useEffect(()=>{if(!_)return;let T=!1,P=!1,I=null,L;function U(O){I=O,g!=null&&(O.currentTime=g)}function k(){if(!(T||P)){if(P=!0,x&&v)nb(n.id,x,()=>T,U);else if(x){const O=Rn();O.src=Vi(x),U(O),O.play().then(()=>{T&&dr(O)}).catch(()=>{})}!b&&!m&&Zc(l&&u!=null?{gameId:l,roundNumber:u,questionIndex:h,questionRef:`q-${n.id}`}:void 0).catch(nt)}}if(S){const O=Rn();d.current=O,O.src=Vi(S),L=nc(O,"озвучка вопроса"),O.onended=k,O.onerror=()=>{!T&&!zf(O,S)&&k()};const q=O.src.startsWith("blob:");O.play().then(()=>{T&&dr(O)}).catch(W=>{!T&&!Gf(O,W,q)&&k()})}else k();return()=>{T=!0,L==null||L(),dr(d.current),d.current=null,dr(I)}},[_,b,m,g,S,x,v,n.id,l,u,h]),D.useEffect(()=>{if(t||i||c)return;const T=setInterval(()=>{if(t)return;const P=d.current;P&&!P.paused&&!P.ended||Zc(l&&u!=null?{gameId:l,roundNumber:u,questionIndex:h,questionRef:`q-${n.id}`}:void 0).catch(nt)},2e3);return()=>clearInterval(T)},[n.id,t,i,c,l,u,h]);const A=D.useRef(null),w=e.settings.bg_music??((M=s==null?void 0:s.settings)==null?void 0:M.bg_music);return D.useEffect(()=>{if(!t||!w||f||x||m&&g==null)return;let T=!1;const P=Rn();return P.src=rt(w),P.loop=!0,P.volume=.6,g!=null&&g>0&&(P.onloadedmetadata=()=>{P.onloadedmetadata=null,!T&&Number.isFinite(P.duration)&&P.duration>0&&(P.currentTime=g%P.duration)}),P.play().then(()=>{if(T)try{P.pause(),P.src=""}catch{}}).catch(()=>{}),A.current=P,()=>{T=!0,P.onloadedmetadata=null,A.current=null;try{P.pause(),P.src=""}catch{}}},[t,n.id,w,f,x,m,g]),D.useEffect(()=>{const T=A.current;if(!T)return;let P;const I=(o??e.timer_seconds??60)*1e3,L=r?I-(bt()-new Date(r).getTime()):I,U=window.setTimeout(()=>{P=window.setInterval(()=>{T.volume=Math.max(0,T.volume-.1),T.volume<=.01&&(P&&clearInterval(P),T.pause())},80)},Math.max(0,L)+3e3);return()=>{clearTimeout(U),P&&clearInterval(P)}},[t,n.id,r,o,e.timer_seconds,w,f,x]),null}const Ga=[2e3,1e4];async function Ed(n){try{await n.release()}catch{}}function ib(n){let e=!0,t=!1,i,s,r=0;function o(){i=void 0,!(!e||document.visibilityState!=="visible")&&(n("blocked"),r<Ga.length&&(s=window.setTimeout(c,Ga[r++])))}async function c(){var l;if(!(!e||t||i||document.visibilityState!=="visible")){window.clearTimeout(s),t=!0;try{if(!((l=navigator.wakeLock)!=null&&l.request)||window.isSecureContext===!1){n("unsupported");return}const u=await navigator.wakeLock.request("screen");if(!e||document.visibilityState!=="visible"){Ed(u);return}if(u.released){o();return}i=u,i.addEventListener("release",o,{once:!0}),n(null)}catch(u){u instanceof DOMException&&u.name==="NotAllowedError"&&(r=Ga.length),o()}finally{t=!1}}}return c(),{retry:()=>{c()},stop(){e=!1,window.clearTimeout(s),i&&(i.removeEventListener("release",o),Ed(i))}}}function sb(n,e){const t=n&&(e!=null&&e.pack_id)&&e.phase!=="finale"?e.game_id:null,[i,s]=D.useState(null),r=D.useRef(null);D.useEffect(()=>{if(s(null),!t)return;let c=!1;const l=()=>{var d;(d=r.current)==null||d.stop(),r.current=null},u=()=>{c||document.visibilityState!=="visible"?(l(),s(null)):r.current??(r.current=ib(s))},h=()=>{c=!0,u()},f=()=>{c=!1,u()};return document.addEventListener("visibilitychange",u),window.addEventListener("pagehide",h),window.addEventListener("pageshow",f),u(),()=>{document.removeEventListener("visibilitychange",u),window.removeEventListener("pagehide",h),window.removeEventListener("pageshow",f),l()}},[n,t]);const o=(e==null?void 0:e.phase)==="lobby";return D.useEffect(()=>{if(!i||!t)return;const c=document.title,l="⚠ Возможен сон экрана · "+c;document.title=l;const u=()=>{var h;(h=r.current)==null||h.retry()};return!o&&i==="blocked"&&(window.addEventListener("pointerup",u,{once:!0}),window.addEventListener("keydown",u,{once:!0})),()=>{document.title===l&&(document.title=c),window.removeEventListener("pointerup",u),window.removeEventListener("keydown",u)}},[i,t,o]),!o||!t||!i?null:Yp.createPortal(a.jsx("div",{role:"status",style:{position:"fixed",top:6,left:"50%",transform:"translateX(-50%)",zIndex:30,maxWidth:"80vw",background:"#17151ded",color:"#ffe6ad",borderRadius:6,padding:"4px 9px",font:"500 14px/1.3 system-ui, sans-serif",textAlign:"center"},children:i==="unsupported"?"Проверьте настройки сна ноутбука":a.jsxs(a.Fragment,{children:["Экран может погаснуть."," ",a.jsx("button",{type:"button",onClick:()=>{var c;return(c=r.current)==null?void 0:c.retry()},style:{all:"revert",cursor:"pointer",color:"inherit",font:"inherit",background:"none",border:"none",padding:"2px 4px",textDecoration:"underline"},children:"Повторить"})]})}),document.body)}const rb=[[35,3.2,1.2],[55,2.4,1.1],[71.4,-1.6,2.3],[85.1,-3.2,3.8]];function Td(n,e){!n||matchMedia("(prefers-reduced-motion: reduce)").matches||(n.getAnimations().forEach(t=>t.cancel()),n.animate([{opacity:0,translate:e?"-34%":"0"},{opacity:.95,translate:e?"-26%":"0",offset:.27},{opacity:1,translate:"0",offset:.56},{opacity:0,translate:"0"}],{duration:e?1800:950,easing:"ease-in-out"}))}function ab(n){const e=Array.from(n.querySelectorAll(".tl-print")),t=n.querySelector(".tl-lists");for(const i of e)i.style.removeProperty("font-size");t==null||t.style.removeProperty("font-size");for(let i=0;i<18;i++){const s=e.filter(o=>o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1);if(t&&t.scrollHeight>t.clientHeight+1&&s.push(t),!s.length)return;const r=s.map(o=>parseFloat(getComputedStyle(o).fontSize)*.94);s.forEach((o,c)=>{o.style.fontSize=r[c]+"px"})}}function ob(n){const e=Math.floor(420/Math.ceil(n.length/2)),t=[];return n.forEach((i,s)=>{let r="",o=0;const c=()=>{t[o]??(t[o]=[]),t[o++].push({index:s,line:r}),r=""};for(const l of i)r&&r.length+l.length+3>e&&c(),r+=(r?" · ":"")+l;r&&c()}),t}function cb({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:r,onGroupsClose:o,leaving:c,onLeft:l}){var I;const u=D.useRef(null),h=D.useRef(null),f=JSON.stringify(i),d=s&&i.length>0,m=ob(i),g=d?m.length:Math.ceil(n.length/8),[b,x]=D.useState(0),p=b<g?b:0,_=Math.ceil(n.length/Math.max(1,g)),S=p*_,v=D.useRef({teams:n,published:f}),[A,w]=D.useState([]),[E,M]=D.useState(!1),T=JSON.stringify(n.map(L=>[L.id,L.name]));D.useLayoutEffect(()=>{const L=v.current;if(v.current={teams:n,published:f},L.published!==f?(x(0),M(!0)):d||M(!1),d)return;const U=new Set(L.teams.map(O=>O.id)),k=n.filter(O=>!U.has(O.id));k.length&&(x(Math.floor(n.indexOf(k[k.length-1])/_)),w(k.map(O=>O.id)),Td(h.current,!L.teams.length))},[n,f,_,d]),D.useEffect(()=>{if(!A.length)return;const L=window.setTimeout(()=>w([]),1400);return()=>clearTimeout(L)},[A]),D.useEffect(()=>{if(g<2)return;const L=window.setInterval(()=>{document.hidden||x(U=>(U+1)%g)},d?11500:7200);return()=>clearInterval(L)},[g,d,f,T]),D.useLayoutEffect(()=>{const L=u.current;if(!L)return;const U=()=>ab(L),k=new ResizeObserver(U);return k.observe(L),document.fonts.addEventListener("loadingdone",U),U(),()=>{k.disconnect(),document.fonts.removeEventListener("loadingdone",U)}},[p,T,d,f]),D.useEffect(()=>{if(d||c)return;const L=window.setInterval(()=>{document.hidden||Td(h.current,!0)},47e3);return()=>clearInterval(L)},[d,c]),D.useEffect(()=>{if(!i.length)return;function L(U){U.key==="Escape"&&d&&o(),U.key==="Enter"&&!d&&U.target===document.body&&r()}return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[d,i.length,o,r]),D.useEffect(()=>{if(!c||!l)return;const L=window.setTimeout(l,matchMedia("(prefers-reduced-motion: reduce)").matches?0:820);return()=>clearTimeout(L)},[c,l]);const P=n.slice(S,S+_);return a.jsxs("div",{ref:u,className:`tl-house${c?" tl-leaving":""}${d?" tl-casting":""}${t?" tl-paper":""}`,children:[a.jsx("div",{className:"tl-wing tl-west"}),a.jsx("div",{className:"tl-wing tl-east"}),a.jsx("div",{className:"tl-sky"}),a.jsx("div",{className:"tl-practicals"}),a.jsx("div",{className:"tl-beam",ref:h}),!d&&a.jsxs("div",{className:"tl-company",children:[P.map((L,U)=>{const[k,O,q]=rb[Math.floor(U/2)],W={top:k+"%",[U%2?"right":"left"]:q+"%",rotate:(U%2?-O:O)+"deg","--enamel":L.color};return a.jsx("div",{"data-side":U%2,"data-online":L.alive||t,className:`tl-sign${L.name.length>29?" tl-long":""}${A.includes(L.id)?" tl-arrival":""}`,style:W,children:a.jsx("div",{className:"tl-print",children:L.name})},L.id)}),g>1&&a.jsxs("div",{className:"tl-range",children:["Команды ",S+1,"–",S+P.length," из ",n.length]})]}),a.jsxs("div",{className:"tl-welcome",children:[a.jsx("img",{src:"/quiz-party/theatre/logo.webp",className:"tl-brand",alt:"Квиз Парти"}),a.jsxs("div",{className:"tl-message",children:[a.jsx("div",{className:"tl-caption",children:d?"Составы":n.length?"Сбор команд":a.jsxs(a.Fragment,{children:["Ожидаем",a.jsx("br",{}),"команды"]})}),!t&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tl-joinline",children:"Присоединяйтесь по QR-коду"}),a.jsx(Ss,{value:e,quiet:!0,ink:"#320d25",title:"QR для подключения"})]}),d&&g>1&&a.jsxs("div",{className:"tl-joinline",children:[p+1," / ",g]})]})]}),d&&a.jsx("div",{className:`tl-lists${E?" tl-reveal":""}`,onClick:o,children:(I=m[p])==null?void 0:I.map(({index:L,line:U},k)=>a.jsxs("div",{style:{animationDelay:k*.07+"s"},children:[a.jsxs("b",{children:["Команда ",L+1]}),U]},L))},f),i.length>0&&!d&&a.jsx("button",{className:"tl-reopen",type:"button",onClick:r,children:"Составы команд"})]})}function Ad({pack:n}){var e,t;return D.useEffect(()=>{var l,u;const i=((l=n==null?void 0:n.settings)==null?void 0:l.lobby_music)??((u=n==null?void 0:n.settings)==null?void 0:u.bg_music);if(!i)return;const s=Rn();s.src=rt(i),s.loop=!0,s.volume=.45;let r=!1,o=!1;const c=()=>{o||r||(o=!0,s.play().then(()=>{if(r)try{s.pause(),s.src=""}catch{}}).catch(()=>{}),window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c))};return s.play().then(()=>{if(o=!0,r)try{s.pause(),s.src=""}catch{}}).catch(()=>{r||(window.addEventListener("pointerdown",c),window.addEventListener("keydown",c))}),()=>{r=!0,window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c);try{s.pause(),s.src=""}catch{}}},[(e=n==null?void 0:n.settings)==null?void 0:e.lobby_music,(t=n==null?void 0:n.settings)==null?void 0:t.bg_music]),null}function lb({pack:n,navigation:e}){const{slide:t,from:i}=e,s=n.rounds.filter(f=>!f.off_scoreboard).map(f=>({id:f.id,name:(f.title_lines??[]).join(" ")||"—",count:f.questions.filter(d=>!d.hidden).length})),r=Dn(i.game_id??null),o=Lp(n,r.length),c=Tt(n.theme),l=c&&(t.images??[]).length===1?[rt(t.images[0])]:[],u=Ip(l),h=a.jsx(St,{children:a.jsx(db,{navigation:e})});if(n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx($1,{slide:t,rounds:s,stats:o,mediaUrl:rt}),h]});if(c){const f=Em({slide:t,rounds:s,stats:o,image:l.length?{src:l[0],...u.sizes[0]}:null});if(f)return a.jsxs(a.Fragment,{children:[l.length&&!u.ready?null:a.jsx(Jm,{view:f}),h]})}return a.jsxs(a.Fragment,{children:[a.jsx(Dp,{slide:t,rounds:s,stats:o,mediaUrl:rt}),h]})}function db({navigation:n}){const{slides:e,index:t,from:i,next:s}=n,r=o=>void Hf(o,i).catch(nt);return a.jsxs(a.Fragment,{children:[t>0&&a.jsx("button",{className:"ghost",onClick:()=>r(t-1),children:"← Назад"}),t+1<e.length&&a.jsx("button",{className:"ghost",onClick:()=>r(t+1),children:"Дальше →"}),a.jsx("button",{onClick:()=>void s.run().catch(nt),children:s.button})]})}function Rd({state:n,seconds:e,reveal:t,advance:i}){const{game_id:s,phase:r,round_number:o,question_index:c,timer_started_at:l}=n,u=t&&!n.reveal;return D.useEffect(()=>{if(!l||!u)return;const h=Date.parse(l)+e*1e3-bt();if(!Number.isFinite(h))return;const f={game_id:s,phase:r,round_number:o,question_index:c,timer_started_at:l},d=setTimeout(()=>void Hi(f).catch(nt),Math.max(0,h));return()=>clearTimeout(d)},[s,r,o,c,l,e,u]),D.useEffect(()=>{if(!l||!(i>0))return;const h=Date.parse(l)+(e+i)*1e3-bt();if(!Number.isFinite(h))return;const f={game_id:s,phase:r,round_number:o,question_index:c,timer_started_at:l},d=setTimeout(()=>void mi(c+1,f).catch(nt),Math.max(500,h));return()=>clearTimeout(d)},[s,r,o,c,l,e,i]),null}function Ch({hue:n,id:e}){const t=`hsl(${n} 90% 88%)`,i=`hsl(${n} 78% 62%)`,s=`hsl(${n} 60% 26%)`;return a.jsxs("svg",{className:"b-lan",viewBox:"-60 0 120 170","aria-hidden":!0,children:[a.jsxs("defs",{children:[a.jsxs("radialGradient",{id:`bl-${e}`,cx:"50%",cy:"58%",r:"60%",children:[a.jsx("stop",{offset:"0",stopColor:"#fffdf0"}),a.jsx("stop",{offset:".22",stopColor:t}),a.jsx("stop",{offset:".62",stopColor:i}),a.jsx("stop",{offset:"1",stopColor:s})]}),a.jsxs("radialGradient",{id:`bg-${e}`,children:[a.jsx("stop",{offset:"0",stopColor:`hsl(${n} 95% 76%)`,stopOpacity:".65"}),a.jsx("stop",{offset:"1",stopColor:`hsl(${n} 95% 60%)`,stopOpacity:"0"})]})]}),a.jsx("ellipse",{className:"glow",cx:"0",cy:"92",rx:"92",ry:"98",fill:`url(#bg-${e})`}),a.jsx("g",{className:"cordg",children:a.jsx("line",{className:"cord",x1:"0",y1:"0",x2:"0",y2:"34",stroke:"#c9a566",strokeWidth:"2.4"})}),a.jsx("g",{transform:"translate(0 34)",children:a.jsxs("g",{className:"lbody",children:[a.jsx("ellipse",{cx:"0",cy:"4",rx:"13",ry:"5",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"1.6"}),a.jsx("path",{d:"M 0 8 C 32 12 46 54 31 96 C 23 116 9 128 0 134 C -9 128 -23 116 -31 96 C -46 54 -32 12 0 8 Z",fill:`url(#bl-${e})`,stroke:"#d9b36a",strokeWidth:"2"}),a.jsxs("g",{className:"ribs",fill:"none",stroke:"#d9b36a",strokeWidth:"1.8",opacity:".85",children:[a.jsx("path",{d:"M 0 8 C 14 40 14 100 0 134"}),a.jsx("path",{d:"M 0 8 C -14 40 -14 100 0 134"}),a.jsx("path",{d:"M 0 8 C 28 40 30 96 0 134"}),a.jsx("path",{d:"M 0 8 C -28 40 -30 96 0 134"})]}),a.jsx("ellipse",{cx:"-14",cy:"44",rx:"6",ry:"14",fill:"#fff",opacity:".35",transform:"rotate(14 -14 44)"}),a.jsx("path",{d:"M -10 136 L 0 156 L 10 136 Z",fill:"#d9b36a",opacity:".9"}),a.jsx("path",{d:"M -18 130 L -14 150 L -6 134 Z M 18 130 L 14 150 L 6 134 Z",fill:"#b88c46",opacity:".8"})]})})]})}const et={x:960,y:592,rx:250,ry:270},yr=704,br=1216,ub=[{py:322,ey:200},{py:474,ey:420},{py:626,ey:630}],hb=[{py:304,ey:188},{py:424,ey:366},{py:544,ey:522},{py:664,ey:664}],fb=n=>n<=12?ub:hb,Ko=(n,e,t,i)=>{const s=n[t],r=e<0?yr:br,o=e<0?-30:1950,c=(i-r)/(o-r);return s.py+(s.ey-s.py)*c+Math.sin(c*Math.PI)*38},pb=n=>n<=4?44:n<=6?38:n<=9?34:n<=12?31:n<=16?27:24;function mb(n){const e=fb(n),t=e.length,i=Math.ceil(n/2),s=Math.max(1,Math.ceil(i/t)),r=c=>(n<=6?580:570)-c*(s===2?300:215),o=[];for(let c=0;c<n;c++){const l=c%2?1:-1,u=Math.floor(c/2),h=Math.floor(u/t),f=u%t,d=l<0?r(h):1920-r(h);o.push({x:d,ay:Ko(e,l,f,d),side:l,k:f,col:h})}return{slots:o,ropes:e,cols:s,sc:n<=6?1.15:n<=12?.8:n<=16?.72:.62,nameW:s===1?270:s===2?204:150,fs:pb(n)}}const xb=(n,e)=>`M ${et.x} ${et.y} C ${et.x+(n-et.x)*.2} ${et.y-260}, ${n-(n-et.x)*.35} ${e-180}, ${n} ${e}`,Ha={Q:.735,U:.694,I:.304,Z:.599," ":.25,P:.577,A:.647,R:.616,T:.575,Y:.638},gb=n=>{const e=(n-380)/1160;return 66+Math.sin(Math.max(0,Math.min(1,e))*Math.PI)*54},_b=(()=>{let i=960-[..."QUIZ PARTY"].reduce((s,r)=>s+Ha[r]*170+12,-12)/2;return[..."QUIZ PARTY"].flatMap((s,r)=>{const o=i+Ha[s]*170/2;return i+=Ha[s]*170+12,s===" "?[]:[{c:s,i:r,x:o}]})})(),Zo=24,Cd=Array.from({length:Zo},(n,e)=>{const t=e/Zo*Math.PI*2-Math.PI/2;return{x:et.x+Math.cos(t)*et.rx,y:et.y+Math.sin(t)*et.ry}}),Pc=n=>Math.min(Zo,4+n*2);function vb({teams:n,layout:e,fresh:t,qr:i,qrLit:s,litN:r,wait:o,rootRef:c,children:l}){const u=Vf(),{slots:h,ropes:f,sc:d,nameW:m}=e,g=[-1,1].flatMap(p=>f.flatMap((_,S)=>Array.from({length:9},(v,A)=>{const w=p<0?yr:br,E=w+p*(40+A*76);return{x:E,y:Ko(f,p,S,E)+4,o:S*9+A+(p<0?0:1)}}))).sort((p,_)=>p.o-_.o),b=Array.from({length:9},(p,_)=>{const S=_/8;return{x:960+(_%2?14:-14)*(1-S*.4),y:1040-S*190,w:120-S*70,h:24-S*12}}),x=r;return a.jsxs("div",{className:"lb3 lb3-b s1",ref:c,children:[!u&&a.jsx(Zp,{rects:[],hazeK:0}),a.jsx("div",{className:"b-grade"}),a.jsxs("svg",{className:"lb3-bg b-bg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsxs("defs",{children:[a.jsxs("radialGradient",{id:"bMoonG",children:[a.jsx("stop",{offset:"0",stopColor:"#fff7dc",stopOpacity:".95"}),a.jsx("stop",{offset:".3",stopColor:"#ffe6a8",stopOpacity:".5"}),a.jsx("stop",{offset:"1",stopColor:"#ffe6a8",stopOpacity:"0"})]}),a.jsxs("radialGradient",{id:"bMoon",cx:"40%",cy:"38%",r:"70%",children:[a.jsx("stop",{offset:"0",stopColor:"#fffdf2"}),a.jsx("stop",{offset:".6",stopColor:"#f3e2ae"}),a.jsx("stop",{offset:"1",stopColor:"#c9b27a"})]}),a.jsxs("linearGradient",{id:"bWood",x1:"0",y1:"0",x2:"1",y2:"0",children:[a.jsx("stop",{offset:"0",stopColor:"#1a0f08"}),a.jsx("stop",{offset:".35",stopColor:"#6b4526"}),a.jsx("stop",{offset:".6",stopColor:"#4a2e18"}),a.jsx("stop",{offset:"1",stopColor:"#140b06"})]}),a.jsxs("linearGradient",{id:"bText",x1:"0",y1:"0",x2:"0",y2:"1",children:[a.jsx("stop",{offset:"0",stopColor:"#fffbe6"}),a.jsx("stop",{offset:".5",stopColor:"#ffe29a"}),a.jsx("stop",{offset:"1",stopColor:"#f0b350"})]}),a.jsxs("radialGradient",{id:"bPool",children:[a.jsx("stop",{offset:"0",stopColor:"#ffd98a",stopOpacity:".5"}),a.jsx("stop",{offset:"1",stopColor:"#ffd98a",stopOpacity:"0"})]}),a.jsxs("radialGradient",{id:"bGoldG",children:[a.jsx("stop",{offset:"0",stopColor:"#ffd68a",stopOpacity:".3"}),a.jsx("stop",{offset:"1",stopColor:"#ffd68a",stopOpacity:"0"})]}),a.jsx("filter",{id:"bBlur2",children:a.jsx("feGaussianBlur",{stdDeviation:"5"})}),a.jsxs("filter",{id:"bNoise",x:"0",y:"0",width:"100%",height:"100%",children:[a.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.02 0.3",numOctaves:"3",seed:"3"}),a.jsx("feColorMatrix",{type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.4 -1"})]})]}),a.jsx("circle",{cx:et.x,cy:et.y,r:"430",fill:"url(#bMoonG)",opacity:".5"}),a.jsx("g",{transform:`translate(${et.x} ${et.y})`,children:a.jsxs("g",{className:"b-moon",children:[a.jsx("circle",{r:"210",fill:"url(#bMoon)"}),a.jsx("circle",{cx:"-70",cy:"-50",r:"34",fill:"#cdb67f",opacity:".5"}),a.jsx("circle",{cx:"50",cy:"40",r:"52",fill:"#cdb67f",opacity:".38"}),a.jsx("circle",{cx:"-20",cy:"96",r:"22",fill:"#cdb67f",opacity:".45"}),a.jsx("circle",{cx:"94",cy:"-84",r:"20",fill:"#cdb67f",opacity:".4"})]})}),b.map((p,_)=>a.jsxs("g",{className:"b-stones",children:[a.jsx("ellipse",{cx:p.x,cy:p.y,rx:p.w,ry:p.h,fill:"#17352c",stroke:"#0a1d17",strokeWidth:"2"}),a.jsx("ellipse",{className:"b-stone",cx:p.x,cy:p.y,rx:p.w*.9,ry:p.h*.8,fill:"url(#bPool)",opacity:_<2+Math.min(1,n.length/12)*7?.9:.18})]},_)),a.jsxs("g",{className:"b-ringg",children:[[yr,br].map((p,_)=>a.jsxs("g",{children:[a.jsx("rect",{x:p-32,y:"250",width:"64",height:"590",rx:"14",fill:"url(#bWood)"}),[0,1,2,3,4,5,6].map(S=>a.jsx("path",{d:`M ${p-32} ${300+S*80} h 64`,stroke:"#0a0502",strokeWidth:"3",opacity:".6"},S)),a.jsx("rect",{x:p-32,y:"250",width:"64",height:"590",rx:"14",filter:"url(#bNoise)",opacity:".5"}),a.jsx("rect",{x:p-42,y:"236",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"}),a.jsx("rect",{x:p-42,y:"826",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"})]},_)),a.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx,ry:et.ry,fill:"none",stroke:"#0e0804",strokeWidth:"38"}),a.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx,ry:et.ry,fill:"none",stroke:"url(#bWood)",strokeWidth:"30"}),[0,1,2].map(p=>a.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx+(p-1)*7,ry:et.ry+(p-1)*7,fill:"none",stroke:p===1?"#9b6a3a":"#2f1c0e",strokeWidth:"3",strokeDasharray:p===1?"70 22":"40 40",opacity:".8"},p)),Cd.filter((p,_)=>_%2===0).map((p,_)=>a.jsxs("g",{transform:`translate(${p.x} ${p.y}) rotate(${_*47%360})`,children:[a.jsx("ellipse",{cx:"14",cy:"-6",rx:"15",ry:"6",fill:"#2f7a4a",stroke:"#144a2a",strokeWidth:"1.2"}),a.jsx("ellipse",{cx:"-12",cy:"7",rx:"12",ry:"5",fill:"#3f9a5c",stroke:"#144a2a",strokeWidth:"1.2"})]},`l${_}`)),Cd.map((p,_)=>a.jsx("g",{transform:`translate(${p.x} ${p.y})`,children:a.jsx("circle",{className:`b-rb${_<x?" on":""}`,r:"8",fill:"#ffe2a0",opacity:_<x?1:.28,style:{filter:"drop-shadow(0 0 7px #ffc766)"}})},_))]}),a.jsx("g",{className:"b-ropes",fill:"none",stroke:"#c9a566",strokeWidth:"2.4",opacity:".85",children:[-1,1].flatMap(p=>f.map((_,S)=>{const v=p<0?yr:br,A=p<0?-30:1950,w=Array.from({length:21},(E,M)=>{const T=v+(A-v)*(M/20);return`${T.toFixed(0)} ${Ko(f,p,S,T).toFixed(0)}`});return a.jsx("path",{d:`M ${w.join(" L ")}`},`${p}${S}`)}))}),g.map((p,_)=>a.jsx("circle",{className:"b-bulb",cx:p.x,cy:p.y,r:"4.5",fill:"#ffe2a0",opacity:_<10+n.length*4?.9:.25,style:{filter:"drop-shadow(0 0 6px #ffc766)"}},_)),h.map((p,_)=>a.jsx("ellipse",{cx:p.x,cy:p.ay+80,rx:"140",ry:"120",fill:"url(#bPool)",opacity:".35"},`p${n[_].id}`)),a.jsx("g",{className:"b-gold",opacity:"0",children:a.jsx("ellipse",{cx:"960",cy:et.y,rx:"980",ry:"500",fill:"url(#bGoldG)"})}),h.map((p,_)=>a.jsx("path",{className:"b-spark","data-id":n[_].id,d:xb(p.x,p.ay),pathLength:1,fill:"none",stroke:"#fff6cf",strokeWidth:"7",strokeLinecap:"round",strokeDasharray:"0.07 1.2",opacity:"0",style:{filter:"drop-shadow(0 0 10px #ffd37a)"}},`k${n[_].id}`)),a.jsxs("g",{className:"b-logo",children:[a.jsx("path",{className:"b-swag",d:"M 380 66 C 640 140 1280 140 1540 66",fill:"none",stroke:"#c9a566",strokeWidth:"3"}),Array.from({length:15},(p,_)=>{const S=_/14,v=380+S*1160,A=66+Math.sin(S*Math.PI)*54+4;return a.jsx("circle",{className:"b-swag",cx:v,cy:A+2,r:"5",fill:"#ffe2a0",style:{filter:"drop-shadow(0 0 6px #ffc766)"}},_)}),_b.map(p=>a.jsxs("g",{children:[a.jsx("line",{className:"b-cordL",x1:p.x,y1:gb(p.x)+2,x2:p.x,y2:"112",stroke:"#c9a566",strokeWidth:"2"}),a.jsx("text",{className:"b-letter-glow",x:p.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"#ffd98a",filter:"url(#bBlur2)",opacity:".85",children:p.c}),a.jsx("text",{className:"b-letter",x:p.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"url(#bText)",stroke:"#8a5a22",strokeWidth:"3",children:p.c})]},p.i))]})]}),i&&a.jsxs("div",{className:"b-stand",style:{left:64,top:806,"--lit":s?1:.3},children:[a.jsxs("svg",{viewBox:"0 0 270 270","aria-hidden":!0,children:[a.jsx("ellipse",{className:"b-aura",cx:"135",cy:"125",rx:"200",ry:"170",fill:"url(#bPool)",opacity:s?1:0}),a.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"#2a1a0e",stroke:"#d9b36a",strokeWidth:"4"}),a.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"none",stroke:"#ffe2a0",strokeWidth:"2",opacity:"var(--lit)",style:{filter:"drop-shadow(0 0 8px #ffc766)"}}),[34,80,135,190,236].map((p,_)=>a.jsx("circle",{cx:p,cy:_%2?16:20,r:"4.5",fill:"#ffe2a0",opacity:".75",style:{filter:"drop-shadow(0 0 5px #ffc766)"}},_))]}),a.jsx("div",{className:"b-qrbox",children:i}),a.jsx("div",{className:"b-qrcap",children:"Сканируй, чтобы играть"})]}),h.map((p,_)=>{const S=n[_];return a.jsxs("div",{className:`b-team side${p.side<0?"L":"R"}${t.has(S.id)?" fresh":""}`,"data-id":S.id,style:{left:p.x,top:p.ay,"--tc":Wi(S.hue),"--sc":d,"--nm":`${S.name.length>26?Math.round(e.fs*.84):e.fs}px`,"--nw":`${m}px`},children:[a.jsx("div",{className:"b-scale",children:a.jsx(Ch,{hue:S.hue,id:S.id})}),a.jsx("div",{className:"nm",children:a.jsx("span",{children:S.name})})]},S.id)}),o&&a.jsx("div",{className:"b-wait",children:"ждём команды…"}),l]})}const oi=3.4,Dr=.11,Fr=.8,Nd=.9;function Mb(n){const e=n.reduce((r,o)=>r+o.length,0);let t=2166136261;for(const r of n.flat())for(let o=0;o<r.length;o++)t^=r.charCodeAt(o),t=Math.imul(t,16777619);const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=Array.from({length:e},(r,o)=>o);for(let r=e-1;r>0;r--){const o=Math.floor(i()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}function Lc(n){const e=n.flatMap((t,i)=>t.map((s,r)=>({name:s,gi:i,j:r})));return{people:e,order:Mb(n),N:e.length,groups:n}}function Nh(n,e){const t=Math.max(1,...e.map(s=>s.length)),i=Math.min(n,4);return s=>{const r=1100+(s%i-(i-1)/2)*410;if(n<=4)return{cx:r,names:650,sigil:330,size:190,pitch:Math.max(28,Math.min(52,380/t))};const o=t<=4;return s<4?{cx:r,names:o?420:300,sigil:o?210:130,size:o?140:110,pitch:Math.max(26,Math.min(44,(o?140:250)/t))}:{cx:r,names:o?780:740,sigil:o?570:575,size:o?140:110,pitch:Math.max(26,Math.min(44,280/t))}}}const yb=(n,e,t)=>{const i=n*Math.PI*2+e*Math.PI*6;return{x:1030+Math.cos(i)*(t>4?760:700),y:540+Math.sin(i)*230-Math.sin(e*Math.PI)*30}};function bb(n,e,t,i){D.useEffect(()=>{if(!t||!t.length||!i)return;const{people:s,order:r,N:o}=Lc(t),c=t.length,l=Nh(c,t),u=s.map(f=>{const d=l(f.gi);return{x:d.cx,y:d.names+f.j*d.pitch}}),h=()=>{const f=n()+(i==="done"||i==="back"?20:0),d=o*Dr+Fr,m=Math.max(0,Math.min(1,(f-Nd)/(oi+d-Nd))),g=i==="intro"?0:Math.max(0,Math.min(1,(f-oi)/d));e.current.forEach((b,x)=>{if(!b)return;const p=Math.max(0,Math.min(1,(g*d-r[x]*Dr)/Fr)),_=p*p*(3-2*p),S=yb(r[x]/o,m,c),v=u[x];b.style.transform=`translate(${S.x+(v.x-S.x)*_-v.x}px, ${S.y+(v.y-S.y)*_-v.y}px) scale(${.82+.18*_})`,b.style.opacity=String(i==="back"?0:Math.min(1,m*14)),b.classList.toggle("landed",_>.98)})};return tt.ticker.add(h),h(),()=>tt.ticker.remove(h)},[t,i])}function wb({groups:n,pills:e}){const{people:t}=Lc(n),i=n.length,s=Nh(i,n),r=t.length;return a.jsxs("div",{className:`rz3 rz-B${i>4?" k8":""}`,children:[a.jsxs("div",{className:"rz-head",children:[a.jsx("b",{children:"Составы команд"}),a.jsxs("span",{children:[i," · ",r," чел."]})]}),n.map((o,c)=>{const l=s(c),u=Cn(Sr(c));return a.jsxs("div",{className:"rz-grp","data-g":c,style:{left:l.cx-190,top:l.sigil,width:380},children:[a.jsx("div",{className:"rz-sg b-sg",style:{height:l.size},children:a.jsx(Ch,{hue:u,id:`sg${c}`})}),a.jsxs("div",{className:"rz-gn",style:{color:Wi(u)},children:["Команда ",c+1]})]},c)}),t.map((o,c)=>{const l=s(o.gi);return a.jsx("span",{ref:u=>{u&&(e.current[c]=u)},className:"rz-n",style:{left:l.cx-115,top:l.names+o.j*l.pitch-20,opacity:0,"--tc":Wi(Cn(Sr(o.gi)))},children:o.name},c)})]})}function Sb(n,e,t,i,s,r){const{groups:o,order:c,people:l,N:u}=Lc(t);if(i==="back"){n.fromTo(e(s),{opacity:0},{opacity:1,duration:1.2,stagger:.05},.5).fromTo(e(".rz-veil"),{opacity:1},{opacity:0,duration:1.2,ease:"power2.inOut"},.3).fromTo(e(".rz-head, .rz-grp"),{opacity:1},{opacity:0,duration:.8,stagger:.04},.2);return}if(i==="done"){n.set(e(s),{opacity:0},0).set(e(".rz-veil, .rz-head, .rz-grp"),{opacity:1},0).fromTo(e(".rz-grp .rz-gn"),{opacity:.35,scale:.92},{opacity:1,scale:1,duration:.7,stagger:.12,ease:"back.out(2)"},.3).fromTo(e(".rz-grp .rz-sg"),{filter:"brightness(1.9)"},{filter:"brightness(1)",duration:1.2,stagger:.12},.3).to({},{duration:2.4},0);return}if(n.to(e(s),{opacity:0,duration:.8},.1).fromTo(e(".rz-veil"),{opacity:0},{opacity:1,duration:.8},.1).fromTo(e(".rz-head"),{opacity:0,y:14},{opacity:1,y:0,duration:.6},.5),i==="intro"){n.to({},{duration:4.6},0);return}n.fromTo(e(".rz-grp"),{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.1},oi-1),o.forEach((h,f)=>{const d=Math.max(...h.map((m,g)=>c[l.findIndex(b=>b.gi===f&&b.j===g)]))*Dr+Fr;n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-sg`),{filter:"brightness(1)"},{filter:"brightness(1.9)",duration:.4,yoyo:!0,repeat:1},oi+d),r==null||r(oi+d,f),n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-gn`),{scale:.9},{scale:1,duration:.5,ease:"back.out(2)"},oi+d)}),n.to({},{duration:oi+u*Dr+Fr+.8},.1)}const Ic=n=>`.b-team[data-id="${CSS.escape(n)}"]`;function Eb(n,e,t,i=0){n.fromTo(e(".b-bg"),{opacity:0},{opacity:1,duration:1},i).fromTo(e(".b-moon"),{opacity:0,scale:.7},{opacity:1,scale:1,duration:1.4,ease:"power2.out",transformOrigin:"0px 0px"},i+.2).fromTo(e(".b-ringg"),{opacity:0},{opacity:1,duration:1},i+.5).fromTo(e(".b-rb"),{opacity:0,scale:0},{opacity:s=>{var r;return(r=e(".b-rb")[s])!=null&&r.classList.contains("on")?1:.28},scale:1,duration:.4,stagger:{each:.045,from:"start"},ease:"back.out(3)",transformOrigin:"0px 0px"},i+.8).fromTo(e(".b-swag, .b-cordL"),{opacity:0},{opacity:1,duration:.8},i+1).fromTo(e(".b-letter"),{opacity:0,y:-50},{opacity:1,y:0,duration:.7,stagger:.07,ease:"back.out(1.6)"},i+1.2).fromTo(e(".b-letter-glow"),{opacity:.2},{opacity:1,duration:1,stagger:.05},i+1.9).fromTo(e(".b-stand"),{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power2.out"},i+.9),t.wait&&n.fromTo(e(".b-wait"),{opacity:0,y:10},{opacity:1,y:0,duration:.8},i+2.2),t.settled&&n.fromTo(e(".b-team:not(.fresh)"),{opacity:0},{opacity:1,duration:1.2,stagger:.06},i+.9)}function Tb(n,e,t,i,s){const r=Ic(t),o=Pc(i);n.set(e(r),{visibility:"visible"},s).fromTo(e(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},s).fromTo(e(".b-rb"),{scale:1},{scale:1.9,duration:.25,yoyo:!0,repeat:1,stagger:.012,transformOrigin:"0px 0px"},s).fromTo(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{strokeDashoffset:.08,opacity:1},{strokeDashoffset:-1,duration:.85,ease:"power1.inOut"},s+.15).to(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{opacity:0,duration:.2},s+.85).fromTo(e(`${r} .cordg`),{scaleY:0},{scaleY:1,duration:.45,ease:"power2.out",transformOrigin:"0px 0px"},s+.9).fromTo(e(`${r} .lbody`),{scale:.18,opacity:0,y:-10},{scale:1,opacity:1,y:0,duration:.8,ease:"back.out(1.7)",transformOrigin:"0px 0px"},s+1.2).fromTo(e(`${r} .ribs`),{scaleX:.2},{scaleX:1,duration:.7,ease:"power2.out",transformOrigin:"0px 0px"},s+1.3).fromTo(e(`${r} .glow`),{opacity:0},{opacity:1,duration:.9},s+1.4).fromTo(e(`${r} .b-lan`),{rotation:-5},{rotation:0,duration:1.6,ease:"elastic.out(1,0.35)",transformOrigin:"50% 0%"},s+1.7).fromTo(e(`${r} .nm`),{clipPath:"inset(0 100% 0 0)",opacity:0},{clipPath:"inset(0 0% 0 0)",opacity:1,duration:.8,ease:"power1.inOut"},s+1.8).to(e(".b-rb"),{opacity:c=>c<o?1:.28,duration:.5},s+.3)}function Va(n,e,t,i){const s=Ic(t);n.to(e(`${s} .glow`),{opacity:.08,duration:1},i).to(e(`${s} .lbody`),{filter:"saturate(.2) brightness(.45)",y:10,duration:1.2},i).to(e(`${s} .nm`),{opacity:.38,duration:1},i)}function Ab(n,e,t,i){const s=Ic(t);n.to(e(`${s} .glow`),{opacity:1,duration:.8},i).to(e(`${s} .lbody`),{filter:"none",y:0,duration:.9},i).to(e(`${s} .nm`),{opacity:1,duration:.8},i)}function Wa(n,e,t){n.fromTo(e(".b-stand"),{"--lit":.3},{"--lit":1,duration:1.1},t).fromTo(e(".b-aura"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:1.2,transformOrigin:"50% 50%"},t)}function Rb(n,e,t){n.to(e(".b-stand"),{"--lit":.3,duration:.8},t).to(e(".b-aura"),{opacity:0,duration:.8},t)}function Cb(n,e,t,i){n.to(e(".b-rb"),{opacity:s=>s<Pc(t)?1:.28,duration:.6},i)}function Nb(n,e,t,i=0){n.to(e(".b-team .nm"),{opacity:0,duration:.7},i+1).to(e(".b-team"),{x:s=>{var r;return(et.x-(((r=t[s])==null?void 0:r.x)??et.x))*.9},y:s=>{var r;return(et.y-(((r=t[s])==null?void 0:r.y)??et.y))*.9},scale:.15,opacity:0,duration:1.5,stagger:.06,ease:"power2.in",transformOrigin:"0px 0px"},i+1.1).to(e(".b-stand, .b-wait"),{opacity:0,y:40,duration:.9},i+1.6).to(e(".b-bulb, .b-ropes, .b-stones"),{opacity:0,duration:1},i+2.2).to(e(".b-logo"),{opacity:0,y:-80,duration:1,ease:"power2.in"},i+2.4).to(e(".b-rb"),{opacity:0,duration:.8,stagger:.02},i+2.5).to(e(".b-moon"),{scale:1.5,y:-130,opacity:0,duration:1.8,ease:"power2.in",transformOrigin:"0px 0px"},i+3).to(e(".b-ringg"),{y:100,opacity:0,duration:1.6,ease:"power2.in"},i+3.4).to(e(".b-grade"),{opacity:0,duration:1.4},i+3.6)}function Pb({value:n,ink:e="#0d1a15"}){return a.jsx("div",{className:"fo-qr",children:a.jsx(Ss,{value:n,quiet:!0,ink:e,title:"QR для подключения"})})}const Lb=".b-team, .b-wait";function Ib({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:r,onGroupsClose:o,leaving:c,onLeft:l}){const u=D.useRef(null),h=D.useMemo(()=>n.map(L=>({id:L.id,name:L.name,hue:Cn(L.color),alive:L.alive})),[n]),f=D.useMemo(()=>mb(h.length),[h.length]),d=D.useMemo(()=>tt.utils.selector(u),[]),m=D.useRef(new Set(h.map(L=>L.id))),[,g]=D.useState(0),b=new Set(h.filter(L=>!m.current.has(L.id)).map(L=>L.id)),x=D.useRef(new Map(h.map(L=>[L.id,L.alive]))),p=D.useRef(new Set),_=D.useRef(Pc(h.length)),S=i.map(L=>L.join(",")).join("|"),v=i.length>0&&s,[A,w]=D.useState(i.length?s?"done":"back":void 0),E=D.useRef(null),M=D.useRef([]);bb(()=>{var L;return((L=E.current)==null?void 0:L.time())??0},M,i.length?i:null,A),D.useLayoutEffect(()=>{const L=tt.timeline();return Eb(L,d,{settled:!i.length,wait:h.length===0&&!i.length}),h.filter(U=>!U.alive).forEach(U=>{const k=tt.timeline();Va(k,d,U.id,0),k.progress(1)}),()=>{L.kill()}},[]),D.useLayoutEffect(()=>{const L=h.filter(k=>!m.current.has(k.id)&&!p.current.has(k.id));L.forEach((k,O)=>{p.current.add(k.id);const q=tt.timeline({onComplete:()=>{m.current.add(k.id),p.current.delete(k.id),g(W=>W+1)}});Tb(q,d,k.id,h.length,O*.35),k.alive||Va(q,d,k.id,2.6+O*.35)}),h.forEach(k=>{const O=x.current.get(k.id);if(O!==void 0&&O!==k.alive&&m.current.has(k.id)){const q=tt.timeline();k.alive?Ab(q,d,k.id,0):Va(q,d,k.id,0)}x.current.set(k.id,k.alive)}),!L.length&&h.length!==m.current.size&&Cb(tt.timeline(),d,h.length,0);const U=new Set(h.map(k=>k.id));m.current.forEach(k=>{U.has(k)||m.current.delete(k)})},[h.map(L=>`${L.id}:${L.alive}`).join("|")]);const T=D.useRef(v),P=D.useRef(S),I=D.useRef(!0);return D.useLayoutEffect(()=>{if(!i.length){w(void 0),T.current=!1,P.current=S,I.current=!1;return}const L=P.current!==S,U=T.current;P.current=S,T.current=v;const k=O=>{var ne;(ne=E.current)==null||ne.kill();const q=tt.timeline();Sb(q,d,i,O,Lb,Z=>{q.fromTo(d(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},Z)}),E.current=q,w(O);const W=tt.timeline();O==="back"?Wa(W,d,.2):Wa(W,d,0)};if(I.current){I.current=!1,k(v?"done":"back");return}v&&(L||!U)?k(L?"run":"done"):!v&&U&&k("back")},[S,v]),D.useEffect(()=>{i.length?Wa(tt.timeline(),d,0):Rb(tt.timeline(),d,0)},[i.length]),D.useEffect(()=>{if(!v)return;const L=U=>{U.key==="Escape"&&o()};return addEventListener("keydown",L),()=>removeEventListener("keydown",L)},[v,o]),D.useLayoutEffect(()=>{if(!c)return;const L=f.slots.map((k,O)=>({id:h[O].id,x:k.x,y:k.ay})),U=tt.timeline({onComplete:()=>l==null?void 0:l()});return Nb(U,d,L,0),()=>{U.kill()}},[c]),a.jsxs(vb,{teams:h,layout:f,fresh:b,qr:t?null:a.jsx(Pb,{value:e}),qrLit:i.length>0,litN:_.current,wait:h.length===0&&!t&&!i.length,rootRef:u,children:[i.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"rz-veil",onClick:v?o:void 0,style:{pointerEvents:v?"auto":"none"}}),a.jsx(wb,{groups:i,pills:M})]}),i.length>0&&!v&&a.jsx("button",{type:"button",className:"lb3-grp-btn",onClick:r,children:"СОСТАВЫ КОМАНД"})]})}function Db({teams:n,paper:e}){const t=Wf(n.length);if(t.mode==="invite")return a.jsxs("div",{className:"bk-teams is-invite",children:[a.jsx("div",{className:"bk-teams-head",children:a.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"})}),a.jsx("p",{className:"bk-invite-big",children:"Ждём первую команду"}),a.jsx("p",{className:"bk-invite-sub",children:e?"Ведущий впишет названия — они появятся на этой странице":"Отсканируйте код слева — название вашей команды появится здесь"})]});const i=n.length,s=i<=4?1:i<=16?2:3,r=Math.ceil(i/s),o=600,c=8,l=Math.max(52,Math.min(s===1?150:120,Math.floor((o-c*(r-1))/r))),u=i>s*8?n.slice(0,s*8-1):n,h=i-u.length;return a.jsxs("div",{className:`bk-teams is-${t.mode} bk-tcards`,style:{"--cols":s,"--per":r,"--ch":l},children:[a.jsxs("div",{className:"bk-teams-head",children:[a.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"}),a.jsx("b",{children:n.length})]}),a.jsxs("ol",{className:"bk-teams-grid bk-tc-grid",style:{gridTemplateColumns:`repeat(${s}, minmax(0, 1fr))`,gridAutoFlow:"row",gridTemplateRows:"none",gap:`${c}px 14px`,alignContent:"start"},children:[u.map(f=>a.jsx("li",{className:"bk-tc-item",children:a.jsx(Or,{scene:!0,name:f.name,ch:l,color:f.color,icon:f.icon,away:!f.alive})},f.id)),h>0&&a.jsxs("li",{className:"bk-tc-item bk-tc-more",children:["+",h," ещё"]})]})]})}function Fb(){return a.jsx("div",{className:"bk-ribbon","aria-hidden":"true"})}function Ub({paper:n}){return n?a.jsxs("div",{className:`bk-invite${n?" is-paper":""}`,children:[a.jsx("p",{className:"bk-invite-title",children:"Добро пожаловать!"}),a.jsx("p",{className:"bk-invite-text",children:"Бланки — на столах. Впишите название команды и передайте ведущему."})]}):null}function Ob({lit:n,children:e}){return a.jsxs("div",{className:`bk-qr${n?" is-lit":""}`,children:[a.jsx("div",{className:"bk-qr-card"}),a.jsx("div",{className:"bk-qr-tile",children:e})]})}function Bb({theme:n,teams:e,playerUrl:t,showQr:i,lit:s}){return n==="ny_book"?a.jsxs(a.Fragment,{children:[a.jsxs(Us,{where:nl,children:[a.jsx(Fb,{}),a.jsx(Db,{teams:e,paper:!i}),a.jsx(Ub,{paper:!i})]}),i&&a.jsx(Us,{where:il,children:a.jsx(Ob,{lit:s,children:a.jsx(Ss,{value:t,quiet:!0,ink:"#2a1a12",title:"QR для подключения",className:"ny-qr-svg"})})})]}):a.jsxs(a.Fragment,{children:[e.length>0&&a.jsx(Us,{where:nl,children:a.jsx($f,{teams:e})}),i&&a.jsx(Us,{where:il,children:a.jsx(Xf,{lit:s,children:a.jsx(Ss,{value:t,quiet:!0,ink:"#0b1735",title:"QR для подключения",className:"ny-qr-svg"})})})]})}function kb(n){const e=Math.max(1,Math.floor(n));return e===1?{cols:1,ch:120,fs:32,cell:560}:e===2?{cols:2,ch:110,fs:30,cell:430}:e===3?{cols:3,ch:96,fs:26,cell:296}:e===4?{cols:2,ch:92,fs:26,cell:430}:e<=6?{cols:3,ch:84,fs:25,cell:0}:e<=8?{cols:4,ch:76,fs:22,cell:0}:e===9?{cols:3,ch:66,fs:21,cell:0}:e<=12?{cols:4,ch:62,fs:20,cell:0}:e<=18?{cols:6,ch:50,fs:19,cell:0,tight:!0}:{cols:6,ch:44,fs:17,cell:0,tight:!0}}function jb(n){const e=n%10,t=n%100;return e===1&&t!==11?"команда":e>=2&&e<=4&&(t<12||t>14)?"команды":"команд"}function zb({groups:n,onClose:e}){const t=n.reduce((r,o)=>r+o.length,0),i=kb(n.length),s=D.useRef(null);return D.useEffect(()=>{const r=s.current,o=r==null?void 0:r.firstElementChild;if(!r||!o)return;const c=Math.max(.5,11/i.fs),l=()=>{let h=1;for(o.style.setProperty("--gm-k","1");r.scrollHeight>r.clientHeight+2&&h>c+.001;)h=Math.max(c,h-.04),o.style.setProperty("--gm-k",h.toFixed(2));r.dataset.over=r.scrollHeight>r.clientHeight+2?"1":"0"};l();const u=typeof ResizeObserver<"u"?new ResizeObserver(l):null;return u==null||u.observe(r),window.addEventListener("resize",l),()=>{u==null||u.disconnect(),window.removeEventListener("resize",l)}},[n,i.fs]),a.jsxs(Fp,{theme:"ny_book",kind:"grp",load:"l",onClose:e,children:[a.jsxs("div",{className:"bk-gm-head",children:[a.jsxs("div",{className:"bk-gm-titles",children:[a.jsx("h2",{className:"bk-gm-title",children:"СОСТАВЫ КОМАНД"}),a.jsxs("span",{className:"bk-gm-sum",children:[n.length," ",jb(n.length)," · ",t," чел."]})]}),a.jsx("button",{className:"bk-gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),a.jsx("div",{className:"bk-gm-scroll",ref:s,children:a.jsx("div",{className:"bk-gm-grid","data-count":n.length,style:{"--gm-cols":i.cols,"--gm-fs":i.fs,"--gm-cw":i.cell?`calc(${i.cell} * var(--u))`:"1fr",...i.tight?{"--gm-gy":8,"--gm-in":4,"--gm-pb":6}:{}},children:n.map((r,o)=>a.jsxs("div",{className:"bk-gm-team",children:[a.jsx(Or,{name:`Команда ${o+1}`,ch:i.ch,color:Sr(o)}),r.length?a.jsx("p",{className:"bk-gm-players",children:r.map((c,l)=>a.jsx("span",{className:"bk-gm-p",children:Up(c,!0)},l))}):a.jsx("p",{className:"bk-gm-players is-empty",children:"состав пока пуст"})]},o))})})]})}function Pd({lines:n,size:e="lg"}){const t=D.useMemo(()=>n.map(l=>Op(l)),[n]),[i,s]=e==="lg"?[30,132]:[30,64],[r,o]=D.useState(0);D.useEffect(()=>{const l=[window.setTimeout(()=>o(1),400),window.setTimeout(()=>o(2),1600)];return()=>l.forEach(clearTimeout)},[]);const c=rn([t.join("|"),e,r],{range:()=>{const l=iu({w:window.innerWidth,h:window.innerHeight});return{min:i*l,max:s*l}}});return a.jsxs("div",{className:`bk-rt bk-rt-${e}`,children:[a.jsx("div",{className:"bk-rt-box",children:a.jsx("div",{ref:c,className:"bk-rt-h",role:"heading","aria-level":1,lang:"ru",children:t.map((l,u)=>a.jsxs("span",{className:"bk-rt-line",children:[l,a.jsx("br",{})]},u))})}),a.jsxs("div",{className:"bk-rt-rule","aria-hidden":"true",children:[a.jsx("i",{}),a.jsx("b",{children:"❖"}),a.jsx("i",{})]})]})}const Ph="qp-fx-enabled",Gb=4e3,Hb={classic:520,potter:700};function Vb(){try{const n=localStorage.getItem(Ph);return n===null?!0:n==="1"}catch{return!0}}function Wb(n){try{localStorage.setItem(Ph,n?"1":"0")}catch{}}function $b(){return typeof location<"u"&&location.href.includes("nofx=1")}function Xb({theme:n,trigger:e,hud:t}){const[i,s]=D.useState(Vb),r=D.useRef(null),o=D.useRef(0),[c,l]=D.useState(null);D.useEffect(()=>(document.documentElement.classList.toggle("fx-force-motion",i),()=>{document.documentElement.classList.remove("fx-force-motion")}),[i]),D.useEffect(()=>{const h=r.current===null;if(r.current=e,h||!i||n==="new_year"||$b())return;const f=Date.now();f-o.current<Gb||(o.current=f,l(f))},[e]),D.useEffect(()=>{if(c===null)return;const h=(Hb[n]??300)+50,f=setTimeout(()=>l(null),h);return()=>clearTimeout(f)},[c,n]);const u=n==="classic"||n==="potter";return a.jsxs(a.Fragment,{children:[u&&a.jsx("button",{type:"button",className:"fx-toggle","aria-pressed":i,title:i?"Эффекты перехода включены — выключить":"Эффекты перехода выключены — включить",onClick:()=>s(h=>{const f=!h;return Wb(f),f}),children:"✨"}),c!==null&&n==="classic"&&a.jsx(Yb,{},c),c!==null&&n==="potter"&&a.jsx(Kb,{},c),n==="classic"&&t&&a.jsx(qb,{label:t},t)]})}function qb({label:n}){const[e,t]=D.useState(()=>90+Math.floor(Math.random()*10));return D.useEffect(()=>{const i=setInterval(()=>t(90+Math.floor(Math.random()*10)),1400);return()=>clearInterval(i)},[]),a.jsxs("div",{className:"fx-hud","aria-hidden":"true",children:["SYS://",n," · SIG ",e,"%"]})}function Yb(){return a.jsxs("div",{className:"fx-flash fx-cyber","aria-hidden":"true",children:[a.jsx("span",{className:"fx-beam"}),a.jsx("span",{className:"fx-rgb"})]})}function Kb(){const n=Array.from({length:22},(e,t)=>t);return a.jsx("div",{className:"fx-flash fx-potter","aria-hidden":"true",children:n.map(e=>a.jsx("span",{className:"fx-mote",style:{"--a":`${Math.round(e/n.length*360)}deg`,"--d":`${40+e%5*16}px`,animationDelay:`${e%4*.015}s`}},e))})}function Zb({name:n,icon:e,color:t,hi:i=.56,lo:s=.26,className:r=""}){const{text:o,onFit:c}=Bp(n,()=>kp*iu({w:window.innerWidth,h:window.innerHeight})),l=rn([o,i,s],{onFit:c,range:()=>{var h,f;const u=((f=(h=l.current)==null?void 0:h.parentElement)==null?void 0:f.clientHeight)??0;return{min:Math.max(9,u*s),max:Math.max(12,u*i)}}});return D.useLayoutEffect(()=>{const u=l.current,h=u==null?void 0:u.closest(".bkr-line");if(!u||!h)return;const f=()=>h.toggleAttribute("data-two",u.offsetHeight>parseFloat(getComputedStyle(u).lineHeight)*1.5);f();const d=new ResizeObserver(f);return d.observe(u),()=>d.disconnect()},[n]),a.jsxs("span",{className:`bkr-who${r?" "+r:""}`,children:[e&&a.jsx(Oi,{className:"bkr-mark",icon:e,color:t}),a.jsx("span",{className:"bkr-nmbox",children:a.jsx("span",{className:"bkr-nm",ref:l,children:o})})]})}function Jb({kicker:n,title:e}){return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"bkr-kicker",children:n}),a.jsx("h2",{className:"bkr-h1",children:e})]})}function Qb({rows:n,revealed:e,total:t,delta:i,actions:s}){const r=o0(n),o=n.length,c=o>12?2:1,l=Math.max(1,Math.ceil(o/c)),u=n.some(h=>i(h)!=null);return a.jsxs("div",{className:"host-screen bkr-screen bkr-interim","data-size":r.size,"data-teams":o,children:[a.jsx(Jb,{kicker:"ПОЛОЖЕНИЕ КОМАНД",title:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),a.jsx("div",{className:"bkr-tables",style:{"--columns":c,"--line":Math.min(98,620/(l+1))},children:Array.from({length:c},(h,f)=>a.jsxs("table",{"aria-label":"Промежуточные результаты",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"№"}),a.jsx("th",{children:"Команда"}),u&&a.jsx("th",{children:"Раунд"}),a.jsx("th",{children:"Итого"})]})}),a.jsx("tbody",{children:n.slice(f*l,(f+1)*l).map((d,m)=>{const g=f*l+m>=o-e,b=s0(i(d));return a.jsxs("tr",{className:g?"is-in":"is-veiled",children:[a.jsx("td",{children:d.place}),a.jsx("td",{children:a.jsx(Zb,{name:d.team.name,icon:d.team.icon,color:d.team.color})}),u&&a.jsx("td",{children:(b==null?void 0:b.text)??"—"}),a.jsx("td",{children:fi(t(d))})]},d.team.id)})})]},f))}),a.jsx(St,{children:s})]})}function ew({pack:n,gameState:e}){var S;const t=Dn(e.game_id),i=Zi(e.game_id),s=D.useMemo(()=>lm(n,t,i),[n,t,i]),{totals:r,roundScores:o,scored:c,rows:l}=s;D.useEffect(()=>{if(!l.length||!n.rounds.some(E=>E.mechanic==="wager"))return;const v=e.game_id,A=Object.fromEntries(l.map(E=>[E.team.id,E.place])),w=E=>{var M;return((M=E==null?void 0:E.lastBoard)==null?void 0:M.game)===v&&Object.keys(E.lastBoard.places).length===l.length&&l.every(T=>E.lastBoard.places[T.team.id]===T.place)};w(e.melody)||qf(e,E=>w(E)?null:{...E,lastBoard:{game:v,places:A}},3,E=>E.game_id===v&&E.phase==="scoreboard"&&E.round_number===e.round_number).catch(console.error)},[e,n,l]);const[u,h]=D.useState(0);D.useEffect(()=>{if(h(0),!l.length)return;let v=0;const A=setInterval(()=>{h(++v),v>=l.length&&clearInterval(A)},2200);return()=>clearInterval(A)},[l.length]);const f=D.useRef(null),d=rn([l.length,c.length],{shrinkBefore:f}),m=n.theme==="classic"||n.theme==="potter",g=Tt(n.theme),b=D.useMemo(()=>m||g?dm(t,i,e.round_number,s):[],[m,g,t,i,e.round_number,s]),x=D.useRef(new Map),p=D.useRef(!1),_=D.useRef(null);if(D.useLayoutEffect(()=>()=>{var v;(v=_.current)==null||v.call(_),p.current=!1},[m]),D.useLayoutEffect(()=>{if(!m||!l.length||u<l.length||p.current||(p.current=!0,!(typeof document<"u"&&document.documentElement.classList.contains("fx-force-motion"))&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const A=new Map(b.map((I,L)=>[I,L])),w=[];if(l.forEach(({team:I},L)=>{const U=x.current.get(I.id);if(!U)return;const O=(A.get(I.id)??L)-L;if(O===0)return;const q=U.getBoundingClientRect().height;U.style.transition="none",U.style.transform=`translateY(${O*q}px)`,U.classList.add("sb-flip"),w.push(U)}),!w.length)return;w[0].offsetHeight;const E=()=>w.forEach(I=>{I.style.transition="",I.style.transform=""}),M=requestAnimationFrame(E),T=()=>{cancelAnimationFrame(M),E(),w.forEach(I=>I.classList.remove("sb-flip")),_.current=null},P=setTimeout(T,900);_.current=()=>{clearTimeout(P),T()}},[m,u,l,b]),n.theme==="theatre")return a.jsxs(a.Fragment,{children:[a.jsx(lc,{rows:l,scores:o,pack:n,round:e.round_number,revealed:u}),a.jsx(hi,{pack:n,gameState:e})]});if(g){const v=c.map(T=>T.i),A=Tm(v,e.round_number,l.map(T=>v.map(P=>(o.get(T.team.id)??[])[P]??0))),w=v.slice(0,A),E=v.some(T=>T<e.round_number),M={kind:"regular",title:"Табло",sub:`после раунда ${A} из ${c.length}`,flip:!1,cols:w.map(T=>Ft(n,T)),rows:dc(l,o,w,Wn,E?{order:b}:void 0)};return a.jsxs(a.Fragment,{children:[a.jsx(uc,{view:M,reveal:u,flipKey:E?String(e.round_number):null}),a.jsx(hi,{pack:n,gameState:e})]})}if(n.theme==="ny_book"){const v=!((S=n.rounds[e.round_number])!=null&&S.off_scoreboard);return a.jsx(Qb,{rows:l,revealed:u,total:A=>r.get(A.team.id)??0,delta:A=>v?(o.get(A.team.id)??[])[e.round_number]??0:null,actions:a.jsx(Cs,{pack:n,gameState:e})})}return a.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[a.jsx("div",{className:"mono-tag",children:"ПОЛОЖЕНИЕ КОМАНД"}),a.jsx("h2",{className:"sb-title",ref:f,children:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),a.jsx("div",{className:"sb-table-wrap",children:a.jsxs("table",{ref:d,className:`score-table${hc(l.length)}`,children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),c.map(({r:v},A)=>a.jsxs("th",{children:["Р",A+1]},v.id)),a.jsx("th",{children:"Σ"})]})}),a.jsx("tbody",{children:l.map(({team:v,place:A,shared:w,total:E},M)=>{const T=M>=l.length-u;return a.jsxs("tr",{ref:P=>{P?x.current.set(v.id,P):x.current.delete(v.id)},className:`sb-row${T?" is-in":" is-veiled"}${A===1?" leader":""}`,children:[a.jsxs("td",{children:[A<=3?a.jsx("span",{className:"sb-medal",children:a.jsx(Qa,{theme:n.theme,place:A})}):A,w&&a.jsx("span",{className:"sb-eq",children:"="})]}),a.jsx("td",{style:{color:v.color,fontFamily:"var(--font-display)"},children:a.jsx("span",{className:"sb-name",children:v.name})}),c.map(({r:P,i:I})=>{var L;return a.jsx("td",{children:((L=o.get(v.id))==null?void 0:L[I])??0},P.id)}),a.jsx("td",{className:"total",children:E})]},v.id)})})]})}),a.jsx(hi,{pack:n,gameState:e})]})}function $a({rules:n,delay:e,minScale:t=.5}){const i=rn([n.join("|")],{items:".rule-item",minScale:t});return a.jsxs("div",{className:"rules-frame","data-count":n.length,children:[a.jsx("div",{className:"rules-frame-label",children:"ПРАВИЛА"}),a.jsx("div",{className:"rules-fit",children:a.jsx("div",{className:"rules-body",ref:i,children:n.map((s,r)=>a.jsxs("div",{className:"rule-item",style:{animationDelay:`${e(r)}s`},children:[a.jsx("span",{className:"idx",children:String(r+1).padStart(2,"0")}),s]},r))})})]})}function Lh(n,e){const t=Yf(500),[i]=D.useState(t),s=n?Date.parse(n):NaN,r=Number.isFinite(s)?s:i;return af(r+e*1e3-t)}function tw({pack:n,round:e,gameState:t}){const i=sf(e),s=Lh(t.timer_started_at,i);return n.theme==="theatre"?a.jsxs(a.Fragment,{children:[a.jsx(_u,{seconds:s,total:i}),a.jsx(hi,{pack:n,gameState:t})]}):Tt(n.theme)?a.jsxs(a.Fragment,{children:[a.jsx(Bi,{view:{state:"break",clock:Tr(s),sub:"Антракт · скоро продолжим"},step:"break"}),a.jsx(hi,{pack:n,gameState:t})]}):a.jsxs("div",{className:"host-screen grid-bg break-screen",children:[n.theme!=="potter"&&a.jsx("div",{className:"mono-tag accent",children:"АНТРАКТ"}),a.jsx(Tn,{theme:n.theme,lines:["ПЕРЕРЫВ"]}),a.jsx(Ar,{theme:n.theme}),n.theme==="potter"&&a.jsx(su,{left:s,seconds:i,low:s<=30}),a.jsx("div",{className:"break-timer",children:Tr(s)}),a.jsx(hi,{pack:n,gameState:t})]})}function nw({pack:n,gameState:e}){const t=rf,i=Lh(e.timer_started_at,t);wu(n);const s=Dn(Tt(n.theme)?e.game_id:null),r=a.jsx(St,{children:a.jsx("button",{onClick:()=>void Kf(e.pack_id,!0,Et(e)).catch(nt),children:"К итогам →"})});return n.theme==="theatre"?a.jsxs(a.Fragment,{children:[a.jsx(_u,{counting:!0,seconds:i,total:t}),r]}):Tt(n.theme)?a.jsxs(a.Fragment,{children:[a.jsx(Bi,{view:{state:"antic",hues:s.map(o=>Cn(o.color)),title:"Подводим итоги",sub:"Скоро объявим победителей",clock:Tr(i)},step:`antic-${s.length>0}`}),r]}):a.jsxs("div",{className:"host-screen grid-bg break-screen counting-screen",children:[a.jsx("div",{className:"mono-tag accent",children:"ПОДВОДИМ ИТОГИ"}),a.jsx(Tn,{theme:n.theme,lines:["СЧИТАЕМ","БАЛЛЫ"]}),a.jsx(Ar,{theme:n.theme}),n.theme==="potter"&&a.jsx(su,{left:i,seconds:t,low:i<=30}),a.jsx("div",{className:"break-timer",children:Tr(i)}),a.jsx("div",{className:"counting-sub",children:"Скоро объявим победителей"}),r]})}function Xa({path:n}){const[e]=D.useState(()=>Vi(n)),t=D.useRef(null);return D.useEffect(()=>{const i=t.current;return i?nc(i,"правила раунда"):void 0},[]),a.jsx("audio",{ref:t,autoPlay:!0,src:e})}const Ld=/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i;function ur(n,e=0){const t=[];return e===0&&n.rules_audio&&t.push(n.rules_audio),n.mechanic==="melody_duel"||n.mechanic==="maze"||n.mechanic==="spy"||n.questions.filter(i=>!i.hidden).forEach((i,s)=>{if(s<e)return;const r=i.media;if(r){r.voice&&t.push(r.voice);for(const o of r.question??[])Ld.test(o)&&t.push(o);for(const o of r.answer??[])Ld.test(o)&&t.push(o)}}),t}function iw(n,e,t){const i=n.rounds,s=Math.min(Math.max(e,0),Math.max(i.length-1,0)),r=[];i[s]&&r.push(...ur(i[s],t));for(let o=s+1;o<i.length;o++)r.push(...ur(i[o]));for(let o=0;o<s;o++)r.push(...ur(i[o]));return i[s]&&t>0&&r.push(...ur(i[s],0)),[...new Set(r)]}const sw=2e3,rw=1500;function aw(){const n=gs.status(),e=Ka.get(),t={state:cf(n.done,n.failed,n.total),done:n.done,failed:n.failed,total:n.total};return e.count>0&&(t.stalls=e.count,t.maxStallSec=Math.round(e.maxMs/100)/10),t}function ow(n,e){var x,p,_,S,v;const t=(e==null?void 0:e.pack_id)??null,i=(e==null?void 0:e.round_number)??0,s=(e==null?void 0:e.question_index)??0,r=D.useMemo(()=>n&&t?iw(n,i,s):[],[n,t,i,s]);D.useEffect(()=>{gs.setList(r)},[r]),D.useEffect(()=>{const A=()=>{document.hidden||gs.kick()};return document.addEventListener("visibilitychange",A),()=>document.removeEventListener("visibilitychange",A)},[]);const o=D.useRef(Math.random().toString(36).slice(2,8)),c=D.useRef(e);c.current=e;const l=D.useRef(0),u=D.useRef(null),h=D.useRef(null),f=D.useRef(!1);D.useEffect(()=>{const A=()=>{var U;h.current=null;const T=c.current;if(!T||f.current)return;const P=aw(),I=Ds(P),L=(U=T.melody)==null?void 0:U.voice;(P.total===0?!L:(L==null?void 0:L.by)===o.current&&Ds(L)===I)||(f.current=!0,l.current=Date.now(),hu(T,k=>{const O=k.voice;if(!of(O,o.current,bt()))return null;if(P.total===0){if(!O)return null;const q={...k};return delete q.voice,q}return O&&O.by===o.current&&Ds(O)===I?null:{...k,voice:{...P,retry:O==null?void 0:O.retry,by:o.current,at:Hh()}}}).catch(()=>{}).finally(()=>{f.current=!1}))},w=()=>{if(h.current!=null)return;const T=Math.max(rw,l.current+sw-Date.now());h.current=window.setTimeout(A,T)};u.current=w;const E=gs.subscribe(w),M=Ka.subscribe(w);return w(),()=>{E(),M(),u.current=null,h.current!=null&&(clearTimeout(h.current),h.current=null)}},[]);const d=`${((p=(x=e==null?void 0:e.melody)==null?void 0:x.voice)==null?void 0:p.by)??""}|${Ds((_=e==null?void 0:e.melody)==null?void 0:_.voice)}`;D.useEffect(()=>{var A;(A=u.current)==null||A.call(u)},[d]);const m=e==null?void 0:e.game_id;D.useEffect(()=>{Ka.reset()},[m]);const g=(v=(S=e==null?void 0:e.melody)==null?void 0:S.voice)==null?void 0:v.retry,b=D.useRef(g);D.useEffect(()=>{g!==b.current&&(b.current=g,g!=null&&gs.retryFailed())},[g])}const ms=[{text:"ВЫ ГОТОВЫ?",sub:"канал синхронизирован",crack:0,light:2875596},{text:"УСАЖИВАЙТЕСЬ ПОУДОБНЕЕ",sub:"протокол начат",crack:1,light:15357964},{text:"ВЫБИРАЙТЕ КАПИТАНОВ",sub:"формирование команд",crack:2,light:2875596},{text:"ПОЧТИ ЗАГРУЗИЛИ ВОПРОСЫ...",sub:"база вопросов синхронизируется",crack:3,light:15357964},{text:"ВСЕ НА МЕСТЕ",sub:"все каналы подтверждены",crack:3,light:10116351},{text:"ПОГНАЛИ!",sub:"раунд 01 // на связи",crack:4,light:15357964,final:!0}],Ih=620,cw=560,lw=300,Id=2800,hr=850,Dd=["#2be0cc","#ea580c","#9a5cff","#ff3d7f","#4d9fff","#c6ff3d"],Fd=210,qa=300,Ud=.42,Od=740,fr=n=>-(n+1)*Ih,dw=n=>n===1?1:1-Math.pow(2,-10*n),ii=n=>new Promise(e=>setTimeout(e,n)),Bd=["SYNC","AUTH","NODE","PING","LOAD","SCAN","LINK","BUFF","CORE","GRID"];function kd(n){return Array.from({length:n},(e,t)=>`0x${Math.floor(Math.random()*65535).toString(16).toUpperCase().padStart(4,"0")} ${Bd[t%Bd.length]}`)}function uw({onDone:n,theatre:e=!1}){const t=D.useRef(null),i=D.useRef(null),s=D.useRef(null),r=D.useRef(null),o=D.useRef(null),c=D.useRef(null),l=D.useRef(null),u=D.useRef(null),h=D.useRef(null),f=D.useRef(null),d=D.useRef(n);d.current=n,Yd();const m=D.useMemo(()=>kd(16),[]),g=D.useMemo(()=>kd(16),[]);return D.useEffect(()=>{let b=!1,x=!1;const p=()=>{x||(x=!0,d.current())};let _=null;function S(){if(!_)try{const N=window.AudioContext??window.webkitAudioContext;_=new N}catch{}return _}function v(){const N=S();if(!N)return;N.state==="suspended"&&N.resume();const ce=N.currentTime,re=N.createOscillator();re.type="sine",re.frequency.setValueAtTime(130,ce),re.frequency.exponentialRampToValueAtTime(42,ce+.16);const R=N.createGain();R.gain.setValueAtTime(1,ce),R.gain.exponentialRampToValueAtTime(.001,ce+.38),re.connect(R).connect(N.destination),re.start(ce),re.stop(ce+.42);const y=Math.floor(N.sampleRate*.14),F=N.createBuffer(1,y,N.sampleRate),j=F.getChannelData(0);for(let z=0;z<y;z++)j[z]=(Math.random()*2-1)*Math.pow(1-z/y,2.2);const G=N.createBufferSource();G.buffer=F;const Q=N.createBiquadFilter();Q.type="lowpass",Q.frequency.value=850;const $=N.createGain();$.gain.setValueAtTime(.55,ce),$.gain.exponentialRampToValueAtTime(.001,ce+.13),G.connect(Q).connect($).connect(N.destination),G.start(ce)}function A(){const N=s.current;N&&(N.currentTime=0,N.play().catch(()=>{}))}const w=i.current,E=(w==null?void 0:w.getContext("2d"))??null;let M=[],T=0;function P(){w&&(w.width=window.innerWidth,w.height=window.innerHeight)}P();function I(N,ce){M=[];let re=0;const R=6;function y(j,G,Q,$,z,V){const se=3+Math.floor(Math.random()*3),de=[[j,G]];let ae=Q,oe=j,me=G;for(let be=0;be<se;be++){ae+=(Math.random()-.5)*.6;const Le=$/se;if(oe+=Math.cos(ae)*Le,me+=Math.sin(ae)*Le,de.push([oe,me]),z>0&&Math.random()<.5){const H=ae+(Math.random()<.5?1:-1)*(.5+Math.random()*.9);y(oe,me,H,$*(.35+Math.random()*.3),z-1,V*.78)}}M.push({pts:de,color:Dd[re++%Dd.length],width:V})}const F=[ce*(.06+Math.random()*.1),ce*(.84+Math.random()*.1)];for(let j=0;j<R;j++){const G=N*(.15+Math.random()*.7),Q=j<F.length?F[j]:ce*(.1+Math.random()*.8),$=9+Math.floor(Math.random()*6);for(let z=0;z<$;z++){const V=z/$*Math.PI*2+(Math.random()-.5)*.4,se=Math.max(N,ce)*(.18+Math.random()*.38);y(G,Q,V,se,2,.9)}}}function L(N){if(!E||N<=0)return;const ce=Math.min(1,N/2.4),re=Math.round(M.length*ce);for(let R=0;R<re;R++){const y=M[R];E.lineWidth=y.width*(.9+N*.1),E.strokeStyle=y.color,E.globalAlpha=.75+N*.1,E.shadowColor=y.color,E.shadowBlur=5+N*2.2,E.beginPath(),y.pts.forEach(([F,j],G)=>G===0?E.moveTo(F,j):E.lineTo(F,j)),E.stroke()}E.globalAlpha=1,E.shadowBlur=0}function U(N,ce,re){E&&(E.clearRect(0,0,ce,re),L(N))}function k(){const N=h.current;N&&(N.classList.remove("intro-hit"),N.offsetWidth,N.classList.add("intro-hit"))}function O(){var ce,re,R,y;const N=(ce=o.current)==null?void 0:ce.firstElementChild;N&&(N.classList.remove("intro-rgbslam"),N.offsetWidth,N.classList.add("intro-rgbslam")),(re=o.current)==null||re.classList.remove("intro-jitter"),(R=o.current)==null||R.offsetWidth,(y=o.current)==null||y.classList.add("intro-jitter"),k(),Ve()}async function q(){for(let N=5;N>=1&&!b;N--){const ce=o.current;if(!ce)return;ce.innerHTML="";const re=document.createElement("div");re.className="intro-glyph",re.setAttribute("data-t",String(N)),re.textContent=String(N),ce.appendChild(re),O(),v(),await re.animate([{transform:"scale(.4)",opacity:0,filter:"blur(14px)"},{transform:"scale(1.22)",opacity:1,filter:"blur(0px)",offset:.55},{transform:"scale(1)",opacity:1,filter:"blur(0px)"}],{duration:hr*.7,easing:"cubic-bezier(.2,1.4,.4,1)"}).finished,await ii(hr*.3)}}let W=null,ne=null,Z=null,he=0,pe=!1,ge=-1;const ye=document.createElement("canvas").getContext("2d");ye.font=`700 ${Fd}px "Rajdhani", sans-serif`;const Be=[],Y=[];function B(N,ce){const re=Math.ceil(ye.measureText(N).width),R=Math.max(200,re+120),y=document.createElement("canvas");y.width=R,y.height=qa;const F=y.getContext("2d");F.font=`700 ${Fd}px "Rajdhani", sans-serif`,F.textAlign="center",F.textBaseline="middle",F.shadowColor=ce,F.shadowBlur=56,F.fillStyle="#d24e01",F.fillText(N,R/2,qa/2);const j=new Ku(y);j.anisotropy=4;let G=R*Ud,Q=qa*Ud;if(G>Od){const $=Od/G;G*=$,Q*=$}return{tex:j,worldW:G,worldH:Q}}function K(N,ce,re){const{tex:R,worldW:y,worldH:F}=B(N,re),j=new es(y,F),G=new Xn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Q=new ht(j,G);Q.position.set(0,10,ce),Q.visible=!1,ne.add(Q);const $=new ht(j,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:2875596,opacity:0})),z=new ht(j,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:10116351,opacity:0}));return $.position.copy(Q.position),z.position.copy(Q.position),$.visible=!1,z.visible=!1,ne.add($),ne.add(z),Y.push(j,G,R,$.material,z.material),{mesh:Q,ghostCy:$,ghostMg:z}}const ue={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0};let Ae,ve;function Fe(){const N=t.current;if(!N)return;W=new uh({canvas:N,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),W.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ne=new Wu,ne.fog=new kr(263946,.0011),Z=new Ht(62,window.innerWidth/window.innerHeight,1,6e3),Z.position.set(0,0,40),ne.add(new nh(928300,1.1));const ce=Ih*ms.length+500,re=900,R=new Bt,y=new Float32Array(re*3),F=new Float32Array(re*3),j=[2875596,15357964,15357964,10116351];for(let z=0;z<re;z++){const V=60+Math.random()*260,se=Math.random()*Math.PI*2;y[z*3]=Math.cos(se)*V,y[z*3+1]=Math.sin(se)*V,y[z*3+2]=-Math.random()*ce;const de=new Xe(j[z%j.length]);F[z*3]=de.r,F[z*3+1]=de.g,F[z*3+2]=de.b}R.setAttribute("position",new zt(y,3)),R.setAttribute("color",new zt(F,3));const G=new zr({size:3.4,vertexColors:!0,transparent:!0,opacity:.85});ne.add(new Sc(R,G)),Y.push(R,G),ms.forEach((z,V)=>{const se=fr(V),de="#"+z.light.toString(16).padStart(6,"0");Be.push(K(z.text,se,de));const ae=new pi(z.light,2.4,900,2);ae.position.set(0,40,se+60),ne.add(ae)}),Ae=new pi(15357964,4,550,2),ve=new pi(10116351,2.6,550,2),ne.add(Ae),ne.add(ve),pe=!0,je();const Q=Math.random()*1e3;ue.camZ=0;function $(z){if(!W||!ne||!Z)return;{const ae=Math.sin(z*.0016+Q)*1.1+Math.sin(z*.0043)*.5,oe=Math.cos(z*.002+Q)*.9+Math.cos(z*.0038)*.45;Z.position.x=ae+ue.camX,Z.position.y=oe+6}Z.position.z=ue.camZ+ue.warpKick;const V=ue.yawKick,se=Z.position.x+Math.sin(V)*640;Z.lookAt(se,Z.position.y-4,ue.focusZ),Z.rotateZ(-V*.5);const de=62+ue.fovKick*14;Z.fov!==de&&(Z.fov=de,Z.updateProjectionMatrix()),Ae.position.set(Math.sin(z*6e-4)*80,30,ue.camZ-120),ve.position.set(Math.cos(z*7e-4)*80,-10,ue.camZ-200),Be.forEach(ae=>{ae.mesh.visible&&ae.mesh.quaternion.copy(Z.quaternion),ae.ghostCy.visible&&ae.ghostCy.quaternion.copy(Z.quaternion),ae.ghostMg.visible&&ae.ghostMg.quaternion.copy(Z.quaternion)}),W.render(ne,Z),he=requestAnimationFrame($)}he=requestAnimationFrame($)}function je(){!pe||!W||!Z||(W.setSize(window.innerWidth,window.innerHeight),Z.aspect=window.innerWidth/window.innerHeight,Z.updateProjectionMatrix())}function Ze(){je(),P(),I(window.innerWidth,window.innerHeight),U(T,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Ze,{passive:!0});function $e(N,ce=650){const re=ge;ge=N;const R=Be[N];if(!R)return;R.mesh.visible=!0,R.mesh.material.opacity=0;const y=re>=0?Be[re]:null,F=performance.now();function j(){const G=Math.min(1,(performance.now()-F)/ce);R.mesh.material.opacity=G,y&&(y.mesh.material.opacity=1-G),G<1?requestAnimationFrame(j):y&&(y.mesh.visible=!1)}j()}function Ve(){if(ge<0)return;const N=Be[ge];if(!N)return;const ce=16+Math.random()*14;N.ghostCy.visible=!0,N.ghostCy.material.opacity=.6,N.ghostCy.position.x=-ce,N.ghostMg.visible=!0,N.ghostMg.material.opacity=.6,N.ghostMg.position.x=ce,setTimeout(()=>{N.ghostCy.material.opacity=0,N.ghostCy.visible=!1,N.ghostCy.position.x=0,N.ghostMg.material.opacity=0,N.ghostMg.visible=!1,N.ghostMg.position.x=0},140+Math.random()*100)}async function ut(N,ce,re,R,y){const F=ue.camZ,j=ue.camX,G=performance.now();return ue.warpKick=(Math.random()-.5)*34,ue.yawKick=y*R,ue.fovKick=1,new Promise(Q=>{function $(z){const V=Math.min(1,(z-G)/re),se=dw(V);ue.camZ=F+(N-F)*se,ue.camX=j+(ce-j)*se,ue.warpKick*=.92,ue.yawKick*=.975,ue.fovKick*=.965,V<1?requestAnimationFrame($):Q()}requestAnimationFrame($)})}function ft(N=1,ce=420){if(!pe||!E||!t.current)return;const re=window.innerWidth,R=window.innerHeight,y=performance.now()+ce;function F(){if(performance.now()>y){U(T,re,R);return}E.clearRect(0,0,re,R),L(T);const G=5+Math.floor(Math.random()*8*N);for(let $=0;$<G;$++){const z=Math.random()*R,V=4+Math.random()*52*N,se=(Math.random()-.5)*130*N;try{E.drawImage(t.current,0,z,re,V,se,z,re,V)}catch{}}const Q=Math.round(6*N);E.globalCompositeOperation="screen";for(let $=0;$<Q;$++){const z=Math.random()*R;E.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],E.globalAlpha=.35+Math.random()*.35,E.lineWidth=.6+Math.random()*1.6,E.beginPath(),E.moveTo(0,z),E.lineTo(re,z),E.stroke()}if(E.globalCompositeOperation="source-over",E.globalAlpha=1,Math.random()<N*.12){E.globalAlpha=.5;for(let $=0;$<220;$++)E.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",E.fillRect(Math.random()*re,Math.random()*R,2,2);E.globalAlpha=1}requestAnimationFrame(F)}F()}function xt(N=1,ce=340){if(!pe||!E)return;const re=window.innerWidth,R=window.innerHeight,y=re/2,F=R/2,j=12+Math.floor(10*N),G=Array.from({length:j},()=>Math.random()*Math.PI*2),Q=performance.now();function $(){const V=(performance.now()-Q)/ce;if(V>=1){U(T,re,R);return}E.save(),E.globalCompositeOperation="screen",G.forEach(se=>{const de=30+V*300,ae=de+90+Math.random()*150,oe=y+Math.cos(se)*de,me=F+Math.sin(se)*de,be=y+Math.cos(se)*ae,Le=F+Math.sin(se)*ae;E.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",E.globalAlpha=(1-V)*(.28+Math.random()*.32)*N,E.lineWidth=1.2+Math.random()*1.8,E.beginPath(),E.moveTo(oe,me),E.lineTo(be,Le),E.stroke()}),E.restore(),requestAnimationFrame($)}$()}async function vt(N=900){const ce=window.innerWidth,re=window.innerHeight;if(!E)return;const R=performance.now(),y=M.map(()=>Math.random()*.25);await new Promise(F=>{function j(){const G=Math.min(1,(performance.now()-R)/N);E.clearRect(0,0,ce,re),M.forEach((Q,$)=>{const z=Math.min(1,Math.max(0,(G-y[$])/(1-y[$])));if(z<=0)return;const V=Q.pts,se=V.length-1,de=z*se;E.lineWidth=Q.width*(1+G*.4),E.strokeStyle=Q.color,E.globalAlpha=.65+G*.3,E.shadowColor=Q.color,E.shadowBlur=3+G*5,E.beginPath(),E.moveTo(V[0][0],V[0][1]);for(let me=0;me<Math.floor(de);me++)E.lineTo(V[me+1][0],V[me+1][1]);const ae=Math.floor(de),oe=de-ae;if(ae<se&&oe>0){const[me,be]=V[ae],[Le,H]=V[ae+1];E.lineTo(me+(Le-me)*oe,be+(H-be)*oe)}E.stroke()}),E.globalAlpha=1,E.shadowBlur=0,G<1?requestAnimationFrame(j):F()}j()})}async function ct(){var z;k(),(z=o.current)==null||z.classList.add("intro-jitter");const N=f.current;if(!N)return;N.innerHTML="";const ce=window.innerWidth,re=window.innerHeight,R=11,y=8,F=ce/R,j=re/y,G=ce/2,Q=re/2,$=[];for(let V=0;V<y;V++)for(let se=0;se<R;se++){const de=se*F,ae=V*j,oe=()=>(Math.random()-.5)*16,me=document.createElement("div");me.className="intro-shard",me.style.left=de+"px",me.style.top=ae+"px",me.style.width=F+2+"px",me.style.height=j+2+"px",me.style.clipPath=`polygon(${oe()}px ${oe()}px, ${F+oe()}px ${oe()}px, ${F+oe()}px ${j+oe()}px, ${oe()}px ${j+oe()}px)`,N.appendChild(me);const be=de+F/2-G,Le=ae+j/2-Q,H=Math.hypot(be,Le)||1;$.push({div:me,dx:be/H,dy:Le/H,delay:H/Math.max(ce,re)*220+Math.random()*80})}$.forEach(({div:V,dx:se,dy:de,delay:ae})=>{const oe=60+Math.random()*140,me=420+Math.random()*420,be=(Math.random()-.5)*420;V.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.95,offset:0},{transform:`translate(${se*oe}px, ${de*oe-20}px) rotate(${be*.3}deg) scale(.9)`,opacity:.9,offset:.22},{transform:`translate(${se*oe*1.4}px, ${de*oe+me}px) rotate(${be}deg) scale(.35)`,opacity:0,offset:1}],{duration:1300,delay:ae,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await ii(1600),N.innerHTML=""}async function xe(){var N;if(e){for(const ce of["3","2","1","Занавес!"]){if(b)return;o.current&&(o.current.textContent=ce),v(),await ii(hr)}if(await ii(hr),b)return;A();for(const ce of ms){if(b)return;o.current&&(o.current.textContent=ce.text),await ii(Id)}await ii(2650),b||p();return}if(I(window.innerWidth,window.innerHeight),Fe(),r.current&&(r.current.style.display="flex"),await q(),!b){r.current&&(r.current.style.display="none"),(N=l.current)==null||N.classList.add("intro-on"),A();for(let ce=0;ce<ms.length&&!b;ce++){const re=ms[ce];T=re.crack,u.current&&(u.current.innerHTML=re.final?re.sub:`${re.sub} · трещина канала <b>${re.crack}/4</b>`),$e(ce),ue.focusZ=fr(ce);const R=ce%2===0?1:-1,y=re.final?0:R*60,F=re.final?fr(ce)-lw:fr(ce)+cw;if(await ut(F,y,Id,.5+re.crack*.09,R),b)return;O(),ft(Math.min(1,.5+re.crack*.14),re.final?300:260),re.final||xt(.8+re.crack*.1,320),U(T,window.innerWidth,window.innerHeight)}b||(await vt(900),!b&&(await ii(150),await ct(),!b&&p()))}}return xe(),()=>{b=!0,window.removeEventListener("resize",Ze),cancelAnimationFrame(he),Y.forEach(N=>N.dispose()),W==null||W.dispose(),_==null||_.close().catch(()=>{})}},[e]),e?a.jsx(Jt,{title:"",label:"",className:"th-close",children:a.jsxs("div",{className:"th-prologue",children:[a.jsx(Ah,{}),a.jsx("img",{src:Jo("logo.webp"),alt:"Квиз Парти"}),a.jsx("div",{ref:o,"aria-live":"polite"}),a.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})}):a.jsx("div",{className:"host-screen grid-bg intro-screen",children:a.jsxs("div",{className:"intro-root",children:[a.jsx("canvas",{ref:t,className:"intro-gl"}),a.jsx("canvas",{ref:i,className:"intro-crack"}),a.jsx("div",{ref:f,className:"intro-shatter-layer"}),a.jsx("div",{className:"intro-vignette"}),a.jsx("div",{className:"intro-scanlines"}),a.jsx("div",{ref:h,className:"intro-noise"}),a.jsx("div",{className:"intro-bracket tl",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket tr",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket bl",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket br",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-ticker left",children:a.jsx("div",{className:"intro-ticker-col",children:[...m,...m].map((b,x)=>a.jsx("span",{className:x%6===0?"hi":void 0,children:b},x))})}),a.jsx("div",{className:"intro-ticker right",children:a.jsx("div",{className:"intro-ticker-col",children:[...g,...g].map((b,x)=>a.jsx("span",{className:x%5===0?"hi":void 0,children:b},x))})}),a.jsxs("div",{ref:r,className:"intro-stage",children:[a.jsx("div",{className:"intro-eyebrow",children:"protocol // boot sequence"}),a.jsx("div",{ref:o,className:"intro-frame"}),a.jsx("div",{ref:c,className:"intro-subline",children:"инициализация канала связи…"})]}),a.jsx("div",{ref:l,className:"intro-flight-label",children:a.jsx("div",{ref:u,className:"intro-subline"})}),a.jsx(tc,{}),a.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})})}function jd(n,e){const t=Math.max(1,Math.ceil(n/12)),i=Math.ceil(n/t),s=e%t*i;return{pages:t,start:s,end:Math.min(n,s+i)}}function hw({teams:n,paper:e}){const t=n.length,{pages:i}=jd(t,0),[s,r]=D.useState(i-1);D.useEffect(()=>{if(r(i-1),i===1)return;const l=setInterval(()=>{document.hidden||r(u=>(u+1)%i)},6500);return()=>clearInterval(l)},[t,i]);const{start:o,end:c}=jd(t,s);return a.jsxs("div",{className:t>6?"lobby-teams lobby-many":"lobby-teams",children:[t>0&&a.jsxs("div",{className:"mono-tag",children:["ПОДКЛЮЧИЛИСЬ (",t,")",i>1&&` · ${o+1}–${c}`]}),t===0&&!e&&a.jsx("span",{style:{opacity:.5},children:"ждём команды…"}),n.slice(o,c).map(l=>a.jsx("span",{className:"lobby-team team-chip-fx",style:{"--tc":l.color,opacity:Za(l)?1:.4},children:a.jsx(Zf,{team:l,markClass:"lobby-team-icon"})},l.id))]})}const fw=D.lazy(()=>Hd(()=>import("./MazeRound-DkL9M2Ol.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])).then(n=>({default:n.MazeBoard}))),pw=D.lazy(()=>Hd(()=>import("./DuelRound-ZUoVajei.js"),__vite__mapDeps([21,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,22,19])).then(n=>({default:n.DuelBoard})));function Ow(){var u,h,f,d;const{gameState:n,loading:e,roomId:t}=mm(),i=xm(n,"host"),s=sb(t,n);if(lf(n!=null&&n.paused_at?null:n),D.useEffect(()=>jp(),[]),!e&&!t)return a.jsx(gm,{route:"/"});if(n!=null&&n.paused_at)return a.jsx(df,{});const r=(i==null?void 0:i.theme)??"classic",o=n?n.phase==="finale"||n.phase==="recap"?`${n.phase}-${n.round_number}`:`${n.phase}-${n.round_number}-${n.question_index}`:"",c=(n==null?void 0:n.phase)==="question"?`Q-${((n.round_number+1)*97+n.question_index).toString(16).toUpperCase().padStart(3,"0")}`:null,l=du(r)&&(n==null?void 0:n.phase)==="question"&&i?im((u=i.rounds[n.round_number])==null?void 0:u.questions[n.question_index],(h=i.rounds[n.round_number])==null?void 0:h.mechanic):!1;return a.jsxs(sm,{theme:r,isProjector:!0,phase:n==null?void 0:n.phase,plain:l,paper:((f=i==null?void 0:i.settings)==null?void 0:f.play_mode)==="paper",turn:n?{game_id:n.game_id,phase:n.phase,round_number:n.round_number,question_index:n.question_index}:null,children:[r==="new_year"&&a.jsx(rm,{trigger:`${n==null?void 0:n.phase}-${n==null?void 0:n.round_number}-${n==null?void 0:n.question_index}`}),a.jsx(mw,{gameState:n,pack:i}),a.jsx(Xb,{theme:r,trigger:o,hud:c}),a.jsx(i0,{on:Tt(r),phase:n==null?void 0:n.phase}),i&&a.jsx("div",{className:`pack-badge${(n==null?void 0:n.phase)==="lobby"&&((d=i.settings)==null?void 0:d.play_mode)!=="paper"?" pack-badge-lobby":""}`,children:i.name}),a.jsx(uf,{corner:!0}),s]})}function zd({theme:n}){return n!=="classic"?null:a.jsxs("div",{className:"cyber-deco","aria-hidden":"true",children:[a.jsx("span",{className:"cd-line"}),a.jsx("span",{className:"cd-chip",children:"◆"}),a.jsx("span",{className:"cd-line"})]})}function mw({gameState:n,pack:e}){var v,A,w;const[t,i]=D.useState([]),[s,r]=D.useState("");D.useEffect(()=>{Jf().then(i).catch(()=>i([]))},[]);const o=Dn((n==null?void 0:n.game_id)??null),c=D.useMemo(()=>hf(o),[o]),l=D.useMemo(()=>{const E=`${location.origin}${location.pathname}#/player?room=${Qf()??""}`;return n!=null&&n.pack_id?`${E}&pack=${n.pack_id}`:E},[n==null?void 0:n.pack_id]),u=((n==null?void 0:n.random_groups)??[]).filter(E=>Array.isArray(E)&&E.length>0),h=u.map(E=>E.join(",")).join("|"),[f,d]=D.useState(!0);D.useEffect(()=>{d(!0)},[h]);const m=u.length>0&&f;Mw((v=e==null?void 0:e.rounds)==null?void 0:v[(n==null?void 0:n.round_number)??0],(n==null?void 0:n.question_index)??0),ow(e??null,n??null);const g=(n==null?void 0:n.round_number)??0;if(D.useEffect(()=>{e&&um("/quiz-party/",e.rounds.slice(g,g+2))},[e,g]),yw(e,g),!n)return a.jsx("div",{className:"host-screen grid-bg",children:"Загрузка…"});const b=((A=e==null?void 0:e.settings)==null?void 0:A.play_mode)==="paper",x=a.jsxs(St,{children:[a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Сбросить игру и выбрать другой пакет?")&&Kd(n.game_id).catch(()=>alert("Сброс не подтверждён. Проверьте состояние игры на пульте."))},children:"⟲ Сменить пакет"}),a.jsx("button",{onClick:()=>{var E,M;return void ap({intro:!!((E=e==null?void 0:e.settings)!=null&&E.show_intro),slide:rl((M=e==null?void 0:e.settings)==null?void 0:M.info_slides,0)??void 0},Et(n)).catch(nt)},children:"К первому раунду →"})]});if(n.phase==="lobby"&&n.pack_id&&e&&(e.theme==="theatre"||Tt(e.theme))){const E=e.theme==="theatre"?cb:Ib;return a.jsxs(a.Fragment,{children:[a.jsx(Ad,{pack:e}),a.jsx(E,{teams:c.map(M=>({id:M.id,name:M.name,color:M.color,alive:Za(M)})),playerUrl:l,paper:b,groups:u,groupsOpen:f,onGroupsOpen:()=>d(!0),onGroupsClose:()=>d(!1)}),x]})}if(n.phase==="lobby"||!n.pack_id||!e)return a.jsxs("div",{className:`host-screen grid-bg lobby-screen${b?" paper-lobby":""}`,children:[n.phase==="lobby"&&!!n.pack_id&&e&&a.jsx(Ad,{pack:e}),((e==null?void 0:e.theme)??"classic")==="classic"?a.jsxs("div",{className:"cyber-lobby-head",children:[a.jsx(Gd,{side:"left"}),a.jsxs("div",{className:"clh-title",children:[a.jsx(Tn,{theme:"classic",lines:["QUIZ","PARTY"]}),a.jsx(zd,{theme:"classic"})]}),a.jsx(Gd,{side:"right"})]}):a.jsxs(a.Fragment,{children:[a.jsx(Tn,{theme:(e==null?void 0:e.theme)??"classic",lines:["QUIZ PARTY"]}),a.jsx(Ar,{theme:(e==null?void 0:e.theme)??"classic"})]}),n.pack_id?a.jsxs(a.Fragment,{children:[m&&a.jsx(vw,{groups:u,book:(e==null?void 0:e.theme)==="ny_book",onClose:()=>d(!1)}),u.length>0&&!f&&a.jsx("button",{className:"ghost dark lobby-groups-btn",onClick:()=>d(!0),children:"СОСТАВЫ КОМАНД"}),du(e==null?void 0:e.theme)?a.jsx(Bb,{theme:e.theme,showQr:!b,lit:m,playerUrl:l,teams:c.map(E=>({id:E.id,name:E.name,icon:E.icon,color:E.color,alive:Za(E)}))}):a.jsxs(a.Fragment,{children:[a.jsx(hw,{teams:c,paper:b}),!b&&a.jsx(Ss,{className:`lobby-qr-corner${m?" lobby-qr-lit":""}`,value:l,title:"QR для подключения"}),!b&&m&&a.jsx("div",{className:"lobby-qr-hint",children:"СКАНИРУЙ, ЧТОБЫ ИГРАТЬ"})]}),x]}):a.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[a.jsxs("select",{value:s,onChange:E=>r(E.target.value),style:{fontSize:"1.2rem"},children:[a.jsx("option",{value:"",children:"— выбрать пакет —"}),t.map(E=>a.jsxs("option",{value:E.id,children:[E.name," (",E.status==="ready"?"готов":E.status==="played"?"сыгран":E.status,")"]},E.id))]}),a.jsx("button",{disabled:!s,style:{fontSize:"1.2rem"},onClick:()=>{const E=t.find(M=>M.id===s);E&&E.status==="draft"&&!confirm("Пакет — черновик (валидатор не пройден). Играть как есть?")||ep(s).catch(M=>alert(M.message))},children:"Начать игру"})]})]});if(n.phase==="intro")return a.jsx(uw,{theatre:e.theme==="theatre",onDone:()=>{var E;tp(0,rl((E=e==null?void 0:e.settings)==null?void 0:E.info_slides,0)??void 0)}});const p=e.rounds[n.round_number],_=p&&np(n,p);if(!_)return a.jsx("div",{className:"host-screen grid-bg",children:"Раунд не найден — проверь пакет"});const S=_.questions[n.question_index];if(n.phase==="round_intro"){const E=_.settings.grid,M=a.jsx(St,{children:_.mechanic==="anagram"?a.jsx(gw,{round:_,gameState:n}):a.jsx("button",{onClick:()=>void mi(0,Et(n)).catch(nt),children:_.mechanic==="jeopardy"?"Начать раунд →":_.mechanic==="race"?"К скачкам →":_.mechanic==="melody"?"К трекам →":_.mechanic==="four_pics"||_.mechanic==="sprint"?"Поехали →":"Первый вопрос →"})});return e.theme==="theatre"?a.jsxs(a.Fragment,{children:[_.rules_audio&&a.jsx(Xa,{path:_.rules_audio},_.rules_audio),a.jsx(W1,{round:_,num:Ft(e,n.round_number),meta:ns(_),grid:_.mechanic==="crossword"&&E?a.jsx(zp,{grid:E}):null},_.id),M]}):Tt(e.theme)?a.jsxs(a.Fragment,{children:[_.rules_audio&&a.jsx(Xa,{path:_.rules_audio},_.rules_audio),a.jsx(Qm,{kind:Pm(_.mechanic),intro:{num:Ft(e,n.round_number),titleLines:_.title_lines,meta:ns(_),rules:_.rules}}),M]}):a.jsxs("div",{className:"host-screen grid-bg round-intro",children:[_.rules_audio&&a.jsx(Xa,{path:_.rules_audio},_.rules_audio),e.theme==="potter"&&a.jsx("div",{className:"mg-veil","aria-hidden":!0}),_.mechanic==="crossword"&&E&&e.theme==="ny_book"?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),a.jsxs("div",{className:"bk-cw",children:[a.jsxs("div",{className:"bk-cw-left",children:[a.jsx(Pd,{lines:_.title_lines,size:"sm"}),a.jsx("div",{className:"meta-line",children:ns(_)}),a.jsx("div",{className:"bk-cw-grid",children:a.jsx(ol,{grid:E,cellSize:(()=>{const T=Math.min(innerWidth/1920,innerHeight/1080);return Math.max(10,Math.floor(Math.min(640*T/E.cols,350*T/E.rows,64*T)))})()})})]}),a.jsx("div",{className:"bk-cw-right",children:_.rules.length>0&&a.jsx($a,{rules:_.rules,minScale:.3,delay:T=>.5+T*.6})})]})]}):_.mechanic==="crossword"&&E?a.jsxs("div",{className:"cw-layout",children:[a.jsx(ol,{grid:E,cellSize:e.theme==="ny_book"?Math.max(24,Math.min(68,Math.floor(Math.min(innerWidth*.3/E.cols,innerHeight*.55/E.rows)))):Math.max(18,Math.min(44,Math.floor(Math.min(innerWidth*.48/E.cols,innerHeight*.8/E.rows))))}),a.jsxs("div",{className:"side",children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),a.jsx(Tn,{theme:e.theme,lines:_.title_lines}),a.jsx("div",{className:"meta-line",style:{alignSelf:"flex-start"},children:ns(_)}),e.theme==="ny_book"?_.rules.length>0&&a.jsx($a,{rules:_.rules,minScale:.3,delay:T=>.5+T*.6}):_.rules.map((T,P)=>a.jsxs("div",{className:"rule-item",style:{animationDelay:`${.5+P*.5}s`},children:[a.jsx("span",{className:"idx",children:String(P+1).padStart(2,"0")}),T]},P))]})]}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),a.jsxs("div",{className:"ri-main",children:[e.theme==="ny_book"?a.jsx(Pd,{lines:_.title_lines}):a.jsx(Tn,{theme:e.theme,lines:_.title_lines}),a.jsx(Ar,{theme:e.theme}),a.jsx(zd,{theme:e.theme}),a.jsx("div",{className:"meta-line",children:ns(_)})]}),_.rules.length>0&&a.jsx($a,{rules:_.rules,minScale:e.theme==="ny_book"?.3:.5,delay:T=>(e.theme==="classic"?1.3:e.theme==="potter"?1.7:.5)+T*.7})]}),M]})}if(n.phase==="question"&&_.mechanic==="sprint"){const E=a.jsx(St,{children:a.jsx("button",{className:"ghost dark",onClick:()=>void wr(0,!1,Et(n)).catch(nt),children:"К ответам →"})});return e.theme==="theatre"||Tt(e.theme)?a.jsxs(a.Fragment,{children:[a.jsx(tl,{pack:e,round:_,gameState:n,timerNode:null}),E]}):a.jsxs("div",{className:"host-screen grid-bg",children:[a.jsx(tl,{pack:e,round:_,gameState:n,timerNode:a.jsx(xs,{startedAt:n.timer_started_at,seconds:_.timer_seconds,theme:e.theme})}),E]})}if(n.phase==="question"&&_.mechanic==="blitz")return a.jsx(z1,{pack:e,round:_,gameState:n});if(n.phase==="question"&&_.mechanic==="race")return a.jsx(Gp,{pack:e,round:_,gameState:n},`${n.game_id}-${n.round_number}`);if(n.phase==="question"&&_.mechanic==="melody_duel")return a.jsx(D.Suspense,{fallback:a.jsx("div",{className:"host-screen grid-bg"}),children:a.jsx(pw,{pack:e,round:_,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&_.mechanic==="wager")return a.jsx(ip,{round:_,gs:n,teams:o});if(n.phase==="question"&&_.mechanic==="spy")return a.jsx(Hp,{round:_,gameState:n},n.game_id+_.id);if(n.phase==="question"&&_.mechanic==="maze")return a.jsx(D.Suspense,{fallback:a.jsx("div",{className:"host-screen grid-bg"}),children:a.jsx(fw,{pack:e,round:_,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&_.mechanic==="melody")return a.jsx(Vp,{pack:e,round:_,gameState:n});if(n.phase==="question"&&_.mechanic==="four_pics")return a.jsx(Wp,{pack:e,round:_,gameState:n,timerNode:(E,M,T)=>{var P,I;return a.jsx(xs,{startedAt:((I=(P=n.melody)==null?void 0:P.rv)==null?void 0:I.startedAt)??null,seconds:E,theme:e.theme,chime:T},M)}});if(n.phase==="question"&&_.mechanic==="jeopardy")return a.jsx($p,{pack:e,round:_,gameState:n});if(n.phase==="question"&&_.mechanic==="anagram"&&S){const E=n.question_index+1>=_.questions.length;return a.jsx(Xp,{pack:e,round:_,roundIdx:n.round_number,q:S,qIndex:n.question_index,qCount:_.questions.length,gameState:n,timerSlot:n.reveal&&!n.timer_started_at?null:a.jsx(xs,{startedAt:n.timer_started_at,seconds:_.timer_seconds,theme:e.theme},S.id),effectsSlot:a.jsxs(a.Fragment,{children:[!(n.reveal&&!n.timer_started_at)&&a.jsx(Sd,{revealed:n.reveal,questionIndex:n.question_index,startedAt:n.timer_started_at,seconds:_.timer_seconds,q:S,round:_,pack:e,timerRunning:!!n.timer_started_at,manual:b,gameId:n.game_id,roundNumber:n.round_number},JSON.stringify([n.game_id,n.round_number,S.id,b])),a.jsx(Rd,{state:n,seconds:_.timer_seconds,reveal:!0,advance:E?0:_.settings.autoAdvanceSec??0})]}),actionsSlot:a.jsx(xw,{pack:e,round:_,gameState:n})},S.id)}if(n.phase==="question"&&S){const E=!!n.timer_started_at&&(bt()-new Date(n.timer_started_at).getTime())/1e3>_.timer_seconds-10,M=((w=e.settings)!=null&&w.answers_reveal&&_.answers_reveal==="after_question",_.answers_reveal??"after_round"),T=_.mechanic!=="jeopardy"&&a.jsxs(a.Fragment,{children:[a.jsx(Sd,{revealed:n.reveal,questionIndex:n.question_index,startedAt:n.timer_started_at,seconds:_.timer_seconds,q:S,round:_,pack:e,timerRunning:!!n.timer_started_at,manual:b,gameId:n.game_id,roundNumber:n.round_number},JSON.stringify([n.game_id,n.round_number,S.id,b])),a.jsx(Rd,{state:n,seconds:_.timer_seconds,reveal:M==="after_question",advance:n.question_index+1>=_.questions.length?0:_.settings.autoAdvanceSec??0})]}),P=a.jsxs(St,{children:[a.jsx(_w,{gameState:n}),(M==="after_question"||_.mechanic==="jeopardy")&&!n.reveal&&a.jsx("button",{onClick:()=>void Hi(),children:"Показать ответ"}),n.question_index+1<_.questions.length?a.jsx("button",{onClick:()=>void mi(n.question_index+1,Et(n)).catch(nt),children:"Дальше →"}):M==="after_round"?a.jsx("button",{onClick:()=>void nu(Et(n)).catch(nt),children:"Время ответов →"}):a.jsx(Cs,{pack:e,gameState:n})]});return e.theme==="theatre"&&(S.answer.mode==="order"||S.answer.mode==="match"||_.mechanic==="crossword"&&Ki(_))?a.jsx(qp,{pack:e,round:_,q:S,qIndex:n.question_index,qCount:_.questions.length,gameState:n,effectsSlot:T,actionsSlot:P},S.id):_.mechanic==="crossword"&&Tt(e.theme)&&Ki(_)?a.jsx(Yy,{pack:e,round:_,q:S,qIndex:n.question_index,qCount:_.questions.length,gameState:n,effectsSlot:T,actionsSlot:P},S.id):a.jsx(tu,{pack:e,round:_,roundIdx:n.round_number,q:S,qIndex:n.question_index,qCount:_.questions.length,timeLow:E,reveal:n.reveal,timerRunning:!!n.timer_started_at,timerStartedAt:n.timer_started_at,timerSlot:_.mechanic!=="jeopardy"&&a.jsx(xs,{startedAt:n.timer_started_at,seconds:_.timer_seconds,theme:e.theme},S.id),effectsSlot:T,actionsSlot:P})}if(n.phase==="info"){const E=ff(e,n);if(E.slide)return a.jsx(lb,{pack:e,navigation:E})}return n.phase==="recap"?a.jsx(q1,{pack:e,round:_,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="answer_time"?a.jsx(Y1,{pack:e,round:_,gameState:n}):n.phase==="show_answers"&&S?a.jsx(j1,{pack:e,round:_,q:S,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="scoreboard"?a.jsx(ew,{pack:e,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="break"?a.jsx(tw,{pack:e,round:_,gameState:n}):n.phase==="counting"?a.jsx(nw,{pack:e,gameState:n}):n.phase==="finale"?a.jsx(jy,{pack:e,gameState:n},n.game_id):a.jsxs("div",{className:"host-screen grid-bg",children:[a.jsxs("div",{className:"mono-tag",children:["ФАЗА: ",n.phase]}),n.phase==="question"&&!S&&a.jsx("p",{style:{opacity:.7},children:"В этом раунде нет вопросов — добавь их в редакторе"}),a.jsx(St,{children:a.jsx("button",{onClick:()=>void ic("round_intro"),children:"← К титулу раунда"})})]})}function xw({pack:n,round:e,gameState:t}){var d,m;const i=Xd(),s=fu(t.game_id),r=ru(s,e.questions),o=Dn(t.game_id),c=Zi(t.game_id,t.round_number),l=cp(o,c,((d=e.questions[t.question_index])==null?void 0:d.id)??"",((m=n.settings)==null?void 0:m.play_mode)==="paper"),u=Jc({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:bt(),wasRun:r,allAnswered:l}),h=()=>{const g=lp(t.question_index),b=Et(t);(g.kind==="shown"?Ja(g.index,b):ic("round_intro",b)).catch(nt)},f=()=>{const g=Jc({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:bt(),wasRun:r,allAnswered:l});if(g.kind==="wait")return i.show(g.text);const b=Et(t);if(g.kind==="reveal")return void Hi(b).catch(nt);if(g.kind==="next")return void(g.shown?Ja(g.index,b):mi(g.index,b)).catch(nt)};return a.jsxs(St,{children:[a.jsx(qd,{text:i.text}),a.jsx("button",{className:"ghost",onClick:h,children:t.question_index>0?"← Назад":"← К титулу"}),!t.reveal&&a.jsx("button",{onClick:()=>void Hi(Et(t)).catch(nt),children:"Показать ответ"}),u.kind==="afterRound"?a.jsx(Cs,{pack:n,gameState:t}):a.jsx("button",{onClick:f,children:"Дальше →"})]})}function gw({round:n,gameState:e}){const t=fu(e.game_id),i=op(ru(t,n.questions));return a.jsx("button",{onClick:()=>void(i.shown?Ja(0,Et(e)):mi(0,Et(e))).catch(nt),children:"Первый вопрос →"})}function _w({gameState:n}){return n.question_index>0?a.jsx("button",{className:"ghost",onClick:()=>void mi(n.question_index-1,Et(n)).catch(nt),children:"← Назад"}):a.jsx("button",{className:"ghost",onClick:()=>void ic("round_intro",Et(n)).catch(nt),children:"← К титулу"})}function Gd({side:n}){const e=n==="left"?["SYS::READY","NET 100%","NODE 07","SYNC OK","BUF 4096","CH 02"]:["LINK UP","PING 12ms","QUEUE 0","AUTH OK","TEMP 41C","RUN"];return a.jsxs("div",{className:`cyber-panel cp-${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"cp-bar"}),a.jsx("div",{className:"cp-rows",children:e.map((t,i)=>a.jsx("span",{className:"cp-row",style:{animationDelay:`${i*.4}s`},children:t},t))}),a.jsx("div",{className:"cp-code",children:Array.from({length:14},(t,i)=>a.jsx("i",{style:{width:`${2+i*7%5}px`}},i))})]})}function vw({groups:n,onClose:e,book:t}){if(D.useEffect(()=>{const s=r=>{r.key==="Escape"&&e()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e]),t)return a.jsx(zb,{groups:n,onClose:e});const i=n.reduce((s,r)=>s+r.length,0);return a.jsx("div",{className:"groups-overlay",onClick:e,children:a.jsxs("div",{className:"groups-modal","data-count":n.length,onClick:s=>s.stopPropagation(),children:[a.jsxs("div",{className:"gm-head",children:[a.jsxs("span",{className:"mono-tag",children:["СОСТАВЫ КОМАНД · ",n.length," · ",i," чел."]}),a.jsx("button",{className:"gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),a.jsx("div",{className:"lg-list",children:n.map((s,r)=>a.jsxs("div",{className:"lg-team",children:[a.jsxs("div",{className:"lg-name",style:{color:Sr(r)},children:["Команда ",r+1]}),a.jsx("div",{className:"lg-players",children:s.join(" · ")})]},r))})]})})}function Mw(n,e){D.useEffect(()=>{if(!n)return;const i=n.questions.filter(c=>!c.hidden)[e+1];if(!i)return;const s=[...i.media.question??[],...i.media.answer??[],...i.media.voice?[i.media.voice]:[]],r=i.media.reverse?(i.media.question??[]).find(c=>/\.(mp3|wav|m4a|ogg)$/i.test(c)):void 0;r&&Rh(r,Vi(r));const o=[];for(const c of s){if(/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i.test(c))continue;const l=rt(c);if(/\.(mp3|wav|m4a|aac|ogg|opus|flac|mp4|webm)$/i.test(c)){const u=document.createElement(/\.(mp4|webm)$/i.test(c)?"video":"audio");u.preload="auto",u.src=l,o.push(u)}else{const u=new Image;u.src=l,o.push(u)}}return()=>{for(const c of o)try{c.src=""}catch{}}},[n,e])}function yw(n,e){D.useEffect(()=>{if(!n)return;const t=[n.rounds[e],n.rounds[e+1]].filter(s=>!!s);if(t.length===0)return;const i=[...hm({id:n.id,rounds:t})];return sp(i),()=>rp(i)},[n,e])}export{Ow as HostScreen,jf as stopAllMedia};
