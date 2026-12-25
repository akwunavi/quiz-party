const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MazeRound-NVyDp-aA.js","assets/index-DbCG2FZg.js","assets/vendor-BbIxR9j-.js","assets/index-Dd_4f8wx.css","assets/config-DE5NSYp_.js","assets/localPin-DkJiSnQz.js","assets/index-BjYsKuqh.js","assets/pollLoop-Dmavz0s_.js","assets/config-B8dgO0fL.css","assets/answerTimeout-XniPJiZV.js","assets/answerTimeout-CbPaeoeV.css","assets/JeopardyRound-DnOfYuuX.js","assets/jeopardyActions-B_XCC4EH.js","assets/MelStar-B7vZwhfD.js","assets/shell-DZuW4AoP.js","assets/shell-DbFvJ6M2.css","assets/JeopardyRound-DuvQz2zb.css","assets/snippetRecovery-DctWXLc3.js","assets/useMazeAutoJudge-DsvoT9wb.js","assets/duelView-8EcQnUrM.js","assets/mazeView-IUTOoDR2.js","assets/DuelRound-Cgzq86cC.js","assets/useEnsureDuelSeed-CRxOIjRI.js"])))=>i.map(i=>d[i]);
import{j as r,s as bt,i as zh,a as Gh,b as Hh,_ as Gd}from"./index-DbCG2FZg.js";import{u as rn,S as Jt,d as Ft,a as Jo,b as Qo,m as rt,T as Oi,H as St,c as Hd,q as nt,e as Vd,i as Tt,o as Vh,f as ec,g as Rn,h as Wd,A as tc,j as Dn,k as Zi,r as $d,l as Xd,Q as Yc,n as qd,p as ci,s as Wh,t as Et,v as Hi,w as Yd,x as ys,P as Kd,y as Zd,z as $h,B as Xh,C as qh,D as Yh,E as wr,F as Kh,G as Zh,I as $r,J as Jh,N as Kc,K as Qh,L as ef,M as Xr,O as Ds,R as tf,U as nf,V as qr,W as Yr,X as Zc,Y as sf,Z as rf,_ as ws,$ as af,a0 as of,a1 as Jd,a2 as Vi,a3 as nc,a4 as cf,a5 as lf,a6 as df,a7 as uf,a8 as xs,a9 as pi,aa as hf,ab as ff,ac as pf,ad as mf,ae as Jc,af as xf,ag as gf,ah as Sr,ai as _f,aj as vf,ak as Mf,al as Qd,am as yf,an as eu,ao as bf,ap as wf,aq as gs,ar as Ya,as as Sf,at as Ka,au as Ef,av as Tf,aw as Af,ax as Rf,ay as Cf,az as ns,aA as Nf,aB as ic,aC as Pf,aD as Lf,aE as If,aF as Df,aG as tu,aH as Za,aI as Ff,aJ as Qc,aK as Uf}from"./config-DE5NSYp_.js";import{m as Of,u as Rs,a as nu,S as gn,s as el,R as Bf,B as kf,b as jf,c as zf,i as Gf,t as Wi,d as sc,D as Hf,e as Wn,f as Vf,h as Cn,g as Or,r as iu,j as Wf,k as rc,l as Er,T as ac,n as $f,o as Xf,p as qf,G as Kr,q as Yf,v as Kf,w as Zf,x as Jf,F as Qf,A as ep,C as tp,y as np,z as ip,E as Cs,H as sp,I as rp,J as tl,K as hi,L as ap,P as op,M as cp,N as lp,O as dp,Q as up,U as hp,V as fp,W as pp,X as mp,Y as xp,Z as gp,_ as nl,$ as _p,a0 as vp,a1 as Mp,a2 as yp,a3 as bp,a4 as wp,a5 as Sp}from"./JeopardyRound-DnOfYuuX.js";import{r as F}from"./vendor-BbIxR9j-.js";import{g as tt,f as Ep,F as Tp}from"./shell-DZuW4AoP.js";import{f as su,F as ru,u as Ap}from"./fromQuestion-Cf1dXOR1.js";import{s as Zr,a as Rp,F as Cp,f as au,b as Np,c as Pp,d as Lp,e as ou,n as Ip,r as Dp,g as Ja,h as cu,i as Fp,j as Up,k as Op,l as Bp,m as Jr,o as kp,p as jp,q as zp,t as Gp,u as Hp,C as Vp,v as Wp,w as Fs,x as $p,y as Xp,z as qp,L as Yp,A as Kp,B as Zp}from"./voiceStatus-CXAqwU7V.js";import{b as Jp,B as Qp,R as em,r as tm,N as Us,a as il,c as sl,i as lu,d as nm,T as im,S as sm}from"./MelStar-B7vZwhfD.js";import{r as du}from"./index-BjYsKuqh.js";import{m as rm,b as rl,a as am,c as om,u as uu,s as al,d as cm,e as hu}from"./jeopardyActions-B_XCC4EH.js";import{u as lm,s as dm,a as um,b as hm,c as fm,R as pm}from"./useGameState-CgulbIUi.js";import{Q as Ss}from"./QrCode-BmXmNCdo.js";import{C as ol}from"./CrosswordView-CWpIOAyb.js";import"./localPin-DkJiSnQz.js";import"./pollLoop-Dmavz0s_.js";function oc(n,e,t=8e3,i=!1){const[s,a]=F.useState(0);return F.useEffect(()=>{if(i&&a(0),!e||n<=1)return;const o=window.setInterval(()=>a(c=>(c+1)%n),t);return()=>window.clearInterval(o)},[n,e,t,i]),s%Math.max(1,n)}function cl(n,e,t){const i=Math.max(1,Math.ceil(e/6)),s=Math.max(1,Math.ceil(n/12)),a=i*s,o=t%a,c=o%i,l=Math.floor(o/i);return{count:a,page:o,rowStart:Math.floor(l*n/s),rowEnd:Math.floor((l+1)*n/s),colStart:Math.floor(c*e/i),colEnd:Math.floor((c+1)*e/i)}}function fu(n,e,t){const{count:i}=cl(n,e,0),s=oc(i,t,8e3,!0);return cl(n,e,t?s:0)}const bs=n=>String(Math.round(n*100)/100).replace(".",",").replace("-","−"),pu=n=>n;function mu({page:n,count:e}){return e>1?r.jsxs("span",{className:"th-fin-page",children:[n+1," / ",e]}):null}function cc(){return r.jsx("section",{className:"th-fin-scene th-fin-empty",children:r.jsx("p",{className:"th-fin-notice",children:"Команды ещё не зарегистрированы"})})}function lc({pack:n,rows:e,scores:t,revealed:i,round:s}){const a=n.rounds.flatMap((y,E)=>!y.off_scoreboard&&(s===void 0||E<=s||e.some(({team:b})=>{var T;return(T=t.get(b.id))==null?void 0:T[E]}))?[E]:[]),c=e.some(({team:y})=>y.name.length>35)?8:12,d=e.some(({team:y})=>a.some(E=>{var b;return bs(((b=t.get(y.id))==null?void 0:b[E])??0).length>4}))?3:5,u=Math.max(1,Math.ceil(a.length/d)),f=Math.ceil(e.length/c)*u,h=i>=e.length,m=oc(f,h),g=Math.max(0,e.length-i),M=h||!e.length?m:Math.floor(Math.min(e.length-1,g)/c)*u,x=Math.floor(M/u)*c,p=e.slice(x,x+c),_=M%u*d,S=a.slice(_,_+d),w=p.map(({team:y,total:E,place:b})=>[y.name,E,b,...S.map(T=>{var I;return(I=t.get(y.id))==null?void 0:I[T]})].join("|")).join(`
`),A=rn([w,M],{minScale:.55});return r.jsx(Jt,{title:s===void 0?"Финал игры":"Промежуточные итоги",label:s===void 0?"Итоговая таблица":h?"Табло открыто":"Раскрытие табло",children:e.length?r.jsxs("section",{className:"th-fin-scene th-fin-board",children:[r.jsxs("table",{ref:A,className:"th-fin-table","aria-label":"Разбивка очков по раундам",style:pu({"--th-fin-rows":Math.max(p.length,5)}),children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{className:"th-fin-place",children:"Место"}),r.jsx("th",{className:"th-fin-name",children:"Команда"}),S.map(y=>r.jsxs("th",{title:n.rounds[y].title_lines.join(" "),children:["Р",Ft(n,y)]},y)),r.jsx("th",{className:"th-fin-total",children:"Итого"})]})}),r.jsx("tbody",{children:p.map(({team:y,total:E,place:b,shared:T},I)=>r.jsxs("tr",{"data-place":b,className:"th-fin-line","data-hidden":x+I<g,"aria-hidden":x+I<g,children:[r.jsxs("td",{className:"th-fin-place",children:[b,T&&"="]}),r.jsx("td",{className:"th-fin-name",children:y.name}),S.map(L=>{var C,D;return r.jsx("td",{children:n.rounds[L].mechanic==="wager"&&s!==void 0?"—":(n.rounds[L].mechanic==="wager"&&(((C=t.get(y.id))==null?void 0:C[L])??0)>0?"+":"")+bs(((D=t.get(y.id))==null?void 0:D[L])??0)},L)}),r.jsx("td",{className:"th-fin-total",children:bs(E)})]},y.id))})]}),r.jsx(mu,{page:M,count:f})]}):r.jsx(cc,{})})}const mm=Array.from({length:80},(n,e)=>{const t=e*Math.PI/40,i=e%2?60:62;return 80+i*Math.cos(t)+","+(80+i*Math.sin(t))}).join(" ");function xu({place:n}){return r.jsx("div",{className:"th-fin-medal","data-place":n,"aria-hidden":"true",children:r.jsxs("svg",{viewBox:"0 0 160 160",children:[r.jsx("path",{d:"M53 22 58 2 80 13 102 2 107 22 90 45H70Z",className:"th-fin-medal-ribbon"}),r.jsx("path",{d:"m64 110-22 46 21-4 9 7 11-27 12 27 9-7 21 4-23-46Z",className:"th-fin-medal-ribbon"}),r.jsx("polygon",{points:mm,className:"th-fin-medal-edge"}),r.jsx("circle",{cx:"80",cy:"80",r:"55",className:"th-fin-medal-face"}),r.jsx("circle",{cx:"80",cy:"80",r:"49",className:"th-fin-medal-line"}),r.jsx("circle",{cx:"80",cy:"80",r:"44",className:"th-fin-medal-bead"}),r.jsx("path",{d:"M61 114Q37 90 51 59M99 114Q123 90 109 59",className:"th-fin-medal-stem"}),r.jsx("path",{d:"M54 105q-18-2-14-12 9 1 17 10m-9-15q-13-7-10-15 9 4 12 13m0-14q-7-11-3-18 7 6 5 17m54 34q18-2 14-12-9 1-17 10m9-15q13-7 10-15-9 4-12 13m0-14q7-11 3-18-7 6-5 17",className:"th-fin-medal-leaves"}),r.jsx("text",{x:"80",y:"94",textAnchor:"middle",className:"th-fin-medal-rank",children:["","I","II","III"][n]})]})})}function xm(){return r.jsx("div",{className:"th-fin-confetti","aria-hidden":"true",children:Array.from({length:38},(n,e)=>r.jsx("i",{style:pu({"--th-fin-x":4+e*43%93+"%","--th-fin-y":12+e*19%66+"%","--th-fin-a":e*31%180+"deg","--th-fin-duration":1.3+e%7*.18+"s"})},e))})}function gm({rows:n,place:e,show:t}){const i=n.filter(l=>l.place===e),s=i.some(({team:l})=>l.name.length>35)?6:8,a=Math.ceil(i.length/s),o=oc(a,!0,t&&a?Math.floor(1e4/a):6e3),c=i.slice(o*s,(o+1)*s);return i.length?r.jsxs("section",{className:"th-fin-scene th-fin-award th-fin-scenery",children:[e===1&&r.jsx(xm,{}),r.jsxs("div",{className:"th-fin-award-focus",children:[r.jsx(xu,{place:e}),r.jsx("div",{className:"th-fin-award-names","data-many":c.length>=2,children:c.map(({team:l})=>r.jsx("strong",{className:"th-fin-award-name",children:l.name},l.id))}),t&&r.jsxs("div",{className:"th-fin-award-score",children:[bs(i[0].total)," очков"]})]}),r.jsx(mu,{page:o,count:a})]}):r.jsx(cc,{})}function _m({pack:n,winners:e,step:t}){const{round:i,idx:s,team:a,score:o}=e[t],c=i.title_lines.join(" "),l=rn([c,a==null?void 0:a.name],{items:"h3,strong"});return r.jsxs("section",{className:"th-fin-scene th-fin-retro th-fin-scenery",children:[r.jsx("div",{className:"th-fin-wrap",children:r.jsxs("article",{ref:l,className:"th-fin-retro-card",children:[r.jsxs("span",{className:"th-fin-retro-marker",children:["Раунд ",Ft(n,s)]}),r.jsx("h3",{children:c}),r.jsxs("span",{className:"th-fin-retro-score",children:["Лучший результат · ",a?bs(o):"—"]}),r.jsx("strong",{className:"th-fin-award-name",children:(a==null?void 0:a.name)??"—"})]})}),r.jsx("div",{className:"th-fin-retro-progress",children:e.map((d,u)=>r.jsx("i",{"data-progress":u<t?"done":u===t?"active":"next"},d.idx))})]})}function vm({bar:n,step:e,winners:t,places:i,...s}){const a=n?i[e]:e===t.length?1:void 0;return a?r.jsx(Jt,{title:"Финал игры",label:n?["","Первое место","Второе место","Третье место"][a]:"Победители",children:r.jsx(gm,{rows:s.rows,place:a,show:!n},a)}):!n&&t[e]?r.jsx(Jt,{title:"Финал игры",label:"Вспоминаем игру",children:s.rows.length?r.jsx(_m,{pack:s.pack,winners:t,step:e}):r.jsx(cc,{})}):r.jsx(lc,{...s})}function Mm({onDone:n}){const e=F.useRef(n);return F.useEffect(()=>{e.current=n},[n]),F.useEffect(()=>{const t=window.setTimeout(()=>e.current(),5600);return()=>window.clearTimeout(t)},[]),r.jsx(Jt,{title:"Финал игры",label:"Вступление",children:r.jsxs("section",{className:"th-fin-scene th-fin-overture th-fin-scenery",children:[r.jsx(xu,{place:1}),r.jsx("p",{className:"th-fin-notice",children:"Подводим итоги"})]})})}function gu({seconds:n,total:e,counting:t=!1}){return r.jsx(Jt,{title:t?"Подсчёт":"Антракт",label:t?"Подсчёт очков":n?"Перерыв":"Звонок",seconds:n,total:e,children:r.jsxs("section",{className:"th-fin-scene th-fin-letter",children:[r.jsx("span",{className:"th-fin-hanger",children:r.jsx("img",{src:Jo("moon.webp"),alt:""})}),r.jsxs("div",{children:[r.jsx("strong",{children:t?"Считаем баллы":n?"Антракт":"Третий звонок"}),r.jsx("p",{children:t?"Жюри подводит итоги":"Возвращаемся в зал"})]})]})})}function _u({rects:n,srcs:e,fs:t,panel:i}){const s=F.useRef(null);return F.useEffect(()=>{const a=s.current.getContext("2d"),o=Of({rects:n,srcs:e,panel:i},40),c=()=>{a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,1920,1080),o(a,t)};return tt.ticker.add(c),()=>tt.ticker.remove(c)},[n,e,t,i]),r.jsx("canvas",{ref:s,className:"s4-cv",width:1920,height:1080,"aria-hidden":!0})}function pr(n,e,t,i,s){const a=Math.min(i/n.w,s/n.h),o=Math.round(n.w*a),c=Math.round(n.h*a);return{x:Math.round(e-o/2),y:t,w:o,h:c}}const ym=n=>n<60?`~${n} мин`:`~${Math.floor(n/60)} ч ${n%60?`${n%60} мин`:""}`.trim();function bm(n){var d;const e=n.slide,t=(e.body??"").split(`
`).map(u=>u.trim()).filter(Boolean),i=e.images??[],s=e.show_rounds&&n.rounds.length?n.rounds.map((u,f)=>({n:f+1,name:u.name,count:u.count})):null,a=e.show_stats&&n.stats?n.stats:null,o=a?[[a.roundsCount,"раундов"],[a.questionsCount,"вопросов"],...a.hasMiniGame?[[1,"мини-игра"]]:[],...a.musicTracks>0?[[a.musicTracks,"треков"]]:[],[ym(a.totalMinutes),"на игру"]]:null;if(i.length>1||i.length===1&&(s||o||t.length===0))return null;const c=i.length===1&&n.image?{src:n.image.src,w:n.image.w,h:n.image.h}:null;if(i.length===1&&!c)return null;const l=t.length===0?"rstats":c?"rimg":t.length>5?"dense":"rules";return{title:(e.title??"").trim()||"ПРАВИЛА",lines:t,rounds:s,stats:o,note:((d=e.note)==null?void 0:d.trim())||null,photo:c,layout:l}}function vu(n,e){const t=n<=8;let i=t?84:66,s=t?9:5;const a=t?200:168;if(n>12){const m=(1060-a)/n;s=m>=44?4:3,i=Math.floor(m-s)}const o=t?790:760,c=t?76:58,l=t?60:46,d=1150-o,u=e>0?Math.min(c,Math.floor(d/e)):c,f=Math.max(14,Math.min(l,u-Math.max(6,Math.round(u*.2)),i-8)),h=n>12||u<c||f<l;return{big:t,rh:i,gap:s,y0:a,brLeft:o,step:u,berry:f,custom:h,nameFs:i>=60?27:Math.max(14,Math.floor(i*.6)),medFs:Math.min(30,Math.round(i*.43)),totFs:Math.min(44,Math.round(i*.78)),berryFs:Math.min(t?32:26,Math.round(f*.56)),colFs:Math.min(24,Math.max(13,Math.round(f*.55)))}}function wm(n,e,t){let i=n.filter(s=>s<=e).length;return t.forEach(s=>s.forEach((a,o)=>{a!==0&&o+1>i&&(i=o+1)})),Math.min(i,n.length)}function dc(n,e,t,i,s){const a=s?new Map(s.order.map((o,c)=>[o,c])):null;return n.map((o,c)=>{const l=e.get(o.team.id)??[],d=a==null?void 0:a.get(o.team.id);return{id:o.team.id,name:o.team.name,color:i(o.team.color),place:o.place,sum:o.total,scores:t.map(u=>l[u]??0),...s?{delta:d==null?0:d-c,prevIdx:d}:{}}})}function Sm(n,e,t){return[...new Set(n.map(s=>s.place))].filter(s=>s<=3).sort((s,a)=>s-a).map(s=>{var o;const a=n.filter(c=>c.place===s);return{k:s-1,place:s,sum:((o=a[0])==null?void 0:o.total)??0,names:a.map(c=>({name:c.team.name,color:e(c.team.color),hue:t(c.team.color)}))}})}function Em(n){if(n<=0)return[];const e=Math.ceil(n/6),t=Math.ceil(n/e),i=Math.min(280,Math.floor((1800-(t-1)*20)/t)),s=i+20,a=e===1?0:e===2?380:270,o=e===1?400:e===2?240:200;return Array.from({length:n},(c,l)=>{const d=Math.floor(l/t),u=l%t,f=Math.min(t,n-d*t);return{x:(n===6?60:Math.round((1920-(f*s-20))/2))+u*s,y:o+d*a,w:i}})}function Tm(n,e){return!n||!e||n===e?null:e==="finale"?"bloom":n==="lobby"&&(e==="info"||e==="intro"||e==="round_intro")?"vine":n==="info"&&e==="round_intro"?"wind":n==="round_intro"&&e==="question"?"fly":e==="scoreboard"?"petal":n==="scoreboard"&&e==="break"?"mist":null}const Tr=n=>`${String(Math.floor(Math.max(0,n)/60)).padStart(2,"0")}:${String(Math.max(0,n)%60).padStart(2,"0")}`,Qr=n=>n%10===1&&n%100!==11?"балл":n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"балла":"баллов";function Am(n){if(n<=0)return{cols:1,rowH:84,fz:32};const e=n<=7?1:n<=16?2:3,t=Math.ceil(n/e),i=Math.min(84,Math.floor((800-(t-1)*10)/t));return{cols:e,rowH:i,fz:Math.min(32,Math.max(15,Math.round(i*.42)))}}function Rm(n){switch(n){case"crossword":return"crossword";case"jeopardy":return"jeopardy";case"melody":return"melody";case"anagram":return"anagram";case"sprint":return"sprint";case"blitz":return"blitz";case"four_pics":return"reveal";default:return"standard"}}const Cm=n=>Math.min(112,Math.floor(1500/Math.max(1,...n.map(e=>e.length)))),Nm=n=>Math.max(0,...n.map(e=>e.length))>24;function Pm(n,e=20){if(!Nm(n))return n;const t=[];for(const i of n){let s="";for(const a of i.split(/\s+/).filter(Boolean))s&&(s+" "+a).length>e?(t.push(s),s=a):s=s?s+" "+a:a;s&&t.push(s)}return t}const Lm="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function Im({v:n,onReady:e}){const t=n.lines,i=n.layout==="dense",s=n.layout==="rimg"&&!!n.photo,a=n.stats,o=F.useMemo(()=>({grow:[0],reveal:[0],bloom:[0],pulse:0}),[]),c=n.photo,l=F.useMemo(()=>c?[pr(c,1560,250,560,600)]:[],[c]),d=t.length>7?29:t.length>5?34:40,u=JSON.stringify(n),f=Rs(),{root:h}=nu(e,(x,p)=>{x.fromTo(p(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(p(".ru-vine"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.6,ease:"power2.inOut"},.2).fromTo(p(".ru-pl"),{opacity:0,x:-24,clipPath:"inset(0 100% 0 0 round 40px)"},{opacity:1,x:0,clipPath:"inset(0 0% 0 0 round 40px)",duration:.6,stagger:i?.3:.45,ease:"power2.out"},.9);const _=.9+t.length*(i?.3:.45);x.fromTo(p(".ru-rd"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.1},.9).fromTo(p(".ru-st"),{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,stagger:.12,ease:"back.out(2)"},1.6).fromTo(p(".ru-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},_),s&&x.fromTo(o.grow,{0:0},{0:1,duration:1.1,ease:"power2.inOut"},.4).fromTo(o.reveal,{0:0},{0:1,duration:.95,ease:"power2.inOut"},1.4).fromTo(o,{pulse:0},{pulse:1.15,duration:1.1},.4)},null,[u,o]),m=[{x:60,y:30,w:1160,h:980},{x:1250,y:180,w:620,h:780}],g=t.length===0,M=s?!1:!!n.rounds;return F.useLayoutEffect(()=>{const x=h.current;if(!x)return;const p=E=>x.querySelector(E),_=p(".ru-note"),S=_?_.offsetTop-12:1060,w=p(".ru-title");if(w){w.style.fontSize=g?"170px":"";const E=p(".ru-right"),b=g&&E&&E.offsetHeight>0?E.offsetLeft:1880;let T=parseFloat(getComputedStyle(w).fontSize)||120;for(;w.offsetLeft+w.offsetWidth>b&&T>48;)T-=4,w.style.fontSize=`${T}px`}const A=p(".ru-list");if(A){A.style.setProperty("--fz",`${d}px`);let E=d;for(;A.offsetTop+A.offsetHeight>S&&E>18;)E-=1,A.style.setProperty("--fz",`${E}px`)}const y=p(".ru-right");if(y){y.style.transform="";const E=y.offsetHeight,b=S-y.offsetTop;E>b&&E>0&&(y.style.transformOrigin="0 0",y.style.transform=`scale(${Math.max(.4,b/E).toFixed(3)})`)}},[u,d,f,g,h]),r.jsxs(gn,{rects:m,n:null,rootRef:h,cls:`s5 ru ru-${n.layout}`,children:[r.jsx("h1",{className:"ru-title",style:g?{fontSize:170,top:330}:void 0,children:n.title.split("").map((x,p)=>r.jsx("span",{className:"ch",children:x===" "?" ":x},p))}),!g&&r.jsx("svg",{className:"ru-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:r.jsx("path",{className:"ru-vine",d:"M 66 190 C 40 330 96 450 60 620 S 96 880 70 1010"})}),!g&&r.jsx("ol",{className:"ru-list",style:{"--fz":`${d}px`},children:t.map((x,p)=>r.jsxs("li",{className:"ru-pl",children:[r.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:Lm})}),r.jsx("span",{className:"idx",children:String(p+1).padStart(2,"0")}),r.jsx("span",{className:"t",children:x})]},p))}),r.jsxs("div",{className:`ru-right${s?" img":""}`,children:[M&&n.rounds&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"ru-h",children:"Раунды вечера"}),r.jsx("ul",{className:"ru-rounds",children:n.rounds.map((x,p)=>r.jsxs("li",{className:"ru-rd",children:[r.jsx("b",{children:x.n}),r.jsx("span",{children:x.name}),x.count>0&&r.jsxs("em",{children:[x.count," вопр."]})]},p))})]}),a&&r.jsx("div",{className:"ru-stats",children:a.map(([x,p],_)=>r.jsxs("div",{className:"ru-st",children:[r.jsx("b",{className:String(x).length>5?"sm":"",children:x}),r.jsx("span",{children:p})]},_))})]}),s&&c&&r.jsxs(r.Fragment,{children:[r.jsx(_u,{rects:l,srcs:[c.src],fs:o}),c.caption&&r.jsx("div",{className:"ru-cap",style:{left:l[0].x,width:l[0].w,top:l[0].y+l[0].h+28},children:c.caption})]}),n.note&&r.jsx("div",{className:"ru-note",children:n.note})]})}const Dm={crossword:"#ffd98a",standard:"#7ff2d8",jeopardy:"#c9b6ff",melody:"#8fc8ff",anagram:"#ffc27a"},Fm={sprint:{cls:"spA",emblem:jf},blitz:{cls:"bz bzC",mood:"calm",emblem:kf},reveal:{cls:"rv rvA",emblem:Bf}};function Um({id:n}){if(n==="crossword")return r.jsxs("svg",{className:"em em-cw",viewBox:"0 0 290 270",width:"270","aria-hidden":!0,children:[r.jsx("path",{className:"vn vh",d:"M 4 184 L 284 184"}),r.jsx("path",{className:"vn vv",d:"M 90 14 L 90 262"}),[..."РОМАН"].map((c,l)=>r.jsxs("g",{className:"ce r",transform:`translate(${14+l*50} 162)`,children:[r.jsx("rect",{width:44,height:44,rx:"6"}),r.jsx("text",{x:44/2,y:44/2+1,children:c})]},"r"+l)),[..."ГЕРОЙ"].map((c,l)=>l===3?null:r.jsxs("g",{className:"ce c",transform:`translate(64 ${12+l*50})`,children:[r.jsx("rect",{width:44,height:44,rx:"6"}),r.jsx("text",{x:44/2,y:44/2+1,children:c})]},"c"+l))]});if(n==="standard")return r.jsx("svg",{className:"em em-q",viewBox:"0 40 220 220",width:"180","aria-hidden":!0,children:r.jsx("g",{transform:"translate(110 222)",children:r.jsxs("g",{className:"qb",children:[Array.from({length:8},(i,s)=>r.jsx("g",{transform:`rotate(${s*45})`,children:r.jsx("ellipse",{cx:"0",cy:"-22",rx:"9",ry:"20"})},s)),r.jsx("circle",{r:"8"})]})})});if(n==="jeopardy")return r.jsx("svg",{className:"em em-jp",viewBox:"0 0 260 260",width:"240","aria-hidden":!0,children:r.jsxs("g",{transform:"translate(130 130)",children:[[["100",-45],["200",45],["300",135],["400",225]].map(([i,s],a)=>r.jsx("g",{transform:`rotate(${s})`,children:r.jsxs("g",{className:"jpt","data-i":a,children:[r.jsx("path",{d:"M 0 -26 C -34 -50 -38 -98 0 -112 C 38 -98 34 -50 0 -26 Z"}),r.jsx("g",{transform:"translate(0 -72)",children:r.jsx("text",{textAnchor:"middle",dominantBaseline:"middle",style:{transform:`rotate(${-s}deg)`},children:i})})]})},a)),r.jsx("circle",{r:"24",className:"jpc"})]})});if(n==="melody")return r.jsxs("svg",{className:"em em-ml",viewBox:"0 0 290 240",width:"270","aria-hidden":!0,children:[r.jsx("path",{className:"ms",d:"M 14 44 C 90 6 200 6 276 46"}),[60,145,230].map((i,s)=>r.jsx("g",{transform:`translate(${i} ${30+(s===1?-4:6)})`,children:r.jsxs("g",{className:"bell","data-i":s,children:[r.jsx("path",{className:"bs",d:"M 0 0 L 0 26"}),r.jsx("path",{className:"bc",d:"M -34 96 C -30 60 -18 34 0 30 C 18 34 30 60 34 96 C 20 90 -20 90 -34 96 Z"}),r.jsx("circle",{className:"bk",cy:"102",r:"7"})]})},s)),[[40,150],[250,120],[150,180]].map(([i,s],a)=>r.jsx("text",{className:"nt",x:i,y:s,"data-i":a,children:"♪"},a))]});const e="ЛЕТО",t=[2,0,3,1];return r.jsxs("svg",{className:"em em-an",viewBox:"0 0 270 230",width:"250","aria-hidden":!0,children:[[...e].map((i,s)=>r.jsx("path",{className:"cup",d:`M ${16+s*62} 168 C ${16+s*62+4} 196 ${16+s*62+22} 206 ${16+s*62+28} 206 C ${16+s*62+36} 206 ${16+s*62+52} 196 ${16+s*62+56} 168 C ${16+s*62+40} 178 ${16+s*62+16} 178 ${16+s*62} 168 Z`},s)),[...e].map((i,s)=>r.jsx("g",{transform:`translate(${44+s*62} 120)`,children:r.jsxs("g",{className:"sd","data-o":t[s],"data-i":s,children:[r.jsx("circle",{r:"25"}),r.jsx("text",{y:"2",children:i})]})},s))]})}function Om(n,e,t){Gf(n,e);const i=.9;t==="crossword"&&n.fromTo(e(".em .vn"),{strokeDashoffset:300,opacity:1},{strokeDashoffset:0,duration:.9,stagger:.25,ease:"power2.out"},i).fromTo(e(".em .ce.r"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.3).fromTo(e(".em .ce.c"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.9),t==="standard"&&n.fromTo(e(".em .qb"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},i+.2),t==="jeopardy"&&n.fromTo(e(".em .jpt"),{scale:0,opacity:0},{scale:1,opacity:1,svgOrigin:"0 0",duration:.5,stagger:.18,ease:"back.out(2)"},i).to(e('.em .jpt[data-i="1"]'),{y:-22,duration:.6,ease:"sine.inOut",yoyo:!0,repeat:1},i+1.2),t==="melody"&&n.fromTo(e(".em .bell"),{rotation:-26,opacity:0},{rotation:0,opacity:1,svgOrigin:"0 0",duration:1.2,stagger:.25,ease:"elastic.out(1,0.35)"},i).fromTo(e(".em .nt"),{opacity:0,y:14},{opacity:1,y:-16,duration:.7,stagger:.2},i+.8),t==="anagram"&&n.fromTo(e(".em .sd"),{y:-150,opacity:0},{y:0,opacity:1,duration:.7,stagger:.16,ease:"bounce.out"},i).fromTo(e(".em .cup"),{opacity:0},{opacity:1,duration:.4,stagger:.1},i-.2)}function Bm({kind:n,intro:e,onReady:t}){const i=Fm[n],s=Pm(e.titleLines),a=Cm(s),o=`${n}|${JSON.stringify(e)}`,c=Rs(),{root:l}=nu(t,(u,f)=>Om(u,f,n),null,[o]);F.useLayoutEffect(()=>{const u=l.current;if(!u)return;const f=u.querySelector(".s1-intro-main"),h=u.querySelector(".s1-intro-title"),m=u.querySelector(".s1-intro-rules");m&&el([...m.querySelectorAll(".t")],()=>m.offsetTop+m.offsetHeight<=1050,22);const g=m?m.offsetLeft:1880,M=()=>Math.max(0,...[...(h==null?void 0:h.querySelectorAll(".ln"))??[]].map(x=>[...x.children].reduce((p,_)=>p+_.offsetWidth,0)));f&&h&&el([h],()=>{const x=f.offsetLeft+f.clientWidth/2,p=i?Math.min(M(),f.clientWidth):M();return x+p/2<=g&&x-p/2>=20&&f.offsetTop+f.offsetHeight<=1050},40)},[o,c,l,i]);const d=r.jsx(zf,{intro:s===e.titleLines?e:{...e,titleLines:s},emblem:i?i.emblem:r.jsx(Um,{id:n})});return i?r.jsx(gn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:i.cls,moodOverride:i.mood,children:d}):r.jsx(gn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:`rv ri ri-${n}`,children:r.jsx("div",{style:{"--acc":Dm[n],"--tfs":`${a}px`},children:d})})}const km="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",jm=["","gold","silver","bronze"];function zm({v:n,rootRef:e,reveal:t}){const{rows:i,flip:s,cols:a}=n,o=i.length,c=a.length,l=vu(o,c),{big:d,rh:u,gap:f,y0:h,custom:m}=l,g=Array.from({length:c},(y,E)=>Math.max(0,...i.map(b=>b.scores[E]??0))),M=t!==void 0,x=y=>!M||y>=o-t,p=Rs(),_=i.map(y=>{var E;return y.name+(((E=y.secret)==null?void 0:E.delta)??"")}).join("|");F.useLayoutEffect(()=>{const y=e.current;y&&y.querySelectorAll(".bd-nm").forEach(E=>{E.style.fontSize=m?`${l.nameFs}px`:"";let b=parseFloat(getComputedStyle(E).fontSize)||27;for(;E.offsetHeight>u-4&&b>12;)b-=1,E.style.fontSize=`${b}px`})},[_,u,m,l.nameFs,p,e]);const S=[{x:200,y:20,w:1520,h:1040}],w=i.map((y,E)=>E>0&&y.place>0&&i[E-1].place===y.place?E:-1).filter(y=>y>=0),A=y=>m?y:void 0;return r.jsxs(gn,{rects:S,n:null,rootRef:e,cls:`s5 bd bd-${n.kind}${d?" big":""}${M?" bd-game":""}${M&&t>=o?" all-in":""}`,children:[r.jsxs("div",{className:"bd-title",children:[r.jsx("b",{children:n.title}),r.jsx("span",{children:n.sub})]}),r.jsxs("div",{className:"bd-colh",style:{top:h-40},children:[a.map((y,E)=>r.jsx("i",{className:E===c-1&&s?"last":"",style:{left:m?l.brLeft+E*l.step:(d?790:760)+E*(d?76:58),width:m?l.berry:d?60:46,...m?{fontSize:l.colFs}:{}},children:y},E)),r.jsx("em",{children:"Σ"})]}),i.map((y,E)=>{var T,I;const b=y.delta??0;return r.jsxs("div",{className:`bd-row${y.place>0&&y.place<=3?" pod p"+y.place:""}${M&&x(E)?" is-in":""}`,"data-i":E,style:{top:h+E*(u+f),height:u,...m?{"--rh":`${u}px`}:{}},children:[r.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:km})}),r.jsx("span",{className:`bd-med ${jm[y.place]??""}`,style:A({fontSize:l.medFs}),children:y.place||"·"}),r.jsx("span",{className:"bd-chip",style:b===0?{visibility:"hidden",...A({fontSize:Math.min(22,Math.round(u*.55))})}:A({fontSize:Math.min(22,Math.round(u*.55))}),children:b>0?`▲ ${b}`:`▼ ${-b}`}),r.jsxs("span",{className:"bd-nm",style:{color:y.color},children:[y.name,((T=y.secret)==null?void 0:T.delta)&&" · "+y.secret.delta]}),r.jsx("span",{className:"bd-brs",style:A({left:l.brLeft,gap:l.step-l.berry}),children:Array.from({length:c},(L,C)=>{const D=y.scores[C]??0;return r.jsx("i",{className:`bd-bry${D===g[C]&&g[C]>0?" best":""}${D===0?" z":""}${s&&C===c-1?" last":""}`,style:A({width:l.berry,height:l.berry,fontSize:l.berryFs}),children:D},C)})}),r.jsx("span",{className:"bd-tot",style:A({fontSize:l.totFs}),children:s?r.jsxs(r.Fragment,{children:[r.jsx("b",{className:"a",children:y.prevSum??y.sum}),r.jsx("b",{className:"b",children:y.sum})]}):r.jsx("b",{children:(I=y.secret)!=null&&I.hidden?"?":y.sum})})]},y.id)}),w.map(y=>r.jsxs("svg",{className:`bd-knot${M&&x(y-1)?" is-in":""}`,style:{top:h+y*(u+f)-f-12,...m?{width:Math.min(70,u+4)}:{}},viewBox:"0 0 60 30","aria-hidden":!0,children:[r.jsx("path",{d:"M 6 4 C 20 4 18 26 30 26 C 42 26 40 4 54 4"}),r.jsx("circle",{cx:"30",cy:"15",r:"6"})]},y))]})}function is({hue:n,o:e=1}){const t=`hsl(${n} 55% 74%)`,i=`hsl(${n} 40% 28%)`;return r.jsxs("svg",{className:"lb-fl",viewBox:"-90 -82 180 250","aria-hidden":!0,children:[r.jsx("path",{className:"stem",d:"M 0 56 C -10 100 10 130 0 164"}),r.jsx("path",{className:"lf",d:"M 0 112 C -30 100 -50 112 -56 126 C -34 130 -14 126 0 112 Z"}),r.jsx("path",{className:"lf",d:"M 0 128 C 30 114 50 124 58 138 C 34 144 14 140 0 128 Z"}),r.jsx("g",{transform:"translate(0 0)",children:r.jsxs("g",{className:"bl",style:{transform:`scale(${e})`},children:[Array.from({length:8},(s,a)=>r.jsx("g",{transform:`rotate(${a*45})`,children:r.jsx("ellipse",{cx:"0",cy:"-36",rx:"19",ry:"38",style:{fill:t,stroke:i}})},a)),r.jsx("circle",{r:"17",className:"ct"})]})})]})}const Os=n=>Math.sin(n*91.7+13.1)*43758.5453%1,Gm=[32,352,205,150,270,12,185,48,320,95,228,0],ll=(n,e)=>n.length?n[e%n.length]:Gm[e%12];function Hm(n,e,t,i){const s=t.state;s==="last"&&n.fromTo(e(".fl-lab, .fl-q"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6,stagger:.15},.2).fromTo(e(".fl-ans .l"),{opacity:0,scale:.25,y:40},{opacity:1,scale:1,y:0,duration:.55,stagger:.13,ease:"back.out(2)"},1.1).fromTo(e(".fl-vine"),{strokeDashoffset:1200},{strokeDashoffset:0,duration:1.6,ease:"power1.inOut"},2).fromTo(e(".fl-dawn"),{opacity:0},{opacity:1,duration:2.4,ease:"power1.in"},2.4).fromTo(e(".fl-go"),{opacity:0,x:-20},{opacity:1,x:0,duration:.6},3.4),s==="antic"&&(n.fromTo(e(".fl-bud"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.6,stagger:.07,ease:"back.out(1.6)"},.2).fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.6).fromTo(e(".fl-orb"),{x:0,y:0,opacity:0},{opacity:1,x:a=>0*a,duration:.01},.8),e(".fl-orb").forEach((a,o)=>{const c=o/30*Math.PI*2,l=520+o%5*60;n.fromTo(a,{x:Math.cos(c)*l,y:Math.sin(c)*l*.5},{x:0,y:0,duration:2.6,ease:"power2.in"},1+o%10*.08)}),n.fromTo(e(".fl-pod"),{scale:.7},{scale:1.1,duration:3,ease:"power2.in"},1).fromTo(e(".fl-pod"),{rotation:-3},{rotation:3,duration:.12,yoyo:!0,repeat:15,ease:"none"},2.6).fromTo(e(".fl-flash"),{opacity:0},{opacity:.9,duration:.5,yoyo:!0,repeat:1},4.2)),s==="medals"&&(i===void 0?[2,1,0]:[i]).forEach((o,c)=>{const l=.5+c*1.5;n.fromTo(e(`.fl-md[data-k="${o}"] .stem`),{scaleY:0},{scaleY:1,duration:.7,ease:"power2.out",transformOrigin:"50% 100%"},l).fromTo(e(`.fl-md[data-k="${o}"] .bl`),{scale:.2},{scale:1,svgOrigin:"0 0",duration:.9,ease:"back.out(1.8)"},l+.5).fromTo(e(`.fl-md[data-k="${o}"] .disc, .fl-md[data-k="${o}"] .nm, .fl-md[data-k="${o}"] .pt`),{opacity:0,y:14},{opacity:1,y:0,duration:.55,stagger:.12},l+1.1)}),s==="retro"&&t.cards.forEach((a,o)=>{if(i!==void 0&&o!==i)return;const c=i===void 0?o:0;n.fromTo(e(`.fl-rc[data-i="${o}"]`),{opacity:0,y:40,scale:.9},{opacity:1,y:0,scale:1,duration:.6,ease:"back.out(1.5)"},.4+c*.7).fromTo(e(`.fl-rc[data-i="${o}"] .win`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.5},.8+c*.7)}),s==="winner"&&n.fromTo(e(".fl-rays"),{opacity:0,rotation:-30},{opacity:1,rotation:0,duration:2,ease:"power2.out"},.1).fromTo(e(".fl-big .stem"),{scaleY:0},{scaleY:1,duration:.8,ease:"power2.out",transformOrigin:"50% 100%"},.3).fromTo(e(".fl-big .bl"),{scale:.15},{scale:1,svgOrigin:"0 0",duration:1.6,ease:"back.out(1.5)"},.9).fromTo(e(".fl-w1"),{opacity:0,y:-14},{opacity:1,y:0,duration:.7},2).fromTo(e(".fl-w2 .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.04,ease:"back.out(1.8)"},2.3).fromTo(e(".fl-w3"),{opacity:0},{opacity:1,duration:.7},3.2).fromTo(e(".fl-pet"),{opacity:0,y:-80},{opacity:.95,y:a=>120+a%7*120,rotation:a=>a%2?160:-160,duration:3.4,stagger:.07,ease:"sine.out"},2.2),s==="party"&&(n.fromTo(e(".fl-lant"),{y:1200,opacity:0},{y:0,opacity:1,duration:3.6,stagger:.12,ease:"power2.out"},.2).fromTo(e(".fl-th .ch"),{opacity:0,y:36,rotation:-7},{opacity:1,y:0,rotation:0,duration:.6,stagger:.05,ease:"back.out(1.8)"},1).fromTo(e(".fl-pod3 > *"),{opacity:0,y:14},{opacity:1,y:0,duration:.5,stagger:.2},2.4),e(".fl-fw").forEach((a,o)=>n.fromTo(a,{scale:0,opacity:1},{scale:1,duration:1.1,ease:"power2.out"},1.2+o*.5).to(a,{opacity:0,duration:1.2},1.9+o*.5))),s==="break"&&n.fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.2).fromTo(e(".fl-clock"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:.8,ease:"back.out(1.6)"},.6)}const ea=n=>n.split("").map((e,t)=>r.jsx("span",{className:"ch",children:e===" "?" ":e},t));function Vm({v:n,rootRef:e}){const t=n.state,i=t==="winner"||t==="party"||t==="medals"||t==="last",s="hues"in n?n.hues:[],a=s.join(","),o=F.useMemo(()=>Array.from({length:46},(u,f)=>({x:120+Math.abs(Os(f))*1680,d:Math.abs(Os(f+7))*3,s:.6+Math.abs(Os(f+3))*.9,h:ll(s,f),y:90+Math.abs(Os(f+11))*880})),[a]),c=Rs(),l=JSON.stringify(n);F.useLayoutEffect(()=>{const u=e.current;if(!u)return;u.querySelectorAll(".fl-md").forEach(h=>{const m=h.querySelector(".nm"),g=h.querySelector(".pt");if(!m||!g)return;m.style.fontSize="";let M=parseFloat(getComputedStyle(m).fontSize)||38;for(;m.offsetTop+m.offsetHeight+50>1070&&M>16;)M-=2,m.style.fontSize=`${M}px`;const x=m.offsetTop+m.offsetHeight+8;g.offsetTop<x&&(g.style.top=`${x}px`)});const f=u.querySelector(".fl-w2");if(f){const h=f.style.fontSize;let m=parseFloat(h)||100;const g=f.querySelector(":scope > div")?[...f.querySelectorAll(":scope > div")]:[f],M=()=>Math.max(0,...g.map(x=>[...x.querySelectorAll(":scope > .ch")].reduce((p,_)=>p+_.offsetWidth,0)));for(;(M()>f.clientWidth||f.offsetHeight>170)&&m>30;)m-=4,f.style.fontSize=`${m}px`}},[l,c,e]);const d=[{x:300,y:200,w:1400,h:700}];return r.jsxs(gn,{rects:d,n:null,rootRef:e,cls:`s5 fl fl-${t}`,moodOverride:i?"warning":void 0,children:[n.state==="last"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-dawn"}),r.jsxs("div",{className:"fl-lab",style:{left:120,width:1500,top:120},children:["Последний ответ · раунд ",n.round," · вопрос ",n.q," из ",n.of]}),r.jsx("div",{className:"fl-q",style:{left:120,width:1500,top:180},children:n.text}),r.jsx("div",{className:"fl-ans",style:{left:120,width:1500,top:380},children:n.answer.toUpperCase().split("").map((u,f)=>r.jsx("span",{className:"l",children:u},f))}),r.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:r.jsx("path",{className:"fl-vine",d:"M 220 740 C 520 790 760 700 1020 750 S 1500 800 1780 740"})}),r.jsx("div",{className:"fl-go",children:"Подводим итоги →"})]}),n.state==="antic"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:90},children:n.title??"Подводим итоги"}),r.jsx("div",{className:"fl-t2",style:{left:300,width:1500,top:190},children:n.sub??"Скоро объявим победителей"}),n.hues.map((u,f)=>{const h=f/n.hues.length*Math.PI*2-Math.PI/2;return r.jsx("div",{className:"fl-bud",style:{left:1100+Math.cos(h)*640-40,top:590+Math.sin(h)*300-40},children:r.jsx(is,{hue:u,o:.38})},f)}),r.jsx("div",{className:"fl-pod",style:{left:1010,top:490},children:r.jsx(is,{hue:46,o:.5})}),Array.from({length:30},(u,f)=>r.jsx("i",{className:"fl-orb",style:{left:1091,top:581}},f)),r.jsx("div",{className:"fl-flash"}),n.clock&&r.jsx("div",{className:"fl-clock fl-clock-sm",children:n.clock})]}),n.state==="medals"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:50},children:"Награждение"}),n.slots.map(u=>{var M;const[f,h]=[[1100,250],[560,330],[1640,420]][u.k]??[1100,250],m=["gold","silver","bronze"][u.k],g=u.names.length>1||u.names.some(x=>x.name.length>20);return r.jsxs("div",{className:"fl-md","data-k":u.k,style:{left:f-200,top:0,width:400},children:[r.jsx("div",{className:"stem",style:{left:197,top:h+90,height:720-h}}),r.jsx("div",{className:"fl-fw1",style:{left:100,top:h-100},children:r.jsx(is,{hue:((M=u.names[0])==null?void 0:M.hue)??46,o:1})}),r.jsx("div",{className:`disc ${m}`,style:{left:160,top:h-10},children:u.place}),r.jsx("div",{className:"nm",style:{top:800,color:u.names.length===1?u.names[0].color:void 0},children:u.names.length===1?u.names[0].name:u.names.map((x,p)=>r.jsx("div",{style:{color:x.color},children:x.name},p))}),r.jsxs("div",{className:"pt",style:{top:800+(g?118:70)},children:[u.sum," ",Qr(u.sum)]})]},u.k)})]}),n.state==="retro"&&(()=>{const u=Em(n.cards.length),f=n.cards.length!==6,h=[...new Set(u.map(m=>m.y))];return r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:h.length>1?40:60},children:"Победители раундов"}),r.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:h.map(m=>r.jsx("path",{className:"fl-limb",d:"M 70 380 C 500 340 1400 420 1850 360",transform:m!==400?`translate(0 ${m-400})`:void 0},m))}),n.cards.map((m,g)=>{var M,x;return g>=(n.shown??n.cards.length)?null:r.jsxs("div",{className:"fl-rc","data-i":g,style:{left:u[g].x,top:u[g].y,...f&&u[g].w!==280?{width:u[g].w}:{},...h.length>2?{minHeight:230}:{}},children:[r.jsx("i",{className:"cord"}),r.jsx("b",{className:"rn",children:m.n}),r.jsx("span",{className:"rname",children:m.name}),r.jsx("span",{className:"win",style:{color:(M=m.team)==null?void 0:M.color},children:((x=m.team)==null?void 0:x.name)??"—"}),r.jsxs("em",{children:[m.pts," ",Qr(m.pts)]})]},g)})]})})(),n.state==="winner"&&r.jsxs(r.Fragment,{children:[r.jsx("svg",{className:"fl-rays",viewBox:"-960 -540 1920 1080","aria-hidden":!0,children:Array.from({length:16},(u,f)=>r.jsx("path",{d:"M 0 0 L -60 -1200 L 60 -1200 Z",transform:`rotate(${f*22.5})`},f))}),r.jsx("div",{className:"fl-w1",style:{left:300,width:1500,top:60},children:n.names.length>1?"ПОБЕДИТЕЛИ":"ПОБЕДИТЕЛЬ"}),r.jsxs("div",{className:"fl-big",style:{left:770,top:150},children:[r.jsx("div",{className:"stem"}),r.jsx(is,{hue:46,o:1})]}),r.jsx("div",{className:"fl-w2",style:{left:300,width:1500,top:700,fontSize:n.names.length>1||n.names.some(u=>u.name.length>20)?64:100},children:n.names.length===1?ea(n.names[0].name):n.names.map((u,f)=>r.jsx("div",{children:ea(u.name)},f))}),r.jsxs("div",{className:"fl-w3",style:{left:300,width:1500,top:880},children:[n.sum," ",Qr(n.sum)]}),o.map((u,f)=>r.jsx("i",{className:"fl-pet",style:{left:u.x,top:-40,"--h":u.h,transform:`scale(${u.s})`}},f))]}),n.state==="party"&&r.jsxs(r.Fragment,{children:[Array.from({length:5},(u,f)=>r.jsx("div",{className:"fl-fw",style:{left:260+f*350,top:180+f%2*150},children:Array.from({length:14},(h,m)=>r.jsx("i",{style:{transform:`rotate(${m*25.7}deg) translateY(-110px)`,background:Wi(ll(s,f*3+m))}},m))},f)),o.slice(0,26).map((u,f)=>r.jsx("div",{className:"fl-lant",style:{left:u.x,top:u.y,transform:`scale(${u.s*.9})`},children:r.jsx(is,{hue:u.h,o:1})},f)),r.jsx("div",{className:"fl-th",style:{left:300,width:1500,top:380},children:ea("Спасибо за игру!")}),r.jsx("div",{className:"fl-pod3",style:{left:300,width:1500,top:560},children:n.top.map((u,f)=>r.jsxs("span",{style:{color:u.color},children:[r.jsx("b",{children:f+1}),u.name]},f))})]}),n.state==="break"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:210,width:1500,top:150},children:"Перерыв"}),r.jsx("div",{className:"fl-t2",style:{left:210,width:1500,top:270},children:n.sub}),r.jsx("div",{className:"fl-clock",children:n.clock})]})]})}const Bs=n=>Math.abs(Math.sin(n*91.7+13.1)*43758.5453%1),Wm=()=>Array.from({length:40},(n,e)=>({y:60+Bs(e)*960,d:Bs(e+5)*.5,s:.7+Bs(e+9),r:Bs(e+3)*360}));function $m({state:n,bits:e}){return r.jsxs(r.Fragment,{children:[n==="vine"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"tr-veil"}),r.jsx("svg",{className:"tr-vine",viewBox:"0 0 1920 1080","aria-hidden":!0,children:Array.from({length:7},(t,i)=>r.jsx("path",{d:`M ${130+i*280} -20 C ${60+i*280} 260 ${230+i*280} 420 ${130+i*280} 560 S ${60+i*280} 860 ${150+i*280} 1100`},i))})]}),n==="wind"&&e.slice(0,26).map((t,i)=>r.jsx("i",{className:"tr-leaf",style:{top:t.y,transform:`scale(${t.s})`}},i)),n==="fly"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"tr-flash"}),Array.from({length:36},(t,i)=>r.jsx("i",{className:"tr-orb",style:{left:960,top:540}},i))]}),n==="petal"&&e.map((t,i)=>r.jsx("i",{className:"tr-pet",style:{top:t.y-140,"--h":i*37%360}},i)),n==="mist"&&[0,1,2,3].map(t=>r.jsx("div",{className:"tr-fog",style:{top:t*270}},t)),n==="bloom"&&r.jsxs("svg",{className:"tr-iris",viewBox:"-300 -300 600 600","aria-hidden":!0,children:[Array.from({length:8},(t,i)=>r.jsx("g",{transform:`rotate(${i*45})`,children:r.jsx("ellipse",{className:"p",cx:"0",cy:"-150",rx:"60",ry:"150"})},i)),r.jsx("circle",{r:"46",fill:"#f0c055"})]})]})}function Xm(n,e,t,i){t==="vine"&&n.set(e(".tr-vine path"),{strokeDashoffset:0},0).set(e(".tr-veil"),{opacity:1},0).to(e(".tr-vine path"),{strokeDashoffset:-1400,duration:.7,stagger:.06,ease:"power2.in"},.1).to(e(".tr-veil"),{opacity:0,duration:.5},.2),t==="wind"&&n.fromTo(e(".tr-leaf"),{x:-400,opacity:0,rotation:s=>s*40},{x:2400,opacity:1,rotation:s=>s*40+540,duration:1.5,stagger:.03,ease:"power1.inOut"},0),t==="fly"&&(e(".tr-orb").forEach((s,a)=>n.fromTo(s,{x:0,y:0,opacity:1,scale:.4},{x:Math.cos(a)*(300+a%7*120),y:Math.sin(a)*(200+a%5*90),scale:1.2,duration:.9,ease:"power2.out"},0).to(s,{opacity:0,duration:.6},.8)),n.fromTo(e(".tr-flash"),{opacity:.95},{opacity:0,duration:.45},0)),t==="petal"&&n.fromTo(e(".tr-pet"),{x:-200,opacity:0},{x:s=>2100+s%4*80,opacity:1,y:s=>i[s].y+140,rotation:s=>i[s].r+500,duration:1.7,stagger:.025,ease:"sine.inOut"},0),t==="mist"&&n.set(e(".tr-fog"),{xPercent:0},0).to(e(".tr-fog"),{xPercent:110,duration:.8,stagger:.1,ease:"power2.in"},.1),t==="bloom"&&n.set(e(".tr-iris"),{scale:1,rotation:50},0).to(e(".tr-iris"),{scale:3.2,opacity:0,rotation:90,duration:.8,ease:"power2.out"},0)}function qm({kind:n,onDone:e}){const t=F.useRef(null),i=F.useMemo(Wm,[]),s=F.useRef(e);return s.current=e,F.useLayoutEffect(()=>{const a=tt.utils.selector(t),o=tt.timeline({onComplete:()=>s.current()});return Xm(o,a,n,i),()=>{o.kill()}},[n,i]),r.jsx("div",{ref:t,className:`s5 tr tr-ov tr-${n}`,"aria-hidden":!0,children:r.jsx($m,{state:n,bits:i})})}const Mu=n=>{n.tl.play()};function Ym({view:n}){return r.jsx("div",{className:"fo-screen",children:r.jsx(Im,{v:n,onReady:Mu})})}function Km({kind:n,intro:e}){return r.jsx("div",{className:"fo-screen",children:r.jsx(Bm,{kind:n,intro:e,onReady:Mu})})}function uc({view:n,reveal:e,flipKey:t}){const i=F.useRef(null);sc(i,"in",(d,u)=>{d.fromTo(u(".bd-title"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6},.1).fromTo(u(".bd-colh"),{opacity:0},{opacity:1,duration:.5},.4)});const s=n.rows.length,a=s>0&&e>=s,o=vu(s,n.cols.length),c=F.useRef(null),l=F.useRef(n.rows);return l.current=n.rows,F.useLayoutEffect(()=>{if(!a||!t||c.current===t||!i.current||(c.current=t,typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const d=tt.utils.selector(i),u=tt.timeline({delay:.6});l.current.forEach((f,h)=>{const m=((f.prevIdx??h)-h)*(o.rh+o.gap);m&&u.fromTo(d(`.bd-row[data-i="${h}"]`),{y:m},{y:0,duration:1.3,ease:"power3.inOut",clearProps:"transform"},0)})},[a,t]),r.jsx("div",{className:"fo-screen",children:r.jsx(zm,{v:n,rootRef:i,reveal:e})})}function Bi({view:n,step:e,only:t,onClick:i}){const s=F.useRef(null),a=F.useRef(n);return a.current=n,sc(s,e,(o,c)=>Hm(o,c,a.current,t)),r.jsx("div",{className:"fo-screen",onClick:i,children:r.jsx(Vm,{v:n,rootRef:s})})}function Zm({hues:n,onDone:e}){const t=F.useRef(e);return t.current=e,F.useEffect(()=>{const i=setTimeout(()=>t.current(),5600);return()=>clearTimeout(i)},[]),r.jsx(Bi,{view:{state:"antic",hues:n},step:"antic"})}function Jm({num:n,paper:e,startedAt:t,seconds:i,teams:s}){const a=F.useRef(null),o=Qo(t,i,!0);sc(a,"in",(f,h)=>{f.fromTo(h(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(h(".at5-sub"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},.5).fromTo(h(".at5-timer"),{clipPath:"inset(100% -40% 0 -40%)"},{clipPath:"inset(0% -40% 0 -40%)",duration:1.3,ease:"power2.out"},.2).fromTo(h(".at5-t"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.05},.8)});const c=Am((s==null?void 0:s.length)??0),l=Rs(),d=(s??[]).map(f=>f.name).join("|");F.useLayoutEffect(()=>{var f;(f=a.current)==null||f.querySelectorAll(".at5-t .nm").forEach(h=>{h.style.fontSize="";const m=h.parentElement;let g=parseFloat(getComputedStyle(h).fontSize)||30;for(;h.offsetHeight>m.clientHeight-6&&g>12;)g-=1,h.style.fontSize=`${g}px`})},[d,l,c.rowH,c.fz]);const u=e?"Сдавайте бланки":"Отвечайте!";return r.jsx("div",{className:"fo-screen",children:r.jsxs(gn,{rects:e?[{x:560,y:160,w:800,h:880}]:[{x:60,y:30,w:600,h:1e3},{x:680,y:220,w:1200,h:830}],n:t?o.left:null,rootRef:a,cls:`s5 ru at5${e?" paper":""}`,children:[r.jsx("h1",{className:"ru-title",children:u.split("").map((f,h)=>r.jsx("span",{className:"ch",children:f===" "?" ":f},h))}),r.jsxs("div",{className:"at5-sub",children:["Раунд ",n," · ",e?"передайте бланки ведущему":"капитаны отправляют ответы с телефонов"]}),r.jsx("div",{className:"at5-timer",children:r.jsx(Hf,{n:o.left,total:i,size:e?420:380,seeds:24,stem:e?530:585})}),s&&r.jsx("ul",{className:"at5-teams",style:{gridTemplateColumns:`repeat(${c.cols}, 1fr)`,gridAutoRows:c.rowH,"--fz":`${c.fz}px`},children:s.map(f=>r.jsxs("li",{className:`at5-t${f.done?" done":""}`,children:[r.jsx("span",{className:"nm",style:{color:f.color},children:f.name}),r.jsxs("em",{children:[f.got,"/",f.total]})]},f.id))})]})})}function Qm({q:n,roundName:e,qno:t,seconds:i}){const s=F.useMemo(()=>su(n,rt,""),[n.id,n.question_text,JSON.stringify(n.media),JSON.stringify(n.answer)]);return r.jsx("div",{className:"fo-screen",children:r.jsx(ru,{q:s,roundName:e,qno:t,startedAt:null,seconds:i,reveal:!1,calm:!0,from:"D"})})}function e0({on:n,phase:e}){const t=F.useRef(e),[i,s]=F.useState(null);F.useLayoutEffect(()=>{const o=n?Tm(t.current,e):null;t.current=e,o&&(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches||s(c=>({kind:o,n:((c==null?void 0:c.n)??0)+1})))},[n,e]);const a=F.useCallback(()=>s(null),[]);return!n||!i?null:r.jsx(qm,{kind:i.kind,onDone:a},i.n)}function mi(n){if(!Number.isFinite(n))return"0";const e=Math.round(n*100)/100;return String(Object.is(e,-0)?0:e)}function t0(n){if(n==null||!Number.isFinite(n))return null;const e=Math.round(n*100)/100;return e===0?{text:"0",kind:"zero"}:e>0?{text:`+${mi(e)}`,kind:"up"}:{text:`−${mi(-e)}`,kind:"dn"}}const n0=n=>n<=5?"l":n<=10?"m":"s";function i0(n){return{cols:2,perCol:Math.max(1,Math.ceil(n/2))}}function s0(n){const e=n.slice(0,3),t=n.slice(3),i=e.length===3?[e[1],e[0],e[2]]:e.length===2?[e[1],e[0]]:e;return{podium:e,rest:t,podiumOrder:i,size:n0(n.length),list:i0(t.length)}}function r0({value:n,ms:e}){const[t,i]=F.useState(n),s=F.useRef(n);return F.useEffect(()=>{var u;const a=s.current,o=typeof window<"u"&&((u=window.matchMedia)==null?void 0:u.call(window,"(prefers-reduced-motion: reduce)").matches);if(n==null||a==null||o||a===n){s.current=n,i(n);return}const c=performance.now();let l=0;const d=()=>{const f=Math.min(1,(performance.now()-c)/e),h=f>=1?n:Math.round(a+(n-a)*(1-Math.pow(1-f,2)));s.current=h,i(h),f<1&&(l=requestAnimationFrame(d))};return l=requestAnimationFrame(d),()=>cancelAnimationFrame(l)},[n,e]),r.jsx(r.Fragment,{children:t==null?"?":mi(t)})}function a0({name:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.12),max:Math.max(12,t*.6)}}});return F.useLayoutEffect(()=>{const t=e.current,i=t==null?void 0:t.closest(".bkf-row");if(!t||!i)return;const s=()=>i.toggleAttribute("data-two",t.offsetHeight>parseFloat(getComputedStyle(t).lineHeight)*1.5);s();const a=new ResizeObserver(s);return a.observe(t),()=>a.disconnect()},[n]),r.jsx("span",{className:"bkf-nmbox",children:r.jsx("span",{className:"bkf-nm",ref:e,children:n})})}function o0({name:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.1),max:Math.max(12,t*.6)}}});return r.jsx("span",{className:"bkf-tnbox",children:r.jsx("span",{className:"bkf-tnm",ref:e,children:n})})}const c0=Array.from({length:10},(n,e)=>e);function l0({team:n,r:e,depth:t}){const i={"--slot":e.slot%t,"--page":Math.floor(e.slot/t),"--f":e.frac};return r.jsxs("div",{className:"bkf-row","data-tone":e.tone,"data-drum":e.drum?"1":void 0,style:i,children:[r.jsx("span",{className:"bkf-rk",children:e.rank??"·"}),r.jsxs("div",{className:"bkf-fill",children:[r.jsxs("span",{className:"bkf-art","aria-hidden":"true",children:[r.jsx("span",{className:"bkf-capl"}),r.jsx("span",{className:"bkf-mid",children:c0.map(s=>r.jsx("i",{},s))}),r.jsx("span",{className:"bkf-capr"})]}),r.jsx(Oi,{className:"bkf-mark",icon:n.icon,color:n.color}),r.jsx(a0,{name:n.name}),e.delta&&r.jsxs("span",{className:`bkf-delta ${e.delta.kind}`,children:[e.delta.text,e.delta.sub&&r.jsx("small",{children:e.delta.sub})]},e.delta.key),r.jsx("span",{className:"bkf-sc",children:r.jsx(r0,{value:e.score,ms:Cp.grow})})]})]})}function d0({text:n}){const e=rn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(14,t*.3),max:Math.max(20,t*.8)}}});return r.jsx("div",{className:"bkf-labelbox",children:r.jsx("h2",{className:"bkf-label",ref:e,children:n||" "})})}function u0({plan:n,step:e,teams:t,onDone:i,actions:s}){const a=F.useMemo(()=>new Map(t.map(x=>[x.id,x])),[t]),o=yu(n,e,i),c=n.teamIds.length,l=c>18,d=l?Math.ceil(c/2):c,u=fu(n.table.rows.length,n.table.cols.length,o.table),f=n.table.rows.slice(u.rowStart,u.rowEnd),h=n.table.cols.slice(u.colStart,u.colEnd),m=o.table&&u.count>1?`${o.label} · ${u.page+1} / ${u.count}`:o.label,g=n.steps[Math.min(e,n.steps.length-1)].kind==="race"||o.table,M=c<=6?"l":c<=8?"m":"s";return r.jsxs("div",{className:"host-screen bkr-screen bkf-screen","data-teams":c,"data-size":M,"data-table":o.table?"1":void 0,"data-flash":o.flash?"1":void 0,children:[r.jsx("span",{className:"bkf-vig","data-on":o.vig?"1":void 0,"aria-hidden":"true"}),o.flash&&r.jsx("span",{className:"bkf-flash","aria-hidden":"true"}),g&&r.jsx(d0,{text:m}),r.jsx("div",{className:"bkf-pips","aria-hidden":"true",children:o.pips.map((x,p)=>r.jsx("span",{className:`bkf-pip ${x.state}`,children:x.state==="secret"?"?":x.label},p))}),r.jsxs("div",{className:"bkf-stage","data-spread":l||void 0,style:{"--n":d},children:[r.jsx("div",{className:"bkf-rows","data-hidden":o.table?"1":void 0,children:n.teamIds.map(x=>{const p=a.get(x);return p?r.jsx(l0,{team:p,depth:d,r:o.rows[x]},x):null})}),r.jsx("div",{className:"bkf-tblwrap","data-on":o.table?"1":void 0,children:r.jsxs("table",{className:"bkf-table","data-cols":h.length,style:{"--n":f.length+1},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{className:"n",children:"КОМАНДА"}),h.map(x=>r.jsxs("th",{children:["Р",x.num]},x.idx)),r.jsx("th",{className:"t",children:"ИТОГО"})]})}),r.jsx("tbody",{children:f.map(x=>{const p=a.get(x.id);return r.jsxs("tr",{className:n.place.get(x.id)===1?"w":void 0,children:[r.jsx("td",{className:"n",children:r.jsxs("span",{className:"bkf-tn",children:[p&&r.jsx(Oi,{className:"bkf-tmark",icon:p.icon,color:p.color}),r.jsx(o0,{name:(p==null?void 0:p.name)??""})]})}),x.parts.slice(u.colStart,u.colEnd).map((_,S)=>r.jsx("td",{className:x.best[u.colStart+S]?"best":void 0,children:mi(_)},S)),r.jsx("td",{className:"t",children:mi(x.total)})]},x.id)})})]})})]}),r.jsx(St,{children:s})]})}function yu(n,e,t){const[i,s]=F.useState(()=>Zr(n,e)),a=F.useRef(t);return a.current=t,F.useLayoutEffect(()=>{const o=Rp(n,e);s(Zr(n,e));const c=o.frames.map(l=>window.setTimeout(()=>s(l),l.at));return c.push(window.setTimeout(()=>a.current(e),o.durationMs)),()=>c.forEach(l=>window.clearTimeout(l))},[n,e]),n.teamIds.every(o=>i.rows[o])?i:Zr(n,e)}function hc(n){return n>15?" rows-16":n>13?" rows-14":n>11?" rows-12":n>9?" rows-10":n>6?" rows-7":""}function h0({pack:n,teams:e,plan:t,gameState:i,newGame:s}){const{game_id:a,round_number:o,question_index:c}=i,l=au(i),d=(l==null?void 0:l.epoch)??0,u=Np(t),f=F.useMemo(()=>t,[u]),h=Pp(f,c),m=!!(l!=null&&l.auto),g=(l==null?void 0:l.gapSec)??15,M=Hd(),[x,p]=F.useState(null),_=F.useCallback(T=>p({step:T,sig:u,at:bt()}),[u]);F.useEffect(()=>{p(null)},[h,u]),F.useEffect(()=>{var z,Y;if(!x||x.step!==h||x.sig!==u)return;const T=Lp(f,h,m);if(T.kind!=="auto")return;const I=((z=f.steps[h])==null?void 0:z.kind)==="race"&&((Y=f.steps[h+1])==null?void 0:Y.kind)==="veil"?T.delayMs:g*1e3,L=Math.max(x.at,bt());let C,D=!1;const O=()=>{const W=Fp(L,I,bt());if(W>0){C=setTimeout(O,Math.min(W,1e3));return}cu({game_id:a,round_number:o,question_index:c,phase:"finale",finaleEpoch:d},h+1,()=>D).catch(nt)};return C=setTimeout(O,Math.min(I,1e3)),()=>{D=!0,clearTimeout(C)}},[f,u,x,h,c,m,g,a,o,d]);const S=F.useRef(0),w=ou(i),A=f.steps.length-1,y=Ip(f,h),E=Dp(f,h,(x==null?void 0:x.step)===h&&x.sig===u),b=r.jsxs(r.Fragment,{children:[h<A&&r.jsx("button",{className:"ghost",onClick:()=>{confirm("Пропустить анимацию и сразу показать итоговую таблицу?")&&Ja({...w,question_index:void 0},A).catch(nt)},children:"⏭ Закончить сразу"}),y&&r.jsx("button",{onClick:()=>{if(E&&Date.now()-S.current>6e3){S.current=Date.now(),M.show("Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.");return}Ja(w,h+1).catch(nt)},children:y}),h>=A&&s,r.jsx(Vd,{text:M.text})]});return n.theme!=="ny_book"?r.jsx(f0,{pack:n,plan:f,step:h,onDone:_,teams:e,actions:b}):r.jsx(u0,{plan:f,step:h,onDone:_,actions:b,teams:e.map(T=>({id:T.id,name:T.name,color:T.color,icon:T.icon}))})}function f0({pack:n,teams:e,plan:t,step:i,onDone:s,actions:a}){var w,A;const o=yu(t,i,s),c=n.theme!=="theatre"&&!Tt(n.theme),l=fu(t.finalOrder.length,t.table.cols.length,c&&o.table),d=rn([t,o,l.page],{minScale:.3}),u=(A=(w=Object.values(o.rows).find(y=>{var E;return!y.drum&&((E=y.delta)==null?void 0:E.sub)}))==null?void 0:w.delta)==null?void 0:A.sub,f=o.label||(o.flash?t.finalOrder.filter(y=>t.place.get(y)===1).length>1?"Победители игры":"Победитель игры":u?`Тайный победитель · ${u}`:"Тайный победитель"),h=y=>Math.round(y*100)/100,m=new Map(e.map(y=>[y.id,y])),g=o.table?t.finalOrder:[...t.teamIds].sort((y,E)=>o.rows[y].slot-o.rows[E].slot),M=g.flatMap(y=>{var L;const E=m.get(y);if(!E)return[];const b=o.rows[y],T=o.table?t.place.get(y):b.rank,I=o.table?t.total.get(y):b.score;return[{team:E,place:T??0,total:h(I??0),shared:o.table&&g.some(C=>C!==y&&t.place.get(C)===T),delta:b.drum?"…":((L=b.delta)==null?void 0:L.text)??"",hidden:I==null}]}),x=new Map((o.table?t.table.rows:[]).map(y=>[y.id,t.scoredIdx.reduce((E,b,T)=>(E[b]=h(y.parts[T]),E),[])])),p=r.jsx(St,{children:a});if(n.theme==="theatre")return o.table?r.jsxs(r.Fragment,{children:[r.jsx(lc,{rows:M,scores:x,pack:n,revealed:M.length}),p]}):r.jsxs(r.Fragment,{children:[r.jsx(Jt,{title:"Финал игры",label:f,children:r.jsx("section",{className:"th-fin-scene th-fin-board",children:r.jsxs("table",{ref:d,className:"th-fin-table th-secret-live",style:{"--th-fin-rows":Math.max(5,M.length)},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{className:"th-fin-place",children:"Место"}),r.jsx("th",{className:"th-fin-name",children:"Команда"}),r.jsx("th",{children:"Баллы"}),r.jsx("th",{children:"Итого"})]})}),r.jsx("tbody",{children:M.map(y=>r.jsxs("tr",{className:"th-fin-line","data-place":y.place,children:[r.jsx("td",{className:"th-fin-place",children:y.place||"·"}),r.jsx("td",{className:"th-fin-name",children:y.team.name}),r.jsx("td",{children:y.delta}),r.jsx("td",{children:y.hidden?"?":y.total})]},y.team.id))})]})})}),p]});if(Tt(n.theme)){const y=o.table?t.scoredIdx:[],E=dc(M,x,y,Wn);return r.jsxs(r.Fragment,{children:[r.jsx(uc,{reveal:E.length,flipKey:null,view:{kind:"final",title:"Финал игры",sub:f,flip:!1,cols:y.map(b=>Ft(n,b)),rows:E.map((b,T)=>({...b,secret:o.table?void 0:{hidden:M[T].hidden,delta:M[T].delta}}))}}),p]})}const _=o.table?M.slice(l.rowStart,l.rowEnd):M,S=t.table.cols.slice(l.colStart,l.colEnd);return r.jsxs("div",{className:"host-screen grid-bg fin-screen secret-results",children:[r.jsxs("div",{className:"mono-tag",children:[f,o.table&&l.count>1&&` · ${l.page+1} / ${l.count}`]}),r.jsx("div",{className:"fin-breakdown",children:r.jsx("div",{className:"fin-table-wrap",children:r.jsxs("table",{ref:d,className:`fin-table${hc(_.length)}`,style:{"--half":Math.ceil(_.length/2)},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),o.table?S.map(y=>r.jsxs("th",{children:["Р",y.num]},y.idx)):r.jsx("th",{children:"Баллы"}),r.jsx("th",{children:"Σ"})]})}),r.jsx("tbody",{children:_.map(y=>r.jsxs("tr",{className:`fin-row is-in${y.place===1?" fin-first":""}`,style:{"--tc":y.team.color},children:[r.jsx("td",{className:"fin-pos",children:y.place||"·"}),r.jsx("td",{className:"secret-name",children:r.jsx("span",{className:"sb-name",children:y.team.name})}),o.table?S.map(E=>{var b;return r.jsx("td",{children:(b=x.get(y.team.id))==null?void 0:b[E.idx]},E.idx)}):r.jsx("td",{children:y.delta}),r.jsx("td",{children:r.jsx("b",{children:y.hidden?"?":y.total})})]},y.team.id))})]})})}),p]})}function bu(n,e=!0){var i,s;const t=((i=n.settings)==null?void 0:i.finale_music)??((s=n.settings)==null?void 0:s.bg_music);F.useEffect(()=>{if(!e||!t)return;let a,o=!1;const c=()=>{if(o||document.hidden||a&&!a.paused)return;a||(a=Rn(),a.src=rt(t),a.loop=!0,a.volume=.55);const d=a;d.play().then(()=>{o&&d.pause()}).catch(()=>{})},l=Vh(()=>{o=!0});return document.addEventListener("visibilitychange",c),c(),()=>{o=!0,document.removeEventListener("visibilitychange",c),l(),a&&ec(a)}},[t,e])}const p0={1:["#f6d56a","#b8861b","#7b5410"],2:["#eef2f6","#9aa7b4","#5b6671"],3:["#ecae7a","#a8612c","#6b3a17"]};function fc({place:n}){const[e,t,i]=p0[n],s=`fm${n}`;let a="";for(let o=0;o<10;o++){const c=o*Math.PI/5-Math.PI/2,l=o%2?7:17;a+=`${o?"L":"M"}${(50+Math.cos(c)*l).toFixed(1)} ${(54+Math.sin(c)*l).toFixed(1)}`}return r.jsxs("svg",{className:`fin-medal m${n}`,viewBox:"0 0 100 124","aria-hidden":"true",children:[r.jsx("defs",{children:r.jsxs("radialGradient",{id:s,cx:"35%",cy:"30%",children:[r.jsx("stop",{offset:"0",stopColor:e}),r.jsx("stop",{offset:".6",stopColor:t}),r.jsx("stop",{offset:"1",stopColor:i})]})}),r.jsx("path",{d:"M30 56 L18 120 L40 108 L50 123 L60 108 L82 120 L70 56Z",fill:"#b3263a",stroke:"#7a1626",strokeWidth:"2"}),r.jsx("circle",{cx:"50",cy:"48",r:"40",fill:`url(#${s})`,stroke:i,strokeWidth:"3"}),r.jsx("circle",{cx:"50",cy:"48",r:"31",fill:"none",stroke:"rgba(255,255,255,.55)",strokeWidth:"2"}),r.jsx("path",{d:`${a}Z`,transform:"translate(0 -6)",fill:"rgba(255,255,255,.92)"})]})}const dl=["🥇","🥈","🥉"];function Qa({theme:n,place:e}){return n==="classic"?r.jsx(m0,{place:e}):n==="potter"?r.jsx(g0,{place:e}):n==="new_year"?r.jsx(x0,{place:e}):n==="ny_book"?r.jsx(fc,{place:e>=1&&e<=3?e:3}):r.jsx("span",{className:"award-emoji",children:dl[e-1]??dl[2]})}function m0({place:n}){return r.jsxs("div",{className:`award-hex p${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"ah-orbit"}),r.jsx("span",{className:"ah-face",children:r.jsx("b",{children:n})})]})}function x0({place:n}){return r.jsxs("div",{className:`award-bauble p${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"ab-cap"}),r.jsxs("span",{className:"ab-ball",children:[r.jsx("span",{className:"ab-shine"}),r.jsx("b",{children:n})]})]})}function g0({place:n}){return r.jsxs("div",{className:`award-merlin p${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"am-ribbon"}),r.jsxs("span",{className:"am-disc",children:[r.jsx("span",{className:"am-shine"}),r.jsx("b",{children:n})]})]})}function Ar({theme:n}){return n==="new_year"?r.jsx("div",{className:"title-deco",children:"🎄 ❄ 🎁 ❄ 🎄"}):n==="potter"?r.jsx("div",{className:"title-deco mg-glow",children:"✧ ◆ ✦ ◆ ✧"}):null}function _0(n){const e=n.join(" ").split(/\s+/).filter(Boolean);return Math.min(20,e.reduce((t,i)=>Math.max(t,i.length),0))}const Tn=F.forwardRef(function({theme:e,lines:t},i){const s=_0(t),a=t.join(`
`),o=Vf(a,e==="classic"),c=e==="classic"?o.split(`
`):t;if(e!=="new_year")return r.jsx("h1",{ref:i,className:"neon-title title-anim","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((d,u)=>r.jsxs("span",{style:u===t.length-1&&t.length>1?{color:"var(--accent)"}:{},children:[c[u]??d,r.jsx("br",{})]},u))});let l=0;return r.jsx("h1",{ref:i,className:"neon-title","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((d,u)=>r.jsx("span",{style:{display:"block"},children:[...d].map((f,h)=>f===" "?r.jsx("span",{children:" "},h):r.jsx("span",{className:"ny-letter",style:{animationDelay:`${.06*l++}s`},children:f},h))},u))})});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pc="185",v0=0,ul=1,M0=2,mr=1,y0=2,_s=3,qn=0,Vt=1,En=2,Nn=0,ki=1,xi=2,hl=3,fl=4,b0=5,ri=100,w0=101,S0=102,E0=103,T0=104,A0=200,R0=201,C0=202,N0=203,eo=204,to=205,P0=206,L0=207,I0=208,D0=209,F0=210,U0=211,O0=212,B0=213,k0=214,no=0,io=1,so=2,$i=3,ro=4,ao=5,oo=6,co=7,wu=0,j0=1,z0=2,mn=0,Su=1,Eu=2,Tu=3,Au=4,Ru=5,Cu=6,Nu=7,Pu=300,gi=301,Xi=302,ta=303,na=304,Br=306,lo=1e3,An=1001,uo=1002,Pt=1003,G0=1004,ks=1005,Ut=1006,ia=1007,li=1008,qt=1009,Lu=1010,Iu=1011,Es=1012,mc=1013,_n=1014,fn=1015,Ln=1016,xc=1017,gc=1018,Ts=1020,Du=35902,Fu=35899,Uu=1021,Ou=1022,sn=1023,In=1026,di=1027,Bu=1028,_c=1029,_i=1030,vc=1031,Mc=1033,xr=33776,gr=33777,_r=33778,vr=33779,ho=35840,fo=35841,po=35842,mo=35843,xo=36196,go=37492,_o=37496,vo=37488,Mo=37489,Rr=37490,yo=37491,bo=37808,wo=37809,So=37810,Eo=37811,To=37812,Ao=37813,Ro=37814,Co=37815,No=37816,Po=37817,Lo=37818,Io=37819,Do=37820,Fo=37821,Uo=36492,Oo=36494,Bo=36495,ko=36283,jo=36284,Cr=36285,zo=36286,H0=3200,Go=0,V0=1,Vn="",Zt="srgb",Nr="srgb-linear",Pr="linear",it="srgb",wi=7680,pl=519,W0=512,$0=513,X0=514,yc=515,q0=516,Y0=517,bc=518,K0=519,ml=35044,xl="300 es",pn=2e3,As=2001;function Z0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function J0(){const n=Lr("canvas");return n.style.display="block",n}const gl={};function _l(...n){const e="THREE."+n.shift();console.log(e,...n)}function ku(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=ku(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=ku(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){const e=n.join(" ");e in gl||(gl[e]=!0,ke(...n))}function Q0(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const ex={[no]:io,[so]:oo,[ro]:co,[$i]:ao,[io]:no,[oo]:so,[co]:ro,[ao]:$i};class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,Ho=180/Math.PI;function Ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function tx(n,e){return(n%e+e)%e}function ra(n,e,t){return(1-t)*n+t*e}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Fc=class Fc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*s+e.x,this.y=a*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fc.prototype.isVector2=!0;let Ke=Fc;class Ji{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,o,c){let l=i[s+0],d=i[s+1],u=i[s+2],f=i[s+3],h=a[o+0],m=a[o+1],g=a[o+2],M=a[o+3];if(f!==M||l!==h||d!==m||u!==g){let x=l*h+d*m+u*g+f*M;x<0&&(h=-h,m=-m,g=-g,M=-M,x=-x);let p=1-c;if(x<.9995){const _=Math.acos(x),S=Math.sin(_);p=Math.sin(p*_)/S,c=Math.sin(c*_)/S,l=l*p+h*c,d=d*p+m*c,u=u*p+g*c,f=f*p+M*c}else{l=l*p+h*c,d=d*p+m*c,u=u*p+g*c,f=f*p+M*c;const _=1/Math.sqrt(l*l+d*d+u*u+f*f);l*=_,d*=_,u*=_,f*=_}}e[t]=l,e[t+1]=d,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,a,o){const c=i[s],l=i[s+1],d=i[s+2],u=i[s+3],f=a[o],h=a[o+1],m=a[o+2],g=a[o+3];return e[t]=c*g+u*f+l*m-d*h,e[t+1]=l*g+u*h+d*f-c*m,e[t+2]=d*g+u*m+c*h-l*f,e[t+3]=u*g-c*f-l*h-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,o=e._order,c=Math.cos,l=Math.sin,d=c(i/2),u=c(s/2),f=c(a/2),h=l(i/2),m=l(s/2),g=l(a/2);switch(o){case"XYZ":this._x=h*u*f+d*m*g,this._y=d*m*f-h*u*g,this._z=d*u*g+h*m*f,this._w=d*u*f-h*m*g;break;case"YXZ":this._x=h*u*f+d*m*g,this._y=d*m*f-h*u*g,this._z=d*u*g-h*m*f,this._w=d*u*f+h*m*g;break;case"ZXY":this._x=h*u*f-d*m*g,this._y=d*m*f+h*u*g,this._z=d*u*g+h*m*f,this._w=d*u*f-h*m*g;break;case"ZYX":this._x=h*u*f-d*m*g,this._y=d*m*f+h*u*g,this._z=d*u*g-h*m*f,this._w=d*u*f+h*m*g;break;case"YZX":this._x=h*u*f+d*m*g,this._y=d*m*f+h*u*g,this._z=d*u*g-h*m*f,this._w=d*u*f-h*m*g;break;case"XZY":this._x=h*u*f-d*m*g,this._y=d*m*f-h*u*g,this._z=d*u*g+h*m*f,this._w=d*u*f+h*m*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],o=t[1],c=t[5],l=t[9],d=t[2],u=t[6],f=t[10],h=i+c+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-d)*m,this._z=(o-s)*m}else if(i>c&&i>f){const m=2*Math.sqrt(1+i-c-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(a+d)/m}else if(c>f){const m=2*Math.sqrt(1+c-i-f);this._w=(a-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-c);this._w=(o-s)/m,this._x=(a+d)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,o=e._w,c=t._x,l=t._y,d=t._z,u=t._w;return this._x=i*u+o*c+s*d-a*l,this._y=s*u+o*l+a*c-i*d,this._z=a*u+o*d+i*l-s*c,this._w=o*u-i*c-s*l-a*d,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,a=-a,o=-o,c=-c);let l=1-t;if(c<.9995){const d=Math.acos(c),u=Math.sin(d);l=Math.sin(l*d)/u,t=Math.sin(t*d)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Uc=class Uc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,o=e.y,c=e.z,l=e.w,d=2*(o*s-c*i),u=2*(c*t-a*s),f=2*(a*i-o*t);return this.x=t+l*d+o*f-c*u,this.y=i+l*u+c*d-a*f,this.z=s+l*f+a*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-a*c,this.y=a*o-i*l,this.z=i*c-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uc.prototype.isVector3=!0;let J=Uc;const aa=new J,vl=new Ji,Oc=class Oc{constructor(e,t,i,s,a,o,c,l,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,c,l,d)}set(e,t,i,s,a,o,c,l,d){const u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,o=i[0],c=i[3],l=i[6],d=i[1],u=i[4],f=i[7],h=i[2],m=i[5],g=i[8],M=s[0],x=s[3],p=s[6],_=s[1],S=s[4],w=s[7],A=s[2],y=s[5],E=s[8];return a[0]=o*M+c*_+l*A,a[3]=o*x+c*S+l*y,a[6]=o*p+c*w+l*E,a[1]=d*M+u*_+f*A,a[4]=d*x+u*S+f*y,a[7]=d*p+u*w+f*E,a[2]=h*M+m*_+g*A,a[5]=h*x+m*S+g*y,a[8]=h*p+m*w+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8];return t*o*u-t*c*d-i*a*u+i*c*l+s*a*d-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8],f=u*o-c*d,h=c*l-u*a,m=d*a-o*l,g=t*f+i*h+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=f*M,e[1]=(s*d-u*i)*M,e[2]=(c*i-s*o)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*a-c*t)*M,e[6]=m*M,e[7]=(i*l-d*t)*M,e[8]=(o*t-i*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,o,c){const l=Math.cos(a),d=Math.sin(a);return this.set(i*l,i*d,-i*(l*o+d*c)+o+e,-s*d,s*l,-s*(-d*o+l*c)+c+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oa.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;let ze=Oc;const oa=new ze,Ml=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nx(){const n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===it&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ji("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ji("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Pr,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const qe=nx();function Pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Si;class ix{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Si===void 0&&(Si=Lr("canvas")),Si.width=e.width,Si.height=e.height;const s=Si.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Si}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Pn(a[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pn(t[i]/255)*255):t[i]=Pn(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sx=0;class wc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?a.push(ca(s[o].image)):a.push(ca(s[o]))}else a=ca(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ix.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let rx=0;const la=new J;class Ot extends Mi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=An,s=An,a=Ut,o=li,c=sn,l=qt,d=Ot.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ns(),this.name="",this.source=new wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Pu;Ot.DEFAULT_ANISOTROPY=1;const Bc=class Bc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,d=l[0],u=l[4],f=l[8],h=l[1],m=l[5],g=l[9],M=l[2],x=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(g+x)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(d+1)/2,w=(m+1)/2,A=(p+1)/2,y=(u+h)/4,E=(f+M)/4,b=(g+x)/4;return S>w&&S>A?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=y/i,a=E/i):w>A?w<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),i=y/s,a=b/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=E/a,s=b/a),this.set(i,s,a,t),this}let _=Math.sqrt((x-g)*(x-g)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(f-M)/_,this.z=(h-u)/_,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bc.prototype.isVector4=!0;let pt=Bc;class ax extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},a=new Ot(s),o=i.count;for(let c=0;c<o;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends ax{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ju extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ox extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ur=class Ur{constructor(e,t,i,s,a,o,c,l,d,u,f,h,m,g,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,c,l,d,u,f,h,m,g,M,x)}set(e,t,i,s,a,o,c,l,d,u,f,h,m,g,M,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=o,p[9]=c,p[13]=l,p[2]=d,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=g,p[11]=M,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ur().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ei.setFromMatrixColumn(e,0).length(),a=1/Ei.setFromMatrixColumn(e,1).length(),o=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),d=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const h=o*u,m=o*f,g=c*u,M=c*f;t[0]=l*u,t[4]=-l*f,t[8]=d,t[1]=m+g*d,t[5]=h-M*d,t[9]=-c*l,t[2]=M-h*d,t[6]=g+m*d,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*f,g=d*u,M=d*f;t[0]=h+M*c,t[4]=g*c-m,t[8]=o*d,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=m*c-g,t[6]=M+h*c,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*f,g=d*u,M=d*f;t[0]=h-M*c,t[4]=-o*f,t[8]=g+m*c,t[1]=m+g*c,t[5]=o*u,t[9]=M-h*c,t[2]=-o*d,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*f,g=c*u,M=c*f;t[0]=l*u,t[4]=g*d-m,t[8]=h*d+M,t[1]=l*f,t[5]=M*d+h,t[9]=m*d-g,t[2]=-d,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*d,g=c*l,M=c*d;t[0]=l*u,t[4]=M-h*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-d*u,t[6]=m*f+g,t[10]=h-M*f}else if(e.order==="XZY"){const h=o*l,m=o*d,g=c*l,M=c*d;t[0]=l*u,t[4]=-f,t[8]=d*u,t[1]=h*f+M,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=c*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cx,e,lx)}lookAt(e,t,i){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Bn.crossVectors(i,$t),Bn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Bn.crossVectors(i,$t)),Bn.normalize(),js.crossVectors($t,Bn),s[0]=Bn.x,s[4]=js.x,s[8]=$t.x,s[1]=Bn.y,s[5]=js.y,s[9]=$t.y,s[2]=Bn.z,s[6]=js.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,o=i[0],c=i[4],l=i[8],d=i[12],u=i[1],f=i[5],h=i[9],m=i[13],g=i[2],M=i[6],x=i[10],p=i[14],_=i[3],S=i[7],w=i[11],A=i[15],y=s[0],E=s[4],b=s[8],T=s[12],I=s[1],L=s[5],C=s[9],D=s[13],O=s[2],z=s[6],Y=s[10],W=s[14],ne=s[3],Z=s[7],he=s[11],pe=s[15];return a[0]=o*y+c*I+l*O+d*ne,a[4]=o*E+c*L+l*z+d*Z,a[8]=o*b+c*C+l*Y+d*he,a[12]=o*T+c*D+l*W+d*pe,a[1]=u*y+f*I+h*O+m*ne,a[5]=u*E+f*L+h*z+m*Z,a[9]=u*b+f*C+h*Y+m*he,a[13]=u*T+f*D+h*W+m*pe,a[2]=g*y+M*I+x*O+p*ne,a[6]=g*E+M*L+x*z+p*Z,a[10]=g*b+M*C+x*Y+p*he,a[14]=g*T+M*D+x*W+p*pe,a[3]=_*y+S*I+w*O+A*ne,a[7]=_*E+S*L+w*z+A*Z,a[11]=_*b+S*C+w*Y+A*he,a[15]=_*T+S*D+w*W+A*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],o=e[1],c=e[5],l=e[9],d=e[13],u=e[2],f=e[6],h=e[10],m=e[14],g=e[3],M=e[7],x=e[11],p=e[15],_=l*m-d*h,S=c*m-d*f,w=c*h-l*f,A=o*m-d*u,y=o*h-l*u,E=o*f-c*u;return t*(M*_-x*S+p*w)-i*(g*_-x*A+p*y)+s*(g*S-M*A+p*E)-a*(g*w-M*y+x*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],u=e[10];return t*(o*u-c*d)-i*(a*u-c*l)+s*(a*d-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8],f=e[9],h=e[10],m=e[11],g=e[12],M=e[13],x=e[14],p=e[15],_=t*c-i*o,S=t*l-s*o,w=t*d-a*o,A=i*l-s*c,y=i*d-a*c,E=s*d-a*l,b=u*M-f*g,T=u*x-h*g,I=u*p-m*g,L=f*x-h*M,C=f*p-m*M,D=h*p-m*x,O=_*D-S*C+w*L+A*I-y*T+E*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/O;return e[0]=(c*D-l*C+d*L)*z,e[1]=(s*C-i*D-a*L)*z,e[2]=(M*E-x*y+p*A)*z,e[3]=(h*y-f*E-m*A)*z,e[4]=(l*I-o*D-d*T)*z,e[5]=(t*D-s*I+a*T)*z,e[6]=(x*w-g*E-p*S)*z,e[7]=(u*E-h*w+m*S)*z,e[8]=(o*C-c*I+d*b)*z,e[9]=(i*I-t*C-a*b)*z,e[10]=(g*y-M*w+p*_)*z,e[11]=(f*w-u*y-m*_)*z,e[12]=(c*T-o*L-l*b)*z,e[13]=(t*L-i*T+s*b)*z,e[14]=(M*S-g*A-x*_)*z,e[15]=(u*A-f*S+h*_)*z,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,o=e.x,c=e.y,l=e.z,d=a*o,u=a*c;return this.set(d*o+i,d*c-s*l,d*l+s*c,0,d*c+s*l,u*c+i,u*l-s*o,0,d*l-s*c,u*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,o){return this.set(1,i,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,o=t._y,c=t._z,l=t._w,d=a+a,u=o+o,f=c+c,h=a*d,m=a*u,g=a*f,M=o*u,x=o*f,p=c*f,_=l*d,S=l*u,w=l*f,A=i.x,y=i.y,E=i.z;return s[0]=(1-(M+p))*A,s[1]=(m+w)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-w)*y,s[5]=(1-(h+p))*y,s[6]=(x+_)*y,s[7]=0,s[8]=(g+S)*E,s[9]=(x-_)*E,s[10]=(1-(h+M))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let o=Ei.set(s[0],s[1],s[2]).length();const c=Ei.set(s[4],s[5],s[6]).length(),l=Ei.set(s[8],s[9],s[10]).length();a<0&&(o=-o),Qt.copy(this);const d=1/o,u=1/c,f=1/l;return Qt.elements[0]*=d,Qt.elements[1]*=d,Qt.elements[2]*=d,Qt.elements[4]*=u,Qt.elements[5]*=u,Qt.elements[6]*=u,Qt.elements[8]*=f,Qt.elements[9]*=f,Qt.elements[10]*=f,t.setFromRotationMatrix(Qt),i.x=o,i.y=c,i.z=l,this}makePerspective(e,t,i,s,a,o,c=pn,l=!1){const d=this.elements,u=2*a/(t-e),f=2*a/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s);let g,M;if(l)g=a/(o-a),M=o*a/(o-a);else if(c===pn)g=-(o+a)/(o-a),M=-2*o*a/(o-a);else if(c===As)g=-o/(o-a),M=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=h,d[12]=0,d[1]=0,d[5]=f,d[9]=m,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,s,a,o,c=pn,l=!1){const d=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s);let g,M;if(l)g=1/(o-a),M=o/(o-a);else if(c===pn)g=-2/(o-a),M=-(o+a)/(o-a);else if(c===As)g=-1/(o-a),M=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=0,d[12]=h,d[1]=0,d[5]=f,d[9]=0,d[13]=m,d[2]=0,d[6]=0,d[10]=g,d[14]=M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ur.prototype.isMatrix4=!0;let mt=Ur;const Ei=new J,Qt=new mt,cx=new J(0,0,0),lx=new J(1,1,1),Bn=new J,js=new J,$t=new J,bl=new mt,wl=new Ji;class Yn{constructor(e=0,t=0,i=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],o=s[4],c=s[8],l=s[1],d=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(h,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,d),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dx=0;const Sl=new J,Ti=new Ji,Mn=new mt,zs=new J,rs=new J,ux=new J,hx=new Ji,El=new J(1,0,0),Tl=new J(0,1,0),Al=new J(0,0,1),Rl={type:"added"},fx={type:"removed"},Ai={type:"childadded",child:null},da={type:"childremoved",child:null};class jt extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new J,t=new Yn,i=new Ji,s=new J(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new ze}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(Al,e)}translateOnAxis(e,t){return Sl.copy(e).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(Al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zs.copy(e):zs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(rs,zs,this.up):Mn.lookAt(zs,rs,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fx),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,ux),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let d=0,u=l.length;d<u;d++){const f=l[d];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,d=this.material.length;l<d;l++)c.push(a(e.materials,this.material[l]));s.material=c}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];s.animations.push(a(e.animations,l))}}if(t){const c=o(e.geometries),l=o(e.materials),d=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),g=o(e.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(c){const l=[];for(const d in c){const u=c[d];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}jt.DEFAULT_UP=new J(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ui extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const px={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,o=null;const c=this._targetRay,l=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,i),p=this._getHandJoint(d,M);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=d.joints["index-finger-tip"],f=d.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,g=.005;d.inputState.pinching&&h>m+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&h<=m-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(px)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=tx(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=ha(o,a,e+1/3),this.g=ha(o,a,e),this.b=ha(o,a,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return qe.workingToColorSpace(Dt.copy(this),e),Math.round(Ye(Dt.r*255,0,255))*65536+Math.round(Ye(Dt.g*255,0,255))*256+Math.round(Ye(Dt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Dt.copy(this),t);const i=Dt.r,s=Dt.g,a=Dt.b,o=Math.max(i,s,a),c=Math.min(i,s,a);let l,d;const u=(c+o)/2;if(c===o)l=0,d=0;else{const f=o-c;switch(d=u<=.5?f/(o+c):f/(2-o-c),o){case i:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-i)/f+2;break;case a:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=d,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Zt){qe.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,i=Dt.g,s=Dt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Gs);const i=ra(kn.h,Gs.h,t),s=ra(kn.s,Gs.s,t),a=ra(kn.l,Gs.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new Xe;Xe.NAMES=Gu;class kr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new kr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hu extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const en=new J,yn=new J,fa=new J,bn=new J,Ri=new J,Ci=new J,Cl=new J,pa=new J,ma=new J,xa=new J,ga=new pt,_a=new pt,va=new pt;class nn{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),en.subVectors(e,t),s.cross(en);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){en.subVectors(s,t),yn.subVectors(i,t),fa.subVectors(e,t);const o=en.dot(en),c=en.dot(yn),l=en.dot(fa),d=yn.dot(yn),u=yn.dot(fa),f=o*d-c*c;if(f===0)return a.set(0,0,0),null;const h=1/f,m=(d*l-c*u)*h,g=(o*u-c*l)*h;return a.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,i,s,a,o,c,l){return this.getBarycoord(e,t,i,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bn.x),l.addScaledVector(o,bn.y),l.addScaledVector(c,bn.z),l)}static getInterpolatedAttribute(e,t,i,s,a,o){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),va.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ga,a.x),o.addScaledVector(_a,a.y),o.addScaledVector(va,a.z),o}static isFrontFacing(e,t,i,s){return en.subVectors(i,t),yn.subVectors(e,t),en.cross(yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),en.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return nn.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let o,c;Ri.subVectors(s,i),Ci.subVectors(a,i),pa.subVectors(e,i);const l=Ri.dot(pa),d=Ci.dot(pa);if(l<=0&&d<=0)return t.copy(i);ma.subVectors(e,s);const u=Ri.dot(ma),f=Ci.dot(ma);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*d;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ri,o);xa.subVectors(e,a);const m=Ri.dot(xa),g=Ci.dot(xa);if(g>=0&&m<=g)return t.copy(a);const M=m*d-l*g;if(M<=0&&d>=0&&g<=0)return c=d/(d-g),t.copy(i).addScaledVector(Ci,c);const x=u*g-m*f;if(x<=0&&f-u>=0&&m-g>=0)return Cl.subVectors(a,s),c=(f-u)/(f-u+(m-g)),t.copy(s).addScaledVector(Cl,c);const p=1/(x+M+h);return o=M*p,c=h*p,t.copy(i).addScaledVector(Ri,o).addScaledVector(Ci,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=a.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(a,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Vs.subVectors(this.max,as),Ni.subVectors(e.a,as),Pi.subVectors(e.b,as),Li.subVectors(e.c,as),jn.subVectors(Pi,Ni),zn.subVectors(Li,Pi),Zn.subVectors(Ni,Li);let t=[0,-jn.z,jn.y,0,-zn.z,zn.y,0,-Zn.z,Zn.y,jn.z,0,-jn.x,zn.z,0,-zn.x,Zn.z,0,-Zn.x,-jn.y,jn.x,0,-zn.y,zn.x,0,-Zn.y,Zn.x,0];return!Ma(t,Ni,Pi,Li,Vs)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,Ni,Pi,Li,Vs))?!1:(Ws.crossVectors(jn,zn),t=[Ws.x,Ws.y,Ws.z],Ma(t,Ni,Pi,Li,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wn=[new J,new J,new J,new J,new J,new J,new J,new J],tn=new J,Hs=new Ps,Ni=new J,Pi=new J,Li=new J,jn=new J,zn=new J,Zn=new J,as=new J,Vs=new J,Ws=new J,Jn=new J;function Ma(n,e,t,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){Jn.fromArray(n,a);const c=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),d=t.dot(Jn),u=i.dot(Jn);if(Math.max(-Math.max(l,d,u),Math.min(l,d,u))>c)return!1}return!0}const wt=new J,$s=new Ke;let mx=0;class zt extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ml,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),a=Gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Vu extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wu extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const xx=new Ps,os=new J,ya=new J;class jr{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xx.setFromPoints(e).getCenter(i);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);const t=os.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ya)),this.expandByPoint(os.copy(e.center).sub(ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let gx=0;const Kt=new mt,ba=new jt,Ii=new J,Xt=new Ps,cs=new Ps,Ct=new J;class Bt extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z0(e)?Wu:Vu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ze().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,i){return Kt.makeTranslation(e,t,i),this.applyMatrix4(Kt),this}scale(e,t,i){return Kt.makeScale(e,t,i),this.applyMatrix4(Kt),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Xt.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const c=t[a];cs.setFromBufferAttribute(c),this.morphTargetsRelative?(Ct.addVectors(Xt.min,cs.min),Xt.expandByPoint(Ct),Ct.addVectors(Xt.max,cs.max),Xt.expandByPoint(Ct)):(Xt.expandByPoint(cs.min),Xt.expandByPoint(cs.max))}Xt.getCenter(i);let s=0;for(let a=0,o=e.count;a<o;a++)Ct.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let a=0,o=t.length;a<o;a++){const c=t[a],l=this.morphTargetsRelative;for(let d=0,u=c.count;d<u;d++)Ct.fromBufferAttribute(c,d),l&&(Ii.fromBufferAttribute(e,d),Ct.add(Ii)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const c=[],l=[];for(let b=0;b<i.count;b++)c[b]=new J,l[b]=new J;const d=new J,u=new J,f=new J,h=new Ke,m=new Ke,g=new Ke,M=new J,x=new J;function p(b,T,I){d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,I),h.fromBufferAttribute(a,b),m.fromBufferAttribute(a,T),g.fromBufferAttribute(a,I),u.sub(d),f.sub(d),m.sub(h),g.sub(h);const L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(L),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(L),c[b].add(M),c[T].add(M),c[I].add(M),l[b].add(x),l[T].add(x),l[I].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let b=0,T=_.length;b<T;++b){const I=_[b],L=I.start,C=I.count;for(let D=L,O=L+C;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new J,w=new J,A=new J,y=new J;function E(b){A.fromBufferAttribute(s,b),y.copy(A);const T=c[b];S.copy(T),S.sub(A.multiplyScalar(A.dot(T))).normalize(),w.crossVectors(y,T);const L=w.dot(l[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,L)}for(let b=0,T=_.length;b<T;++b){const I=_[b],L=I.start,C=I.count;for(let D=L,O=L+C;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const s=new J,a=new J,o=new J,c=new J,l=new J,d=new J,u=new J,f=new J;if(e)for(let h=0,m=e.count;h<m;h+=3){const g=e.getX(h+0),M=e.getX(h+1),x=e.getX(h+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),u.subVectors(o,a),f.subVectors(s,a),u.cross(f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),d.fromBufferAttribute(i,x),c.add(u),l.add(u),d.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,d.x,d.y,d.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,a),f.subVectors(s,a),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(c,l){const d=c.array,u=c.itemSize,f=c.normalized,h=new d.constructor(l.length*u);let m=0,g=0;for(let M=0,x=l.length;M<x;M++){c.isInterleavedBufferAttribute?m=l[M]*c.data.stride+c.offset:m=l[M]*u;for(let p=0;p<u;p++)h[g++]=d[m++]}return new zt(h,u,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const c in s){const l=s[c],d=e(l,i);t.setAttribute(c,d)}const a=this.morphAttributes;for(const c in a){const l=[],d=a[c];for(let u=0,f=d.length;u<f;u++){const h=d[u],m=e(h,i);l.push(m)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,l=o.length;c<l;c++){const d=o[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const d=i[l];e.data.attributes[l]=d.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],u=[];for(let f=0,h=d.length;f<h;f++){const m=d[f];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const d in s){const u=s[d];this.setAttribute(d,u.clone(t))}const a=e.morphAttributes;for(const d in a){const u=[],f=a[d];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,u=o.length;d<u;d++){const f=o[d];this.addGroup(f.start,f.count,f.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let _x=0;class Qi extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=ki,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=to,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eo&&(i.blendSrc=this.blendSrc),this.blendDst!==to&&(i.blendDst=this.blendDst),this.blendEquation!==ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const o=[];for(const c in a){const l=a[c];delete l.metadata,o.push(l)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Sn=new J,wa=new J,Xs=new J,Gn=new J,Sa=new J,qs=new J,Ea=new J;class $u{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wa.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(wa);const a=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),c=Gn.dot(this.direction),l=-Gn.dot(Xs),d=Gn.lengthSq(),u=Math.abs(1-o*o);let f,h,m,g;if(u>0)if(f=o*l-c,h=o*c-l,g=a*u,f>=0)if(h>=-g)if(h<=g){const M=1/u;f*=M,h*=M,m=f*(f+o*h+2*c)+h*(o*f+h+2*l)+d}else h=a,f=Math.max(0,-(o*h+c)),m=-f*f+h*(h+2*l)+d;else h=-a,f=Math.max(0,-(o*h+c)),m=-f*f+h*(h+2*l)+d;else h<=-g?(f=Math.max(0,-(-o*a+c)),h=f>0?-a:Math.min(Math.max(-a,-l),a),m=-f*f+h*(h+2*l)+d):h<=g?(f=0,h=Math.min(Math.max(-a,-l),a),m=h*(h+2*l)+d):(f=Math.max(0,-(o*a+c)),h=f>0?a:Math.min(Math.max(-a,-l),a),m=-f*f+h*(h+2*l)+d);else h=o>0?-a:a,f=Math.max(0,-(o*h+c)),m=-f*f+h*(h+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wa).addScaledVector(Xs,h),m}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const i=Sn.dot(this.direction),s=Sn.dot(Sn)-i*i,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),c=i-o,l=i+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,o,c,l;const d=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return d>=0?(i=(e.min.x-h.x)*d,s=(e.max.x-h.x)*d):(i=(e.max.x-h.x)*d,s=(e.min.x-h.x)*d),u>=0?(a=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),f>=0?(c=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,s,a){Sa.subVectors(t,e),qs.subVectors(i,e),Ea.crossVectors(Sa,qs);let o=this.direction.dot(Ea),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Gn.subVectors(this.origin,e);const l=c*this.direction.dot(qs.crossVectors(Gn,qs));if(l<0)return null;const d=c*this.direction.dot(Sa.cross(Gn));if(d<0||l+d>o)return null;const u=-c*Gn.dot(Ea);return u<0?null:this.at(u/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xn extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nl=new mt,Qn=new $u,Ys=new jr,Pl=new J,Ks=new J,Zs=new J,Js=new J,Ta=new J,Qs=new J,Ll=new J,er=new J;class ht extends jt{constructor(e=new Bt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(a&&c){Qs.set(0,0,0);for(let l=0,d=a.length;l<d;l++){const u=c[l],f=a[l];u!==0&&(Ta.fromBufferAttribute(f,e),o?Qs.addScaledVector(Ta,u):Qs.addScaledVector(Ta.sub(t),u))}t.add(Qs)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(a),Qn.copy(e.ray).recast(e.near),!(Ys.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Ys,Pl)===null||Qn.origin.distanceToSquared(Pl)>(e.far-e.near)**2))&&(Nl.copy(a).invert(),Qn.copy(e.ray).applyMatrix4(Nl),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,i){let s;const a=this.geometry,o=this.material,c=a.index,l=a.attributes.position,d=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,h=a.groups,m=a.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,M=h.length;g<M;g++){const x=h[g],p=o[x.materialIndex],_=Math.max(x.start,m.start),S=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let w=_,A=S;w<A;w+=3){const y=c.getX(w),E=c.getX(w+1),b=c.getX(w+2);s=tr(this,p,e,i,d,u,f,y,E,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let x=g,p=M;x<p;x+=3){const _=c.getX(x),S=c.getX(x+1),w=c.getX(x+2);s=tr(this,o,e,i,d,u,f,_,S,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=h.length;g<M;g++){const x=h[g],p=o[x.materialIndex],_=Math.max(x.start,m.start),S=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let w=_,A=S;w<A;w+=3){const y=w,E=w+1,b=w+2;s=tr(this,p,e,i,d,u,f,y,E,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let x=g,p=M;x<p;x+=3){const _=x,S=x+1,w=x+2;s=tr(this,o,e,i,d,u,f,_,S,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function vx(n,e,t,i,s,a,o,c){let l;if(e.side===Vt?l=i.intersectTriangle(o,a,s,!0,c):l=i.intersectTriangle(s,a,o,e.side===qn,c),l===null)return null;er.copy(c),er.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(er);return d<t.near||d>t.far?null:{distance:d,point:er.clone(),object:n}}function tr(n,e,t,i,s,a,o,c,l,d){n.getVertexPosition(c,Ks),n.getVertexPosition(l,Zs),n.getVertexPosition(d,Js);const u=vx(n,e,t,i,Ks,Zs,Js,Ll);if(u){const f=new J;nn.getBarycoord(Ll,Ks,Zs,Js,f),s&&(u.uv=nn.getInterpolatedAttribute(s,c,l,d,f,new Ke)),a&&(u.uv1=nn.getInterpolatedAttribute(a,c,l,d,f,new Ke)),o&&(u.normal=nn.getInterpolatedAttribute(o,c,l,d,f,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:c,b:l,c:d,normal:new J,materialIndex:0};nn.getNormal(Ks,Zs,Js,h.normal),u.face=h,u.barycoord=f}return u}class Mx extends Ot{constructor(e=null,t=1,i=1,s,a,o,c,l,d=Pt,u=Pt,f,h){super(null,o,c,l,d,u,s,a,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Aa=new J,yx=new J,bx=new ze;class si{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Aa.subVectors(i,t).cross(yx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Aa),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bx.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new jr,wx=new Ke(.5,.5),nr=new J;class Sc{constructor(e=new si,t=new si,i=new si,s=new si,a=new si,o=new si){this.planes=[e,t,i,s,a,o]}set(e,t,i,s,a,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(a),c[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pn,i=!1){const s=this.planes,a=e.elements,o=a[0],c=a[1],l=a[2],d=a[3],u=a[4],f=a[5],h=a[6],m=a[7],g=a[8],M=a[9],x=a[10],p=a[11],_=a[12],S=a[13],w=a[14],A=a[15];if(s[0].setComponents(d-o,m-u,p-g,A-_).normalize(),s[1].setComponents(d+o,m+u,p+g,A+_).normalize(),s[2].setComponents(d+c,m+f,p+M,A+S).normalize(),s[3].setComponents(d-c,m-f,p-M,A-S).normalize(),i)s[4].setComponents(l,h,x,w).normalize(),s[5].setComponents(d-l,m-h,p-x,A-w).normalize();else if(s[4].setComponents(d-l,m-h,p-x,A-w).normalize(),t===pn)s[5].setComponents(d+l,m+h,p+x,A+w).normalize();else if(t===As)s[5].setComponents(l,h,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);const t=wx.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(nr.x=s.normal.x>0?e.max.x:e.min.x,nr.y=s.normal.y>0?e.max.y:e.min.y,nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zr extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Il=new mt,Vo=new $u,ir=new jr,sr=new J;class Ec extends jt{constructor(e=new Bt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere),ir.applyMatrix4(s),ir.radius+=a,e.ray.intersectsSphere(ir)===!1)return;Il.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(Il);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,d=i.index,f=i.attributes.position;if(d!==null){const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=h,M=m;g<M;g++){const x=d.getX(g);sr.fromBufferAttribute(f,x),Dl(sr,x,l,s,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=h,M=m;g<M;g++)sr.fromBufferAttribute(f,g),Dl(sr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Dl(n,e,t,i,s,a,o){const c=Vo.distanceSqToPoint(n);if(c<t){const l=new J;Vo.closestPointToPoint(n,l),l.applyMatrix4(i);const d=s.ray.origin.distanceTo(l);if(d<s.near||d>s.far)return;a.push({distance:d,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Xu extends Ot{constructor(e=[],t=gi,i,s,a,o,c,l,d,u){super(e,t,i,s,a,o,c,l,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qu extends Ot{constructor(e,t,i,s,a,o,c,l,d){super(e,t,i,s,a,o,c,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Ot{constructor(e,t,i=_n,s,a,o,c=Pt,l=Pt,d,u=In,f=1){if(u!==In&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,a,o,c,l,u,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sx extends qi{constructor(e,t=_n,i=gi,s,a,o=Pt,c=Pt,l,d=In){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,a,o,c,l,d),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yu extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vi extends Bt{constructor(e=1,t=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};const c=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],d=[],u=[],f=[];let h=0,m=0;g("z","y","x",-1,-1,i,t,e,o,a,0),g("z","y","x",1,-1,i,t,-e,o,a,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2));function g(M,x,p,_,S,w,A,y,E,b,T){const I=w/E,L=A/b,C=w/2,D=A/2,O=y/2,z=E+1,Y=b+1;let W=0,ne=0;const Z=new J;for(let he=0;he<Y;he++){const pe=he*L-D;for(let ge=0;ge<z;ge++){const Oe=ge*I-C;Z[M]=Oe*_,Z[x]=pe*S,Z[p]=O,d.push(Z.x,Z.y,Z.z),Z[M]=0,Z[x]=0,Z[p]=y>0?1:-1,u.push(Z.x,Z.y,Z.z),f.push(ge/E),f.push(1-he/b),W+=1}}for(let he=0;he<b;he++)for(let pe=0;pe<E;pe++){const ge=h+pe+z*he,Oe=h+pe+z*(he+1),ye=h+(pe+1)+z*(he+1),Be=h+(pe+1)+z*he;l.push(ge,Oe,Be),l.push(Oe,ye,Be),ne+=6}c.addGroup(m,ne,T),m+=ne,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gi extends Bt{constructor(e=1,t=1,i=1,s=32,a=1,o=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:c,thetaLength:l};const d=this;s=Math.floor(s),a=Math.floor(a);const u=[],f=[],h=[],m=[];let g=0;const M=[],x=i/2;let p=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(m,2));function _(){const w=new J,A=new J;let y=0;const E=(t-e)/i;for(let b=0;b<=a;b++){const T=[],I=b/a,L=I*(t-e)+e;for(let C=0;C<=s;C++){const D=C/s,O=D*l+c,z=Math.sin(O),Y=Math.cos(O);A.x=L*z,A.y=-I*i+x,A.z=L*Y,f.push(A.x,A.y,A.z),w.set(z,E,Y).normalize(),h.push(w.x,w.y,w.z),m.push(D,1-I),T.push(g++)}M.push(T)}for(let b=0;b<s;b++)for(let T=0;T<a;T++){const I=M[T][b],L=M[T+1][b],C=M[T+1][b+1],D=M[T][b+1];(e>0||T!==0)&&(u.push(I,L,D),y+=3),(t>0||T!==a-1)&&(u.push(L,C,D),y+=3)}d.addGroup(p,y,0),p+=y}function S(w){const A=g,y=new Ke,E=new J;let b=0;const T=w===!0?e:t,I=w===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,x*I,0),h.push(0,I,0),m.push(.5,.5),g++;const L=g;for(let C=0;C<=s;C++){const O=C/s*l+c,z=Math.cos(O),Y=Math.sin(O);E.x=T*Y,E.y=x*I,E.z=T*z,f.push(E.x,E.y,E.z),h.push(0,I,0),y.x=z*.5+.5,y.y=Y*.5*I+.5,m.push(y.x,y.y),g++}for(let C=0;C<s;C++){const D=A+C,O=L+C;w===!0?u.push(O,O+1,D):u.push(O+1,O,D),b+=3}d.addGroup(p,b,w===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tc extends Gi{constructor(e=1,t=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(0,e,t,i,s,a,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c}}static fromJSON(e){return new Tc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class es extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,o=t/2,c=Math.floor(i),l=Math.floor(s),d=c+1,u=l+1,f=e/c,h=t/l,m=[],g=[],M=[],x=[];for(let p=0;p<u;p++){const _=p*h-o;for(let S=0;S<d;S++){const w=S*f-a;g.push(w,-_,0),M.push(0,0,1),x.push(S/c),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<c;_++){const S=_+d*p,w=_+d*(p+1),A=_+1+d*(p+1),y=_+1+d*p;m.push(S,w,y),m.push(w,A,y)}this.setIndex(m),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(M,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ir extends Bt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+c,Math.PI);let d=0;const u=[],f=new J,h=new J,m=[],g=[],M=[],x=[];for(let p=0;p<=i;p++){const _=[],S=p/i,w=o+S*c,A=e*Math.cos(w),y=Math.sqrt(e*e-A*A);let E=0;p===0&&o===0?E=.5/t:p===i&&l===Math.PI&&(E=-.5/t);for(let b=0;b<=t;b++){const T=b/t,I=s+T*a;f.x=-y*Math.cos(I),f.y=A,f.z=y*Math.sin(I),g.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),x.push(T+E,1-S),_.push(d++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const S=u[p][_+1],w=u[p][_],A=u[p+1][_],y=u[p+1][_+1];(p!==0||o>0)&&m.push(S,w,y),(p!==i-1||l<Math.PI)&&m.push(w,A,y)}this.setIndex(m),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(M,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ac extends Bt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:o,thetaLength:c},i=Math.floor(i),s=Math.floor(s);const l=[],d=[],u=[],f=[],h=new J,m=new J,g=new J;for(let M=0;M<=i;M++){const x=o+M/i*c;for(let p=0;p<=s;p++){const _=p/s*a;m.x=(e+t*Math.cos(x))*Math.cos(_),m.y=(e+t*Math.cos(x))*Math.sin(_),m.z=t*Math.sin(x),d.push(m.x,m.y,m.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),g.subVectors(m,h).normalize(),u.push(g.x,g.y,g.z),f.push(p/s),f.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){const p=(s+1)*M+x-1,_=(s+1)*(M-1)+x-1,S=(s+1)*(M-1)+x,w=(s+1)*M+x;l.push(p,_,w),l.push(_,S,w)}this.setIndex(l),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Yi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Fl(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){const a=[];for(let o=0,c=s.length;o<c;o++)a[o]=s[o].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kt(n){const e={};for(let t=0;t<n.length;t++){const i=Yi(n[t]);for(const s in i)e[s]=i[s]}return e}function Fl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ex(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ku(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const Tx={clone:Yi,merge:kt};var Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cx extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ti extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nx extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Px extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zu extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ra=new mt,Ul=new J,Ol=new J;class Lx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Ol.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ol),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===As||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rr=new J,ar=new Ji,ln=new J;class Ju extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rr,ar,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rr,ar,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new J,Bl=new Ke,kl=new Ke;class Ht extends Ju{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,Bl,kl),t.subVectors(kl,Bl)}setViewOffset(e,t,i,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,d=o.fullHeight;a+=o.offsetX*s/l,t-=o.offsetY*i/d,s*=o.width/l,i*=o.height/d}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ix extends Lx{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}}class fi extends Zu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ix}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Qu extends Ju{constructor(e=-1,t=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,o=i+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,o=a+d*this.view.width,c-=u*this.view.offsetY,l=c-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class eh extends Zu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Di=-90,Fi=1;class Dx extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(Di,Fi,e,t);s.layers=this.layers,this.add(s);const a=new Ht(Di,Fi,e,t);a.layers=this.layers,this.add(a);const o=new Ht(Di,Fi,e,t);o.layers=this.layers,this.add(o);const c=new Ht(Di,Fi,e,t);c.layers=this.layers,this.add(c);const l=new Ht(Di,Fi,e,t);l.layers=this.layers,this.add(l);const d=new Ht(Di,Fi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,o,c,l]=t;for(const d of t)this.remove(d);if(e===pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,c,l,d,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Fx extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const kc=class kc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};kc.prototype.isMatrix2=!0;let jl=kc;function zl(n,e,t,i){const s=Ux(i);switch(t){case Uu:return n*e;case Bu:return n*e/s.components*s.byteLength;case _c:return n*e/s.components*s.byteLength;case _i:return n*e*2/s.components*s.byteLength;case vc:return n*e*2/s.components*s.byteLength;case Ou:return n*e*3/s.components*s.byteLength;case sn:return n*e*4/s.components*s.byteLength;case Mc:return n*e*4/s.components*s.byteLength;case xr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _r:case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(n,16)*Math.max(e,8)/4;case ho:case po:return Math.max(n,8)*Math.max(e,8)/2;case xo:case go:case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _o:case Rr:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ko:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cr:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ux(n){switch(n){case qt:case Lu:return{byteLength:1,components:1};case Es:case Iu:case Ln:return{byteLength:2,components:1};case xc:case gc:return{byteLength:2,components:4};case _n:case mc:case fn:return{byteLength:4,components:1};case Du:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function th(){let n=null,e=!1,t=null,i=null;function s(a,o){t(a,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Ox(n){const e=new WeakMap;function t(c,l){const d=c.array,u=c.usage,f=d.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,d,u),c.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,d){const u=l.array,f=l.updateRanges;if(n.bindBuffer(d,c),f.length===0)n.bufferSubData(d,0,u);else{f.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<f.length;m++){const g=f[h],M=f[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++h,f[h]=M)}f.length=h+1;for(let m=0,g=f.length;m<g;m++){const M=f[m];n.bufferSubData(d,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:s,remove:a,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,Xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Og=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,cv=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,uv=`#define TOON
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
}`,hv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,xv=`uniform float rotation;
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
}`,gv=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Bx,alphahash_pars_fragment:kx,alphamap_fragment:jx,alphamap_pars_fragment:zx,alphatest_fragment:Gx,alphatest_pars_fragment:Hx,aomap_fragment:Vx,aomap_pars_fragment:Wx,batching_pars_vertex:$x,batching_vertex:Xx,begin_vertex:qx,beginnormal_vertex:Yx,bsdfs:Kx,iridescence_fragment:Zx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,cube_uv_reflection_fragment:cg,defaultnormal_vertex:lg,displacementmap_pars_vertex:dg,displacementmap_vertex:ug,emissivemap_fragment:hg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:xg,envmap_common_pars_fragment:gg,envmap_pars_fragment:_g,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Ng,envmap_vertex:Mg,fog_vertex:yg,fog_pars_vertex:bg,fog_fragment:wg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Dg,lights_physical_fragment:Fg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:kg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Vg,map_fragment:Wg,map_pars_fragment:$g,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Zg,morphcolor_vertex:Jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:e_,morphtarget_vertex:t_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:u_,opaque_fragment:h_,packing:f_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:x_,dithering_pars_fragment:g_,roughnessmap_fragment:__,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:y_,shadowmap_vertex:b_,shadowmask_pars_fragment:w_,skinbase_vertex:S_,skinning_pars_vertex:E_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:N_,tonemapping_pars_fragment:P_,transmission_fragment:L_,transmission_pars_fragment:I_,uv_pars_fragment:D_,uv_pars_vertex:F_,uv_vertex:U_,worldpos_vertex:O_,background_vert:B_,background_frag:k_,backgroundCube_vert:j_,backgroundCube_frag:z_,cube_vert:G_,cube_frag:H_,depth_vert:V_,depth_frag:W_,distance_vert:$_,distance_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:K_,linedashed_frag:Z_,meshbasic_vert:J_,meshbasic_frag:Q_,meshlambert_vert:ev,meshlambert_frag:tv,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:av,meshphong_frag:ov,meshphysical_vert:cv,meshphysical_frag:lv,meshtoon_vert:dv,meshtoon_frag:uv,points_vert:hv,points_frag:fv,shadow_vert:pv,shadow_frag:mv,sprite_vert:xv,sprite_frag:gv},we={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},hn={basic:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:kt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:kt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Xe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:kt([we.points,we.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:kt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:kt([we.common,we.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:kt([we.sprite,we.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:kt([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:kt([we.lights,we.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};hn.physical={uniforms:kt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const or={r:0,b:0,g:0},_v=new mt,nh=new ze;nh.set(-1,0,0,0,1,0,0,0,1);function vv(n,e,t,i,s,a){const o=new Xe(0);let c=s===!0?0:1,l,d,u=null,f=0,h=null;function m(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const w=_.backgroundBlurriness>0;S=e.get(S,w)}return S}function g(_){let S=!1;const w=m(_);w===null?x(o,c):w&&w.isColor&&(x(w,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(_,S){const w=m(S);w&&(w.isCubeTexture||w.mapping===Br)?(d===void 0&&(d=new ht(new vi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Yi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=w,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(S.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(nh),d.material.toneMapped=qe.getTransfer(w.colorSpace)!==it,(u!==w||f!==w.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,u=w,f=w.version,h=n.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ht(new es(2,2),new vn({name:"BackgroundMaterial",uniforms:Yi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(w.colorSpace)!==it,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,S){_.getRGB(or,Ku(n)),t.buffers.color.setClear(or.r,or.g,or.b,S,a)}function p(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),c=S,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,x(o,c)},render:g,addToRenderList:M,dispose:p}}function Mv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let a=s,o=!1;function c(L,C,D,O,z){let Y=!1;const W=f(L,O,D,C);a!==W&&(a=W,d(a.object)),Y=m(L,O,D,z),Y&&g(L,O,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,w(L,C,D,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function d(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function f(L,C,D,O){const z=O.wireframe===!0;let Y=i[C.id];Y===void 0&&(Y={},i[C.id]=Y);const W=L.isInstancedMesh===!0?L.id:0;let ne=Y[W];ne===void 0&&(ne={},Y[W]=ne);let Z=ne[D.id];Z===void 0&&(Z={},ne[D.id]=Z);let he=Z[z];return he===void 0&&(he=h(l()),Z[z]=he),he}function h(L){const C=[],D=[],O=[];for(let z=0;z<t;z++)C[z]=0,D[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function m(L,C,D,O){const z=a.attributes,Y=C.attributes;let W=0;const ne=D.getAttributes();for(const Z in ne)if(ne[Z].location>=0){const pe=z[Z];let ge=Y[Z];if(ge===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),pe===void 0||pe.attribute!==ge||ge&&pe.data!==ge.data)return!0;W++}return a.attributesNum!==W||a.index!==O}function g(L,C,D,O){const z={},Y=C.attributes;let W=0;const ne=D.getAttributes();for(const Z in ne)if(ne[Z].location>=0){let pe=Y[Z];pe===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor));const ge={};ge.attribute=pe,pe&&pe.data&&(ge.data=pe.data),z[Z]=ge,W++}a.attributes=z,a.attributesNum=W,a.index=O}function M(){const L=a.newAttributes;for(let C=0,D=L.length;C<D;C++)L[C]=0}function x(L){p(L,0)}function p(L,C){const D=a.newAttributes,O=a.enabledAttributes,z=a.attributeDivisors;D[L]=1,O[L]===0&&(n.enableVertexAttribArray(L),O[L]=1),z[L]!==C&&(n.vertexAttribDivisor(L,C),z[L]=C)}function _(){const L=a.newAttributes,C=a.enabledAttributes;for(let D=0,O=C.length;D<O;D++)C[D]!==L[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function S(L,C,D,O,z,Y,W){W===!0?n.vertexAttribIPointer(L,C,D,z,Y):n.vertexAttribPointer(L,C,D,O,z,Y)}function w(L,C,D,O){M();const z=O.attributes,Y=D.getAttributes(),W=C.defaultAttributeValues;for(const ne in Y){const Z=Y[ne];if(Z.location>=0){let he=z[ne];if(he===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),he!==void 0){const pe=he.normalized,ge=he.itemSize,Oe=e.get(he);if(Oe===void 0)continue;const ye=Oe.buffer,Be=Oe.type,q=Oe.bytesPerElement,B=Be===n.INT||Be===n.UNSIGNED_INT||he.gpuType===mc;if(he.isInterleavedBufferAttribute){const K=he.data,ue=K.stride,Ae=he.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<Z.locationSize;ve++)p(Z.location+ve,K.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<Z.locationSize;ve++)x(Z.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let ve=0;ve<Z.locationSize;ve++)S(Z.location+ve,ge/Z.locationSize,Be,pe,ue*q,(Ae+ge/Z.locationSize*ve)*q,B)}else{if(he.isInstancedBufferAttribute){for(let K=0;K<Z.locationSize;K++)p(Z.location+K,he.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let K=0;K<Z.locationSize;K++)x(Z.location+K);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let K=0;K<Z.locationSize;K++)S(Z.location+K,ge/Z.locationSize,Be,pe,ge*q,ge/Z.locationSize*K*q,B)}}else if(W!==void 0){const pe=W[ne];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(Z.location,pe);break;case 3:n.vertexAttrib3fv(Z.location,pe);break;case 4:n.vertexAttrib4fv(Z.location,pe);break;default:n.vertexAttrib1fv(Z.location,pe)}}}}_()}function A(){T();for(const L in i){const C=i[L];for(const D in C){const O=C[D];for(const z in O){const Y=O[z];for(const W in Y)u(Y[W].object),delete Y[W];delete O[z]}}delete i[L]}}function y(L){if(i[L.id]===void 0)return;const C=i[L.id];for(const D in C){const O=C[D];for(const z in O){const Y=O[z];for(const W in Y)u(Y[W].object),delete Y[W];delete O[z]}}delete i[L.id]}function E(L){for(const C in i){const D=i[C];for(const O in D){const z=D[O];if(z[L.id]===void 0)continue;const Y=z[L.id];for(const W in Y)u(Y[W].object),delete Y[W];delete z[L.id]}}}function b(L){for(const C in i){const D=i[C],O=L.isInstancedMesh===!0?L.id:0,z=D[O];if(z!==void 0){for(const Y in z){const W=z[Y];for(const ne in W)u(W[ne].object),delete W[ne];delete z[Y]}delete D[O],Object.keys(D).length===0&&delete i[C]}}}function T(){I(),o=!0,a!==s&&(a=s,d(a.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:x,disableUnusedAttributes:_}}function yv(n,e,t){let i;function s(l){i=l}function a(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function o(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function c(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let h=0;for(let m=0;m<u;m++)h+=d[m];t.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=c}function bv(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==sn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){const b=E===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==qt&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==fn&&!b)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=l(d);u!==d&&(ke("WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,maxSamples:A,samples:y}}function wv(n){const e=this;let t=null,i=0,s=!1,a=!1;const o=new si,c=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||s;return s=h,i=f.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const g=f.clippingPlanes,M=f.clipIntersection,x=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||a&&!x)a?u(null):d();else{const _=a?0:i,S=_*4;let w=p.clippingState||null;l.value=w,w=u(g,h,S,m);for(let A=0;A!==S;++A)w[A]=t[A];p.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,m,g){const M=f!==null?f.length:0;let x=null;if(M!==0){if(x=l.value,g!==!0||x===null){const p=m+M*4,_=h.matrixWorldInverse;c.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let S=0,w=m;S!==M;++S,w+=4)o.copy(f[S]).applyMatrix4(_,c),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}const $n=4,Gl=[.125,.215,.35,.446,.526,.582],ai=20,Sv=256,ls=new Qu,Hl=new Xe;let Ca=null,Na=0,Pa=0,La=!1;const Ev=new J;class Vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:o=256,position:c=Ev}=a;Ca=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Na,Pa),this._renderer.xr.enabled=La,e.scissorTest=!1,Ui(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Ln,format:sn,colorSpace:Nr,depthBuffer:!1},s=Wl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Tv(a)),this._blurMaterial=Rv(a,e,t),this._ggxMaterial=Av(a,e,t)}return s}_compileMaterial(e){const t=new ht(new Bt,e);this._renderer.compile(t,ls)}_sceneToCubeUV(e,t,i,s,a){const l=new Ht(90,1,t,i),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,m=f.toneMapping;f.getClearColor(Hl),f.toneMapping=mn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new vi,new Xn({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,x=M.material;let p=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Hl),p=!0);for(let S=0;S<6;S++){const w=S%3;w===0?(l.up.set(0,d[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[S],a.y,a.z)):w===1?(l.up.set(0,0,d[S]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[S],a.z)):(l.up.set(0,d[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[S]));const A=this._cubeSize;Ui(s,w*A,S>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(M,l),f.render(e,l)}f.toneMapping=m,f.autoClear=h,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===gi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const a=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const c=a.uniforms;c.envMap.value=e;const l=this._cubeSize;Ui(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ls)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const l=o.uniforms,d=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(d*d-u*u),h=0+d*1.25,m=f*h,{_lodMax:g}=this,M=this._sizeLods[i],x=3*M*(i>g-$n?i-g+$n:0),p=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=g-t,Ui(a,x,p,3*M,2*M),s.setRenderTarget(a),s.render(c,ls),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-i,Ui(e,x,p,3*M,2*M),s.setRenderTarget(e),s.render(c,ls)}_blur(e,t,i,s,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",a),this._halfBlur(o,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,o,c){const l=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[s];f.material=d;const h=d.uniforms,m=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*ai-1),M=a/g,x=isFinite(a)?1+Math.floor(u*M):ai;x>ai&&ke(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ai}`);const p=[];let _=0;for(let E=0;E<ai;++E){const b=E/M,T=Math.exp(-b*b/2);p.push(T),E===0?_+=T:E<x&&(_+=2*T)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;h.envMap.value=e.texture,h.samples.value=x,h.weights.value=p,h.latitudinal.value=o==="latitudinal",c&&(h.poleAxis.value=c);const{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-i;const w=this._sizeLods[s],A=3*w*(s>S-$n?s-S+$n:0),y=4*(this._cubeSize-w);Ui(t,A,y,3*w,2*w),l.setRenderTarget(t),l.render(f,ls)}}function Tv(n){const e=[],t=[],i=[];let s=n;const a=n-$n+1+Gl.length;for(let o=0;o<a;o++){const c=Math.pow(2,s);e.push(c);let l=1/c;o>n-$n?l=Gl[o-n+$n-1]:o===0&&(l=0),t.push(l);const d=1/(c-2),u=-d,f=1+d,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,M=3,x=2,p=1,_=new Float32Array(M*g*m),S=new Float32Array(x*g*m),w=new Float32Array(p*g*m);for(let y=0;y<m;y++){const E=y%3*2/3-1,b=y>2?0:-1,T=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];_.set(T,M*g*y),S.set(h,x*g*y);const I=[y,y,y,y,y,y];w.set(I,p*g*y)}const A=new Bt;A.setAttribute("position",new zt(_,M)),A.setAttribute("uv",new zt(S,x)),A.setAttribute("faceIndex",new zt(w,p)),i.push(new ht(A,null)),s>$n&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Wl(n,e,t){const i=new xn(n,e,t);return i.texture.mapping=Br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ui(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Av(n,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Sv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gr(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Rv(n,e,t){const i=new Float32Array(ai),s=new J(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gr(),fragmentShader:`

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
	`}class ih extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),a=new vn({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Nn});a.uniforms.tEquirect.value=t;const o=new ht(s,a),c=t.minFilter;return t.minFilter===li&&(t.minFilter=Ut),new Dx(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(a)}}function Cv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?o(h):a(h)}function a(h){if(h&&h.isTexture){const m=h.mapping;if(m===ta||m===na)if(e.has(h)){const g=e.get(h).texture;return c(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const M=new ih(g.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",d),c(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){const m=h.mapping,g=m===ta||m===na,M=m===gi||m===Xi;if(g||M){let x=t.get(h);const p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Vl(n)),x=g?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{const _=h.image;return g&&_&&_.height>0||M&&_&&l(_)?(i===null&&(i=new Vl(n)),x=g?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function c(h,m){return m===ta?h.mapping=gi:m===na&&(h.mapping=Xi),h}function l(h){let m=0;const g=6;for(let M=0;M<g;M++)h[M]!==void 0&&m++;return m===g}function d(h){const m=h.target;m.removeEventListener("dispose",d);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Nv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function Pv(n,e,t,i){const s={},a=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const m=a.get(h);m&&(e.remove(m),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER)}function d(f){const h=[],m=f.index,g=f.attributes.position;let M=0;if(g===void 0)return;if(m!==null){const _=m.array;M=m.version;for(let S=0,w=_.length;S<w;S+=3){const A=_[S+0],y=_[S+1],E=_[S+2];h.push(A,y,y,E,E,A)}}else{const _=g.array;M=g.version;for(let S=0,w=_.length/3-1;S<w;S+=3){const A=S+0,y=S+1,E=S+2;h.push(A,y,y,E,E,A)}}const x=new(g.count>=65535?Wu:Vu)(h,1);x.version=M;const p=a.get(f);p&&e.remove(p),a.set(f,x)}function u(f){const h=a.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&d(f)}else d(f);return a.get(f)}return{get:c,update:l,getWireframeAttribute:u}}function Lv(n,e,t){let i;function s(f){i=f}let a,o;function c(f){a=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,a,f*o),t.update(h,i,1)}function d(f,h,m){m!==0&&(n.drawElementsInstanced(i,h,a,f*o,m),t.update(h,i,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,f,0,m);let M=0;for(let x=0;x<m;x++)M+=h[x];t.update(M,i,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=d,this.renderMultiDraw=u}function Iv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(a/3);break;case n.LINES:t.lines+=c*(a/2);break;case n.LINE_STRIP:t.lines+=c*(a-1);break;case n.LINE_LOOP:t.lines+=c*a;break;case n.POINTS:t.points+=c*a;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Dv(n,e,t){const i=new WeakMap,s=new pt;function a(o,c,l){const d=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(c);if(h===void 0||h.count!==f){let T=function(){E.dispose(),i.delete(c),c.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const m=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],_=c.morphAttributes.color||[];let S=0;m===!0&&(S=1),g===!0&&(S=2),M===!0&&(S=3);let w=c.attributes.position.count*S,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*A*4*f),E=new ju(y,w,A,f);E.type=fn,E.needsUpdate=!0;const b=S*4;for(let I=0;I<f;I++){const L=x[I],C=p[I],D=_[I],O=w*A*4*I;for(let z=0;z<L.count;z++){const Y=z*b;m===!0&&(s.fromBufferAttribute(L,z),y[O+Y+0]=s.x,y[O+Y+1]=s.y,y[O+Y+2]=s.z,y[O+Y+3]=0),g===!0&&(s.fromBufferAttribute(C,z),y[O+Y+4]=s.x,y[O+Y+5]=s.y,y[O+Y+6]=s.z,y[O+Y+7]=0),M===!0&&(s.fromBufferAttribute(D,z),y[O+Y+8]=s.x,y[O+Y+9]=s.y,y[O+Y+10]=s.z,y[O+Y+11]=D.itemSize===4?s.w:1)}}h={count:f,texture:E,size:new Ke(w,A)},i.set(c,h),c.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let M=0;M<d.length;M++)m+=d[M];const g=c.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",d)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function Fv(n,e,t,i,s){let a=new WeakMap;function o(d){const u=s.render.frame,f=d.geometry,h=e.get(d,f);if(a.get(h)!==u&&(e.update(h),a.set(h,u)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),a.get(d)!==u&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),a.set(d,u))),d.isSkinnedMesh){const m=d.skeleton;a.get(m)!==u&&(m.update(),a.set(m,u))}return h}function c(){a=new WeakMap}function l(d){const u=d.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}const Uv={[Su]:"LINEAR_TONE_MAPPING",[Eu]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Au]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function Ov(n,e,t,i,s,a){const o=new xn(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,depthTexture:s?new qi(e,t):void 0}),c=new xn(e,t,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Bt;l.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const d=new Cx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ht(l,d),f=new Qu(-1,1,1,-1,0,1);let h=null,m=null,g=!1,M,x=null,p=[],_=!1;this.setSize=function(S,w){o.setSize(S,w),c.setSize(S,w);for(let A=0;A<p.length;A++){const y=p[A];y.setSize&&y.setSize(S,w)}},this.setEffects=function(S){p=S,_=p.length>0&&p[0].isRenderPass===!0;const w=o.width,A=o.height;for(let y=0;y<p.length;y++){const E=p[y];E.setSize&&E.setSize(w,A)}},this.begin=function(S,w){if(g||S.toneMapping===mn&&p.length===0)return!1;if(x=w,w!==null){const A=w.width,y=w.height;(o.width!==A||o.height!==y)&&this.setSize(A,y)}return _===!1&&S.setRenderTarget(o),M=S.toneMapping,S.toneMapping=mn,!0},this.hasRenderPass=function(){return _},this.end=function(S,w){S.toneMapping=M,g=!0;let A=o,y=c;for(let E=0;E<p.length;E++){const b=p[E];if(b.enabled!==!1&&(b.render(S,y,A,w),b.needsSwap!==!1)){const T=A;A=y,y=T}}if(h!==S.outputColorSpace||m!==S.toneMapping){h=S.outputColorSpace,m=S.toneMapping,d.defines={},qe.getTransfer(h)===it&&(d.defines.SRGB_TRANSFER="");const E=Uv[m];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(x),S.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),c.dispose(),l.dispose(),d.dispose()}}const sh=new Ot,Wo=new qi(1,1),rh=new ju,ah=new ox,oh=new Xu,ql=[],Yl=[],Kl=new Float32Array(16),Zl=new Float32Array(9),Jl=new Float32Array(4);function ts(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=ql[s];if(a===void 0&&(a=new Float32Array(s),ql[s]=a),e!==0){i.toArray(a,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(a,c)}return a}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hr(n,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Bv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function Gv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Jl.set(i),n.uniformMatrix2fv(this.addr,!1,Jl),Rt(t,i)}}function Hv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Zl.set(i),n.uniformMatrix3fv(this.addr,!1,Zl),Rt(t,i)}}function Vv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Kl.set(i),n.uniformMatrix4fv(this.addr,!1,Kl),Rt(t,i)}}function Wv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function Yv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function Jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function Qv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Wo.compareFunction=t.isReversedDepthBuffer()?bc:yc,a=Wo):a=sh,t.setTexture2D(e||a,s)}function eM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ah,s)}function tM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||oh,s)}function nM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rh,s)}function iM(n){switch(n){case 5126:return Bv;case 35664:return kv;case 35665:return jv;case 35666:return zv;case 35674:return Gv;case 35675:return Hv;case 35676:return Vv;case 5124:case 35670:return Wv;case 35667:case 35671:return $v;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Kv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}function sM(n,e){n.uniform1fv(this.addr,e)}function rM(n,e){const t=ts(e,this.size,2);n.uniform2fv(this.addr,t)}function aM(n,e){const t=ts(e,this.size,3);n.uniform3fv(this.addr,t)}function oM(n,e){const t=ts(e,this.size,4);n.uniform4fv(this.addr,t)}function cM(n,e){const t=ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lM(n,e){const t=ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dM(n,e){const t=ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function uM(n,e){n.uniform1iv(this.addr,e)}function hM(n,e){n.uniform2iv(this.addr,e)}function fM(n,e){n.uniform3iv(this.addr,e)}function pM(n,e){n.uniform4iv(this.addr,e)}function mM(n,e){n.uniform1uiv(this.addr,e)}function xM(n,e){n.uniform2uiv(this.addr,e)}function gM(n,e){n.uniform3uiv(this.addr,e)}function _M(n,e){n.uniform4uiv(this.addr,e)}function vM(n,e,t){const i=this.cache,s=e.length,a=Hr(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wo:o=sh;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,a[c])}function MM(n,e,t){const i=this.cache,s=e.length,a=Hr(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ah,a[o])}function yM(n,e,t){const i=this.cache,s=e.length,a=Hr(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||oh,a[o])}function bM(n,e,t){const i=this.cache,s=e.length,a=Hr(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rh,a[o])}function wM(n){switch(n){case 5126:return sM;case 35664:return rM;case 35665:return aM;case 35666:return oM;case 35674:return cM;case 35675:return lM;case 35676:return dM;case 5124:case 35670:return uM;case 35667:case 35671:return hM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return xM;case 36295:return gM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return bM}}class SM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iM(t.type)}}class EM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wM(t.type)}}class TM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const c=s[a];c.setValue(e,t[c.id],i)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function Ql(n,e){n.seq.push(e),n.map[e.id]=e}function AM(n,e,t){const i=n.name,s=i.length;for(Ia.lastIndex=0;;){const a=Ia.exec(i),o=Ia.lastIndex;let c=a[1];const l=a[2]==="]",d=a[3];if(l&&(c=c|0),d===void 0||d==="["&&o+2===s){Ql(t,d===void 0?new SM(c,n,e):new EM(c,n,e));break}else{let f=t.map[c];f===void 0&&(f=new TM(c),Ql(t,f)),t=f}}}class Mr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=e.getActiveUniform(t,o),l=e.getUniformLocation(t,c.name);AM(c,l,this)}const s=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,o=t.length;a!==o;++a){const c=t[a],l=i[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function ed(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const RM=37297;let CM=0;function NM(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const td=new ze;function PM(n){qe._getMatrix(td,qe.workingColorSpace,n);const e=`mat3( ${td.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case Pr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+NM(n.getShaderSource(e),c)}else return a}function LM(n,e){const t=PM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const IM={[Su]:"Linear",[Eu]:"Reinhard",[Tu]:"Cineon",[Au]:"ACESFilmic",[Cu]:"AgX",[Nu]:"Neutral",[Ru]:"Custom"};function DM(n,e){const t=IM[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new J;function FM(){qe.getLuminanceCoefficients(cr);const n=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function OM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),o=a.name;let c=1;a.type===n.FLOAT_MAT2&&(c=2),a.type===n.FLOAT_MAT3&&(c=3),a.type===n.FLOAT_MAT4&&(c=4),t[o]={type:a.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function vs(n){return n!==""}function id(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(n){return n.replace(kM,zM)}const jM=new Map;function zM(n,e){let t=He[e];if(t===void 0){const i=jM.get(e);if(i!==void 0)t=He[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return $o(t)}const GM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(GM,HM)}function HM(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ad(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const VM={[mr]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function WM(n){return VM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $M={[gi]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE",[Br]:"ENVMAP_TYPE_CUBE_UV"};function XM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":$M[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const qM={[Xi]:"ENVMAP_MODE_REFRACTION"};function YM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const KM={[wu]:"ENVMAP_BLENDING_MULTIPLY",[j0]:"ENVMAP_BLENDING_MIX",[z0]:"ENVMAP_BLENDING_ADD"};function ZM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":KM[n.combine]||"ENVMAP_BLENDING_NONE"}function JM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function QM(n,e,t,i){const s=n.getContext(),a=t.defines;let o=t.vertexShader,c=t.fragmentShader;const l=WM(t),d=XM(t),u=YM(t),f=ZM(t),h=JM(t),m=UM(t),g=OM(a),M=s.createProgram();let x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(x=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?He.tonemapping_pars_fragment:"",t.toneMapping!==mn?DM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,LM("linearToOutputTexel",t.outputColorSpace),FM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=$o(o),o=id(o,t),o=sd(o,t),c=$o(c),c=id(c,t),c=sd(c,t),o=rd(o),c=rd(c),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=_+x+o,w=_+p+c,A=ed(s,s.VERTEX_SHADER,S),y=ed(s,s.FRAGMENT_SHADER,w);s.attachShader(M,A),s.attachShader(M,y),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(L){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(y)||"",z=C.trim(),Y=D.trim(),W=O.trim();let ne=!0,Z=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,A,y);else{const he=nd(s,A,"vertex"),pe=nd(s,y,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+he+`
`+pe)}else z!==""?ke("WebGLProgram: Program Info Log:",z):(Y===""||W==="")&&(Z=!1);Z&&(L.diagnostics={runnable:ne,programLog:z,vertexShader:{log:Y,prefix:x},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(y),b=new Mr(s,M),T=BM(s,M)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(M,RM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CM++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=y,this}let ey=0;class ty{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ny(e),t.set(e,i)),i}}class ny{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}}function iy(n){return n===_i||n===Rr||n===Cr}function sy(n,e,t,i,s,a){const o=new zu,c=new ty,l=new Set,d=[],u=new Map,f=i.logarithmicDepthBuffer;let h=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function M(b,T,I,L,C,D){const O=L.fog,z=C.geometry,Y=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ne=e.get(b.envMap||Y,W),Z=ne&&ne.mapping===Br?ne.image.height:null,he=m[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&ke("WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const pe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ge=pe!==void 0?pe.length:0;let Oe=0;z.morphAttributes.position!==void 0&&(Oe=1),z.morphAttributes.normal!==void 0&&(Oe=2),z.morphAttributes.color!==void 0&&(Oe=3);let ye,Be,q,B;if(he){const Ne=hn[he];ye=Ne.vertexShader,Be=Ne.fragmentShader}else{ye=b.vertexShader,Be=b.fragmentShader;const Ne=c.getVertexShaderStage(b),gt=c.getFragmentShaderStage(b);c.update(b,Ne,gt),q=Ne.id,B=gt.id}const K=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ae=C.isInstancedMesh===!0,ve=C.isBatchedMesh===!0,Fe=!!b.map,je=!!b.matcap,Ze=!!ne,$e=!!b.aoMap,Ve=!!b.lightMap,ut=!!b.bumpMap&&b.wireframe===!1,ft=!!b.normalMap,xt=!!b.displacementMap,vt=!!b.emissiveMap,ct=!!b.metalnessMap,xe=!!b.roughnessMap,P=b.anisotropy>0,ce=b.clearcoat>0,re=b.dispersion>0,R=b.iridescence>0,v=b.sheen>0,U=b.transmission>0,k=P&&!!b.anisotropyMap,G=ce&&!!b.clearcoatMap,Q=ce&&!!b.clearcoatNormalMap,$=ce&&!!b.clearcoatRoughnessMap,j=R&&!!b.iridescenceMap,V=R&&!!b.iridescenceThicknessMap,se=v&&!!b.sheenColorMap,de=v&&!!b.sheenRoughnessMap,ae=!!b.specularMap,oe=!!b.specularColorMap,me=!!b.specularIntensityMap,be=U&&!!b.transmissionMap,Le=U&&!!b.thicknessMap,H=!!b.gradientMap,Me=!!b.alphaMap,le=b.alphaTest>0,_e=!!b.alphaHash,Te=!!b.extensions;let fe=mn;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(fe=n.toneMapping);const Ie={shaderID:he,shaderType:b.type,shaderName:b.name,vertexShader:ye,fragmentShader:Be,defines:b.defines,customVertexShaderID:q,customFragmentShaderID:B,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:ve,batchingColor:ve&&C._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&C.instanceColor!==null,instancingMorph:Ae&&C.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Fe,matcap:je,envMap:Ze,envMapMode:Ze&&ne.mapping,envMapCubeUVHeight:Z,aoMap:$e,lightMap:Ve,bumpMap:ut,normalMap:ft,displacementMap:xt,emissiveMap:vt,normalMapObjectSpace:ft&&b.normalMapType===V0,normalMapTangentSpace:ft&&b.normalMapType===Go,packedNormalMap:ft&&b.normalMapType===Go&&iy(b.normalMap.format),metalnessMap:ct,roughnessMap:xe,anisotropy:P,anisotropyMap:k,clearcoat:ce,clearcoatMap:G,clearcoatNormalMap:Q,clearcoatRoughnessMap:$,dispersion:re,iridescence:R,iridescenceMap:j,iridescenceThicknessMap:V,sheen:v,sheenColorMap:se,sheenRoughnessMap:de,specularMap:ae,specularColorMap:oe,specularIntensityMap:me,transmission:U,transmissionMap:be,thicknessMap:Le,gradientMap:H,opaque:b.transparent===!1&&b.blending===ki&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:le,alphaHash:_e,combine:b.combine,mapUv:Fe&&g(b.map.channel),aoMapUv:$e&&g(b.aoMap.channel),lightMapUv:Ve&&g(b.lightMap.channel),bumpMapUv:ut&&g(b.bumpMap.channel),normalMapUv:ft&&g(b.normalMap.channel),displacementMapUv:xt&&g(b.displacementMap.channel),emissiveMapUv:vt&&g(b.emissiveMap.channel),metalnessMapUv:ct&&g(b.metalnessMap.channel),roughnessMapUv:xe&&g(b.roughnessMap.channel),anisotropyMapUv:k&&g(b.anisotropyMap.channel),clearcoatMapUv:G&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Q&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:V&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&g(b.sheenRoughnessMap.channel),specularMapUv:ae&&g(b.specularMap.channel),specularColorMapUv:oe&&g(b.specularColorMap.channel),specularIntensityMapUv:me&&g(b.specularIntensityMap.channel),transmissionMapUv:be&&g(b.transmissionMap.channel),thicknessMapUv:Le&&g(b.thicknessMap.channel),alphaMapUv:Me&&g(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ft||P),vertexNormals:!!z.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(Fe||Me),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||z.attributes.normal===void 0&&ft===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Fe&&b.map.isVideoTexture===!0&&qe.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&qe.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===En,flipSided:b.side===Vt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function x(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)T.push(I),T.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(p(T,b),_(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function p(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function _(b,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function S(b){const T=m[b.type];let I;if(T){const L=hn[T];I=Tx.clone(L.uniforms)}else I=b.uniforms;return I}function w(b,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new QM(n,T,b,s),d.push(I),u.set(T,I)),I}function A(b){if(--b.usedTimes===0){const T=d.indexOf(b);d[T]=d[d.length-1],d.pop(),u.delete(b.cacheKey),b.destroy()}}function y(b){c.remove(b)}function E(){c.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:A,releaseShaderCache:y,programs:d,dispose:E}}function ry(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,l){n.get(o)[c]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function ay(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function od(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cd(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function c(h,m,g,M,x,p){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:m,material:g,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:x,group:p},n[e]=_):(_.id=h.id,_.object=h,_.geometry=m,_.material=g,_.materialVariant=o(h),_.groupOrder=M,_.renderOrder=h.renderOrder,_.z=x,_.group=p),e++,_}function l(h,m,g,M,x,p){const _=c(h,m,g,M,x,p);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):t.push(_)}function d(h,m,g,M,x,p){const _=c(h,m,g,M,x,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,m,g){t.length>1&&t.sort(h||ay),i.length>1&&i.sort(m||od),s.length>1&&s.sort(m||od),g&&(t.reverse(),i.reverse(),s.reverse())}function f(){for(let h=e,m=n.length;h<m;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:d,finish:f,sort:u}}function oy(){let n=new WeakMap;function e(i,s){const a=n.get(i);let o;return a===void 0?(o=new cd,n.set(i,[o])):s>=a.length?(o=new cd,a.push(o)):o=a[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function cy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Xe};break;case"SpotLight":t={position:new J,direction:new J,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function ly(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let dy=0;function uy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hy(n){const e=new cy,t=ly(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new J);const s=new J,a=new mt,o=new mt;function c(d){let u=0,f=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,g=0,M=0,x=0,p=0,_=0,S=0,w=0,A=0,y=0,E=0;d.sort(uy);for(let T=0,I=d.length;T<I;T++){const L=d[T],C=L.color,D=L.intensity,O=L.distance;let z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_i?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=C.r*D,f+=C.g*D,h+=C.b*D;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],D);E++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,ne=t.get(L);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=L.shadow.matrix,_++}i.directional[m]=Y,m++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(C).multiplyScalar(D),Y.distance=O,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[M]=Y;const W=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,W.updateMatrices(L),L.castShadow&&y++),i.spotLightMatrix[M]=W.matrix,L.castShadow){const ne=t.get(L);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,i.spotShadow[M]=ne,i.spotShadowMap[M]=z,w++}M++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(C).multiplyScalar(D),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=Y,x++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const W=L.shadow,ne=t.get(L);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,ne.shadowCameraNear=W.camera.near,ne.shadowCameraFar=W.camera.far,i.pointShadow[g]=ne,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(D),Y.groundColor.copy(L.groundColor).multiplyScalar(D),i.hemi[p]=Y,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const b=i.hash;(b.directionalLength!==m||b.pointLength!==g||b.spotLength!==M||b.rectAreaLength!==x||b.hemiLength!==p||b.numDirectionalShadows!==_||b.numPointShadows!==S||b.numSpotShadows!==w||b.numSpotMaps!==A||b.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=M,i.rectArea.length=x,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+A-y,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=E,b.directionalLength=m,b.pointLength=g,b.spotLength=M,b.rectAreaLength=x,b.hemiLength=p,b.numDirectionalShadows=_,b.numPointShadows=S,b.numSpotShadows=w,b.numSpotMaps=A,b.numLightProbes=E,i.version=dy++)}function l(d,u){let f=0,h=0,m=0,g=0,M=0;const x=u.matrixWorldInverse;for(let p=0,_=d.length;p<_;p++){const S=d[p];if(S.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),f++}else if(S.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(S.isRectAreaLight){const w=i.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(x),o.identity(),a.copy(S.matrixWorld),a.premultiply(x),o.extractRotation(a),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const w=i.point[h];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(x),h++}else if(S.isHemisphereLight){const w=i.hemi[M];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(x),M++}}}return{setup:c,setupView:l,state:i}}function ld(n){const e=new hy(n),t=[],i=[],s=[];function a(h){f.camera=h,t.length=0,i.length=0,s.length=0}function o(h){t.push(h)}function c(h){i.push(h)}function l(h){s.push(h)}function d(){e.setup(t)}function u(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:d,setupLightsView:u,pushLight:o,pushShadow:c,pushLightProbeGrid:l}}function fy(n){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let c;return o===void 0?(c=new ld(n),e.set(s,[c])):a>=o.length?(c=new ld(n),o.push(c)):c=o[a],c}function i(){e=new WeakMap}return{get:t,dispose:i}}const py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
}`,xy=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],gy=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],dd=new mt,ds=new J,Da=new J;function _y(n,e,t){let i=new Sc;const s=new Ke,a=new Ke,o=new pt,c=new Nx,l=new Px,d={},u=t.maxTextureSize,f={[qn]:Vt,[Vt]:qn,[En]:En},h=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:py,fragmentShader:my}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ht(g,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(y,E,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===y0&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=mr);const T=n.getRenderTarget(),I=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Nn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const D=p!==this.type;D&&E.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=y.length;O<z;O++){const Y=y[O],W=Y.shadow;if(W===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ne=W.getFrameExtents();s.multiply(ne),a.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/ne.x),s.x=a.x*ne.x,W.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/ne.y),s.y=a.y*ne.y,W.mapSize.y=a.y));const Z=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===_s){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new xn(s.x,s.y,{format:_i,type:Ln,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new qi(s.x,s.y,fn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=In,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt}else Y.isPointLight?(W.map=new ih(s.x),W.map.depthTexture=new Sx(s.x,_n)):(W.map=new xn(s.x,s.y),W.map.depthTexture=new qi(s.x,s.y,_n)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=In,this.type===mr?(W.map.depthTexture.compareFunction=Z?bc:yc,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt);W.camera.updateProjectionMatrix()}const he=W.map.isWebGLCubeRenderTarget?6:1;for(let pe=0;pe<he;pe++){if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(W.map),n.clear());const ge=W.getViewport(pe);o.set(a.x*ge.x,a.y*ge.y,a.x*ge.z,a.y*ge.w),C.viewport(o)}if(Y.isPointLight){const ge=W.camera,Oe=W.matrix,ye=Y.distance||ge.far;ye!==ge.far&&(ge.far=ye,ge.updateProjectionMatrix()),ds.setFromMatrixPosition(Y.matrixWorld),ge.position.copy(ds),Da.copy(ge.position),Da.add(xy[pe]),ge.up.copy(gy[pe]),ge.lookAt(Da),ge.updateMatrixWorld(),Oe.makeTranslation(-ds.x,-ds.y,-ds.z),dd.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),W._frustum.setFromProjectionMatrix(dd,ge.coordinateSystem,ge.reversedDepth)}else W.updateMatrices(Y);i=W.getFrustum(),w(E,b,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===_s&&_(W,b),W.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(T,I,L)};function _(y,E){const b=e.update(M);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new xn(s.x,s.y,{format:_i,type:Ln})),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(E,null,b,h,M,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(E,null,b,m,M,null)}function S(y,E,b,T){let I=null;const L=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)I=L;else if(I=b.isPointLight===!0?l:c,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=I.uuid,D=E.uuid;let O=d[C];O===void 0&&(O={},d[C]=O);let z=O[D];z===void 0&&(z=I.clone(),O[D]=z,E.addEventListener("dispose",A)),I=z}if(I.visible=E.visible,I.wireframe=E.wireframe,T===_s?I.side=E.shadowSide!==null?E.shadowSide:E.side:I.side=E.shadowSide!==null?E.shadowSide:f[E.side],I.alphaMap=E.alphaMap,I.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,I.map=E.map,I.clipShadows=E.clipShadows,I.clippingPlanes=E.clippingPlanes,I.clipIntersection=E.clipIntersection,I.displacementMap=E.displacementMap,I.displacementScale=E.displacementScale,I.displacementBias=E.displacementBias,I.wireframeLinewidth=E.wireframeLinewidth,I.linewidth=E.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const C=n.properties.get(I);C.light=b}return I}function w(y,E,b,T,I){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===_s)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const D=e.update(y),O=y.material;if(Array.isArray(O)){const z=D.groups;for(let Y=0,W=z.length;Y<W;Y++){const ne=z[Y],Z=O[ne.materialIndex];if(Z&&Z.visible){const he=S(y,Z,T,I);y.onBeforeShadow(n,y,E,b,D,he,ne),n.renderBufferDirect(b,null,D,he,y,ne),y.onAfterShadow(n,y,E,b,D,he,ne)}}}else if(O.visible){const z=S(y,O,T,I);y.onBeforeShadow(n,y,E,b,D,z,null),n.renderBufferDirect(b,null,D,z,y,null),y.onAfterShadow(n,y,E,b,D,z,null)}}const C=y.children;for(let D=0,O=C.length;D<O;D++)w(C[D],E,b,T,I)}function A(y){y.target.removeEventListener("dispose",A);for(const b in d){const T=d[b],I=y.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function vy(n,e){function t(){let H=!1;const Me=new pt;let le=null;const _e=new pt(0,0,0,0);return{setMask:function(Te){le!==Te&&!H&&(n.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){H=Te},setClear:function(Te,fe,Ie,Ne,gt){gt===!0&&(Te*=Ne,fe*=Ne,Ie*=Ne),Me.set(Te,fe,Ie,Ne),_e.equals(Me)===!1&&(n.clearColor(Te,fe,Ie,Ne),_e.copy(Me))},reset:function(){H=!1,le=null,_e.set(-1,0,0,0)}}}function i(){let H=!1,Me=!1,le=null,_e=null,Te=null;return{setReversed:function(fe){if(Me!==fe){const Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Me=fe;const Ne=Te;Te=null,this.setClear(Ne)}},getReversed:function(){return Me},setTest:function(fe){fe?K(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(fe){le!==fe&&!H&&(n.depthMask(fe),le=fe)},setFunc:function(fe){if(Me&&(fe=ex[fe]),_e!==fe){switch(fe){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=fe}},setLocked:function(fe){H=fe},setClear:function(fe){Te!==fe&&(Te=fe,Me&&(fe=1-fe),n.clearDepth(fe))},reset:function(){H=!1,le=null,_e=null,Te=null,Me=!1}}}function s(){let H=!1,Me=null,le=null,_e=null,Te=null,fe=null,Ie=null,Ne=null,gt=null;return{setTest:function(lt){H||(lt?K(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(lt){Me!==lt&&!H&&(n.stencilMask(lt),Me=lt)},setFunc:function(lt,an,on){(le!==lt||_e!==an||Te!==on)&&(n.stencilFunc(lt,an,on),le=lt,_e=an,Te=on)},setOp:function(lt,an,on){(fe!==lt||Ie!==an||Ne!==on)&&(n.stencilOp(lt,an,on),fe=lt,Ie=an,Ne=on)},setLocked:function(lt){H=lt},setClear:function(lt){gt!==lt&&(n.clearStencil(lt),gt=lt)},reset:function(){H=!1,Me=null,le=null,_e=null,Te=null,fe=null,Ie=null,Ne=null,gt=null}}}const a=new t,o=new i,c=new s,l=new WeakMap,d=new WeakMap;let u={},f={},h={},m=new WeakMap,g=[],M=null,x=!1,p=null,_=null,S=null,w=null,A=null,y=null,E=null,b=new Xe(0,0,0),T=0,I=!1,L=null,C=null,D=null,O=null,z=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ne=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=ne>=2);let he=null,pe={};const ge=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ye=new pt().fromArray(ge),Be=new pt().fromArray(Oe);function q(H,Me,le,_e){const Te=new Uint8Array(4),fe=n.createTexture();n.bindTexture(H,fe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<le;Ie++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Me+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return fe}const B={};B[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),K(n.DEPTH_TEST),o.setFunc($i),ut(!1),ft(ul),K(n.CULL_FACE),$e(Nn);function K(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function ue(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Ae(H,Me){return h[H]!==Me?(n.bindFramebuffer(H,Me),h[H]=Me,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Me),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function ve(H,Me){let le=g,_e=!1;if(H){le=m.get(Me),le===void 0&&(le=[],m.set(Me,le));const Te=H.textures;if(le.length!==Te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ie=Te.length;fe<Ie;fe++)le[fe]=n.COLOR_ATTACHMENT0+fe;le.length=Te.length,_e=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,_e=!0);_e&&n.drawBuffers(le)}function Fe(H){return M!==H?(n.useProgram(H),M=H,!0):!1}const je={[ri]:n.FUNC_ADD,[w0]:n.FUNC_SUBTRACT,[S0]:n.FUNC_REVERSE_SUBTRACT};je[E0]=n.MIN,je[T0]=n.MAX;const Ze={[A0]:n.ZERO,[R0]:n.ONE,[C0]:n.SRC_COLOR,[eo]:n.SRC_ALPHA,[F0]:n.SRC_ALPHA_SATURATE,[I0]:n.DST_COLOR,[P0]:n.DST_ALPHA,[N0]:n.ONE_MINUS_SRC_COLOR,[to]:n.ONE_MINUS_SRC_ALPHA,[D0]:n.ONE_MINUS_DST_COLOR,[L0]:n.ONE_MINUS_DST_ALPHA,[U0]:n.CONSTANT_COLOR,[O0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[k0]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(H,Me,le,_e,Te,fe,Ie,Ne,gt,lt){if(H===Nn){x===!0&&(ue(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),H!==b0){if(H!==p||lt!==I){if((_!==ri||A!==ri)&&(n.blendEquation(n.FUNC_ADD),_=ri,A=ri),lt)switch(H){case ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFunc(n.ONE,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",H);break}else switch(H){case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",H);break}S=null,w=null,y=null,E=null,b.set(0,0,0),T=0,p=H,I=lt}return}Te=Te||Me,fe=fe||le,Ie=Ie||_e,(Me!==_||Te!==A)&&(n.blendEquationSeparate(je[Me],je[Te]),_=Me,A=Te),(le!==S||_e!==w||fe!==y||Ie!==E)&&(n.blendFuncSeparate(Ze[le],Ze[_e],Ze[fe],Ze[Ie]),S=le,w=_e,y=fe,E=Ie),(Ne.equals(b)===!1||gt!==T)&&(n.blendColor(Ne.r,Ne.g,Ne.b,gt),b.copy(Ne),T=gt),p=H,I=!1}function Ve(H,Me){H.side===En?ue(n.CULL_FACE):K(n.CULL_FACE);let le=H.side===Vt;Me&&(le=!le),ut(le),H.blending===ki&&H.transparent===!1?$e(Nn):$e(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),a.setMask(H.colorWrite);const _e=H.stencilWrite;c.setTest(_e),_e&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),vt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){L!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),L=H)}function ft(H){H!==v0?(K(n.CULL_FACE),H!==C&&(H===ul?n.cullFace(n.BACK):H===M0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),C=H}function xt(H){H!==D&&(W&&n.lineWidth(H),D=H)}function vt(H,Me,le){H?(K(n.POLYGON_OFFSET_FILL),(O!==Me||z!==le)&&(O=Me,z=le,o.getReversed()&&(Me=-Me),n.polygonOffset(Me,le))):ue(n.POLYGON_OFFSET_FILL)}function ct(H){H?K(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function xe(H){H===void 0&&(H=n.TEXTURE0+Y-1),he!==H&&(n.activeTexture(H),he=H)}function P(H,Me,le){le===void 0&&(he===null?le=n.TEXTURE0+Y-1:le=he);let _e=pe[le];_e===void 0&&(_e={type:void 0,texture:void 0},pe[le]=_e),(_e.type!==H||_e.texture!==Me)&&(he!==le&&(n.activeTexture(le),he=le),n.bindTexture(H,Me||B[H]),_e.type=H,_e.texture=Me)}function ce(){const H=pe[he];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function v(){try{n.texSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function U(){try{n.texSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function k(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function G(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function Q(){try{n.texStorage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function $(){try{n.texStorage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function j(){try{n.texImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function V(){try{n.texImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function se(H){return f[H]!==void 0?f[H]:n.getParameter(H)}function de(H,Me){f[H]!==Me&&(n.pixelStorei(H,Me),f[H]=Me)}function ae(H){ye.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function oe(H){Be.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Be.copy(H))}function me(H,Me){let le=d.get(Me);le===void 0&&(le=new WeakMap,d.set(Me,le));let _e=le.get(H);_e===void 0&&(_e=n.getUniformBlockIndex(Me,H.name),le.set(H,_e))}function be(H,Me){const _e=d.get(Me).get(H);l.get(Me)!==_e&&(n.uniformBlockBinding(Me,_e,H.__bindingPointIndex),l.set(Me,_e))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},he=null,pe={},h={},m=new WeakMap,g=[],M=null,x=!1,p=null,_=null,S=null,w=null,A=null,y=null,E=null,b=new Xe(0,0,0),T=0,I=!1,L=null,C=null,D=null,O=null,z=null,ye.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:K,disable:ue,bindFramebuffer:Ae,drawBuffers:ve,useProgram:Fe,setBlending:$e,setMaterial:Ve,setFlipSided:ut,setCullFace:ft,setLineWidth:xt,setPolygonOffset:vt,setScissorTest:ct,activeTexture:xe,bindTexture:P,unbindTexture:ce,compressedTexImage2D:re,compressedTexImage3D:R,texImage2D:j,texImage3D:V,pixelStorei:de,getParameter:se,updateUBOMapping:me,uniformBlockBinding:be,texStorage2D:Q,texStorage3D:$,texSubImage2D:v,texSubImage3D:U,compressedTexSubImage2D:k,compressedTexSubImage3D:G,scissor:ae,viewport:oe,reset:Le}}function My(n,e,t,i,s,a,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ke,u=new WeakMap,f=new Set;let h;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(R,v){return g?new OffscreenCanvas(R,v):Lr("canvas")}function x(R,v,U){let k=1;const G=re(R);if((G.width>U||G.height>U)&&(k=U/Math.max(G.width,G.height)),k<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(k*G.width),$=Math.floor(k*G.height);h===void 0&&(h=M(Q,$));const j=v?M(Q,$):h;return j.width=Q,j.height=$,j.getContext("2d").drawImage(R,0,0,Q,$),ke("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+Q+"x"+$+")."),j}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),R;return R}function p(R){return R.generateMipmaps}function _(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,v,U,k,G,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $;k&&($=e.get("EXT_texture_norm16"),$||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(U===n.FLOAT&&(j=n.R32F),U===n.HALF_FLOAT&&(j=n.R16F),U===n.UNSIGNED_BYTE&&(j=n.R8),U===n.UNSIGNED_SHORT&&$&&(j=$.R16_EXT),U===n.SHORT&&$&&(j=$.R16_SNORM_EXT)),v===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.R8UI),U===n.UNSIGNED_SHORT&&(j=n.R16UI),U===n.UNSIGNED_INT&&(j=n.R32UI),U===n.BYTE&&(j=n.R8I),U===n.SHORT&&(j=n.R16I),U===n.INT&&(j=n.R32I)),v===n.RG&&(U===n.FLOAT&&(j=n.RG32F),U===n.HALF_FLOAT&&(j=n.RG16F),U===n.UNSIGNED_BYTE&&(j=n.RG8),U===n.UNSIGNED_SHORT&&$&&(j=$.RG16_EXT),U===n.SHORT&&$&&(j=$.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RG8UI),U===n.UNSIGNED_SHORT&&(j=n.RG16UI),U===n.UNSIGNED_INT&&(j=n.RG32UI),U===n.BYTE&&(j=n.RG8I),U===n.SHORT&&(j=n.RG16I),U===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RGB8UI),U===n.UNSIGNED_SHORT&&(j=n.RGB16UI),U===n.UNSIGNED_INT&&(j=n.RGB32UI),U===n.BYTE&&(j=n.RGB8I),U===n.SHORT&&(j=n.RGB16I),U===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),U===n.UNSIGNED_INT&&(j=n.RGBA32UI),U===n.BYTE&&(j=n.RGBA8I),U===n.SHORT&&(j=n.RGBA16I),U===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(U===n.UNSIGNED_SHORT&&$&&(j=$.RGB16_EXT),U===n.SHORT&&$&&(j=$.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){const V=Q?Pr:qe.getTransfer(G);U===n.FLOAT&&(j=n.RGBA32F),U===n.HALF_FLOAT&&(j=n.RGBA16F),U===n.UNSIGNED_BYTE&&(j=V===it?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&$&&(j=$.RGBA16_EXT),U===n.SHORT&&$&&(j=$.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function A(R,v){let U;return R?v===null||v===_n||v===Ts?U=n.DEPTH24_STENCIL8:v===fn?U=n.DEPTH32F_STENCIL8:v===Es&&(U=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===_n||v===Ts?U=n.DEPTH_COMPONENT24:v===fn?U=n.DEPTH_COMPONENT32F:v===Es&&(U=n.DEPTH_COMPONENT16),U}function y(R,v){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Ut?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function E(R){const v=R.target;v.removeEventListener("dispose",E),T(v),v.isVideoTexture&&u.delete(v),v.isHTMLTexture&&f.delete(v)}function b(R){const v=R.target;v.removeEventListener("dispose",b),L(v)}function T(R){const v=i.get(R);if(v.__webglInit===void 0)return;const U=R.source,k=m.get(U);if(k){const G=k[v.__cacheKey];G.usedTimes--,G.usedTimes===0&&I(R),Object.keys(k).length===0&&m.delete(U)}i.remove(R)}function I(R){const v=i.get(R);n.deleteTexture(v.__webglTexture);const U=R.source,k=m.get(U);delete k[v.__cacheKey],o.memory.textures--}function L(R){const v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let G=0;G<v.__webglFramebuffer[k].length;G++)n.deleteFramebuffer(v.__webglFramebuffer[k][G]);else n.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)n.deleteFramebuffer(v.__webglFramebuffer[k]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const U=R.textures;for(let k=0,G=U.length;k<G;k++){const Q=i.get(U[k]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(U[k])}i.remove(R)}let C=0;function D(){C=0}function O(){return C}function z(R){C=R}function Y(){const R=C;return R>=s.maxTextures&&ke("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function W(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function ne(R,v){const U=i.get(R);if(R.isVideoTexture&&P(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&U.__version!==R.version){const k=R.image;if(k===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(U,R,v);return}}else R.isExternalTexture&&(U.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+v)}function Z(R,v){const U=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){ue(U,R,v);return}else R.isExternalTexture&&(U.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+v)}function he(R,v){const U=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){ue(U,R,v);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+v)}function pe(R,v){const U=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&U.__version!==R.version){Ae(U,R,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+v)}const ge={[lo]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},Oe={[Pt]:n.NEAREST,[G0]:n.NEAREST_MIPMAP_NEAREST,[ks]:n.NEAREST_MIPMAP_LINEAR,[Ut]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},ye={[W0]:n.NEVER,[K0]:n.ALWAYS,[$0]:n.LESS,[yc]:n.LEQUAL,[X0]:n.EQUAL,[bc]:n.GEQUAL,[q0]:n.GREATER,[Y0]:n.NOTEQUAL};function Be(R,v){if(v.type===fn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ut||v.magFilter===ia||v.magFilter===ks||v.magFilter===li||v.minFilter===Ut||v.minFilter===ia||v.minFilter===ks||v.minFilter===li)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ge[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ge[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ge[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Oe[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Oe[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==ks&&v.minFilter!==li||v.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function q(R,v){let U=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",E));const k=v.source;let G=m.get(k);G===void 0&&(G={},m.set(k,G));const Q=W(v);if(Q!==R.__cacheKey){G[Q]===void 0&&(G[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),G[Q].usedTimes++;const $=G[R.__cacheKey];$!==void 0&&(G[R.__cacheKey].usedTimes--,$.usedTimes===0&&I(v)),R.__cacheKey=Q,R.__webglTexture=G[Q].texture}return U}function B(R,v,U){return Math.floor(Math.floor(R/U)/v)}function K(R,v,U,k){const Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,U,k,v.data);else{Q.sort((de,ae)=>de.start-ae.start);let $=0;for(let de=1;de<Q.length;de++){const ae=Q[$],oe=Q[de],me=ae.start+ae.count,be=B(oe.start,v.width,4),Le=B(ae.start,v.width,4);oe.start<=me+1&&be===Le&&B(oe.start+oe.count-1,v.width,4)===be?ae.count=Math.max(ae.count,oe.start+oe.count-ae.start):(++$,Q[$]=oe)}Q.length=$+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),V=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let de=0,ae=Q.length;de<ae;de++){const oe=Q[de],me=Math.floor(oe.start/4),be=Math.ceil(oe.count/4),Le=me%v.width,H=Math.floor(me/v.width),Me=be,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,Le,H,Me,le,U,k,v.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function ue(R,v,U){let k=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=n.TEXTURE_3D);const G=q(R,v),Q=v.source;t.bindTexture(k,R.__webglTexture,n.TEXTURE0+U);const $=i.get(Q);if(Q.version!==$.__version||G===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const le=qe.getPrimaries(qe.workingColorSpace),_e=v.colorSpace===Vn?null:qe.getPrimaries(v.colorSpace),Te=v.colorSpace===Vn||le===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let V=x(v.image,!1,s.maxTextureSize);V=ce(v,V);const se=a.convert(v.format,v.colorSpace),de=a.convert(v.type);let ae=w(v.internalFormat,se,de,v.normalized,v.colorSpace,v.isVideoTexture);Be(k,v);let oe;const me=v.mipmaps,be=v.isVideoTexture!==!0,Le=$.__version===void 0||G===!0,H=Q.dataReady,Me=y(v,V);if(v.isDepthTexture)ae=A(v.format===di,v.type),Le&&(be?t.texStorage2D(n.TEXTURE_2D,1,ae,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,ae,V.width,V.height,0,se,de,null));else if(v.isDataTexture)if(me.length>0){be&&Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,me[0].width,me[0].height);for(let le=0,_e=me.length;le<_e;le++)oe=me[le],be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,se,de,oe.data);v.generateMipmaps=!1}else be?(Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,V.width,V.height),H&&K(v,V,se,de)):t.texImage2D(n.TEXTURE_2D,0,ae,V.width,V.height,0,se,de,V.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){be&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ae,me[0].width,me[0].height,V.depth);for(let le=0,_e=me.length;le<_e;le++)if(oe=me[le],v.format!==sn)if(se!==null)if(be){if(H)if(v.layerUpdates.size>0){const Te=zl(oe.width,oe.height,v.format,v.type);for(const fe of v.layerUpdates){const Ie=oe.data.subarray(fe*Te/oe.data.BYTES_PER_ELEMENT,(fe+1)*Te/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,fe,oe.width,oe.height,1,se,Ie)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,se,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ae,oe.width,oe.height,V.depth,0,oe.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,se,de,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ae,oe.width,oe.height,V.depth,0,se,de,oe.data)}else{be&&Le&&t.texStorage2D(n.TEXTURE_2D,Me,ae,me[0].width,me[0].height);for(let le=0,_e=me.length;le<_e;le++)oe=me[le],v.format!==sn?se!==null?be?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,oe.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,se,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ae,oe.width,oe.height,0,se,de,oe.data)}else if(v.isDataArrayTexture)if(be){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ae,V.width,V.height,V.depth),H)if(v.layerUpdates.size>0){const le=zl(V.width,V.height,v.format,v.type);for(const _e of v.layerUpdates){const Te=V.data.subarray(_e*le/V.data.BYTES_PER_ELEMENT,(_e+1)*le/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,V.width,V.height,1,se,de,Te)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,se,de,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,V.width,V.height,V.depth,0,se,de,V.data);else if(v.isData3DTexture)be?(Le&&t.texStorage3D(n.TEXTURE_3D,Me,ae,V.width,V.height,V.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,se,de,V.data)):t.texImage3D(n.TEXTURE_3D,0,ae,V.width,V.height,V.depth,0,se,de,V.data);else if(v.isFramebufferTexture){if(Le)if(be)t.texStorage2D(n.TEXTURE_2D,Me,ae,V.width,V.height);else{let le=V.width,_e=V.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,ae,le,_e,0,se,de,null),le>>=1,_e>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),V.parentNode!==le){le.appendChild(V),f.add(v),le.onpaint=_e=>{const Te=_e.changedElements;for(const fe of f)Te.includes(fe.image)&&(fe.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{const Te=n.RGBA,fe=n.RGBA,Ie=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,fe,Ie,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(be&&Le){const le=re(me[0]);t.texStorage2D(n.TEXTURE_2D,Me,ae,le.width,le.height)}for(let le=0,_e=me.length;le<_e;le++)oe=me[le],be?H&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,se,de,oe):t.texImage2D(n.TEXTURE_2D,le,ae,se,de,oe);v.generateMipmaps=!1}else if(be){if(Le){const le=re(V);t.texStorage2D(n.TEXTURE_2D,Me,ae,le.width,le.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,de,V)}else t.texImage2D(n.TEXTURE_2D,0,ae,se,de,V);p(v)&&_(k),$.__version=Q.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ae(R,v,U){if(v.image.length!==6)return;const k=q(R,v),G=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+U);const Q=i.get(G);if(G.version!==Q.__version||k===!0){t.activeTexture(n.TEXTURE0+U);const $=qe.getPrimaries(qe.workingColorSpace),j=v.colorSpace===Vn?null:qe.getPrimaries(v.colorSpace),V=v.colorSpace===Vn||$===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const se=v.isCompressedTexture||v.image[0].isCompressedTexture,de=v.image[0]&&v.image[0].isDataTexture,ae=[];for(let fe=0;fe<6;fe++)!se&&!de?ae[fe]=x(v.image[fe],!0,s.maxCubemapSize):ae[fe]=de?v.image[fe].image:v.image[fe],ae[fe]=ce(v,ae[fe]);const oe=ae[0],me=a.convert(v.format,v.colorSpace),be=a.convert(v.type),Le=w(v.internalFormat,me,be,v.normalized,v.colorSpace),H=v.isVideoTexture!==!0,Me=Q.__version===void 0||k===!0,le=G.dataReady;let _e=y(v,oe);Be(n.TEXTURE_CUBE_MAP,v);let Te;if(se){H&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Le,oe.width,oe.height);for(let fe=0;fe<6;fe++){Te=ae[fe].mipmaps;for(let Ie=0;Ie<Te.length;Ie++){const Ne=Te[Ie];v.format!==sn?me!==null?H?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ne.width,Ne.height,me,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Le,Ne.width,Ne.height,0,Ne.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ne.width,Ne.height,me,be,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Le,Ne.width,Ne.height,0,me,be,Ne.data)}}}else{if(Te=v.mipmaps,H&&Me){Te.length>0&&_e++;const fe=re(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(de){H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ae[fe].width,ae[fe].height,me,be,ae[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Le,ae[fe].width,ae[fe].height,0,me,be,ae[fe].data);for(let Ie=0;Ie<Te.length;Ie++){const gt=Te[Ie].image[fe].image;H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,gt.width,gt.height,me,be,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Le,gt.width,gt.height,0,me,be,gt.data)}}else{H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,me,be,ae[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Le,me,be,ae[fe]);for(let Ie=0;Ie<Te.length;Ie++){const Ne=Te[Ie];H?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,me,be,Ne.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Le,me,be,Ne.image[fe])}}}p(v)&&_(n.TEXTURE_CUBE_MAP),Q.__version=G.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ve(R,v,U,k,G,Q){const $=a.convert(U.format,U.colorSpace),j=a.convert(U.type),V=w(U.internalFormat,$,j,U.normalized,U.colorSpace),se=i.get(v),de=i.get(U);if(de.__renderTarget=v,!se.__hasExternalTextures){const ae=Math.max(1,v.width>>Q),oe=Math.max(1,v.height>>Q);G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?t.texImage3D(G,Q,V,ae,oe,v.depth,0,$,j,null):t.texImage2D(G,Q,V,ae,oe,0,$,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),xe(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,G,de.__webglTexture,0,ct(v)):(G===n.TEXTURE_2D||G>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,G,de.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(R,v,U){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){const k=v.depthTexture,G=k&&k.isDepthTexture?k.type:null,Q=A(v.stencilBuffer,G),$=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(v),Q,v.width,v.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(v),Q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,R)}else{const k=v.textures;for(let G=0;G<k.length;G++){const Q=k[G],$=a.convert(Q.format,Q.colorSpace),j=a.convert(Q.type),V=w(Q.internalFormat,$,j,Q.normalized,Q.colorSpace);xe(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(v),V,v.width,v.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(v),V,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,V,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(R,v,U){const k=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const G=i.get(v.depthTexture);if(G.__renderTarget=v,(!G.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k){if(G.__webglInit===void 0&&(G.__webglInit=!0,v.depthTexture.addEventListener("dispose",E)),G.__webglTexture===void 0){G.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Be(n.TEXTURE_CUBE_MAP,v.depthTexture);const se=a.convert(v.depthTexture.format),de=a.convert(v.depthTexture.type);let ae;v.depthTexture.format===In?ae=n.DEPTH_COMPONENT24:v.depthTexture.format===di&&(ae=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ae,v.width,v.height,0,se,de,null)}}else ne(v.depthTexture,0);const Q=G.__webglTexture,$=ct(v),j=k?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,V=v.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===In)xe(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,j,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,V,j,Q,0);else if(v.depthTexture.format===di)xe(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,j,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,V,j,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){const v=i.get(R),U=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const k=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){const G=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",G)};k.addEventListener("dispose",G),v.__depthDisposeCallback=G}v.__boundDepthTexture=k}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let k=0;k<6;k++)je(v.__webglFramebuffer[k],R,k);else{const k=R.texture.mipmaps;k&&k.length>0?je(v.__webglFramebuffer[0],R,0):je(v.__webglFramebuffer,R,0)}else if(U){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=n.createRenderbuffer(),Fe(v.__webglDepthbuffer[k],R,!1);else{const G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Q)}}else{const k=R.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Fe(v.__webglDepthbuffer,R,!1);else{const G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,v,U){const k=i.get(R);v!==void 0&&ve(k.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Ze(R)}function Ve(R){const v=R.texture,U=i.get(R),k=i.get(v);R.addEventListener("dispose",b);const G=R.textures,Q=R.isWebGLCubeRenderTarget===!0,$=G.length>1;if($||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=v.version,o.memory.textures++),Q){U.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer[j]=[];for(let V=0;V<v.mipmaps.length;V++)U.__webglFramebuffer[j][V]=n.createFramebuffer()}else U.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)U.__webglFramebuffer[j]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if($)for(let j=0,V=G.length;j<V;j++){const se=i.get(G[j]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&xe(R)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let j=0;j<G.length;j++){const V=G[j];U.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[j]);const se=a.convert(V.format,V.colorSpace),de=a.convert(V.type),ae=w(V.internalFormat,se,de,V.normalized,V.colorSpace,R.isXRRenderTarget===!0),oe=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,U.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(U.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),Be(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0)for(let V=0;V<v.mipmaps.length;V++)ve(U.__webglFramebuffer[j][V],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,V);else ve(U.__webglFramebuffer[j],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(v)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){for(let j=0,V=G.length;j<V;j++){const se=G[j],de=i.get(se);let ae=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,de.__webglTexture),Be(ae,se),ve(U.__webglFramebuffer,R,se,n.COLOR_ATTACHMENT0+j,ae,0),p(se)&&_(ae)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,k.__webglTexture),Be(j,v),v.mipmaps&&v.mipmaps.length>0)for(let V=0;V<v.mipmaps.length;V++)ve(U.__webglFramebuffer[V],R,v,n.COLOR_ATTACHMENT0,j,V);else ve(U.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,j,0);p(v)&&_(j),t.unbindTexture()}R.depthBuffer&&Ze(R)}function ut(R){const v=R.textures;for(let U=0,k=v.length;U<k;U++){const G=v[U];if(p(G)){const Q=S(R),$=i.get(G).__webglTexture;t.bindTexture(Q,$),_(Q),t.unbindTexture()}}}const ft=[],xt=[];function vt(R){if(R.samples>0){if(xe(R)===!1){const v=R.textures,U=R.width,k=R.height;let G=n.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(R),j=v.length>1;if(j)for(let se=0;se<v.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer);const V=R.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let se=0;se<v.length;se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(G|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(G|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const de=i.get(v[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,U,k,0,0,U,k,G,n.NEAREST),l===!0&&(ft.length=0,xt.length=0,ft.push(n.COLOR_ATTACHMENT0+se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ft.push(Q),xt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let se=0;se<v.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const de=i.get(v[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function xe(R){const v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function P(R){const v=o.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function ce(R,v){const U=R.colorSpace,k=R.format,G=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||U!==Nr&&U!==Vn&&(qe.getTransfer(U)===it?(k!==sn||G!==qt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",U)),v}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(d.width=R.naturalWidth||R.width,d.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(d.width=R.displayWidth,d.height=R.displayHeight):(d.width=R.width,d.height=R.height),d}this.allocateTextureUnit=Y,this.resetTextureUnits=D,this.getTextureUnits=O,this.setTextureUnits=z,this.setTexture2D=ne,this.setTexture2DArray=Z,this.setTexture3D=he,this.setTextureCube=pe,this.rebindTextures=$e,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=xe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function yy(n,e){function t(i,s=Vn){let a;const o=qe.getTransfer(s);if(i===qt)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lu)return n.BYTE;if(i===Iu)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===_n)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Ou)return n.RGB;if(i===sn)return n.RGBA;if(i===In)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Bu)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===_i)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===xr||i===gr||i===_r||i===vr)if(o===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===xr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===xr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===fo||i===po||i===mo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ho)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xo||i===go||i===_o||i===vo||i===Mo||i===Rr||i===yo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===xo||i===go)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===_o)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===vo)return a.COMPRESSED_R11_EAC;if(i===Mo)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Rr)return a.COMPRESSED_RG11_EAC;if(i===yo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bo||i===wo||i===So||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===No||i===Po||i===Lo||i===Io||i===Do||i===Fo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===bo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ao)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Po)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Do)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uo||i===Oo||i===Bo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Uo)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ko||i===jo||i===Cr||i===zo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ko)return a.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`;class Sy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vn({vertexShader:by,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ey extends Mi{constructor(e,t){super();const i=this;let s=null,a=1,o=null,c="local-floor",l=1,d=null,u=null,f=null,h=null,m=null,g=null;const M=typeof XRWebGLBinding<"u",x=new Sy,p={},_=t.getContextAttributes();let S=null,w=null;const A=[],y=[],E=new Ke;let b=null;const T=new Ht;T.viewport=new pt;const I=new Ht;I.viewport=new pt;const L=[T,I],C=new Fx;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let B=A[q];return B===void 0&&(B=new ua,A[q]=B),B.getTargetRaySpace()},this.getControllerGrip=function(q){let B=A[q];return B===void 0&&(B=new ua,A[q]=B),B.getGripSpace()},this.getHand=function(q){let B=A[q];return B===void 0&&(B=new ua,A[q]=B),B.getHandSpace()};function z(q){const B=y.indexOf(q.inputSource);if(B===-1)return;const K=A[B];K!==void 0&&(K.update(q.inputSource,q.frame,d||o),K.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",W);for(let q=0;q<A.length;q++){const B=y[q];B!==null&&(y[q]=null,A[q].disconnect(B))}D=null,O=null,x.reset();for(const q in p)delete p[q];e.setRenderTarget(S),m=null,h=null,f=null,s=null,w=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){c=q,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(q){d=q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ue=null,Ae=null;_.depth&&(Ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?di:In,ue=_.stencil?Ts:_n);const ve={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new xn(h.textureWidth,h.textureHeight,{format:sn,type:qt,depthTexture:new qi(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new xn(m.framebufferWidth,m.framebufferHeight,{format:sn,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await s.requestReferenceSpace(c),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(q){for(let B=0;B<q.removed.length;B++){const K=q.removed[B],ue=y.indexOf(K);ue>=0&&(y[ue]=null,A[ue].disconnect(K))}for(let B=0;B<q.added.length;B++){const K=q.added[B];let ue=y.indexOf(K);if(ue===-1){for(let ve=0;ve<A.length;ve++)if(ve>=y.length){y.push(K),ue=ve;break}else if(y[ve]===null){y[ve]=K,ue=ve;break}if(ue===-1)break}const Ae=A[ue];Ae&&Ae.connect(K)}}const ne=new J,Z=new J;function he(q,B,K){ne.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(K.matrixWorld);const ue=ne.distanceTo(Z),Ae=B.projectionMatrix.elements,ve=K.projectionMatrix.elements,Fe=Ae[14]/(Ae[10]-1),je=Ae[14]/(Ae[10]+1),Ze=(Ae[9]+1)/Ae[5],$e=(Ae[9]-1)/Ae[5],Ve=(Ae[8]-1)/Ae[0],ut=(ve[8]+1)/ve[0],ft=Fe*Ve,xt=Fe*ut,vt=ue/(-Ve+ut),ct=vt*-Ve;if(B.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ct),q.translateZ(vt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ae[10]===-1)q.projectionMatrix.copy(B.projectionMatrix),q.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const xe=Fe+vt,P=je+vt,ce=ft-ct,re=xt+(ue-ct),R=Ze*je/P*xe,v=$e*je/P*xe;q.projectionMatrix.makePerspective(ce,re,R,v,xe,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function pe(q,B){B===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(B.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let B=q.near,K=q.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(K=x.depthFar)),C.near=I.near=T.near=B,C.far=I.far=T.far=K,(D!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,O=C.far),C.layers.mask=q.layers.mask|6,T.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;const ue=q.parent,Ae=C.cameras;pe(C,ue);for(let ve=0;ve<Ae.length;ve++)pe(Ae[ve],ue);Ae.length===2?he(C,T,I):C.projectionMatrix.copy(T.projectionMatrix),ge(q,C,ue)};function ge(q,B,K){K===null?q.matrix.copy(B.matrixWorld):(q.matrix.copy(K.matrixWorld),q.matrix.invert(),q.matrix.multiply(B.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(B.projectionMatrix),q.projectionMatrixInverse.copy(B.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ho*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(q){return p[q]};let Oe=null;function ye(q,B){if(u=B.getViewerPose(d||o),g=B,u!==null){const K=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let ue=!1;K.length!==C.cameras.length&&(C.cameras.length=0,ue=!0);for(let je=0;je<K.length;je++){const Ze=K[je];let $e=null;if(m!==null)$e=m.getViewport(Ze);else{const ut=f.getViewSubImage(h,Ze);$e=ut.viewport,je===0&&(e.setRenderTargetTextures(w,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(w))}let Ve=L[je];Ve===void 0&&(Ve=new Ht,Ve.layers.enable(je),Ve.viewport=new pt,L[je]=Ve),Ve.matrix.fromArray(Ze.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ze.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set($e.x,$e.y,$e.width,$e.height),je===0&&(C.matrix.copy(Ve.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ue===!0&&C.cameras.push(Ve)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const je=f.getDepthInformation(K[0]);je&&je.isValid&&je.texture&&x.init(je,s.renderState)}if(Ae&&Ae.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let je=0;je<K.length;je++){const Ze=K[je].camera;if(Ze){let $e=p[Ze];$e||($e=new Yu,p[Ze]=$e);const Ve=f.getCameraImage(Ze);$e.sourceTexture=Ve}}}}for(let K=0;K<A.length;K++){const ue=y[K],Ae=A[K];ue!==null&&Ae!==void 0&&Ae.update(ue,B,d||o)}Oe&&Oe(q,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),g=null}const Be=new th;Be.setAnimationLoop(ye),this.setAnimationLoop=function(q){Oe=q},this.dispose=function(){}}}const Ty=new mt,ch=new ze;ch.set(-1,0,0,0,1,0,0,0,1);function Ay(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Ku(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,S,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(x,p):p.isMeshLambertMaterial?(a(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(x,p),f(x,p)):p.isMeshPhongMaterial?(a(x,p),u(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(x,p),h(x,p),p.isMeshPhysicalMaterial&&m(x,p,w)):p.isMeshMatcapMaterial?(a(x,p),g(x,p)):p.isMeshDepthMaterial?a(x,p):p.isMeshDistanceMaterial?(a(x,p),M(x,p)):p.isMeshNormalMaterial?a(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&c(x,p)):p.isPointsMaterial?l(x,p,_,S):p.isSpriteMaterial?d(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Vt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Vt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const _=e.get(p),S=_.envMap,w=_.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ch),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function c(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,S){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=S*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function d(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function M(x,p){const _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ry(n,e,t,i){let s={},a={},o=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,A){const y=A.program;i.uniformBlockBinding(w,y)}function d(w,A){let y=s[w.id];y===void 0&&(x(w),y=u(w),s[w.id]=y,w.addEventListener("dispose",_));const E=A.program;i.updateUBOMapping(w,E);const b=e.render.frame;a[w.id]!==b&&(h(w),a[w.id]=b)}function u(w){const A=f();w.__bindingPointIndex=A;const y=n.createBuffer(),E=w.__size,b=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,y),y}function f(){for(let w=0;w<c;w++)if(o.indexOf(w)===-1)return o.push(w),w;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const A=s[w.id],y=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,T=y.length;b<T;b++){const I=y[b];if(Array.isArray(I))for(let L=0,C=I.length;L<C;L++)m(I[L],b,L,E);else m(I,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,A,y,E){if(M(w,A,y,E)===!0){const b=w.__offset,T=w.value;if(Array.isArray(T)){let I=0;for(let L=0;L<T.length;L++){const C=T[L],D=p(C);g(C,w.__data,I),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(I+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,w.__data)}}function g(w,A,y){typeof w=="number"||typeof w=="boolean"?A[0]=w:w.isMatrix3?(A[0]=w.elements[0],A[1]=w.elements[1],A[2]=w.elements[2],A[3]=0,A[4]=w.elements[3],A[5]=w.elements[4],A[6]=w.elements[5],A[7]=0,A[8]=w.elements[6],A[9]=w.elements[7],A[10]=w.elements[8],A[11]=0):ArrayBuffer.isView(w)?A.set(new w.constructor(w.buffer,w.byteOffset,A.length)):w.toArray(A,y)}function M(w,A,y,E){const b=w.value,T=A+"_"+y;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:ArrayBuffer.isView(b)?E[T]=b.slice():E[T]=b.clone(),!0;{const I=E[T];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return E[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function x(w){const A=w.uniforms;let y=0;const E=16;for(let T=0,I=A.length;T<I;T++){const L=Array.isArray(A[T])?A[T]:[A[T]];for(let C=0,D=L.length;C<D;C++){const O=L[C],z=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,W=z.length;Y<W;Y++){const ne=z[Y],Z=p(ne),he=y%E,pe=he%Z.boundary,ge=he+pe;y+=pe,ge!==0&&E-ge<Z.storage&&(y+=E-ge),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Z.storage}}}const b=y%E;return b>0&&(y+=E-b),w.__size=y,w.__cache={},this}function p(w){const A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",w),A}function _(w){const A=w.target;A.removeEventListener("dispose",_);const y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete a[A.id]}function S(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},a={}}return{bind:l,update:d,dispose:S}}const Cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let dn=null;function Ny(){return dn===null&&(dn=new Mx(Cy,16,16,_i,Ln),dn.name="DFG_LUT",dn.minFilter=Ut,dn.magFilter=Ut,dn.wrapS=An,dn.wrapT=An,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}class lh{constructor(e={}){const{canvas:t=J0(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=qt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const M=m,x=new Set([Mc,vc,_c]),p=new Set([qt,_n,Es,Ts,xc,gc]),_=new Uint32Array(4),S=new Int32Array(4),w=new J;let A=null,y=null;const E=[],b=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let L=!1,C=null,D=null,O=null,z=null;this._outputColorSpace=Zt;let Y=0,W=0,ne=null,Z=-1,he=null;const pe=new pt,ge=new pt;let Oe=null;const ye=new Xe(0);let Be=0,q=t.width,B=t.height,K=1,ue=null,Ae=null;const ve=new pt(0,0,q,B),Fe=new pt(0,0,q,B);let je=!1;const Ze=new Sc;let $e=!1,Ve=!1;const ut=new mt,ft=new J,xt=new pt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function xe(){return ne===null?K:1}let P=i;function ce(N,X){return t.getContext(N,X)}try{const N={alpha:!0,depth:s,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pc}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",an,!1),P===null){const X="webgl2";if(P=ce(X,N),P===null)throw ce(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(N){throw Qe("WebGLRenderer: "+N.message),N}let re,R,v,U,k,G,Q,$,j,V,se,de,ae,oe,me,be,Le,H,Me,le,_e,Te,fe;function Ie(){re=new Nv(P),re.init(),_e=new yy(P,re),R=new bv(P,re,e,_e),v=new vy(P,re),R.reversedDepthBuffer&&h&&v.buffers.depth.setReversed(!0),D=P.createFramebuffer(),O=P.createFramebuffer(),z=P.createFramebuffer(),U=new Iv(P),k=new ry,G=new My(P,re,v,k,R,_e,U),Q=new Cv(I),$=new Ox(P),Te=new Mv(P,$),j=new Pv(P,$,U,Te),V=new Fv(P,j,$,Te,U),H=new Dv(P,R,G),me=new wv(k),se=new sy(I,Q,re,R,Te,me),de=new Ay(I,k),ae=new oy,oe=new fy(re),Le=new vv(I,Q,v,V,g,l),be=new _y(I,V,R),fe=new Ry(P,U,R,v),Me=new yv(P,re,U),le=new Lv(P,re,U),U.programs=se.programs,I.capabilities=R,I.extensions=re,I.properties=k,I.renderLists=ae,I.shadowMap=be,I.state=v,I.info=U}Ie(),M!==qt&&(T=new Ov(M,t.width,t.height,c,s,a));const Ne=new Ey(I,P);this.xr=Ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const N=re.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=re.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(N){N!==void 0&&(K=N,this.setSize(q,B,!1))},this.getSize=function(N){return N.set(q,B)},this.setSize=function(N,X,ie=!0){if(Ne.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}q=N,B=X,t.width=Math.floor(N*K),t.height=Math.floor(X*K),ie===!0&&(t.style.width=N+"px",t.style.height=X+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(q*K,B*K).floor()},this.setDrawingBufferSize=function(N,X,ie){q=N,B=X,K=ie,t.width=Math.floor(N*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,N,X)},this.setEffects=function(N){if(M===qt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let X=0;X<N.length;X++)if(N[X].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(pe)},this.getViewport=function(N){return N.copy(ve)},this.setViewport=function(N,X,ie,ee){N.isVector4?ve.set(N.x,N.y,N.z,N.w):ve.set(N,X,ie,ee),v.viewport(pe.copy(ve).multiplyScalar(K).round())},this.getScissor=function(N){return N.copy(Fe)},this.setScissor=function(N,X,ie,ee){N.isVector4?Fe.set(N.x,N.y,N.z,N.w):Fe.set(N,X,ie,ee),v.scissor(ge.copy(Fe).multiplyScalar(K).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(N){v.setScissorTest(je=N)},this.setOpaqueSort=function(N){ue=N},this.setTransparentSort=function(N){Ae=N},this.getClearColor=function(N){return N.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(N=!0,X=!0,ie=!0){let ee=0;if(N){let te=!1;if(ne!==null){const Ee=ne.texture.format;te=x.has(Ee)}if(te){const Ee=ne.texture.type,Ce=p.has(Ee),Se=Le.getClearColor(),Pe=Le.getClearAlpha(),De=Se.r,Ge=Se.g,We=Se.b;Ce?(_[0]=De,_[1]=Ge,_[2]=We,_[3]=Pe,P.clearBufferuiv(P.COLOR,0,_)):(S[0]=De,S[1]=Ge,S[2]=We,S[3]=Pe,P.clearBufferiv(P.COLOR,0,S))}else ee|=P.COLOR_BUFFER_BIT}X&&(ee|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&P.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),C=N},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),Le.dispose(),ae.dispose(),oe.dispose(),k.dispose(),Q.dispose(),V.dispose(),Te.dispose(),fe.dispose(),se.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",zc),Ne.removeEventListener("sessionend",Gc),Kn.stop()};function gt(N){N.preventDefault(),_l("WebGLRenderer: Context Lost."),L=!0}function lt(){_l("WebGLRenderer: Context Restored."),L=!1;const N=U.autoReset,X=be.enabled,ie=be.autoUpdate,ee=be.needsUpdate,te=be.type;Ie(),U.autoReset=N,be.enabled=X,be.autoUpdate=ie,be.needsUpdate=ee,be.type=te}function an(N){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function on(N){const X=N.target;X.removeEventListener("dispose",on),Dh(X)}function Dh(N){Fh(N),k.remove(N)}function Fh(N){const X=k.get(N).programs;X!==void 0&&(X.forEach(function(ie){se.releaseProgram(ie)}),N.isShaderMaterial&&se.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,ie,ee,te,Ee){X===null&&(X=vt);const Ce=te.isMesh&&te.matrixWorld.determinantAffine()<0,Se=Bh(N,X,ie,ee,te);v.setMaterial(ee,Ce);let Pe=ie.index,De=1;if(ee.wireframe===!0){if(Pe=j.getWireframeAttribute(ie),Pe===void 0)return;De=2}const Ge=ie.drawRange,We=ie.attributes.position;let Ue=Ge.start*De,st=(Ge.start+Ge.count)*De;Ee!==null&&(Ue=Math.max(Ue,Ee.start*De),st=Math.min(st,(Ee.start+Ee.count)*De)),Pe!==null?(Ue=Math.max(Ue,0),st=Math.min(st,Pe.count)):We!=null&&(Ue=Math.max(Ue,0),st=Math.min(st,We.count));const Mt=st-Ue;if(Mt<0||Mt===1/0)return;Te.setup(te,ee,Se,ie,Pe);let _t,at=Me;if(Pe!==null&&(_t=$.get(Pe),at=le,at.setIndex(_t)),te.isMesh)ee.wireframe===!0?(v.setLineWidth(ee.wireframeLinewidth*xe()),at.setMode(P.LINES)):at.setMode(P.TRIANGLES);else if(te.isLine){let Lt=ee.linewidth;Lt===void 0&&(Lt=1),v.setLineWidth(Lt*xe()),te.isLineSegments?at.setMode(P.LINES):te.isLineLoop?at.setMode(P.LINE_LOOP):at.setMode(P.LINE_STRIP)}else te.isPoints?at.setMode(P.POINTS):te.isSprite&&at.setMode(P.TRIANGLES);if(te.isBatchedMesh)if(re.get("WEBGL_multi_draw"))at.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Lt=te._multiDrawStarts,Re=te._multiDrawCounts,Wt=te._multiDrawCount,Je=Pe?$.get(Pe).bytesPerElement:1,Yt=k.get(ee).currentProgram.getUniforms();for(let cn=0;cn<Wt;cn++)Yt.setValue(P,"_gl_DrawID",cn),at.render(Lt[cn]/Je,Re[cn])}else if(te.isInstancedMesh)at.renderInstances(Ue,Mt,te.count);else if(ie.isInstancedBufferGeometry){const Lt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Re=Math.min(ie.instanceCount,Lt);at.renderInstances(Ue,Mt,Re)}else at.render(Ue,Mt)};function jc(N,X,ie){N.transparent===!0&&N.side===En&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,Is(N,X,ie),N.side=qn,N.needsUpdate=!0,Is(N,X,ie),N.side=En):Is(N,X,ie)}this.compile=function(N,X,ie=null){ie===null&&(ie=N),y=oe.get(ie),y.init(X),b.push(y),ie.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),N!==ie&&N.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),y.setupLights();const ee=new Set;return N.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){const Se=Ee[Ce];jc(Se,ie,te),ee.add(Se)}else jc(Ee,ie,te),ee.add(Ee)}),y=b.pop(),ee},this.compileAsync=function(N,X,ie=null){const ee=this.compile(N,X,ie);return new Promise(te=>{function Ee(){if(ee.forEach(function(Ce){k.get(Ce).currentProgram.isReady()&&ee.delete(Ce)}),ee.size===0){te(N);return}setTimeout(Ee,10)}re.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Vr=null;function Uh(N){Vr&&Vr(N)}function zc(){Kn.stop()}function Gc(){Kn.start()}const Kn=new th;Kn.setAnimationLoop(Uh),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(N){Vr=N,Ne.setAnimationLoop(N),N===null?Kn.stop():Kn.start()},Ne.addEventListener("sessionstart",zc),Ne.addEventListener("sessionend",Gc),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;C!==null&&C.renderStart(N,X);const ie=Ne.enabled===!0&&Ne.isPresenting===!0,ee=T!==null&&(ne===null||ie)&&T.begin(I,ne);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(X),X=Ne.getCamera()),N.isScene===!0&&N.onBeforeRender(I,N,X,ne),y=oe.get(N,b.length),y.init(X),y.state.textureUnits=G.getTextureUnits(),b.push(y),ut.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Ze.setFromProjectionMatrix(ut,pn,X.reversedDepth),Ve=this.localClippingEnabled,$e=me.init(this.clippingPlanes,Ve),A=ae.get(N,E.length),A.init(),E.push(A),Ne.enabled===!0&&Ne.isPresenting===!0){const Ce=I.xr.getDepthSensingMesh();Ce!==null&&Wr(Ce,X,-1/0,I.sortObjects)}Wr(N,X,0,I.sortObjects),A.finish(),I.sortObjects===!0&&A.sort(ue,Ae,X.reversedDepth),ct=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,ct&&Le.addToRenderList(A,N),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$e===!0&&me.beginShadows();const te=y.state.shadowsArray;if(be.render(te,N,X),$e===!0&&me.endShadows(),(ee&&T.hasRenderPass())===!1){const Ce=A.opaque,Se=A.transmissive;if(y.setupLights(),X.isArrayCamera){const Pe=X.cameras;if(Se.length>0)for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De];Vc(Ce,Se,N,We)}ct&&Le.render(N);for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De];Hc(A,N,We,We.viewport)}}else Se.length>0&&Vc(Ce,Se,N,X),ct&&Le.render(N),Hc(A,N,X)}ne!==null&&W===0&&(G.updateMultisampleRenderTarget(ne),G.updateRenderTargetMipmap(ne)),ee&&T.end(I),N.isScene===!0&&N.onAfterRender(I,N,X),Te.resetDefaultState(),Z=-1,he=null,b.pop(),b.length>0?(y=b[b.length-1],G.setTextureUnits(y.state.textureUnits),$e===!0&&me.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,E.pop(),E.length>0?A=E[E.length-1]:A=null,C!==null&&C.renderEnd()};function Wr(N,X,ie,ee){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLightProbeGrid)y.pushLightProbeGrid(N);else if(N.isLight)y.pushLight(N),N.castShadow&&y.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Ze.intersectsSprite(N)){ee&&xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ut);const Ce=V.update(N),Se=N.material;Se.visible&&A.push(N,Ce,Se,ie,xt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Ze.intersectsObject(N))){const Ce=V.update(N),Se=N.material;if(ee&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xt.copy(N.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),xt.copy(Ce.boundingSphere.center)),xt.applyMatrix4(N.matrixWorld).applyMatrix4(ut)),Array.isArray(Se)){const Pe=Ce.groups;for(let De=0,Ge=Pe.length;De<Ge;De++){const We=Pe[De],Ue=Se[We.materialIndex];Ue&&Ue.visible&&A.push(N,Ce,Ue,ie,xt.z,We)}}else Se.visible&&A.push(N,Ce,Se,ie,xt.z,null)}}const Ee=N.children;for(let Ce=0,Se=Ee.length;Ce<Se;Ce++)Wr(Ee[Ce],X,ie,ee)}function Hc(N,X,ie,ee){const{opaque:te,transmissive:Ee,transparent:Ce}=N;y.setupLightsView(ie),$e===!0&&me.setGlobalState(I.clippingPlanes,ie),ee&&v.viewport(pe.copy(ee)),te.length>0&&Ls(te,X,ie),Ee.length>0&&Ls(Ee,X,ie),Ce.length>0&&Ls(Ce,X,ie),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Vc(N,X,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ee.id]===void 0){const Ue=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ee.id]=new xn(1,1,{generateMipmaps:!0,type:Ue?Ln:qt,minFilter:li,samples:Math.max(4,R.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace})}const Ee=y.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||pe;Ee.setSize(Ce.z*I.transmissionResolutionScale,Ce.w*I.transmissionResolutionScale);const Se=I.getRenderTarget(),Pe=I.getActiveCubeFace(),De=I.getActiveMipmapLevel();I.setRenderTarget(Ee),I.getClearColor(ye),Be=I.getClearAlpha(),Be<1&&I.setClearColor(16777215,.5),I.clear(),ct&&Le.render(ie);const Ge=I.toneMapping;I.toneMapping=mn;const We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),y.setupLightsView(ee),$e===!0&&me.setGlobalState(I.clippingPlanes,ee),Ls(N,ie,ee),G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let st=0,Mt=X.length;st<Mt;st++){const _t=X[st],{object:at,geometry:Lt,material:Re,group:Wt}=_t;if(Re.side===En&&at.layers.test(ee.layers)){const Je=Re.side;Re.side=Vt,Re.needsUpdate=!0,Wc(at,ie,ee,Lt,Re,Wt),Re.side=Je,Re.needsUpdate=!0,Ue=!0}}Ue===!0&&(G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee))}I.setRenderTarget(Se,Pe,De),I.setClearColor(ye,Be),We!==void 0&&(ee.viewport=We),I.toneMapping=Ge}function Ls(N,X,ie){const ee=X.isScene===!0?X.overrideMaterial:null;for(let te=0,Ee=N.length;te<Ee;te++){const Ce=N[te],{object:Se,geometry:Pe,group:De}=Ce;let Ge=Ce.material;Ge.allowOverride===!0&&ee!==null&&(Ge=ee),Se.layers.test(ie.layers)&&Wc(Se,X,ie,Pe,Ge,De)}}function Wc(N,X,ie,ee,te,Ee){N.onBeforeRender(I,X,ie,ee,te,Ee),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),te.onBeforeRender(I,X,ie,ee,N,Ee),te.transparent===!0&&te.side===En&&te.forceSinglePass===!1?(te.side=Vt,te.needsUpdate=!0,I.renderBufferDirect(ie,X,ee,te,N,Ee),te.side=qn,te.needsUpdate=!0,I.renderBufferDirect(ie,X,ee,te,N,Ee),te.side=En):I.renderBufferDirect(ie,X,ee,te,N,Ee),N.onAfterRender(I,X,ie,ee,te,Ee)}function Is(N,X,ie){X.isScene!==!0&&(X=vt);const ee=k.get(N),te=y.state.lights,Ee=y.state.shadowsArray,Ce=te.state.version,Se=se.getParameters(N,te.state,Ee,X,ie,y.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Se);let De=ee.programs;ee.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?X.environment:null,ee.fog=X.fog;const Ge=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ee.envMap=Q.get(N.envMap||ee.environment,Ge),ee.envMapRotation=ee.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,De===void 0&&(N.addEventListener("dispose",on),De=new Map,ee.programs=De);let We=De.get(Pe);if(We!==void 0){if(ee.currentProgram===We&&ee.lightsStateVersion===Ce)return Xc(N,Se),We}else Se.uniforms=se.getUniforms(N),C!==null&&N.isNodeMaterial&&C.build(N,ie,Se),N.onBeforeCompile(Se,I),We=se.acquireProgram(Se,Pe),De.set(Pe,We),ee.uniforms=Se.uniforms;const Ue=ee.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ue.clippingPlanes=me.uniform),Xc(N,Se),ee.needsLights=jh(N),ee.lightsStateVersion=Ce,ee.needsLights&&(Ue.ambientLightColor.value=te.state.ambient,Ue.lightProbe.value=te.state.probe,Ue.directionalLights.value=te.state.directional,Ue.directionalLightShadows.value=te.state.directionalShadow,Ue.spotLights.value=te.state.spot,Ue.spotLightShadows.value=te.state.spotShadow,Ue.rectAreaLights.value=te.state.rectArea,Ue.ltc_1.value=te.state.rectAreaLTC1,Ue.ltc_2.value=te.state.rectAreaLTC2,Ue.pointLights.value=te.state.point,Ue.pointLightShadows.value=te.state.pointShadow,Ue.hemisphereLights.value=te.state.hemi,Ue.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ue.spotLightMatrix.value=te.state.spotLightMatrix,Ue.spotLightMap.value=te.state.spotLightMap,Ue.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.lightProbeGrid=y.state.lightProbeGridArray.length>0,ee.currentProgram=We,ee.uniformsList=null,We}function $c(N){if(N.uniformsList===null){const X=N.currentProgram.getUniforms();N.uniformsList=Mr.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function Xc(N,X){const ie=k.get(N);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function Oh(N,X){if(N.length===0)return null;if(N.length===1)return N[0].texture!==null?N[0]:null;w.setFromMatrixPosition(X.matrixWorld);for(let ie=0,ee=N.length;ie<ee;ie++){const te=N[ie];if(te.texture!==null&&te.boundingBox.containsPoint(w))return te}return null}function Bh(N,X,ie,ee,te){X.isScene!==!0&&(X=vt),G.resetTextureUnits();const Ee=X.fog,Ce=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?X.environment:null,Se=ne===null?I.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:qe.workingColorSpace,Pe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,De=Q.get(ee.envMap||Ce,Pe),Ge=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,We=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ue=!!ie.morphAttributes.position,st=!!ie.morphAttributes.normal,Mt=!!ie.morphAttributes.color;let _t=mn;ee.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(_t=I.toneMapping);const at=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Lt=at!==void 0?at.length:0,Re=k.get(ee),Wt=y.state.lights;if($e===!0&&(Ve===!0||N!==he)){const dt=N===he&&ee.id===Z;me.setState(ee,N,dt)}let Je=!1;ee.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Wt.state.version||Re.outputColorSpace!==Se||te.isBatchedMesh&&Re.batching===!1||!te.isBatchedMesh&&Re.batching===!0||te.isBatchedMesh&&Re.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Re.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Re.instancing===!1||!te.isInstancedMesh&&Re.instancing===!0||te.isSkinnedMesh&&Re.skinning===!1||!te.isSkinnedMesh&&Re.skinning===!0||te.isInstancedMesh&&Re.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Re.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Re.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Re.instancingMorph===!1&&te.morphTexture!==null||Re.envMap!==De||ee.fog===!0&&Re.fog!==Ee||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==me.numPlanes||Re.numIntersection!==me.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==We||Re.morphTargets!==Ue||Re.morphNormals!==st||Re.morphColors!==Mt||Re.toneMapping!==_t||Re.morphTargetsCount!==Lt||!!Re.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(Je=!0):(Je=!0,Re.__version=ee.version);let Yt=Re.currentProgram;Je===!0&&(Yt=Is(ee,X,te),C&&ee.isNodeMaterial&&C.onUpdateProgram(ee,Yt,Re));let cn=!1,Fn=!1,yi=!1;const ot=Yt.getUniforms(),yt=Re.uniforms;if(v.useProgram(Yt.program)&&(cn=!0,Fn=!0,yi=!0),ee.id!==Z&&(Z=ee.id,Fn=!0),Re.needsLights){const dt=Oh(y.state.lightProbeGridArray,te);Re.lightProbeGrid!==dt&&(Re.lightProbeGrid=dt,Fn=!0)}if(cn||he!==N){v.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ot.setValue(P,"projectionMatrix",N.projectionMatrix),ot.setValue(P,"viewMatrix",N.matrixWorldInverse);const On=ot.map.cameraPosition;On!==void 0&&On.setValue(P,ft.setFromMatrixPosition(N.matrixWorld)),R.logarithmicDepthBuffer&&ot.setValue(P,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ot.setValue(P,"isOrthographic",N.isOrthographicCamera===!0),he!==N&&(he=N,Fn=!0,yi=!0)}if(Re.needsLights&&(Wt.state.directionalShadowMap.length>0&&ot.setValue(P,"directionalShadowMap",Wt.state.directionalShadowMap,G),Wt.state.spotShadowMap.length>0&&ot.setValue(P,"spotShadowMap",Wt.state.spotShadowMap,G),Wt.state.pointShadowMap.length>0&&ot.setValue(P,"pointShadowMap",Wt.state.pointShadowMap,G)),te.isSkinnedMesh){ot.setOptional(P,te,"bindMatrix"),ot.setOptional(P,te,"bindMatrixInverse");const dt=te.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),ot.setValue(P,"boneTexture",dt.boneTexture,G))}te.isBatchedMesh&&(ot.setOptional(P,te,"batchingTexture"),ot.setValue(P,"batchingTexture",te._matricesTexture,G),ot.setOptional(P,te,"batchingIdTexture"),ot.setValue(P,"batchingIdTexture",te._indirectTexture,G),ot.setOptional(P,te,"batchingColorTexture"),te._colorsTexture!==null&&ot.setValue(P,"batchingColorTexture",te._colorsTexture,G));const Un=ie.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&H.update(te,ie,Yt),(Fn||Re.receiveShadow!==te.receiveShadow)&&(Re.receiveShadow=te.receiveShadow,ot.setValue(P,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&X.environment!==null&&(yt.envMapIntensity.value=X.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Ny()),Fn){if(ot.setValue(P,"toneMappingExposure",I.toneMappingExposure),Re.needsLights&&kh(yt,yi),Ee&&ee.fog===!0&&de.refreshFogUniforms(yt,Ee),de.refreshMaterialUniforms(yt,ee,K,B,y.state.transmissionRenderTarget[N.id]),Re.needsLights&&Re.lightProbeGrid){const dt=Re.lightProbeGrid;yt.probesSH.value=dt.texture,yt.probesMin.value.copy(dt.boundingBox.min),yt.probesMax.value.copy(dt.boundingBox.max),yt.probesResolution.value.copy(dt.resolution)}Mr.upload(P,$c(Re),yt,G)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Mr.upload(P,$c(Re),yt,G),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ot.setValue(P,"center",te.center),ot.setValue(P,"modelViewMatrix",te.modelViewMatrix),ot.setValue(P,"normalMatrix",te.normalMatrix),ot.setValue(P,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){const dt=ee.uniformsGroups;for(let On=0,bi=dt.length;On<bi;On++){const qc=dt[On];fe.update(qc,Yt),fe.bind(qc,Yt)}}return Yt}function kh(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function jh(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(N,X,ie){const ee=k.get(N);ee.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),k.get(N.texture).__webglTexture=X,k.get(N.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,X){const ie=k.get(N);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,ie=0){ne=N,Y=X,W=ie;let ee=null,te=!1,Ee=!1;if(N){const Se=k.get(N);if(Se.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(P.FRAMEBUFFER,Se.__webglFramebuffer),pe.copy(N.viewport),ge.copy(N.scissor),Oe=N.scissorTest,v.viewport(pe),v.scissor(ge),v.setScissorTest(Oe),Z=-1;return}else if(Se.__webglFramebuffer===void 0)G.setupRenderTarget(N);else if(Se.__hasExternalTextures)G.rebindTextures(N,k.get(N.texture).__webglTexture,k.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Ge=N.depthTexture;if(Se.__boundDepthTexture!==Ge){if(Ge!==null&&k.has(Ge)&&(N.width!==Ge.image.width||N.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(N)}}const Pe=N.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ee=!0);const De=k.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(De[X])?ee=De[X][ie]:ee=De[X],te=!0):N.samples>0&&G.useMultisampledRTT(N)===!1?ee=k.get(N).__webglMultisampledFramebuffer:Array.isArray(De)?ee=De[ie]:ee=De,pe.copy(N.viewport),ge.copy(N.scissor),Oe=N.scissorTest}else pe.copy(ve).multiplyScalar(K).floor(),ge.copy(Fe).multiplyScalar(K).floor(),Oe=je;if(ie!==0&&(ee=D),v.bindFramebuffer(P.FRAMEBUFFER,ee)&&v.drawBuffers(N,ee),v.viewport(pe),v.scissor(ge),v.setScissorTest(Oe),te){const Se=k.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Se.__webglTexture,ie)}else if(Ee){const Se=X;for(let Pe=0;Pe<N.textures.length;Pe++){const De=k.get(N.textures[Pe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pe,De.__webglTexture,ie,Se)}}else if(N!==null&&ie!==0){const Se=k.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,ie)}Z=-1},this.readRenderTargetPixels=function(N,X,ie,ee,te,Ee,Ce,Se=0){if(!(N&&N.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=k.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){v.bindFramebuffer(P.FRAMEBUFFER,Pe);try{const De=N.textures[Se],Ge=De.format,We=De.type;if(N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Se),!R.textureFormatReadable(Ge)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(We)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-ee&&ie>=0&&ie<=N.height-te&&P.readPixels(X,ie,ee,te,_e.convert(Ge),_e.convert(We),Ee)}finally{const De=ne!==null?k.get(ne).__webglFramebuffer:null;v.bindFramebuffer(P.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(N,X,ie,ee,te,Ee,Ce,Se=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=k.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe)if(X>=0&&X<=N.width-ee&&ie>=0&&ie<=N.height-te){v.bindFramebuffer(P.FRAMEBUFFER,Pe);const De=N.textures[Se],Ge=De.format,We=De.type;if(N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Se),!R.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.bufferData(P.PIXEL_PACK_BUFFER,Ee.byteLength,P.STREAM_READ),P.readPixels(X,ie,ee,te,_e.convert(Ge),_e.convert(We),0);const st=ne!==null?k.get(ne).__webglFramebuffer:null;v.bindFramebuffer(P.FRAMEBUFFER,st);const Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Q0(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ee),P.deleteBuffer(Ue),P.deleteSync(Mt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,X=null,ie=0){const ee=Math.pow(2,-ie),te=Math.floor(N.image.width*ee),Ee=Math.floor(N.image.height*ee),Ce=X!==null?X.x:0,Se=X!==null?X.y:0;G.setTexture2D(N,0),P.copyTexSubImage2D(P.TEXTURE_2D,ie,0,0,Ce,Se,te,Ee),v.unbindTexture()},this.copyTextureToTexture=function(N,X,ie=null,ee=null,te=0,Ee=0){let Ce,Se,Pe,De,Ge,We,Ue,st,Mt;const _t=N.isCompressedTexture?N.mipmaps[Ee]:N.image;if(ie!==null)Ce=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,De=ie.min.x,Ge=ie.min.y,We=ie.isBox3?ie.min.z:0;else{const yt=Math.pow(2,-te);Ce=Math.floor(_t.width*yt),Se=Math.floor(_t.height*yt),N.isDataArrayTexture?Pe=_t.depth:N.isData3DTexture?Pe=Math.floor(_t.depth*yt):Pe=1,De=0,Ge=0,We=0}ee!==null?(Ue=ee.x,st=ee.y,Mt=ee.z):(Ue=0,st=0,Mt=0);const at=_e.convert(X.format),Lt=_e.convert(X.type);let Re;X.isData3DTexture?(G.setTexture3D(X,0),Re=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(G.setTexture2DArray(X,0),Re=P.TEXTURE_2D_ARRAY):(G.setTexture2D(X,0),Re=P.TEXTURE_2D),v.activeTexture(P.TEXTURE0),v.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),v.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),v.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);const Wt=v.getParameter(P.UNPACK_ROW_LENGTH),Je=v.getParameter(P.UNPACK_IMAGE_HEIGHT),Yt=v.getParameter(P.UNPACK_SKIP_PIXELS),cn=v.getParameter(P.UNPACK_SKIP_ROWS),Fn=v.getParameter(P.UNPACK_SKIP_IMAGES);v.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),v.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),v.pixelStorei(P.UNPACK_SKIP_PIXELS,De),v.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),v.pixelStorei(P.UNPACK_SKIP_IMAGES,We);const yi=N.isDataArrayTexture||N.isData3DTexture,ot=X.isDataArrayTexture||X.isData3DTexture;if(N.isDepthTexture){const yt=k.get(N),Un=k.get(X),dt=k.get(yt.__renderTarget),On=k.get(Un.__renderTarget);v.bindFramebuffer(P.READ_FRAMEBUFFER,dt.__webglFramebuffer),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let bi=0;bi<Pe;bi++)yi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,k.get(N).__webglTexture,te,We+bi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,k.get(X).__webglTexture,Ee,Mt+bi)),P.blitFramebuffer(De,Ge,Ce,Se,Ue,st,Ce,Se,P.DEPTH_BUFFER_BIT,P.NEAREST);v.bindFramebuffer(P.READ_FRAMEBUFFER,null),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(te!==0||N.isRenderTargetTexture||k.has(N)){const yt=k.get(N),Un=k.get(X);v.bindFramebuffer(P.READ_FRAMEBUFFER,O),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let dt=0;dt<Pe;dt++)yi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.__webglTexture,te,We+dt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yt.__webglTexture,te),ot?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Un.__webglTexture,Ee,Mt+dt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Un.__webglTexture,Ee),te!==0?P.blitFramebuffer(De,Ge,Ce,Se,Ue,st,Ce,Se,P.COLOR_BUFFER_BIT,P.NEAREST):ot?P.copyTexSubImage3D(Re,Ee,Ue,st,Mt+dt,De,Ge,Ce,Se):P.copyTexSubImage2D(Re,Ee,Ue,st,De,Ge,Ce,Se);v.bindFramebuffer(P.READ_FRAMEBUFFER,null),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ot?N.isDataTexture||N.isData3DTexture?P.texSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,Lt,_t.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,_t.data):P.texSubImage3D(Re,Ee,Ue,st,Mt,Ce,Se,Pe,at,Lt,_t):N.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ee,Ue,st,Ce,Se,at,Lt,_t.data):N.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ee,Ue,st,_t.width,_t.height,at,_t.data):P.texSubImage2D(P.TEXTURE_2D,Ee,Ue,st,Ce,Se,at,Lt,_t);v.pixelStorei(P.UNPACK_ROW_LENGTH,Wt),v.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Je),v.pixelStorei(P.UNPACK_SKIP_PIXELS,Yt),v.pixelStorei(P.UNPACK_SKIP_ROWS,cn),v.pixelStorei(P.UNPACK_SKIP_IMAGES,Fn),Ee===0&&X.generateMipmaps&&P.generateMipmap(Re),v.unbindTexture()},this.initRenderTarget=function(N){k.get(N).__webglFramebuffer===void 0&&G.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?G.setTextureCube(N,0):N.isData3DTexture?G.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?G.setTexture2DArray(N,0):G.setTexture2D(N,0),v.unbindTexture()},this.resetState=function(){Y=0,W=0,ne=null,v.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const Py=[{text:"Вопросы кончились",sub:"сближение с массивом данных",crack:0,light:2875596},{text:"Считаем результаты..",sub:"манёвр уклонения выполнен",crack:1,light:15357964},{text:"Финал уже близко",sub:"отказ двигателя левого борта",crack:2,light:16723804},{text:"Кто же победил?",sub:"критический разлом системы",crack:4,light:10116351,final:!0}],Fa=[3400,2700,2200,1900],Xo=640,ud=560,Ly=320,hd=["#2be0cc","#ea580c","#9a5cff","#ff2f5c","#4d9fff"],Ua=220,lr=300,fd=.46,pd=820,us=n=>-(n+1)*Xo,Iy=n=>n===1?1:1-Math.pow(2,-10*n),hs=n=>new Promise(e=>setTimeout(e,n));function Dy(){const n=new ui,e=[],t=new ti({color:8003624,metalness:.55,roughness:.38,emissive:1705224,emissiveIntensity:.4}),i=new Tc(.42,.95,12),s=new ht(i,t);s.rotation.x=Math.PI/2,s.position.set(0,0,-1.55),n.add(s),e.push(i,t);const a=new Gi(.42,.36,1.9,12),o=new ht(a,t);o.rotation.x=Math.PI/2,o.position.set(0,0,-.15),n.add(o),e.push(a);const c=new vi(.5,.14,1),l=new ti({color:1316636,metalness:.5,roughness:.6}),d=new ht(c,l);d.position.set(.08,.38,-.1),d.rotation.z=.1,n.add(d),e.push(c,l);const u=new ti({color:790547,emissive:2875596,emissiveIntensity:2.2,metalness:.2,roughness:.3}),f=new Ir(.13,12,12),h=new ht(f,u);h.position.set(0,-.05,-2),n.add(h),e.push(f,u);const m=new Ir(.06,8,8);[-.22,.22].forEach(T=>{const I=new ht(m,u);I.position.set(T,.12,-1.7),n.add(I)}),e.push(m);const g=new Gi(.06,.06,1.4,6),M=new ti({color:1711394,metalness:.7,roughness:.4});e.push(g,M);const x=new vi(.04,.86,.05),p=new ti({color:658447,metalness:.4,roughness:.6});e.push(x,p);const _=new Gi(.5,.5,.07,16),S=new ti({color:1382429,metalness:.6,roughness:.45});e.push(_,S);const w=new Ac(.6,.09,8,20);e.push(w);function A(T,I){const L=new ui,C=new ht(g,M);C.rotation.z=Math.PI/2,C.position.set(T*.72,-.08,.15),L.add(C);const D=T*1.45,O=new ht(_,S);O.rotation.x=Math.PI/2,O.position.set(D,-.08,.15),L.add(O);const z=new ti({color:855826,metalness:.75,roughness:.3,emissive:I,emissiveIntensity:1.4}),Y=new ht(w,z);Y.position.copy(O.position),L.add(Y),e.push(z);const W=new ui;W.position.copy(O.position);for(let ne=0;ne<5;ne++){const Z=new ht(x,p);Z.rotation.z=ne/5*Math.PI,W.add(Z)}return L.add(W),{pod:L,rim:Y,spokes:W}}const y=A(-1,2875596),E=A(1,15357964);n.add(y.pod,E.pod);const b=new fi(2875596,2.2,14,2);return b.position.set(0,0,-1.4),n.add(b),{group:n,rotorL:y,rotorR:E,engineLight:b,disposables:e}}function Fy(n=60){const e=new Bt,t=new Float32Array(n*3),i=new Float32Array(n),s=new Float32Array(n*3);e.setAttribute("position",new zt(t,3));const a=new zr({color:16757575,size:2.6,transparent:!0,opacity:.9,blending:xi,depthWrite:!1}),o=new Ec(e,a);let c=0;function l(u,f,h,m){for(let g=0;g<m;g++){const M=c;c=(c+1)%n,i[M]=.4+Math.random()*.35,t[M*3]=u,t[M*3+1]=f,t[M*3+2]=h,s[M*3]=(Math.random()-.5)*3.2,s[M*3+1]=(Math.random()-.5)*3.2-1,s[M*3+2]=(Math.random()-.5)*3.2}}function d(u){for(let f=0;f<n;f++){if(i[f]<=0){t[f*3+1]=-9999;continue}i[f]-=u,t[f*3]+=s[f*3]*u,t[f*3+1]+=s[f*3+1]*u,t[f*3+2]+=s[f*3+2]*u,i[f]<=0&&(t[f*3+1]=-9999)}e.attributes.position.needsUpdate=!0}return{points:o,geo:e,mat:a,spawn:l,tick:d}}function Uy({onDone:n,phases:e=Py}){const t=F.useRef(null),i=F.useRef(null),s=F.useRef(null),a=F.useRef(null),o=F.useRef(null),c=F.useRef(null),l=F.useRef(null),d=F.useRef(n);d.current=n;const u=F.useRef(e);u.current=e;const f=F.useRef(()=>{});Wd();const h=F.useMemo(()=>e.map(m=>m.text).join(" → "),[e]);return F.useEffect(()=>{let m=!1,g=!1;const M=()=>{g||(g=!0,d.current())};f.current=M;const x=u.current,p=l.current,_=i.current,S=(_==null?void 0:_.getContext("2d"))??null;let w=[],A=0;function y(){_&&(_.width=window.innerWidth,_.height=window.innerHeight)}y();function E(xe,P){w=[];let ce=0;const re=7;function R(U,k,G,Q,$,j){const V=3+Math.floor(Math.random()*4),se=[[U,k]];let de=G,ae=U,oe=k;for(let me=0;me<V;me++){de+=(Math.random()-.5)*.9;const be=Q/V*(.55+Math.random()*.85);if(ae+=Math.cos(de)*be,oe+=Math.sin(de)*be,se.push([ae,oe]),$>0&&Math.random()<.58){const Le=de+(Math.random()<.5?1:-1)*(.4+Math.random()*1.1);R(ae,oe,Le,Q*(.3+Math.random()*.35),$-1,j*.76)}}w.push({pts:se,color:hd[ce++%hd.length],width:j})}for(let U=0;U<re;U++){const k=xe*(.1+Math.random()*.8),G=P*(.08+Math.random()*.84),Q=7+Math.floor(Math.random()*7);let $=Math.random()*Math.PI*2;for(let j=0;j<Q;j++){$+=Math.PI*2/Q*(.55+Math.random()*.9);const V=Math.max(xe,P)*(.16+Math.random()*.46);R(k,G,$,V,2,.9)}}w.slice().forEach(U=>{if(U.pts.length<3||Math.random()>=.55)return;const[k,G]=U.pts[1+Math.floor(Math.random()*(U.pts.length-2))];R(k,G,Math.random()*Math.PI*2,Math.max(xe,P)*(.08+Math.random()*.22),1,.55)})}function b(xe){if(!S||xe<=0)return;const P=Math.min(1,xe/2.5),ce=Math.round(w.length*P);for(let re=0;re<ce;re++){const R=w[re];S.lineWidth=R.width*(.9+xe*.1),S.strokeStyle=R.color,S.globalAlpha=.7+xe*.07,S.shadowColor=R.color,S.shadowBlur=5+xe*2.4,S.beginPath(),R.pts.forEach(([v,U],k)=>k===0?S.moveTo(v,U):S.lineTo(v,U)),S.stroke()}S.globalAlpha=1,S.shadowBlur=0}function T(xe,P,ce){S&&(S.clearRect(0,0,P,ce),b(xe))}function I(xe=!1){const P=o.current;if(!P)return;const ce=xe?"fincine-hit-big":"fincine-hit";P.classList.remove("fincine-hit","fincine-hit-big"),P.offsetWidth,P.classList.add(ce)}function L(){p&&(p.currentTime=0,p.play().catch(()=>{}))}let C=null,D=null,O=null,z=0,Y=!1,W=-1;const Z=document.createElement("canvas").getContext("2d");Z.font=`700 ${Ua}px "Rajdhani", sans-serif`;const he=[],pe=[];function ge(xe,P,ce=1){const re=xe.toUpperCase(),R=Ua*.05,v=Math.ceil(Z.measureText(re).width),U=Math.max(200,v+140+R*2),k=document.createElement("canvas");k.width=U,k.height=lr;const G=k.getContext("2d");G.font=`700 ${Ua}px "Rajdhani", sans-serif`,G.textAlign="center",G.textBaseline="middle",G.lineJoin="round",G.shadowColor=P,G.shadowBlur=60,G.strokeStyle="#eef6f4",G.lineWidth=R,G.strokeText(re,U/2,lr/2),G.fillStyle="#eef6f4",G.fillText(re,U/2,lr/2);const Q=new qu(k);Q.anisotropy=4;let $=U*fd*ce,j=lr*fd*ce;if($>pd*ce){const V=pd*ce/$;$*=V,j*=V}return{tex:Q,worldW:$,worldH:j}}function Oe(xe,P,ce,re){const{tex:R,worldW:v,worldH:U}=ge(xe,ce,re),k=new es(v,U),G=new Xn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Q=new ht(k,G);Q.position.set(0,8,P),Q.visible=!1,D.add(Q);const $=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:2875596,opacity:0})),j=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:16723804,opacity:0}));return $.position.copy(Q.position),j.position.copy(Q.position),$.visible=!1,j.visible=!1,D.add($),D.add(j),pe.push(k,G,R,$.material,j.material),{mesh:Q,ghostCy:$,ghostMg:j}}const ye={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0,focusY:null,droneRoll:0,droneBob:0,engineOutT:0,impactT:0};let Be,q,B=null,K=null,ue=0;function Ae(){const xe=t.current;if(!xe)return;C=new lh({canvas:xe,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),C.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),D=new Hu,D.fog=new kr(263946,.0012),O=new Ht(58,window.innerWidth/window.innerHeight,1,6e3),O.position.set(0,0,40),D.add(new eh(928300,1));const P=Xo*x.length+600,ce=700,re=new Bt,R=new Float32Array(ce*3),v=new Float32Array(ce*3),U=[2875596,10116351,15357964];for(let $=0;$<ce;$++){const j=60+Math.random()*280,V=Math.random()*Math.PI*2;R[$*3]=Math.cos(V)*j,R[$*3+1]=Math.sin(V)*j,R[$*3+2]=-Math.random()*P;const se=new Xe(U[$%U.length]);v[$*3]=se.r,v[$*3+1]=se.g,v[$*3+2]=se.b}re.setAttribute("position",new zt(R,3)),re.setAttribute("color",new zt(v,3));const k=new zr({size:3,vertexColors:!0,transparent:!0,opacity:.8});D.add(new Ec(re,k)),pe.push(re,k),x.forEach(($,j)=>{const V=us(j),se="#"+$.light.toString(16).padStart(6,"0");he.push(Oe($.text,V,se,$.final?1.35:1));const de=new fi($.light,2.6,950,2);de.position.set(0,40,V+60),D.add(de)}),Be=new fi(15357964,3.4,550,2),q=new fi(10116351,2.2,550,2),D.add(Be),D.add(q),B=Dy(),O.add(B.group),B.group.position.set(1.3,-1,-6.5),K=Fy(),B.group.add(K.points),pe.push(K.geo,K.mat),D.add(O),Y=!0,ve();const G=Math.random()*1e3;ye.camZ=-Xo*.6;function Q($){if(!C||!D||!O||!B||!K)return;const j=ue?Math.min(.05,($-ue)/1e3):.016;ue=$;const V=.15+Math.min(1,Math.max(0,(W+1)/x.length))*.85,se=ye.impactT;se>0&&(ye.impactT=Math.max(0,se-j));const de=Math.sin($*.0016+G)*(1+V*2.2+se*6)+Math.sin($*.0043)*.5*V,ae=Math.cos($*.002+G)*(.9+V*1.8+se*5)+Math.cos($*.0038)*.45*V;O.position.x=de+ye.camX,O.position.y=ae+6,O.position.z=ye.camZ+ye.warpKick;const oe=ye.yawKick,me=O.position.x+Math.sin(oe)*640,be=ye.focusY??O.position.y-4;O.lookAt(me,be,ye.focusZ),O.rotateZ(-oe*.55);const Le=58+ye.fovKick*(14+V*10)+se*24;Math.abs(O.fov-Le)>.01&&(O.fov=Le,O.updateProjectionMatrix()),Be.position.set(Math.sin($*6e-4)*80,30,ye.camZ-120),q.position.set(Math.cos($*7e-4)*80,-10,ye.camZ-200),ye.droneRoll=ye.droneRoll*.9+-oe*1.4*.1;const H=1.6+V*2.4;ye.droneBob=Math.sin($*.001*H)*(.12+V*.35),B.group.rotation.z=ye.droneRoll*.6+(se>0?Math.sin($*.09)*1.15*se:0),B.group.rotation.x=Math.sin($*.0013)*.06*(1+V)+(se>0?Math.cos($*.11)*.75*se:0);const Me=j*(6+V*10);B.rotorR.spokes.rotation.z+=Me;let le=-1+ye.droneBob;ye.engineOutT>0?(ye.engineOutT-=j,le-=1-Math.max(0,ye.engineOutT)/.5<1?Math.sin((.5-ye.engineOutT)*9)*.4:0,B.rotorL.spokes.rotation.z+=Me*.12,B.rotorL.rim.material.emissiveIntensity=Math.random()*.6,Math.random()<.5&&K.spawn(-1.45,-.08,.15,2)):(B.rotorL.spokes.rotation.z+=Me,B.rotorL.rim.material.emissiveIntensity=1.4+Math.sin($*.01)*.3),B.group.position.y=le,B.group.position.x=1.3+Math.sin($*9e-4)*.25*(1+V),B.group.position.z=-6.5-(se>0?se*2.6:0),K.tick(j),he.forEach(_e=>{_e.mesh.visible&&_e.mesh.quaternion.copy(O.quaternion),_e.ghostCy.visible&&_e.ghostCy.quaternion.copy(O.quaternion),_e.ghostMg.visible&&_e.ghostMg.quaternion.copy(O.quaternion)}),C.render(D,O),z=requestAnimationFrame(Q)}z=requestAnimationFrame(Q)}function ve(){!Y||!C||!O||(C.setSize(window.innerWidth,window.innerHeight),O.aspect=window.innerWidth/window.innerHeight,O.updateProjectionMatrix())}function Fe(){ve(),y(),E(window.innerWidth,window.innerHeight),T(A,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Fe,{passive:!0});function je(xe,P=600){const ce=W;W=xe;const re=he[xe];if(!re)return;re.mesh.visible=!0,re.mesh.material.opacity=0;const R=ce>=0?he[ce]:null,v=performance.now();function U(){const k=Math.min(1,(performance.now()-v)/P);re.mesh.material.opacity=k,R&&(R.mesh.material.opacity=1-k),k<1?requestAnimationFrame(U):R&&(R.mesh.visible=!1)}U()}function Ze(xe=.5){if(W<0)return;const P=he[W];if(!P)return;const ce=(14+Math.random()*12)*(.7+xe*.6),re=Math.min(1,.45+xe*.3);P.ghostCy.visible=!0,P.ghostCy.material.opacity=re,P.ghostCy.position.x=-ce,P.ghostMg.visible=!0,P.ghostMg.material.opacity=re,P.ghostMg.position.x=ce,setTimeout(()=>{P.ghostCy.material.opacity=0,P.ghostCy.visible=!1,P.ghostCy.position.x=0,P.ghostMg.material.opacity=0,P.ghostMg.visible=!1,P.ghostMg.position.x=0},(120+Math.random()*90)*(.8+xe*.5)),xe>.75&&Math.random()<.65&&setTimeout(()=>Ze(xe*.55),70+Math.random()*70)}async function $e(xe,P,ce,re,R){const v=ye.camZ,U=ye.camX,k=performance.now();return ye.warpKick=(Math.random()-.5)*40,ye.yawKick=R*re,ye.fovKick=1,new Promise(G=>{function Q($){if(m){G();return}const j=Math.min(1,($-k)/ce),V=Iy(j);ye.camZ=v+(xe-v)*V,ye.camX=U+(P-U)*V,ye.warpKick*=.91,ye.yawKick*=.972,ye.fovKick*=.96,j<1?requestAnimationFrame(Q):G()}requestAnimationFrame(Q)})}function Ve(xe=1,P=420){if(!Y||!S||!t.current)return;const ce=window.innerWidth,re=window.innerHeight,R=performance.now()+P;function v(){if(performance.now()>R){T(A,ce,re);return}S.clearRect(0,0,ce,re),b(A);const k=5+Math.floor(Math.random()*9*xe);for(let Q=0;Q<k;Q++){const $=Math.random()*re,j=4+Math.random()*56*xe,V=(Math.random()-.5)*150*xe;try{S.drawImage(t.current,0,$,ce,j,V,$,ce,j)}catch{}}S.globalCompositeOperation="screen";const G=Math.round(6*xe);for(let Q=0;Q<G;Q++){const $=Math.random()*re;S.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],S.globalAlpha=.35+Math.random()*.35,S.lineWidth=.6+Math.random()*1.8,S.beginPath(),S.moveTo(0,$),S.lineTo(ce,$),S.stroke()}if(S.globalCompositeOperation="source-over",S.globalAlpha=1,Math.random()<xe*.14){S.globalAlpha=.5;for(let Q=0;Q<240;Q++)S.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",S.fillRect(Math.random()*ce,Math.random()*re,2,2);S.globalAlpha=1}requestAnimationFrame(v)}v()}function ut(xe=1,P=340){if(!Y||!S)return;const ce=window.innerWidth,re=window.innerHeight,R=ce/2,v=re/2,U=14+Math.floor(14*xe),k=Array.from({length:U},()=>Math.random()*Math.PI*2),G=performance.now();function Q(){const j=(performance.now()-G)/P;if(j>=1){T(A,ce,re);return}S.save(),S.globalCompositeOperation="screen",k.forEach(V=>{const se=30+j*340,de=se+100+Math.random()*170,ae=R+Math.cos(V)*se,oe=v+Math.sin(V)*se,me=R+Math.cos(V)*de,be=v+Math.sin(V)*de;S.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",S.globalAlpha=(1-j)*(.3+Math.random()*.34)*xe,S.lineWidth=1.2+Math.random()*2,S.beginPath(),S.moveTo(ae,oe),S.lineTo(me,be),S.stroke()}),S.restore(),requestAnimationFrame(Q)}Q()}async function ft(xe=900){const P=window.innerWidth,ce=window.innerHeight;if(!S)return;const re=performance.now(),R=w.map(()=>Math.random()*.25);await new Promise(v=>{function U(){if(m){v();return}const k=Math.min(1,(performance.now()-re)/xe);S.clearRect(0,0,P,ce),w.forEach((G,Q)=>{const $=Math.min(1,Math.max(0,(k-R[Q])/(1-R[Q])));if($<=0)return;const j=G.pts,V=j.length-1,se=$*V;S.lineWidth=G.width*(1+k*.45),S.strokeStyle=G.color,S.globalAlpha=.65+k*.32,S.shadowColor=G.color,S.shadowBlur=3+k*6,S.beginPath(),S.moveTo(j[0][0],j[0][1]);for(let oe=0;oe<Math.floor(se);oe++)S.lineTo(j[oe+1][0],j[oe+1][1]);const de=Math.floor(se),ae=se-de;if(de<V&&ae>0){const[oe,me]=j[de],[be,Le]=j[de+1];S.lineTo(oe+(be-oe)*ae,me+(Le-me)*ae)}S.stroke()}),S.globalAlpha=1,S.shadowBlur=0,k<1?requestAnimationFrame(U):v()}U()})}async function xt(){ye.impactT=.55,I(!0),K&&(K.spawn(0,-.05,-2,28),K.spawn(-1.45,-.08,.15,16),K.spawn(1.45,-.08,.15,16)),Ve(1.6,340),ut(1.4,260),await hs(160)}async function vt(){I(!0);const xe=c.current;if(!xe)return;xe.innerHTML="";const P=window.innerWidth,ce=window.innerHeight,re=12,R=8,v=P/re,U=ce/R,k=P/2,G=ce/2,Q=[];for(let $=0;$<R;$++)for(let j=0;j<re;j++){const V=j*v,se=$*U,de=()=>(Math.random()-.5)*16,ae=document.createElement("div");ae.className="fincine-shard",ae.style.left=V+"px",ae.style.top=se+"px",ae.style.width=v+2+"px",ae.style.height=U+2+"px",ae.style.clipPath=`polygon(${de()}px ${de()}px, ${v+de()}px ${de()}px, ${v+de()}px ${U+de()}px, ${de()}px ${U+de()}px)`,xe.appendChild(ae);const oe=V+v/2-k,me=se+U/2-G,be=Math.hypot(oe,me)||1;Q.push({div:ae,dx:oe/be,dy:me/be,delay:be/Math.max(P,ce)*200+Math.random()*70})}Q.forEach(({div:$,dx:j,dy:V,delay:se})=>{const de=70+Math.random()*160,ae=460+Math.random()*460,oe=(Math.random()-.5)*460;$.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.96,offset:0},{transform:`translate(${j*de}px, ${V*de-22}px) rotate(${oe*.3}deg) scale(.9)`,opacity:.9,offset:.2},{transform:`translate(${j*de*1.4}px, ${V*de+ae}px) rotate(${oe}deg) scale(.32)`,opacity:0,offset:1}],{duration:1250,delay:se,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await hs(1530),xe.innerHTML=""}async function ct(){if(E(window.innerWidth,window.innerHeight),Ae(),L(),s.current&&s.current.classList.add("fincine-on"),await hs(900),!m){for(let xe=0;xe<x.length&&!m;xe++){const P=x[xe];A=P.crack,a.current&&(a.current.innerHTML=P.final?P.sub:`${P.sub} · рассинхрон канала <b>${P.crack}/4</b>`),je(xe),ye.focusZ=us(xe),P.final&&(ye.focusY=8);const ce=xe%2===0?1:-1;if(P.final){const re=us(xe)+ud+280;if(await $e(re,0,Fa[xe]??2200,.35,ce),m||(Ze(.4+P.crack*.2),Ve(Math.min(1.5,.45+P.crack*.27),300),T(A,window.innerWidth,window.innerHeight),await hs(700),await $e(us(xe)-Ly,-150,950,.5,ce),m))return}else{const re=ce*70,R=us(xe)+ud;if(P.crack>=2&&setTimeout(()=>{m||(ye.engineOutT=.5)},Fa[xe]*.4),await $e(R,re,Fa[xe]??2200,.55+P.crack*.1,ce),m)return}Ze(.4+P.crack*.2),Ve(Math.min(1.5,.45+P.crack*.27),P.final?360:240+P.crack*30),P.final||ut(.8+P.crack*.2,300+P.crack*20),P.crack>=3&&I(!0),T(A,window.innerWidth,window.innerHeight)}m||(await xt(),!m&&(await ft(850),!m&&(await hs(140),await vt(),!m&&M())))}}return ct(),()=>{m=!0,window.removeEventListener("resize",Fe),cancelAnimationFrame(z),pe.forEach(xe=>xe.dispose()),B==null||B.disposables.forEach(xe=>xe.dispose()),C==null||C.dispose();try{p==null||p.pause()}catch{}}},[]),r.jsxs("div",{className:"fincine-root",onClick:()=>f.current(),children:[r.jsx("canvas",{ref:t,className:"fincine-gl"}),r.jsx("canvas",{ref:i,className:"fincine-crack"}),r.jsx("div",{ref:c,className:"fincine-shatter-layer"}),r.jsx("div",{className:"fincine-vignette"}),r.jsx("div",{className:"fincine-scanlines"}),r.jsx("div",{ref:o,className:"fincine-noise"}),r.jsxs("div",{ref:s,className:"fincine-label","aria-hidden":!h,children:[r.jsx("div",{className:"fincine-eyebrow",children:"// финальный заход"}),r.jsx("div",{ref:a,className:"fincine-sub"})]}),r.jsx("div",{className:"fincine-skip",children:"нажмите, чтобы пропустить →"}),r.jsx(tc,{}),r.jsx("audio",{ref:l,src:"/quiz-party/intro.mp3",preload:"auto"})]})}function fs({gameId:n}){return r.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&$d(n).catch(()=>alert("Сброс не подтверждён. Проверьте состояние игры на пульте."))},children:"⟲ Новая игра"})}function Oy({pack:n,gameState:e}){var he,pe,ge,Oe,ye,Be;const t=e.game_id,i=Dn(t),s=Zi(t),a=Up(e),{totals:o,roundScores:c,rows:l,places:d,scored:u,plan:f}=Op(n,i,s,a),h=a==="bar",m=a==="secret",{game_id:g,round_number:M}=e,x=((he=au(e))==null?void 0:he.epoch)??0,p=e.question_index??0,[_,S]=F.useState(!((pe=n.settings)!=null&&pe.show_final_cinematic));bu(n,_);const w=F.useRef(null),A=rn([l.length],{shrinkBefore:w,minScale:.3}),y=u.map(({r:q,i:B})=>{var Ae;let K=null,ue=-1/0;for(const ve of i){const Fe=((Ae=c.get(ve.id))==null?void 0:Ae[B])??0;Fe>ue&&(ue=Fe,K=ve)}return{round:q,idx:B,team:K,score:ue}}),E=3e3,b=1e4,T=y.length,I=()=>void Ja(ou(e),p+1).catch(nt);F.useEffect(()=>{if(!Bp({bookFin:m,bar:h,step:p,winnerStep:T,cinematicDone:_}))return;const q=p===T?b:E,B={game_id:g,round_number:M,phase:"finale",question_index:p,finaleEpoch:x};let K=!1;const ue=setTimeout(()=>void cu(B,p+1,()=>K).catch(nt),q);return()=>{K=!0,clearTimeout(ue)}},[m,h,p,T,_,g,M,x]);const[L,C]=F.useState(0);F.useEffect(()=>{if(C(0),m||l.length===0)return;let q=!1,B=0,K;const ue=()=>{q||(B+=1,C(B),!(B>=l.length)&&(K=setTimeout(ue,Math.max(320,900-90*B))))};return K=setTimeout(ue,Math.max(320,900-90*B)),()=>{q=!0,clearTimeout(K)}},[l.length,p,h,m]);const D=Tt(n.theme);if(!_)return n.theme==="theatre"?r.jsx(Mm,{onDone:()=>S(!0)}):D?r.jsx(Zm,{hues:i.map(q=>Cn(q.color)),onDone:()=>S(!0)}):r.jsx(Uy,{onDone:()=>S(!0)});if(f)return r.jsx(h0,{pack:n,teams:i,plan:f,gameState:e,newGame:r.jsx(fs,{gameId:t})},x);if(n.theme==="theatre"){const q=h?d.length:T+1;return r.jsxs(r.Fragment,{children:[r.jsx(vm,{places:d,pack:n,rows:l,scores:c,bar:h,step:p,revealed:L,winners:y}),r.jsx(St,{children:p<q?r.jsx("button",{onClick:I,children:"Дальше →"}):r.jsx(fs,{gameId:t})})]})}if(D){const q=r.jsx(St,{children:r.jsx(fs,{gameId:t})}),B=u.map(ve=>ve.i),K={kind:"final",title:"Итоги игры",sub:"разбивка по раундам",flip:!1,cols:B.map(ve=>Ft(n,ve)),rows:dc(l,c,B,Wn)},ue=r.jsxs(r.Fragment,{children:[r.jsx(uc,{view:K,reveal:L,flipKey:null}),q]}),Ae=I;if(h){if(p>=d.length)return ue;const ve=new Set(d.slice(0,p+1)),Fe=Sm(l,Wn,Cn).filter(je=>ve.has(je.place));return r.jsx(Bi,{view:{state:"medals",slots:Fe},step:`medals-${p}`,only:d[p]-1,onClick:Ae})}if(p<T){const ve=y.map(Fe=>({n:Ft(n,Fe.idx),name:Fe.round.title_lines.join(" ").replace(/\s+/g," ").trim(),team:Fe.team?{name:Fe.team.name,color:Wn(Fe.team.color)}:null,pts:Fe.team?Fe.score:0}));return r.jsx(Bi,{view:{state:"retro",cards:ve,shown:p+1},step:`retro-${p}`,only:p,onClick:Ae})}if(p===T){const ve=l.filter(Fe=>Fe.place===1);return r.jsx(Bi,{view:{state:"winner",names:ve.map(Fe=>({name:Fe.team.name,color:Wn(Fe.team.color)})),sum:((ge=ve[0])==null?void 0:ge.total)??0,hues:i.map(Fe=>Cn(Fe.color))},step:"winner",onClick:Ae})}return ue}const O=["#ffd700","#ff2fa0","#00e5ff","#b6ff3c","#ff8c42"],z=r.jsx(r.Fragment,{children:Array.from({length:5},(q,B)=>r.jsxs("div",{className:"fw-burst",style:{left:`${12+B*19}%`,top:`${18+B%3*14}%`},children:[r.jsx("span",{className:"fw-flash",style:{background:`radial-gradient(circle, ${O[B%O.length]}55, transparent 70%)`,"--dur":`${2.2+B*.3}s`,"--delay":`${B*.45}s`}}),Array.from({length:10},(K,ue)=>r.jsx("span",{className:"fw-spark",style:{background:O[(B+ue)%O.length],"--a":`${ue*36}deg`,"--dur":`${2.2+B*.3}s`,"--delay":`${B*.45}s`}},ue))]},B))}),Y=n.theme==="ny_book",W=Y?` bk-fin bk-fin-v${Jp()}`:"",ne=Y?[...Qp]:["РЕЗУЛЬТАТЫ"],Z=r.jsxs("div",{className:"fin-breakdown",children:[r.jsx("div",{className:"mono-tag",children:"РАЗБИВКА ПО РАУНДАМ"}),r.jsx("div",{className:"fin-table-wrap",children:r.jsxs("table",{ref:A,className:`fin-table${hc(l.length)}`,style:{"--half":Math.ceil(l.length/2)},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),n.rounds.map((q,B)=>!q.off_scoreboard&&r.jsxs("th",{children:["Р",Ft(n,B),Y&&r.jsx("small",{className:"fin-rname",children:q.title_lines.join(" ").replace(/\s+/g," ").trim()})]},q.id)),r.jsx("th",{children:Y?"Итого":"Σ"})]})}),r.jsx("tbody",{children:l.map(({team:q,place:B,shared:K},ue)=>{const Ae=ue>=l.length-L;return r.jsxs("tr",{style:{"--tc":q.color},className:`fin-row${B<=3?" top3":""}${B===1?" fin-first":""}${Ae?" is-in":" is-veiled"}`,children:[r.jsxs("td",{className:"fin-pos",children:[B<=3&&r.jsx(fc,{place:B}),B,K&&r.jsx("span",{className:"sb-eq",children:"="})]}),r.jsx("td",{style:{color:q.color},children:n.theme==="ny_book"?r.jsx(Or,{em:!0,ch:1.9,name:q.name,color:q.color,icon:q.icon}):r.jsx("span",{className:"sb-name",children:q.name})}),n.rounds.map((ve,Fe)=>{var je;return!ve.off_scoreboard&&r.jsx("td",{children:((je=c.get(q.id))==null?void 0:je[Fe])??0},ve.id)}),r.jsx("td",{children:r.jsx("b",{children:o.get(q.id)??0})})]},q.id)})})]})})]});if(h){if(p>=d.length)return r.jsxs("div",{className:`host-screen grid-bg fin-screen${W}`,children:[z,r.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),r.jsx(Tn,{ref:w,theme:n.theme,lines:ne}),Z,r.jsx(St,{children:r.jsx(fs,{gameId:t})})]});const q=d[p],B=l.filter(K=>K.place===q);return r.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:I,children:[q===1&&z,r.jsx("div",{className:"mono-tag",children:"НАГРАЖДЕНИЕ"}),r.jsxs("div",{className:`fin-award p${q}`,children:[r.jsxs("div",{className:"fin-award-place",children:[q," МЕСТО"]}),r.jsx("div",{className:"fin-award-medal",children:r.jsx(Qa,{theme:n.theme,place:q})}),B.length>0?B.map(K=>Y?r.jsxs("div",{className:"fin-award-name bk-aw",children:[K.team.icon&&r.jsx(Oi,{className:"bk-aw-mark",icon:K.team.icon,color:K.team.color}),K.team.name]},K.team.id):r.jsx("div",{className:"fin-award-name",style:{color:K.team.color},children:K.team.name},K.team.id)):r.jsx("div",{className:"fin-award-name",children:"—"})]})]})}if(p<T){const q=y[p];return r.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:I,children:[r.jsx("div",{className:"mono-tag",children:"ВСПОМИНАЕМ ИГРУ"}),r.jsxs("div",{className:"fin-slide",children:[r.jsxs("div",{className:"fin-slide-round",children:["Раунд ",Ft(n,q.idx)," · ",q.round.title_lines.join(" ")]}),r.jsx("div",{className:"fin-slide-label",children:"лучший результат"}),Y&&q.team?r.jsxs("div",{className:"fin-slide-team bk-aw",children:[q.team.icon&&r.jsx(Oi,{className:"bk-aw-mark",icon:q.team.icon,color:q.team.color}),q.team.name]}):r.jsx("div",{className:"fin-slide-team",style:{color:(Oe=q.team)==null?void 0:Oe.color},children:((ye=q.team)==null?void 0:ye.name)??"—"})]}),r.jsx("div",{className:"fin-progress",children:r.jsx("i",{style:{animationDuration:"3s"}})},p),r.jsx("div",{className:"fin-dots",children:y.map((B,K)=>r.jsx("span",{className:K===p?"on":""},K))})]})}if(p===T){const q=l.filter(B=>B.place===1);return r.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:I,children:[z,r.jsx("div",{className:"mono-tag",children:q.length>1?"ПОБЕДИТЕЛИ ИГРЫ":"ПОБЕДИТЕЛЬ ИГРЫ"}),r.jsxs("div",{className:"fin-award p1",children:[r.jsx("div",{className:"fin-award-medal",children:r.jsx(Qa,{theme:n.theme,place:1})}),q.length>0?q.map(B=>Y?r.jsxs("div",{className:"fin-award-name bk-aw",children:[B.team.icon&&r.jsx(Oi,{className:"bk-aw-mark",icon:B.team.icon,color:B.team.color}),B.team.name]},B.team.id):r.jsx("div",{className:"fin-award-name",style:{color:B.team.color},children:B.team.name},B.team.id)):r.jsx("div",{className:"fin-award-name",children:"—"}),r.jsx("div",{className:"fin-award-score",children:((Be=q[0])==null?void 0:Be.total)??0})]}),r.jsx("div",{className:"fin-progress",children:r.jsx("i",{style:{animationDuration:"10s"}})},"w")]})}return r.jsxs("div",{className:`host-screen grid-bg fin-screen${W}`,children:[z,r.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),r.jsx(Tn,{ref:Y?w:void 0,theme:n.theme,lines:ne}),Z,r.jsx(St,{children:r.jsx(fs,{gameId:t})})]})}const qo=1e3,Ms=292,By=Array.from({length:70},(n,e)=>({x:e*977%1900+10,y:e*613%1040+20,s:2+e%3,d:e%9*.6})),ky=[{x:60,y:80,w:860,h:860}];function dh(n,e,t){const i=$f(n.bb,e,t);return{g:i,cx:o=>i.OX+(o-n.bb.c0)*i.P+i.P/2,cy:o=>i.OY+(o-n.bb.r0)*i.P+i.P/2,orb:i.P*(e==="complete"?.72:.62)}}function uh({m:n,mode:e,title:t,qn:i,qcount:s,cur:a,next:o=null,past:c,shown:l,curLit:d,clue:u,parts:f,lifts:h,tally:m,n:g,total:M,rootRef:x,cls:p="",bottom:_,right:S,maxW:w,side:A,timer:y=!0}){var q;const E=e!=="question",b=e==="complete",{cx:T,cy:I,orb:L}=dh(n,e,{bottom:_,right:S,maxW:w}),C=a!=null?n.wordCells(a):[],D=new Set(C.map(B=>`${B.r},${B.c}`)),O=new Set(o!=null?n.wordCells(o).map(B=>`${B.r},${B.c}`):[]),z=B=>n.wordCells(B).map((K,ue)=>`${ue?"L":"M"} ${T(K.c)} ${I(K.r)}`).join(" "),Y=a!=null?((q=n.W(a))==null?void 0:q.word)??"":"",W=iu(Math.max(1,...(f??[]).map(B=>B.rows.length)),Math.max(Y.length,...(f??[]).map(B=>{var K;return((K=n.W(B.num))==null?void 0:K.word.length)??0}))),ne=W.ROWH===88&&W.COL===62&&W.lt===54,Z=ne?void 0:{"--lt":`${W.lt}px`,"--ltf":`${Math.round(W.lt*.555)}px`,"--gap":`${W.COL-W.lt}px`},he=B=>{const K=n.cellNums(B),ue=`${B.r},${B.c}`,Ae=K.some(Fe=>l(Fe)),ve=D.has(ue)&&!b;return b?"rev":ve?d?"rev":E?"seal":"act":Ae?"rev":K.some(Fe=>c(Fe))?"seal":"cold"},pe=B=>B.rows.map((K,ue)=>r.jsxs("div",{className:`cwC-trow ${B.cls}`,"data-ti":ue,style:{top:W.ROW0+ue*W.ROWH-W.ROWH/2,...ne?null:{height:W.ROWH,...Z},...B.hidden?{opacity:0}:null},children:[r.jsx("span",{className:`cwC-nm ${B.cls}`,style:{color:K.color},children:K.name}),r.jsx("span",{className:"cwC-cells",children:B.covered?r.jsx("span",{className:"cwC-al",children:Array.from({length:n.W(B.num).word.length},(Ae,ve)=>r.jsx("i",{className:"cwC-lt cov",children:r.jsx("b",{className:"ch",style:{opacity:0},children:"•"})},ve))}):r.jsx(zy,{answer:K.answer,word:n.W(B.num).word,judged:B.judged})}),!B.covered&&B.judged&&r.jsx(Gy,{v:K.verdict})]},K.key)),ge=B=>r.jsxs("div",{className:`cwC-ans ${B.cls}`,style:{top:Ms-44,...Z,...B.hidden?{opacity:0}:null},children:[r.jsx("span",{className:`cwC-lab ${B.cls}`,children:"Правильный ответ"}),r.jsx("span",{className:"cwC-cells",children:r.jsx("span",{className:"cwC-al",children:[...n.W(B.num).word.toUpperCase()].map((K,ue)=>r.jsx("i",{className:"cwC-lt ok big",children:r.jsx("b",{className:"ch",style:B.covered?{opacity:0}:void 0,children:K})},ue))})})]}),Oe=B=>r.jsxs("div",{className:`cwC-rec ${B.cls}${Er(B.clue)}`,style:B.hidden?{opacity:0}:void 0,children:[r.jsxs("em",{children:["Разбор · слово ",B.num," · ",n.dirRu(B.num),B.recExtra??""]}),B.clue,B.note?r.jsx("span",{className:"cwC-rnote",children:B.note}):null]}),ye=m?Wf(m.rows.length,n.nums.length):null,Be=!ye||ye.step===92&&ye.pip===40;return r.jsxs(gn,{rects:ky,n:g,rootRef:x,cls:`s3 cw cwC ${p}`,children:[rc(t,i,s),r.jsx("div",{className:"cwC-dust","aria-hidden":!0,children:By.map((B,K)=>r.jsx("i",{style:{left:B.x,top:B.y,width:B.s,height:B.s,animationDelay:`${B.d}s`}},K))}),r.jsxs("div",{className:"cwC-map",children:[r.jsxs("svg",{className:"cwC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[n.nums.map(B=>{const K=b||c(B),ue=B===a&&!b;return r.jsx("path",{className:`cwC-line${ue?" now":K?" old":""}`,"data-n":B,...B===o?{"data-nx":1}:{},d:z(B)},B)}),h&&C.map((B,K)=>{const ue=qo+K*W.COL+W.COL/2,Ae=T(B.c),ve=I(B.r);return r.jsx("path",{className:"cwC-beam","data-k":K,d:`M ${Ae} ${ve} C ${Ae+120} ${ve} ${ue-160} ${Ms} ${ue} ${Ms}`},K)})]}),n.cells.map(B=>{const K=n.cellNums(B),ue=`${B.r},${B.c}`,Ae=D.has(ue)&&!b,ve=C.findIndex(Fe=>Fe===B);return r.jsxs("div",{className:`cwC-orb ${he(B)}${B.words.length>1?" x":""}`,"data-n":K.join(" "),style:{left:T(B.c)-L/2,top:I(B.r)-L/2,width:L,height:L,"--d":`${(B.r*3+B.c)%7*.5}s`},...Ae&&E?{"data-cur":1,"data-k":ve,...K.some(Fe=>l(Fe))?{"data-old":1}:{}}:{},...O.has(ue)?{"data-nx":1}:{},children:[B.words.length>1&&r.jsx("i",{className:"flare"}),r.jsx("span",{className:"core",children:r.jsx("b",{className:"ch",style:{fontSize:L*.56},children:B.ch})}),B.num&&r.jsx("em",{className:"num",style:{left:-L*.1,top:-L*.28},children:B.num})]},ue)})]}),A,!E&&u&&r.jsxs("div",{className:"cwC-clue",children:[a!=null&&r.jsxs("div",{className:"k",children:["слово ",a," · ",n.dirRu(a)," · ",Y.length," ",jy(Y.length)]}),r.jsx("div",{className:`t${Er(u.text)}`,children:u.text}),u.answer?r.jsx("div",{className:"cwC-open",children:u.answer}):null,u.note?r.jsx("div",{className:"cwC-note",children:u.note}):null]}),E&&!b&&f&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"cwC-veil"}),f.map(B=>r.jsxs(F.Fragment,{children:[Oe(B),ge(B),pe(B),B.cls==="p1"&&h&&C.map((K,ue)=>r.jsx("div",{className:"cwC-lift","data-k":ue,style:{left:qo+ue*W.COL,top:Ms-W.lt/2,...ne?null:{width:W.lt,height:W.lt,...Z}},children:r.jsx("i",{className:"cwC-lt ok big"})},"l"+ue))]},B.cls+B.num))]}),b&&m&&r.jsxs("div",{className:"cwC-tally",children:[r.jsxs("div",{className:"cwC-rec pd",children:[r.jsx("em",{children:"Кроссворд разгадан"}),"Угадано слов из ",n.nums.length]}),m.rows.map((B,K)=>r.jsxs("div",{className:"cwC-tr",style:{top:ye.top+K*ye.step,...Be?null:{height:Math.min(80,ye.step),"--pip":`${ye.pip}px`,"--pipf":`${Math.round(ye.pip/2)}px`}},children:[r.jsx("span",{className:"cwC-nm",style:{color:B.color},children:B.name}),r.jsx("span",{className:"pips",children:n.nums.map((ue,Ae)=>r.jsx("i",{className:B.pips[Ae]===!0?"ok":B.pips[Ae]===!1?"no":"nil",children:ue},ue))}),r.jsx("b",{className:"sum",children:B.sum})]},B.key))]}),!E&&y&&r.jsx(ac,{n:g,total:M})]})}const jy=n=>{const e=n%10,t=n%100;return e===1&&t!==11?"буква":e>=2&&e<=4&&(t<12||t>14)?"буквы":"букв"};function zy({answer:n,word:e,judged:t=!0}){if(n==null)return r.jsx("span",{className:"cwC-none",children:"не ответили"});const i=Xf(n,e);if(!i)return r.jsx("span",{className:`cwC-txt${Er(n)}`,children:r.jsx("b",{className:"ch",children:n})});const s=Math.max(e.length,i.length);return r.jsx("span",{className:"cwC-al",children:Array.from({length:s},(a,o)=>{const c=i[o];return r.jsx("i",{className:`cwC-lt ${c?t?c.st:"neu":"miss"}`,children:r.jsx("b",{className:"ch",children:(c==null?void 0:c.ch)??""})},o)})})}function Gy({v:n}){return r.jsx("span",{className:`cwC-mk ${n===!0?"ok":n===!1?"no":"nil"}`,children:n===!0?r.jsxs(r.Fragment,{children:[r.jsx("b",{children:"✓"}),r.jsx("em",{children:"+1"})]}):n===!1?r.jsx("b",{children:"✗"}):r.jsx("b",{children:"—"})})}function Hy(n,e,t){const i=Er(n),s=i.includes("xxl")?31:i.includes("xl")?38:i.includes("lg")?44:52,o=40+Math.max(1,Math.ceil(n.length/(1260/(s*.52))))*s*1.14+(e?62:0)+(t?Math.ceil(t.length/90)*30:0);return Math.round(1046-o-24)}function Vy({m:n,title:e,qn:t,qcount:i,cur:s,past:a,clue:o,answer:c,note:l,n:d,total:u,side:f,sideN:h}){const m=F.useRef(null),g=F.useMemo(()=>tt.utils.selector(m),[]),M=Hy(o,!!c,c?l:""),x=h?1300:void 0;F.useLayoutEffect(()=>{const w=tt.timeline();return w.fromTo(g(".cwC-dust i"),{opacity:0},{opacity:1,duration:1,stagger:.01},0).fromTo(g(".cwC-line"),{strokeDashoffset:900},{strokeDashoffset:0,duration:1.2,stagger:.08,ease:"power2.out"},.2).fromTo(g(".cwC-orb"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.5,stagger:{each:.016,from:"random"},ease:"back.out(2)"},.4).fromTo(g(".cwC-clue"),{y:30,opacity:0},{y:0,opacity:1,duration:.7},1.2).fromTo(g(".cwC-side"),{opacity:0},{opacity:1,duration:.7},.8),()=>{w.kill()}},[]);const p=!!c,_=F.useRef(p);F.useLayoutEffect(()=>{if(!p||_.current){_.current=p;return}_.current=!0;const w=tt.timeline();return w.fromTo(g(".cwC-orb.rev .ch"),{opacity:0},{opacity:1,duration:.4,stagger:.1},0).fromTo(g(".cwC-open, .cwC-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5,stagger:.15},.3),()=>{w.kill()}},[p]);const S=h>0&&f?r.jsx("div",{className:`cwC-side${h>2?" grid":""}`,style:{left:1340,right:40,top:110,height:Math.max(180,M-130)},children:f}):null;return r.jsx(uh,{m:n,mode:"question",title:e,qn:t,qcount:i,cur:s,past:w=>a.has(w),shown:()=>!1,curLit:p,clue:{text:o,answer:c??void 0,note:c&&l?l:void 0},n:d,total:u,rootRef:m,cls:`st-question${p?" open":""}`,bottom:M,right:x,side:S})}function Wy({m:n,title:e,qn:t,qcount:i,cur:s,reviewed:a,revealed:o,checked:c,clue:l,note:d,rows:u,answered:f,tally:h,side:m,sideN:g}){var C;const M=F.useRef(null),x=F.useMemo(()=>tt.utils.selector(M),[]),[p,_]=F.useState(o?"open":"covered"),[S,w]=F.useState(!1);F.useEffect(()=>{o?p==="covered"&&_("anim"):_("covered")},[o]);const A=c&&p==="open",y=S&&h?"complete":"review",E=s!=null?((C=n.W(s))==null?void 0:C.word)??"":"",b=iu(u.length,E.length);F.useLayoutEffect(()=>{const D=tt.timeline();return D.fromTo(x(".cwC-veil"),{opacity:0},{opacity:1,duration:.6},0).fromTo(x(".cwC-rec, .cwC-lab, .cwC-nm, .cwC-trow, .cwC-ans, .cwC-side"),{opacity:0,y:-14},{opacity:1,y:0,duration:.5,stagger:.03},.1),()=>{D.kill()}},[]),F.useLayoutEffect(()=>{if(p!=="anim"||s==null)return;const D=n.wordCells(s),O=Math.max(1,D.length),{cx:z,cy:Y,orb:W}=dh(n,"review",{maxW:Kr.review}),ne=tt.timeline({onComplete:()=>_(ge=>ge==="anim"?"open":ge)});ne.fromTo(x(".cwC-ans .ch, .cwC-trow .ch"),{opacity:0},{opacity:0,duration:.01},0).fromTo(x(".cwC-ans .cwC-lt, .cwC-trow .cwC-lt, .cwC-trow .cwC-none, .cwC-trow .cwC-txt"),{opacity:0,scale:.4},{opacity:0,scale:.4,duration:.01},0);const Z=Math.min(.12,.5/O);D.forEach((ge,Oe)=>{const ye=x(`.cwC-lift[data-k="${Oe}"]`)[0],Be=z(ge.c)-(qo+Oe*b.COL+b.lt/2),q=Y(ge.r)-Ms,B=.1+Oe*Z,K=B+.9;ye&&ne.fromTo(ye,{x:Be,y:q,scale:W/b.lt,opacity:1},{keyframes:[{x:Be*.4,y:q*.4-60,scale:1.1,duration:.5,ease:"sine.inOut"},{x:0,y:0,scale:1,duration:.4,ease:"power2.out"}]},B).to(ye,{opacity:0,duration:.15},K),ne.fromTo(x(`.cwC-beam[data-k="${Oe}"]`),{strokeDashoffset:600,opacity:0},{strokeDashoffset:0,opacity:.9,duration:.5,ease:"power1.out"},B).to(x(`.cwC-beam[data-k="${Oe}"]`),{opacity:0,duration:.4},K-.1).fromTo(x(`.cwC-ans .cwC-lt:nth-child(${Oe+1})`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.2},K).fromTo(x(`.cwC-ans .cwC-lt:nth-child(${Oe+1}) .ch`),{opacity:0},{opacity:1,duration:.2},K).fromTo(x(`.cwC-orb[data-cur][data-k="${Oe}"]`),{"--on":0,"--glow":.6},{"--on":1,"--glow":1,duration:.35,ease:"power1.out"},K)});const he=Math.max(.1+(O-1)*Z+.9+.5,2),pe=Math.min(.55,2.4/Math.max(1,u.length));return u.forEach((ge,Oe)=>{ne.fromTo(x(`.cwC-trow[data-ti="${Oe}"] .cwC-lt, .cwC-trow[data-ti="${Oe}"] .cwC-none, .cwC-trow[data-ti="${Oe}"] .cwC-txt`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.3,stagger:.04,ease:"back.out(2)"},he+Oe*pe).fromTo(x(`.cwC-trow[data-ti="${Oe}"] .ch`),{opacity:0},{opacity:1,duration:.25,stagger:.04},he+Oe*pe+.1)}),ne.to({},{duration:.3}),()=>{ne.kill()}},[p]),F.useLayoutEffect(()=>{if(!A||y!=="review")return;const D=tt.timeline();return D.fromTo(x(".cwC-mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:.12,ease:"back.out(2.5)"},0),()=>{D.kill()}},[A]);const T=!!h&&A;F.useEffect(()=>{if(!T){w(!1);return}const D=setTimeout(()=>w(!0),8e3);return()=>clearTimeout(D)},[T]),F.useLayoutEffect(()=>{if(y!=="complete")return;const D=tt.timeline();return D.fromTo(x(".cwC-orb"),{"--glow":.4,scale:1},{"--glow":1,scale:1.12,duration:.5,yoyo:!0,repeat:1,stagger:{each:.02,from:"center"}},.2).fromTo(x(".cwC-tally > *"),{opacity:0,x:20},{opacity:1,x:0,duration:.45,stagger:.1},.6),()=>{D.kill()}},[y]);const I=p==="covered",L=s!=null?[{num:s,cls:"p1",covered:I,clue:l,judged:A,recExtra:I&&u.length?` · ответили ${f} ${qf(f)}`:"",note:A&&d?d:void 0,rows:u.map(D=>({...D,verdict:A?D.verdict:null}))}]:[];return r.jsx(uh,{m:n,mode:y,title:e,qn:t,qcount:i,cur:s,past:D=>a.has(D),shown:D=>a.has(D),curLit:p==="open",parts:L,lifts:p==="anim",tally:y==="complete"&&h?{rows:h}:void 0,n:null,total:1,rootRef:M,cls:`st-${y==="complete"?"complete":"review"} rev`,timer:!1,maxW:y==="complete"?Kr.complete:Kr.review,side:y==="review"&&g>0&&m?r.jsx("div",{className:`cwC-side${g>1?" row":""}`,style:{left:44,top:96,width:540,height:190},children:m}):void 0})}const md=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n),Ki=n=>{var e;return((e=n.settings)==null?void 0:e.grid)??null};function hh(n){const e=Ki(n),t=F.useMemo(()=>Yf(e),[e]),i=F.useMemo(()=>Kf(e,n.questions),[e,n.questions]);return{m:t,nums:i}}const fh=(n,e)=>r.jsx("div",{className:"cwC-sc",children:r.jsx("img",{src:n,alt:""})},e);function $y({pack:n,round:e,q:t,qIndex:i,qCount:s,gameState:a,effectsSlot:o,actionsSlot:c}){var b;const{m:l,nums:d}=hh(e),u=a.timer_started_at,f=Qo(u,e.timer_seconds,!0),m=((b=n.settings)!=null&&b.answers_reveal&&e.answers_reveal==="after_question",e.answers_reveal??"after_round")==="after_question"&&a.reveal,g=new Set(d.slice(0,i).filter(T=>T!=null)),M=t.media.question??[],x=t.media.hidden?[]:M.filter(Xd),p=M.filter(T=>/\.(mp4|webm)$/i.test(T)),_=t.media.answer??[],S=m?_.filter(T=>!md(T)):[],w=m?_.find(md):void 0,A=S.length?S:x,y=t.answer.mode==="crossword_word"?t.answer.word:"",E=[...A.slice(0,4).map((T,I)=>fh(rt(T),I)),...t.media.hidden?[]:p.map((T,I)=>r.jsx("div",{className:"cwC-sc",children:r.jsx(Yc,{src:rt(T),hidden:!1,waitFor:!!t.media.voice,go:!!u})},"v"+I))];return r.jsxs(r.Fragment,{children:[r.jsx(tc,{}),o,w&&r.jsx(qd,{src:rt(w)}),t.media.hidden&&p.map((T,I)=>r.jsx(Yc,{src:rt(T),hidden:!0,waitFor:!!t.media.voice,go:!!u},I)),r.jsx(Vy,{m:l,title:e.title_lines.join(" "),qn:i+1,qcount:s,cur:d[i]??null,past:g,clue:t.question_text.trim(),answer:m?y.toUpperCase():null,note:t.answer_note??"",n:u?f.left:e.timer_seconds,total:e.timer_seconds,side:E,sideN:E.length}),c]})}function Xy({pack:n,round:e,q:t,step:i,answers:s,teams:a,allTeams:o,revealed:c,checked:l,paper:d,effects:u,imgs:f,video:h,actions:m}){const{m:g,nums:M}=hh(e),x=(T,I)=>I?I.is_correct??ci(T.answer,I.answer_text):null,p=s.filter(T=>T.question_ref===`q-${t.id}`),_=[...a,...o.filter(T=>!a.some(I=>I.id===T.id)&&s.some(I=>I.team_id===T.id))],S=T=>Wi(Cn(T)),w=d?[]:_.map(T=>{var C;const I=p.find(D=>D.team_id===T.id),L=((C=I==null?void 0:I.answer_text)==null?void 0:C.trim())||null;return{key:T.id,name:`${"icon"in T&&T.icon?`${T.icon} `:""}${T.name}`,color:S(T.color),answer:L,verdict:x(t,I)}}),A=p.filter(T=>{var I;return(I=T.answer_text)==null?void 0:I.trim()}).length,y=new Set(M.slice(0,i).filter(T=>T!=null)),E=i>=e.questions.length-1;let b=null;return E&&!d&&_.length&&(b=_.map((T,I)=>{const L=g.nums.map(C=>{const D=M.indexOf(C),O=e.questions[D];return O?x(O,s.find(z=>z.question_ref===`q-${O.id}`&&z.team_id===T.id)):null});return{key:T.id,name:T.name,color:S(T.color),pips:L,sum:L.filter(C=>C===!0).length,i:I}}).sort((T,I)=>I.sum-T.sum||T.i-I.i)),r.jsxs(r.Fragment,{children:[u,r.jsx(Wy,{m:g,title:e.title_lines.join(" "),qn:i+1,qcount:e.questions.length,cur:M[i]??null,reviewed:y,revealed:c,checked:l,clue:t.question_text.trim(),note:t.answer_note??"",rows:w,answered:A,tally:b,side:[...h?[r.jsx("div",{className:"cwC-sc",children:h},"v")]:[],...f.slice(0,h?1:2).map((T,I)=>fh(rt(T),I))],sideN:Math.min(2,f.length+(h?1:0))}),m]})}const Oa={top:92,bottom:1050,head:56};function qy(n){if(n<=7)return{cols:1,rowH:null,gap:8,nameFs:21,txtFs:32,mk:56,txtLines:2,padL:44};const e=n<=12?1:2,t=Math.ceil(n/e),i=n<=12?6:5,s=Math.floor((Oa.bottom-Oa.top-Oa.head-i*(t-1))/t),a=Math.min(1,s/118);return e===1?{cols:e,rowH:s,gap:i,nameFs:Math.round(Math.max(15,21*Math.sqrt(a))),txtFs:Math.round(Math.max(20,32*a)),mk:Math.round(Math.max(30,56*a)),txtLines:s>=90?2:1,padL:34}:{cols:e,rowH:s,gap:i,nameFs:s>=60?15:13,txtFs:s>=60?20:17,mk:s>=60?30:24,txtLines:1,padL:22}}const un={width:1800,gap:10,labH:100};function ph(n){if(n<=0)return{cols:0,rows:0,cw:null,rowH:0,gap:0,nameFs:17,txtFs:25,mk:34,lift:0,height:0};if(n===6)return{cols:6,rows:1,cw:null,rowH:un.labH,gap:10,nameFs:17,txtFs:25,mk:34,lift:0,height:un.labH};const e=n<=6?1:n<=12?2:n<=24?3:4,t=Math.ceil(n/e),i=(un.width-un.gap*5)/6,s=Math.min(e===1?i:440,Math.floor((un.width-un.gap*(t-1))/t)),a=e===1?un.labH:e===2?56:e===3?40:32,o=e===1?10:6,c=e*a+(e-1)*o,l=e===1?[17,25,34]:e===2?[15,21,30]:e===3?[13,17,24]:[12,15,22];return{cols:t,rows:e,cw:s,rowH:a,gap:o,nameFs:l[0],txtFs:l[1],mk:l[2],lift:Math.max(0,c-un.labH),height:c}}function Rc(n,e,t,i,s=Math.round(t*.6),a=.52){const o=Math.max(1,n.length);for(let c=t;c>s;c-=1)if(Math.ceil(o*a*c/e)<=i)return c;return s}const mh="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",xh=(n,e)=>n.text==null?"nil":e?n.ok===!0?"ok":n.ok===!1?"no":"un":"un",gh=n=>n==="ok"?"✓":n==="no"?"✗":n==="nil"?"—":null,_h=n=>n.stake!=null&&n.stake!==0&&n.text!=null?r.jsxs("small",{className:"stk",children:[" · ",n.stake]}):null;function Yy({rows:n,phase:e="all",judged:t=!0,lay:i,count:s}){const a=!!i,o=i?{"--rh":`${i.rowH??118}px`,"--gap":`${i.gap}px`,"--nfs":`${i.nameFs}px`,"--tfs":`${i.txtFs}px`,"--mks":`${i.mk}px`,"--tl":i.txtLines,"--pl":`${i.padL}px`,"--cols":i.cols}:void 0,c=i?(580-(i.cols-1)*12)/i.cols-i.padL-i.mk-30:0;return r.jsxs("div",{className:`s4-teams${a?` g c${i.cols}`:""}`,style:o,children:[r.jsxs("div",{className:"s4-th",children:["Ответы команд",s!=null&&r.jsx("span",{className:"s4-cnt",children:s})]}),n.map((l,d)=>{const u=xh(l,t),f=e==="all"||t?gh(u):null,h=l.text??"не ответили",m=a&&l.text!=null?Rc(h,c,i.txtFs,i.txtLines):void 0;return r.jsxs("div",{className:`s4-ta ${u}`,"data-i":d,children:[r.jsx("svg",{className:"s4-ta-bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:mh})}),r.jsx("span",{className:"nm",style:{color:l.color},children:l.name}),e!=="open"&&r.jsx("span",{className:"dots",children:"• • •"}),e!=="dots"&&r.jsxs("span",{className:"txt",style:m&&m!==i.txtFs?{fontSize:m}:void 0,children:[h,_h(l)]}),(e==="all"||f!=null)&&r.jsx("i",{className:"mk",children:f})]},l.key)})]})}function vh({rows:n,top:e=958,phase:t="all",judged:i=!0,lay:s,count:a}){const o=!!s,c={top:e};s&&Object.assign(c,{"--cols":s.cols,"--cw":s.cw!=null?`${s.cw}px`:"1fr","--rh":`${s.rowH}px`,"--gap":`${s.gap}px`,"--nfs":`${s.nameFs}px`,"--tfs":`${s.txtFs}px`,"--mks":`${s.mk}px`});const l=s?s.cw??(un.width-un.gap*5)/6:0;return r.jsxs(r.Fragment,{children:[a!=null&&r.jsx("div",{className:"s4-scnt",style:{top:e-40},children:a}),r.jsx("div",{className:`s4-strip${o?` g r${s.rows}`:""}`,style:c,children:n.map(d=>{const u=xh(d,i),f=t==="all"||i?gh(u):null,h=d.text??"не ответили",m=o&&d.text!=null?Rc(h,l-s.mk-40,s.txtFs,1):void 0;return r.jsxs("div",{className:`s4-sl ${u}`,children:[r.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:mh})}),r.jsx("span",{className:"nm",style:{color:d.color},children:d.name}),o&&t!=="open"&&t!=="all"&&r.jsx("span",{className:"dots",children:"• • •"}),t!=="dots"&&r.jsxs("span",{className:"txt",style:m&&m!==s.txtFs?{fontSize:m}:void 0,children:[h,_h(d)]}),(t==="all"||f!=null)&&r.jsx("i",{className:"mk",children:f})]},d.key)})})]})}const Ky="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",Zy={text:"revtext",mc:"revmc",img:"revimg",imgopt:"revimgopt"},Yo={top:84,width:1160};function Mh(n){const e=(t,i)=>Math.ceil(Math.max(1,n.length)*.5*t/Yo.width)<=i;for(const[t,i]of[[40,3],[34,4],[30,5]])if(e(t,i))return t;return 26}const Jy=(n,e=Mh(n))=>Yo.top+Math.ceil(Math.max(1,n.length)*.5*e/Yo.width)*e*1.14;function Ba(n,e,t,i,s=40){const a=n.toUpperCase().split(/\s+/).filter(Boolean);for(let o=t;o>=s;o-=2){const c=u=>u.length*(.66*o+6);if(a.some(u=>c(u)>e))continue;let l=1,d=0;for(const u of a){const f=(d?.35*o:0)+c(u);d&&d+f>e?(l++,d=c(u)):d+=f}if(l*o<=i)return{fs:o,lines:l}}return{fs:s,lines:3}}function Qy(n,e=0){var h;const t=Mh(n.question),i=Jy(n.question,t),s=Math.max(190,Math.round(i+22));let a=[],o=[];if(n.kind==="img"&&n.photos.length){const m=n.photos.slice(0,4),g=((h=n.captions)!=null&&h.length?620:710)-s;if(m.length===1&&!m[0].video)a=[pr(m[0],380+e,s,640,880-s)];else if(m.length===1)a=[pr(m[0],650+e,s,900,g)];else{const x=m.reduce((A,y)=>A+y.w/y.h,0),p=Math.round(Math.min(g,(1160-40*(m.length-1))/x)),_=m.map(A=>Math.round(A.w/A.h*p)),S=_.reduce((A,y)=>A+y,0)+40*(m.length-1);let w=Math.round(650+e-S/2);a=_.map(A=>{const y={x:w,y:s,w:A,h:p};return w+=A+40,y})}o=m.map(M=>M.video?Ky:M.src)}if(n.kind==="imgopt"&&n.photos.length){const m=n.photos.length,g=m<=3?m:m===4?2:3,M=Math.ceil(m/g),x=1200/g,p=(890-s+40)/M;a=n.photos.map((_,S)=>pr(_,60+e+x*(S%g+.5),Math.round(s+Math.floor(S/g)*p),x-80,Math.min(520,p-40))),o=n.photos.map(_=>_.src)}const c=Math.max(1,n.options.length),l=1160/c,d=n.kind==="img"&&n.photos.length===1&&!n.photos[0].video,u=d?Ba(n.answer,540,330,104):n.kind==="img"?Ba(n.answer,1160,104,150):Ba(n.answer,1160,150,250),f=d?Math.max(s+70,s+Math.round(a[0].h/2)-40):0;return{side:d,sideTop:f,dx:e,recallFs:t,frame:{rects:a,srcs:o},ans:u,ansBase:n.kind==="img"?104:150,cx:m=>70+e+l*(m+.5),optW:Math.min(270,Math.round(l-20)),flower:Math.min(1,l/290),optFs:Math.min(32,...n.options.map(m=>Rc(m.text,Math.min(270,Math.round(l-20)),32,3,20,.56))),noteTop:n.kind==="text"?730:n.kind==="mc"?900:992}}function e1(n,e){n.fromTo(e(".s4-recall"),{opacity:0,y:-10},{opacity:1,y:0,duration:.5},.1)}function t1(n,e){n.fromTo(e(".s4-th, .s4-ta"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.07},.3).fromTo(e(".s4-ta .txt, .s4-ta .mk"),{opacity:0},{opacity:0,duration:.01},.3)}function n1(n,e,t){n.to(e(".s4-ta .dots"),{opacity:0,duration:.3,stagger:.06},t).fromTo(e(".s4-ta .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.07},t)}function i1(n,e,t,i=.2){n.fromTo(e(".s4-ta .mk"),{opacity:0,scale:0,rotation:-40},{opacity:1,scale:1,rotation:0,duration:.4,stagger:i,ease:"back.out(2.4)"},t)}const yh=n=>n.replace(/\s/g,"").length;function s1(n,e,t,i,s,a=!1){const{R:o,k:c}=s,l=yh(t.answer);if(t.kind==="text")return n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},o-.4).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},o).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},o+.1).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1.2},o+.6).fromTo(e(".s4-fl"),{scale:0,rotation:-60},{scale:1,rotation:0,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},o+l*c+.3),{show:o+.9,mark:o+l*c+1.2};if(t.kind==="mc"){const u=t.correct;return t.options.forEach((f,h)=>{h===u?n.fromTo(e(`.s4-mf[data-i="${h}"]`),{scale:1},{scale:1.25,svgOrigin:"0 0",duration:.9,ease:"back.out(2)"},o+.9).fromTo(e(`.s4-mf[data-i="${h}"] .pt`),{fill:"#c9b6ff"},{fill:"#ffd986",duration:.9},o+.9).fromTo(e(`.s4-halo[data-i="${h}"]`),{opacity:0,attr:{r:36}},{opacity:1,attr:{r:124},duration:.9,ease:"power2.out"},o+.9).fromTo(e(`.s4-opt[data-i="${h}"]`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.6},o+1):u>=0&&n.to(e(`.s4-mf[data-i="${h}"]`),{scale:.62,rotation:h%2?-16:16,svgOrigin:"0 0",duration:1,ease:"power2.inOut"},o+.2+h*.1).to(e(`.s4-mf[data-i="${h}"] .pt`),{fill:"#5d5a7a",duration:1},o+.2+h*.1).to(e(`.s4-opt[data-i="${h}"]`),{opacity:.45,duration:.8},o+.3+h*.1)}),n.fromTo(e(".s4-gl"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.3,ease:"power1.in"},o),{show:o+.9,mark:o+2.3}}if(t.kind==="img"){const u=s.lt??o+1.1,f=i.bloom.map((m,g)=>g),h=m=>Object.fromEntries(f.map(g=>[g,m]));return a&&f.length&&n.fromTo(i.grow,h(0),{...h(1),duration:.6,ease:"power2.out"},o).fromTo(i.reveal,h(0),{...h(1),duration:.6,ease:"power2.inOut"},o+.2),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o),f.length&&n.fromTo(i.bloom,h(0),{...h(1),duration:1.4,ease:"power1.out"},o+.6),n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},u-.3).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},u-.1).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},u).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1},u+.3),{show:u+.5,mark:u+1.9}}const d=t.correct;return t.photos.forEach((u,f)=>{f===d?n.fromTo(i.bloom,{[f]:0},{[f]:1,duration:1.4,ease:"power1.out"},o+.8):d>=0&&n.fromTo(i.reveal,{[f]:1},{[f]:0,duration:1.1,ease:"power2.in"},o+.2+f*.12)}),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o+.5).fromTo(e(".s4-capt"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},o+1.8),{show:o+1.4,mark:o+2.8}}const xd=(n,e,t,i)=>Array.from({length:n},(s,a)=>r.jsx("g",{transform:`rotate(${a*360/n})`,children:r.jsx("ellipse",{className:"pt",cx:"0",cy:i,rx:e,ry:t})},a));function ka(n){const e=n.toUpperCase().split(/\s+/).filter(Boolean);return e.length<=1?(e[0]??"").split("").map((t,i)=>r.jsx("span",{className:"l",children:t},i)):e.map((t,i)=>r.jsx("span",{className:"wd",children:t.split("").map((s,a)=>r.jsx("span",{className:"l",children:s},a))},i))}function r1({d:n,ly:e,fs:t,rows:i,phase:s="all",judged:a=!0,colLay:o,count:c,shown:l=!0,n:d=null,rootRef:u,cls:f="",video:h}){const{dx:m}=e,g=y=>y+m,M=[{x:g(40),y:80,w:1220,h:900},...i?[{x:1270,y:90,w:620,h:860}]:[]],x=e.recallFs!==40?{fontSize:e.recallFs,left:g(70)}:m?{left:g(70)}:void 0,p=y=>({left:g(70),width:1160,top:y,...e.ans.fs!==e.ansBase?{fontSize:e.ans.fs}:{}}),_=n.answer.trim().includes(" ")?" wrap":"",S=n.correct,w=n.kind==="img"?n.photos.findIndex(y=>y.video):-1,A=w>=0?e.frame.rects[w]:null;return r.jsxs(gn,{rects:M,n:d,rootRef:u,cls:`s3 s4 st-${Zy[n.kind]}${f}`,children:[r.jsxs("div",{className:"s3-head",children:[r.jsx("b",{children:n.title}),r.jsxs("span",{children:["разбор · вопрос ",n.qn," / ",n.qcount]})]}),e.frame.rects.length>0&&r.jsx(_u,{rects:e.frame.rects,srcs:e.frame.srcs,fs:t}),n.kind==="text"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&r.jsxs(r.Fragment,{children:[r.jsx("i",{className:"s4-glow",style:{left:g(120),top:330,width:1060,height:340}}),r.jsx("div",{className:"s4-lab",style:{left:g(70),width:1160,top:300},children:"Правильный ответ"}),r.jsx("div",{className:`s4-ans${_}`,style:p(350),children:ka(n.answer)}),r.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"s4-vine",d:`M ${g(250)} 650 C ${g(380)} 690 ${g(520)} 620 ${g(650)} 660 S ${g(920)} 690 ${g(1020)} 640`}),r.jsx("path",{className:"s4-vine-light",d:`M ${g(250)} 650 C ${g(380)} 690 ${g(520)} 620 ${g(650)} 660 S ${g(920)} 690 ${g(1020)} 640`}),r.jsx("g",{transform:`translate(${g(1100)} 636)`,children:r.jsxs("g",{className:"s4-fl",children:[xd(8,13,26,-30),r.jsx("circle",{r:"12",className:"ct"})]})})]})]})]}),n.kind==="mc"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:x,children:n.question}),r.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"s4-ground",d:`M ${g(70)} 700 C ${g(400)} 690 ${g(800)} 712 ${g(1230)} 696`}),l&&S>=0&&r.jsx("path",{className:"s4-gl",d:`M ${g(70)} 700 C ${g(300)} 692 ${e.cx(S)-200} 706 ${e.cx(S)} 700`}),n.options.map((y,E)=>r.jsxs("g",{transform:`translate(${e.cx(E)} 520)${e.flower<1?` scale(${e.flower.toFixed(3)})`:""}`,children:[r.jsx("path",{className:"s4-stem",d:"M 0 60 C -10 110 10 150 0 180"}),r.jsx("circle",{className:"s4-halo","data-i":E,r:"124"}),r.jsxs("g",{className:"s4-mf","data-i":E,children:[xd(8,22,44,-52),r.jsx("circle",{r:"34",className:"ct"})]})]},y.key))]}),n.options.map((y,E)=>r.jsxs("div",{className:"s4-opt","data-i":E,style:{left:e.cx(E)-e.optW/2,top:730,...e.optW!==270?{width:e.optW}:{},...e.optFs!==32?{fontSize:e.optFs}:{}},children:[r.jsx("b",{children:y.key}),r.jsx("span",{children:y.text})]},y.key)),n.options.map((y,E)=>r.jsx("b",{className:"s4-key",style:{left:e.cx(E)-24,top:496},children:y.key},y.key))]}),n.kind==="img"&&e.side&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&r.jsxs(r.Fragment,{children:[r.jsx("i",{className:"s4-glow",style:{left:g(700),top:e.sideTop-90,width:620,height:330}}),r.jsx("div",{className:"s4-lab",style:{left:g(740),width:540,top:e.sideTop-48},children:"Правильный ответ"}),r.jsx("div",{className:`s4-ans sm${_}`,style:{left:g(740),width:540,top:e.sideTop,fontSize:e.ans.fs},children:ka(n.answer)})]})]}),n.kind==="img"&&!e.side&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:x,children:n.question}),l&&n.captions&&e.frame.rects.map((y,E)=>n.captions[E]&&r.jsx("div",{className:"s4-rcap",style:{left:y.x-20,top:y.y+y.h+26,width:y.w+40},children:n.captions[E].first?r.jsxs(r.Fragment,{children:[n.captions[E].plain,r.jsx("b",{children:n.captions[E].hot})]}):r.jsxs(r.Fragment,{children:[r.jsx("b",{children:n.captions[E].hot}),n.captions[E].plain]})},"rc"+E)),l&&r.jsxs(r.Fragment,{children:[r.jsx("i",{className:"s4-glow",style:{left:g(120),top:760,width:1060,height:240}}),r.jsx("div",{className:"s4-lab",style:{left:g(70),width:1160,top:744},children:"Правильный ответ"}),r.jsx("div",{className:`s4-ans sm${_}`,style:p(780),children:ka(n.answer)}),r.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"s4-vine",d:`M ${g(330)} 944 C ${g(440)} 970 ${g(520)} 920 ${g(650)} 950 S ${g(860)} 972 ${g(970)} 936`}),r.jsx("path",{className:"s4-vine-light",d:`M ${g(330)} 944 C ${g(440)} 970 ${g(520)} 920 ${g(650)} 950 S ${g(860)} 972 ${g(970)} 936`})]})]})]}),n.kind==="imgopt"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:x,children:n.question}),e.frame.rects.map((y,E)=>r.jsx("b",{className:"s4-pk",style:{left:y.x-6,top:y.y-6},children:n.keys[E]},E)),l&&S>=0&&r.jsxs("div",{className:"s4-capt",style:m?{left:g(70)}:void 0,children:["Ответ: ",r.jsx("b",{children:n.keys[S]}),n.caption?` — ${n.caption}`:""]})]}),i&&r.jsx(Yy,{rows:i,phase:s,judged:a,lay:o,count:c}),A&&h&&r.jsx("div",{className:"s4-vid",style:{left:A.x,top:A.y,width:A.w,height:A.h},children:h}),a&&l&&n.note&&r.jsx("div",{className:"s4-note",style:{left:g(70),top:e.noteTop},children:n.note})]})}const ja=60,a1=290,o1=960,za=226,c1=(n,e)=>{var t;return((t=n.correct_pairs.find(i=>i.startsWith(e)))==null?void 0:t.slice(e.length))??""},Cc=n=>n.items.map((e,t)=>n.right.indexOf(c1(n,String(t+1))));function l1(n,e,t){const i=t>4?26:n.length>60?25:n.length>40?27:30,s=Math.ceil(n.length*.5*i/Math.max(80,e-(t>4?86:100)));return Math.max(t>4?100:120,Math.round(s*i*1.14+26))}function d1(n,e={}){const t=!!e.long,i=e.lift??0,s=n.items.length,a=n.items.map(w=>w.kind==="img"?w.w/w.h:0),o=n.items.filter(w=>w.kind==="txt").length,c=s>4?250:a1,l=a.reduce((w,A)=>w+A,0),d=Math.round(Math.min((s>4?300:380)-i,l?(1800-ja*(s-1)-c*o)/l:380)),u=n.items.map((w,A)=>w.kind==="img"?Math.round(a[A]*d):c),f=u.reduce((w,A)=>w+A,0)+ja*(s-1);let h=o1-f/2;const m=u.map(w=>{const A={x:h,y:za,w,h:d};return h+=w+ja,A}),g=s>4?250:t?400:330,M=m.map(w=>{const A=Math.max(g,Math.min(470,Math.round(w.w*.97)));return{x:w.x+w.w/2-A/2,y:za+d+56,w:A,h:0}}),x=n.right.length,p=1450,_=p/Math.max(1,x),S=n.right.map((w,A)=>({cx:400+_*(A+.5)+(A%2?14:-14),y:(s>4?A%2?790:640:A%2?936:t?796:806)-i}));if(e.stripTop!=null){const w=Cc(n),A=T=>{const I=w.indexOf(T);return I>=0?M[I].w:g},y=Math.max(...S.map((T,I)=>T.y+l1(n.right_labels[I]??"",A(I),s))),E=Math.max(0,y-(e.stripTop-52)),b=za+d+40;S.forEach(T=>{T.y=Math.max(b,T.y-E)})}return{img:m,fin:M,bank:S,h:d,lift:i,minW:g}}const gd=n=>n.length>60?" xl":n.length>40?" lg":"";function u1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function h1(n,e){n.fromTo(e(".mt-img"),{opacity:0,scale:.92},{opacity:1,scale:1,duration:.6,stagger:.1,ease:"power2.out"},.3).fromTo(e(".mtC-bud"),{scale:0},{scale:1,duration:.4,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},.8).fromTo(e(".mt-lab"),{opacity:0,y:40,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.4)"},.9)}function f1(n,e,t,i,s){const a=Cc(t);t.items.forEach((o,c)=>{const l=s.t0+c*s.step,d=a[c]>=0?e(`.mt-lab[data-k="${a[c]}"]`)[0]:void 0,u=i.bank[a[c]],f=i.fin[c];n.fromTo(e(`.mtC-img[data-k="${c}"]`),{"--hl":0},{"--hl":1,duration:.3,yoyo:!0,repeat:1},l).fromTo(e(`.mtC-stalk[data-k="${c}"]`),{strokeDashoffset:400},{strokeDashoffset:0,duration:.55,ease:"power2.out"},l+.1).fromTo(e(`.mtC-leaf[data-k="${c}"]`),{opacity:0},{opacity:1,duration:.3,stagger:.12},l+.35),d&&u&&n.fromTo(d,{x:0,y:0,rotation:a[c]%2?3:-3},{keyframes:[{y:-60,rotation:0,duration:.3,ease:"power2.out"},{x:f.x+f.w/2-u.cx,y:f.y-u.y,duration:.6,ease:"power2.inOut"}]},l+.35),n.fromTo(e(`.mt-num[data-k="${c}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.45,ease:"back.out(2.2)"},l+1)}),n.fromTo(e(".mt-pairs > *"),{opacity:0,y:10},{opacity:1,y:0,duration:.35,stagger:.08},s.pairsAt)}function p1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:a,strip:o,cls:c=""}){const l=Cc(n),d=n.items.length,u=e.lift,f=[...e.img,{x:300,y:(d>4?620:780)-u,w:1500,h:280},{x:360,y:40,w:1200,h:90}];return r.jsxs(gn,{rects:f,n:s,rootRef:a,cls:`s3 mt mtC st-${t?"reveal":"question"}${i?" done":""} n${d}${c}`,children:[rc(n.title,n.qn,n.qcount),r.jsx("div",{className:"s3-q mt-q",children:n.text.split(" ").map((h,m)=>r.jsxs("span",{className:"w",children:[h," "]},m))}),r.jsxs("svg",{className:"mtC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("ellipse",{className:"mtC-meadow",cx:"1040",cy:(d>4?740:900)-u,rx:"900",ry:"170"}),t&&n.items.map((h,m)=>{const g=e.img[m],M=e.fin[m],x=g.x+g.w/2,p=g.y+g.h+4,_=M.y+2;return r.jsxs("g",{children:[r.jsx("path",{className:"mtC-stalk","data-k":m,d:`M ${x} ${p} C ${x-10} ${p+18} ${x+10} ${_-18} ${x} ${_}`}),r.jsxs("g",{transform:`translate(${x} ${(p+_)/2})`,children:[r.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 0 C 16 -14 34 -12 40 -4 C 28 4 12 6 0 0 Z"}),r.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 4 C -16 -8 -34 -6 -40 2 C -28 10 -12 12 0 4 Z"})]})]},m)})]}),e.img.map((h,m)=>{const g=n.items[m];return r.jsxs("div",{className:`mt-img mtC-img${g.kind==="txt"?" txtcard":""}`,"data-k":m,style:{left:h.x,top:h.y,width:h.w,height:h.h},children:[g.kind==="img"?r.jsx("img",{src:g.src,alt:""}):r.jsx("span",{className:`mtC-itxt${gd(g.text)}`,children:g.text}),r.jsx("b",{className:"mt-imgno",children:m+1}),!t&&r.jsx("i",{className:"mtC-bud",style:{left:h.w/2-14}})]},m)}),n.right.map((h,m)=>{const g=l.indexOf(m),M=g>=0?e.fin[g].w:e.minW,x=i&&g>=0?e.fin[g]:{x:e.bank[m].cx-M/2,y:e.bank[m].y};return r.jsxs("div",{className:`mt-lab mtC-lab${gd(n.right_labels[m]??"")}`,"data-k":m,style:{left:x.x,top:x.y,width:M},children:[r.jsx("svg",{className:"mt-labbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:"M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z"})}),r.jsx("span",{className:"key",children:h}),r.jsx("span",{className:"txt",children:n.right_labels[m]??""}),t&&g>=0&&r.jsx("b",{className:"mt-num","data-k":g,children:g+1})]},h)}),o&&r.jsx(vh,{...o}),t&&r.jsx("div",{className:"mt-pairs",style:u?{top:884-u}:void 0,children:n.items.map((h,m)=>r.jsxs("span",{children:[r.jsx("b",{children:m+1})," — ",r.jsx("b",{children:n.right[l[m]]??"—"})]},m))}),r.jsx(ac,{n:s,total:n.timer})]})}const m1="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function x1(n,e={}){const t=n.choices.length,i=!!e.long,s=858-(e.lift??0),a=t>=6?244:t===5?292:n.media?300:360,o=t>=6?112:t===5?140:i?196:150,c=n.media?470:380,l=1880,d=Array.from({length:t},(h,m)=>c+a/2+(t===1?0:m*(l-c-a)/(t-1))),u=d.map(h=>({x:h,y:s-130-o/2})),f=n.choices.map((h,m)=>({x:d[m],y:350+m%2*(i?130:60)}));return{n:t,cw:a,ch:o,slot:u,home:f,xs:d,VY:s}}const g1=n=>n.length>50?" xl":n.length>28?" lg":"",_1=(n,e)=>n.correct_order.indexOf(e);function v1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function M1(n,e){n.fromTo(e(".orA-vine"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:1.4,ease:"power2.inOut"},.1).fromTo(e(".orA-bud"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.4,stagger:.2,ease:"back.out(2)"},.5).fromTo(e(".or-place"),{opacity:0},{opacity:1,duration:.4,stagger:.15},.6).fromTo(e(".or-card"),{opacity:0,y:-30,rotation:-4},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.5)"},.8)}function y1(n,e,t,i,s){const a=t.choices.map(c=>c.key),o=s.step;t.correct_order.split("").forEach((c,l)=>{const d=a.indexOf(c),u=d>=0?e(`.or-card[data-i="${d}"]`)[0]:void 0,f=i.home[d],h=i.slot[l],m=s.t0+l*o;u&&f&&h&&n.fromTo(u,{x:0,y:0,rotation:d%2?3:-3},{keyframes:[{x:(h.x-f.x)*.5,y:(h.y-f.y)*.5-50,rotation:h.x>f.x?7:-7,duration:o*.5,ease:"sine.inOut"},{x:h.x-f.x,y:h.y-f.y,rotation:0,duration:o*.45,ease:"power2.out"}]},m),n.fromTo(e(`.orA-stem[data-j="${l}"]`),{strokeDashoffset:120},{strokeDashoffset:0,duration:.3},m+o*.75).fromTo(e(`.orA-fl[data-j="${l}"]`),{scale:0},{scale:1,svgOrigin:"0 0",duration:.5,ease:"back.out(2.2)"},m+o*.8).to(e(`.orA-bud[data-j="${l}"]`),{scale:0,svgOrigin:"0 0",duration:.2},m+o*.75).fromTo(e(`.or-pos[data-i="${d}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.4,ease:"back.out(2.2)"},m+o*.9)}),n.fromTo(e(".orA-light"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:.4+i.n*o,ease:"none"},s.t0)}function b1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:a,strip:o,media:c,cls:l=""}){const d=e.VY,u=g=>_1(n,g),f=[...e.home,...e.slot].map(g=>({x:g.x-e.cw/2,y:g.y-e.ch/2,w:e.cw,h:e.ch})).concat([{x:360,y:40,w:1200,h:90}]),h=[{x:360,y:d},...e.xs.map((g,M)=>({x:g,y:d+(M%2?12:-12)})),{x:1850,y:d-6}],m=h.reduce((g,M,x)=>x===0?`M ${M.x} ${M.y}`:`${g} C ${(h[x-1].x+M.x)/2} ${h[x-1].y} ${(h[x-1].x+M.x)/2} ${M.y} ${M.x} ${M.y}`,"");return r.jsxs(gn,{rects:f,n:s,rootRef:a,cls:`s3 or orA st-${t?"reveal":"question"}${i?" done":""} n${e.n}${l}`,children:[rc(n.title,n.qn,n.qcount),r.jsx("div",{className:"s3-q or-q",style:n.media?{left:470,right:240}:void 0,children:n.text.split(" ").map((g,M)=>r.jsxs("span",{className:"w",children:[g," "]},M))}),n.media&&r.jsx("figure",{className:"or-media",children:r.jsx("img",{src:c??n.media,alt:""})}),r.jsxs("svg",{className:"orA-back",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"orA-vine",d:m}),r.jsx("path",{className:"orA-light",d:m}),r.jsxs("g",{className:"orA-seed",transform:`translate(360 ${d})`,children:[r.jsx("ellipse",{rx:"26",ry:"17"}),r.jsx("path",{d:"M -6 -14 C -2 -30 8 -34 16 -32"})]}),r.jsx("g",{transform:`translate(1850 ${d-6})`,children:r.jsxs("g",{className:"orA-flower",children:[Array.from({length:8},(g,M)=>r.jsx("g",{transform:`rotate(${M*45})`,children:r.jsx("ellipse",{cx:"0",cy:"-26",rx:"12",ry:"26"})},M)),r.jsx("circle",{r:"11"})]})}),e.slot.map((g,M)=>r.jsxs("g",{transform:`translate(${g.x} ${h[M+1].y})`,children:[r.jsx("path",{className:"orA-stem","data-j":M,d:`M 0 0 L 0 ${g.y+e.ch/2-h[M+1].y}`}),r.jsx("ellipse",{className:"orA-bud","data-j":M,rx:"18",ry:"22",cy:"-6"}),r.jsxs("g",{className:"orA-fl","data-j":M,style:i?{transform:"scale(1)"}:void 0,children:[Array.from({length:7},(x,p)=>r.jsx("g",{transform:`rotate(${p*51.4})`,children:r.jsx("ellipse",{cx:"0",cy:"-22",rx:"11",ry:"22"})},p)),r.jsx("circle",{r:"9"})]})]},M))]}),e.slot.map((g,M)=>r.jsx("b",{className:"or-place",style:{left:g.x,top:d+38},children:M+1},M)),n.choices.map((g,M)=>{const x=i&&u(g.key)>=0?e.slot[u(g.key)]:e.home[M];return r.jsxs("div",{className:`or-card orA-card${g1(g.text)}${t?" placed":""}`,"data-i":M,style:{left:x.x-e.cw/2,top:x.y-e.ch/2,width:e.cw,height:e.ch},children:[r.jsx("svg",{className:"or-cardbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:m1})}),r.jsx("span",{className:"key",children:g.key}),r.jsx("span",{className:"txt",children:g.text}),t&&u(g.key)>=0&&r.jsx("em",{className:"or-pos","data-i":M,children:u(g.key)+1})]},g.key)}),o&&r.jsx(vh,{top:968,...o}),r.jsx(ac,{n:s,total:n.timer})]})}function w1(n,e,t){const i=n.answer;return i.mode==="match"?"match":i.mode==="order"?"order":i.mode==="choice"?t.qImgs>0&&t.qImgs===i.choices.length?"imgopt":"mc":e==="rebus"||t.revealImgs>0||t.video?"img":"text"}function S1(n,e){const t=n.answer,i=e.trim();if(t.mode==="choice"){const s=t.choices.find(a=>Wh(i,a.key));return s&&s.text.trim()?`${s.key} · ${s.text.trim()}`:i}return t.mode==="match"?i.split(/[,;]\s*/).map(s=>s.trim()).filter(Boolean).join(" "):i}function E1(n,e,t,i,s){const a=`q-${n.id}`,o=i.filter(u=>u.question_ref===a),c=[...e,...t.filter(u=>!e.some(f=>f.id===u.id)&&o.some(f=>f.team_id===u.id))];let l=0;return{rows:c.map(u=>{var m;const f=o.find(g=>g.team_id===u.id),h=((m=f==null?void 0:f.answer_text)==null?void 0:m.trim())||"";return h&&l++,{key:u.id,name:`${u.icon?`${u.icon} `:""}${u.name}`,color:Wi(Cn(u.color??"")),text:h?S1(n,h):null,ok:s&&f&&h?f.is_correct??ci(n.answer,f.answer_text):null,stake:(f==null?void 0:f.stake)??null}}),answered:l}}function T1(n,e,t){return n<=1?t:Math.max(.05,Math.min(t,(e-.3-1.45)/(n-1)))}function A1(n,e,t){return Math.max(.35,Math.min(t,(e-.3-.4)/Math.max(.9,n-.1)))}const _d=(n,e=.7)=>Math.min(.14,e/Math.max(1,n-1));function R1(n,e){const[t,i]=F.useState(n?"open":"covered"),[s,a]=F.useState(0);F.useEffect(()=>{n?t==="covered"&&i("anim"):t!=="covered"&&(i("covered"),a(c=>c+1))},[n]);const o=F.useCallback(()=>i(c=>c==="anim"?"open":c),[]);return{stage:t,epoch:s,judged:e&&t==="open",done:o}}const Nc=n=>n==="covered"?"dots":n;function Pc(n,e,t,i,s,a){const o=F.useRef(null),c=F.useMemo(()=>tt.utils.selector(o),[]),l=F.useRef(n==="open"),d=F.useRef(!1);return F.useLayoutEffect(()=>{const u=tt.timeline();return i(u,c),l.current&&u.progress(1),()=>{u.kill()}},[]),F.useLayoutEffect(()=>{if(n==="covered"||d.current)return;d.current=!0;const u=tt.timeline({onComplete:t});if(s(u,c),n==="open"){u.progress(1);return}return()=>{u.progress()<1&&(d.current=!1,u.kill())}},[n]),F.useLayoutEffect(()=>{if(!e)return;const u=tt.timeline();return a(u,c),()=>{u.kill()}},[e]),o}const bh=(n,e,t)=>n.to(e(".s4-sl .dots"),{opacity:0,duration:.3,stagger:.04},t).fromTo(e(".s4-sl .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.05},t),wh=(n,e)=>{const t=e(".s4-sl .mk").length;return n.fromTo(e(".s4-sl .mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:Math.min(.1,2/Math.max(1,t)),ease:"back.out(2.4)"},0)},Sh=(n,e)=>n.fromTo(e(".s4-sl, .s4-scnt"),{opacity:0,y:14},{opacity:1,y:0,duration:.4,stagger:.05},.6);function C1({inp:n,rows:e,answered:t,revealed:i,checked:s,revealMs:a,video:o}){const{stage:c,epoch:l,judged:d,done:u}=R1(i,s),f=n.kind==="match"?n.allImgs.slice(0,n.left.length):n.kind==="order"?n.allImgs.slice(0,1):n.kind==="imgopt"?n.allImgs:c==="covered"?n.qImgs:n.aImgs,h=F.useMemo(()=>[...new Set([...n.allImgs,...n.qImgs,...n.aImgs])],[n]),m=Ap(h),g=m?f.map(A=>m[h.indexOf(A)]??{w:1200,h:900}):null,M=g?JSON.stringify(f.map((A,y)=>[A,g[y].w,g[y].h])):"",x=F.useMemo(()=>M?JSON.parse(M).map(([A,y,E])=>({src:A,w:y,h:E})):[],[M]),p=e&&e.length?e:null,_=p?`Ответили: ${t} из ${p.length}`:void 0,S=(a+600)/1e3;if(!g)return r.jsx("div",{className:"s1 fo-wait"});const w={stage:c,judged:d,done:u,rows:p,count:_,doneS:S};return n.kind==="match"?r.jsx(P1,{inp:n,photos:x,...w},l):n.kind==="order"?r.jsx(L1,{inp:n,photos:x,...w},l):r.jsxs(r.Fragment,{children:[r.jsx(N1,{inp:n,photos:x,video:o,...w},l),o&&n.kind!=="img"&&r.jsx("div",{className:"s4-vid corner",children:o})]})}function N1({inp:n,photos:e,stage:t,judged:i,done:s,rows:a,count:o,video:c}){const l=t!=="covered",d=F.useRef(n.kind==="img"&&t==="covered"&&e.length===0),u=n.kind,f=F.useMemo(()=>{var S;const _=u==="img"&&l&&c?[{src:"",w:16,h:9,video:!0},...e].slice(0,4):e;return{kind:u,title:n.title,qn:n.qn,qcount:n.qcount,question:n.question,answer:n.answer,options:n.options,correct:u==="imgopt"||u==="mc"?n.options.findIndex(w=>w.key===n.correctKey):-1,photos:u==="img"||u==="imgopt"?_:[],keys:n.options.map(w=>w.key),caption:((S=n.options.find(w=>w.key===n.correctKey))==null?void 0:S.text.trim())??"",note:n.note,captions:n.captions}},[n,e,l,u,!!c]),h=!!a,m=F.useMemo(()=>Qy(f,h?0:310),[f,h]),g=F.useMemo(()=>{const _=m.frame.rects.length;return{grow:Array(_).fill(1),reveal:Array(_).fill(1),bloom:Array(_).fill(0),pulse:0}},[m]),M=F.useMemo(()=>qy((a==null?void 0:a.length)??0),[a==null?void 0:a.length]),x=yh(f.answer),p=Pc(t,i,s,(_,S)=>{e1(_,S),t1(_,S)},(_,S)=>{const w=u==="text"?{R:.4,k:_d(x)}:u==="img"?{R:0,k:_d(x),lt:.35}:{R:.2,k:.14},{show:A}=s1(_,S,f,g,w,d.current);n1(_,S,A)},(_,S)=>{i1(_,S,0,Math.min(.2,2.4/Math.max(1,(a==null?void 0:a.length)??1))),_.fromTo(S(".s4-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5},.2)});return r.jsx(r1,{d:f,ly:m,fs:g,rows:a,phase:Nc(t),judged:i,colLay:M,count:o,shown:l,rootRef:p,cls:a?" fg":" fg paper",video:c})}function P1({inp:n,photos:e,stage:t,judged:i,done:s,rows:a,count:o,doneS:c}){const l=F.useMemo(()=>({title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,items:n.left.map((_,S)=>e[S]?{kind:"img",src:e[S].src,w:e[S].w,h:e[S].h}:{kind:"txt",text:n.hasAudio?`Трек ${_}`:_}),right:n.right,right_labels:n.right.map((_,S)=>n.rightLabels[S]??""),correct_pairs:n.pairs}),[n,e]),d=F.useMemo(()=>ph((a==null?void 0:a.length)??0),[a==null?void 0:a.length]),u=958-d.lift,f=l.right_labels.some(_=>_.length>60),h=!!a,m=F.useMemo(()=>d1(l,{long:f,lift:d.lift,stripTop:h?u:void 0}),[l,f,d,h,u]),g=l.items.length,M=T1(g,c,g>4?.95:1.25),x=.3+(g-1)*M+1,p=Pc(t,i,s,(_,S)=>{u1(_,S),h1(_,S),Sh(_,S)},(_,S)=>{f1(_,S,l,m,{t0:.3,step:M,pairsAt:x}),bh(_,S,x+.4)},(_,S)=>{wh(_,S)});return r.jsx(p1,{S:l,Ly:m,rev:t!=="covered",done:!1,n:null,rootRef:p,cls:" fg",strip:a?{rows:a,top:u,phase:Nc(t),judged:i,lay:d,count:o}:null})}function L1({inp:n,photos:e,stage:t,judged:i,done:s,rows:a,count:o,doneS:c}){const l=F.useMemo(()=>{var g;return{title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,choices:n.options,correct_order:n.correctOrder,media:((g=e[0])==null?void 0:g.src)??null}},[n,e]),d=F.useMemo(()=>ph((a==null?void 0:a.length)??0),[a==null?void 0:a.length]),u=l.choices.some(g=>g.text.length>50),f=F.useMemo(()=>x1(l,{long:u,lift:d.lift}),[l,u,d]),h=A1(f.n,c,f.n>5?.85:1),m=Pc(t,i,s,(g,M)=>{v1(g,M),M1(g,M),Sh(g,M)},(g,M)=>{y1(g,M,l,f,{t0:.3,step:h}),bh(g,M,.3+f.n*h+.2)},(g,M)=>{wh(g,M)});return r.jsx(b1,{S:l,Ly:f,rev:t!=="covered",done:!1,n:null,rootRef:m,cls:" fg",strip:a?{rows:a,top:968-d.lift,phase:Nc(t),judged:i,lay:d,count:o}:null})}function I1(n,e){const t=(a,o)=>{const c=(a??"").trim();if(!c)return null;const l=o?Math.max(0,c.length-3):3;return o?{plain:c.slice(0,l),hot:c.slice(l),first:o}:{plain:c.slice(l),hot:c.slice(0,l),first:o}},i=t(n,!0),s=t(e,!1);return i||s?[i??{plain:"",hot:"",first:!0},s??{plain:"",hot:"",first:!1}]:void 0}const vd=n=>!/\.(mp3|mp4|webm|wav|m4a|ogg)$/i.test(n),D1=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n);function F1({round:n,q:e,step:t,answers:i,teams:s,allTeams:a,revealed:o,checked:c,paper:l,revealMs:d,answerText:u,effects:f,video:h,actions:m}){const g=F.useMemo(()=>{var O;const A=e.media.question??[],y=e.media.answer??[],E=A.filter(vd),b=y.filter(vd),T=b.length?b:E,I=!!e.media.hidden&&A.some(z=>/\.(mp4|webm)$/i.test(z)),L=w1(e,n.mechanic,{qImgs:E.length,revealImgs:T.length,video:I}),C=e.answer,D=C.mode==="choice"||C.mode==="order"?C.choices.map(z=>({key:z.key,text:z.text})):[];return{kind:L,title:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qn:t+1,qcount:n.questions.length,question:e.question_text.trim(),answer:u,options:D,correctKey:C.mode==="choice"?C.correct_choice:"",correctOrder:C.mode==="order"?C.correct_order:"",left:C.mode==="match"?C.left:[],right:C.mode==="match"?C.right:[],rightLabels:C.mode==="match"?C.right_labels??[]:[],pairs:C.mode==="match"?C.correct_pairs:[],qImgs:e.media.hidden?[]:E.map(rt),aImgs:T.map(rt),allImgs:(L==="imgopt"||!e.media.hidden?E:[]).map(rt),hasAudio:A.some(D1),note:((O=e.answer_note)==null?void 0:O.trim())??"",captions:n.mechanic==="rebus"?I1(e.service.word1,e.service.word2):void 0}},[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),e.answer_note,u,n.mechanic,n.title_lines.join("|"),n.questions.length,t]),{rows:M,answered:x}=E1(e,s,a,i,c),p=F.useMemo(()=>su(e,rt,u),[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),u]),[_,S]=F.useState(!0);F.useEffect(()=>{if(!o){S(!0);return}const A=setTimeout(()=>S(!1),1e3);return()=>clearTimeout(A)},[o,e.id]),F.useEffect(()=>{o&&Ep.set({hidden:!1})},[o]);const w=(o?_:!0)&&r.jsx("div",{className:`fo-x ${o?"fo-xout":""}`,children:r.jsx(ru,{q:p,roundName:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Вопрос ${t+1} из ${n.questions.length}`,startedAt:null,seconds:n.timer_seconds,reveal:!1,calm:!0,instant:!0,noTimer:!0})});return o?r.jsxs(r.Fragment,{children:[f,w,r.jsx("div",{className:"fo-x fo-xin",children:r.jsx(C1,{inp:g,rows:l?null:M,answered:x,revealed:o,checked:c,revealMs:d,video:h},e.id)}),m]}):r.jsxs(r.Fragment,{children:[f,w,m]})}const Md=100,yd=600,bd=500;function U1(n){const e=n.answer;return e.mode==="choice"?tp+np+ip:e.mode==="match"?Md+yd*Math.max(0,Math.min(e.left.length,6)-1)+bd:e.mode==="order"?Md+yd*Math.max(0,e.correct_order.length-1)+bd:1200}function ps({src:n}){const e=F.useRef(null);return F.useEffect(()=>{const t=e.current;if(!t)return;t.currentTime=0,t.play().catch(()=>{});const i=setTimeout(()=>{try{t.pause()}catch{}},1e4);return()=>{clearTimeout(i);try{t.pause()}catch{}}},[n]),r.jsx("div",{className:"reveal-video",children:r.jsx("video",{ref:e,src:n,playsInline:!0,muted:!1})})}function O1({pack:n,round:e,q:t,gameState:i}){var W,ne;const s=((W=n.settings)==null?void 0:W.play_mode)==="paper",a=Zi(i.game_id,i.round_number),o=i.reveal,c=Dn(i.game_id),[l,d]=F.useState([]);F.useEffect(()=>{zh()||Gh.from("teams").select("id,name,color,icon").then(({data:Z})=>d(Z??[]))},[]);const u=F.useMemo(()=>a.filter(Z=>Z.question_ref===`q-${t.id}`),[a,t.id]),f=e.questions.length,h=i.question_index,m=F.useRef(em);m.current=tm(m.current,`${i.game_id}:${i.round_number}:${h}`,o);const g=m.current.live,{phase:M,game_id:x,round_number:p}=i;F.useEffect(()=>{if(o)return;const Z=Et({game_id:x,phase:M,round_number:p,question_index:h}),he=setTimeout(()=>{Hi(Z).catch(nt)},3e3);return()=>clearTimeout(he)},[o,h,x,M,p]);const _=JSON.stringify([h,t.id]),[S,w]=F.useState(null),A=o&&S===_,y=U1(t);F.useEffect(()=>{if(w(null),!o)return;const Z=setTimeout(()=>w(_),y+600);return()=>clearTimeout(Z)},[o,_,y]);const E=F.useRef(new Map);F.useEffect(()=>{if(!A){E.current.clear();return}document.hidden||u.forEach(Z=>{if(Z.is_correct!=null||E.current.get(Z.id)===Z.answer_text)return;const he=ci(t.answer,Z.answer_text);he!==null&&(E.current.set(Z.id,Z.answer_text),du.patchAnswer(Z.id,{is_correct:he},{onlyUngraded:!0}).catch(()=>{E.current.delete(Z.id)}))})},[A,t.answer,u]);const{questionImgs:b,revealImgs:T}=Yd(t.media),I=t.media.hidden?(t.media.question??[]).find(Z=>/\.(mp4|webm)$/i.test(Z)):void 0,L=(ne=t.media.answer)==null?void 0:ne.find(Z=>/\.(mp3|wav|m4a|ogg)$/i.test(Z)),C=o&&L?r.jsx(qd,{src:rt(L)},t.id):null,D=r.jsxs(St,{children:[h>0&&r.jsx("button",{className:"ghost",onClick:()=>void wr(h-1,!0,Et(i)).catch(nt),children:"← Назад"}),o?h<f-1?r.jsx("button",{onClick:()=>void wr(h+1,!1,Et(i)).catch(nt),children:"Следующий вопрос →"}):r.jsx(Cs,{pack:n,gameState:i}):r.jsx("button",{onClick:()=>void Hi(Et(i)).catch(nt),children:"Показать ответ →"})]});if(n.theme==="theatre"&&(t.answer.mode==="order"||t.answer.mode==="match"||e.mechanic==="crossword"&&Ki(e)))return r.jsx(Zf,{pack:n,round:e,q:t,step:h,answers:a,teams:c,allTeams:l,revealed:o,checked:A,paper:s,effects:C,video:o&&I?r.jsx(ps,{src:rt(I)}):void 0,imgs:o?T:t.media.hidden?[]:b,actions:D},t.id);if(e.mechanic==="crossword"&&Tt(n.theme)&&Ki(e))return r.jsx(Xy,{pack:n,round:e,q:t,step:h,answers:a,teams:c,allTeams:l,revealed:o,checked:A,paper:s,effects:C,video:o&&I?r.jsx(ps,{src:rt(I)}):void 0,imgs:o?T:t.media.hidden?[]:b,actions:D},t.id);if((n.theme==="theatre"||Tt(n.theme))&&e.mechanic==="sprint"){const Z=n.theme==="theatre"?Jf:Qf;return r.jsxs(r.Fragment,{children:[r.jsx(Z,{title:e.title_lines.join(" "),count:f,step:h,q:{text:t.question_text,answer:ys(t)},shown:o,verdicts:A,answers:s?null:u.map(he=>{const pe=c.find(ge=>ge.id===he.team_id)??l.find(ge=>ge.id===he.team_id);return{team:(pe==null?void 0:pe.name)??"—",color:Wn(pe==null?void 0:pe.color),text:he.answer_text||"—",ok:A?he.is_correct??ci(t.answer,he.answer_text):null}}),qImgs:t.media.hidden?[]:b.map(rt),aImgs:T.map(rt),note:t.answer_note||void 0,extra:C}),D]})}if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(Jt,{title:e.mechanic==="wager"?t.service.topic??"Последняя тема":e.title_lines.join(" "),label:`Вопрос ${h+1} из ${f}`,children:r.jsx(Kd,{q:t,shown:o,video:o&&I?r.jsx(ps,{src:rt(I)}):null,entries:s||!o?[]:u.map(Z=>{var he;return{name:((he=c.find(pe=>pe.id===Z.team_id)??l.find(pe=>pe.id===Z.team_id))==null?void 0:he.name)??"—",text:Z.answer_text||"—",ok:A?Z.is_correct??ci(t.answer,Z.answer_text):null}})})},t.id),C,D]});if(Tt(n.theme)&&e.mechanic!=="crossword"&&e.mechanic!=="anagram"&&t.answer.mode!=="crossword_word"&&t.answer.mode!=="anagram")return r.jsx(F1,{round:e,q:t,step:h,answers:a,teams:c,allTeams:l,revealed:o,checked:A,paper:s,revealMs:y,answerText:ys(t),effects:C,video:o&&I?r.jsx(ps,{src:rt(I)}):void 0,actions:D},t.id);if(!o&&e.mechanic!=="anagram"&&t.answer.mode!=="anagram")return r.jsx(Zd,{pack:n,round:e,roundIdx:i.round_number,q:t,qIndex:h,qCount:f,timeLow:!1,reveal:!1,timerRunning:!1,timerStartedAt:null,quiet:!0,timerSlot:null,effectsSlot:null,actionsSlot:D});const O=$h(t)&&Xh(t.service,"answer",[],n.theme,qh(t))!==null,z=Yh(n.theme,e.mechanic,t,o,O),Y=z?C:r.jsxs(r.Fragment,{children:[I&&r.jsx(ps,{src:rt(I)}),C]});return r.jsx(ep,{pack:n,round:e,q:t,step:h,total:f,roundIdx:i.round_number,paper:s,presentation:o?z?"configured":"auto":"question",rows:u,teamOf:Z=>c.find(he=>he.id===Z)??l.find(he=>he.id===Z),shownOf:Z=>Z.is_correct??ci(t.answer,Z.answer_text),checked:A,revealLive:g,actions:D,extra:Y},z?"configured":"auto")}function B1({pack:n,round:e,gameState:t}){var p;const{state:i,setState:s}=lm(t.game_id,t.round_number),a=Dn(t.game_id),o=Zi(t.game_id,t.round_number,400),c=F.useMemo(()=>e.questions.map(_=>({id:_.id,hidden:_.hidden})),[e.questions]),l=e.settings;F.useEffect(()=>{var A;const _=l.bg_music??((A=n.settings)==null?void 0:A.bg_music);if(!_)return;let S=!1;const w=Rn();return w.src=rt(_),w.loop=!0,w.volume=.6,w.play().then(()=>{if(S)try{w.pause(),w.src=""}catch{}}).catch(()=>{}),()=>{S=!0;try{w.pause(),w.src=""}catch{}}},[e.id,l.bg_music,(p=n.settings)==null?void 0:p.bg_music]);const d=F.useRef(!1),u=async _=>{if(!d.current){d.current=!0,s(_);try{await dm(t.game_id,t.round_number,_),_.finished&&!(i!=null&&i.finished)&&(await um(t.game_id,t.round_number,rl(Zc(_),l.timeoutPenalty??10)),am(e.id,om(i,_)).catch(S=>console.warn("банк блица: неотыгранные не вернулись —",S instanceof Error?S.message:S)))}finally{d.current=!1}}};F.useEffect(()=>{if(i||a.length<2)return;const _=setTimeout(()=>{const S=[...a].sort(()=>Math.random()-.5).map(w=>w.id);u(Kh(S,l.teamSeconds??60))},3e3);return()=>clearTimeout(_)},[i,a.length]),F.useEffect(()=>{if(!i||i.finished||i.current)return;const _=setTimeout(()=>{const S=Zh(c,i.used);if(!S)return void u($r(i));rm(S.id).catch(()=>{}),u(Jh(i,S.id,bt()))},Kc);return()=>clearTimeout(_)},[i==null?void 0:i.current,i==null?void 0:i.turn,i==null?void 0:i.finished]);const f=i==null?void 0:i.current,h=f?e.questions.find(_=>_.id===f.questionId):void 0,m=i?Qh(i):void 0;F.useEffect(()=>{if(!i||!f||!h||!m)return;const _=o.find(w=>w.team_id===m&&w.question_ref===`q-${h.id}`);if(!(_!=null&&_.answer_text)||f.lastAnswer===_.answer_text)return;if(_.answer_text===ef){u(Xr(Ds(i,bt()),bt()));return}const S=ci(h.answer,_.answer_text)===!0;u(tf(i,bt(),S?"ok":"no",_.answer_text))},[o,f==null?void 0:f.questionId,f==null?void 0:f.lastAnswer]);const g=(f==null?void 0:f.verdict)==="no"&&f.attempts+1>=nf;if(F.useEffect(()=>{if(!i||!(f!=null&&f.verdict))return;const S=Math.max(0,(g?rf:Kc)-(bt()-(f.pausedAt??bt()))),w=setTimeout(()=>{const A=bt(),y=Ds(i,A),E=o.find(b=>b.team_id===m&&b.question_ref===`q-${f.questionId}`);E&&du.patchAnswer(E.id,{is_correct:f.verdict==="ok"}).catch(()=>{}),u(f.verdict==="ok"?qr(y,A):Yr(y,A))},S);return()=>clearTimeout(w)},[f==null?void 0:f.verdict,f==null?void 0:f.lastAnswer]),n.theme==="theatre"||Tt(n.theme)){const _=n.theme==="theatre"?sp:rp;return r.jsxs(r.Fragment,{children:[r.jsx(_,{state:i,teams:a,bank:c,teamSeconds:l.teamSeconds??60,penalty:l.timeoutPenalty??10,question:S=>{const w=e.questions.find(A=>A.id===S);return w?{text:w.question_text,answer:ys(w)}:void 0}}),r.jsx(St,{children:i!=null&&i.finished?r.jsx(Cs,{pack:n,gameState:t}):i&&r.jsxs(r.Fragment,{children:[(f==null?void 0:f.verdict)&&r.jsxs("button",{className:"ghost",onClick:()=>{const S=bt(),w=Ds(i,S);u(f.verdict==="ok"?Yr(w,S):qr(w,S))},children:["Исправить на «",f.verdict==="ok"?"неверно":"верно","»"]}),f&&f.verdict!=="ok"&&r.jsx("button",{className:"ghost",onClick:()=>void u(Xr(i,bt())),children:"Скип −1"}),r.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&u($r(i))},children:"Завершить раунд"})]})})]})}if(!i)return r.jsxs("div",{className:"host-screen grid-bg bz-screen",children:[r.jsx("div",{className:"host-topbar",children:r.jsx("span",{className:"mono-tag",children:"БЛИЦ"})}),r.jsx(tl,{teams:a,rolling:!0,book:n.theme==="ny_book"})]});if(i.finished){const _=rl(Zc(i),l.timeoutPenalty??10);return r.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[r.jsx("div",{className:"mono-tag",children:"ИТОГИ БЛИЦА"}),r.jsxs("table",{className:"score-table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),r.jsx("th",{children:"Очки"}),r.jsx("th",{children:"Баллы"})]})}),r.jsx("tbody",{children:_.map(S=>{var w;return r.jsxs("tr",{children:[r.jsxs("td",{children:[S.place,S.shared?"=":""]}),r.jsx("td",{children:((w=a.find(A=>A.id===S.teamId))==null?void 0:w.name)??"—"}),r.jsx("td",{children:S.points}),r.jsx("td",{children:S.score})]},S.teamId)})})]}),r.jsx(hi,{pack:n,gameState:t})]})}const M=i.current!=null||Object.values(i.correct).some(_=>_>0)||Object.values(i.missed).some(_=>_>0),x=!f&&i.lastReveal?(()=>{const _=e.questions.find(S=>S.id===i.lastReveal.questionId);if(_)return{questionText:_.question_text,answerText:ys(_),verdict:i.lastReveal.verdict}})():void 0;return r.jsxs(r.Fragment,{children:[r.jsx(ap,{book:n.theme==="ny_book",teams:a,state:i,bank:c,questionText:h==null?void 0:h.question_text,verdict:f==null?void 0:f.verdict,reveal:x,answerText:sf(f)?ys(h):void 0,dice:M?void 0:r.jsx(tl,{teams:a,rolling:!1,pickedId:i.order[0],book:n.theme==="ny_book"})}),r.jsxs(St,{children:[(f==null?void 0:f.verdict)&&r.jsxs("button",{className:"ghost",onClick:()=>{const _=bt(),S=Ds(i,_);u(f.verdict==="ok"?Yr(S,_):qr(S,_))},children:["Исправить на «",f.verdict==="ok"?"неверно":"верно","»"]}),f&&f.verdict!=="ok"&&r.jsx("button",{className:"ghost",onClick:()=>void u(Xr(i,bt())),children:"Скип −1"}),r.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&u($r(i))},children:"Завершить раунд"})]})]})}function k1(n,e,t){const i=new Set(n.filter(s=>!s.hidden).map(s=>`q-${s.id}`));return e.filter(s=>{var a;return s.team_id===t&&i.has(s.question_ref)&&!!((a=s.answer_text)!=null&&a.trim())}).length}const j1=3e3;function wd(n,e,t){let i=!1,s,a=0;function o(){i=!0,clearTimeout(s),e==null||e.removeEventListener("ended",c)}function c(){i||(o(),t())}function l(){if(!e||e.paused||e.ended||e.error||e.currentTime<=a){c();return}a=e.currentTime,s=setTimeout(l,j1)}return s=setTimeout(l,n),e==null||e.addEventListener("ended",c),o}function z1(n){const e=Math.max(0,Math.floor(n));return e===0?{cols:1,ch:0,timer:330,title:150,width:0}:e===1?{cols:1,ch:190,timer:300,title:140,width:760}:e===2?{cols:2,ch:170,timer:300,title:140,width:1400}:e===3?{cols:3,ch:160,timer:290,title:130,width:1500}:e===4?{cols:2,ch:150,timer:270,title:130,width:1300}:e<=6?{cols:3,ch:140,timer:250,title:120,width:1500}:e<=8?{cols:3,ch:124,timer:230,title:110,width:1500}:e<=12?{cols:3,ch:100,timer:200,title:100,width:1500}:e<=16?{cols:4,ch:100,timer:180,title:90,width:1500}:e<=20?{cols:4,ch:90,timer:150,title:80,width:1560}:e<=24?{cols:4,ch:80,timer:130,title:70,width:1560}:{cols:6,ch:56,timer:120,title:66,width:1560}}function Eh(){return r.jsx("span",{className:"th-moon",children:r.jsx("img",{src:Jo("moon.webp"),alt:""})})}function G1({round:n,num:e,meta:t,grid:i}){return r.jsx(Jt,{title:"Раунд "+e,label:"",className:"th-close",children:r.jsxs("div",{className:"th-bill",children:[r.jsxs("div",{children:[i||r.jsx(Eh,{}),r.jsx(ws,{children:n.title_lines.join(" ")})]}),r.jsxs(ws,{children:[n.rules.map((s,a)=>r.jsx("p",{children:s},a)),t&&r.jsx("small",{children:t})]})]})})}function H1({slide:n,rounds:e,stats:t}){const i=n.images??[];return r.jsx(Jt,{title:n.title||"Правила",label:"",children:r.jsxs("div",{className:"th-rules",children:[(n.body||n.note)&&r.jsxs(ws,{children:[n.body,n.note&&r.jsx("div",{children:n.note})]}),i.length>0&&r.jsx(af,{files:i}),(n.show_rounds||n.show_stats)&&r.jsxs(ws,{children:[n.show_rounds&&e.map((s,a)=>r.jsxs("div",{children:[a+1," · ",s.name," — ",s.count]},s.id)),n.show_stats&&t&&r.jsxs("div",{children:[t.roundsCount," раундов · ",t.questionsCount," вопросов · ",t.totalMinutes," мин",t.hasMiniGame?" · Мини-игра":"",t.musicTracks?" · Треков "+t.musicTracks:""]})]})]})})}function V1({seconds:n,startedAt:e,num:t,entries:i}){const{left:s}=Qo(e,n);return r.jsx(Jt,{title:"Раунд "+t,label:"Отвечайте",seconds:s,total:n,children:r.jsxs("div",{className:"th-rules",children:[r.jsx(ws,{children:"Отвечайте"}),i.length>0&&r.jsx(of,{entries:i})]})})}function W1({pack:n,round:e,gameState:t}){const i=F.useMemo(()=>e.questions.filter(w=>!w.hidden),[e.questions]),[s,a]=F.useState(0),o=i[s],c=s+1>=i.length,{phase:l,game_id:d,round_number:u,question_index:f}=t,h=F.useCallback(()=>{Jd({phase:l,game_id:d,round_number:u,question_index:f}).catch(nt)},[l,d,u,f]),m=F.useCallback(()=>{c?h():a(s+1)},[c,h,s]),g=(e.settings.recapSec??5)*1e3,M=o==null?void 0:o.media.voice,x=o==null?void 0:o.id;if(F.useEffect(()=>{if(x==null){h();return}if(!M)return wd(g,null,m);let w=!1;const A=Rn();A.src=Vi(M);const y=nc(A,"повтор вопросов"),E=wd(g,A,m);return A.play().then(()=>{w&&A.pause()}).catch(()=>{}),()=>{w=!0,E(),y(),ec(A)}},[x,M,g,m,h]),!o)return null;const p=r.jsxs(St,{children:[r.jsx("button",{className:"ghost",onClick:h,children:"Пропустить повтор"}),r.jsx("button",{onClick:m,children:c?"К ответам →":"Следующий →"})]});if(n.theme==="theatre"&&(o.answer.mode==="order"||o.answer.mode==="match"||e.mechanic==="crossword"&&Ki(e)))return r.jsxs(r.Fragment,{children:[r.jsx(op,{q:o,round:e,step:s,open:!1,imgs:o.media.hidden?[]:Yd(o.media).questionImgs}),p]});if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(Jt,{title:e.title_lines.join(" "),label:`Повтор · ${s+1} из ${i.length}`,children:r.jsx(Kd,{q:o,shown:!1})},o.id),p]});if(Tt(n.theme))return r.jsxs(r.Fragment,{children:[r.jsx(Qm,{q:o,roundName:e.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Повтор вопросов · ${s+1} из ${i.length}`,seconds:e.timer_seconds},o.id),p]});const _=(o.media.question??[]).filter(Xd),S=!!o.question_text.trim();return r.jsxs("div",{className:`host-screen grid-bg recap-screen${_.length?" has-media":""}${S?"":" no-qtext"}`,children:[r.jsxs("div",{className:"host-topbar",children:[r.jsx("span",{className:"mono-tag",children:"ПОВТОР ВОПРОСОВ"}),r.jsxs("span",{className:"qnum",children:[s+1," / ",i.length]})]}),r.jsxs("div",{className:"recap-body",children:[S&&r.jsx("p",{className:`q-text${cf(o.question_text)}`,children:o.question_text}),_.length>0&&r.jsx("div",{className:`q-media-grid n${Math.min(_.length,4)}${_.length>1?" eq-row":""}${_.length>4?" wrap2":""}`,style:df(o),children:_.map((w,A)=>r.jsx(lf,{src:rt(w)},A))})]},o.id),r.jsx("div",{className:"recap-dots","aria-hidden":"true",children:i.map((w,A)=>r.jsx("i",{className:A===s?"on":A<s?"done":""},A))}),p]})}function $1({pack:n,round:e,gameState:t}){var g;const i=e.settings.answerTimeSeconds??60,s=((g=n.settings)==null?void 0:g.play_mode)==="paper",a=Dn(s?null:t.game_id),o=Zi(s?null:t.game_id,t.round_number),c=e.questions.filter(M=>!M.hidden).length,l=a.map(M=>{const x=k1(e.questions,o,M.id);return{team:M,got:x,done:x>=c}}),d=uf(n,e,"bg_music",void 0);F.useEffect(()=>{if(!d)return;let M=!1;const x=Rn();return x.src=rt(d),x.loop=!0,x.volume=.6,x.play().then(()=>{M&&x.pause()}).catch(()=>{}),()=>{M=!0,ec(x)}},[e.id,d]);const u=r.jsxs(St,{children:[r.jsx("button",{className:"ghost dark",onClick:()=>void pi(e.questions.length-1,Et(t)).catch(nt),children:"← Назад"}),r.jsx("button",{onClick:()=>void wr(0,!1,Et(t)).catch(nt),children:"К ответам →"})]});if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(V1,{num:Ft(n,t.round_number),startedAt:t.timer_started_at,seconds:i,entries:s?[]:l.map(({team:M,got:x,done:p})=>({name:M.name,text:x+" / "+c,ok:p?!0:null}))}),u]});if(Tt(n.theme))return r.jsxs(r.Fragment,{children:[r.jsx(Jm,{num:Ft(n,t.round_number),paper:s,startedAt:t.timer_started_at,seconds:i,teams:s?null:l.map(({team:M,got:x,done:p})=>({id:M.id,name:M.name,color:Wn(M.color),got:x,total:c,done:p}))}),u]});const f=n.theme==="ny_book",h=z1(s?0:a.length),m=f&&!s?{"--at-cols":h.cols,"--at-title":`calc(${h.title} * var(--u))`,"--at-timer":`calc(${h.timer} * var(--u))`,"--at-w":`calc(${h.width} * var(--u))`}:void 0;return r.jsxs("div",{className:`host-screen grid-bg${s?" paper-answer-time":""}`,style:m,"data-at-n":f&&!s?a.length:void 0,children:[!f&&r.jsxs("div",{className:"mono-tag",children:["РАУНД ",Ft(n,t.round_number)," :: ОЖИДАЮ ОТВЕТЫ"]}),r.jsx("div",{className:"answer-pulse",children:r.jsx(Tn,{theme:n.theme,lines:[s?"СДАВАЙТЕ БЛАНКИ":"ОТВЕЧАЙТЕ!"]})}),(!f||s)&&r.jsx("div",{className:"meta-line",children:s?"ПЕРЕДАЙТЕ БЛАНКИ ВЕДУЩЕМУ":"КАПИТАНЫ ОТПРАВЛЯЮТ ОТВЕТЫ С ТЕЛЕФОНОВ"}),r.jsx(xs,{startedAt:t.timer_started_at,seconds:i,theme:n.theme,variant:"ring"}),!s&&r.jsx("div",{className:"answer-time-teams",children:l.map(({team:M,got:x,done:p})=>n.theme==="ny_book"?r.jsx("div",{className:"at-team bk-at",children:r.jsx(Or,{name:M.name,ch:h.ch,color:M.color,icon:M.icon,score:`${x}/${c}`,state:p?"selected":x===0?"none":"normal"})},M.id):r.jsxs("div",{className:`at-team${p?" done":""}`,children:[r.jsx("span",{style:{color:M.color},children:M.name})," · ",x,"/",c]},M.id))}),u]})}const X1=25e3,q1=3,ni=new Map;function Y1(){const n=globalThis;return n.OfflineAudioContext??n.webkitOfflineAudioContext??null}async function K1(n){var o;const e=Y1();if(!e)return{ok:!1,reason:"unsupported"};let t;const i=new AbortController,s=setTimeout(()=>i.abort(),X1);try{const c=await fetch(n,{signal:i.signal});if(!c.ok)return{ok:!1,reason:"network"};const l=Number(c.headers.get("content-length"));if(l&&Jr({bytes:l})){try{await((o=c.body)==null?void 0:o.cancel())}catch{}return{ok:!1,reason:"too_big"}}t=await c.arrayBuffer()}catch{return{ok:!1,reason:"network"}}finally{clearTimeout(s)}const a=Jr({bytes:t.byteLength});if(a)return{ok:!1,reason:a};try{const c=await new e(2,1,44100).decodeAudioData(t),l=Jr({durationSec:c.duration});if(l)return{ok:!1,reason:l};const d=[];for(let f=0;f<c.numberOfChannels;f++)d.push(c.getChannelData(f));const u=kp(jp(d),c.sampleRate);return{ok:!0,url:URL.createObjectURL(new Blob([u],{type:"audio/wav"}))}}catch{return{ok:!1,reason:"decode"}}}function Th(n,e){const t=ni.get(n);if(t)return t;const i=K1(e);for(ni.set(n,i),i.then(s=>{s.ok||ni.delete(n)});ni.size>q1;){const s=ni.keys().next().value,a=ni.get(s);ni.delete(s),a==null||a.then(o=>{o.ok&&URL.revokeObjectURL(o.url)})}return i}const Z1=15e3;async function J1(n){const e=n.prepare??Th;let t;const i=new Promise(o=>{t=setTimeout(()=>o({ok:!1,reason:"network"}),n.waitMs??Z1)});let s;try{s=await Promise.race([e(n.path,n.src),i])}finally{clearTimeout(t)}if(n.isCancelled())return;if(!s.ok){n.report({state:"failed",reason:s.reason});return}const a=Rn();a.src=s.url,n.onAudio(a),n.report({state:"ok"}),a.play().then(()=>{if(n.isCancelled())try{a.pause(),a.src=""}catch{}}).catch(()=>{})}function Q1(n,e,t,i){J1({path:e,src:Vi(e),isCancelled:t,onAudio:i,report:s=>{const a=s.state==="ok"?{qid:n,state:"ok"}:{qid:n,state:"failed",reason:s.reason};uu(null,o=>{const c=o.reverse;return s.state==="ok"&&!(c&&c.state==="failed")||c&&c.qid===a.qid&&c.state===a.state&&c.reason===a.reason?null:{...o,reverse:a}}).catch(()=>{})}})}function dr(n){n&&(n.onended=null,n.onerror=null,n.pause(),n.removeAttribute("src"),n.load())}function Sd({q:n,round:e,timerRunning:t,pack:i,startedAt:s,seconds:a,manual:o=!1,gameId:c,roundNumber:l,questionIndex:d}){var w,A;const u=(n.media.question??[]).some(hf),f=F.useRef(null),[h]=F.useState(t),m=o&&!u,g=m?t:!h,M=n.media.voice,x=(w=n.media.question)==null?void 0:w.find(y=>/\.(mp3|wav|m4a|ogg)$/i.test(y)),p=!!n.media.reverse;F.useEffect(()=>{ff()},[n.id]),F.useEffect(()=>{if(!g)return;let y=!1,E=!1,b=null,T;function I(){if(!(y||E)){if(E=!0,x&&p)Q1(n.id,x,()=>y,L=>{b=L});else if(x){const L=Rn();b=L,L.src=Vi(x),L.play().then(()=>{y&&dr(L)}).catch(()=>{})}m||Jc(c&&l!=null?{gameId:c,roundNumber:l,questionIndex:d,questionRef:`q-${n.id}`}:void 0).catch(nt)}}if(M){const L=Rn();f.current=L,L.src=Vi(M),T=nc(L,"озвучка вопроса"),L.onended=I,L.onerror=()=>{!y&&!pf(L,M)&&I()};const C=L.src.startsWith("blob:");L.play().then(()=>{y&&dr(L)}).catch(D=>{!y&&!mf(L,D,C)&&I()})}else I();return()=>{y=!0,T==null||T(),dr(f.current),f.current=null,dr(b)}},[g,m,M,x,p,n.id,c,l,d]),F.useEffect(()=>{if(t||o)return;const y=setInterval(()=>{if(t)return;const E=f.current;E&&!E.paused&&!E.ended||Jc(c&&l!=null?{gameId:c,roundNumber:l,questionIndex:d,questionRef:`q-${n.id}`}:void 0).catch(nt)},2e3);return()=>clearInterval(y)},[n.id,t,o,c,l,d]);const _=F.useRef(null),S=e.settings.bg_music??((A=i==null?void 0:i.settings)==null?void 0:A.bg_music);return F.useEffect(()=>{if(!t||!S||u)return;let y=!1;const E=Rn();return E.src=rt(S),E.loop=!0,E.volume=.6,E.play().then(()=>{if(y)try{E.pause(),E.src=""}catch{}}).catch(()=>{}),_.current=E,()=>{y=!0,_.current=null;try{E.pause(),E.src=""}catch{}}},[t,n.id,S,u]),F.useEffect(()=>{const y=_.current;if(!y)return;let E;const b=(a??e.timer_seconds??60)*1e3,T=s?b-(bt()-new Date(s).getTime()):b,I=window.setTimeout(()=>{E=window.setInterval(()=>{y.volume=Math.max(0,y.volume-.1),y.volume<=.01&&(E&&clearInterval(E),y.pause())},80)},Math.max(0,T)+3e3);return()=>{clearTimeout(I),E&&clearInterval(E)}},[t,n.id,s,a,e.timer_seconds,S,u]),null}const eb=[[35,3.2,1.2],[55,2.4,1.1],[71.4,-1.6,2.3],[85.1,-3.2,3.8]];function Ed(n,e){!n||matchMedia("(prefers-reduced-motion: reduce)").matches||(n.getAnimations().forEach(t=>t.cancel()),n.animate([{opacity:0,translate:e?"-34%":"0"},{opacity:.95,translate:e?"-26%":"0",offset:.27},{opacity:1,translate:"0",offset:.56},{opacity:0,translate:"0"}],{duration:e?1800:950,easing:"ease-in-out"}))}function tb(n){const e=Array.from(n.querySelectorAll(".tl-print")),t=n.querySelector(".tl-lists");for(const i of e)i.style.removeProperty("font-size");t==null||t.style.removeProperty("font-size");for(let i=0;i<18;i++){const s=e.filter(o=>o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1);if(t&&t.scrollHeight>t.clientHeight+1&&s.push(t),!s.length)return;const a=s.map(o=>parseFloat(getComputedStyle(o).fontSize)*.94);s.forEach((o,c)=>{o.style.fontSize=a[c]+"px"})}}function nb(n){const e=Math.floor(420/Math.ceil(n.length/2)),t=[];return n.forEach((i,s)=>{let a="",o=0;const c=()=>{t[o]??(t[o]=[]),t[o++].push({index:s,line:a}),a=""};for(const l of i)a&&a.length+l.length+3>e&&c(),a+=(a?" · ":"")+l;a&&c()}),t}function ib({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:a,onGroupsClose:o,leaving:c,onLeft:l}){var L;const d=F.useRef(null),u=F.useRef(null),f=JSON.stringify(i),h=s&&i.length>0,m=nb(i),g=h?m.length:Math.ceil(n.length/8),[M,x]=F.useState(0),p=M<g?M:0,_=Math.ceil(n.length/Math.max(1,g)),S=p*_,w=F.useRef({teams:n,published:f}),[A,y]=F.useState([]),[E,b]=F.useState(!1),T=JSON.stringify(n.map(C=>[C.id,C.name]));F.useLayoutEffect(()=>{const C=w.current;if(w.current={teams:n,published:f},C.published!==f?(x(0),b(!0)):h||b(!1),h)return;const D=new Set(C.teams.map(z=>z.id)),O=n.filter(z=>!D.has(z.id));O.length&&(x(Math.floor(n.indexOf(O[O.length-1])/_)),y(O.map(z=>z.id)),Ed(u.current,!C.teams.length))},[n,f,_,h]),F.useEffect(()=>{if(!A.length)return;const C=window.setTimeout(()=>y([]),1400);return()=>clearTimeout(C)},[A]),F.useEffect(()=>{if(g<2)return;const C=window.setInterval(()=>{document.hidden||x(D=>(D+1)%g)},h?11500:7200);return()=>clearInterval(C)},[g,h,f,T]),F.useLayoutEffect(()=>{const C=d.current;if(!C)return;const D=()=>tb(C),O=new ResizeObserver(D);return O.observe(C),document.fonts.addEventListener("loadingdone",D),D(),()=>{O.disconnect(),document.fonts.removeEventListener("loadingdone",D)}},[p,T,h,f]),F.useEffect(()=>{if(h||c)return;const C=window.setInterval(()=>{document.hidden||Ed(u.current,!0)},47e3);return()=>clearInterval(C)},[h,c]),F.useEffect(()=>{if(!i.length)return;function C(D){D.key==="Escape"&&h&&o(),D.key==="Enter"&&!h&&D.target===document.body&&a()}return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[h,i.length,o,a]),F.useEffect(()=>{if(!c||!l)return;const C=window.setTimeout(l,matchMedia("(prefers-reduced-motion: reduce)").matches?0:820);return()=>clearTimeout(C)},[c,l]);const I=n.slice(S,S+_);return r.jsxs("div",{ref:d,className:`tl-house${c?" tl-leaving":""}${h?" tl-casting":""}${t?" tl-paper":""}`,children:[r.jsx("div",{className:"tl-wing tl-west"}),r.jsx("div",{className:"tl-wing tl-east"}),r.jsx("div",{className:"tl-sky"}),r.jsx("div",{className:"tl-practicals"}),r.jsx("div",{className:"tl-beam",ref:u}),!h&&r.jsxs("div",{className:"tl-company",children:[I.map((C,D)=>{const[O,z,Y]=eb[Math.floor(D/2)],W={top:O+"%",[D%2?"right":"left"]:Y+"%",rotate:(D%2?-z:z)+"deg","--enamel":C.color};return r.jsx("div",{"data-side":D%2,"data-online":C.alive||t,className:`tl-sign${C.name.length>29?" tl-long":""}${A.includes(C.id)?" tl-arrival":""}`,style:W,children:r.jsx("div",{className:"tl-print",children:C.name})},C.id)}),g>1&&r.jsxs("div",{className:"tl-range",children:["Команды ",S+1,"–",S+I.length," из ",n.length]})]}),r.jsxs("div",{className:"tl-welcome",children:[r.jsx("img",{src:"/quiz-party/theatre/logo.webp",className:"tl-brand",alt:"Квиз Парти"}),r.jsxs("div",{className:"tl-message",children:[r.jsx("div",{className:"tl-caption",children:h?"Составы":n.length?"Сбор команд":r.jsxs(r.Fragment,{children:["Ожидаем",r.jsx("br",{}),"команды"]})}),!t&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"tl-joinline",children:"Присоединяйтесь по QR-коду"}),r.jsx(Ss,{value:e,quiet:!0,ink:"#320d25",title:"QR для подключения"})]}),h&&g>1&&r.jsxs("div",{className:"tl-joinline",children:[p+1," / ",g]})]})]}),h&&r.jsx("div",{className:`tl-lists${E?" tl-reveal":""}`,onClick:o,children:(L=m[p])==null?void 0:L.map(({index:C,line:D},O)=>r.jsxs("div",{style:{animationDelay:O*.07+"s"},children:[r.jsxs("b",{children:["Команда ",C+1]}),D]},C))},f),i.length>0&&!h&&r.jsx("button",{className:"tl-reopen",type:"button",onClick:a,children:"Составы команд"})]})}function Td({pack:n}){var e,t;return F.useEffect(()=>{var l,d;const i=((l=n==null?void 0:n.settings)==null?void 0:l.lobby_music)??((d=n==null?void 0:n.settings)==null?void 0:d.bg_music);if(!i)return;const s=Rn();s.src=rt(i),s.loop=!0,s.volume=.45;let a=!1,o=!1;const c=()=>{o||a||(o=!0,s.play().then(()=>{if(a)try{s.pause(),s.src=""}catch{}}).catch(()=>{}),window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c))};return s.play().then(()=>{if(o=!0,a)try{s.pause(),s.src=""}catch{}}).catch(()=>{a||(window.addEventListener("pointerdown",c),window.addEventListener("keydown",c))}),()=>{a=!0,window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c);try{s.pause(),s.src=""}catch{}}},[(e=n==null?void 0:n.settings)==null?void 0:e.lobby_music,(t=n==null?void 0:n.settings)==null?void 0:t.bg_music]),null}function sb({pack:n,navigation:e}){const{slide:t,from:i}=e,s=n.rounds.filter(f=>!f.off_scoreboard).map(f=>({id:f.id,name:(f.title_lines??[]).join(" ")||"—",count:f.questions.filter(h=>!h.hidden).length})),a=Dn(i.game_id??null),o=cp(n,a.length),c=Tt(n.theme),l=c&&(t.images??[]).length===1?[rt(t.images[0])]:[],d=lp(l),u=r.jsx(St,{children:r.jsx(rb,{navigation:e})});if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(H1,{slide:t,rounds:s,stats:o,mediaUrl:rt}),u]});if(c){const f=bm({slide:t,rounds:s,stats:o,image:l.length?{src:l[0],...d.sizes[0]}:null});if(f)return r.jsxs(r.Fragment,{children:[l.length&&!d.ready?null:r.jsx(Ym,{view:f}),u]})}return r.jsxs(r.Fragment,{children:[r.jsx(dp,{slide:t,rounds:s,stats:o,mediaUrl:rt}),u]})}function rb({navigation:n}){const{slides:e,index:t,from:i,next:s}=n,a=o=>void xf(o,i).catch(nt);return r.jsxs(r.Fragment,{children:[t>0&&r.jsx("button",{className:"ghost",onClick:()=>a(t-1),children:"← Назад"}),t+1<e.length&&r.jsx("button",{className:"ghost",onClick:()=>a(t+1),children:"Дальше →"}),r.jsx("button",{onClick:()=>void s.run().catch(nt),children:s.button})]})}const ab=["stands_crowd.webp","village_mid.webp","village_2.webp","spruce_set.webp","butterfly.webp"];let Ga=!1;function ob(n,e=fetch){if(!Ga){Ga=!0;for(const t of ab)e(`${n}arena/${t}`).then(i=>i.blob()).catch(()=>{Ga=!1})}}function Ad({state:n,seconds:e,reveal:t,advance:i}){const{game_id:s,phase:a,round_number:o,question_index:c,timer_started_at:l}=n,d=t&&!n.reveal;return F.useEffect(()=>{if(!l||!d)return;const u=Date.parse(l)+e*1e3-bt();if(!Number.isFinite(u))return;const f={game_id:s,phase:a,round_number:o,question_index:c,timer_started_at:l},h=setTimeout(()=>void Hi(f).catch(nt),Math.max(0,u));return()=>clearTimeout(h)},[s,a,o,c,l,e,d]),F.useEffect(()=>{if(!l||!(i>0))return;const u=Date.parse(l)+(e+i)*1e3-bt();if(!Number.isFinite(u))return;const f={game_id:s,phase:a,round_number:o,question_index:c,timer_started_at:l},h=setTimeout(()=>void pi(c+1,f).catch(nt),Math.max(500,u));return()=>clearTimeout(h)},[s,a,o,c,l,e,i]),null}function Ah({hue:n,id:e}){const t=`hsl(${n} 90% 88%)`,i=`hsl(${n} 78% 62%)`,s=`hsl(${n} 60% 26%)`;return r.jsxs("svg",{className:"b-lan",viewBox:"-60 0 120 170","aria-hidden":!0,children:[r.jsxs("defs",{children:[r.jsxs("radialGradient",{id:`bl-${e}`,cx:"50%",cy:"58%",r:"60%",children:[r.jsx("stop",{offset:"0",stopColor:"#fffdf0"}),r.jsx("stop",{offset:".22",stopColor:t}),r.jsx("stop",{offset:".62",stopColor:i}),r.jsx("stop",{offset:"1",stopColor:s})]}),r.jsxs("radialGradient",{id:`bg-${e}`,children:[r.jsx("stop",{offset:"0",stopColor:`hsl(${n} 95% 76%)`,stopOpacity:".65"}),r.jsx("stop",{offset:"1",stopColor:`hsl(${n} 95% 60%)`,stopOpacity:"0"})]})]}),r.jsx("ellipse",{className:"glow",cx:"0",cy:"92",rx:"92",ry:"98",fill:`url(#bg-${e})`}),r.jsx("g",{className:"cordg",children:r.jsx("line",{className:"cord",x1:"0",y1:"0",x2:"0",y2:"34",stroke:"#c9a566",strokeWidth:"2.4"})}),r.jsx("g",{transform:"translate(0 34)",children:r.jsxs("g",{className:"lbody",children:[r.jsx("ellipse",{cx:"0",cy:"4",rx:"13",ry:"5",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"1.6"}),r.jsx("path",{d:"M 0 8 C 32 12 46 54 31 96 C 23 116 9 128 0 134 C -9 128 -23 116 -31 96 C -46 54 -32 12 0 8 Z",fill:`url(#bl-${e})`,stroke:"#d9b36a",strokeWidth:"2"}),r.jsxs("g",{className:"ribs",fill:"none",stroke:"#d9b36a",strokeWidth:"1.8",opacity:".85",children:[r.jsx("path",{d:"M 0 8 C 14 40 14 100 0 134"}),r.jsx("path",{d:"M 0 8 C -14 40 -14 100 0 134"}),r.jsx("path",{d:"M 0 8 C 28 40 30 96 0 134"}),r.jsx("path",{d:"M 0 8 C -28 40 -30 96 0 134"})]}),r.jsx("ellipse",{cx:"-14",cy:"44",rx:"6",ry:"14",fill:"#fff",opacity:".35",transform:"rotate(14 -14 44)"}),r.jsx("path",{d:"M -10 136 L 0 156 L 10 136 Z",fill:"#d9b36a",opacity:".9"}),r.jsx("path",{d:"M -18 130 L -14 150 L -6 134 Z M 18 130 L 14 150 L 6 134 Z",fill:"#b88c46",opacity:".8"})]})})]})}const et={x:960,y:592,rx:250,ry:270},yr=704,br=1216,cb=[{py:322,ey:200},{py:474,ey:420},{py:626,ey:630}],lb=[{py:304,ey:188},{py:424,ey:366},{py:544,ey:522},{py:664,ey:664}],db=n=>n<=12?cb:lb,Ko=(n,e,t,i)=>{const s=n[t],a=e<0?yr:br,o=e<0?-30:1950,c=(i-a)/(o-a);return s.py+(s.ey-s.py)*c+Math.sin(c*Math.PI)*38},ub=n=>n<=4?44:n<=6?38:n<=9?34:n<=12?31:n<=16?27:24;function hb(n){const e=db(n),t=e.length,i=Math.ceil(n/2),s=Math.max(1,Math.ceil(i/t)),a=c=>(n<=6?580:570)-c*(s===2?300:215),o=[];for(let c=0;c<n;c++){const l=c%2?1:-1,d=Math.floor(c/2),u=Math.floor(d/t),f=d%t,h=l<0?a(u):1920-a(u);o.push({x:h,ay:Ko(e,l,f,h),side:l,k:f,col:u})}return{slots:o,ropes:e,cols:s,sc:n<=6?1.15:n<=12?.8:n<=16?.72:.62,nameW:s===1?270:s===2?204:150,fs:ub(n)}}const fb=(n,e)=>`M ${et.x} ${et.y} C ${et.x+(n-et.x)*.2} ${et.y-260}, ${n-(n-et.x)*.35} ${e-180}, ${n} ${e}`,Ha={Q:.735,U:.694,I:.304,Z:.599," ":.25,P:.577,A:.647,R:.616,T:.575,Y:.638},pb=n=>{const e=(n-380)/1160;return 66+Math.sin(Math.max(0,Math.min(1,e))*Math.PI)*54},mb=(()=>{let i=960-[..."QUIZ PARTY"].reduce((s,a)=>s+Ha[a]*170+12,-12)/2;return[..."QUIZ PARTY"].flatMap((s,a)=>{const o=i+Ha[s]*170/2;return i+=Ha[s]*170+12,s===" "?[]:[{c:s,i:a,x:o}]})})(),Zo=24,Rd=Array.from({length:Zo},(n,e)=>{const t=e/Zo*Math.PI*2-Math.PI/2;return{x:et.x+Math.cos(t)*et.rx,y:et.y+Math.sin(t)*et.ry}}),Lc=n=>Math.min(Zo,4+n*2);function xb({teams:n,layout:e,fresh:t,qr:i,qrLit:s,litN:a,wait:o,rootRef:c,children:l}){const d=gf(),{slots:u,ropes:f,sc:h,nameW:m}=e,g=[-1,1].flatMap(p=>f.flatMap((_,S)=>Array.from({length:9},(w,A)=>{const y=p<0?yr:br,E=y+p*(40+A*76);return{x:E,y:Ko(f,p,S,E)+4,o:S*9+A+(p<0?0:1)}}))).sort((p,_)=>p.o-_.o),M=Array.from({length:9},(p,_)=>{const S=_/8;return{x:960+(_%2?14:-14)*(1-S*.4),y:1040-S*190,w:120-S*70,h:24-S*12}}),x=a;return r.jsxs("div",{className:"lb3 lb3-b s1",ref:c,children:[!d&&r.jsx(Tp,{rects:[],hazeK:0}),r.jsx("div",{className:"b-grade"}),r.jsxs("svg",{className:"lb3-bg b-bg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsxs("defs",{children:[r.jsxs("radialGradient",{id:"bMoonG",children:[r.jsx("stop",{offset:"0",stopColor:"#fff7dc",stopOpacity:".95"}),r.jsx("stop",{offset:".3",stopColor:"#ffe6a8",stopOpacity:".5"}),r.jsx("stop",{offset:"1",stopColor:"#ffe6a8",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"bMoon",cx:"40%",cy:"38%",r:"70%",children:[r.jsx("stop",{offset:"0",stopColor:"#fffdf2"}),r.jsx("stop",{offset:".6",stopColor:"#f3e2ae"}),r.jsx("stop",{offset:"1",stopColor:"#c9b27a"})]}),r.jsxs("linearGradient",{id:"bWood",x1:"0",y1:"0",x2:"1",y2:"0",children:[r.jsx("stop",{offset:"0",stopColor:"#1a0f08"}),r.jsx("stop",{offset:".35",stopColor:"#6b4526"}),r.jsx("stop",{offset:".6",stopColor:"#4a2e18"}),r.jsx("stop",{offset:"1",stopColor:"#140b06"})]}),r.jsxs("linearGradient",{id:"bText",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0",stopColor:"#fffbe6"}),r.jsx("stop",{offset:".5",stopColor:"#ffe29a"}),r.jsx("stop",{offset:"1",stopColor:"#f0b350"})]}),r.jsxs("radialGradient",{id:"bPool",children:[r.jsx("stop",{offset:"0",stopColor:"#ffd98a",stopOpacity:".5"}),r.jsx("stop",{offset:"1",stopColor:"#ffd98a",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"bGoldG",children:[r.jsx("stop",{offset:"0",stopColor:"#ffd68a",stopOpacity:".3"}),r.jsx("stop",{offset:"1",stopColor:"#ffd68a",stopOpacity:"0"})]}),r.jsx("filter",{id:"bBlur2",children:r.jsx("feGaussianBlur",{stdDeviation:"5"})}),r.jsxs("filter",{id:"bNoise",x:"0",y:"0",width:"100%",height:"100%",children:[r.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.02 0.3",numOctaves:"3",seed:"3"}),r.jsx("feColorMatrix",{type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.4 -1"})]})]}),r.jsx("circle",{cx:et.x,cy:et.y,r:"430",fill:"url(#bMoonG)",opacity:".5"}),r.jsx("g",{transform:`translate(${et.x} ${et.y})`,children:r.jsxs("g",{className:"b-moon",children:[r.jsx("circle",{r:"210",fill:"url(#bMoon)"}),r.jsx("circle",{cx:"-70",cy:"-50",r:"34",fill:"#cdb67f",opacity:".5"}),r.jsx("circle",{cx:"50",cy:"40",r:"52",fill:"#cdb67f",opacity:".38"}),r.jsx("circle",{cx:"-20",cy:"96",r:"22",fill:"#cdb67f",opacity:".45"}),r.jsx("circle",{cx:"94",cy:"-84",r:"20",fill:"#cdb67f",opacity:".4"})]})}),M.map((p,_)=>r.jsxs("g",{className:"b-stones",children:[r.jsx("ellipse",{cx:p.x,cy:p.y,rx:p.w,ry:p.h,fill:"#17352c",stroke:"#0a1d17",strokeWidth:"2"}),r.jsx("ellipse",{className:"b-stone",cx:p.x,cy:p.y,rx:p.w*.9,ry:p.h*.8,fill:"url(#bPool)",opacity:_<2+Math.min(1,n.length/12)*7?.9:.18})]},_)),r.jsxs("g",{className:"b-ringg",children:[[yr,br].map((p,_)=>r.jsxs("g",{children:[r.jsx("rect",{x:p-32,y:"250",width:"64",height:"590",rx:"14",fill:"url(#bWood)"}),[0,1,2,3,4,5,6].map(S=>r.jsx("path",{d:`M ${p-32} ${300+S*80} h 64`,stroke:"#0a0502",strokeWidth:"3",opacity:".6"},S)),r.jsx("rect",{x:p-32,y:"250",width:"64",height:"590",rx:"14",filter:"url(#bNoise)",opacity:".5"}),r.jsx("rect",{x:p-42,y:"236",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"}),r.jsx("rect",{x:p-42,y:"826",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"})]},_)),r.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx,ry:et.ry,fill:"none",stroke:"#0e0804",strokeWidth:"38"}),r.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx,ry:et.ry,fill:"none",stroke:"url(#bWood)",strokeWidth:"30"}),[0,1,2].map(p=>r.jsx("ellipse",{cx:et.x,cy:et.y,rx:et.rx+(p-1)*7,ry:et.ry+(p-1)*7,fill:"none",stroke:p===1?"#9b6a3a":"#2f1c0e",strokeWidth:"3",strokeDasharray:p===1?"70 22":"40 40",opacity:".8"},p)),Rd.filter((p,_)=>_%2===0).map((p,_)=>r.jsxs("g",{transform:`translate(${p.x} ${p.y}) rotate(${_*47%360})`,children:[r.jsx("ellipse",{cx:"14",cy:"-6",rx:"15",ry:"6",fill:"#2f7a4a",stroke:"#144a2a",strokeWidth:"1.2"}),r.jsx("ellipse",{cx:"-12",cy:"7",rx:"12",ry:"5",fill:"#3f9a5c",stroke:"#144a2a",strokeWidth:"1.2"})]},`l${_}`)),Rd.map((p,_)=>r.jsx("g",{transform:`translate(${p.x} ${p.y})`,children:r.jsx("circle",{className:`b-rb${_<x?" on":""}`,r:"8",fill:"#ffe2a0",opacity:_<x?1:.28,style:{filter:"drop-shadow(0 0 7px #ffc766)"}})},_))]}),r.jsx("g",{className:"b-ropes",fill:"none",stroke:"#c9a566",strokeWidth:"2.4",opacity:".85",children:[-1,1].flatMap(p=>f.map((_,S)=>{const w=p<0?yr:br,A=p<0?-30:1950,y=Array.from({length:21},(E,b)=>{const T=w+(A-w)*(b/20);return`${T.toFixed(0)} ${Ko(f,p,S,T).toFixed(0)}`});return r.jsx("path",{d:`M ${y.join(" L ")}`},`${p}${S}`)}))}),g.map((p,_)=>r.jsx("circle",{className:"b-bulb",cx:p.x,cy:p.y,r:"4.5",fill:"#ffe2a0",opacity:_<10+n.length*4?.9:.25,style:{filter:"drop-shadow(0 0 6px #ffc766)"}},_)),u.map((p,_)=>r.jsx("ellipse",{cx:p.x,cy:p.ay+80,rx:"140",ry:"120",fill:"url(#bPool)",opacity:".35"},`p${n[_].id}`)),r.jsx("g",{className:"b-gold",opacity:"0",children:r.jsx("ellipse",{cx:"960",cy:et.y,rx:"980",ry:"500",fill:"url(#bGoldG)"})}),u.map((p,_)=>r.jsx("path",{className:"b-spark","data-id":n[_].id,d:fb(p.x,p.ay),pathLength:1,fill:"none",stroke:"#fff6cf",strokeWidth:"7",strokeLinecap:"round",strokeDasharray:"0.07 1.2",opacity:"0",style:{filter:"drop-shadow(0 0 10px #ffd37a)"}},`k${n[_].id}`)),r.jsxs("g",{className:"b-logo",children:[r.jsx("path",{className:"b-swag",d:"M 380 66 C 640 140 1280 140 1540 66",fill:"none",stroke:"#c9a566",strokeWidth:"3"}),Array.from({length:15},(p,_)=>{const S=_/14,w=380+S*1160,A=66+Math.sin(S*Math.PI)*54+4;return r.jsx("circle",{className:"b-swag",cx:w,cy:A+2,r:"5",fill:"#ffe2a0",style:{filter:"drop-shadow(0 0 6px #ffc766)"}},_)}),mb.map(p=>r.jsxs("g",{children:[r.jsx("line",{className:"b-cordL",x1:p.x,y1:pb(p.x)+2,x2:p.x,y2:"112",stroke:"#c9a566",strokeWidth:"2"}),r.jsx("text",{className:"b-letter-glow",x:p.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"#ffd98a",filter:"url(#bBlur2)",opacity:".85",children:p.c}),r.jsx("text",{className:"b-letter",x:p.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"url(#bText)",stroke:"#8a5a22",strokeWidth:"3",children:p.c})]},p.i))]})]}),i&&r.jsxs("div",{className:"b-stand",style:{left:64,top:806,"--lit":s?1:.3},children:[r.jsxs("svg",{viewBox:"0 0 270 270","aria-hidden":!0,children:[r.jsx("ellipse",{className:"b-aura",cx:"135",cy:"125",rx:"200",ry:"170",fill:"url(#bPool)",opacity:s?1:0}),r.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"#2a1a0e",stroke:"#d9b36a",strokeWidth:"4"}),r.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"none",stroke:"#ffe2a0",strokeWidth:"2",opacity:"var(--lit)",style:{filter:"drop-shadow(0 0 8px #ffc766)"}}),[34,80,135,190,236].map((p,_)=>r.jsx("circle",{cx:p,cy:_%2?16:20,r:"4.5",fill:"#ffe2a0",opacity:".75",style:{filter:"drop-shadow(0 0 5px #ffc766)"}},_))]}),r.jsx("div",{className:"b-qrbox",children:i}),r.jsx("div",{className:"b-qrcap",children:"Сканируй, чтобы играть"})]}),u.map((p,_)=>{const S=n[_];return r.jsxs("div",{className:`b-team side${p.side<0?"L":"R"}${t.has(S.id)?" fresh":""}`,"data-id":S.id,style:{left:p.x,top:p.ay,"--tc":Wi(S.hue),"--sc":h,"--nm":`${S.name.length>26?Math.round(e.fs*.84):e.fs}px`,"--nw":`${m}px`},children:[r.jsx("div",{className:"b-scale",children:r.jsx(Ah,{hue:S.hue,id:S.id})}),r.jsx("div",{className:"nm",children:r.jsx("span",{children:S.name})})]},S.id)}),o&&r.jsx("div",{className:"b-wait",children:"ждём команды…"}),l]})}const oi=3.4,Dr=.11,Fr=.8,Cd=.9;function gb(n){const e=n.reduce((a,o)=>a+o.length,0);let t=2166136261;for(const a of n.flat())for(let o=0;o<a.length;o++)t^=a.charCodeAt(o),t=Math.imul(t,16777619);const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=Array.from({length:e},(a,o)=>o);for(let a=e-1;a>0;a--){const o=Math.floor(i()*(a+1));[s[a],s[o]]=[s[o],s[a]]}return s}function Ic(n){const e=n.flatMap((t,i)=>t.map((s,a)=>({name:s,gi:i,j:a})));return{people:e,order:gb(n),N:e.length,groups:n}}function Rh(n,e){const t=Math.max(1,...e.map(s=>s.length)),i=Math.min(n,4);return s=>{const a=1100+(s%i-(i-1)/2)*410;if(n<=4)return{cx:a,names:650,sigil:330,size:190,pitch:Math.max(28,Math.min(52,380/t))};const o=t<=4;return s<4?{cx:a,names:o?420:300,sigil:o?210:130,size:o?140:110,pitch:Math.max(26,Math.min(44,(o?140:250)/t))}:{cx:a,names:o?780:740,sigil:o?570:575,size:o?140:110,pitch:Math.max(26,Math.min(44,280/t))}}}const _b=(n,e,t)=>{const i=n*Math.PI*2+e*Math.PI*6;return{x:1030+Math.cos(i)*(t>4?760:700),y:540+Math.sin(i)*230-Math.sin(e*Math.PI)*30}};function vb(n,e,t,i){F.useEffect(()=>{if(!t||!t.length||!i)return;const{people:s,order:a,N:o}=Ic(t),c=t.length,l=Rh(c,t),d=s.map(f=>{const h=l(f.gi);return{x:h.cx,y:h.names+f.j*h.pitch}}),u=()=>{const f=n()+(i==="done"||i==="back"?20:0),h=o*Dr+Fr,m=Math.max(0,Math.min(1,(f-Cd)/(oi+h-Cd))),g=i==="intro"?0:Math.max(0,Math.min(1,(f-oi)/h));e.current.forEach((M,x)=>{if(!M)return;const p=Math.max(0,Math.min(1,(g*h-a[x]*Dr)/Fr)),_=p*p*(3-2*p),S=_b(a[x]/o,m,c),w=d[x];M.style.transform=`translate(${S.x+(w.x-S.x)*_-w.x}px, ${S.y+(w.y-S.y)*_-w.y}px) scale(${.82+.18*_})`,M.style.opacity=String(i==="back"?0:Math.min(1,m*14)),M.classList.toggle("landed",_>.98)})};return tt.ticker.add(u),u(),()=>tt.ticker.remove(u)},[t,i])}function Mb({groups:n,pills:e}){const{people:t}=Ic(n),i=n.length,s=Rh(i,n),a=t.length;return r.jsxs("div",{className:`rz3 rz-B${i>4?" k8":""}`,children:[r.jsxs("div",{className:"rz-head",children:[r.jsx("b",{children:"Составы команд"}),r.jsxs("span",{children:[i," · ",a," чел."]})]}),n.map((o,c)=>{const l=s(c),d=Cn(Sr(c));return r.jsxs("div",{className:"rz-grp","data-g":c,style:{left:l.cx-190,top:l.sigil,width:380},children:[r.jsx("div",{className:"rz-sg b-sg",style:{height:l.size},children:r.jsx(Ah,{hue:d,id:`sg${c}`})}),r.jsxs("div",{className:"rz-gn",style:{color:Wi(d)},children:["Команда ",c+1]})]},c)}),t.map((o,c)=>{const l=s(o.gi);return r.jsx("span",{ref:d=>{d&&(e.current[c]=d)},className:"rz-n",style:{left:l.cx-115,top:l.names+o.j*l.pitch-20,opacity:0,"--tc":Wi(Cn(Sr(o.gi)))},children:o.name},c)})]})}function yb(n,e,t,i,s,a){const{groups:o,order:c,people:l,N:d}=Ic(t);if(i==="back"){n.fromTo(e(s),{opacity:0},{opacity:1,duration:1.2,stagger:.05},.5).fromTo(e(".rz-veil"),{opacity:1},{opacity:0,duration:1.2,ease:"power2.inOut"},.3).fromTo(e(".rz-head, .rz-grp"),{opacity:1},{opacity:0,duration:.8,stagger:.04},.2);return}if(i==="done"){n.set(e(s),{opacity:0},0).set(e(".rz-veil, .rz-head, .rz-grp"),{opacity:1},0).fromTo(e(".rz-grp .rz-gn"),{opacity:.35,scale:.92},{opacity:1,scale:1,duration:.7,stagger:.12,ease:"back.out(2)"},.3).fromTo(e(".rz-grp .rz-sg"),{filter:"brightness(1.9)"},{filter:"brightness(1)",duration:1.2,stagger:.12},.3).to({},{duration:2.4},0);return}if(n.to(e(s),{opacity:0,duration:.8},.1).fromTo(e(".rz-veil"),{opacity:0},{opacity:1,duration:.8},.1).fromTo(e(".rz-head"),{opacity:0,y:14},{opacity:1,y:0,duration:.6},.5),i==="intro"){n.to({},{duration:4.6},0);return}n.fromTo(e(".rz-grp"),{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.1},oi-1),o.forEach((u,f)=>{const h=Math.max(...u.map((m,g)=>c[l.findIndex(M=>M.gi===f&&M.j===g)]))*Dr+Fr;n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-sg`),{filter:"brightness(1)"},{filter:"brightness(1.9)",duration:.4,yoyo:!0,repeat:1},oi+h),a==null||a(oi+h,f),n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-gn`),{scale:.9},{scale:1,duration:.5,ease:"back.out(2)"},oi+h)}),n.to({},{duration:oi+d*Dr+Fr+.8},.1)}const Dc=n=>`.b-team[data-id="${CSS.escape(n)}"]`;function bb(n,e,t,i=0){n.fromTo(e(".b-bg"),{opacity:0},{opacity:1,duration:1},i).fromTo(e(".b-moon"),{opacity:0,scale:.7},{opacity:1,scale:1,duration:1.4,ease:"power2.out",transformOrigin:"0px 0px"},i+.2).fromTo(e(".b-ringg"),{opacity:0},{opacity:1,duration:1},i+.5).fromTo(e(".b-rb"),{opacity:0,scale:0},{opacity:s=>{var a;return(a=e(".b-rb")[s])!=null&&a.classList.contains("on")?1:.28},scale:1,duration:.4,stagger:{each:.045,from:"start"},ease:"back.out(3)",transformOrigin:"0px 0px"},i+.8).fromTo(e(".b-swag, .b-cordL"),{opacity:0},{opacity:1,duration:.8},i+1).fromTo(e(".b-letter"),{opacity:0,y:-50},{opacity:1,y:0,duration:.7,stagger:.07,ease:"back.out(1.6)"},i+1.2).fromTo(e(".b-letter-glow"),{opacity:.2},{opacity:1,duration:1,stagger:.05},i+1.9).fromTo(e(".b-stand"),{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power2.out"},i+.9),t.wait&&n.fromTo(e(".b-wait"),{opacity:0,y:10},{opacity:1,y:0,duration:.8},i+2.2),t.settled&&n.fromTo(e(".b-team:not(.fresh)"),{opacity:0},{opacity:1,duration:1.2,stagger:.06},i+.9)}function wb(n,e,t,i,s){const a=Dc(t),o=Lc(i);n.set(e(a),{visibility:"visible"},s).fromTo(e(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},s).fromTo(e(".b-rb"),{scale:1},{scale:1.9,duration:.25,yoyo:!0,repeat:1,stagger:.012,transformOrigin:"0px 0px"},s).fromTo(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{strokeDashoffset:.08,opacity:1},{strokeDashoffset:-1,duration:.85,ease:"power1.inOut"},s+.15).to(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{opacity:0,duration:.2},s+.85).fromTo(e(`${a} .cordg`),{scaleY:0},{scaleY:1,duration:.45,ease:"power2.out",transformOrigin:"0px 0px"},s+.9).fromTo(e(`${a} .lbody`),{scale:.18,opacity:0,y:-10},{scale:1,opacity:1,y:0,duration:.8,ease:"back.out(1.7)",transformOrigin:"0px 0px"},s+1.2).fromTo(e(`${a} .ribs`),{scaleX:.2},{scaleX:1,duration:.7,ease:"power2.out",transformOrigin:"0px 0px"},s+1.3).fromTo(e(`${a} .glow`),{opacity:0},{opacity:1,duration:.9},s+1.4).fromTo(e(`${a} .b-lan`),{rotation:-5},{rotation:0,duration:1.6,ease:"elastic.out(1,0.35)",transformOrigin:"50% 0%"},s+1.7).fromTo(e(`${a} .nm`),{clipPath:"inset(0 100% 0 0)",opacity:0},{clipPath:"inset(0 0% 0 0)",opacity:1,duration:.8,ease:"power1.inOut"},s+1.8).to(e(".b-rb"),{opacity:c=>c<o?1:.28,duration:.5},s+.3)}function Va(n,e,t,i){const s=Dc(t);n.to(e(`${s} .glow`),{opacity:.08,duration:1},i).to(e(`${s} .lbody`),{filter:"saturate(.2) brightness(.45)",y:10,duration:1.2},i).to(e(`${s} .nm`),{opacity:.38,duration:1},i)}function Sb(n,e,t,i){const s=Dc(t);n.to(e(`${s} .glow`),{opacity:1,duration:.8},i).to(e(`${s} .lbody`),{filter:"none",y:0,duration:.9},i).to(e(`${s} .nm`),{opacity:1,duration:.8},i)}function Wa(n,e,t){n.fromTo(e(".b-stand"),{"--lit":.3},{"--lit":1,duration:1.1},t).fromTo(e(".b-aura"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:1.2,transformOrigin:"50% 50%"},t)}function Eb(n,e,t){n.to(e(".b-stand"),{"--lit":.3,duration:.8},t).to(e(".b-aura"),{opacity:0,duration:.8},t)}function Tb(n,e,t,i){n.to(e(".b-rb"),{opacity:s=>s<Lc(t)?1:.28,duration:.6},i)}function Ab(n,e,t,i=0){n.to(e(".b-team .nm"),{opacity:0,duration:.7},i+1).to(e(".b-team"),{x:s=>{var a;return(et.x-(((a=t[s])==null?void 0:a.x)??et.x))*.9},y:s=>{var a;return(et.y-(((a=t[s])==null?void 0:a.y)??et.y))*.9},scale:.15,opacity:0,duration:1.5,stagger:.06,ease:"power2.in",transformOrigin:"0px 0px"},i+1.1).to(e(".b-stand, .b-wait"),{opacity:0,y:40,duration:.9},i+1.6).to(e(".b-bulb, .b-ropes, .b-stones"),{opacity:0,duration:1},i+2.2).to(e(".b-logo"),{opacity:0,y:-80,duration:1,ease:"power2.in"},i+2.4).to(e(".b-rb"),{opacity:0,duration:.8,stagger:.02},i+2.5).to(e(".b-moon"),{scale:1.5,y:-130,opacity:0,duration:1.8,ease:"power2.in",transformOrigin:"0px 0px"},i+3).to(e(".b-ringg"),{y:100,opacity:0,duration:1.6,ease:"power2.in"},i+3.4).to(e(".b-grade"),{opacity:0,duration:1.4},i+3.6)}function Rb({value:n,ink:e="#0d1a15"}){return r.jsx("div",{className:"fo-qr",children:r.jsx(Ss,{value:n,quiet:!0,ink:e,title:"QR для подключения"})})}const Cb=".b-team, .b-wait";function Nb({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:a,onGroupsClose:o,leaving:c,onLeft:l}){const d=F.useRef(null),u=F.useMemo(()=>n.map(C=>({id:C.id,name:C.name,hue:Cn(C.color),alive:C.alive})),[n]),f=F.useMemo(()=>hb(u.length),[u.length]),h=F.useMemo(()=>tt.utils.selector(d),[]),m=F.useRef(new Set(u.map(C=>C.id))),[,g]=F.useState(0),M=new Set(u.filter(C=>!m.current.has(C.id)).map(C=>C.id)),x=F.useRef(new Map(u.map(C=>[C.id,C.alive]))),p=F.useRef(new Set),_=F.useRef(Lc(u.length)),S=i.map(C=>C.join(",")).join("|"),w=i.length>0&&s,[A,y]=F.useState(i.length?s?"done":"back":void 0),E=F.useRef(null),b=F.useRef([]);vb(()=>{var C;return((C=E.current)==null?void 0:C.time())??0},b,i.length?i:null,A),F.useLayoutEffect(()=>{const C=tt.timeline();return bb(C,h,{settled:!i.length,wait:u.length===0&&!i.length}),u.filter(D=>!D.alive).forEach(D=>{const O=tt.timeline();Va(O,h,D.id,0),O.progress(1)}),()=>{C.kill()}},[]),F.useLayoutEffect(()=>{const C=u.filter(O=>!m.current.has(O.id)&&!p.current.has(O.id));C.forEach((O,z)=>{p.current.add(O.id);const Y=tt.timeline({onComplete:()=>{m.current.add(O.id),p.current.delete(O.id),g(W=>W+1)}});wb(Y,h,O.id,u.length,z*.35),O.alive||Va(Y,h,O.id,2.6+z*.35)}),u.forEach(O=>{const z=x.current.get(O.id);if(z!==void 0&&z!==O.alive&&m.current.has(O.id)){const Y=tt.timeline();O.alive?Sb(Y,h,O.id,0):Va(Y,h,O.id,0)}x.current.set(O.id,O.alive)}),!C.length&&u.length!==m.current.size&&Tb(tt.timeline(),h,u.length,0);const D=new Set(u.map(O=>O.id));m.current.forEach(O=>{D.has(O)||m.current.delete(O)})},[u.map(C=>`${C.id}:${C.alive}`).join("|")]);const T=F.useRef(w),I=F.useRef(S),L=F.useRef(!0);return F.useLayoutEffect(()=>{if(!i.length){y(void 0),T.current=!1,I.current=S,L.current=!1;return}const C=I.current!==S,D=T.current;I.current=S,T.current=w;const O=z=>{var ne;(ne=E.current)==null||ne.kill();const Y=tt.timeline();yb(Y,h,i,z,Cb,Z=>{Y.fromTo(h(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},Z)}),E.current=Y,y(z);const W=tt.timeline();z==="back"?Wa(W,h,.2):Wa(W,h,0)};if(L.current){L.current=!1,O(w?"done":"back");return}w&&(C||!D)?O(C?"run":"done"):!w&&D&&O("back")},[S,w]),F.useEffect(()=>{i.length?Wa(tt.timeline(),h,0):Eb(tt.timeline(),h,0)},[i.length]),F.useEffect(()=>{if(!w)return;const C=D=>{D.key==="Escape"&&o()};return addEventListener("keydown",C),()=>removeEventListener("keydown",C)},[w,o]),F.useLayoutEffect(()=>{if(!c)return;const C=f.slots.map((O,z)=>({id:u[z].id,x:O.x,y:O.ay})),D=tt.timeline({onComplete:()=>l==null?void 0:l()});return Ab(D,h,C,0),()=>{D.kill()}},[c]),r.jsxs(xb,{teams:u,layout:f,fresh:M,qr:t?null:r.jsx(Rb,{value:e}),qrLit:i.length>0,litN:_.current,wait:u.length===0&&!t&&!i.length,rootRef:d,children:[i.length>0&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"rz-veil",onClick:w?o:void 0,style:{pointerEvents:w?"auto":"none"}}),r.jsx(Mb,{groups:i,pills:b})]}),i.length>0&&!w&&r.jsx("button",{type:"button",className:"lb3-grp-btn",onClick:a,children:"СОСТАВЫ КОМАНД"})]})}function Pb({teams:n,paper:e}){const t=_f(n.length);if(t.mode==="invite")return r.jsxs("div",{className:"bk-teams is-invite",children:[r.jsx("div",{className:"bk-teams-head",children:r.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"})}),r.jsx("p",{className:"bk-invite-big",children:"Ждём первую команду"}),r.jsx("p",{className:"bk-invite-sub",children:e?"Ведущий впишет названия — они появятся на этой странице":"Отсканируйте код слева — название вашей команды появится здесь"})]});const i=n.length,s=i<=4?1:i<=16?2:3,a=Math.ceil(i/s),o=600,c=8,l=Math.max(52,Math.min(s===1?150:120,Math.floor((o-c*(a-1))/a))),d=i>s*8?n.slice(0,s*8-1):n,u=i-d.length;return r.jsxs("div",{className:`bk-teams is-${t.mode} bk-tcards`,style:{"--cols":s,"--per":a,"--ch":l},children:[r.jsxs("div",{className:"bk-teams-head",children:[r.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"}),r.jsx("b",{children:n.length})]}),r.jsxs("ol",{className:"bk-teams-grid bk-tc-grid",style:{gridTemplateColumns:`repeat(${s}, minmax(0, 1fr))`,gridAutoFlow:"row",gridTemplateRows:"none",gap:`${c}px 14px`,alignContent:"start"},children:[d.map(f=>r.jsx("li",{className:"bk-tc-item",children:r.jsx(Or,{scene:!0,name:f.name,ch:l,color:f.color,icon:f.icon,away:!f.alive})},f.id)),u>0&&r.jsxs("li",{className:"bk-tc-item bk-tc-more",children:["+",u," ещё"]})]})]})}function Lb(){return r.jsx("div",{className:"bk-ribbon","aria-hidden":"true"})}function Ib({paper:n}){return n?r.jsxs("div",{className:`bk-invite${n?" is-paper":""}`,children:[r.jsx("p",{className:"bk-invite-title",children:"Добро пожаловать!"}),r.jsx("p",{className:"bk-invite-text",children:"Бланки — на столах. Впишите название команды и передайте ведущему."})]}):null}function Db({lit:n,children:e}){return r.jsxs("div",{className:`bk-qr${n?" is-lit":""}`,children:[r.jsx("div",{className:"bk-qr-card"}),r.jsx("div",{className:"bk-qr-tile",children:e})]})}function Fb({theme:n,teams:e,playerUrl:t,showQr:i,lit:s}){return n==="ny_book"?r.jsxs(r.Fragment,{children:[r.jsxs(Us,{where:il,children:[r.jsx(Lb,{}),r.jsx(Pb,{teams:e,paper:!i}),r.jsx(Ib,{paper:!i})]}),i&&r.jsx(Us,{where:sl,children:r.jsx(Db,{lit:s,children:r.jsx(Ss,{value:t,quiet:!0,ink:"#2a1a12",title:"QR для подключения",className:"ny-qr-svg"})})})]}):r.jsxs(r.Fragment,{children:[e.length>0&&r.jsx(Us,{where:il,children:r.jsx(vf,{teams:e})}),i&&r.jsx(Us,{where:sl,children:r.jsx(Mf,{lit:s,children:r.jsx(Ss,{value:t,quiet:!0,ink:"#0b1735",title:"QR для подключения",className:"ny-qr-svg"})})})]})}function Ub(n){const e=Math.max(1,Math.floor(n));return e===1?{cols:1,ch:120,fs:32,cell:560}:e===2?{cols:2,ch:110,fs:30,cell:430}:e===3?{cols:3,ch:96,fs:26,cell:296}:e===4?{cols:2,ch:92,fs:26,cell:430}:e<=6?{cols:3,ch:84,fs:25,cell:0}:e<=8?{cols:4,ch:76,fs:22,cell:0}:e===9?{cols:3,ch:66,fs:21,cell:0}:e<=12?{cols:4,ch:62,fs:20,cell:0}:e<=18?{cols:6,ch:50,fs:19,cell:0,tight:!0}:{cols:6,ch:44,fs:17,cell:0,tight:!0}}function Ob(n){const e=n%10,t=n%100;return e===1&&t!==11?"команда":e>=2&&e<=4&&(t<12||t>14)?"команды":"команд"}function Bb({groups:n,onClose:e}){const t=n.reduce((a,o)=>a+o.length,0),i=Ub(n.length),s=F.useRef(null);return F.useEffect(()=>{const a=s.current,o=a==null?void 0:a.firstElementChild;if(!a||!o)return;const c=Math.max(.5,11/i.fs),l=()=>{let u=1;for(o.style.setProperty("--gm-k","1");a.scrollHeight>a.clientHeight+2&&u>c+.001;)u=Math.max(c,u-.04),o.style.setProperty("--gm-k",u.toFixed(2));a.dataset.over=a.scrollHeight>a.clientHeight+2?"1":"0"};l();const d=typeof ResizeObserver<"u"?new ResizeObserver(l):null;return d==null||d.observe(a),window.addEventListener("resize",l),()=>{d==null||d.disconnect(),window.removeEventListener("resize",l)}},[n,i.fs]),r.jsxs(up,{theme:"ny_book",kind:"grp",load:"l",onClose:e,children:[r.jsxs("div",{className:"bk-gm-head",children:[r.jsxs("div",{className:"bk-gm-titles",children:[r.jsx("h2",{className:"bk-gm-title",children:"СОСТАВЫ КОМАНД"}),r.jsxs("span",{className:"bk-gm-sum",children:[n.length," ",Ob(n.length)," · ",t," чел."]})]}),r.jsx("button",{className:"bk-gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),r.jsx("div",{className:"bk-gm-scroll",ref:s,children:r.jsx("div",{className:"bk-gm-grid","data-count":n.length,style:{"--gm-cols":i.cols,"--gm-fs":i.fs,"--gm-cw":i.cell?`calc(${i.cell} * var(--u))`:"1fr",...i.tight?{"--gm-gy":8,"--gm-in":4,"--gm-pb":6}:{}},children:n.map((a,o)=>r.jsxs("div",{className:"bk-gm-team",children:[r.jsx(Or,{name:`Команда ${o+1}`,ch:i.ch,color:Sr(o)}),a.length?r.jsx("p",{className:"bk-gm-players",children:a.map((c,l)=>r.jsx("span",{className:"bk-gm-p",children:hp(c,!0)},l))}):r.jsx("p",{className:"bk-gm-players is-empty",children:"состав пока пуст"})]},o))})})]})}function Nd({lines:n,size:e="lg"}){const t=F.useMemo(()=>n.map(l=>fp(l)),[n]),[i,s]=e==="lg"?[30,132]:[30,64],[a,o]=F.useState(0);F.useEffect(()=>{const l=[window.setTimeout(()=>o(1),400),window.setTimeout(()=>o(2),1600)];return()=>l.forEach(clearTimeout)},[]);const c=rn([t.join("|"),e,a],{range:()=>{const l=Qd({w:window.innerWidth,h:window.innerHeight});return{min:i*l,max:s*l}}});return r.jsxs("div",{className:`bk-rt bk-rt-${e}`,children:[r.jsx("div",{className:"bk-rt-box",children:r.jsx("div",{ref:c,className:"bk-rt-h",role:"heading","aria-level":1,lang:"ru",children:t.map((l,d)=>r.jsxs("span",{className:"bk-rt-line",children:[l,r.jsx("br",{})]},d))})}),r.jsxs("div",{className:"bk-rt-rule","aria-hidden":"true",children:[r.jsx("i",{}),r.jsx("b",{children:"❖"}),r.jsx("i",{})]})]})}const Ch="qp-fx-enabled",kb=4e3,jb={classic:520,potter:700};function zb(){try{const n=localStorage.getItem(Ch);return n===null?!0:n==="1"}catch{return!0}}function Gb(n){try{localStorage.setItem(Ch,n?"1":"0")}catch{}}function Hb(){return typeof location<"u"&&location.href.includes("nofx=1")}function Vb({theme:n,trigger:e,hud:t}){const[i,s]=F.useState(zb),a=F.useRef(null),o=F.useRef(0),[c,l]=F.useState(null);F.useEffect(()=>(document.documentElement.classList.toggle("fx-force-motion",i),()=>{document.documentElement.classList.remove("fx-force-motion")}),[i]),F.useEffect(()=>{const u=a.current===null;if(a.current=e,u||!i||n==="new_year"||Hb())return;const f=Date.now();f-o.current<kb||(o.current=f,l(f))},[e]),F.useEffect(()=>{if(c===null)return;const u=(jb[n]??300)+50,f=setTimeout(()=>l(null),u);return()=>clearTimeout(f)},[c,n]);const d=n==="classic"||n==="potter";return r.jsxs(r.Fragment,{children:[d&&r.jsx("button",{type:"button",className:"fx-toggle","aria-pressed":i,title:i?"Эффекты перехода включены — выключить":"Эффекты перехода выключены — включить",onClick:()=>s(u=>{const f=!u;return Gb(f),f}),children:"✨"}),c!==null&&n==="classic"&&r.jsx($b,{},c),c!==null&&n==="potter"&&r.jsx(Xb,{},c),n==="classic"&&t&&r.jsx(Wb,{label:t},t)]})}function Wb({label:n}){const[e,t]=F.useState(()=>90+Math.floor(Math.random()*10));return F.useEffect(()=>{const i=setInterval(()=>t(90+Math.floor(Math.random()*10)),1400);return()=>clearInterval(i)},[]),r.jsxs("div",{className:"fx-hud","aria-hidden":"true",children:["SYS://",n," · SIG ",e,"%"]})}function $b(){return r.jsxs("div",{className:"fx-flash fx-cyber","aria-hidden":"true",children:[r.jsx("span",{className:"fx-beam"}),r.jsx("span",{className:"fx-rgb"})]})}function Xb(){const n=Array.from({length:22},(e,t)=>t);return r.jsx("div",{className:"fx-flash fx-potter","aria-hidden":"true",children:n.map(e=>r.jsx("span",{className:"fx-mote",style:{"--a":`${Math.round(e/n.length*360)}deg`,"--d":`${40+e%5*16}px`,animationDelay:`${e%4*.015}s`}},e))})}function Nh({name:n,icon:e,color:t,hi:i=.56,lo:s=.26,className:a=""}){const{text:o,onFit:c}=pp(n,()=>mp*Qd({w:window.innerWidth,h:window.innerHeight})),l=rn([o,i,s],{onFit:c,range:()=>{var u,f;const d=((f=(u=l.current)==null?void 0:u.parentElement)==null?void 0:f.clientHeight)??0;return{min:Math.max(9,d*s),max:Math.max(12,d*i)}}});return F.useLayoutEffect(()=>{const d=l.current,u=d==null?void 0:d.closest(".bkr-line");if(!d||!u)return;const f=()=>u.toggleAttribute("data-two",d.offsetHeight>parseFloat(getComputedStyle(d).lineHeight)*1.5);f();const h=new ResizeObserver(f);return h.observe(d),()=>h.disconnect()},[n]),r.jsxs("span",{className:`bkr-who${a?" "+a:""}`,children:[e&&r.jsx(Oi,{className:"bkr-mark",icon:e,color:t}),r.jsx("span",{className:"bkr-nmbox",children:r.jsx("span",{className:"bkr-nm",ref:l,children:o})})]})}function qb({place:n,children:e}){return r.jsx("span",{className:`bkr-seal s${n}`,children:e})}function Ph({delta:n}){const e=t0(n);return e?r.jsx("span",{className:`bkr-chip ${e.kind}`,children:e.text}):r.jsx("span",{className:"bkr-chip none","aria-hidden":"true"})}function Yb({kicker:n,title:e}){return r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"bkr-kicker",children:n}),r.jsx("h2",{className:"bkr-h1",children:e})]})}function Kb({rows:n,plan:e,revealedFrom:t,total:i,delta:s,label:a}){return n.length===0?null:r.jsxs("div",{className:"bkr-rest",style:{"--rows":e.perCol,"--cols":e.cols},children:[a&&r.jsx("div",{className:"bkr-rest-label",children:a}),r.jsx("div",{className:"bkr-listbox",children:r.jsx("div",{className:"bkr-list",children:n.map((o,c)=>r.jsx("div",{className:`bkr-row ${t(c)?"is-in":"is-veiled"}`,children:r.jsxs("div",{className:"bkr-line",children:[r.jsx("span",{className:"bkr-place",children:o.place}),r.jsx(Nh,{name:o.team.name,icon:o.team.icon,color:o.team.color,hi:.6,lo:.3}),r.jsx("span",{className:"bkr-score",children:mi(i(o))}),s&&r.jsx(Ph,{delta:s(o)})]})},o.team.id))})})]})}function Zb({rows:n,revealed:e,total:t,delta:i,actions:s}){const a=s0(n),o=n.length,c=d=>n.indexOf(d),l=d=>d>=o-e;return r.jsxs("div",{className:"host-screen bkr-screen bkr-interim","data-size":a.size,"data-teams":o,children:[r.jsx(Yb,{kicker:"ПОЛОЖЕНИЕ КОМАНД",title:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),r.jsx("div",{className:"bkr-podium",children:a.podiumOrder.map(d=>r.jsxs("div",{className:`bkr-pod p${d.place} ${l(c(d))?"is-in":"is-veiled"}${c(d)===0?" is-lead":""}`,children:[r.jsx(fc,{place:Math.min(3,Math.max(1,d.place))}),r.jsx(Nh,{name:d.team.name,icon:d.team.icon,color:d.team.color,hi:.55,lo:.26,className:"bkr-pod-who"}),r.jsxs("span",{className:"bkr-pod-sum",children:[r.jsx(qb,{place:d.place,children:mi(t(d))}),r.jsx(Ph,{delta:i(d)})]})]},d.team.id))}),r.jsx(Kb,{rows:a.rest,plan:a.list,revealedFrom:d=>l(d+3),total:t,delta:i,label:a.rest.length>0&&a.size!=="s"?"ОСТАЛЬНЫЕ КОМАНДЫ":void 0}),r.jsx(St,{children:s})]})}function Jb({pack:n,gameState:e}){var S;const t=Dn(e.game_id),i=Zi(e.game_id),s=F.useMemo(()=>zp(n,t,i),[n,t,i]),{totals:a,roundScores:o,scored:c,rows:l}=s;F.useEffect(()=>{if(!l.length||!n.rounds.some(E=>E.mechanic==="wager"))return;const w=e.game_id,A=Object.fromEntries(l.map(E=>[E.team.id,E.place])),y=E=>{var b;return((b=E==null?void 0:E.lastBoard)==null?void 0:b.game)===w&&Object.keys(E.lastBoard.places).length===l.length&&l.every(T=>E.lastBoard.places[T.team.id]===T.place)};y(e.melody)||yf(e,E=>y(E)?null:{...E,lastBoard:{game:w,places:A}},3,E=>E.game_id===w&&E.phase==="scoreboard"&&E.round_number===e.round_number).catch(console.error)},[e,n,l]);const[d,u]=F.useState(0);F.useEffect(()=>{if(u(0),!l.length)return;let w=0;const A=setInterval(()=>{u(++w),w>=l.length&&clearInterval(A)},2200);return()=>clearInterval(A)},[l.length]);const f=F.useRef(null),h=rn([l.length,c.length],{shrinkBefore:f}),m=n.theme==="classic"||n.theme==="potter",g=Tt(n.theme),M=F.useMemo(()=>m||g?Gp(t,i,e.round_number,s):[],[m,g,t,i,e.round_number,s]),x=F.useRef(new Map),p=F.useRef(!1),_=F.useRef(null);if(F.useLayoutEffect(()=>()=>{var w;(w=_.current)==null||w.call(_),p.current=!1},[m]),F.useLayoutEffect(()=>{if(!m||!l.length||d<l.length||p.current||(p.current=!0,!(typeof document<"u"&&document.documentElement.classList.contains("fx-force-motion"))&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const A=new Map(M.map((L,C)=>[L,C])),y=[];if(l.forEach(({team:L},C)=>{const D=x.current.get(L.id);if(!D)return;const z=(A.get(L.id)??C)-C;if(z===0)return;const Y=D.getBoundingClientRect().height;D.style.transition="none",D.style.transform=`translateY(${z*Y}px)`,D.classList.add("sb-flip"),y.push(D)}),!y.length)return;y[0].offsetHeight;const E=()=>y.forEach(L=>{L.style.transition="",L.style.transform=""}),b=requestAnimationFrame(E),T=()=>{cancelAnimationFrame(b),E(),y.forEach(L=>L.classList.remove("sb-flip")),_.current=null},I=setTimeout(T,900);_.current=()=>{clearTimeout(I),T()}},[m,d,l,M]),n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(lc,{rows:l,scores:o,pack:n,round:e.round_number,revealed:d}),r.jsx(hi,{pack:n,gameState:e})]});if(g){const w=c.map(T=>T.i),A=wm(w,e.round_number,l.map(T=>w.map(I=>(o.get(T.team.id)??[])[I]??0))),y=w.slice(0,A),E=w.some(T=>T<e.round_number),b={kind:"regular",title:"Табло",sub:`после раунда ${A} из ${c.length}`,flip:!1,cols:y.map(T=>Ft(n,T)),rows:dc(l,o,y,Wn,E?{order:M}:void 0)};return r.jsxs(r.Fragment,{children:[r.jsx(uc,{view:b,reveal:d,flipKey:E?String(e.round_number):null}),r.jsx(hi,{pack:n,gameState:e})]})}if(n.theme==="ny_book"){const w=!((S=n.rounds[e.round_number])!=null&&S.off_scoreboard);return r.jsx(Zb,{rows:l,revealed:d,total:A=>a.get(A.team.id)??0,delta:A=>w?(o.get(A.team.id)??[])[e.round_number]??0:null,actions:r.jsx(Cs,{pack:n,gameState:e})})}return r.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[r.jsx("div",{className:"mono-tag",children:"ПОЛОЖЕНИЕ КОМАНД"}),r.jsx("h2",{className:"sb-title",ref:f,children:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),r.jsx("div",{className:"sb-table-wrap",children:r.jsxs("table",{ref:h,className:`score-table${hc(l.length)}`,children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),c.map(({r:w},A)=>r.jsxs("th",{children:["Р",A+1]},w.id)),r.jsx("th",{children:"Σ"})]})}),r.jsx("tbody",{children:l.map(({team:w,place:A,shared:y,total:E},b)=>{const T=b>=l.length-d;return r.jsxs("tr",{ref:I=>{I?x.current.set(w.id,I):x.current.delete(w.id)},className:`sb-row${T?" is-in":" is-veiled"}${A===1?" leader":""}`,children:[r.jsxs("td",{children:[A<=3?r.jsx("span",{className:"sb-medal",children:r.jsx(Qa,{theme:n.theme,place:A})}):A,y&&r.jsx("span",{className:"sb-eq",children:"="})]}),r.jsx("td",{style:{color:w.color,fontFamily:"var(--font-display)"},children:r.jsx("span",{className:"sb-name",children:w.name})}),c.map(({r:I,i:L})=>{var C;return r.jsx("td",{children:((C=o.get(w.id))==null?void 0:C[L])??0},I.id)}),r.jsx("td",{className:"total",children:E})]},w.id)})})]})}),r.jsx(hi,{pack:n,gameState:e})]})}function $a({rules:n,delay:e,minScale:t=.5}){const i=rn([n.join("|")],{items:".rule-item",minScale:t});return r.jsxs("div",{className:"rules-frame","data-count":n.length,children:[r.jsx("div",{className:"rules-frame-label",children:"ПРАВИЛА"}),r.jsx("div",{className:"rules-fit",children:r.jsx("div",{className:"rules-body",ref:i,children:n.map((s,a)=>r.jsxs("div",{className:"rule-item",style:{animationDelay:`${e(a)}s`},children:[r.jsx("span",{className:"idx",children:String(a+1).padStart(2,"0")}),s]},a))})})]})}function Lh(n,e){const t=bf(500),[i]=F.useState(t),s=n?Date.parse(n):NaN,a=Number.isFinite(s)?s:i;return Wp(a+e*1e3-t)}function Qb({pack:n,round:e,gameState:t}){const i=Hp(e),s=Lh(t.timer_started_at,i);return n.theme==="theatre"?r.jsxs(r.Fragment,{children:[r.jsx(gu,{seconds:s,total:i}),r.jsx(hi,{pack:n,gameState:t})]}):Tt(n.theme)?r.jsxs(r.Fragment,{children:[r.jsx(Bi,{view:{state:"break",clock:Tr(s),sub:"Антракт · скоро продолжим"},step:"break"}),r.jsx(hi,{pack:n,gameState:t})]}):r.jsxs("div",{className:"host-screen grid-bg break-screen",children:[n.theme!=="potter"&&r.jsx("div",{className:"mono-tag accent",children:"АНТРАКТ"}),r.jsx(Tn,{theme:n.theme,lines:["ПЕРЕРЫВ"]}),r.jsx(Ar,{theme:n.theme}),n.theme==="potter"&&r.jsx(eu,{left:s,seconds:i,low:s<=30}),r.jsx("div",{className:"break-timer",children:Tr(s)}),r.jsx(hi,{pack:n,gameState:t})]})}function ew({pack:n,gameState:e}){const t=Vp,i=Lh(e.timer_started_at,t);bu(n);const s=Dn(Tt(n.theme)?e.game_id:null),a=r.jsx(St,{children:r.jsx("button",{onClick:()=>void wf(e.pack_id,!0,Et(e)).catch(nt),children:"К итогам →"})});return n.theme==="theatre"?r.jsxs(r.Fragment,{children:[r.jsx(gu,{counting:!0,seconds:i,total:t}),a]}):Tt(n.theme)?r.jsxs(r.Fragment,{children:[r.jsx(Bi,{view:{state:"antic",hues:s.map(o=>Cn(o.color)),title:"Подводим итоги",sub:"Скоро объявим победителей",clock:Tr(i)},step:`antic-${s.length>0}`}),a]}):r.jsxs("div",{className:"host-screen grid-bg break-screen counting-screen",children:[r.jsx("div",{className:"mono-tag accent",children:"ПОДВОДИМ ИТОГИ"}),r.jsx(Tn,{theme:n.theme,lines:["СЧИТАЕМ","БАЛЛЫ"]}),r.jsx(Ar,{theme:n.theme}),n.theme==="potter"&&r.jsx(eu,{left:i,seconds:t,low:i<=30}),r.jsx("div",{className:"break-timer",children:Tr(i)}),r.jsx("div",{className:"counting-sub",children:"Скоро объявим победителей"}),a]})}function Xa({path:n}){const[e]=F.useState(()=>Vi(n)),t=F.useRef(null);return F.useEffect(()=>{const i=t.current;return i?nc(i,"правила раунда"):void 0},[]),r.jsx("audio",{ref:t,autoPlay:!0,src:e})}const Pd=/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i;function ur(n,e=0){const t=[];return e===0&&n.rules_audio&&t.push(n.rules_audio),n.mechanic==="melody_duel"||n.mechanic==="maze"||n.mechanic==="spy"||n.questions.filter(i=>!i.hidden).forEach((i,s)=>{if(s<e)return;const a=i.media;if(a){a.voice&&t.push(a.voice);for(const o of a.question??[])Pd.test(o)&&t.push(o);for(const o of a.answer??[])Pd.test(o)&&t.push(o)}}),t}function tw(n,e,t){const i=n.rounds,s=Math.min(Math.max(e,0),Math.max(i.length-1,0)),a=[];i[s]&&a.push(...ur(i[s],t));for(let o=s+1;o<i.length;o++)a.push(...ur(i[o]));for(let o=0;o<s;o++)a.push(...ur(i[o]));return i[s]&&t>0&&a.push(...ur(i[s],0)),[...new Set(a)]}const nw=2e3,iw=1500;function sw(){const n=gs.status(),e=Ya.get(),t={state:Xp(n.done,n.failed,n.total),done:n.done,failed:n.failed,total:n.total};return e.count>0&&(t.stalls=e.count,t.maxStallSec=Math.round(e.maxMs/100)/10),t}function rw(n,e){var x,p,_,S,w;const t=(e==null?void 0:e.pack_id)??null,i=(e==null?void 0:e.round_number)??0,s=(e==null?void 0:e.question_index)??0,a=F.useMemo(()=>n&&t?tw(n,i,s):[],[n,t,i,s]);F.useEffect(()=>{gs.setList(a)},[a]),F.useEffect(()=>{const A=()=>{document.hidden||gs.kick()};return document.addEventListener("visibilitychange",A),()=>document.removeEventListener("visibilitychange",A)},[]);const o=F.useRef(Math.random().toString(36).slice(2,8)),c=F.useRef(e);c.current=e;const l=F.useRef(0),d=F.useRef(null),u=F.useRef(null),f=F.useRef(!1);F.useEffect(()=>{const A=()=>{var D;u.current=null;const T=c.current;if(!T||f.current)return;const I=sw(),L=Fs(I),C=(D=T.melody)==null?void 0:D.voice;(I.total===0?!C:(C==null?void 0:C.by)===o.current&&Fs(C)===L)||(f.current=!0,l.current=Date.now(),uu(T,O=>{const z=O.voice;if(!$p(z,o.current,bt()))return null;if(I.total===0){if(!z)return null;const Y={...O};return delete Y.voice,Y}return z&&z.by===o.current&&Fs(z)===L?null:{...O,voice:{...I,retry:z==null?void 0:z.retry,by:o.current,at:Hh()}}}).catch(()=>{}).finally(()=>{f.current=!1}))},y=()=>{if(u.current!=null)return;const T=Math.max(iw,l.current+nw-Date.now());u.current=window.setTimeout(A,T)};d.current=y;const E=gs.subscribe(y),b=Ya.subscribe(y);return y(),()=>{E(),b(),d.current=null,u.current!=null&&(clearTimeout(u.current),u.current=null)}},[]);const h=`${((p=(x=e==null?void 0:e.melody)==null?void 0:x.voice)==null?void 0:p.by)??""}|${Fs((_=e==null?void 0:e.melody)==null?void 0:_.voice)}`;F.useEffect(()=>{var A;(A=d.current)==null||A.call(d)},[h]);const m=e==null?void 0:e.game_id;F.useEffect(()=>{Ya.reset()},[m]);const g=(w=(S=e==null?void 0:e.melody)==null?void 0:S.voice)==null?void 0:w.retry,M=F.useRef(g);F.useEffect(()=>{g!==M.current&&(M.current=g,g!=null&&gs.retryFailed())},[g])}const ms=[{text:"ВЫ ГОТОВЫ?",sub:"канал синхронизирован",crack:0,light:2875596},{text:"УСАЖИВАЙТЕСЬ ПОУДОБНЕЕ",sub:"протокол начат",crack:1,light:15357964},{text:"ВЫБИРАЙТЕ КАПИТАНОВ",sub:"формирование команд",crack:2,light:2875596},{text:"ПОЧТИ ЗАГРУЗИЛИ ВОПРОСЫ...",sub:"база вопросов синхронизируется",crack:3,light:15357964},{text:"ВСЕ НА МЕСТЕ",sub:"все каналы подтверждены",crack:3,light:10116351},{text:"ПОГНАЛИ!",sub:"раунд 01 // на связи",crack:4,light:15357964,final:!0}],Ih=620,aw=560,ow=300,Ld=2800,hr=850,Id=["#2be0cc","#ea580c","#9a5cff","#ff3d7f","#4d9fff","#c6ff3d"],Dd=210,qa=300,Fd=.42,Ud=740,fr=n=>-(n+1)*Ih,cw=n=>n===1?1:1-Math.pow(2,-10*n),ii=n=>new Promise(e=>setTimeout(e,n)),Od=["SYNC","AUTH","NODE","PING","LOAD","SCAN","LINK","BUFF","CORE","GRID"];function Bd(n){return Array.from({length:n},(e,t)=>`0x${Math.floor(Math.random()*65535).toString(16).toUpperCase().padStart(4,"0")} ${Od[t%Od.length]}`)}function lw({onDone:n,theatre:e=!1}){const t=F.useRef(null),i=F.useRef(null),s=F.useRef(null),a=F.useRef(null),o=F.useRef(null),c=F.useRef(null),l=F.useRef(null),d=F.useRef(null),u=F.useRef(null),f=F.useRef(null),h=F.useRef(n);h.current=n,Wd();const m=F.useMemo(()=>Bd(16),[]),g=F.useMemo(()=>Bd(16),[]);return F.useEffect(()=>{let M=!1,x=!1;const p=()=>{x||(x=!0,h.current())};let _=null;function S(){if(!_)try{const P=window.AudioContext??window.webkitAudioContext;_=new P}catch{}return _}function w(){const P=S();if(!P)return;P.state==="suspended"&&P.resume();const ce=P.currentTime,re=P.createOscillator();re.type="sine",re.frequency.setValueAtTime(130,ce),re.frequency.exponentialRampToValueAtTime(42,ce+.16);const R=P.createGain();R.gain.setValueAtTime(1,ce),R.gain.exponentialRampToValueAtTime(.001,ce+.38),re.connect(R).connect(P.destination),re.start(ce),re.stop(ce+.42);const v=Math.floor(P.sampleRate*.14),U=P.createBuffer(1,v,P.sampleRate),k=U.getChannelData(0);for(let j=0;j<v;j++)k[j]=(Math.random()*2-1)*Math.pow(1-j/v,2.2);const G=P.createBufferSource();G.buffer=U;const Q=P.createBiquadFilter();Q.type="lowpass",Q.frequency.value=850;const $=P.createGain();$.gain.setValueAtTime(.55,ce),$.gain.exponentialRampToValueAtTime(.001,ce+.13),G.connect(Q).connect($).connect(P.destination),G.start(ce)}function A(){const P=s.current;P&&(P.currentTime=0,P.play().catch(()=>{}))}const y=i.current,E=(y==null?void 0:y.getContext("2d"))??null;let b=[],T=0;function I(){y&&(y.width=window.innerWidth,y.height=window.innerHeight)}I();function L(P,ce){b=[];let re=0;const R=6;function v(k,G,Q,$,j,V){const se=3+Math.floor(Math.random()*3),de=[[k,G]];let ae=Q,oe=k,me=G;for(let be=0;be<se;be++){ae+=(Math.random()-.5)*.6;const Le=$/se;if(oe+=Math.cos(ae)*Le,me+=Math.sin(ae)*Le,de.push([oe,me]),j>0&&Math.random()<.5){const H=ae+(Math.random()<.5?1:-1)*(.5+Math.random()*.9);v(oe,me,H,$*(.35+Math.random()*.3),j-1,V*.78)}}b.push({pts:de,color:Id[re++%Id.length],width:V})}const U=[ce*(.06+Math.random()*.1),ce*(.84+Math.random()*.1)];for(let k=0;k<R;k++){const G=P*(.15+Math.random()*.7),Q=k<U.length?U[k]:ce*(.1+Math.random()*.8),$=9+Math.floor(Math.random()*6);for(let j=0;j<$;j++){const V=j/$*Math.PI*2+(Math.random()-.5)*.4,se=Math.max(P,ce)*(.18+Math.random()*.38);v(G,Q,V,se,2,.9)}}}function C(P){if(!E||P<=0)return;const ce=Math.min(1,P/2.4),re=Math.round(b.length*ce);for(let R=0;R<re;R++){const v=b[R];E.lineWidth=v.width*(.9+P*.1),E.strokeStyle=v.color,E.globalAlpha=.75+P*.1,E.shadowColor=v.color,E.shadowBlur=5+P*2.2,E.beginPath(),v.pts.forEach(([U,k],G)=>G===0?E.moveTo(U,k):E.lineTo(U,k)),E.stroke()}E.globalAlpha=1,E.shadowBlur=0}function D(P,ce,re){E&&(E.clearRect(0,0,ce,re),C(P))}function O(){const P=u.current;P&&(P.classList.remove("intro-hit"),P.offsetWidth,P.classList.add("intro-hit"))}function z(){var ce,re,R,v;const P=(ce=o.current)==null?void 0:ce.firstElementChild;P&&(P.classList.remove("intro-rgbslam"),P.offsetWidth,P.classList.add("intro-rgbslam")),(re=o.current)==null||re.classList.remove("intro-jitter"),(R=o.current)==null||R.offsetWidth,(v=o.current)==null||v.classList.add("intro-jitter"),O(),Ve()}async function Y(){for(let P=5;P>=1&&!M;P--){const ce=o.current;if(!ce)return;ce.innerHTML="";const re=document.createElement("div");re.className="intro-glyph",re.setAttribute("data-t",String(P)),re.textContent=String(P),ce.appendChild(re),z(),w(),await re.animate([{transform:"scale(.4)",opacity:0,filter:"blur(14px)"},{transform:"scale(1.22)",opacity:1,filter:"blur(0px)",offset:.55},{transform:"scale(1)",opacity:1,filter:"blur(0px)"}],{duration:hr*.7,easing:"cubic-bezier(.2,1.4,.4,1)"}).finished,await ii(hr*.3)}}let W=null,ne=null,Z=null,he=0,pe=!1,ge=-1;const ye=document.createElement("canvas").getContext("2d");ye.font=`700 ${Dd}px "Rajdhani", sans-serif`;const Be=[],q=[];function B(P,ce){const re=Math.ceil(ye.measureText(P).width),R=Math.max(200,re+120),v=document.createElement("canvas");v.width=R,v.height=qa;const U=v.getContext("2d");U.font=`700 ${Dd}px "Rajdhani", sans-serif`,U.textAlign="center",U.textBaseline="middle",U.shadowColor=ce,U.shadowBlur=56,U.fillStyle="#d24e01",U.fillText(P,R/2,qa/2);const k=new qu(v);k.anisotropy=4;let G=R*Fd,Q=qa*Fd;if(G>Ud){const $=Ud/G;G*=$,Q*=$}return{tex:k,worldW:G,worldH:Q}}function K(P,ce,re){const{tex:R,worldW:v,worldH:U}=B(P,re),k=new es(v,U),G=new Xn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Q=new ht(k,G);Q.position.set(0,10,ce),Q.visible=!1,ne.add(Q);const $=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:2875596,opacity:0})),j=new ht(k,new Xn({map:R,transparent:!0,depthWrite:!1,blending:xi,color:10116351,opacity:0}));return $.position.copy(Q.position),j.position.copy(Q.position),$.visible=!1,j.visible=!1,ne.add($),ne.add(j),q.push(k,G,R,$.material,j.material),{mesh:Q,ghostCy:$,ghostMg:j}}const ue={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0};let Ae,ve;function Fe(){const P=t.current;if(!P)return;W=new lh({canvas:P,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),W.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ne=new Hu,ne.fog=new kr(263946,.0011),Z=new Ht(62,window.innerWidth/window.innerHeight,1,6e3),Z.position.set(0,0,40),ne.add(new eh(928300,1.1));const ce=Ih*ms.length+500,re=900,R=new Bt,v=new Float32Array(re*3),U=new Float32Array(re*3),k=[2875596,15357964,15357964,10116351];for(let j=0;j<re;j++){const V=60+Math.random()*260,se=Math.random()*Math.PI*2;v[j*3]=Math.cos(se)*V,v[j*3+1]=Math.sin(se)*V,v[j*3+2]=-Math.random()*ce;const de=new Xe(k[j%k.length]);U[j*3]=de.r,U[j*3+1]=de.g,U[j*3+2]=de.b}R.setAttribute("position",new zt(v,3)),R.setAttribute("color",new zt(U,3));const G=new zr({size:3.4,vertexColors:!0,transparent:!0,opacity:.85});ne.add(new Ec(R,G)),q.push(R,G),ms.forEach((j,V)=>{const se=fr(V),de="#"+j.light.toString(16).padStart(6,"0");Be.push(K(j.text,se,de));const ae=new fi(j.light,2.4,900,2);ae.position.set(0,40,se+60),ne.add(ae)}),Ae=new fi(15357964,4,550,2),ve=new fi(10116351,2.6,550,2),ne.add(Ae),ne.add(ve),pe=!0,je();const Q=Math.random()*1e3;ue.camZ=0;function $(j){if(!W||!ne||!Z)return;{const ae=Math.sin(j*.0016+Q)*1.1+Math.sin(j*.0043)*.5,oe=Math.cos(j*.002+Q)*.9+Math.cos(j*.0038)*.45;Z.position.x=ae+ue.camX,Z.position.y=oe+6}Z.position.z=ue.camZ+ue.warpKick;const V=ue.yawKick,se=Z.position.x+Math.sin(V)*640;Z.lookAt(se,Z.position.y-4,ue.focusZ),Z.rotateZ(-V*.5);const de=62+ue.fovKick*14;Z.fov!==de&&(Z.fov=de,Z.updateProjectionMatrix()),Ae.position.set(Math.sin(j*6e-4)*80,30,ue.camZ-120),ve.position.set(Math.cos(j*7e-4)*80,-10,ue.camZ-200),Be.forEach(ae=>{ae.mesh.visible&&ae.mesh.quaternion.copy(Z.quaternion),ae.ghostCy.visible&&ae.ghostCy.quaternion.copy(Z.quaternion),ae.ghostMg.visible&&ae.ghostMg.quaternion.copy(Z.quaternion)}),W.render(ne,Z),he=requestAnimationFrame($)}he=requestAnimationFrame($)}function je(){!pe||!W||!Z||(W.setSize(window.innerWidth,window.innerHeight),Z.aspect=window.innerWidth/window.innerHeight,Z.updateProjectionMatrix())}function Ze(){je(),I(),L(window.innerWidth,window.innerHeight),D(T,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Ze,{passive:!0});function $e(P,ce=650){const re=ge;ge=P;const R=Be[P];if(!R)return;R.mesh.visible=!0,R.mesh.material.opacity=0;const v=re>=0?Be[re]:null,U=performance.now();function k(){const G=Math.min(1,(performance.now()-U)/ce);R.mesh.material.opacity=G,v&&(v.mesh.material.opacity=1-G),G<1?requestAnimationFrame(k):v&&(v.mesh.visible=!1)}k()}function Ve(){if(ge<0)return;const P=Be[ge];if(!P)return;const ce=16+Math.random()*14;P.ghostCy.visible=!0,P.ghostCy.material.opacity=.6,P.ghostCy.position.x=-ce,P.ghostMg.visible=!0,P.ghostMg.material.opacity=.6,P.ghostMg.position.x=ce,setTimeout(()=>{P.ghostCy.material.opacity=0,P.ghostCy.visible=!1,P.ghostCy.position.x=0,P.ghostMg.material.opacity=0,P.ghostMg.visible=!1,P.ghostMg.position.x=0},140+Math.random()*100)}async function ut(P,ce,re,R,v){const U=ue.camZ,k=ue.camX,G=performance.now();return ue.warpKick=(Math.random()-.5)*34,ue.yawKick=v*R,ue.fovKick=1,new Promise(Q=>{function $(j){const V=Math.min(1,(j-G)/re),se=cw(V);ue.camZ=U+(P-U)*se,ue.camX=k+(ce-k)*se,ue.warpKick*=.92,ue.yawKick*=.975,ue.fovKick*=.965,V<1?requestAnimationFrame($):Q()}requestAnimationFrame($)})}function ft(P=1,ce=420){if(!pe||!E||!t.current)return;const re=window.innerWidth,R=window.innerHeight,v=performance.now()+ce;function U(){if(performance.now()>v){D(T,re,R);return}E.clearRect(0,0,re,R),C(T);const G=5+Math.floor(Math.random()*8*P);for(let $=0;$<G;$++){const j=Math.random()*R,V=4+Math.random()*52*P,se=(Math.random()-.5)*130*P;try{E.drawImage(t.current,0,j,re,V,se,j,re,V)}catch{}}const Q=Math.round(6*P);E.globalCompositeOperation="screen";for(let $=0;$<Q;$++){const j=Math.random()*R;E.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],E.globalAlpha=.35+Math.random()*.35,E.lineWidth=.6+Math.random()*1.6,E.beginPath(),E.moveTo(0,j),E.lineTo(re,j),E.stroke()}if(E.globalCompositeOperation="source-over",E.globalAlpha=1,Math.random()<P*.12){E.globalAlpha=.5;for(let $=0;$<220;$++)E.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",E.fillRect(Math.random()*re,Math.random()*R,2,2);E.globalAlpha=1}requestAnimationFrame(U)}U()}function xt(P=1,ce=340){if(!pe||!E)return;const re=window.innerWidth,R=window.innerHeight,v=re/2,U=R/2,k=12+Math.floor(10*P),G=Array.from({length:k},()=>Math.random()*Math.PI*2),Q=performance.now();function $(){const V=(performance.now()-Q)/ce;if(V>=1){D(T,re,R);return}E.save(),E.globalCompositeOperation="screen",G.forEach(se=>{const de=30+V*300,ae=de+90+Math.random()*150,oe=v+Math.cos(se)*de,me=U+Math.sin(se)*de,be=v+Math.cos(se)*ae,Le=U+Math.sin(se)*ae;E.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",E.globalAlpha=(1-V)*(.28+Math.random()*.32)*P,E.lineWidth=1.2+Math.random()*1.8,E.beginPath(),E.moveTo(oe,me),E.lineTo(be,Le),E.stroke()}),E.restore(),requestAnimationFrame($)}$()}async function vt(P=900){const ce=window.innerWidth,re=window.innerHeight;if(!E)return;const R=performance.now(),v=b.map(()=>Math.random()*.25);await new Promise(U=>{function k(){const G=Math.min(1,(performance.now()-R)/P);E.clearRect(0,0,ce,re),b.forEach((Q,$)=>{const j=Math.min(1,Math.max(0,(G-v[$])/(1-v[$])));if(j<=0)return;const V=Q.pts,se=V.length-1,de=j*se;E.lineWidth=Q.width*(1+G*.4),E.strokeStyle=Q.color,E.globalAlpha=.65+G*.3,E.shadowColor=Q.color,E.shadowBlur=3+G*5,E.beginPath(),E.moveTo(V[0][0],V[0][1]);for(let me=0;me<Math.floor(de);me++)E.lineTo(V[me+1][0],V[me+1][1]);const ae=Math.floor(de),oe=de-ae;if(ae<se&&oe>0){const[me,be]=V[ae],[Le,H]=V[ae+1];E.lineTo(me+(Le-me)*oe,be+(H-be)*oe)}E.stroke()}),E.globalAlpha=1,E.shadowBlur=0,G<1?requestAnimationFrame(k):U()}k()})}async function ct(){var j;O(),(j=o.current)==null||j.classList.add("intro-jitter");const P=f.current;if(!P)return;P.innerHTML="";const ce=window.innerWidth,re=window.innerHeight,R=11,v=8,U=ce/R,k=re/v,G=ce/2,Q=re/2,$=[];for(let V=0;V<v;V++)for(let se=0;se<R;se++){const de=se*U,ae=V*k,oe=()=>(Math.random()-.5)*16,me=document.createElement("div");me.className="intro-shard",me.style.left=de+"px",me.style.top=ae+"px",me.style.width=U+2+"px",me.style.height=k+2+"px",me.style.clipPath=`polygon(${oe()}px ${oe()}px, ${U+oe()}px ${oe()}px, ${U+oe()}px ${k+oe()}px, ${oe()}px ${k+oe()}px)`,P.appendChild(me);const be=de+U/2-G,Le=ae+k/2-Q,H=Math.hypot(be,Le)||1;$.push({div:me,dx:be/H,dy:Le/H,delay:H/Math.max(ce,re)*220+Math.random()*80})}$.forEach(({div:V,dx:se,dy:de,delay:ae})=>{const oe=60+Math.random()*140,me=420+Math.random()*420,be=(Math.random()-.5)*420;V.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.95,offset:0},{transform:`translate(${se*oe}px, ${de*oe-20}px) rotate(${be*.3}deg) scale(.9)`,opacity:.9,offset:.22},{transform:`translate(${se*oe*1.4}px, ${de*oe+me}px) rotate(${be}deg) scale(.35)`,opacity:0,offset:1}],{duration:1300,delay:ae,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await ii(1600),P.innerHTML=""}async function xe(){var P;if(e){for(const ce of["3","2","1","Занавес!"]){if(M)return;o.current&&(o.current.textContent=ce),w(),await ii(hr)}if(await ii(hr),M)return;A();for(const ce of ms){if(M)return;o.current&&(o.current.textContent=ce.text),await ii(Ld)}await ii(2650),M||p();return}if(L(window.innerWidth,window.innerHeight),Fe(),a.current&&(a.current.style.display="flex"),await Y(),!M){a.current&&(a.current.style.display="none"),(P=l.current)==null||P.classList.add("intro-on"),A();for(let ce=0;ce<ms.length&&!M;ce++){const re=ms[ce];T=re.crack,d.current&&(d.current.innerHTML=re.final?re.sub:`${re.sub} · трещина канала <b>${re.crack}/4</b>`),$e(ce),ue.focusZ=fr(ce);const R=ce%2===0?1:-1,v=re.final?0:R*60,U=re.final?fr(ce)-ow:fr(ce)+aw;if(await ut(U,v,Ld,.5+re.crack*.09,R),M)return;z(),ft(Math.min(1,.5+re.crack*.14),re.final?300:260),re.final||xt(.8+re.crack*.1,320),D(T,window.innerWidth,window.innerHeight)}M||(await vt(900),!M&&(await ii(150),await ct(),!M&&p()))}}return xe(),()=>{M=!0,window.removeEventListener("resize",Ze),cancelAnimationFrame(he),q.forEach(P=>P.dispose()),W==null||W.dispose(),_==null||_.close().catch(()=>{})}},[e]),e?r.jsx(Jt,{title:"",label:"",className:"th-close",children:r.jsxs("div",{className:"th-prologue",children:[r.jsx(Eh,{}),r.jsx("img",{src:Jo("logo.webp"),alt:"Квиз Парти"}),r.jsx("div",{ref:o,"aria-live":"polite"}),r.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})}):r.jsx("div",{className:"host-screen grid-bg intro-screen",children:r.jsxs("div",{className:"intro-root",children:[r.jsx("canvas",{ref:t,className:"intro-gl"}),r.jsx("canvas",{ref:i,className:"intro-crack"}),r.jsx("div",{ref:f,className:"intro-shatter-layer"}),r.jsx("div",{className:"intro-vignette"}),r.jsx("div",{className:"intro-scanlines"}),r.jsx("div",{ref:u,className:"intro-noise"}),r.jsx("div",{className:"intro-bracket tl",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-bracket tr",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-bracket bl",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-bracket br",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-ticker left",children:r.jsx("div",{className:"intro-ticker-col",children:[...m,...m].map((M,x)=>r.jsx("span",{className:x%6===0?"hi":void 0,children:M},x))})}),r.jsx("div",{className:"intro-ticker right",children:r.jsx("div",{className:"intro-ticker-col",children:[...g,...g].map((M,x)=>r.jsx("span",{className:x%5===0?"hi":void 0,children:M},x))})}),r.jsxs("div",{ref:a,className:"intro-stage",children:[r.jsx("div",{className:"intro-eyebrow",children:"protocol // boot sequence"}),r.jsx("div",{ref:o,className:"intro-frame"}),r.jsx("div",{ref:c,className:"intro-subline",children:"инициализация канала связи…"})]}),r.jsx("div",{ref:l,className:"intro-flight-label",children:r.jsx("div",{ref:d,className:"intro-subline"})}),r.jsx(tc,{}),r.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})})}function kd(n,e){const t=Math.max(1,Math.ceil(n/12)),i=Math.ceil(n/t),s=e%t*i;return{pages:t,start:s,end:Math.min(n,s+i)}}function dw({teams:n,paper:e}){const t=n.length,{pages:i}=kd(t,0),[s,a]=F.useState(i-1);F.useEffect(()=>{if(a(i-1),i===1)return;const l=setInterval(()=>{document.hidden||a(d=>(d+1)%i)},6500);return()=>clearInterval(l)},[t,i]);const{start:o,end:c}=kd(t,s);return r.jsxs("div",{className:t>6?"lobby-teams lobby-many":"lobby-teams",children:[t>0&&r.jsxs("div",{className:"mono-tag",children:["ПОДКЛЮЧИЛИСЬ (",t,")",i>1&&` · ${o+1}–${c}`]}),t===0&&!e&&r.jsx("span",{style:{opacity:.5},children:"ждём команды…"}),n.slice(o,c).map(l=>r.jsx("span",{className:"lobby-team team-chip-fx",style:{"--tc":l.color,opacity:Ka(l)?1:.4},children:r.jsx(Sf,{team:l,markClass:"lobby-team-icon"})},l.id))]})}const uw=F.lazy(()=>Gd(()=>import("./MazeRound-NVyDp-aA.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])).then(n=>({default:n.MazeBoard}))),hw=F.lazy(()=>Gd(()=>import("./DuelRound-Cgzq86cC.js"),__vite__mapDeps([21,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,22,19])).then(n=>({default:n.DuelBoard})));function Fw(){var l,d,u,f;const{gameState:n,loading:e,roomId:t}=hm(),i=fm(n,"host");if(qp(n),F.useEffect(()=>xp(),[]),!e&&!t)return r.jsx(pm,{route:"/"});const s=(i==null?void 0:i.theme)??"classic",a=n?n.phase==="finale"||n.phase==="recap"?`${n.phase}-${n.round_number}`:`${n.phase}-${n.round_number}-${n.question_index}`:"",o=(n==null?void 0:n.phase)==="question"?`Q-${((n.round_number+1)*97+n.question_index).toString(16).toUpperCase().padStart(3,"0")}`:null,c=lu(s)&&(n==null?void 0:n.phase)==="question"&&i?nm((l=i.rounds[n.round_number])==null?void 0:l.questions[n.question_index],(d=i.rounds[n.round_number])==null?void 0:d.mechanic):!1;return r.jsxs(im,{theme:s,isProjector:!0,phase:n==null?void 0:n.phase,plain:c,paper:((u=i==null?void 0:i.settings)==null?void 0:u.play_mode)==="paper",turn:n?{game_id:n.game_id,phase:n.phase,round_number:n.round_number,question_index:n.question_index}:null,children:[s==="new_year"&&r.jsx(sm,{trigger:`${n==null?void 0:n.phase}-${n==null?void 0:n.round_number}-${n==null?void 0:n.question_index}`}),r.jsx(fw,{gameState:n,pack:i}),r.jsx(Vb,{theme:s,trigger:a,hud:o}),r.jsx(e0,{on:Tt(s),phase:n==null?void 0:n.phase}),i&&r.jsx("div",{className:`pack-badge${(n==null?void 0:n.phase)==="lobby"&&((f=i.settings)==null?void 0:f.play_mode)!=="paper"?" pack-badge-lobby":""}`,children:i.name}),r.jsx(Yp,{corner:!0})]})}function jd({theme:n}){return n!=="classic"?null:r.jsxs("div",{className:"cyber-deco","aria-hidden":"true",children:[r.jsx("span",{className:"cd-line"}),r.jsx("span",{className:"cd-chip",children:"◆"}),r.jsx("span",{className:"cd-line"})]})}function fw({gameState:n,pack:e}){var w,A,y,E,b,T,I;const[t,i]=F.useState([]),[s,a]=F.useState("");F.useEffect(()=>{Ef().then(i).catch(()=>i([]))},[]);const o=Dn((n==null?void 0:n.game_id)??null),c=F.useMemo(()=>Kp(o),[o]),l=F.useMemo(()=>{const L=`${location.origin}${location.pathname}#/player?room=${Tf()??""}`;return n!=null&&n.pack_id?`${L}&pack=${n.pack_id}`:L},[n==null?void 0:n.pack_id]),d=((n==null?void 0:n.random_groups)??[]).filter(L=>Array.isArray(L)&&L.length>0),u=d.map(L=>L.join(",")).join("|"),[f,h]=F.useState(!0);F.useEffect(()=>{h(!0)},[u]);const m=d.length>0&&f;_w((w=e==null?void 0:e.rounds)==null?void 0:w[(n==null?void 0:n.round_number)??0],(n==null?void 0:n.question_index)??0),rw(e??null,n??null);const g=((y=(A=e==null?void 0:e.rounds)==null?void 0:A[(n==null?void 0:n.round_number)??0])==null?void 0:y.mechanic)==="race"||((b=(E=e==null?void 0:e.rounds)==null?void 0:E[((n==null?void 0:n.round_number)??0)+1])==null?void 0:b.mechanic)==="race";if(F.useEffect(()=>{g&&ob("/quiz-party/")},[g]),vw(e,(n==null?void 0:n.round_number)??0),!n)return r.jsx("div",{className:"host-screen grid-bg",children:"Загрузка…"});const M=((T=e==null?void 0:e.settings)==null?void 0:T.play_mode)==="paper",x=r.jsxs(St,{children:[r.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Сбросить игру и выбрать другой пакет?")&&$d(n.game_id).catch(()=>alert("Сброс не подтверждён. Проверьте состояние игры на пульте."))},children:"⟲ Сменить пакет"}),r.jsx("button",{onClick:()=>{var L,C;return void If({intro:!!((L=e==null?void 0:e.settings)!=null&&L.show_intro),slide:al((C=e==null?void 0:e.settings)==null?void 0:C.info_slides,0)??void 0},Et(n)).catch(nt)},children:"К первому раунду →"})]});if(n.phase==="lobby"&&n.pack_id&&e&&(e.theme==="theatre"||Tt(e.theme))){const L=e.theme==="theatre"?ib:Nb;return r.jsxs(r.Fragment,{children:[r.jsx(Td,{pack:e}),r.jsx(L,{teams:c.map(C=>({id:C.id,name:C.name,color:C.color,alive:Ka(C)})),playerUrl:l,paper:M,groups:d,groupsOpen:f,onGroupsOpen:()=>h(!0),onGroupsClose:()=>h(!1)}),x]})}if(n.phase==="lobby"||!n.pack_id||!e)return r.jsxs("div",{className:`host-screen grid-bg lobby-screen${M?" paper-lobby":""}`,children:[n.phase==="lobby"&&!!n.pack_id&&e&&r.jsx(Td,{pack:e}),((e==null?void 0:e.theme)??"classic")==="classic"?r.jsxs("div",{className:"cyber-lobby-head",children:[r.jsx(zd,{side:"left"}),r.jsxs("div",{className:"clh-title",children:[r.jsx(Tn,{theme:"classic",lines:["QUIZ","PARTY"]}),r.jsx(jd,{theme:"classic"})]}),r.jsx(zd,{side:"right"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Tn,{theme:(e==null?void 0:e.theme)??"classic",lines:["QUIZ PARTY"]}),r.jsx(Ar,{theme:(e==null?void 0:e.theme)??"classic"})]}),n.pack_id?r.jsxs(r.Fragment,{children:[m&&r.jsx(gw,{groups:d,book:(e==null?void 0:e.theme)==="ny_book",onClose:()=>h(!1)}),d.length>0&&!f&&r.jsx("button",{className:"ghost dark lobby-groups-btn",onClick:()=>h(!0),children:"СОСТАВЫ КОМАНД"}),lu(e==null?void 0:e.theme)?r.jsx(Fb,{theme:e.theme,showQr:!M,lit:m,playerUrl:l,teams:c.map(L=>({id:L.id,name:L.name,icon:L.icon,color:L.color,alive:Ka(L)}))}):r.jsxs(r.Fragment,{children:[r.jsx(dw,{teams:c,paper:M}),!M&&r.jsx(Ss,{className:`lobby-qr-corner${m?" lobby-qr-lit":""}`,value:l,title:"QR для подключения"}),!M&&m&&r.jsx("div",{className:"lobby-qr-hint",children:"СКАНИРУЙ, ЧТОБЫ ИГРАТЬ"})]}),x]}):r.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[r.jsxs("select",{value:s,onChange:L=>a(L.target.value),style:{fontSize:"1.2rem"},children:[r.jsx("option",{value:"",children:"— выбрать пакет —"}),t.map(L=>r.jsxs("option",{value:L.id,children:[L.name," (",L.status==="ready"?"готов":L.status==="played"?"сыгран":L.status,")"]},L.id))]}),r.jsx("button",{disabled:!s,style:{fontSize:"1.2rem"},onClick:()=>{const L=t.find(C=>C.id===s);L&&L.status==="draft"&&!confirm("Пакет — черновик (валидатор не пройден). Играть как есть?")||Af(s).catch(C=>alert(C.message))},children:"Начать игру"})]})]});if(n.phase==="intro")return r.jsx(lw,{theatre:e.theme==="theatre",onDone:()=>{var L;Rf(0,al((L=e==null?void 0:e.settings)==null?void 0:L.info_slides,0)??void 0)}});const p=e.rounds[n.round_number],_=p&&Cf(n,p);if(!_)return r.jsx("div",{className:"host-screen grid-bg",children:"Раунд не найден — проверь пакет"});const S=_.questions[n.question_index];if(n.phase==="round_intro"){const L=_.settings.grid,C=r.jsx(St,{children:_.mechanic==="anagram"?r.jsx(mw,{round:_,gameState:n}):r.jsx("button",{onClick:()=>void pi(0,Et(n)).catch(nt),children:_.mechanic==="jeopardy"?"Начать раунд →":_.mechanic==="race"?"К скачкам →":_.mechanic==="melody"?"К трекам →":_.mechanic==="four_pics"||_.mechanic==="sprint"?"Поехали →":"Первый вопрос →"})});return e.theme==="theatre"?r.jsxs(r.Fragment,{children:[_.rules_audio&&r.jsx(Xa,{path:_.rules_audio},_.rules_audio),r.jsx(G1,{round:_,num:Ft(e,n.round_number),meta:ns(_),grid:_.mechanic==="crossword"&&L?r.jsx(gp,{grid:L}):null},_.id),C]}):Tt(e.theme)?r.jsxs(r.Fragment,{children:[_.rules_audio&&r.jsx(Xa,{path:_.rules_audio},_.rules_audio),r.jsx(Km,{kind:Rm(_.mechanic),intro:{num:Ft(e,n.round_number),titleLines:_.title_lines,meta:ns(_),rules:_.rules}}),C]}):r.jsxs("div",{className:"host-screen grid-bg round-intro",children:[_.rules_audio&&r.jsx(Xa,{path:_.rules_audio},_.rules_audio),e.theme==="potter"&&r.jsx("div",{className:"mg-veil","aria-hidden":!0}),_.mechanic==="crossword"&&L&&e.theme==="ny_book"?r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"round-badge",children:r.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),r.jsxs("div",{className:"bk-cw",children:[r.jsxs("div",{className:"bk-cw-left",children:[r.jsx(Nd,{lines:_.title_lines,size:"sm"}),r.jsx("div",{className:"meta-line",children:ns(_)}),r.jsx("div",{className:"bk-cw-grid",children:r.jsx(ol,{grid:L,cellSize:(()=>{const D=Math.min(innerWidth/1920,innerHeight/1080);return Math.max(10,Math.floor(Math.min(640*D/L.cols,350*D/L.rows,64*D)))})()})})]}),r.jsx("div",{className:"bk-cw-right",children:_.rules.length>0&&r.jsx($a,{rules:_.rules,minScale:.3,delay:D=>.5+D*.6})})]})]}):_.mechanic==="crossword"&&L?r.jsxs("div",{className:"cw-layout",children:[r.jsx(ol,{grid:L,cellSize:e.theme==="ny_book"?Math.max(24,Math.min(68,Math.floor(Math.min(innerWidth*.3/L.cols,innerHeight*.55/L.rows)))):Math.max(18,Math.min(44,Math.floor(Math.min(innerWidth*.48/L.cols,innerHeight*.8/L.rows))))}),r.jsxs("div",{className:"side",children:[r.jsx("div",{className:"round-badge",children:r.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),r.jsx(Tn,{theme:e.theme,lines:_.title_lines}),r.jsx("div",{className:"meta-line",style:{alignSelf:"flex-start"},children:ns(_)}),e.theme==="ny_book"?_.rules.length>0&&r.jsx($a,{rules:_.rules,minScale:.3,delay:D=>.5+D*.6}):_.rules.map((D,O)=>r.jsxs("div",{className:"rule-item",style:{animationDelay:`${.5+O*.5}s`},children:[r.jsx("span",{className:"idx",children:String(O+1).padStart(2,"0")}),D]},O))]})]}):r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"round-badge",children:r.jsx("span",{className:"rb-num",children:Ft(e,n.round_number)})}),r.jsxs("div",{className:"ri-main",children:[e.theme==="ny_book"?r.jsx(Nd,{lines:_.title_lines}):r.jsx(Tn,{theme:e.theme,lines:_.title_lines}),r.jsx(Ar,{theme:e.theme}),r.jsx(jd,{theme:e.theme}),r.jsx("div",{className:"meta-line",children:ns(_)})]}),_.rules.length>0&&r.jsx($a,{rules:_.rules,minScale:e.theme==="ny_book"?.3:.5,delay:D=>(e.theme==="classic"?1.3:e.theme==="potter"?1.7:.5)+D*.7})]}),C]})}if(n.phase==="question"&&_.mechanic==="sprint"){const L=r.jsx(St,{children:r.jsx("button",{className:"ghost dark",onClick:()=>void wr(0,!1,Et(n)).catch(nt),children:"К ответам →"})});return e.theme==="theatre"||Tt(e.theme)?r.jsxs(r.Fragment,{children:[r.jsx(nl,{pack:e,round:_,gameState:n,timerNode:null}),L]}):r.jsxs("div",{className:"host-screen grid-bg",children:[r.jsx(nl,{pack:e,round:_,gameState:n,timerNode:r.jsx(xs,{startedAt:n.timer_started_at,seconds:_.timer_seconds,theme:e.theme})}),L]})}if(n.phase==="question"&&_.mechanic==="blitz")return r.jsx(B1,{pack:e,round:_,gameState:n});if(n.phase==="question"&&_.mechanic==="race")return r.jsx(_p,{pack:e,round:_,gameState:n},`${n.game_id}-${n.round_number}`);if(n.phase==="question"&&_.mechanic==="melody_duel")return r.jsx(F.Suspense,{fallback:r.jsx("div",{className:"host-screen grid-bg"}),children:r.jsx(hw,{pack:e,round:_,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&_.mechanic==="wager")return r.jsx(Nf,{round:_,gs:n,teams:o});if(n.phase==="question"&&_.mechanic==="spy")return r.jsx(vp,{round:_,gameState:n},n.game_id+_.id);if(n.phase==="question"&&_.mechanic==="maze")return r.jsx(F.Suspense,{fallback:r.jsx("div",{className:"host-screen grid-bg"}),children:r.jsx(uw,{pack:e,round:_,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&_.mechanic==="melody")return r.jsx(Mp,{pack:e,round:_,gameState:n});if(n.phase==="question"&&_.mechanic==="four_pics")return r.jsx(yp,{pack:e,round:_,gameState:n,timerNode:(L,C,D)=>{var O,z;return r.jsx(xs,{startedAt:((z=(O=n.melody)==null?void 0:O.rv)==null?void 0:z.startedAt)??null,seconds:L,theme:e.theme,chime:D},C)}});if(n.phase==="question"&&_.mechanic==="jeopardy")return r.jsx(bp,{pack:e,round:_,gameState:n});if(n.phase==="question"&&_.mechanic==="anagram"&&S){const L=n.question_index+1>=_.questions.length;return r.jsx(wp,{pack:e,round:_,roundIdx:n.round_number,q:S,qIndex:n.question_index,qCount:_.questions.length,gameState:n,timerSlot:n.reveal&&!n.timer_started_at?null:r.jsx(xs,{startedAt:n.timer_started_at,seconds:_.timer_seconds,theme:e.theme},S.id),effectsSlot:r.jsxs(r.Fragment,{children:[!(n.reveal&&!n.timer_started_at)&&r.jsx(Sd,{questionIndex:n.question_index,startedAt:n.timer_started_at,seconds:_.timer_seconds,q:S,round:_,pack:e,timerRunning:!!n.timer_started_at,manual:M,gameId:n.game_id,roundNumber:n.round_number},JSON.stringify([n.game_id,n.round_number,S.id,M])),r.jsx(Ad,{state:n,seconds:_.timer_seconds,reveal:!0,advance:L?0:_.settings.autoAdvanceSec??0})]}),actionsSlot:r.jsx(pw,{pack:e,round:_,gameState:n})},S.id)}if(n.phase==="question"&&S){const L=!!n.timer_started_at&&(bt()-new Date(n.timer_started_at).getTime())/1e3>_.timer_seconds-10,C=((I=e.settings)!=null&&I.answers_reveal&&_.answers_reveal==="after_question",_.answers_reveal??"after_round"),D=_.mechanic!=="jeopardy"&&r.jsxs(r.Fragment,{children:[r.jsx(Sd,{questionIndex:n.question_index,startedAt:n.timer_started_at,seconds:_.timer_seconds,q:S,round:_,pack:e,timerRunning:!!n.timer_started_at,manual:M,gameId:n.game_id,roundNumber:n.round_number},JSON.stringify([n.game_id,n.round_number,S.id,M])),r.jsx(Ad,{state:n,seconds:_.timer_seconds,reveal:C==="after_question",advance:n.question_index+1>=_.questions.length?0:_.settings.autoAdvanceSec??0})]}),O=r.jsxs(St,{children:[r.jsx(xw,{gameState:n}),(C==="after_question"||_.mechanic==="jeopardy")&&!n.reveal&&r.jsx("button",{onClick:()=>void Hi(),children:"Показать ответ"}),n.question_index+1<_.questions.length?r.jsx("button",{onClick:()=>void pi(n.question_index+1,Et(n)).catch(nt),children:"Дальше →"}):C==="after_round"?r.jsx("button",{onClick:()=>void Jd(Et(n)).catch(nt),children:"Время ответов →"}):r.jsx(Cs,{pack:e,gameState:n})]});return e.theme==="theatre"&&(S.answer.mode==="order"||S.answer.mode==="match"||_.mechanic==="crossword"&&Ki(_))?r.jsx(Sp,{pack:e,round:_,q:S,qIndex:n.question_index,qCount:_.questions.length,gameState:n,effectsSlot:D,actionsSlot:O},S.id):_.mechanic==="crossword"&&Tt(e.theme)&&Ki(_)?r.jsx($y,{pack:e,round:_,q:S,qIndex:n.question_index,qCount:_.questions.length,gameState:n,effectsSlot:D,actionsSlot:O},S.id):r.jsx(Zd,{pack:e,round:_,roundIdx:n.round_number,q:S,qIndex:n.question_index,qCount:_.questions.length,timeLow:L,reveal:n.reveal,timerRunning:!!n.timer_started_at,timerStartedAt:n.timer_started_at,timerSlot:_.mechanic!=="jeopardy"&&r.jsx(xs,{startedAt:n.timer_started_at,seconds:_.timer_seconds,theme:e.theme},S.id),effectsSlot:D,actionsSlot:O})}if(n.phase==="info"){const L=Zp(e,n);if(L.slide)return r.jsx(sb,{pack:e,navigation:L})}return n.phase==="recap"?r.jsx(W1,{pack:e,round:_,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="answer_time"?r.jsx($1,{pack:e,round:_,gameState:n}):n.phase==="show_answers"&&S?r.jsx(O1,{pack:e,round:_,q:S,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="scoreboard"?r.jsx(Jb,{pack:e,gameState:n},JSON.stringify([n.game_id,n.round_number])):n.phase==="break"?r.jsx(Qb,{pack:e,round:_,gameState:n}):n.phase==="counting"?r.jsx(ew,{pack:e,gameState:n}):n.phase==="finale"?r.jsx(Oy,{pack:e,gameState:n},n.game_id):r.jsxs("div",{className:"host-screen grid-bg",children:[r.jsxs("div",{className:"mono-tag",children:["ФАЗА: ",n.phase]}),n.phase==="question"&&!S&&r.jsx("p",{style:{opacity:.7},children:"В этом раунде нет вопросов — добавь их в редакторе"}),r.jsx(St,{children:r.jsx("button",{onClick:()=>void ic("round_intro"),children:"← К титулу раунда"})})]})}function pw({pack:n,round:e,gameState:t}){var h,m;const i=Hd(),s=hu(t.game_id),a=tu(s,e.questions),o=Dn(t.game_id),c=Zi(t.game_id,t.round_number),l=Ff(o,c,((h=e.questions[t.question_index])==null?void 0:h.id)??"",((m=n.settings)==null?void 0:m.play_mode)==="paper"),d=Qc({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:bt(),wasRun:a,allAnswered:l}),u=()=>{const g=Uf(t.question_index),M=Et(t);(g.kind==="shown"?Za(g.index,M):ic("round_intro",M)).catch(nt)},f=()=>{const g=Qc({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:bt(),wasRun:a,allAnswered:l});if(g.kind==="wait")return i.show(g.text);const M=Et(t);if(g.kind==="reveal")return void Hi(M).catch(nt);if(g.kind==="next")return void(g.shown?Za(g.index,M):pi(g.index,M)).catch(nt)};return r.jsxs(St,{children:[r.jsx(Vd,{text:i.text}),r.jsx("button",{className:"ghost",onClick:u,children:t.question_index>0?"← Назад":"← К титулу"}),!t.reveal&&r.jsx("button",{onClick:()=>void Hi(Et(t)).catch(nt),children:"Показать ответ"}),d.kind==="afterRound"?r.jsx(Cs,{pack:n,gameState:t}):r.jsx("button",{onClick:f,children:"Дальше →"})]})}function mw({round:n,gameState:e}){const t=hu(e.game_id),i=Df(tu(t,n.questions));return r.jsx("button",{onClick:()=>void(i.shown?Za(0,Et(e)):pi(0,Et(e))).catch(nt),children:"Первый вопрос →"})}function xw({gameState:n}){return n.question_index>0?r.jsx("button",{className:"ghost",onClick:()=>void pi(n.question_index-1,Et(n)).catch(nt),children:"← Назад"}):r.jsx("button",{className:"ghost",onClick:()=>void ic("round_intro",Et(n)).catch(nt),children:"← К титулу"})}function zd({side:n}){const e=n==="left"?["SYS::READY","NET 100%","NODE 07","SYNC OK","BUF 4096","CH 02"]:["LINK UP","PING 12ms","QUEUE 0","AUTH OK","TEMP 41C","RUN"];return r.jsxs("div",{className:`cyber-panel cp-${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"cp-bar"}),r.jsx("div",{className:"cp-rows",children:e.map((t,i)=>r.jsx("span",{className:"cp-row",style:{animationDelay:`${i*.4}s`},children:t},t))}),r.jsx("div",{className:"cp-code",children:Array.from({length:14},(t,i)=>r.jsx("i",{style:{width:`${2+i*7%5}px`}},i))})]})}function gw({groups:n,onClose:e,book:t}){if(F.useEffect(()=>{const s=a=>{a.key==="Escape"&&e()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e]),t)return r.jsx(Bb,{groups:n,onClose:e});const i=n.reduce((s,a)=>s+a.length,0);return r.jsx("div",{className:"groups-overlay",onClick:e,children:r.jsxs("div",{className:"groups-modal","data-count":n.length,onClick:s=>s.stopPropagation(),children:[r.jsxs("div",{className:"gm-head",children:[r.jsxs("span",{className:"mono-tag",children:["СОСТАВЫ КОМАНД · ",n.length," · ",i," чел."]}),r.jsx("button",{className:"gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),r.jsx("div",{className:"lg-list",children:n.map((s,a)=>r.jsxs("div",{className:"lg-team",children:[r.jsxs("div",{className:"lg-name",style:{color:Sr(a)},children:["Команда ",a+1]}),r.jsx("div",{className:"lg-players",children:s.join(" · ")})]},a))})]})})}function _w(n,e){F.useEffect(()=>{if(!n)return;const i=n.questions.filter(c=>!c.hidden)[e+1];if(!i)return;const s=[...i.media.question??[],...i.media.answer??[],...i.media.voice?[i.media.voice]:[]],a=i.media.reverse?(i.media.question??[]).find(c=>/\.(mp3|wav|m4a|ogg)$/i.test(c)):void 0;a&&Th(a,Vi(a));const o=[];for(const c of s){if(/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i.test(c))continue;const l=rt(c);if(/\.(mp3|wav|m4a|aac|ogg|opus|flac|mp4|webm)$/i.test(c)){const d=document.createElement(/\.(mp4|webm)$/i.test(c)?"video":"audio");d.preload="auto",d.src=l,o.push(d)}else{const d=new Image;d.src=l,o.push(d)}}return()=>{for(const c of o)try{c.src=""}catch{}}},[n,e])}function vw(n,e){F.useEffect(()=>{if(!n)return;const t=[n.rounds[e],n.rounds[e+1]].filter(s=>!!s);if(t.length===0)return;const i=[...cm({id:n.id,rounds:t})];return Pf(i),()=>Lf(i)},[n,e])}export{Fw as HostScreen,ff as stopAllMedia};
